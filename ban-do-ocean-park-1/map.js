(()=>{var us={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pu=0,kc=1,Iu=2;var Rs=1,Lu=2,Sr=3,ds=0,ln=1,je=2,Cs=0,br=1,ai=2,Gc=3,Vc=4,Du=5;var Ps=100,Nu=101,Uu=102,Fu=103,Ou=104,Bu=200,zu=201,ku=202,Gu=203,Hc=204,Wc=205,Vu=206,Hu=207,Wu=208,Xu=209,qu=210,Yu=211,$u=212,Zu=213,Ju=214,Mo=0,So=1,bo=2,rr=3,wo=4,Eo=5,To=6,Ao=7,el=0,Ku=1,ju=2,wi=0,Xc=1,qc=2,Yc=3,Ea=4,$c=5,Zc=6,Jc=7;var Kc=300,Gi=301,ps=302,Ta=303,Aa=304,Oi=1e3,mi=1001,Ro=1002,Ke=1003,nl=1004;var jc=1005;var Sn=1006,Qu=1007;var Is=1008;var In=1009,Qc=1010,th=1011,wr=1012,il=1013,oi=1014,En=1015,li=1016,sl=1017,rl=1018,Ls=1020,eh=35902,nh=35899,ih=1021,sh=1022,ci=1023,_i=1026,Ei=1027,al=1028,ol=1029,ms=1030,ll=1031;var cl=1033,Ra=33776,Ca=33777,Pa=33778,Ia=33779,hl=35840,ul=35841,fl=35842,dl=35843,pl=36196,ml=37492,gl=37496,_l=37488,xl=37489,La=37490,yl=37491,vl=37808,Ml=37809,Sl=37810,bl=37811,wl=37812,El=37813,Tl=37814,Al=37815,Rl=37816,Cl=37817,Pl=37818,Il=37819,Ll=37820,Dl=37821,Nl=36492,Ul=36494,Fl=36495,Ol=36283,Bl=36284,Da=36285,zl=36286;var Jr=2300,Co=2301,yo=2302,Rc=2303,Cc=2400,Pc=2401,Ic=2402;var tf=3200;var Na=0,ef=1,Vi="",on="srgb",Kr="srgb-linear",jr="linear",Ge="srgb";var vo=7680;var nf=519,sf=512,rf=513,af=514,rh=515,of=516,lf=517,ah=518,oh=519,cf=35044;var lh="300 es",Kn=2e3,ar=2001;function kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gd.Float16Array=Float16Array);function Vd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){let i=Qr("canvas");return i.style.display="block",i}var Wh={},or=null;function ch(...i){let t="THREE."+i.shift();or?or("log",t,...i):console.log(t,...i)}function uf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function we(...i){i=uf(i);let t="THREE."+i.shift();if(or)or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function be(...i){i=uf(i);let t="THREE."+i.shift();if(or)or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gi(...i){let t=i.join(" ");t in Wh||(Wh[t]=!0,we(...i))}function ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var df={[Mo]:Mo,[bo]:To,[wo]:wo,[rr]:Eo,[So]:So,[To]:bo,[Ao]:Ao,[Eo]:rr},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,qr=Math.PI/180,lr=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function hh(i,t){return(i%t+t)%t}function Hd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Wd(i,t,e){return i!==t?(e-i)/(t-i):0}function Yr(i,t,e){return(1-e)*i+e*t}function Xd(i,t,e,n){return Yr(i,t,1-Math.exp(-e*n))}function qd(i,t=1){return t-Math.abs(hh(i,t*2)-t)}function Yd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Zd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Jd(i,t){return i+Math.random()*(t-i)}function Kd(i){return i*(.5-Math.random())}function jd(i){i!==void 0&&(Xh=i);let t=Xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qd(i){return i*qr}function tp(i){return i*lr}function ep(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function np(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ua(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ip(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),g=r((t-n)/2),p=a((t-n)/2),u=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*c,l*g,l*p,o*h);break;case"YZY":i.set(l*p,o*c,l*g,o*h);break;case"ZXZ":i.set(l*g,l*p,o*c,o*h);break;case"XZX":i.set(o*c,l*_,l*u,o*h);break;case"YXY":i.set(l*u,o*c,l*_,o*h);break;case"ZYZ":i.set(l*_,l*u,o*c,o*h);break;default:we("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function mf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kl={DEG2RAD:qr,RAD2DEG:lr,generateUUID:Ds,clamp:Ce,euclideanModulo:hh,mapLinear:Hd,inverseLerp:Wd,lerp:Yr,damp:Xd,pingpong:qd,smoothstep:Yd,smootherstep:$d,randInt:Zd,randFloat:Jd,randFloatSpread:Kd,seededRandom:jd,degToRad:Qd,radToDeg:tp,isPowerOfTwo:ep,ceilPowerOfTwo:np,floorPowerOfTwo:Ua,setQuaternionFromProperEuler:ip,normalize:mf,denormalize:pf},jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],g=n[s+3],p=r[a+0],u=r[a+1],_=r[a+2],b=r[a+3];if(g!==b||l!==p||h!==u||c!==_){let m=l*p+h*u+c*_+g*b;m<0&&(p=-p,u=-u,_=-_,b=-b,m=-m);let f=1-o;if(m<.9995){let x=Math.acos(m),M=Math.sin(x);f=Math.sin(f*x)/M,o=Math.sin(o*x)/M,l=l*f+p*o,h=h*f+u*o,c=c*f+_*o,g=g*f+b*o}else{l=l*f+p*o,h=h*f+u*o,c=c*f+_*o,g=g*f+b*o;let x=1/Math.sqrt(l*l+h*h+c*c+g*g);l*=x,h*=x,c*=x,g*=x}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],g=r[a],p=r[a+1],u=r[a+2],_=r[a+3];return t[e]=o*_+c*g+l*u-h*p,t[e+1]=l*_+c*p+h*g-o*u,t[e+2]=h*_+c*u+o*p-l*g,t[e+3]=c*_-o*g-l*p-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),g=o(r/2),p=l(n/2),u=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=p*c*g+h*u*_,this._y=h*u*g-p*c*_,this._z=h*c*_+p*u*g,this._w=h*c*g-p*u*_;break;case"YXZ":this._x=p*c*g+h*u*_,this._y=h*u*g-p*c*_,this._z=h*c*_-p*u*g,this._w=h*c*g+p*u*_;break;case"ZXY":this._x=p*c*g-h*u*_,this._y=h*u*g+p*c*_,this._z=h*c*_+p*u*g,this._w=h*c*g-p*u*_;break;case"ZYX":this._x=p*c*g-h*u*_,this._y=h*u*g+p*c*_,this._z=h*c*_-p*u*g,this._w=h*c*g+p*u*_;break;case"YZX":this._x=p*c*g+h*u*_,this._y=h*u*g+p*c*_,this._z=h*c*_-p*u*g,this._w=h*c*g-p*u*_;break;case"XZY":this._x=p*c*g-h*u*_,this._y=h*u*g-p*c*_,this._z=h*c*_+p*u*g,this._w=h*c*g+p*u*_;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],g=e[10],p=n+o+g;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(c-l)*u,this._y=(r-h)*u,this._z=(a-s)*u}else if(n>o&&n>g){let u=2*Math.sqrt(1+n-o-g);this._w=(c-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+h)/u}else if(o>g){let u=2*Math.sqrt(1+o-n-g);this._w=(r-h)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+c)/u}else{let u=2*Math.sqrt(1+g-n-o);this._w=(a-s)/u,this._x=(r+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+l*h+a*g-o*c,this.y=n+l*c+o*h-r*g,this.z=s+l*g+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new H,qh=new Hn,Ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],g=n[7],p=n[2],u=n[5],_=n[8],b=s[0],m=s[3],f=s[6],x=s[1],M=s[4],y=s[7],A=s[2],w=s[5],d=s[8];return r[0]=a*b+o*x+l*A,r[3]=a*m+o*M+l*w,r[6]=a*f+o*y+l*d,r[1]=h*b+c*x+g*A,r[4]=h*m+c*M+g*w,r[7]=h*f+c*y+g*d,r[2]=p*b+u*x+_*A,r[5]=p*m+u*M+_*w,r[8]=p*f+u*y+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],g=c*a-o*h,p=o*l-c*r,u=h*r-a*l,_=e*g+n*p+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=g*b,t[1]=(s*h-c*n)*b,t[2]=(o*n-s*a)*b,t[3]=p*b,t[4]=(c*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=u*b,t[7]=(n*l-h*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sc.makeScale(t,e)),this}rotate(t){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sc=new Ae,Yh=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ge&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ge&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:t,whitePoint:n,transfer:jr,toXYZ:Yh,fromXYZ:$h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:Yh,fromXYZ:$h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var Oe=sp();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=Qr("canvas")),Ws.width=t.width,Ws.height=t.height;let s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rp=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rc(s[a].image)):r.push(rc(s[a]))}else r=rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}var ap=0,ac=new H,bn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mi,s=mi,r=Sn,a=Is,o=ci,l=In,h=i.DEFAULT_ANISOTROPY,c=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Ds(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){we(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){we(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Kc;bn.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],g=l[8],p=l[1],u=l[5],_=l[9],b=l[2],m=l[6],f=l[10];if(Math.abs(c-p)<.01&&Math.abs(g-b)<.01&&Math.abs(_-m)<.01){if(Math.abs(c+p)<.1&&Math.abs(g+b)<.1&&Math.abs(_+m)<.1&&Math.abs(h+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,y=(u+1)/2,A=(f+1)/2,w=(c+p)/4,d=(g+b)/4,v=(_+m)/4;return M>y&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=d/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=d/r,s=v/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-_)*(m-_)+(g-b)*(g-b)+(p-c)*(p-c));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(g-b)/x,this.z=(p-c)/x,this.w=Math.acos((h+u+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Io=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ve=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,h,c,g,p,u,_,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,g,p,u,_,b,m)}set(t,e,n,s,r,a,o,l,h,c,g,p,u,_,b,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=g,f[14]=p,f[3]=u,f[7]=_,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let p=a*c,u=a*g,_=o*c,b=o*g;e[0]=l*c,e[4]=-l*g,e[8]=h,e[1]=u+_*h,e[5]=p-b*h,e[9]=-o*l,e[2]=b-p*h,e[6]=_+u*h,e[10]=a*l}else if(t.order==="YXZ"){let p=l*c,u=l*g,_=h*c,b=h*g;e[0]=p+b*o,e[4]=_*o-u,e[8]=a*h,e[1]=a*g,e[5]=a*c,e[9]=-o,e[2]=u*o-_,e[6]=b+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*c,u=l*g,_=h*c,b=h*g;e[0]=p-b*o,e[4]=-a*g,e[8]=_+u*o,e[1]=u+_*o,e[5]=a*c,e[9]=b-p*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*c,u=a*g,_=o*c,b=o*g;e[0]=l*c,e[4]=_*h-u,e[8]=p*h+b,e[1]=l*g,e[5]=b*h+p,e[9]=u*h-_,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*h,_=o*l,b=o*h;e[0]=l*c,e[4]=b-p*g,e[8]=_*g+u,e[1]=g,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=u*g+_,e[10]=p-b*g}else if(t.order==="XZY"){let p=a*l,u=a*h,_=o*l,b=o*h;e[0]=l*c,e[4]=-g,e[8]=h*c,e[1]=p*g+b,e[5]=a*c,e[9]=u*g-_,e[2]=_*g-u,e[6]=o*c,e[10]=b*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(op,t,lp)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ji.crossVectors(n,zn),ji.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ji.crossVectors(n,zn)),ji.normalize(),Va.crossVectors(zn,ji),s[0]=ji.x,s[4]=Va.x,s[8]=zn.x,s[1]=ji.y,s[5]=Va.y,s[9]=zn.y,s[2]=ji.z,s[6]=Va.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],g=n[5],p=n[9],u=n[13],_=n[2],b=n[6],m=n[10],f=n[14],x=n[3],M=n[7],y=n[11],A=n[15],w=s[0],d=s[4],v=s[8],U=s[12],C=s[1],k=s[5],W=s[9],N=s[13],G=s[2],X=s[6],B=s[10],Q=s[14],st=s[3],z=s[7],j=s[11],J=s[15];return r[0]=a*w+o*C+l*G+h*st,r[4]=a*d+o*k+l*X+h*z,r[8]=a*v+o*W+l*B+h*j,r[12]=a*U+o*N+l*Q+h*J,r[1]=c*w+g*C+p*G+u*st,r[5]=c*d+g*k+p*X+u*z,r[9]=c*v+g*W+p*B+u*j,r[13]=c*U+g*N+p*Q+u*J,r[2]=_*w+b*C+m*G+f*st,r[6]=_*d+b*k+m*X+f*z,r[10]=_*v+b*W+m*B+f*j,r[14]=_*U+b*N+m*Q+f*J,r[3]=x*w+M*C+y*G+A*st,r[7]=x*d+M*k+y*X+A*z,r[11]=x*v+M*W+y*B+A*j,r[15]=x*U+M*N+y*Q+A*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],g=t[6],p=t[10],u=t[14],_=t[3],b=t[7],m=t[11],f=t[15],x=l*u-h*p,M=o*u-h*g,y=o*p-l*g,A=a*u-h*c,w=a*p-l*c,d=a*g-o*c;return e*(b*x-m*M+f*y)-n*(_*x-m*A+f*w)+s*(_*M-b*A+f*d)-r*(_*y-b*w+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],g=t[9],p=t[10],u=t[11],_=t[12],b=t[13],m=t[14],f=t[15],x=e*o-n*a,M=e*l-s*a,y=e*h-r*a,A=n*l-s*o,w=n*h-r*o,d=s*h-r*l,v=c*b-g*_,U=c*m-p*_,C=c*f-u*_,k=g*m-p*b,W=g*f-u*b,N=p*f-u*m,G=x*N-M*W+y*k+A*C-w*U+d*v;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return t[0]=(o*N-l*W+h*k)*X,t[1]=(s*W-n*N-r*k)*X,t[2]=(b*d-m*w+f*A)*X,t[3]=(p*w-g*d-u*A)*X,t[4]=(l*C-a*N-h*U)*X,t[5]=(e*N-s*C+r*U)*X,t[6]=(m*y-_*d-f*M)*X,t[7]=(c*d-p*y+u*M)*X,t[8]=(a*W-o*C+h*v)*X,t[9]=(n*C-e*W-r*v)*X,t[10]=(_*w-b*y+f*x)*X,t[11]=(g*y-c*w-u*x)*X,t[12]=(o*U-a*k-l*v)*X,t[13]=(e*k-n*U+s*v)*X,t[14]=(b*M-_*A-m*x)*X,t[15]=(c*A-g*M+p*x)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,g=o+o,p=r*h,u=r*c,_=r*g,b=a*c,m=a*g,f=o*g,x=l*h,M=l*c,y=l*g,A=n.x,w=n.y,d=n.z;return s[0]=(1-(b+f))*A,s[1]=(u+y)*A,s[2]=(_-M)*A,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(p+f))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(_+M)*d,s[9]=(m-x)*d,s[10]=(1-(p+b))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let h=1/a,c=1/o,g=1/l;return ei.elements[0]*=h,ei.elements[1]*=h,ei.elements[2]*=h,ei.elements[4]*=c,ei.elements[5]*=c,ei.elements[6]*=c,ei.elements[8]*=g,ei.elements[9]*=g,ei.elements[10]*=g,e.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Kn,l=!1){let h=this.elements,c=2*r/(e-t),g=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===Kn)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ar)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=g,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=b,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Kn,l=!1){let h=this.elements,c=2/(e-t),g=2/(n-s),p=-(e+t)/(e-t),u=-(n+s)/(n-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===Kn)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===ar)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=g,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=_,h[14]=b,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xs=new H,ei=new Ve,op=new H(0,0,0),lp=new H(1,1,1),ji=new H,Va=new H,zn=new H,Zh=new Ve,Jh=new Hn,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],g=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cp=0,Kh=new H,qs=new Hn,Ii=new Ve,Ha=new H,zr=new H,hp=new H,up=new Hn,jh=new H(1,0,0),Qh=new H(0,1,0),tu=new H(0,0,1),eu={type:"added"},fp={type:"removed"},Ys={type:"childadded",child:null},oc={type:"childremoved",child:null},lc=!0,cc=!0,Qe=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new xi,n=new Hn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ae}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=lc,this.matrixWorldAutoUpdate=cc,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis(tu,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis(tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(zr,Ha,this.up):Ii.lookAt(Ha,zr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Ii),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eu),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fp),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eu),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let g=l[h];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),g=a(t.shapes),p=a(t.skeletons),u=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),g.length>0&&(n.shapes=g),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cc=t}};Qe.DEFAULT_UP=new H(0,1,0);var ws=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),f=this._getHandJoint(h,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let c=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],p=c.position.distanceTo(g.position),u=.02,_=.005;h.inputState.pinching&&p>u+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=u-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ws;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},ys={h:0,s:0,l:0};function hc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=hh(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hc(a,r,t+1/3),this.g=hc(a,r,t),this.b=hc(a,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&we("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:we("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);we("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):we("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Oe.workingToColorSpace(_n.copy(this),t),Math.round(Ce(_n.r*255,0,255))*65536+Math.round(Ce(_n.g*255,0,255))*256+Math.round(Ce(_n.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let g=a-o;switch(h=c<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=on){Oe.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(ys),ni.s===0&&(ni.h=ys.h),ys.s===0&&(ys.h=ni.h);let n=Yr(ni.h,ys.h,e),s=Yr(ni.s,ys.s,e),r=Yr(ni.l,ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new fe;fe.NAMES=gf;var ea=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},is=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ii=new H,Li=new H,uc=new H,Di=new H,$s=new H,Zs=new H,nu=new H,fc=new H,dc=new H,pc=new H,mc=new We,gc=new We,_c=new We,na=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Li.subVectors(n,e),uc.subVectors(t,e);let a=ii.dot(ii),o=ii.dot(Li),l=ii.dot(uc),h=Li.dot(Li),c=Li.dot(uc),g=a*h-o*o;if(g===0)return r.set(0,0,0),null;let p=1/g,u=(h*l-o*c)*p,_=(a*c-o*l)*p;return r.set(1-u-_,_,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mc.setScalar(0),gc.setScalar(0),_c.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),_c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Li.subVectors(t,e),ii.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ii.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,n),Zs.subVectors(r,n),fc.subVectors(t,n);let l=$s.dot(fc),h=Zs.dot(fc);if(l<=0&&h<=0)return e.copy(n);dc.subVectors(t,s);let c=$s.dot(dc),g=Zs.dot(dc);if(c>=0&&g<=c)return e.copy(s);let p=l*g-c*h;if(p<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector($s,a);pc.subVectors(t,r);let u=$s.dot(pc),_=Zs.dot(pc);if(_>=0&&u<=_)return e.copy(r);let b=u*h-l*_;if(b<=0&&h>=0&&_<=0)return o=h/(h-_),e.copy(n).addScaledVector(Zs,o);let m=c*_-u*g;if(m<=0&&g-c>=0&&u-_>=0)return nu.subVectors(r,s),o=(g-c)/(g-c+(u-_)),e.copy(s).addScaledVector(nu,o);let f=1/(m+b+p);return a=b*f,o=p*f,e.copy(n).addScaledVector($s,a).addScaledVector(Zs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),Xa.subVectors(this.max,kr),Js.subVectors(t.a,kr),Ks.subVectors(t.b,kr),js.subVectors(t.c,kr),!xc(pp,Js,Ks,js,Xa)))return!1;Qi.subVectors(Ks,Js),ts.subVectors(js,Ks),vs.subVectors(Js,js);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-vs.z,vs.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,vs.z,0,-vs.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-vs.y,vs.x,0];return xc(e,Js,Ks,js,Xa)?(qa.crossVectors(Qi,ts),e=[qa.x,qa.y,qa.z],xc(e,Js,Ks,js,Xa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new H,new H,new H,new H,new H,new H,new H,new H],si=new H,Wa=new yi,Js=new H,Ks=new H,js=new H,Qi=new H,ts=new H,vs=new H,kr=new H,Xa=new H,qa=new H,Ms=new H,pp=[1,0,0,0,1,0,0,0,1];function xc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ms.fromArray(i,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),h=e.dot(Ms),c=n.dot(Ms);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var sn=new H,Ya=new jt,mp=0,Vn=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cf,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mf(t,this.array)}};var fr=class extends Vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var dr=class extends Vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends Vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},gp=new yi,Gr=new H,yc=new H,Bi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(yc)),this.expandByPoint(Gr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_p=0,Jn=new Ve,vc=new Qe,Qs=new H,kn=new yi,Vr=new yi,di=new H,$a=new H,Za=new H,$e=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?dr:fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return vc.lookAt(t),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?($a.addVectors(this.boundingBox.min,kn.min),Za.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint($a),this.boundingBox.expandByPoint(Za)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?($a.addVectors(kn.min,Vr.min),Za.addVectors(kn.max,Vr.max),kn.expandByPoint($a),kn.expandByPoint(Za)):(kn.expandByPoint(Vr.min),kn.expandByPoint(Vr.max))}kn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(di));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)di.fromBufferAttribute(o,h),l&&(Qs.fromBufferAttribute(t,h),di.add(Qs)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new H,l[U]=new H;let c=new H,g=new H,p=new H,u=new jt,_=new jt,b=new jt,m=new H,f=new H;function x(U,C,k){h[U]=h[C]=h[k]=1,c.fromBufferAttribute(n,U),g.fromBufferAttribute(n,C),p.fromBufferAttribute(n,k),u.fromBufferAttribute(r,U),_.fromBufferAttribute(r,C),b.fromBufferAttribute(r,k),g.sub(c),p.sub(c),_.sub(u),b.sub(u);let W=1/(_.x*b.y-b.x*_.y);isFinite(W)&&(m.copy(g).multiplyScalar(b.y).addScaledVector(p,-_.y).multiplyScalar(W),f.copy(p).multiplyScalar(_.x).addScaledVector(g,-b.x).multiplyScalar(W),o[U].add(m),o[C].add(m),o[k].add(m),l[U].add(f),l[C].add(f),l[k].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let U=0,C=M.length;U<C;++U){let k=M[U],W=k.start,N=k.count;for(let G=W,X=Math.min(t.count,W+N);G<X;G+=3)x(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let y=new H,A=new H,w=new H,d=new H;function v(U){w.fromBufferAttribute(s,U),d.copy(w);let C=o[U];y.copy(C),y.sub(w.multiplyScalar(w.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(d.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(d,y).normalize()),A.crossVectors(d,C);let W=A.dot(l[U])<0?-1:1;a.setXYZW(U,y.x,y.y,y.z,W)}for(let U=0,C=n.count;U<C;++U)h[U]&&v(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,h=new H,c=new H,g=new H;if(t)for(let p=0,u=t.count;p<u;p+=3){let _=t.getX(p+0),b=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),c.subVectors(a,r),g.subVectors(s,r),c.cross(g),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,b),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),c.subVectors(a,r),g.subVectors(s,r),c.cross(g),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,g=o.normalized,p=new h.constructor(l.length*c),u=0,_=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?u=l[b]*o.data.stride+o.offset:u=l[b]*c;for(let f=0;f<c;f++)p[_++]=h[u++]}return new Vn(p,c,g)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,g=h.length;c<g;c++){let p=h[c],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let g=0,p=h.length;g<p;g++){let u=h[g];c.push(u.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],g=r[h];for(let p=0,u=g.length;p<u;p++)c.push(g[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let g=a[h];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mc=new H,xp=new H,yp=new Ae,Gn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mc.subVectors(n,e).cross(xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yp.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vp=0,vi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=br,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Wc,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){we(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){we(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new H,Sc=new H,Ja=new H,Ka=new H,ss=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sc.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),Ka.copy(this.origin).sub(Sc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ja),o=Ka.dot(this.direction),l=-Ka.dot(Ja),h=Ka.lengthSq(),c=Math.abs(1-a*a),g,p,u,_;if(c>0)if(g=a*l-o,p=a*o-l,_=r*c,g>=0)if(p>=-_)if(p<=_){let b=1/c;g*=b,p*=b,u=g*(g+a*p+2*o)+p*(a*g+p+2*l)+h}else p=r,g=Math.max(0,-(a*p+o)),u=-g*g+p*(p+2*l)+h;else p=-r,g=Math.max(0,-(a*p+o)),u=-g*g+p*(p+2*l)+h;else p<=-_?(g=Math.max(0,-(-a*r+o)),p=g>0?-r:Math.min(Math.max(-r,-l),r),u=-g*g+p*(p+2*l)+h):p<=_?(g=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+h):(g=Math.max(0,-(a*r+o)),p=g>0?r:Math.min(Math.max(-r,-l),r),u=-g*g+p*(p+2*l)+h);else p=a>0?-r:r,g=Math.max(0,-(a*p+o)),u=-g*g+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Sc).addScaledVector(Ja,p),u}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,g=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),c>=0?(r=(t.min.y-p.y)*c,a=(t.max.y-p.y)*c):(r=(t.max.y-p.y)*c,a=(t.min.y-p.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-p.z)*g,l=(t.max.z-p.z)*g):(o=(t.max.z-p.z)*g,l=(t.min.z-p.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,g=t.x-a.x,p=t.y-a.y,u=t.z-a.z,_=e.x-a.x,b=e.y-a.y,m=e.z-a.z,f=n.x-a.x,x=n.y-a.y,M=n.z-a.z,y=Math.abs(l),A=Math.abs(h),w=Math.abs(c),d,v,U,C,k,W,N,G,X,B,Q,st;if(y>=A&&y>=w?(U=l,W=g,X=_,st=f,l>=0?(d=h,v=c,C=p,k=u,N=b,G=m,B=x,Q=M):(d=c,v=h,C=u,k=p,N=m,G=b,B=M,Q=x)):A>=w?(U=h,W=p,X=b,st=x,h>=0?(d=c,v=l,C=u,k=g,N=m,G=_,B=M,Q=f):(d=l,v=c,C=g,k=u,N=_,G=m,B=f,Q=M)):(U=c,W=u,X=m,st=M,c>=0?(d=l,v=h,C=g,k=p,N=_,G=b,B=f,Q=x):(d=h,v=l,C=p,k=g,N=b,G=_,B=x,Q=f)),U===0)return null;let z=d/U,j=v/U,J=1/U,ht=C-z*W,Pt=k-j*W,et=N-z*X,pt=G-j*X,ft=B-z*st,It=Q-j*st,Et=ft*pt-It*et,Bt=ht*It-Pt*ft,ee=et*Pt-pt*ht;if(s){if(Et<0||Bt<0||ee<0)return null}else if((Et<0||Bt<0||ee<0)&&(Et>0||Bt>0||ee>0))return null;let q=Et+Bt+ee;if(q===0)return null;let O=J*(Et*W+Bt*X+ee*st);return(q>0?O<0:O>0)?null:this.at(O/q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},iu=new Ve,Ss=new ss,ja=new Bi,su=new H,Qa=new H,to=new H,eo=new H,ru=new H,au=new H,ou=new H,no=new jt,io=new jt,so=new jt,bc=new We,ro=new We,lu=new H,ao=new H,Ne=class extends Qe{constructor(t=new $e,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ro.setScalar(0);for(let h=0,c=a.length;h<c;h++){let g=l[h];g!==0&&(bc.fromBufferAttribute(a[h],e),o?ro.addScaledVector(bc,g):ro.addScaledVector(bc.sub(n),g))}n.add(ro)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(ja.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(ja,su)===null||Ss.origin.distanceToSquared(su)>(t.far-t.near)**2))&&(iu.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(iu),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,g=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=p.length;_<b;_++){let m=p[_],f=a[m.materialIndex],x=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let y=x,A=M;y<A;y+=3){let w=o.getX(y),d=o.getX(y+1),v=o.getX(y+2);s=oo(this,f,t,n,h,c,g,w,d,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),b=Math.min(o.count,u.start+u.count);for(let m=_,f=b;m<f;m+=3){let x=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=oo(this,a,t,n,h,c,g,x,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=p.length;_<b;_++){let m=p[_],f=a[m.materialIndex],x=Math.max(m.start,u.start),M=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=x,A=M;y<A;y+=3){let w=y,d=y+1,v=y+2;s=oo(this,f,t,n,h,c,g,w,d,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),b=Math.min(l.count,u.start+u.count);for(let m=_,f=b;m<f;m+=3){let x=m,M=m+1,y=m+2;s=oo(this,a,t,n,h,c,g,x,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Mp(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ds,o),l===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ao);return h<e.near||h>e.far?null:{distance:h,point:ao.clone(),object:i}}function oo(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,Qa),i.getVertexAttribute("position",l,to),i.getVertexAttribute("position",h,eo);let c=Mp(i,t,e,n,Qa,to,eo,lu);if(c){let g=new H;na.getBarycoord(lu,Qa,to,eo,g),s&&(i.getVertexAttribute("uv",o,no),i.getVertexAttribute("uv",l,io),i.getVertexAttribute("uv",h,so),c.uv=new jt().addScaledVector(no,g.x).addScaledVector(io,g.y).addScaledVector(so,g.z)),r&&(i.getVertexAttribute("uv1",o,no),i.getVertexAttribute("uv1",l,io),i.getVertexAttribute("uv1",h,so),c.uv1=new jt().addScaledVector(no,g.x).addScaledVector(io,g.y).addScaledVector(so,g.z)),a&&(i.getVertexAttribute("normal",o,ru),i.getVertexAttribute("normal",l,au),i.getVertexAttribute("normal",h,ou),c.normal=new H().addScaledVector(ru,g.x).addScaledVector(au,g.y).addScaledVector(ou,g.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let p={a:o,b:l,c:h,normal:new H,materialIndex:0};na.getNormal(Qa,to,eo,p.normal),c.face=p,c.barycoord=g}return c}var ia=class extends bn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=Ke,c=Ke,g,p){super(null,a,o,l,h,c,s,r,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class extends Vn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new Ve,cu=new Ve,lo=[],hu=new yi,Sp=new Ve,Hr=new Ne,Wr=new Bi,Pn=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),hu.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(hu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Wr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),cu.multiplyMatrices(n,tr),Hr.matrixWorld=cu,Hr.raycast(t,lo);for(let a=0,o=lo.length;a<o;a++){let l=lo[a];l.instanceId=r,l.object=this,e.push(l)}lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ia(new Float32Array(s*this.count),s,this.count,al,En));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new Bi,bp=new jt(.5,.5),co=new H,rs=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],g=r[5],p=r[6],u=r[7],_=r[8],b=r[9],m=r[10],f=r[11],x=r[12],M=r[13],y=r[14],A=r[15];if(s[0].setComponents(h-a,u-c,f-_,A-x).normalize(),s[1].setComponents(h+a,u+c,f+_,A+x).normalize(),s[2].setComponents(h+o,u+g,f+b,A+M).normalize(),s[3].setComponents(h-o,u-g,f-b,A-M).normalize(),n)s[4].setComponents(l,p,m,y).normalize(),s[5].setComponents(h-l,u-p,f-m,A-y).normalize();else if(s[4].setComponents(h-l,u-p,f-m,A-y).normalize(),e===Kn)s[5].setComponents(h+l,u+p,f+m,A+y).normalize();else if(e===ar)s[5].setComponents(l,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=bp.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(co.x=s.normal.x>0?t.max.x:t.min.x,co.y=s.normal.y>0?t.max.y:t.min.y,co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uu=new Ve,Do=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(uu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Mi=class extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fu=new Ve,Lc=new ss,ho=new Bi,uo=new H,zi=class extends Qe{constructor(t=new $e,e=new Mi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;fu.copy(s).invert(),Lc.copy(t.ray).applyMatrix4(fu);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=n.index,g=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let _=p,b=u;_<b;_++){let m=h.getX(_);uo.fromBufferAttribute(g,m),du(uo,m,l,s,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(g.count,a.start+a.count);for(let _=p,b=u;_<b;_++)uo.fromBufferAttribute(g,_),du(uo,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function du(i,t,e,n,s,r,a){let o=Lc.distanceSqToPoint(i);if(o<e){let l=new H;Lc.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sa=class extends bn{constructor(t=[],e=Gi,n,s,r,a,o,l,h,c){super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Si=class extends bn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends bn{constructor(t,e,n=oi,s,r,a,o=Ke,l=Ke,h,c=_i,g=1){if(c!==_i&&c!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends ki{constructor(t,e=oi,n=Gi,s,r,a=Ke,o=Ke,l,h=_i){let c={width:t,height:t,depth:1},g=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,l,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},aa=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},as=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],g=[],p=0,u=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(g,2));function _(b,m,f,x,M,y,A,w,d,v,U){let C=y/d,k=A/v,W=y/2,N=A/2,G=w/2,X=d+1,B=v+1,Q=0,st=0,z=new H;for(let j=0;j<B;j++){let J=j*k-N;for(let ht=0;ht<X;ht++){let Pt=ht*C-W;z[b]=Pt*x,z[m]=J*M,z[f]=G,h.push(z.x,z.y,z.z),z[b]=0,z[m]=0,z[f]=w>0?1:-1,c.push(z.x,z.y,z.z),g.push(ht/d),g.push(1-j/v),Q+=1}}for(let j=0;j<v;j++)for(let J=0;J<d;J++){let ht=p+J+X*j,Pt=p+J+X*(j+1),et=p+(J+1)+X*(j+1),pt=p+(J+1)+X*j;l.push(ht,Pt,pt),l.push(Pt,et,pt),st+=6}o.addGroup(u,st,U),u+=st,p+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var wn=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],g=[],p=[],u=[],_=0,b=[],m=n/2,f=0;x(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(p,3)),this.setAttribute("uv",new Re(u,2));function x(){let y=new H,A=new H,w=0,d=(e-t)/n;for(let v=0;v<=r;v++){let U=[],C=v/r,k=C*(e-t)+t;for(let W=0;W<=s;W++){let N=W/s,G=N*l+o,X=Math.sin(G),B=Math.cos(G);A.x=k*X,A.y=-C*n+m,A.z=k*B,g.push(A.x,A.y,A.z),y.set(X,d,B).normalize(),p.push(y.x,y.y,y.z),u.push(N,1-C),U.push(_++)}b.push(U)}for(let v=0;v<s;v++)for(let U=0;U<r;U++){let C=b[U][v],k=b[U+1][v],W=b[U+1][v+1],N=b[U][v+1];(t>0||U!==0)&&(c.push(C,k,N),w+=3),(e>0||U!==r-1)&&(c.push(k,W,N),w+=3)}h.addGroup(f,w,0),f+=w}function M(y){let A=_,w=new jt,d=new H,v=0,U=y===!0?t:e,C=y===!0?1:-1;for(let W=1;W<=s;W++)g.push(0,m*C,0),p.push(0,C,0),u.push(.5,.5),_++;let k=_;for(let W=0;W<=s;W++){let G=W/s*l+o,X=Math.cos(G),B=Math.sin(G);d.x=U*B,d.y=m*C,d.z=U*X,g.push(d.x,d.y,d.z),p.push(0,C,0),w.x=X*.5+.5,w.y=B*.5*C+.5,u.push(w.x,w.y),_++}for(let W=0;W<s;W++){let N=A+W,G=k+W;y===!0?c.push(G,G+1,N):c.push(G+1,G,N),v+=3}h.addGroup(f,v,y===!0?1:2),f+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},os=class i extends wn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},No=class i extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new H,y=new H,A=new H;for(let w=0;w<e.length;w+=3)u(e[w+0],M),u(e[w+1],y),u(e[w+2],A),l(M,y,A,x)}function l(x,M,y,A){let w=A+1,d=[];for(let v=0;v<=w;v++){d[v]=[];let U=x.clone().lerp(y,v/w),C=M.clone().lerp(y,v/w),k=w-v;for(let W=0;W<=k;W++)W===0&&v===w?d[v][W]=U:d[v][W]=U.clone().lerp(C,W/k)}for(let v=0;v<w;v++)for(let U=0;U<2*(w-v)-1;U++){let C=Math.floor(U/2);U%2===0?(p(d[v][C+1]),p(d[v+1][C]),p(d[v][C])):(p(d[v][C+1]),p(d[v+1][C+1]),p(d[v+1][C]))}}function h(x){let M=new H;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(x),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function c(){let x=new H;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let y=m(x)/2/Math.PI+.5,A=f(x)/Math.PI+.5;a.push(y,1-A)}_(),g()}function g(){for(let x=0;x<a.length;x+=6){let M=a[x+0],y=a[x+2],A=a[x+4],w=Math.max(M,y,A),d=Math.min(M,y,A);w>.9&&d<.1&&(M<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function u(x,M){let y=x*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function _(){let x=new H,M=new H,y=new H,A=new H,w=new jt,d=new jt,v=new jt;for(let U=0,C=0;U<r.length;U+=9,C+=6){x.set(r[U+0],r[U+1],r[U+2]),M.set(r[U+3],r[U+4],r[U+5]),y.set(r[U+6],r[U+7],r[U+8]),w.set(a[C+0],a[C+1]),d.set(a[C+2],a[C+3]),v.set(a[C+4],a[C+5]),A.copy(x).add(M).add(y).divideScalar(3);let k=m(A);b(w,C+0,x,k),b(d,C+2,M,k),b(v,C+4,y,k)}}function b(x,M,y,A){A<0&&x.x===1&&(a[M]=x.x-1),y.x===0&&y.z===0&&(a[M]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){we("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],p=n[s+1]-c,u=(a-c)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new jt:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new Ve;for(let u=0;u<=t;u++){let _=u/t;s[u]=this.getTangentAt(_,new H)}r[0]=new H,a[0]=new H;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),g=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),g<=h&&(h=g,n.set(0,1,0)),p<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Ce(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,_))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ce(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],u*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),g=Math.sin(this.aRotation),p=l-this.aX,u=h-this.aY;l=p*c-u*g+this.aX,h=p*g+u*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uo=class extends mr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,g){let p=(a-r)/h-(o-r)/(h+c)+(o-a)/c,u=(o-a)/c-(l-a)/(c+g)+(l-o)/g;p*=c,u*=c,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var pu=new H,mu=new H,wc=new fh,Ec=new fh,Tc=new fh,oa=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(mu.subVectors(s[0],s[1]).add(s[0]),h=mu);let g=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=pu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(g),u),b=Math.pow(g.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(c),u);b<1e-4&&(b=1),_<1e-4&&(_=b),m<1e-4&&(m=b),wc.initNonuniformCatmullRom(h.x,g.x,p.x,c.x,_,b,m),Ec.initNonuniformCatmullRom(h.y,g.y,p.y,c.y,_,b,m),Tc.initNonuniformCatmullRom(h.z,g.z,p.z,c.z,_,b,m)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(h.x,g.x,p.x,c.x,this.tension),Ec.initCatmullRom(h.y,g.y,p.y,c.y,this.tension),Tc.initCatmullRom(h.z,g.z,p.z,c.z,this.tension));return n.set(wc.calc(l),Ec.calc(l),Tc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function wp(i,t){let e=1-i;return e*e*t}function Ep(i,t){return 2*(1-i)*i*t}function Tp(i,t){return i*i*t}function $r(i,t,e,n){return wp(i,t)+Ep(i,e)+Tp(i,n)}function Ap(i,t){let e=1-i;return e*e*e*t}function Rp(i,t){let e=1-i;return 3*e*e*i*t}function Cp(i,t){return 3*(1-i)*i*i*t}function Pp(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return Ap(i,t)+Rp(i,e)+Cp(i,n)+Pp(i,s)}var la=class extends Xn{constructor(t=new jt,e=new jt,n=new jt,s=new jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends Xn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y),Zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends Xn{constructor(t=new jt,e=new jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Xn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Xn{constructor(t=new jt,e=new jt,n=new jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends Xn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y),$r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new jt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(gu(o,l.x,h.x,c.x,g.x),gu(o,l.y,h.y,c.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new jt().fromArray(s))}return this}},_u=Object.freeze({__proto__:null,ArcCurve:Uo,CatmullRomCurve3:oa,CubicBezierCurve:la,CubicBezierCurve3:Fo,EllipseCurve:mr,LineCurve:ca,LineCurve3:Oo,QuadraticBezierCurve:ha,QuadraticBezierCurve3:Bo,SplineCurve:ua}),zo=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _u[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new _u[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Es=class extends zo{constructor(t){super(),this.type="Path",this.currentPoint=new jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ca(this.currentPoint.clone(),new jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ha(this.currentPoint.clone(),new jt(t,e),new jt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new la(this.currentPoint.clone(),new jt(t,e),new jt(n,s),new jt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ua(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new mr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let g=h.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gr=class extends Es{constructor(t){super(t),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Es().fromJSON(s))}return this}};function Ip(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_f(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=Fp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let c=o,g=l;for(let p=e;p<s;p+=e){let u=i[p],_=i[p+1];u<o&&(o=u),_<l&&(l=_),u>c&&(c=u),_>g&&(g=_)}h=Math.max(c-o,g-l),h=h!==0?32767/h:0}return fa(r,a,e,o,l,h,0),a}function _f(i,t,e,n,s){let r;if(s===Yp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=xu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xu(a/n|0,i[a],i[a+1],r);return r&&_r(r,r.next)&&(pa(r),r=r.next),r}function Ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_r(e,e.next)||Je(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Gp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?Dp(i,n,s,r):Lp(i)){t.push(l.i,i.i,h.i),pa(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Np(Ts(i),t),fa(i,t,e,n,s,r,2)):a===2&&Up(i,t,e,n,s,r):fa(Ts(i),t,e,n,s,r,1);break}}}function Lp(i){let t=i.prev,e=i,n=i.next;if(Je(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=Math.min(s,r,a),g=Math.min(o,l,h),p=Math.max(s,r,a),u=Math.max(o,l,h),_=n.next;for(;_!==t;){if(_.x>=c&&_.x<=p&&_.y>=g&&_.y<=u&&Xr(s,o,r,l,a,h,_.x,_.y)&&Je(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Dp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Je(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,g=r.y,p=a.y,u=Math.min(o,l,h),_=Math.min(c,g,p),b=Math.max(o,l,h),m=Math.max(c,g,p),f=Dc(u,_,t,e,n),x=Dc(b,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=f&&y&&y.z<=x;){if(M.x>=u&&M.x<=b&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&Xr(o,c,l,g,h,p,M.x,M.y)&&Je(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=u&&y.x<=b&&y.y>=_&&y.y<=m&&y!==s&&y!==a&&Xr(o,c,l,g,h,p,y.x,y.y)&&Je(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=f;){if(M.x>=u&&M.x<=b&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&Xr(o,c,l,g,h,p,M.x,M.y)&&Je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=u&&y.x<=b&&y.y>=_&&y.y<=m&&y!==s&&y!==a&&Xr(o,c,l,g,h,p,y.x,y.y)&&Je(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Np(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_r(n,s)&&yf(n,e,e.next,s)&&da(n,s)&&da(s,n)&&(t.push(n.i,e.i,s.i),pa(e),pa(e.next),e=i=s),e=e.next}while(e!==i);return Ts(e)}function Up(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wp(a,o)){let l=vf(a,o);a=Ts(a,a.next),l=Ts(l,l.next),fa(a,t,e,n,s,r,0),fa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=_f(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(Hp(h))}s.sort(Op);for(let r=0;r<s.length;r++)e=Bp(s[r],e);return e}function Op(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Bp(i,t){let e=zp(i,t);if(!e)return t;let n=vf(e,i);return Ts(n,n.next),Ts(e,e.next)}function zp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(_r(i,e))return e;do{if(_r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,a=e.x<e.next.x?e:e.next,g===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&xf(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);da(e,i)&&(g<c||g===c&&(e.x>a.x||e.x===a.x&&kp(a,e)))&&(a=e,c=g)}e=e.next}while(e!==o);return a}function kp(i,t){return Je(i.prev,i,t.prev)<0&&Je(t.next,i,i.next)<0}function Gp(i,t,e,n){let s=i;do s.z===0&&(s.z=Dc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vp(s)}function Vp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Dc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&xf(i,t,e,n,s,r,a,o)}function Wp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xp(i,t)&&(da(i,t)&&da(t,i)&&qp(i,t)&&(Je(i.prev,i,t.prev)||Je(i,t.prev,t))||_r(i,t)&&Je(i.prev,i,i.next)>0&&Je(t.prev,t,t.next)>0)}function Je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _r(i,t){return i.x===t.x&&i.y===t.y}function yf(i,t,e,n){let s=po(Je(i,t,e)),r=po(Je(i,t,n)),a=po(Je(e,n,i)),o=po(Je(e,n,t));return!!(s!==r&&a!==o||s===0&&fo(i,e,t)||r===0&&fo(i,n,t)||a===0&&fo(e,i,n)||o===0&&fo(e,t,n))}function fo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function po(i){return i>0?1:i<0?-1:0}function Xp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function da(i,t){return Je(i.prev,i,i.next)<0?Je(i,t,i.next)>=0&&Je(i,i.prev,t)>=0:Je(i,t,i.prev)<0||Je(i,i.next,t)<0}function qp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vf(i,t){let e=Nc(i.i,i.x,i.y),n=Nc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xu(i,t,e,n){let s=Nc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Uc=class{static triangulate(t,e,n=2){return Ip(t,e,n)}},ns=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yu(t),vu(n,t);let a=t.length;e.forEach(yu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,vu(n,e[l]);let o=Uc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var As=class i extends No{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var qn=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,g=t/o,p=e/l,u=[],_=[],b=[],m=[];for(let f=0;f<c;f++){let x=f*p-a;for(let M=0;M<h;M++){let y=M*g-r;_.push(y,-x,0),b.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let M=x+h*f,y=x+h*(f+1),A=x+1+h*(f+1),w=x+1+h*f;u.push(M,y,w),u.push(y,A,w)}this.setIndex(u),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(b,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ma=class i extends $e{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],c=[],g=t,p=(e-t)/s,u=new H,_=new jt;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let f=r+m/n*a;u.x=g*Math.cos(f),u.y=g*Math.sin(f),l.push(u.x,u.y,u.z),h.push(0,0,1),_.x=(u.x/e+1)/2,_.y=(u.y/e+1)/2,c.push(_.x,_.y)}g+=p}for(let b=0;b<s;b++){let m=b*(n+1);for(let f=0;f<n;f++){let x=f+m,M=x,y=x+n+1,A=x+n+2,w=x+1;o.push(M,y,w),o.push(y,A,w)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ga=class i extends $e{constructor(t=new gr([new jt(0,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(a,2));function h(c){let g=s.length/3,p=c.extractPoints(e),u=p.shape,_=p.holes;ns.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,f=_.length;m<f;m++){let x=_[m];ns.isClockWise(x)===!0&&(_[m]=x.reverse())}let b=ns.triangulateShape(u,_);for(let m=0,f=_.length;m<f;m++){let x=_[m];u=u.concat(x)}for(let m=0,f=u.length;m<f;m++){let x=u[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,f=b.length;m<f;m++){let x=b[m],M=x[0]+g,y=x[1]+g,A=x[2]+g;n.push(M,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return $p(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function $p(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var xr=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],g=new H,p=new H,u=[],_=[],b=[],m=[];for(let f=0;f<=n;f++){let x=[],M=f/n,y=a+M*o,A=t*Math.cos(y),w=Math.sqrt(t*t-A*A),d=0;f===0&&a===0?d=.5/e:f===n&&l===Math.PI&&(d=-.5/e);for(let v=0;v<=e;v++){let U=v/e,C=s+U*r;g.x=-w*Math.cos(C),g.y=A,g.z=w*Math.sin(C),_.push(g.x,g.y,g.z),p.copy(g).normalize(),b.push(p.x,p.y,p.z),m.push(U+d,1-M),x.push(h++)}c.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){let M=c[f][x+1],y=c[f][x],A=c[f+1][x],w=c[f+1][x+1];(f!==0||a>0)&&u.push(M,y,w),(f!==n-1||l<Math.PI)&&u.push(y,A,w)}this.setIndex(u),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(b,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mu(s))s.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var Mf={clone:Ns,merge:xn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ko=class extends bi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_a=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pn=class extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=el,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Go=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=t,o=2*e-n;break;case Ic:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:a=t,l=2*n-e;break;case Ic:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,u=this._weightNext,_=(n-e)/(s-e),b=_*_,m=b*_,f=-p*m+2*p*b-p*_,x=(1+p)*m+(-1.5-2*p)*b+(-.5+p)*_+1,M=(-1-u)*m+(1.5+u)*b+.5*_,y=u*m-u*b;for(let A=0;A!==o;++A)r[A]=f*a[c+A]+x*a[h+A]+M*a[l+A]+y*a[g+A];return r}},Wo=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),g=1-c;for(let p=0;p!==o;++p)r[p]=a[h+p]*g+a[l+p]*c;return r}},Xo=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qo=class extends ls{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,g=this.outTangents;if(!c||!g){let _=(n-e)/(s-e),b=1-_;for(let m=0;m!==o;++m)r[m]=a[h+m]*b+a[l+m]*_;return r}let p=o*2,u=t-1;for(let _=0;_!==o;++_){let b=a[h+_],m=a[l+_],f=u*p+_*2,x=g[f],M=g[f+1],y=t*p+_*2,A=c[y],w=c[y+1],d=Qp(n,e,x,A,s);r[_]=Sf(d,b,M,w,m)}return r}};function Sf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function jp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Qp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Sf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=jp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),mo(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Co:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break;case Rc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return we("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;mo(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;mo(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(be("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(be("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){be("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){be("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Vd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){be("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let g=o*n,p=g-n,u=g+n;for(let _=0;_!==n;++_){let b=e[g+_];if(b!==e[p+_]||b!==e[u+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[g+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Co;var cs=class extends Yn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Jr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="color";var $o=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="number";var Zo=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)Hn.slerpFlat(r,0,a,h-o,a,h,l);return r}},xa=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Yn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Jr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="vector";var Ko=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,g){return h.push(c,g),this},this.removeHandler=function(c){let g=h.indexOf(c);return g!==-1&&h.splice(g,2),this},this.getHandler=function(c){for(let g=0,p=h.length;g<p;g+=2){let u=h[g],_=h[g+1];if(u.global&&(u.lastIndex=0),u.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bf=new Ko,jo=class{constructor(t){this.manager=t!==void 0?t:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ya=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},va=class extends ya{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ac=new Ve,wu=new H,Eu=new H,Qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ac,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},go=new H,_o=new Hn,pi=new H,Ma=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(go,_o,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,_o,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(go,_o,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,_o,pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},es=new H,Tu=new jt,Au=new jt,Mn=class extends Ma{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,Tu,Au),e.subVectors(Au,Tu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sa=class extends Ma{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fc=class extends Qo{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Fc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var nr=-90,ir=1,yr=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new Mn(nr,ir,t,e);r.layers=this.layers,this.add(r);let a=new Mn(nr,ir,t,e);a.layers=this.layers,this.add(a);let o=new Mn(nr,ir,t,e);o.layers=this.layers,this.add(o);let l=new Mn(nr,ir,t,e);l.layers=this.layers,this.add(l);let h=new Mn(nr,ir,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(g,p,u),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},tl=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ph="\\[\\]\\.:\\/",tm=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",em="[^"+ph.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",mh),im=/(WCOD+)?/.source.replace("WCOD",em),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),am=new RegExp("^"+nm+im+sm+rm+"$"),om=["material","materials","bones","map"],xo=["__proto__","constructor","prototype"],Oc=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(t){let e=am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){we("PropertyBinding: No target node found for track: "+this.path+".");return}if(xo.includes(n)||xo.includes(e.objectIndex)||xo.includes(s)||xo.includes(r)){be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;be("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Oc;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var By=new Float32Array(1);var Ru=new Ve,vr=class{constructor(t,e,n=0,s=1/0){this.ray=new ss(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):be("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ru.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ru),this}intersectObject(t,e=!0,n=[]){return Bc(t,this,n,e),n.sort(Cu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Bc(t[s],this,n,e);return n.sort(Cu),n}};function Cu(i,t){return i.distance-t.distance}function Bc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bc(r[a],t,e,!0)}}var Mr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var zc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var wa=class extends ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function gh(i,t,e,n){let s=lm(n);switch(e){case ih:return i*t;case al:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case ms:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case sh:return i*t*3/s.components*s.byteLength;case ci:return i*t*4/s.components*s.byteLength;case cl:return i*t*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:case dl:return Math.max(i,16)*Math.max(t,8)/4;case hl:case fl:return Math.max(i,8)*Math.max(t,8)/2;case pl:case ml:case _l:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gl:case La:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nl:case Ul:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Da:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lm(i){switch(i){case In:case Qc:return{byteLength:1,components:1};case wr:case th:case li:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case oi:case il:case En:return{byteLength:4,components:1};case eh:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gm(i){let t=new WeakMap;function e(l,h){let c=l.array,g=l.usage,p=c.byteLength,u=i.createBuffer();i.bindBuffer(h,u),i.bufferData(h,c,g),l.onUploadCallback();let _;if(c instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=i.HALF_FLOAT;else if(c instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=i.SHORT;else if(c instanceof Uint32Array)_=i.UNSIGNED_INT;else if(c instanceof Int32Array)_=i.INT;else if(c instanceof Int8Array)_=i.BYTE;else if(c instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,c){let g=h.array,p=h.updateRanges;if(i.bindBuffer(c,l),p.length===0)i.bufferSubData(c,0,g);else{p.sort(s);let u=0;for(let _=1;_<p.length;_++){let b=p[u],m=p[_];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++u,p[u]=m)}p.length=u+1;for(let _=0,b=p.length;_<b;_++){let m=p[_];i.bufferSubData(c,m.start*g.BYTES_PER_ELEMENT,g,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=t.get(l);(!g||g.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Gm=`vec3 transformedNormal = objectNormal;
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
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l0=`#ifdef USE_ANISOTROPY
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,p0=`uniform sampler2D dfgLUT;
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
}`,m0=`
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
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
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,D0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform float backgroundBlurriness;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Eg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:_m,alphahash_pars_fragment:xm,alphamap_fragment:ym,alphamap_pars_fragment:vm,alphatest_fragment:Mm,alphatest_pars_fragment:Sm,aomap_fragment:bm,aomap_pars_fragment:wm,batching_pars_vertex:Em,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Rm,bsdfs:Cm,iridescence_fragment:Pm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Um,color_fragment:Fm,color_pars_fragment:Om,color_pars_vertex:Bm,color_vertex:zm,common:km,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Vm,displacementmap_vertex:Hm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:$m,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Jm,envmap_pars_vertex:Km,envmap_physical_pars_fragment:l0,envmap_vertex:jm,fog_vertex:Qm,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:a0,lights_pars_begin:o0,lights_toon_fragment:c0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:f0,lights_physical_fragment:d0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:_0,lightprobes_pars_fragment:x0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:S0,map_fragment:b0,map_pars_fragment:w0,map_particle_fragment:E0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:R0,morphinstance_vertex:C0,morphcolor_vertex:P0,morphnormal_vertex:I0,morphtarget_pars_vertex:L0,morphtarget_vertex:D0,normal_fragment_begin:N0,normal_fragment_maps:U0,normal_pars_fragment:F0,normal_pars_vertex:O0,normal_vertex:B0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:H0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:$0,dithering_pars_fragment:Z0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:Q0,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:ag,specularmap_pars_fragment:og,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:fg,uv_pars_vertex:dg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:_g,backgroundCube_vert:xg,backgroundCube_frag:yg,cube_vert:vg,cube_frag:Mg,depth_vert:Sg,depth_frag:bg,distance_vert:wg,distance_frag:Eg,equirect_vert:Tg,equirect_frag:Ag,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Pg,meshbasic_frag:Ig,meshlambert_vert:Lg,meshlambert_frag:Dg,meshmatcap_vert:Ng,meshmatcap_frag:Ug,meshnormal_vert:Fg,meshnormal_frag:Og,meshphong_vert:Bg,meshphong_frag:zg,meshphysical_vert:kg,meshphysical_frag:Gg,meshtoon_vert:Vg,meshtoon_frag:Hg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:$g,sprite_frag:Zg},Ba=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new as(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Cs});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===Is&&(e.minFilter=Sn),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new Ne(new as(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Gi||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wl(i,t,e){return new Ba(i,{minFilter:Is,generateMipmaps:t,type:li,colorSpace:Kr,depthBuffer:e})}function Ar(i,t,e){return new bi({name:i,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:e,side:ln,blending:Cs,depthTest:!1,depthWrite:!1})}function wf(i){return Ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ef(i){return Ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jg=256,Tf=256,Kg=512,yh=class{constructor(t){this._cubeMapGenerator=new Hl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ua(6/r),16),Jg),o=Math.min(2*a,Tf),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wl(a,!1,!1),n.texture.minFilter=Sn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jg());let p=this._blurMaterial.uniforms;return p.envMap.value=g.texture,p.falloff.value=-.5/(c*c),p.level.value=Math.log2(g.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gi||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ua(s),Tf),Kg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function jg(){return Ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ae={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Ai={basic:{uniforms:xn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:xn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:xn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:xn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:xn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new fe(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:xn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:xn([ae.points,ae.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:xn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:xn([ae.common,ae.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:xn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:xn([ae.sprite,ae.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:xn([ae.common,ae.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:xn([ae.lights,ae.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Ai.physical={uniforms:xn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Gl={r:0,b:0,g:0},Qg=new Ve,qf=new Ae;qf.set(-1,0,0,0,1,0,0,0,1);function t_(i,t,e,n,s,r){let a=new fe(0),o=s===!0?0:1,l,h,c=null,g=0,p=null,u=new WeakMap,_=null;function b(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let d=w.mapping;(d===Gi||d===ps||d===Ta||d===Aa)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(A):w=t.get(w)}return w}function m(A){let w=A.background,d=u.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},u.set(A,d));let v=A.backgroundBlurriness;if(d.texture!==w||d.version!==w.pmremVersion||d.blurriness!==v){let U=w.image;if(!(U&&(w.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;_===null&&(_=new yh(i)),d.renderTarget=_.fromTexture(w,v,d.renderTarget),d.texture!==w&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),w.addEventListener("dispose",d.onTextureDispose),d.texture=w),d.version=w.pmremVersion,d.blurriness=v}return d.renderTarget.texture}function f(A){let w=!1,d=b(A);d===null?M(a,o):d&&d.isColor&&(M(d,1),w=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,w){let d=b(w);d&&d.isCubeTexture?(h===void 0&&(h=new Ne(new as(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Ns(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,U,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=d,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(w.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(qf),h.material.toneMapped=Oe.getTransfer(d.colorSpace)!==Ge,(c!==d||g!==d.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,c=d,g=d.version,p=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Ne(new qn(2,2),new bi({name:"BackgroundMaterial",uniforms:Ns(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(d.colorSpace)!==Ge,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(c!==d||g!==d.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,c=d,g=d.version,p=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,w){A.getRGB(Gl,dh(i)),e.buffers.color.setClear(Gl.r,Gl.g,Gl.b,w,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:f,addToRenderList:x,dispose:y}}function e_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(k,W,N,G,X){let B=!1,Q=g(k,G,N,W);r!==Q&&(r=Q,h(r.object)),B=u(k,G,N,X),B&&_(k,G,N,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(k,W,N,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function h(k){return i.bindVertexArray(k)}function c(k){return i.deleteVertexArray(k)}function g(k,W,N,G){let X=G.wireframe===!0,B=n[W.id];B===void 0&&(B={},n[W.id]=B);let Q=k.isInstancedMesh===!0?k.id:0,st=B[Q];st===void 0&&(st={},B[Q]=st);let z=st[N.id];z===void 0&&(z={},st[N.id]=z);let j=z[X];return j===void 0&&(j=p(l()),z[X]=j),j}function p(k){let W=[],N=[],G=[];for(let X=0;X<e;X++)W[X]=0,N[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:N,attributeDivisors:G,object:k,attributes:{},index:null}}function u(k,W,N,G){let X=r.attributes,B=W.attributes,Q=0,st=N.getAttributes();for(let z in st)if(st[z].location>=0){let J=X[z],ht=B[z];if(ht===void 0&&(z==="instanceMatrix"&&k.instanceMatrix&&(ht=k.instanceMatrix),z==="instanceColor"&&k.instanceColor&&(ht=k.instanceColor)),J===void 0||J.attribute!==ht||ht&&J.data!==ht.data)return!0;Q++}return r.attributesNum!==Q||r.index!==G}function _(k,W,N,G){let X={},B=W.attributes,Q=0,st=N.getAttributes();for(let z in st)if(st[z].location>=0){let J=B[z];J===void 0&&(z==="instanceMatrix"&&k.instanceMatrix&&(J=k.instanceMatrix),z==="instanceColor"&&k.instanceColor&&(J=k.instanceColor));let ht={};ht.attribute=J,J&&J.data&&(ht.data=J.data),X[z]=ht,Q++}r.attributes=X,r.attributesNum=Q,r.index=G}function b(){let k=r.newAttributes;for(let W=0,N=k.length;W<N;W++)k[W]=0}function m(k){f(k,0)}function f(k,W){let N=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;N[k]=1,G[k]===0&&(i.enableVertexAttribArray(k),G[k]=1),X[k]!==W&&(i.vertexAttribDivisor(k,W),X[k]=W)}function x(){let k=r.newAttributes,W=r.enabledAttributes;for(let N=0,G=W.length;N<G;N++)W[N]!==k[N]&&(i.disableVertexAttribArray(N),W[N]=0)}function M(k,W,N,G,X,B,Q){Q===!0?i.vertexAttribIPointer(k,W,N,X,B):i.vertexAttribPointer(k,W,N,G,X,B)}function y(k,W,N,G){b();let X=G.attributes,B=N.getAttributes(),Q=W.defaultAttributeValues;for(let st in B){let z=B[st];if(z.location>=0){let j=X[st];if(j===void 0&&(st==="instanceMatrix"&&k.instanceMatrix&&(j=k.instanceMatrix),st==="instanceColor"&&k.instanceColor&&(j=k.instanceColor)),j!==void 0){let J=j.normalized,ht=j.itemSize,Pt=t.get(j);if(Pt===void 0)continue;let et=Pt.buffer,pt=Pt.type,ft=Pt.bytesPerElement,It=pt===i.INT||pt===i.UNSIGNED_INT||j.gpuType===il;if(j.isInterleavedBufferAttribute){let Et=j.data,Bt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,ee=j.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let q=0;q<z.locationSize;q++)f(z.location+q,Et.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let q=0;q<z.locationSize;q++)m(z.location+q);i.bindBuffer(i.ARRAY_BUFFER,et);for(let q=0;q<z.locationSize;q++)M(z.location+q,ht/z.locationSize,pt,J,Bt*ft,(ee+ht/z.locationSize*q)*ft,It)}else{if(j.isInstancedBufferAttribute){for(let Et=0;Et<z.locationSize;Et++)f(z.location+Et,j.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Et=0;Et<z.locationSize;Et++)m(z.location+Et);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Et=0;Et<z.locationSize;Et++)M(z.location+Et,ht/z.locationSize,pt,J,ht*ft,ht/z.locationSize*Et*ft,It)}}else if(Q!==void 0){let J=Q[st];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}x()}function A(){U();for(let k in n){let W=n[k];for(let N in W){let G=W[N];for(let X in G){let B=G[X];for(let Q in B)c(B[Q].object),delete B[Q];delete G[X]}}delete n[k]}}function w(k){if(n[k.id]===void 0)return;let W=n[k.id];for(let N in W){let G=W[N];for(let X in G){let B=G[X];for(let Q in B)c(B[Q].object),delete B[Q];delete G[X]}}delete n[k.id]}function d(k){for(let W in n){let N=n[W];for(let G in N){let X=N[G];if(X[k.id]===void 0)continue;let B=X[k.id];for(let Q in B)c(B[Q].object),delete B[Q];delete X[k.id]}}}function v(k){for(let W in n){let N=n[W],G=k.isInstancedMesh===!0?k.id:0,X=N[G];if(X!==void 0){for(let B in X){let Q=X[B];for(let st in Q)c(Q[st].object),delete Q[st];delete X[B]}delete N[G],Object.keys(N).length===0&&delete n[W]}}}function U(){C(),a=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function n_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let p=0;for(let u=0;u<c;u++)p+=h[u];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function i_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==ci&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let v=d===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==In&&d!==En&&!v&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(we("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&we("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&we("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:u,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:w}}function s_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Gn,o=new Ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let u=g.length!==0||p||n!==0||s;return s=p,n=g.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){e=c(g,p,0)},this.setState=function(g,p,u){let _=g.clippingPlanes,b=g.clipIntersection,m=g.clipShadows,f=i.get(g);if(!s||_===null||_.length===0||r&&!m)r?c(null):h();else{let x=r?0:n,M=x*4,y=f.clippingState||null;l.value=y,y=c(_,p,M,u);for(let A=0;A!==M;++A)y[A]=e[A];f.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(g,p,u,_){let b=g!==null?g.length:0,m=null;if(b!==0){if(m=l.value,_!==!0||m===null){let f=u+b*4,x=p.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,y=u;M!==b;++M,y+=4)a.copy(g[M]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var Af=256,r_=3,a_=20,Yf=256,$f=16,o_=3,l_=new H,c_=new fe,Tr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=l_}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(c_));let m=new yr(n,s,c);return m.position.copy(o),m.update(l,t),l.autoClear=g,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=_,t.background=b,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Af,Ua(t))}_fromTexture(t,e){t.mapping===Gi||t.mapping===ps?this._setSize(t.image.length===0?Af:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wl(t,!1,!1),n=Math.log2(t)-r_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h_(),this._integrationMaterial=u_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$f);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-o_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Yf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function h_(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yf}u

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
	`)}function u_(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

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
	`)}function f_(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a_}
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
	`)}function d_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Ta||u===Aa)if(t.has(p)){let _=t.get(p).texture;return o(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let b=new Ba(_.height);return b.fromEquirectangularTexture(i,p),t.set(p,b),p.addEventListener("dispose",h),o(b.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,_=u===Ta||u===Aa,b=u===Gi||u===ps;if(_||b){let m=e.get(p),f=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return n===null&&(n=new Tr(i)),m=_?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let x=p.image;return _&&x&&x.height>0||b&&x&&l(x)?(n===null&&(n=new Tr(i)),m=_?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",c),m.texture):null}}}return p}function o(p,u){return u===Ta?p.mapping=Gi:u===Aa&&(p.mapping=ps),p}function l(p){let u=0,_=6;for(let b=0;b<_;b++)p[b]!==void 0&&u++;return u===_}function h(p){let u=p.target;u.removeEventListener("dispose",h);let _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function c(p){let u=p.target;u.removeEventListener("dispose",c);let _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function p_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function m_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function h(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function c(_){let b=_.attributes;for(let m in b)t.update(b[m],i.ARRAY_BUFFER)}function g(_){let b=_.index,m=_.attributes.position,f=0;if(m===void 0)return;let x=b!==null?b.count:m.count-1,M=m.count>=65535?dr:fr,y=new M(Math.ceil(x/3)*6,1),A=y.array;if(b!==null){let d=b.array;f=b.version;for(let v=0,U=0;v<x;v+=3){let C=d[v+0],k=d[v+1],W=d[v+2];A[U++]=C,A[U++]=k,A[U++]=k,A[U++]=W,A[U++]=W,A[U++]=C}}else{f=m.version;for(let d=0,v=0;d<x;d+=3){let U=d+0,C=d+1,k=d+2;A[v++]=U,A[v++]=C,A[v++]=C,A[v++]=k,A[v++]=k,A[v++]=U}}y.version=f;let w=r.get(_);w&&t.remove(w),r.set(_,y)}function p(_){let b=r.get(_);if(b){let m=_.index;m!==null&&b.version<m.version&&g(_)}else g(_);return r.get(_)}function u(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:h,update:c,getWireframeAttribute:p,dispose:u}}function g_(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,p){i.drawElements(n,p,r,g*a),e.update(p,n,1)}function h(g,p,u){u!==0&&(i.drawElementsInstanced(n,p,r,g*a,u),e.update(p,n,u))}function c(g,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,g,0,u);let b=0;for(let m=0;m<u;m++)b+=p[m];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function __(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:be("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x_(i,t,e){let n=new WeakMap,s=new We;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=c!==void 0?c.length:0,p=n.get(o);if(p===void 0||p.count!==g){let U=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",U)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;u===!0&&(M=1),_===!0&&(M=2),b===!0&&(M=3);let y=o.attributes.position.count*M,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*A*4*g),d=new ta(w,y,A,g);d.type=En,d.needsUpdate=!0;let v=M*4;for(let C=0;C<g;C++){let k=m[C],W=f[C],N=x[C],G=y*A*4*C;for(let X=0;X<k.count;X++){let B=X*v;u===!0&&(s.fromBufferAttribute(k,X),w[G+B+0]=s.x,w[G+B+1]=s.y,w[G+B+2]=s.z,w[G+B+3]=0),_===!0&&(s.fromBufferAttribute(W,X),w[G+B+4]=s.x,w[G+B+5]=s.y,w[G+B+6]=s.z,w[G+B+7]=0),b===!0&&(s.fromBufferAttribute(N,X),w[G+B+8]=s.x,w[G+B+9]=s.y,w[G+B+10]=s.z,w[G+B+11]=N.itemSize===4?s.w:1)}}p={count:g,texture:d,size:new jt(y,A)},n.set(o,p),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let b=0;b<h.length;b++)u+=h[b];let _=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function y_(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,g=h.geometry,p=t.get(h,g);if(r.get(p)!==c&&(t.update(p),r.set(p,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let u=h.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return p}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var v_={[Xc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[Ea]:"ACES_FILMIC_TONE_MAPPING",[Zc]:"AGX_TONE_MAPPING",[Jc]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function M_(i,t,e,n,s,r){let a=new Wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new $e;c.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Re([0,2,0,0,2,0],2));let g=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ne(c,g),u=new Sa(-1,1,1,-1,0,1),_=null,b=null,m=!1,f,x=null,M=[],y=!1,A=performance.now();this.setSize=function(w,d){a.setSize(w,d),o!==null&&o.setSize(w,d),l!==null&&l.setSize(w,d);for(let v=0;v<M.length;v++){let U=M[v];U.setSize&&U.setSize(w,d)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let d=a.width,v=a.height;M.length>0&&o===null&&(o=new Wn(d,v,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(d,v,{type:li,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&M.some(C=>C.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&h===null&&(h=new ki(d,v),r===!0&&(h.format=Ei,h.type=Ls)),a.dispose(),a.depthTexture=U?h:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let C=0;C<M.length;C++){let k=M[C];k.setSize&&k.setSize(d,v),U&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(h)}},this.begin=function(w,d){if(m||w.toneMapping===wi&&M.length===0)return!1;if(x=d,d!==null){let v=d.width,U=d.height;(a.width!==v||a.height!==U)&&this.setSize(v,U)}return y===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=wi,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=f,m=!0;let d=performance.now(),v=(d-A)/1e3;A=d;let U=a,C=o;for(let k=0;k<M.length;k++){let W=M[k];W.enabled!==!1&&(W.render(w,C,U,v),W.needsSwap!==!1&&(U=C,C=C===o?l:o))}if(_!==w.outputColorSpace||b!==w.toneMapping){_=w.outputColorSpace,b=w.toneMapping,g.defines={},Oe.getTransfer(_)===Ge&&(g.defines.SRGB_TRANSFER="");let k=v_[b];k&&(g.defines[k]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=U.texture,w.setRenderTarget(x),w.render(p,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),g.dispose()}}var Zf=new bn,Jf=new ki(1,1),Kf=new ra(1),jf=new ta,Qf=new Lo,td=new sa,Rf=[],Cf=[],Pf=new Float32Array(16),If=new Float32Array(9),Lf=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rf[s];if(r===void 0&&(r=new Float32Array(s),Rf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ql(i,t){let e=Cf[t];e===void 0&&(e=new Int32Array(t),Cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Lf.set(n),i.uniformMatrix2fv(this.addr,!1,Lf),hn(e,n)}}function A_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;If.set(n),i.uniformMatrix3fv(this.addr,!1,If),hn(e,n)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Pf.set(n),i.uniformMatrix4fv(this.addr,!1,Pf),hn(e,n)}}function C_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function D_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function Yl(i){return i.version===0&&(i.compareFunction=oh,i.needsUpdate=!0),i}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yl(Jf):r=Zf,e.setTexture2D(t||r,s)}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qf,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yl(Kf):r=td,e.setTextureCube(t||r,s)}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jf,s)}function G_(i){switch(i){case 5126:return S_;case 35664:return b_;case 35665:return w_;case 35666:return E_;case 35674:return T_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return N_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}function V_(i,t){i.uniform1fv(this.addr,t)}function H_(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function W_(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function X_(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function q_(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y_(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $_(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Z_(i,t){i.uniform1iv(this.addr,t)}function J_(i,t){i.uniform2iv(this.addr,t)}function K_(i,t){i.uniform3iv(this.addr,t)}function j_(i,t){i.uniform4iv(this.addr,t)}function Q_(i,t){i.uniform1uiv(this.addr,t)}function tx(i,t){i.uniform2uiv(this.addr,t)}function ex(i,t){i.uniform3uiv(this.addr,t)}function nx(i,t){i.uniform4uiv(this.addr,t)}function ix(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yl(Jf):a=Zf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function sx(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qf,r[a])}function rx(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yl(Kf):a=td;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ax(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jf,r[a])}function ox(i){switch(i){case 5126:return V_;case 35664:return H_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return Y_;case 35676:return $_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return K_;case 35669:case 35673:return j_;case 5125:return Q_;case 36294:return tx;case 36295:return ex;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}var vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G_(e.type)}},Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ox(e.type)}},Sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function Df(i,t){i.seq.push(t),i.map[t.id]=t}function lx(i,t,e){let n=i.name,s=n.length;for(_h.lastIndex=0;;){let r=_h.exec(n),a=_h.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Df(e,h===void 0?new vh(o,i,t):new Mh(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new Sh(o),Df(e,g)),e=g}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);lx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Nf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cx=37297,hx=0;function ux(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Uf=new Ae;function fx(i){Oe._getMatrix(Uf,Oe.workingColorSpace,i);let t=`mat3( ${Uf.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ff(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ux(i.getShaderSource(t),o)}else return r}function dx(i,t){let e=fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var px={[Xc]:"Linear",[qc]:"Reinhard",[Yc]:"Cineon",[Ea]:"ACESFilmic",[Zc]:"AgX",[Jc]:"Neutral",[$c]:"Custom"};function mx(i,t){let e=px[t];return e===void 0?(we("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vl=new H;function gx(){Oe.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),t=Vl.y.toFixed(4),e=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function xx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Oa(i){return i!==""}function Of(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(vx,Mx)}function Mx(i,t){let e=Le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bh(e)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zf(i){return i.replace(Sx,bx)}function bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var wx={[Rs]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function Ex(i){return wx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tx={[ps]:"ENVMAP_MODE_REFRACTION"};function Ax(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rx={[el]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function Cx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rx[i.combine]||"ENVMAP_BLENDING_NONE"}function Px(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ex(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Ax(e),g=Cx(e),p=_x(e),u=xx(r),_=s.createProgram(),b,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Oa).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(b=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Le.tonemapping_pars_fragment:"",e.toneMapping!==wi?mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=bh(a),a=Of(a,e),a=Bf(a,e),o=bh(o),o=Of(o,e),o=Bf(o,e),a=zf(a),o=zf(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,b=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=f+b+a,M=f+m+o,y=Nf(s,s.VERTEX_SHADER,x),A=Nf(s,s.FRAGMENT_SHADER,M);s.attachShader(_,y),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(C){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(A)||"",G=k.trim(),X=W.trim(),B=N.trim(),Q=!0,st=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,y,A);else{let z=Ff(s,y,"vertex"),j=Ff(s,A,"fragment");be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+z+`
`+j)}else G!==""?we("WebGLProgram: Program Info Log:",G):(X===""||B==="")&&(st=!1);st&&(C.diagnostics={runnable:Q,programLog:G,vertexShader:{log:X,prefix:b},fragmentShader:{log:B,prefix:m}})}s.deleteShader(y),s.deleteShader(A),d=new Er(s,_),v=yx(s,_)}let d;this.getUniforms=function(){return d===void 0&&w(this),d};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,cx)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=A,this}var Ix=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Eh(t),e.set(t,n)),n}},Eh=class{constructor(t){this.id=Ix++,this.code=t,this.usedTimes=0}};function Lx(i){return i===ms||i===La||i===Da}function Dx(i,t,e,n,s,r){let a=new hr,o=new wh,l=new Set,h=[],c=new Map,g=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,v,U,C,k,W){let N=C.fog,G=k.geometry,X=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,Q=t.get(d.envMap||X,B),st=p[d.type],z=n.precision;d.precision!==null&&(z=n.getMaxPrecision(d.precision),z!==d.precision&&we("WebGLProgram.getParameters:",d.precision,"not supported, using",z,"instead."));let j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,J=j!==void 0?j.length:0,ht=0;G.morphAttributes.position!==void 0&&(ht=1),G.morphAttributes.normal!==void 0&&(ht=2),G.morphAttributes.color!==void 0&&(ht=3);let Pt,et,pt,ft;if(st){let se=Ai[st];Pt=se.vertexShader,et=se.fragmentShader}else{Pt=d.vertexShader,et=d.fragmentShader;let se=o.getVertexShaderStage(d),Te=o.getFragmentShaderStage(d);o.update(d,se,Te),pt=se.id,ft=Te.id}let It=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Bt=k.isInstancedMesh===!0,ee=k.isBatchedMesh===!0,q=!!d.map,O=!!d.matcap,nt=!!Q,yt=nt&&Q.isPMREMTexture===!0,qt=!!d.aoMap,$t=!!d.lightMap,Qt=!!d.bumpMap&&d.wireframe===!1,he=!!d.normalMap,ve=!!d.displacementMap,Se=!!d.emissiveMap,ye=!!d.metalnessMap,bt=!!d.roughnessMap,Ut=d.anisotropy>0,L=d.clearcoat>0,Tt=d.diffuseRoughness>0,Lt=d.dispersion>0,Xt=d.retroreflectivity>0,xt=d.iridescence>0,vt=d.sheen>0,Nt=d.transmission>0,Kt=Ut&&!!d.anisotropyMap,R=L&&!!d.clearcoatMap,E=L&&!!d.clearcoatNormalMap,V=L&&!!d.clearcoatRoughnessMap,wt=Tt&&!!d.diffuseRoughnessMap,ut=xt&&!!d.iridescenceMap,Mt=xt&&!!d.iridescenceThicknessMap,At=vt&&!!d.sheenColorMap,at=vt&&!!d.sheenRoughnessMap,gt=!!d.specularMap,kt=!!d.specularColorMap,Gt=!!d.specularIntensityMap,D=Nt&&!!d.transmissionMap,_t=Nt&&!!d.thicknessMap,Ct=!!d.gradientMap,Vt=!!d.alphaMap,te=d.alphaTest>0,Zt=!!d.alphaHash,me=!!d.extensions,Rt=wi;d.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let pe=yt?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,oe={shaderID:st,shaderType:d.type,shaderName:d.name,vertexShader:Pt,fragmentShader:et,defines:d.defines,customVertexShaderID:pt,customFragmentShaderID:ft,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:z,batching:ee,batchingColor:ee&&k._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&k.instanceColor!==null,instancingMorph:Bt&&k.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:q,matcap:O,envMap:nt,envMapMode:nt&&Q.mapping,envMapPMREM:yt,envMapMaxLod:yt?pe.length-1:null,envMapSize:yt?pe[0].width:null,aoMap:qt,lightMap:$t,bumpMap:Qt,normalMap:he,displacementMap:ve,emissiveMap:Se,normalMapObjectSpace:he&&d.normalMapType===ef,normalMapTangentSpace:he&&d.normalMapType===Na,packedNormalMap:he&&d.normalMapType===Na&&Lx(d.normalMap.format),metalnessMap:ye,roughnessMap:bt,anisotropy:Ut,anisotropyMap:Kt,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:Tt,diffuseRoughnessMap:wt,dispersion:Lt,retroreflection:Xt,iridescence:xt,iridescenceMap:ut,iridescenceThicknessMap:Mt,sheen:vt,sheenColorMap:At,sheenRoughnessMap:at,specularMap:gt,specularColorMap:kt,specularIntensityMap:Gt,transmission:Nt,transmissionMap:D,thicknessMap:_t,gradientMap:Ct,opaque:d.transparent===!1&&d.blending===br&&d.alphaToCoverage===!1,alphaMap:Vt,alphaTest:te,alphaHash:Zt,combine:d.combine,mapUv:q&&u(d.map.channel),aoMapUv:qt&&u(d.aoMap.channel),lightMapUv:$t&&u(d.lightMap.channel),bumpMapUv:Qt&&u(d.bumpMap.channel),normalMapUv:he&&u(d.normalMap.channel),displacementMapUv:ve&&u(d.displacementMap.channel),emissiveMapUv:Se&&u(d.emissiveMap.channel),metalnessMapUv:ye&&u(d.metalnessMap.channel),roughnessMapUv:bt&&u(d.roughnessMap.channel),anisotropyMapUv:Kt&&u(d.anisotropyMap.channel),clearcoatMapUv:R&&u(d.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&u(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&u(d.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&u(d.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&u(d.iridescenceThicknessMap.channel),sheenColorMapUv:At&&u(d.sheenColorMap.channel),sheenRoughnessMapUv:at&&u(d.sheenRoughnessMap.channel),specularMapUv:gt&&u(d.specularMap.channel),specularColorMapUv:kt&&u(d.specularColorMap.channel),specularIntensityMapUv:Gt&&u(d.specularIntensityMap.channel),transmissionMapUv:D&&u(d.transmissionMap.channel),thicknessMapUv:_t&&u(d.thicknessMap.channel),alphaMapUv:Vt&&u(d.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(he||Ut),vertexNormals:!!G.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(q||Vt),fog:!!N,useFog:d.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||G.attributes.normal===void 0&&he===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Et,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ht,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(se=>se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:q&&d.map.isVideoTexture===!0&&Oe.getTransfer(d.map.colorSpace)===Ge,decodeVideoTextureEmissive:Se&&d.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(d.emissiveMap.colorSpace)===Ge,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===je,flipSided:d.side===ln,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:me&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&d.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function b(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let U in d.defines)v.push(U),v.push(d.defines[U]);return d.isRawShaderMaterial===!1&&(m(v,d),f(v,d)),v.push(d.customProgramCacheKey),v.join()}function m(d,v){d.push(v.precision),d.push(v.outputColorSpace),d.push(v.envMapMode),d.push(v.envMapPMREM),d.push(v.envMapMaxLod),d.push(v.envMapSize),d.push(v.mapUv),d.push(v.alphaMapUv),d.push(v.lightMapUv),d.push(v.aoMapUv),d.push(v.bumpMapUv),d.push(v.normalMapUv),d.push(v.displacementMapUv),d.push(v.emissiveMapUv),d.push(v.metalnessMapUv),d.push(v.roughnessMapUv),d.push(v.anisotropyMapUv),d.push(v.clearcoatMapUv),d.push(v.clearcoatNormalMapUv),d.push(v.clearcoatRoughnessMapUv),d.push(v.diffuseRoughnessMapUv),d.push(v.iridescenceMapUv),d.push(v.iridescenceThicknessMapUv),d.push(v.sheenColorMapUv),d.push(v.sheenRoughnessMapUv),d.push(v.specularMapUv),d.push(v.specularColorMapUv),d.push(v.specularIntensityMapUv),d.push(v.transmissionMapUv),d.push(v.thicknessMapUv),d.push(v.combine),d.push(v.fogExp2),d.push(v.sizeAttenuation),d.push(v.morphTargetsCount),d.push(v.numSunLights),d.push(v.numDirLights),d.push(v.numPointLights),d.push(v.numSpotLights),d.push(v.numSpotLightMaps),d.push(v.numHemiLights),d.push(v.numRectAreaLights),d.push(v.numSunLightShadows),d.push(v.numDirLightShadows),d.push(v.numPointLightShadows),d.push(v.numSpotLightShadows),d.push(v.numSpotLightShadowsWithMaps),d.push(v.numLightProbeGrids),d.push(v.shadowMapType),d.push(v.toneMapping),d.push(v.numClippingPlanes),d.push(v.numClipIntersection),d.push(v.depthPacking)}function f(d,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function x(d){let v=p[d.type],U;if(v){let C=Ai[v];U=Mf.clone(C.uniforms)}else U=d.uniforms;return U}function M(d,v){let U=c.get(v);return U!==void 0?++U.usedTimes:(U=new Px(i,v,d,s),h.push(U),c.set(v,U)),U}function y(d){if(--d.usedTimes===0){let v=h.indexOf(d);h[v]=h[h.length-1],h.pop(),c.delete(d.cacheKey),d.destroy()}}function A(d){o.remove(d)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:h,dispose:w}}function Nx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ux(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,_,b,m,f){let x=i[t];return x===void 0?(x={id:p.id,object:p,geometry:u,material:_,materialVariant:a(p),groupOrder:b,renderOrder:p.renderOrder,z:m,group:f},i[t]=x):(x.id=p.id,x.object=p,x.geometry=u,x.material=_,x.materialVariant=a(p),x.groupOrder=b,x.renderOrder=p.renderOrder,x.z=m,x.group=f),t++,x}function l(p,u,_,b,m,f,x){x.reversedDepth===!0&&(m=-m);let M=o(p,u,_,b,m,f);_.transmission>0?n.push(M):_.transparent===!0?s.push(M):e.push(M)}function h(p,u,_,b,m,f){let x=o(p,u,_,b,m,f);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function c(p,u){e.length>1&&e.sort(p||Ux),n.length>1&&n.sort(u||Gf),s.length>1&&s.sort(u||Gf)}function g(){for(let p=t,u=i.length;p<u;p++){let _=i[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:g,sort:c}}function Fx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vf,i.set(n,[a])):s>=r.length?(a=new Vf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new fe};break;case"SpotLight":e={position:new H,direction:new H,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Bx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zx=0;function kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gx(i){let t=new Ox,e=Bx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Ve,a=new Ve;function o(h){let c=0,g=0,p=0,u=0,_=0,b=0,m=0,f=0,x=0,M=0,y=0,A=0,w=0,d=0,v=0,U=0;h.sort(kx);for(let k=0,W=h.length;k<W;k++){let N=h[k],G=N.color,X=N.intensity,B=N.distance,Q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ms?Q=N.shadow.map.texture:Q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=G.r*X,g+=G.g*X,p+=G.b*X;else if(N.isSunLight){let st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,j=e.get(N);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=Q;let J=z.getViewportCount();for(let ht=0;ht<J;ht++)n.sunShadowMatrix[b+ht]=z.getMatrix(ht),n.sunShadowCascade[b+ht]=z._cascadeData[ht];b+=J,_++}n.sun[u]=st,u++}else if(N.isDirectionalLight){let st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,j=e.get(N);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=N.shadow.matrix,A++}n.directional[m]=st,m++}else if(N.isSpotLight){let st=t.get(N);st.position.setFromMatrixPosition(N.matrixWorld),st.color.copy(G).multiplyScalar(X),st.distance=B,st.coneCos=Math.cos(N.angle),st.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),st.decay=N.decay,n.spot[x]=st;let z=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,z.updateMatrices(N),N.castShadow&&U++),n.spotLightMatrix[x]=z.matrix,N.castShadow){let j=e.get(N);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=Q,d++}x++}else if(N.isRectAreaLight){let st=t.get(N);st.color.copy(G).multiplyScalar(X),st.halfWidth.set(N.width*.5,0,0),st.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=st,M++}else if(N.isPointLight){let st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),st.distance=N.distance,st.decay=N.decay,N.castShadow){let z=N.shadow,j=e.get(N);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,j.shadowCameraNear=z.camera.near,j.shadowCameraFar=z.camera.far,n.pointShadow[f]=j,n.pointShadowMap[f]=Q,n.pointShadowMatrix[f]=N.shadow.matrix,w++}n.point[f]=st,f++}else if(N.isHemisphereLight){let st=t.get(N);st.skyColor.copy(N.color).multiplyScalar(X),st.groundColor.copy(N.groundColor).multiplyScalar(X),n.hemi[y]=st,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=g,n.ambient[2]=p;let C=n.hash;(C.sunLength!==u||C.directionalLength!==m||C.pointLength!==f||C.spotLength!==x||C.rectAreaLength!==M||C.hemiLength!==y||C.numSunShadows!==_||C.numDirectionalShadows!==A||C.numPointShadows!==w||C.numSpotShadows!==d||C.numSpotMaps!==v)&&(n.sun.length=u,n.directional.length=m,n.spot.length=x,n.rectArea.length=M,n.point.length=f,n.hemi.length=y,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+v-U,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=U,C.sunLength=u,C.directionalLength=m,C.pointLength=f,C.spotLength=x,C.rectAreaLength=M,C.hemiLength=y,C.numSunShadows=_,C.numDirectionalShadows=A,C.numPointShadows=w,C.numSpotShadows=d,C.numSpotMaps=v,n.version=zx++)}function l(h,c){let g=0,p=0,u=0,_=0,b=0,m=0,f=c.matrixWorldInverse;for(let x=0,M=h.length;x<M;x++){let y=h[x];if(y.isSunLight){let A=n.sun[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(f),g++}else if(y.isDirectionalLight){let A=n.directional[p];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),p++}else if(y.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),_++}else if(y.isRectAreaLight){let A=n.rectArea[b];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let A=n.point[u];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(f),u++}else if(y.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Hf(i){let t=new Gx(i),e=[],n=[],s=[];function r(g){c.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),s.sort((g,p)=>g.priority-p.priority||g.id-p.id)}function h(g){t.setupView(e,g)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Vx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Hf(i),t.set(s,[o])):r>=a.length?(o=new Hf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`,Xx=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],qx=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Wf=new Ve,Fa=new H,xh=new H;function Yx(i,t,e){let n=new rs,s=new jt,r=new jt,a=new We,o=new Go,l=new Vo,h={},c=e.maxTextureSize,g={[ds]:ln,[ln]:ds,[je]:je},p=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:Hx,fragmentShader:Wx}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let _=new $e;_.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ne(_,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let f=this.type;this.render=function(w,d,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Lu&&(we("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let U=i.getRenderTarget(),C=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Cs),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let N=f!==this.type;N&&d.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=w.length;G<X;G++){let B=w[G],Q=B.shadow;if(Q===void 0){we("WebGLShadowMap:",B,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let st=Q.getFrameExtents();s.multiply(st),r.copy(Q.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/st.x),s.x=r.x*st.x,Q.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/st.y),s.y=r.y*st.y,Q.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=z,Q.map===null||N===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Sr){if(B.isPointLight){we("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Wn(s.x,s.y,{format:ms,type:li,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),Q.map.texture.name=B.name+".shadowMap",Q.map.depthTexture=new ki(s.x,s.y,En),Q.map.depthTexture.name=B.name+".shadowMapDepth",Q.map.depthTexture.format=_i,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ke,Q.map.depthTexture.magFilter=Ke}else B.isPointLight?(Q.map=new Ba(s.x),Q.map.depthTexture=new ra(s.x,oi)):(Q.map=new Wn(s.x,s.y),Q.map.depthTexture=new ki(s.x,s.y,oi)),Q.map.depthTexture.name=B.name+".shadowMap",Q.map.depthTexture.format=_i,this.type===Rs?(Q.map.depthTexture.compareFunction=z?ah:rh,Q.map.depthTexture.minFilter=Sn,Q.map.depthTexture.magFilter=Sn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ke,Q.map.depthTexture.magFilter=Ke);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let j=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();B.isPointLight!==!0&&Q.updateMatrices(B,v);let J=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:v.layers;for(let ht=0;ht<j;ht++){let Pt=Q.getCamera(ht);if(B.isPointLight){let et=Q.camera,pt=Q.matrix,ft=B.distance||et.far;ft!==et.far&&(et.far=ft,et.updateProjectionMatrix()),Fa.setFromMatrixPosition(B.matrixWorld),et.position.copy(Fa),xh.copy(et.position),xh.add(Xx[ht]),et.up.copy(qx[ht]),et.lookAt(xh),et.updateMatrixWorld(),pt.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Wf.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Wf,et.coordinateSystem,et.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(Q.map),i.clear());let et=Q.getViewport(ht);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),W.viewport(a)}n=Q.getFrustum(ht),y(d,v,Pt,B,J,this.type)}Q.isPointLightShadow!==!0&&this.type===Sr&&x(Q,v),Q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(U,C,k)};function x(w,d){let v=t.update(b);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Wn(s.x,s.y,{format:ms,type:li}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(d,null,v,p,b,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(d,null,v,u,b,null)}function M(w,d,v,U){let C=null,k=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)C=k;else if(C=v.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let W=C.uuid,N=d.uuid,G=h[W];G===void 0&&(G={},h[W]=G);let X=G[N];X===void 0&&(X=C.clone(),G[N]=X,d.addEventListener("dispose",A)),C=X}if(C.visible=d.visible,C.wireframe=d.wireframe,U===Sr?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:g[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let W=i.properties.get(C);W.light=v}return C}function y(w,d,v,U,C,k){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&k===Sr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let G=t.update(w),X=w.material;if(Array.isArray(X)){let B=G.groups;for(let Q=0,st=B.length;Q<st;Q++){let z=B[Q],j=X[z.materialIndex];if(j&&j.visible){let J=M(w,j,U,k);w.onBeforeShadow(i,w,d,v,G,J,z),i.renderBufferDirect(v,null,G,J,w,z),w.onAfterShadow(i,w,d,v,G,J,z)}}}else if(X.visible){let B=M(w,X,U,k);w.onBeforeShadow(i,w,d,v,G,B,null),i.renderBufferDirect(v,null,G,B,w,null),w.onAfterShadow(i,w,d,v,G,B,null)}}let N=w.children;for(let G=0,X=N.length;G<X;G++)y(N[G],d,v,U,C,k)}function A(w){w.target.removeEventListener("dispose",A);for(let v in h){let U=h[v],C=w.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function $x(i,t){function e(){let D=!1,_t=new We,Ct=null,Vt=new We(0,0,0,0);return{setMask:function(te){Ct!==te&&!D&&(i.colorMask(te,te,te,te),Ct=te)},setLocked:function(te){D=te},setClear:function(te,Zt,me,Rt,pe){pe===!0&&(te*=Rt,Zt*=Rt,me*=Rt),_t.set(te,Zt,me,Rt),Vt.equals(_t)===!1&&(i.clearColor(te,Zt,me,Rt),Vt.copy(_t))},reset:function(){D=!1,Ct=null,Vt.set(-1,0,0,0)}}}function n(){let D=!1,_t=!1,Ct=null,Vt=null,te=null;return{setReversed:function(Zt){if(_t!==Zt){let me=t.get("EXT_clip_control");Zt?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),_t=Zt;let Rt=te;te=null,this.setClear(Rt)}},getReversed:function(){return _t},setTest:function(Zt){Zt?Et(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(Zt){Ct!==Zt&&!D&&(i.depthMask(Zt),Ct=Zt)},setFunc:function(Zt){if(_t&&(Zt=df[Zt]),Vt!==Zt){switch(Zt){case Mo:i.depthFunc(i.NEVER);break;case So:i.depthFunc(i.ALWAYS);break;case bo:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=Zt}},setLocked:function(Zt){D=Zt},setClear:function(Zt){te!==Zt&&(te=Zt,_t&&(Zt=1-Zt),i.clearDepth(Zt))},reset:function(){D=!1,Ct=null,Vt=null,te=null,_t=!1}}}function s(){let D=!1,_t=null,Ct=null,Vt=null,te=null,Zt=null,me=null,Rt=null,pe=null;return{setTest:function(oe){D||(oe?Et(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(oe){_t!==oe&&!D&&(i.stencilMask(oe),_t=oe)},setFunc:function(oe,se,Te){(Ct!==oe||Vt!==se||te!==Te)&&(i.stencilFunc(oe,se,Te),Ct=oe,Vt=se,te=Te)},setOp:function(oe,se,Te){(Zt!==oe||me!==se||Rt!==Te)&&(i.stencilOp(oe,se,Te),Zt=oe,me=se,Rt=Te)},setLocked:function(oe){D=oe},setClear:function(oe){pe!==oe&&(i.clearStencil(oe),pe=oe)},reset:function(){D=!1,_t=null,Ct=null,Vt=null,te=null,Zt=null,me=null,Rt=null,pe=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,c={},g={},p={},u=new WeakMap,_=[],b=null,m=!1,f=null,x=null,M=null,y=null,A=null,w=null,d=null,v=new fe(0,0,0),U=0,C=!1,k=null,W=null,N=null,G=null,X=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,st=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(z)[1]),Q=st>=1):z.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),Q=st>=2);let j=null,J={},ht=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),et=new We().fromArray(ht),pt=new We().fromArray(Pt);function ft(D,_t,Ct,Vt){let te=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(D,Zt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<Ct;me++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(_t+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return Zt}let It={};It[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(i.DEPTH_TEST),a.setFunc(rr),he(!1),ve(kc),Et(i.CULL_FACE),$t(Cs);function Et(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function Bt(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function ee(D,_t){return D===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===_t&&p[i.READ_FRAMEBUFFER]===_t?!1:(i.bindFramebuffer(i.FRAMEBUFFER,_t),p[i.DRAW_FRAMEBUFFER]=_t,p[i.READ_FRAMEBUFFER]=_t,!0):p[D]===_t?!1:(i.bindFramebuffer(D,_t),p[D]=_t,!0)}function q(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),p[D]||null}function O(D,_t){let Ct=_,Vt=!1;if(D){Ct=u.get(_t),Ct===void 0&&(Ct=[],u.set(_t,Ct));let te=D.textures;if(Ct.length!==te.length||Ct[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,me=te.length;Zt<me;Zt++)Ct[Zt]=i.COLOR_ATTACHMENT0+Zt;Ct.length=te.length,Vt=!0}}else Ct[0]!==i.BACK&&(Ct[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(Ct)}function nt(D){return b!==D?(i.useProgram(D),b=D,!0):!1}let yt={[Ps]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};yt[Fu]=i.MIN,yt[Ou]=i.MAX;let qt={[Bu]:i.ZERO,[zu]:i.ONE,[ku]:i.SRC_COLOR,[Hc]:i.SRC_ALPHA,[qu]:i.SRC_ALPHA_SATURATE,[Wu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[Wc]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[Yu]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(D,_t,Ct,Vt,te,Zt,me,Rt,pe,oe){if(D===Cs){m===!0&&(Bt(i.BLEND),m=!1);return}if(m===!1&&(Et(i.BLEND),m=!0),D!==Du){if(D!==f||oe!==C){if((x!==Ps||A!==Ps)&&(i.blendEquation(i.FUNC_ADD),x=Ps,A=Ps),oe)switch(D){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:be("WebGLState: Invalid blending: ",D);break}else switch(D){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gc:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",D);break}M=null,y=null,w=null,d=null,v.set(0,0,0),U=0,f=D,C=oe}return}te=te||_t,Zt=Zt||Ct,me=me||Vt,(_t!==x||te!==A)&&(i.blendEquationSeparate(yt[_t],yt[te]),x=_t,A=te),(Ct!==M||Vt!==y||Zt!==w||me!==d)&&(i.blendFuncSeparate(qt[Ct],qt[Vt],qt[Zt],qt[me]),M=Ct,y=Vt,w=Zt,d=me),(Rt.equals(v)===!1||pe!==U)&&(i.blendColor(Rt.r,Rt.g,Rt.b,pe),v.copy(Rt),U=pe),f=D,C=!1}function Qt(D,_t){D.side===je?Bt(i.CULL_FACE):Et(i.CULL_FACE);let Ct=D.side===ln;_t&&(Ct=!Ct),he(Ct),D.blending===br&&D.transparent===!1?$t(Cs):$t(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Vt=D.stencilWrite;o.setTest(Vt),Vt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ye(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(D){k!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),k=D)}function ve(D){D!==Pu?(Et(i.CULL_FACE),D!==W&&(D===kc?i.cullFace(i.BACK):D===Iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),W=D}function Se(D){D!==N&&(Q&&i.lineWidth(D),N=D)}function ye(D,_t,Ct){D?(Et(i.POLYGON_OFFSET_FILL),(G!==_t||X!==Ct)&&(G=_t,X=Ct,a.getReversed()&&(_t=-_t,Ct=-Ct),i.polygonOffset(_t,Ct))):Bt(i.POLYGON_OFFSET_FILL)}function bt(D){D?Et(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function Ut(D){D===void 0&&(D=i.TEXTURE0+B-1),j!==D&&(i.activeTexture(D),j=D)}function L(D,_t,Ct){Ct===void 0&&(j===null?Ct=i.TEXTURE0+B-1:Ct=j);let Vt=J[Ct];Vt===void 0&&(Vt={type:void 0,texture:void 0},J[Ct]=Vt),(Vt.type!==D||Vt.texture!==_t)&&(j!==Ct&&(i.activeTexture(Ct),j=Ct),i.bindTexture(D,_t||It[D]),Vt.type=D,Vt.texture=_t)}function Tt(){let D=J[j];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(D){be("WebGLState:",D)}}function Xt(){try{i.compressedTexImage3D(...arguments)}catch(D){be("WebGLState:",D)}}function xt(){try{i.texSubImage2D(...arguments)}catch(D){be("WebGLState:",D)}}function vt(){try{i.texSubImage3D(...arguments)}catch(D){be("WebGLState:",D)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){be("WebGLState:",D)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){be("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){be("WebGLState:",D)}}function E(){try{i.texStorage3D(...arguments)}catch(D){be("WebGLState:",D)}}function V(){try{i.texImage2D(...arguments)}catch(D){be("WebGLState:",D)}}function wt(){try{i.texImage3D(...arguments)}catch(D){be("WebGLState:",D)}}function ut(D){return g[D]!==void 0?g[D]:i.getParameter(D)}function Mt(D,_t){g[D]!==_t&&(i.pixelStorei(D,_t),g[D]=_t)}function At(D){et.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),et.copy(D))}function at(D){pt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),pt.copy(D))}function gt(D,_t){let Ct=h.get(_t);Ct===void 0&&(Ct=new WeakMap,h.set(_t,Ct));let Vt=Ct.get(D);Vt===void 0&&(Vt=i.getUniformBlockIndex(_t,D.name),i.uniformBlockBinding(_t,Vt,Vt),Ct.set(D,Vt))}function kt(D,_t,Ct){let te=h.get(_t).get(D);l[te]!==Ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,te,Ct),l[te]=Ct)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},g={},j=null,J={},p={},l={},u=new WeakMap,_=[],b=null,m=!1,f=null,x=null,M=null,y=null,A=null,w=null,d=null,v=new fe(0,0,0),U=0,C=!1,k=null,W=null,N=null,G=null,X=null,et.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:Bt,bindFramebuffer:ee,getBoundFramebuffer:q,drawBuffers:O,useProgram:nt,setBlending:$t,setMaterial:Qt,setFlipSided:he,setCullFace:ve,setLineWidth:Se,setPolygonOffset:ye,setScissorTest:bt,activeTexture:Ut,bindTexture:L,unbindTexture:Tt,compressedTexImage2D:Lt,compressedTexImage3D:Xt,texImage2D:V,texImage3D:wt,pixelStorei:Mt,getParameter:ut,updateUBOMapping:gt,uniformBlockBinding:kt,texStorage2D:R,texStorage3D:E,texSubImage2D:xt,texSubImage3D:vt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Kt,scissor:At,viewport:at,reset:Gt}}function Zx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new jt,c=new WeakMap,g=new Set,p,u=new WeakMap,_=new Set,b=new FinalizationRegistry(R=>_.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,E){return m?new OffscreenCanvas(R,E):Qr("canvas")}function x(R,E,V){let wt=1,ut=Kt(R);if((ut.width>V||ut.height>V)&&(wt=V/Math.max(ut.width,ut.height)),wt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Mt=Math.floor(wt*ut.width),At=Math.floor(wt*ut.height);p===void 0&&(p=f(Mt,At));let at=E?f(Mt,At):p;return at.width=Mt,at.height=At,at.getContext("2d").drawImage(R,0,0,Mt,At),we("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Mt+"x"+At+")."),at}else return"data"in R&&we("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),R;return R}function M(R){return R.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,E,V,wt,ut,Mt=!1){if(R!==null){if(i[R]!==void 0)return i[R];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let At;wt&&(At=t.get("EXT_texture_norm16"),At||we("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=E;if(E===i.RED&&(V===i.FLOAT&&(at=i.R32F),V===i.HALF_FLOAT&&(at=i.R16F),V===i.UNSIGNED_BYTE&&(at=i.R8),V===i.UNSIGNED_SHORT&&At&&(at=At.R16_EXT),V===i.SHORT&&At&&(at=At.R16_SNORM_EXT)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(at=i.R8UI),V===i.UNSIGNED_SHORT&&(at=i.R16UI),V===i.UNSIGNED_INT&&(at=i.R32UI),V===i.BYTE&&(at=i.R8I),V===i.SHORT&&(at=i.R16I),V===i.INT&&(at=i.R32I)),E===i.RG&&(V===i.FLOAT&&(at=i.RG32F),V===i.HALF_FLOAT&&(at=i.RG16F),V===i.UNSIGNED_BYTE&&(at=i.RG8),V===i.UNSIGNED_SHORT&&At&&(at=At.RG16_EXT),V===i.SHORT&&At&&(at=At.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(at=i.RG8UI),V===i.UNSIGNED_SHORT&&(at=i.RG16UI),V===i.UNSIGNED_INT&&(at=i.RG32UI),V===i.BYTE&&(at=i.RG8I),V===i.SHORT&&(at=i.RG16I),V===i.INT&&(at=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(at=i.RGB8UI),V===i.UNSIGNED_SHORT&&(at=i.RGB16UI),V===i.UNSIGNED_INT&&(at=i.RGB32UI),V===i.BYTE&&(at=i.RGB8I),V===i.SHORT&&(at=i.RGB16I),V===i.INT&&(at=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),V===i.UNSIGNED_INT&&(at=i.RGBA32UI),V===i.BYTE&&(at=i.RGBA8I),V===i.SHORT&&(at=i.RGBA16I),V===i.INT&&(at=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_SHORT&&At&&(at=At.RGB16_EXT),V===i.SHORT&&At&&(at=At.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),E===i.RGBA){let gt=Mt?jr:Oe.getTransfer(ut);V===i.FLOAT&&(at=i.RGBA32F),V===i.HALF_FLOAT&&(at=i.RGBA16F),V===i.UNSIGNED_BYTE&&(at=gt===Ge?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&At&&(at=At.RGBA16_EXT),V===i.SHORT&&At&&(at=At.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function d(R,E){let V;return R?E===null||E===oi||E===Ls?V=i.DEPTH24_STENCIL8:E===En?V=i.DEPTH32F_STENCIL8:E===wr&&(V=i.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===oi||E===Ls?V=i.DEPTH_COMPONENT24:E===En?V=i.DEPTH_COMPONENT32F:E===wr&&(V=i.DEPTH_COMPONENT16),V}function v(R,E){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ke&&R.minFilter!==Sn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function U(R){let E=new WeakRef(R);n.get(R).__ref=E,_.add(E),b.register(R,E,E)}function C(R){let E=n.get(R).__ref;E!==void 0&&(_.delete(E),b.unregister(E))}function k(R){N(R.target)}function W(R){G(R.target)}function N(R){R.removeEventListener("dispose",k),C(R),B(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&g.delete(R)}function G(R){R.removeEventListener("dispose",W),C(R),st(R)}function X(){for(let R of _){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?G(E):N(E))}_.clear(),g.clear()}function B(R){let E=n.get(R);if(E.__webglInit===void 0)return;let V=R.source,wt=u.get(V);if(wt){let ut=wt[E.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&Q(R),Object.keys(wt).length===0&&u.delete(V)}n.remove(R)}function Q(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let V=R.source,wt=u.get(V);delete wt[E.__cacheKey],a.memory.textures--}function st(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&N(V),R.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(E.__webglFramebuffer[ut]))for(let Mt=0;Mt<E.__webglFramebuffer[ut].length;Mt++)i.deleteFramebuffer(E.__webglFramebuffer[ut][Mt]);else i.deleteFramebuffer(E.__webglFramebuffer[ut]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ut])}else{if(Array.isArray(E.__webglFramebuffer))for(let ut=0;ut<E.__webglFramebuffer.length;ut++)i.deleteFramebuffer(E.__webglFramebuffer[ut]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ut=0;ut<E.__webglColorRenderbuffer.length;ut++)E.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ut]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let wt=R.textures;for(let ut=0,Mt=wt.length;ut<Mt;ut++){let At=n.get(wt[ut]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(wt[ut])}n.remove(R)}let z=0;function j(){z=0}function J(){return z}function ht(R){z=R}function Pt(){let R=z;return R>=s.maxTextures&&we("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function et(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function pt(R,E){let V=n.get(R);if(R.isVideoTexture&&vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let wt=R.image;if(wt===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(V,R,E);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function ft(R,E){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){$t(V,R,E);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function It(R,E){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){$t(V,R,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function Et(R,E){let V=n.get(R);if(R.version>0&&V.__version!==R.version){Qt(V,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let Bt={[Oi]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},ee={[Ke]:i.NEAREST,[nl]:i.NEAREST_MIPMAP_NEAREST,[jc]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Qu]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},q={[sf]:i.NEVER,[oh]:i.ALWAYS,[rf]:i.LESS,[rh]:i.LEQUAL,[af]:i.EQUAL,[ah]:i.GEQUAL,[of]:i.GREATER,[lf]:i.NOTEQUAL};function O(R,E){let V=E.magFilter,wt=E.minFilter;if(E.type===En&&E.format!==_i&&E.format!==Ei&&t.has("OES_texture_float_linear")===!1&&((V!==Ke||wt!==Ke&&wt!==nl)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ke,wt=wt!==Ke&&wt!==Sn&&E.mipmaps.length>0?nl:Ke),i.texParameteri(R,i.TEXTURE_WRAP_S,Bt[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Bt[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Bt[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ee[V]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ee[wt]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,q[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ke||E.minFilter!==jc&&E.minFilter!==Is||E.type===En&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function nt(R,E){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",k),U(E));let wt=E.source,ut=u.get(wt);ut===void 0&&(ut={},u.set(wt,ut));let Mt=et(E);if(Mt!==R.__cacheKey){ut[Mt]===void 0&&(ut[Mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ut[Mt].usedTimes++;let At=ut[R.__cacheKey];At!==void 0&&(ut[R.__cacheKey].usedTimes--,At.usedTimes===0&&Q(E)),R.__cacheKey=Mt,R.__webglTexture=ut[Mt].texture}return V}function yt(R,E,V){return Math.floor(Math.floor(R/V)/E)}function qt(R,E,V,wt){let Mt=R.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,wt,E.data);else{Mt.sort((Gt,D)=>Gt.start-D.start);let At=0;for(let Gt=1;Gt<Mt.length;Gt++){let D=Mt[At],_t=Mt[Gt],Ct=D.start+D.count,Vt=yt(_t.start,E.width,4),te=yt(D.start,E.width,4);_t.start<=Ct+1&&Vt===te&&yt(_t.start+_t.count-1,E.width,4)===Vt?D.count=Math.max(D.count,_t.start+_t.count-D.start):(++At,Mt[At]=_t)}Mt.length=At+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),kt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Gt=0,D=Mt.length;Gt<D;Gt++){let _t=Mt[Gt],Ct=Math.floor(_t.start/4),Vt=Math.ceil(_t.count/4),te=Ct%E.width,Zt=Math.floor(Ct/E.width),me=Vt,Rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,te),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,te,Zt,me,Rt,V,wt,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function $t(R,E,V){let wt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(wt=i.TEXTURE_3D);let ut=nt(R,E),Mt=E.source;e.bindTexture(wt,R.__webglTexture,i.TEXTURE0+V);let At=n.get(Mt);if(Mt.version!==At.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Rt=Oe.getPrimaries(Oe.workingColorSpace),pe=E.colorSpace===Vi?null:Oe.getPrimaries(E.colorSpace),oe=E.colorSpace===Vi||Rt===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let gt=x(E.image,!1,s.maxTextureSize);gt=Nt(E,gt);let kt=r.convert(E.format,E.colorSpace),Gt=r.convert(E.type),D=w(E.internalFormat,kt,Gt,E.normalized,E.colorSpace,E.isVideoTexture);O(wt,E);let _t,Ct=E.mipmaps,Vt=E.isVideoTexture!==!0,te=At.__version===void 0||ut===!0,Zt=Mt.dataReady,me=v(E,gt);if(E.isDepthTexture)D=d(E.format===Ei,E.type),te&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,D,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,D,gt.width,gt.height,0,kt,Gt,null));else if(E.isDataTexture)if(Ct.length>0){Vt&&te&&e.texStorage2D(i.TEXTURE_2D,me,D,Ct[0].width,Ct[0].height);for(let Rt=0,pe=Ct.length;Rt<pe;Rt++)_t=Ct[Rt],Vt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,_t.width,_t.height,kt,Gt,_t.data):e.texImage2D(i.TEXTURE_2D,Rt,D,_t.width,_t.height,0,kt,Gt,_t.data);E.generateMipmaps=!1}else Vt?(te&&e.texStorage2D(i.TEXTURE_2D,me,D,gt.width,gt.height),Zt&&qt(E,gt,kt,Gt)):e.texImage2D(i.TEXTURE_2D,0,D,gt.width,gt.height,0,kt,Gt,gt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Vt&&te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,D,Ct[0].width,Ct[0].height,gt.depth);for(let Rt=0,pe=Ct.length;Rt<pe;Rt++)if(_t=Ct[Rt],E.format!==ci)if(kt!==null)if(Vt){if(Zt)if(E.layerUpdates.size>0){let oe=gh(_t.width,_t.height,E.format,E.type);for(let se of E.layerUpdates){let Te=_t.data.subarray(se*oe/_t.data.BYTES_PER_ELEMENT,(se+1)*oe/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,se,_t.width,_t.height,1,kt,Te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,_t.width,_t.height,gt.depth,kt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,D,_t.width,_t.height,gt.depth,0,_t.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,_t.width,_t.height,gt.depth,kt,Gt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,D,_t.width,_t.height,gt.depth,0,kt,Gt,_t.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Vt&&te&&e.texStorage2D(i.TEXTURE_2D,me,D,Ct[0].width,Ct[0].height);for(let Rt=0,pe=Ct.length;Rt<pe;Rt++)_t=Ct[Rt],E.format!==ci?kt!==null?Vt?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,_t.width,_t.height,kt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,D,_t.width,_t.height,0,_t.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,_t.width,_t.height,kt,Gt,_t.data):e.texImage2D(i.TEXTURE_2D,Rt,D,_t.width,_t.height,0,kt,Gt,_t.data)}else if(E.isDataArrayTexture)if(Vt){if(te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,D,gt.width,gt.height,gt.depth),Zt)if(E.layerUpdates.size>0){let Rt=gh(gt.width,gt.height,E.format,E.type);for(let pe of E.layerUpdates){let oe=gt.data.subarray(pe*Rt/gt.data.BYTES_PER_ELEMENT,(pe+1)*Rt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,gt.width,gt.height,1,kt,Gt,oe)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,kt,Gt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,gt.width,gt.height,gt.depth,0,kt,Gt,gt.data);else if(E.isData3DTexture)Vt?(te&&e.texStorage3D(i.TEXTURE_3D,me,D,gt.width,gt.height,gt.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,kt,Gt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,D,gt.width,gt.height,gt.depth,0,kt,Gt,gt.data);else if(E.isFramebufferTexture){if(te)if(Vt)e.texStorage2D(i.TEXTURE_2D,me,D,gt.width,gt.height);else{let Rt=gt.width,pe=gt.height;for(let oe=0;oe<me;oe++)e.texImage2D(i.TEXTURE_2D,oe,D,Rt,pe,0,kt,Gt,null),Rt>>=1,pe>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Rt=i.canvas;if(Rt.getAttribute("content")!=="drawable"&&Rt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Rt){Rt.appendChild(gt),g.add(E),Rt.onpaint=Te=>{let Xe=Te.changedElements;for(let fn of g)Xe.includes(fn.image)&&(fn.needsUpdate=!0)},Rt.requestPaint();return}let pe;try{pe=Rt.getElementImageDefaultSize(gt)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;Rt.requestPaint();return}let oe=Math.ceil(pe.width),se=Math.ceil(pe.height);if(oe===0||se===0)return;(te||R.__width!==oe||R.__height!==se)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,oe,se,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=oe,R.__height=se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:oe,height:se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Vt&&te){let Rt=Kt(Ct[0]);e.texStorage2D(i.TEXTURE_2D,me,D,Rt.width,Rt.height)}for(let Rt=0,pe=Ct.length;Rt<pe;Rt++)_t=Ct[Rt],Vt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,kt,Gt,_t):e.texImage2D(i.TEXTURE_2D,Rt,D,kt,Gt,_t);E.generateMipmaps=!1}else if(Vt){if(te){let Rt=Kt(gt);e.texStorage2D(i.TEXTURE_2D,me,D,Rt.width,Rt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,Gt,gt)}else e.texImage2D(i.TEXTURE_2D,0,D,kt,Gt,gt);M(E)&&E.mipmapsAutoUpdate===!0&&y(wt),At.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Qt(R,E,V){if(E.image.length!==6)return;let wt=nt(R,E),ut=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let Mt=n.get(ut);if(ut.version!==Mt.__version||wt===!0){e.activeTexture(i.TEXTURE0+V);let At=Oe.getPrimaries(Oe.workingColorSpace),at=E.colorSpace===Vi?null:Oe.getPrimaries(E.colorSpace),gt=E.colorSpace===Vi||At===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let kt=E.isCompressedTexture||E.image[0].isCompressedTexture,Gt=E.image[0]&&E.image[0].isDataTexture,D=[];for(let se=0;se<6;se++)!kt&&!Gt?D[se]=x(E.image[se],!0,s.maxCubemapSize):D[se]=Gt?E.image[se].image:E.image[se],D[se]=Nt(E,D[se]);let _t=D[0],Ct=r.convert(E.format,E.colorSpace),Vt=r.convert(E.type),te=w(E.internalFormat,Ct,Vt,E.normalized,E.colorSpace),Zt=E.isVideoTexture!==!0,me=Mt.__version===void 0||wt===!0,Rt=ut.dataReady,pe=v(E,_t);O(i.TEXTURE_CUBE_MAP,E);let oe;if(E.isDepthTexture){if(te=d(E.format===Ei,E.type),me)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,te,_t.width,_t.height);else for(let se=0;se<6;se++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,te,_t.width,_t.height,0,Ct,Vt,null)}else if(kt){Zt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,te,_t.width,_t.height);for(let se=0;se<6;se++){oe=D[se].mipmaps;for(let Te=0;Te<oe.length;Te++){let Xe=oe[Te];E.format!==ci?Ct!==null?Zt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te,0,0,Xe.width,Xe.height,Ct,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te,te,Xe.width,Xe.height,0,Xe.data):we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te,0,0,Xe.width,Xe.height,Ct,Vt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te,te,Xe.width,Xe.height,0,Ct,Vt,Xe.data)}}}else{if(oe=E.mipmaps,Zt&&me){oe.length>0&&pe++;let se=Kt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,te,se.width,se.height)}for(let se=0;se<6;se++)if(Gt){Zt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,D[se].width,D[se].height,Ct,Vt,D[se].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,te,D[se].width,D[se].height,0,Ct,Vt,D[se].data);for(let Te=0;Te<oe.length;Te++){let fn=oe[Te].image[se].image;Zt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te+1,0,0,fn.width,fn.height,Ct,Vt,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te+1,te,fn.width,fn.height,0,Ct,Vt,fn.data)}}else{Zt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ct,Vt,D[se]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,te,Ct,Vt,D[se]);for(let Te=0;Te<oe.length;Te++){let Xe=oe[Te];Zt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te+1,0,0,Ct,Vt,Xe.image[se]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Te+1,te,Ct,Vt,Xe.image[se])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Mt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function he(R,E,V,wt,ut,Mt){let At=r.convert(V.format,V.colorSpace),at=r.convert(V.type),gt=w(V.internalFormat,At,at,V.normalized,V.colorSpace),kt=n.get(E),Gt=n.get(V);if(Gt.__renderTarget=E,!kt.__hasExternalTextures){let D=Math.max(1,E.width>>Mt),_t=Math.max(1,E.height>>Mt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,Mt,gt,D,_t,E.depth,0,At,at,null):e.texImage2D(ut,Mt,gt,D,_t,0,At,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),xt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,ut,Gt.__webglTexture,0,Xt(E)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,ut,Gt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(R,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let wt=E.depthTexture,ut=wt&&wt.isDepthTexture?wt.type:null,Mt=d(E.stencilBuffer,ut),At=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(E),Mt,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(E),Mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,R)}else{let wt=E.textures;for(let ut=0;ut<wt.length;ut++){let Mt=wt[ut],At=r.convert(Mt.format,Mt.colorSpace),at=r.convert(Mt.type),gt=w(Mt.internalFormat,At,at,Mt.normalized,Mt.colorSpace);xt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(E),gt,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(E),gt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,gt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(R,E,V){let wt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(E.depthTexture);ut.__renderTarget=E;let Mt=wt?E.depthTexture.image[0]:E.depthTexture.image;(!ut.__webglTexture||Mt.width!==E.width||Mt.height!==E.height)&&(Mt.width=E.width,Mt.height=E.height,E.depthTexture.needsUpdate=!0),wt?Et(E.depthTexture,0):pt(E.depthTexture,0);let At=ut.__webglTexture,at=Xt(E),gt=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,kt=E.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===_i)xt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,gt,At,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,kt,gt,At,0);else if(E.depthTexture.format===Ei)xt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,gt,At,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,kt,gt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(R){let E=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let wt=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),wt){let ut=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,wt.removeEventListener("dispose",ut)};wt.addEventListener("dispose",ut),E.__depthDisposeCallback=ut}E.__boundDepthTexture=wt}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let wt=0;wt<6;wt++)Se(E.__webglFramebuffer[wt],R,wt);else R.texture.mipmaps.length>0?Se(E.__webglFramebuffer[0],R,0):Se(E.__webglFramebuffer,R,0);else if(V){E.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[wt]),E.__webglDepthbuffer[wt]===void 0)E.__webglDepthbuffer[wt]=i.createRenderbuffer(),ve(E.__webglDepthbuffer[wt],R,!1);else{let ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=E.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ve(E.__webglDepthbuffer,R,!1);else{let ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(R,E,V){let wt=n.get(R);E!==void 0&&he(wt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ye(R)}function Ut(R){let E=R.texture,V=n.get(R),wt=n.get(E);R.addEventListener("dispose",W),U(R);let ut=R.textures,Mt=R.isWebGLCubeRenderTarget===!0,At=ut.length>1;if(At||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=E.version,a.memory.textures++),Mt){V.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps.length>0){V.__webglFramebuffer[at]=[];for(let gt=0;gt<E.mipmaps.length;gt++)V.__webglFramebuffer[at][gt]=i.createFramebuffer()}else V.__webglFramebuffer[at]=i.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)V.__webglFramebuffer[at]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(At)for(let at=0,gt=ut.length;at<gt;at++){let kt=n.get(ut[at]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&xt(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let at=0;at<ut.length;at++){let gt=ut[at];V.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[at]);let kt=r.convert(gt.format,gt.colorSpace),Gt=r.convert(gt.type),D=w(gt.internalFormat,kt,Gt,gt.normalized,gt.colorSpace,R.isXRRenderTarget===!0),_t=Xt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,V.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),O(i.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps.length>0)for(let gt=0;gt<E.mipmaps.length;gt++)he(V.__webglFramebuffer[at][gt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,gt);else he(V.__webglFramebuffer[at],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);M(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(At){for(let at=0,gt=ut.length;at<gt;at++){let kt=ut[at],Gt=n.get(kt),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Gt.__webglTexture),O(D,kt),he(V.__webglFramebuffer,R,kt,i.COLOR_ATTACHMENT0+at,D,0),M(kt)&&y(D)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,wt.__webglTexture),O(at,E),E.mipmaps.length>0)for(let gt=0;gt<E.mipmaps.length;gt++)he(V.__webglFramebuffer[gt],R,E,i.COLOR_ATTACHMENT0,at,gt);else he(V.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,at,0);M(E)?y(at):E.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ye(R)}function L(R){let E=R.textures;for(let V=0,wt=E.length;V<wt;V++){let ut=E[V];if(M(ut)&&ut.mipmapsAutoUpdate===!0){let Mt=A(R),At=n.get(ut).__webglTexture;e.bindTexture(Mt,At),y(Mt),e.unbindTexture()}}}let Tt=[];function Lt(R){if(R.samples>0){if(xt(R)===!1){let E=R.textures,V=R.width,wt=R.height,ut=i.COLOR_BUFFER_BIT,Mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(R),at=E.length>1;if(at)for(let kt=0;kt<E.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let kt=0;kt<E.length;kt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[kt]);let Gt=n.get(E[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,V,wt,0,0,V,wt,ut,i.NEAREST),l===!0&&(Tt.length=0,Tt.push(i.COLOR_ATTACHMENT0+kt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Tt.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let kt=0;kt<E.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,At.__webglColorRenderbuffer[kt]);let Gt=n.get(E[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Xt(R){return Math.min(s.maxSamples,R.samples)}function xt(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function vt(R){let E=a.render.frame;c.get(R)!==E&&(c.set(R,E),R.update())}function Nt(R,E){let V=R.colorSpace,wt=R.format,ut=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Kr&&V!==Vi&&(Oe.getTransfer(V)===Ge?(wt!==ci||ut!==In)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",V)),E}function Kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=Pt,this.resetTextureUnits=j,this.getTextureUnits=J,this.setTextureUnits=ht,this.setTexture2D=pt,this.setTexture2DArray=ft,this.setTexture3D=It,this.setTextureCube=Et,this.rebindTextures=bt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xt,this.dispose=X}function Jx(i,t){function e(n,s=Vi){let r,a=Oe.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return i.BYTE;if(n===th)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===ci)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===Ra||n===Ca||n===Pa||n===Ia)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl||n===_l||n===xl||n===La||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===La)return r.COMPRESSED_RG11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Ul||n===Fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===Bl||n===Da||n===zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bi({vertexShader:Kx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,g=null,p=null,u=null,_=null,b=typeof XRWebGLBinding<"u",m=new Th,f={},x=e.getContextAttributes(),M=null,y=null,A=[],w=[],d=new jt,v=null,U=null,C=new Mn;C.viewport=new We;let k=new Mn;k.viewport=new We;let W=[C,k],N=new tl,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let pt=A[et];return pt===void 0&&(pt=new ur,A[et]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(et){let pt=A[et];return pt===void 0&&(pt=new ur,A[et]=pt),pt.getGripSpace()},this.getHand=function(et){let pt=A[et];return pt===void 0&&(pt=new ur,A[et]=pt),pt.getHandSpace()};function B(et){let pt=w.indexOf(et.inputSource);if(pt===-1)return;let ft=A[pt];ft!==void 0&&(ft.update(et.inputSource,et.frame,h||a),ft.dispatchEvent({type:et.type,data:et.inputSource}))}function Q(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",st);for(let et=0;et<A.length;et++){let pt=w[et];pt!==null&&(w[et]=null,A[et].disconnect(pt))}G=null,X=null,m.reset();for(let et in f)delete f[et];if(t.setRenderTarget(M),u=null,p=null,g=null,s=null,y=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(d.width,d.height,!1),U!==null){let et=U.camera;et.fov=U.fov,et.zoom=U.zoom,et.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(et){h=et},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",st),x.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,It=null,Et=null;x.depth&&(Et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=x.stencil?Ei:_i,It=x.stencil?Ls:oi);let Bt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(Bt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Wn(p.textureWidth,p.textureHeight,{format:ci,type:In,depthTexture:new ki(p.textureWidth,p.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ft={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Wn(u.framebufferWidth,u.framebufferHeight,{format:ci,type:In,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(et){for(let pt=0;pt<et.removed.length;pt++){let ft=et.removed[pt],It=w.indexOf(ft);It>=0&&(w[It]=null,A[It].disconnect(ft))}for(let pt=0;pt<et.added.length;pt++){let ft=et.added[pt],It=w.indexOf(ft);if(It===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=w.length){w.push(ft),It=Bt;break}else if(w[Bt]===null){w[Bt]=ft,It=Bt;break}if(It===-1)break}let Et=A[It];Et&&Et.connect(ft)}}function z(et,pt){pt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(pt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let pt=et.near,ft=et.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),N.near=k.near=C.near=pt,N.far=k.far=C.far=ft,(G!==N.near||X!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,X=N.far),N.layers.mask=et.layers.mask|6,C.layers.mask=N.layers.mask&-5,k.layers.mask=N.layers.mask&-3;let It=et.parent,Et=N.cameras;z(N,It);for(let Bt=0;Bt<Et.length;Bt++)z(Et[Bt],It);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&et.isPerspectiveCamera&&(U={camera:et,fov:et.fov,zoom:et.zoom}),j(et,N,It)};function j(et,pt,ft){ft===null?et.matrix.copy(pt.matrixWorld):(et.matrix.copy(ft.matrixWorld),et.matrix.invert(),et.matrix.multiply(pt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=lr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(et){l=et,p!==null&&(p.fixedFoveation=et),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(et){return f[et]};let J=null;function ht(et,pt){if(c=pt.getViewerPose(h||a),_=pt,c!==null){let ft=c.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let It=!1;ft.length!==N.cameras.length&&(N.cameras.length=0,It=!0);for(let q=0;q<ft.length;q++){let O=ft[q],nt=null;if(u!==null)nt=u.getViewport(O);else{let qt=g.getViewSubImage(p,O);nt=qt.viewport,q===0&&(t.setRenderTargetTextures(y,qt.colorTexture,qt.depthStencilTexture),t.setRenderTarget(y))}let yt=W[q];yt===void 0&&(yt=new Mn,yt.layers.enable(q),yt.viewport=new We,W[q]=yt),yt.matrix.fromArray(O.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(O.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(nt.x,nt.y,nt.width,nt.height),q===0&&(N.matrix.copy(yt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),It===!0&&N.cameras.push(yt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){g=n.getBinding();let q=g.getDepthInformation(ft[0]);q&&q.isValid&&q.texture&&m.init(q,s.renderState)}if(Et&&Et.includes("camera-access")&&b){t.state.unbindTexture(),g=n.getBinding();for(let q=0;q<ft.length;q++){let O=ft[q].camera;if(O){let nt=f[O];nt||(nt=new aa,f[O]=nt);let yt=g.getCameraImage(O);nt.sourceTexture=yt}}}}for(let ft=0;ft<A.length;ft++){let It=w[ft],Et=A[ft];It!==null&&Et!==void 0&&Et.update(It,pt,h||a)}J&&J(et,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),_=null}let Pt=new Xf;Pt.setAnimationLoop(ht),this.setAnimationLoop=function(et){J=et},this.dispose=function(){}}},Qx=new Ve,ed=new Ae;ed.set(-1,0,0,0,1,0,0,0,1);function ty(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,dh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,M,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),g(m,f)):f.isMeshPhongMaterial?(r(m,f),c(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&u(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,M):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ln&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ln&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=t.get(f),M=x.envMap,y=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ed),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function g(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,x){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ey(i,t,e,n){let s={},r={};function a(x,M){let y=M.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,M){let y=s[x.id];y===void 0&&(_(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(x,A);let w=t.render.frame;r[x.id]!==w&&(h(x),r[x.id]=w)}function l(x){let M=i.createBuffer(),y=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function h(x){let M=s[x.id],y=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,d=y.length;w<d;w++){let v=y[w];if(Array.isArray(v))for(let U=0,C=v.length;U<C;U++)c(v[U],w,U,A);else c(v,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(x,M,y,A){if(p(x,M,y,A)===!0){let w=x.__offset,d=x.value;if(Array.isArray(d)){let v=0;for(let U=0;U<d.length;U++){let C=d[U],k=b(C,!0);g(C,x.__data,v),v+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else g(d,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function g(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function p(x,M,y,A){let w=x.value,d=M+"_"+y;if(Array.isArray(w)){A[d]===void 0&&(A[d]=[]);let v=A[d],U=!1;for(let C=0;C<w.length;C++)u(w[C],v,C)===!0&&(U=!0);return U}return u(w,A,d)}function u(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let A=M[y];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function _(x){let M=x.uniforms,y=0,A=16;for(let d=0,v=M.length;d<v;d++){let U=Array.isArray(M[d])?M[d]:[M[d]];for(let C=0,k=U.length;C<k;C++){let W=U[C],N=Array.isArray(W.value)?W.value:[W.value],G=Array.isArray(M[d])||Array.isArray(W.value),X=y;for(let Q=0,st=N.length;Q<st;Q++){let z=N[Q],j=b(z,G),J=y%A,ht=J%j.boundary,Pt=J+ht;y+=ht,Pt!==0&&A-Pt<j.storage&&(y+=A-Pt),Q===0&&(X=y),y+=j.storage}let B=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new B((y-X)/Float32Array.BYTES_PER_ELEMENT),W.__offset=X}}let w=y%A;return w>0&&(y+=A-w),x.__size=y,x.__cache={},this}function b(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):we("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let M=x.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:f}}var ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function iy(){return Ti===null&&(Ti=new ia(ny,16,16,ms,li),Ti.name="DFG_LUT",Ti.minFilter=Sn,Ti.magFilter=Sn,Ti.wrapS=mi,Ti.wrapT=mi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Xl=class{constructor(t={}){let{canvas:e=hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:u=In}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let b=u,m=new Set([cl,ll,ol]),f=new Set([In,oi,wr,Ls,sl,rl]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,d=[],v=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,k=!1,W=null,N=null,G=null,X=null;this._outputColorSpace=on;let B=0,Q=0,st=null,z=-1,j=null,J=new We,ht=new We,Pt=null,et=new fe(0),pt=0,ft=e.width,It=e.height,Et=1,Bt=null,ee=null,q=new We(0,0,ft,It),O=new We(0,0,ft,It),nt=!1,yt=new rs,qt=new Do,$t=!1,Qt=!1,he=new Ve,ve=new H,Se=new We,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function Ut(){return st===null?Et:1}let L=n;function Tt(S,F){return e.getContext(S,F)}let Lt,Xt,xt,vt,Nt,Kt,R,E,V,wt,ut,Mt,At,at,gt,kt,Gt,D,_t,Ct,Vt,te,Zt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",se,!1),L===null){let F="webgl2";if(L=Tt(F,S),L===null)throw Tt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(S){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",se,!1),be("WebGLRenderer: "+S.message),S}function me(){Lt=new p_(L),Lt.init(),Vt=new Jx(L,Lt),Xt=new i_(L,Lt,t,Vt),xt=new $x(L,Lt),Xt.reversedDepthBuffer&&p&&xt.buffers.depth.setReversed(!0),N=L.createFramebuffer(),G=L.createFramebuffer(),X=L.createFramebuffer(),vt=new __(L),Nt=new Nx,Kt=new Zx(L,Lt,xt,Nt,Xt,Vt,vt),R=new d_(C),E=new gm(L),te=new e_(L,E),V=new m_(L,E,vt,te),wt=new y_(L,V,E,te,vt),D=new x_(L,Xt,Kt),gt=new s_(Nt),ut=new Dx(C,R,Lt,Xt,te,gt),Mt=new ty(C,Nt),At=new Fx,at=new Vx(Lt),Gt=new t_(C,R,xt,wt,_,l),kt=new Yx(C,wt,Xt),Zt=new ey(L,vt,Xt,xt),_t=new n_(L,Lt,vt),Ct=new g_(L,Lt,vt),vt.programs=ut.programs,C.capabilities=Xt,C.extensions=Lt,C.properties=Nt,C.renderLists=At,C.shadowMap=kt,C.state=xt,C.info=vt}b!==In&&(U=new M_(b,e.width,e.height,o,s,r));let Rt=new Ah(C,L);this.xr=Rt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=Lt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Lt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(S){S===void 0||S===Et||(Et=S,this.setSize(ft,It,!1))},this.getSize=function(S){return S.set(ft,It)},this.setSize=function(S,F,rt=!0){if(Rt.isPresenting){we("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=S,It=F,e.width=Math.floor(S*Et),e.height=Math.floor(F*Et),rt===!0&&(e.style.width=S+"px",e.style.height=F+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(ft*Et,It*Et).floor()},this.setDrawingBufferSize=function(S,F,rt){ft=S,It=F,Et=rt,e.width=Math.floor(S*rt),e.height=Math.floor(F*rt),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(b===In){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){we("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(J)},this.getViewport=function(S){return S.copy(q)},this.setViewport=function(S,F,rt,tt){S.isVector4?q.set(S.x,S.y,S.z,S.w):q.set(S,F,rt,tt),xt.viewport(J.copy(q).multiplyScalar(Ut()).round())},this.getScissor=function(S){return S.copy(O)},this.setScissor=function(S,F,rt,tt){S.isVector4?O.set(S.x,S.y,S.z,S.w):O.set(S,F,rt,tt),xt.scissor(ht.copy(O).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(S){xt.setScissorTest(nt=S)},this.setOpaqueSort=function(S){Bt=S},this.setTransparentSort=function(S){ee=S},this.getClearColor=function(S){return S.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,rt=!0){let tt=0;if(S){let it=!1;if(st!==null){let Ot=st.texture.format;it=m.has(Ot)}if(it){let Ot=st.texture.type,Wt=f.has(Ot),$=Gt.getClearColor(),dt=Gt.getClearAlpha(),St=$.r,Ht=$.g,ne=$.b;Wt?(x[0]=St,x[1]=Ht,x[2]=ne,x[3]=dt,L.clearBufferuiv(L.COLOR,0,x)):(M[0]=St,M[1]=Ht,M[2]=ne,M[3]=dt,L.clearBufferiv(L.COLOR,0,M))}else tt|=L.COLOR_BUFFER_BIT}F&&(tt|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&L.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),W=S},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",se,!1),U!==null&&U.dispose(),Gt.dispose(),At.dispose(),at.dispose(),Kt.dispose(),Nt.dispose(),R.dispose(),wt.dispose(),V.dispose(),te.dispose(),Zt.dispose(),ut.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",xs),Rt.removeEventListener("sessionend",An),Rn.stop()};function pe(S){S.preventDefault(),ch("WebGLRenderer: Context Lost."),k=!0}function oe(){ch("WebGLRenderer: Context Restored."),k=!1;let S=vt.autoReset,F=kt.enabled,rt=kt.autoUpdate,tt=kt.needsUpdate,it=kt.type;me(),vt.autoReset=S,kt.enabled=F,kt.autoUpdate=rt,kt.needsUpdate=tt,kt.type=it}function se(S){be("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Te(S){let F=S.target;F.removeEventListener("dispose",Te),Xe(F)}function Xe(S){fn(S),Nt.remove(S)}function fn(S){let F=Nt.get(S).programs;F!==void 0&&(F.forEach(function(rt){ut.releaseProgram(rt)}),(S.isShaderMaterial||S.isNodeMaterial)&&ut.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,rt,tt,it,Ot){F===null&&(F=ye);let Wt=it.isMesh&&it.matrixWorld.determinantAffine()<0,$=Dt(S,F,rt,tt,it);xt.setMaterial(tt,Wt);let dt=rt.index,St=1;if(tt.wireframe===!0){if(dt=V.getWireframeAttribute(rt),dt===void 0)return;St=2}let Ht=rt.drawRange,ne=rt.attributes.position,zt=Ht.start*St,T=(Ht.start+Ht.count)*St;Ot!==null&&(zt=Math.max(zt,Ot.start*St),T=Math.min(T,(Ot.start+Ot.count)*St)),dt!==null?(zt=Math.max(zt,0),T=Math.min(T,dt.count)):ne!=null&&(zt=Math.max(zt,0),T=Math.min(T,ne.count));let I=T-zt;if(I<0||I===1/0)return;te.setup(it,tt,$,rt,dt);let K,ct=_t;if(dt!==null&&(K=E.get(dt),ct=Ct,ct.setIndex(K)),it.isMesh)tt.wireframe===!0?(xt.setLineWidth(tt.wireframeLinewidth*Ut()),ct.setMode(L.LINES)):ct.setMode(L.TRIANGLES);else if(it.isLine){let ot=tt.linewidth;ot===void 0&&(ot=1),xt.setLineWidth(ot*Ut()),it.isLineSegments?ct.setMode(L.LINES):it.isLineLoop?ct.setMode(L.LINE_LOOP):ct.setMode(L.LINE_STRIP)}else it.isPoints?ct.setMode(L.POINTS):it.isSprite&&ct.setMode(L.TRIANGLES);if(it.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))ct.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let ot=it._multiDrawStarts,Z=it._multiDrawCounts,Yt=it._multiDrawCount,Jt=dt?E.get(dt).bytesPerElement:1,ue=Nt.get(tt).currentProgram.getUniforms();for(let le=0;le<Yt;le++)ue.setValue(L,"_gl_DrawID",le),ct.render(ot[le]/Jt,Z[le])}else if(it.isInstancedMesh)ct.renderInstances(zt,I,it.count);else if(rt.isInstancedBufferGeometry){let ot=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Z=Math.min(rt.instanceCount,ot);ct.renderInstances(zt,I,Z)}else ct.render(zt,I)};function Vs(S,F,rt,tt){W!==null&&S.isNodeMaterial&&W.setObject(tt,S),$t===!0&&gt.setState(S,rt,!1),S.transparent===!0&&S.side===je&&S.forceSinglePass===!1?(S.side=ln,S.needsUpdate=!0,fi(S,F,tt),S.side=ds,S.needsUpdate=!0,fi(S,F,tt),S.side=je):fi(S,F,tt)}this.compile=function(S,F,rt=null){rt===null&&(rt=S),W!==null&&W.renderStart(S,F,rt),w=at.get(rt),w.init(F),v.push(w),rt.traverseVisible(function(it){it.isLight&&it.layers.test(F.layers)&&(w.pushLight(it),it.castShadow&&w.pushShadow(it))}),S!==rt&&S.traverseVisible(function(it){it.isLight&&it.layers.test(F.layers)&&(w.pushLight(it),it.castShadow&&w.pushShadow(it))}),w.setupLights(),W!==null&&W.updateLights(w.state.lightsArray),Qt=this.localClippingEnabled,$t=gt.init(this.clippingPlanes,Qt),$t===!0&&gt.setGlobalState(this.clippingPlanes,F),W!==null&&kt.render(w.state.shadowsArray,rt,F);let tt=new Set;return S.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Ot=it.material;if(Ot)if(Array.isArray(Ot))for(let Wt=0;Wt<Ot.length;Wt++){let $=Ot[Wt];Vs($,rt,F,it),tt.add($)}else Vs(Ot,rt,F,it),tt.add(Ot)}),w=v.pop(),W!==null&&W.renderEnd(),tt},this.compileAsync=function(S,F,rt=null){let tt=this.compile(S,F,rt);return new Promise(it=>{function Ot(){if(tt.forEach(function(Wt){let dt=Nt.get(Wt).currentProgram;(dt===void 0||dt.isReady())&&tt.delete(Wt)}),tt.size===0){it(S);return}setTimeout(Ot,10)}Lt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Zi=null;function Hs(S){Zi&&Zi(S)}function xs(){Rn.stop()}function An(){Rn.start()}let Rn=new Xf;Rn.setAnimationLoop(Hs),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(S){Zi=S,Rt.setAnimationLoop(S),S===null?Rn.stop():Rn.start()},Rt.addEventListener("sessionstart",xs),Rt.addEventListener("sessionend",An),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;W!==null&&W.renderStart(S,F);let rt=Rt.enabled===!0&&Rt.isPresenting===!0,tt=U!==null&&(st===null||rt)&&U.begin(C,st);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(F),F=Rt.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,F,st),w=at.get(S,v.length),w.init(F),w.state.textureUnits=Kt.getTextureUnits(),v.push(w),he.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?qt.setFromArrayCamera(F):yt.setFromProjectionMatrix(he,Kn,F.reversedDepth),Qt=this.localClippingEnabled,$t=gt.init(this.clippingPlanes,Qt),A=At.get(S,d.length),A.init(),d.push(A),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Wt=C.xr.getDepthSensingMesh();Wt!==null&&Ji(Wt,F,-1/0,C.sortObjects)}Ji(S,F,0,C.sortObjects),A.finish(),W!==null&&W.updateLights(w.state.lightsArray),C.sortObjects===!0&&A.sort(Bt,ee),bt=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,bt&&Gt.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),$t===!0&&gt.beginShadows();let it=w.state.shadowsArray;if(kt.render(it,S,F),$t===!0&&gt.endShadows(),(tt&&U.hasRenderPass())===!1){let Wt=A.opaque,$=A.transmissive;if(w.setupLights(),F.isArrayCamera){let dt=F.cameras;if($.length>0)for(let St=0,Ht=dt.length;St<Ht;St++){let ne=dt[St];ui(Wt,$,S,ne)}bt&&Gt.render(S);for(let St=0,Ht=dt.length;St<Ht;St++){let ne=dt[St];Ki(A,S,ne,ne.viewport)}}else $.length>0&&ui(Wt,$,S,F),bt&&Gt.render(S),Ki(A,S,F)}st!==null&&Q===0&&(Kt.updateMultisampleRenderTarget(st),Kt.updateRenderTargetMipmap(st)),tt&&U.end(C),S.isScene===!0&&S.onAfterRender(C,S,F),te.resetDefaultState(),z=-1,j=null,v.pop(),v.length>0?(w=v[v.length-1],Kt.setTextureUnits(w.state.textureUnits),$t===!0&&gt.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,W!==null&&W.renderEnd()};function Ji(S,F,rt,tt){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)rt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let Wt=F.isArrayCamera?qt:yt;if(!S.frustumCulled||S.intersectsFrustum(Wt)){tt&&Se.setFromMatrixPosition(S.matrixWorld).applyMatrix4(he);let $=wt.update(S),dt=S.material;dt.visible&&A.push(S,$,dt,rt,Se.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let Wt=F.isArrayCamera?qt:yt;if(!S.frustumCulled||S.intersectsFrustum(Wt)){let $=wt.update(S),dt=S.material;if(tt&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Se.copy(S.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),Se.copy($.boundingSphere.center)),Se.applyMatrix4(S.matrixWorld).applyMatrix4(he)),Array.isArray(dt)){let St=$.groups;for(let Ht=0,ne=St.length;Ht<ne;Ht++){let zt=St[Ht],T=dt[zt.materialIndex];T&&T.visible&&A.push(S,$,T,rt,Se.z,zt,F)}}else dt.visible&&A.push(S,$,dt,rt,Se.z,null,F)}}}let Ot=S.children;for(let Wt=0,$=Ot.length;Wt<$;Wt++)Ji(Ot[Wt],F,rt,tt)}function Ki(S,F,rt,tt){let{opaque:it,transmissive:Ot,transparent:Wt}=S;w.setupLightsView(rt),$t===!0&&gt.setGlobalState(C.clippingPlanes,rt),tt&&xt.viewport(J.copy(tt)),it.length>0&&On(it,F,rt),Ot.length>0&&On(Ot,F,rt),Wt.length>0&&On(Wt,F,rt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function ui(S,F,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[tt.id]===void 0){let zt=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[tt.id]=new Wn(1,1,{generateMipmaps:!0,type:zt?li:In,minFilter:Is,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let Ot=w.state.transmissionRenderTarget[tt.id],Wt=tt.viewport||J;Ot.setSize(Wt.z*C.transmissionResolutionScale,Wt.w*C.transmissionResolutionScale);let $=C.getRenderTarget(),dt=C.getActiveCubeFace(),St=C.getActiveMipmapLevel();C.setRenderTarget(Ot),C.getClearColor(et),pt=C.getClearAlpha(),pt<1&&C.setClearColor(16777215,.5),C.clear(),bt&&Gt.render(rt);let Ht=C.toneMapping;C.toneMapping=wi;let ne=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),w.setupLightsView(tt),$t===!0&&gt.setGlobalState(C.clippingPlanes,tt),On(S,rt,tt),Kt.updateMultisampleRenderTarget(Ot),Kt.updateRenderTargetMipmap(Ot),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let T=0,I=F.length;T<I;T++){let K=F[T],{object:ct,geometry:ot,material:Z,group:Yt}=K;if(Z.side===je&&ct.layers.test(tt.layers)){let Jt=Z.side;Z.side=ln,Z.needsUpdate=!0,Zn(ct,rt,tt,ot,Z,Yt),Z.side=Jt,Z.needsUpdate=!0,zt=!0}}zt===!0&&(Kt.updateMultisampleRenderTarget(Ot),Kt.updateRenderTargetMipmap(Ot))}C.setRenderTarget($,dt,St),C.setClearColor(et,pt),ne!==void 0&&(tt.viewport=ne),C.toneMapping=Ht}function On(S,F,rt){let tt=F.isScene===!0?F.overrideMaterial:null;for(let it=0,Ot=S.length;it<Ot;it++){let Wt=S[it],{object:$,geometry:dt,group:St}=Wt,Ht=Wt.material;Ht.allowOverride===!0&&tt!==null&&(Ht=tt),$.layers.test(rt.layers)&&Zn($,F,rt,dt,Ht,St)}}function Zn(S,F,rt,tt,it,Ot){W!==null&&it.isNodeMaterial&&W.setObject(S,it),S.onBeforeRender(C,F,rt,tt,it,Ot),S.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),it.onBeforeRender(C,F,rt,tt,S,Ot),it.transparent===!0&&it.side===je&&it.forceSinglePass===!1?(it.side=ln,it.needsUpdate=!0,C.renderBufferDirect(rt,F,tt,it,S,Ot),it.side=ds,it.needsUpdate=!0,C.renderBufferDirect(rt,F,tt,it,S,Ot),it.side=je):C.renderBufferDirect(rt,F,tt,it,S,Ot),S.onAfterRender(C,F,rt,tt,it,Ot)}function Pi(S){let F=0;for(let rt of S)rt.texture!==null&&F++;return F}function fi(S,F,rt){F.isScene!==!0&&(F=ye);let tt=Nt.get(S),it=w.state.lights,Ot=w.state.shadowsArray,Wt=it.state.version,$=ut.getParameters(S,it.state,Ot,F,rt,w.state.lightProbeGridArray),dt=ut.getProgramCacheKey($),St=tt.programs;tt.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,tt.fog=F.fog;let Ht=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;tt.envMap=R.get(S.envMap||tt.environment,Ht),tt.envMapRotation=tt.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,St===void 0&&(S.addEventListener("dispose",Te),St=new Map,tt.programs=St,tt.programVariants=new Map);let ne=St.get(dt);if(ne!==void 0){if(tt.currentProgram===ne&&tt.lightsStateVersion===Wt)return lt(S,$),ne}else $.uniforms=ut.getUniforms(S),W!==null&&S.isNodeMaterial&&W.build(S,rt,$),S.onBeforeCompile($,C),ne=ut.acquireProgram($,dt),St.set(dt,ne),tt.uniforms=$.uniforms;let zt=tt.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(zt.clippingPlanes=gt.uniform),lt(S,$),tt.needsLights=de(S),tt.lightsStateVersion=Wt,tt.needsLights&&(zt.ambientLightColor.value=it.state.ambient,zt.sunLights.value=it.state.sun,zt.sunLightShadows.value=it.state.sunShadow,zt.directionalLights.value=it.state.directional,zt.directionalLightShadows.value=it.state.directionalShadow,zt.spotLights.value=it.state.spot,zt.spotLightShadows.value=it.state.spotShadow,zt.rectAreaLights.value=it.state.rectArea,zt.ltc_1.value=it.state.rectAreaLTC1,zt.ltc_2.value=it.state.rectAreaLTC2,zt.pointLights.value=it.state.point,zt.pointLightShadows.value=it.state.pointShadow,zt.hemisphereLights.value=it.state.hemi,zt.sunShadowMatrix.value=it.state.sunShadowMatrix,zt.sunShadowCascade.value=it.state.sunShadowCascade,zt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,zt.spotLightMatrix.value=it.state.spotLightMatrix,zt.spotLightMap.value=it.state.spotLightMap,zt.pointShadowMatrix.value=it.state.pointShadowMatrix),tt.numLightProbeGrids=Pi(w.state.lightProbeGridArray),tt.currentProgram=ne,tt.uniformsList=null,ne}function P(S,F,rt,tt,it){let Ot=Nt.get(S),Wt=Ot.currentProgram.id+","+tt+","+it,$=Ot.programVariants.get(Wt);return $===void 0?($=fi(S,F,rt),Ot.programVariants.set(Wt,$)):(Ot.currentProgram=$,Ot.uniformsList=null,Ot.outputColorSpace=tt,Ot.toneMapping=it),$}function Y(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=Er.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function lt(S,F){let rt=Nt.get(S);rt.outputColorSpace=F.outputColorSpace,rt.batching=F.batching,rt.batchingColor=F.batchingColor,rt.instancing=F.instancing,rt.instancingColor=F.instancingColor,rt.instancingMorph=F.instancingMorph,rt.skinning=F.skinning,rt.morphTargets=F.morphTargets,rt.morphNormals=F.morphNormals,rt.morphColors=F.morphColors,rt.morphTargetsCount=F.morphTargetsCount,rt.numClippingPlanes=F.numClippingPlanes,rt.numIntersection=F.numClipIntersection,rt.vertexAlphas=F.vertexAlphas,rt.vertexTangents=F.vertexTangents,rt.toneMapping=F.toneMapping}function Dt(S,F,rt,tt,it){F.isScene!==!0&&(F=ye),Kt.resetTextureUnits();let Ot=F.fog,Wt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?F.environment:null,$=st===null?C.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Oe.workingColorSpace,dt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,St=R.get(tt.envMap||Wt,dt),Ht=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ne=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),zt=!!rt.morphAttributes.position,T=!!rt.morphAttributes.normal,I=!!rt.morphAttributes.color,K=wi;tt.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(K=C.toneMapping);let ct=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ot=ct!==void 0?ct.length:0,Z=Nt.get(tt),Yt=w.state.lights;if($t===!0&&(Qt===!0||S!==j)){let He=S===j&&tt.id===z;gt.setState(tt,S,He)}let Jt=!1,ue=!1;tt.version===Z.__version?Z.needsLights&&Z.lightsStateVersion!==Yt.state.version||it.isBatchedMesh&&Z.batching===!1||!it.isBatchedMesh&&Z.batching===!0||it.isBatchedMesh&&Z.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Z.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Z.instancing===!1||!it.isInstancedMesh&&Z.instancing===!0||it.isSkinnedMesh&&Z.skinning===!1||!it.isSkinnedMesh&&Z.skinning===!0||it.isInstancedMesh&&Z.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Z.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Z.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Z.instancingMorph===!1&&it.morphTexture!==null||Z.envMap!==St||tt.fog===!0&&Z.fog!==Ot||Z.numClippingPlanes!==void 0&&(Z.numClippingPlanes!==gt.numPlanes||Z.numIntersection!==gt.numIntersection)||Z.vertexAlphas!==Ht||Z.vertexTangents!==ne||Z.morphTargets!==zt||Z.morphNormals!==T||Z.morphColors!==I||Z.morphTargetsCount!==ot||Z.numLightProbeGrids!==Pi(w.state.lightProbeGridArray)?Jt=!0:(Z.outputColorSpace!==$||Z.toneMapping!==K)&&(ue=!0):(Jt=!0,Z.__version=tt.version);let le=Z.currentProgram;(Jt===!0||ue===!0)&&(le=ue===!0?P(tt,F,it,$,K):fi(tt,F,it),W&&tt.isNodeMaterial&&W.onUpdateProgram(tt,le,Z));let ie=!1,ge=!1,Ie=!1,Ee=le.getUniforms(),qe=Z.uniforms;if(xt.useProgram(le.program)&&(ie=!0,ge=!0,Ie=!0),tt.id!==z&&(z=tt.id,ge=!0),ie||j!==S){xt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ee.setValue(L,"projectionMatrix",S.projectionMatrix),Ee.setValue(L,"viewMatrix",S.matrixWorldInverse);let Ze=Ee.map.cameraPosition;Ze!==void 0&&Ze.setValue(L,ve.setFromMatrixPosition(S.matrixWorld)),Xt.logarithmicDepthBuffer&&Ee.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ee.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,ge=!0,Ie=!0)}if(Z.needsLights&&(Yt.state.sunShadowMap.length>0&&Ee.setValue(L,"sunShadowMap",Yt.state.sunShadowMap,Kt),Yt.state.directionalShadowMap.length>0&&Ee.setValue(L,"directionalShadowMap",Yt.state.directionalShadowMap,Kt),Yt.state.spotShadowMap.length>0&&Ee.setValue(L,"spotShadowMap",Yt.state.spotShadowMap,Kt),Yt.state.pointShadowMap.length>0&&Ee.setValue(L,"pointShadowMap",Yt.state.pointShadowMap,Kt)),it.isSkinnedMesh){Ee.setOptional(L,it,"bindMatrix"),Ee.setOptional(L,it,"bindMatrixInverse");let He=it.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Ee.setValue(L,"boneTexture",He.boneTexture,Kt))}it.isBatchedMesh&&(Ee.setOptional(L,it,"batchingTexture"),Ee.setValue(L,"batchingTexture",it._matricesTexture,Kt),Ee.setOptional(L,it,"batchingIdTexture"),Ee.setValue(L,"batchingIdTexture",it._indirectTexture,Kt),Ee.setOptional(L,it,"batchingColorTexture"),it._colorsTexture!==null&&Ee.setValue(L,"batchingColorTexture",it._colorsTexture,Kt));let dn=rt.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&D.update(it,rt,le),(ge||Z.receiveShadow!==it.receiveShadow)&&(Z.receiveShadow=it.receiveShadow,Ee.setValue(L,"receiveShadow",it.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&F.environment!==null&&(qe.envMapIntensity.value=F.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=iy()),ge){if(Ee.setValue(L,"toneMappingExposure",C.toneMappingExposure),Z.needsLights&&Ft(qe,Ie),Ot&&tt.fog===!0&&Mt.refreshFogUniforms(qe,Ot),Mt.refreshMaterialUniforms(qe,tt,Et,It,w.state.transmissionRenderTarget[S.id]),Z.needsLights&&Z.numLightProbeGrids>0){let He=y,Ze=0;for(let Bn of w.state.lightProbeGridArray)Bn.texture!==null&&(He.textures[Ze]=Bn.texture,He.min[Ze]=Bn.boundingBox.min,He.max[Ze]=Bn.boundingBox.max,He.resolution[Ze]=Bn.resolution,He.intensity[Ze]=Bn.intensity,Ze++);for(let Bn in He)He[Bn].length=Ze;qe.probesSH.value=He.textures,qe.probesMin.value=He.min,qe.probesMax.value=He.max,qe.probesResolution.value=He.resolution,qe.probesIntensity.value=He.intensity}Er.upload(L,Y(Z),qe,Kt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Er.upload(L,Y(Z),qe,Kt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ee.setValue(L,"center",it.center),Ee.setValue(L,"modelViewMatrix",it.modelViewMatrix),Ee.setValue(L,"normalMatrix",it.normalMatrix),Ee.setValue(L,"modelMatrix",it.matrixWorld),tt.uniformsGroups!==void 0){let He=tt.uniformsGroups;for(let Ze=0,Bn=He.length;Ze<Bn;Ze++){let Ga=He[Ze];Zt.update(Ga,le),Zt.bind(Ga,le)}}return le}function Ft(S,F){S.ambientLightColor.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function de(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(S,F,rt){let tt=Nt.get(S);tt.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Nt.get(S.texture).__webglTexture=F,Nt.get(S.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let rt=Nt.get(S);rt.__webglFramebuffer=F,rt.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,rt=0){st=S,B=F,Q=rt;let tt=null,it=!1,Ot=!1;if(S){let $=Nt.get(S);if($.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(L.FRAMEBUFFER,$.__webglFramebuffer),J.copy(S.viewport),ht.copy(S.scissor),Pt=S.scissorTest,xt.viewport(J),xt.scissor(ht),xt.setScissorTest(Pt),z=-1;return}else if($.__webglFramebuffer===void 0)Kt.setupRenderTarget(S);else if($.__hasExternalTextures)Kt.rebindTextures(S,Nt.get(S.texture).__webglTexture,Nt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ht=S.depthTexture;if($.__boundDepthTexture!==Ht){if(Ht!==null&&Nt.has(Ht)&&(S.width!==Ht.image.width||S.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(S)}}let dt=S.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(Ot=!0);let St=Nt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(St[F])?tt=St[F][rt]:tt=St[F],it=!0):S.samples>0&&Kt.useMultisampledRTT(S)===!1?tt=Nt.get(S).__webglMultisampledFramebuffer:Array.isArray(St)?tt=St[rt]:tt=St,J.copy(S.viewport),ht.copy(S.scissor),Pt=S.scissorTest}else J.copy(q).multiplyScalar(Et).round(),ht.copy(O).multiplyScalar(Et).round(),Pt=nt;if(rt!==0&&(tt=N),xt.bindFramebuffer(L.FRAMEBUFFER,tt)&&xt.drawBuffers(S,tt),xt.viewport(J),xt.scissor(ht),xt.setScissorTest(Pt),it){let $=Nt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,$.__webglTexture,rt)}else if(Ot){let $=F;for(let dt=0;dt<S.textures.length;dt++){let St=Nt.get(S.textures[dt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+dt,St.__webglTexture,rt,$)}}else if(S!==null&&rt!==0){let $=Nt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$.__webglTexture,rt)}z=-1};function Ue(S){let F=Nt.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=Xt.textureFormatReadable(S.format),F.__typeReadable=Xt.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,rt,tt,it,Ot,Wt,$=0){if(!(S&&S.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Wt!==void 0&&(dt=dt[Wt]),Array.isArray(dt)&&(dt=dt[0]),dt){let St=xt.getBoundFramebuffer(L.READ_FRAMEBUFFER);xt.bindFramebuffer(L.READ_FRAMEBUFFER,dt);try{let Ht=S.textures[$],ne=Ht.format,zt=Ht.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+$);let T=Ue(Ht);if(T.__formatReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(T.__typeReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-tt&&rt>=0&&rt<=S.height-it&&L.readPixels(F,rt,tt,it,Vt.convert(ne),Vt.convert(zt),Ot)}finally{xt.bindFramebuffer(L.READ_FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(S,F,rt,tt,it,Ot,Wt,$=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Wt!==void 0&&(dt=dt[Wt]),Array.isArray(dt)&&(dt=dt[0]),dt)if(F>=0&&F<=S.width-tt&&rt>=0&&rt<=S.height-it){let St=xt.getBoundFramebuffer(L.READ_FRAMEBUFFER);xt.bindFramebuffer(L.READ_FRAMEBUFFER,dt);let Ht=S.textures[$],ne=Ht.format,zt=Ht.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+$);let T=Ue(Ht);if(T.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(T.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let I=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,I),L.bufferData(L.PIXEL_PACK_BUFFER,Ot.byteLength,L.STREAM_READ),L.readPixels(F,rt,tt,it,Vt.convert(ne),Vt.convert(zt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(L.READ_FRAMEBUFFER,St);let K=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ff(L,K,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,I),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ot),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(I),L.deleteSync(K),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,rt=0){let tt=Math.pow(2,-rt),it=Math.floor(S.image.width*tt),Ot=Math.floor(S.image.height*tt),Wt=F!==null?F.x:0,$=F!==null?F.y:0;Kt.setTexture2D(S,0),xt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,rt,0,0,Wt,$,it,Ot),xt.unbindTexture()},this.copyTextureToTexture=function(S,F,rt=null,tt=null,it=0,Ot=0){let Wt,$,dt,St,Ht,ne,zt,T,I,K=S.isCompressedTexture?S.mipmaps[Ot]:S.image;if(rt!==null)Wt=rt.max.x-rt.min.x,$=rt.max.y-rt.min.y,dt=rt.isBox3?rt.max.z-rt.min.z:1,St=rt.min.x,Ht=rt.min.y,ne=rt.isBox3?rt.min.z:0;else{let Ee=Math.pow(2,-it);Wt=Math.floor(S.width*Ee),$=Math.floor(S.height*Ee),S.isDataArrayTexture?dt=K.depth:S.isData3DTexture?dt=Math.floor(K.depth*Ee):dt=1,St=0,Ht=0,ne=0}tt!==null?(zt=tt.x,T=tt.y,I=tt.z):(zt=0,T=0,I=0);let ct=Vt.convert(F.format),ot=Vt.convert(F.type),Z;F.isData3DTexture?(Kt.setTexture3D(F,0),Z=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Kt.setTexture2DArray(F,0),Z=L.TEXTURE_2D_ARRAY):(Kt.setTexture2D(F,0),Z=L.TEXTURE_2D),xt.activeTexture(L.TEXTURE0),xt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),xt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),xt.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let Yt=xt.getParameter(L.UNPACK_ROW_LENGTH),Jt=xt.getParameter(L.UNPACK_IMAGE_HEIGHT),ue=xt.getParameter(L.UNPACK_SKIP_PIXELS),le=xt.getParameter(L.UNPACK_SKIP_ROWS),ie=xt.getParameter(L.UNPACK_SKIP_IMAGES);xt.pixelStorei(L.UNPACK_ROW_LENGTH,K.width),xt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,K.height),xt.pixelStorei(L.UNPACK_SKIP_PIXELS,St),xt.pixelStorei(L.UNPACK_SKIP_ROWS,Ht),xt.pixelStorei(L.UNPACK_SKIP_IMAGES,ne);let ge=S.isDataArrayTexture||S.isData3DTexture,Ie=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let Ee=Nt.get(S),qe=Nt.get(F),dn=Nt.get(Ee.__renderTarget),He=Nt.get(qe.__renderTarget);xt.bindFramebuffer(L.READ_FRAMEBUFFER,dn.__webglFramebuffer),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Ze=0;Ze<dt;Ze++)ge&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.get(S).__webglTexture,it,ne+Ze),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.get(F).__webglTexture,Ot,I+Ze)),L.blitFramebuffer(St,Ht,St+Wt,Ht+$,zt,T,zt+Wt,T+$,L.DEPTH_BUFFER_BIT,L.NEAREST);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(it!==0||S.isRenderTargetTexture||Nt.has(S)){let Ee=Nt.get(S),qe=Nt.get(F);xt.bindFramebuffer(L.READ_FRAMEBUFFER,G),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,X);for(let dn=0;dn<dt;dn++)ge?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.__webglTexture,it,ne+dn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,it),Ie?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qe.__webglTexture,Ot,I+dn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qe.__webglTexture,Ot),it!==0?L.blitFramebuffer(St,Ht,St+Wt,Ht+$,zt,T,zt+Wt,T+$,L.COLOR_BUFFER_BIT,L.NEAREST):Ie?L.copyTexSubImage3D(Z,Ot,zt,T,I+dn,St,Ht,Wt,$):L.copyTexSubImage2D(Z,Ot,zt,T,St,Ht,Wt,$);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ie?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Z,Ot,zt,T,I,Wt,$,dt,ct,ot,K.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Z,Ot,zt,T,I,K.width,K.height,dt,ct,K.data):L.texSubImage3D(Z,Ot,zt,T,I,Wt,$,dt,ct,ot,K):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ot,zt,T,Wt,$,ct,ot,K.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ot,zt,T,K.width,K.height,ct,K.data):L.texSubImage2D(L.TEXTURE_2D,Ot,zt,T,Wt,$,ct,ot,K);xt.pixelStorei(L.UNPACK_ROW_LENGTH,Yt),xt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jt),xt.pixelStorei(L.UNPACK_SKIP_PIXELS,ue),xt.pixelStorei(L.UNPACK_SKIP_ROWS,le),xt.pixelStorei(L.UNPACK_SKIP_IMAGES,ie),Ot===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&L.generateMipmap(Z),xt.unbindTexture()},this.initRenderTarget=function(S){Nt.get(S).__webglFramebuffer===void 0&&Kt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Kt.setTextureCube(S,0):S.isData3DTexture?Kt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Kt.setTexture2DArray(S,0):Kt.setTexture2D(S,0),xt.unbindTexture()},this.resetState=function(){B=0,Q=0,st=null,xt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var nd={type:"change"},Ch={type:"start"},sd={type:"end"},$l=new ss,id=new Gn,sy=Math.cos(70*kl.DEG2RAD),un=new H,Ln=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rh=1e-6,Zl=class extends wa{constructor(t,e=null){super(t,e),this.state=ke.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:us.ROTATE,MIDDLE:us.DOLLY,RIGHT:us.PAN},this.touches={ONE:fs.ROTATE,TWO:fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Hn,this._lastTargetPosition=new H,this._quat=new Hn().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mr,this._sphericalDelta=new Mr,this._scale=1,this._panOffset=new H,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new H,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ay.bind(this),this._onPointerDown=ry.bind(this),this._onPointerUp=oy.bind(this),this._onContextMenu=py.bind(this),this._onMouseWheel=hy.bind(this),this._onKeyDown=uy.bind(this),this._onTouchStart=fy.bind(this),this._onTouchMove=dy.bind(this),this._onMouseDown=ly.bind(this),this._onMouseMove=cy.bind(this),this._interceptControlDown=my.bind(this),this._interceptControlUp=gy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(nd),this.update(),this.state=ke.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;un.copy(e).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),s<-Math.PI?s+=Ln:s>Math.PI&&(s-=Ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),e.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=un.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new H(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new H(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):($l.origin.copy(this.object.position),$l.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($l.direction))<sy?this.object.lookAt(this.target):(id.setFromNormalAndCoplanarPoint(this.object.up,this.target),$l.intersectPlane(id,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rh||this._lastTargetPosition.distanceToSquared(this.target)>Rh?(this.dispatchEvent(nd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ln/60*this.autoRotateSpeed*t:Ln/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){un.setFromMatrixColumn(e,0),un.multiplyScalar(-t),this._panOffset.add(un)}_panUp(t,e){this.screenSpacePanning===!0?un.setFromMatrixColumn(e,1):(un.setFromMatrixColumn(e,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(t),this._panOffset.add(un)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;un.copy(s).sub(this.target);let r=un.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ry(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ay(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function oy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sd),this.state=ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ly(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ke.DOLLY;break;case us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}break;case us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Ch)}function cy(i){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function hy(i){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(i.preventDefault(),this.dispatchEvent(Ch),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(sd))}function uy(i){this.enabled!==!1&&this._handleKeyDown(i)}function fy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case fs.ROTATE:if(this.enableRotate===!1){this.state=ke.NONE;break}this._handleTouchStartRotate(i),this.state=ke.TOUCH_ROTATE;break;case fs.PAN:if(this.enablePan===!1){this.state=ke.NONE;break}this._handleTouchStartPan(i),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ke.TOUCH_DOLLY_PAN;break;case fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Ch)}function dy(i){switch(this._trackPointer(i),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ke.NONE}}function py(i){this.enabled!==!1&&i.preventDefault()}function my(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new $e;l.morphTargetsRelative=o;let h=0;for(let c=0;c<i.length;++c){let g=i[c],p=0,u=0;if(e!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in g.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(g.attributes[_]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in g.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(g.morphAttributes[_]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=g.index.count;else if(g.attributes.position!==void 0)_=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,_,c),h+=_}}if(e){let c=0,g=[];for(let p=0;p<i.length;++p){let u=i[p].index;for(let _=0;_<u.count;++_)g.push(u.getX(_)+c);c+=i[p].attributes.position.count}l.setIndex(g)}for(let c in r){let g=rd(r[c]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,g)}for(let c in a){let g=a[c][0].length;if(g!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let p=0;p<g;++p){let u=[];for(let b=0;b<a[c].length;++b)u.push(a[c][b][p]);let _=rd(u);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(_)}}}return l}function rd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let g=c.isInterleavedBufferAttribute?En:c.gpuType;if(s===-1&&(s=g),s!==g)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new Vn(a,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let g=l/e;for(let p=0,u=c.count;p<u;p++)for(let _=0;_<e;_++){let b=c.getComponent(p,_);o.setComponent(p+g,_,b)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}var _y=new Float64Array(1),k1=new Int32Array(_y.buffer);var Ih=performance.now(),od=-1e4,Jl=8,ad=0;addEventListener("scroll",()=>{od=performance.now()},{passive:!0,capture:!0});var ld=new MessageChannel,cd=[],Ph=i=>{cd.push(i),ld.port2.postMessage(0)};ld.port1.onmessage=()=>cd.shift()();var Lh=()=>performance.now()-od<250,Fe=()=>performance.now()-Ih>Jl,re=()=>new Promise(i=>{let t=()=>{Ih=performance.now(),i()};if(!Lh()||document.hidden){Jl=8,Ph(t);return}if(performance.now()-Ih<Jl/2){Ph(i);return}requestAnimationFrame(e=>{let n=e-ad;ad=e,Jl=n<250?Math.min(20,Math.max(8,n*.35)):8,Ph(t)})});var hi=i=>{let t=new fe(i);return[t.r,t.g,t.b]};async function hd(i,t,e,n,s){let r=new t,a=new t,o=[],l=[],h=s?10:18,c=Object.fromEntries(Object.entries({wood:"#b9793f",deck:"#d8b98c",white:"#ffffff",stone:"#e9dfcb",green:"#3f9a4e",blue:"#2f74c4",navy:"#1f5aa5",red:"#d2493a",org:"#f08a2c",yel:"#ffc930",pink:"#f58fae",grass:"#6cc04a",grass2:"#58ad3c",pur:"#8d6bd0",sky:"#4fc3ea",hedge:"#3d7a35",gold:"#d9a441",dark:"#5a4a3f",rub:"#f2b25a",mint:"#6fd0b4"}).map(([y,A])=>[y,hi(A)])),g=hi("#29c3e6"),p=hi("#8deaf2"),u=hi("#3fb8c4"),_=([y,A,w,d,v,U,C],k)=>{let W=U*Math.PI/180,N=Math.cos(W),G=Math.sin(W),X=(q,O)=>[A-e+q*N-O*G,w-n+q*G+O*N],B=(q,O,nt,yt)=>{let qt=O.reduce(($t,Qt)=>[$t[0]+Qt[0]/O.length,$t[1]+Qt[1]/O.length],[0,0]);O.forEach(($t,Qt)=>q.cap([qt,$t,O[(Qt+1)%O.length]],nt,yt))},Q=(q,O,nt,yt)=>[X(q-nt/2,O-yt/2),X(q+nt/2,O-yt/2),X(q+nt/2,O+yt/2),X(q-nt/2,O+yt/2)],st=(q,O,nt,yt,qt,$t,Qt,he)=>{let ve=Q(q,O,nt,yt);r.ring(ve,qt,$t,Qt),r.cap(ve,$t,he||Qt)},z=(q,O,nt,yt,qt,$t)=>r.cap(Q(q,O,nt,yt),qt,$t),j=(q,O,nt,yt=nt,qt=h)=>Array.from({length:qt},($t,Qt)=>X(q+Math.cos(Qt/qt*6.283)*nt,O+Math.sin(Qt/qt*6.283)*yt)),J=(q,O,nt,yt,qt,$t,Qt)=>r.cap(j(q,O,nt,$t,Qt),yt,qt),ht=(q,O,nt,yt,qt,$t,Qt,he=6)=>{let ve=j(q,O,nt,nt,he);r.ring(ve,yt,qt,$t),r.cap(ve,qt,Qt||$t)},Pt=(q,O,nt,yt,qt,$t,Qt=6)=>{let he=j(q,O,nt,nt,Qt),ve=X(q,O);he.forEach((Se,ye)=>{let bt=he[(ye+1)%Qt],Ut=r.p.length/3,L=(Se[0]+bt[0])/2-ve[0],Tt=(Se[1]+bt[1])/2-ve[1],Lt=Math.hypot(L,Tt),Xt=ye%2?1:.88;r.p.push(Se[0],yt,Se[1],bt[0],yt,bt[1],ve[0],qt,ve[1]);for(let xt=0;xt<3;xt++)r.n.push(L/Lt*.6,.8,Tt/Lt*.6),r.c.push(...$t.map(vt=>vt*Xt)),r.u.push(0,0);r.i.push(Ut,Ut+2,Ut+1)})},et=(q,O,nt)=>{Pt(q,O,1.05,1.5,2.2,nt,6),st(q,O,.14,.14,.3,1.6,c.white)},pt=(q,O)=>st(q,O,.6,1.5,.4,.75,c.white),ft=(q,O,nt,yt)=>st(q,O,.22,.22,0,nt,yt),It=(q,O,nt,yt,qt,$t,Qt=.24)=>{z(q,O-yt/2,nt,Qt,qt,$t),z(q,O+yt/2,nt,Qt,qt,$t),z(q-nt/2,O,Qt,yt,qt,$t),z(q+nt/2,O,Qt,yt,qt,$t)},Et=(q,O,nt)=>{for(let yt of[-1,1])st(0,yt*O/2,q,.12,.2,.95,nt),st(yt*q/2,0,.12,O,.2,.95,nt)},Bt=(q,O,nt)=>{let yt=s?16:28;return Array.from({length:yt},(qt,$t)=>{let Qt=$t/yt*6.283,he=1+.16*Math.sin(2*Qt+k)+.09*Math.sin(3*Qt+k*2);return X(Math.cos(Qt)*q/2*he*nt,Math.sin(Qt)*O/2*he*nt)})},ee=(q,O)=>{let nt=q?yt=>j(0,0,d/2*yt,v/2*yt,s?16:28):yt=>Bt(d,v,yt);r.ring(nt(1.12),0,.42,O),B(r,nt(1.12),.42,O),B(a,nt(.94),.5,g),B(a,nt(.98),.46,p)};if(y==="pool"||y==="poolr"){ee(y==="poolr",y==="poolr"?c.wood:c.deck);let q=Math.max(2,Math.min(s?4:7,Math.round((d+v)/5)));for(let O=0;O<q;O++){let nt=(O+.5)/q*6.283+k,yt=Math.cos(nt)*d*.58,qt=Math.sin(nt)*v*.58;et(yt,qt,O%2?c.white:c.org),d>5&&(pt(yt+.9,qt),o.push([...X(Math.cos(nt+.4)*(d*.58+2),Math.sin(nt+.4)*(v*.58+2)),.62]))}l.push([...X(0,0),1.5])}else if(y==="pond"){ee(0,c.stone),[[.15,.1],[-.2,-.15]].forEach(([q,O],nt)=>nt||d>5?ht(q*d,O*v,.5,.5,.9,c.stone):Pt(q*d,O*v,.5,.5,2.4,c.white,5));for(let q=0;q<3;q++)o.push([...X(Math.cos(q*2.1+k)*(d/2+1.6),Math.sin(q*2.1+k)*(v/2+1.6)),.55])}else if(y==="ten"||y==="bad"){let q=d<v,O=Math.max(d,v),nt=Math.min(d,v),yt=(ye,bt,Ut,L,Tt,Lt)=>q?z(bt,ye,L,Ut,Tt,Lt):z(ye,bt,Ut,L,Tt,Lt),qt=y==="ten"?c.green:k%3?c.mint:c.rub,$t=y==="ten"?c.blue:k%3?c.navy:c.red;st(0,0,d,v,0,.3,qt);let Qt=O*.72,he=nt*.66;yt(0,0,Qt,he,.36,$t);let ve=(ye,bt,Ut,L)=>yt(ye,bt,Ut,L,.42,c.white),Se=Math.min(.26,nt*.06);ve(0,he/2,Qt,Se),ve(0,-he/2,Qt,Se),ve(Qt/2,0,Se,he),ve(-Qt/2,0,Se,he),nt>3&&(ve(0,he*.37,Qt,Se*.8),ve(0,-he*.37,Qt,Se*.8),ve(Qt*.26,0,Se*.8,he*.74),ve(-Qt*.26,0,Se*.8,he*.74),ve(0,0,Qt*.52,Se*.8)),q?st(0,0,he*1.08,.12,.3,1.05,c.white):st(0,0,.12,he*1.08,.3,1.05,c.white),y==="ten"&&!s&&Et(d,v,c.hedge)}else if(y==="bas"){let q=d<v,O=Math.max(d,v),nt=Math.min(d,v),yt=($t,Qt)=>q?[Qt,$t]:[$t,Qt],qt=($t,Qt)=>q?[Qt,$t]:[$t,Qt];st(0,0,d,v,0,.3,c.mint),z(0,0,...qt(O*.9,nt*.86),.35,c.org),It(0,0,...qt(O*.86,nt*.8),.42,c.white),z(0,0,...qt(.22,nt*.8),.42,c.white),J(0,0,nt*.17,.42,c.white,nt*.17,12),J(0,0,nt*.13,.46,c.red,nt*.13,12);for(let $t of[-1,1])z(...yt($t*O*.35,0),...qt(O*.16,nt*.32),.4,c.red),st(...yt($t*O*.44,0),.2,.2,.3,2.3,c.white),st(...yt($t*O*.42,0),...qt(.15,1.3),2,2.9,c.white)}else if(y==="foot"){st(0,0,d,v,0,.3,c.grass2);let q=d<v,O=Math.max(d,v),nt=Math.min(d,v);for(let yt=0;yt<6;yt+=2){let qt=-O/2+(yt+.5)*O/6;q?z(0,qt,d,O/6,.34,c.grass):z(qt,0,O/6,v,.34,c.grass)}It(0,0,d*.92,v*.9,.4,c.white,.28),q?z(0,0,d*.92,.28,.4,c.white):z(0,0,.28,v*.9,.4,c.white),J(0,0,nt*.17,.4,c.white,nt*.17,14),J(0,0,nt*.13,.44,c.grass2,nt*.13,14);for(let yt of[-1,1])q?st(0,yt*O*.46,nt*.3,.3,.3,1.5,c.white):st(yt*O*.46,0,.3,nt*.3,.3,1.5,c.white);s||Et(d,v,c.hedge)}else if(y==="play"){let q=Math.min(d,v);B(r,Bt(d,v,1),.3,c.rub),B(r,Bt(d,v,.66),.36,c.sky),J(-d*.24,v*.2,q*.16,.42,c.pink,q*.16,8),J(d*.25,-v*.2,q*.14,.42,c.yel,q*.14,8);let O=Math.min(1.25,Math.max(.7,q/7));for(let yt of[-1,1])ht(yt*1.3*O,0,.75*O,.3,2.4*O,yt<0?c.red:c.yel),Pt(yt*1.3*O,0,1.05*O,2.4*O,3.7*O,yt<0?c.blue:c.red);st(0,0,2.2*O,.5*O,1.5*O,1.9*O,c.wood);let nt=[X(1.6*O,.6*O),X(1*O,.6*O),X(1*O,3*O),X(1.6*O,3*O)];r.quad([nt[0][0],1.9*O,nt[0][1]],[nt[1][0],1.9*O,nt[1][1]],[nt[2][0],.4,nt[2][1]],[nt[3][0],.4,nt[3][1]],[0,1,0],[0,0,0,0,0,0,0,0],c.sky),q>5&&(ht(-d*.28,-v*.18,.9,.3,.8,c.pur,c.pink),Pt(d*.28,v*.2,.9,.3,1.7,c.mint,6))}else if(y==="splash")B(r,Bt(d,v,1),.3,c.rub),B(a,Bt(d,v,.8),.42,p),J(d*.15,0,Math.min(d,v)*.2,.5,c.sky,Math.min(d,v)*.2,8),[c.red,c.yel,c.pur].forEach((q,O)=>{let nt=(O-1)*d*.24,yt=(O%2-.5)*v*.3;ft(nt,yt,2,c.white),Pt(nt,yt,1,1.9,2.7,q,6)});else if(y==="lawn"||y==="gard"){if(B(r,Bt(d,v,1),.24,c.stone),B(r,Bt(d,v,.88),.3,c.grass),y==="gard")z(0,0,d*.8,.8,.36,c.stone),z(0,0,.8,v*.8,.36,c.stone),J(0,0,Math.min(d,v)*.2,.4,c.stone,void 0,10),[c.pink,c.yel,c.pur,c.red].forEach((q,O)=>J((O%2?.22:-.22)*d,(O>1?.22:-.22)*v,Math.min(d,v)*.1,.42,q,void 0,7));else if([c.pink,c.yel].forEach((q,O)=>J((O?.24:-.24)*d,(O?-.2:.2)*v,Math.min(d,v)*.13,.4,q,void 0,7)),C.includes("BBQ"))for(let q=0;q<6;q++){let O=(q%3-1)*d*.24,nt=(q>2?.2:-.2)*v;st(O,nt,1.5,.8,.3,1,c.wood),q%2&&et(O,nt,c.white)}}else if(y==="plaza"||y==="clock"||y==="bloom"||y==="gazebo"||y==="light"){let q=Math.min(d,v)/2;if(J(0,0,q,.26,c.stone),J(0,0,q*.8,.32,y==="bloom"?c.pink:y==="clock"?c.sky:c.rub),J(0,0,q*.62,.38,c.stone),J(0,0,q*.36,.44,y==="plaza"?p:c.grass),y==="plaza"&&q>2.4){a.cap(j(0,0,q*.33,q*.33,10),.56,g),Pt(0,0,.45,.5,2.6,c.white,5);for(let O=0;O<6;O++)st(Math.cos(O*1.047)*q*.72,Math.sin(O*1.047)*q*.72,.9,.4,.3,.75,c.wood)}if(y==="gazebo"){for(let O=0;O<4;O++)ft((O%2-.5)*2,((O>>1)-.5)*2,2.2,c.wood);Pt(0,0,2.1,2.1,3.7,c.red,6)}if(y==="clock"){st(0,0,2.2,2.2,.4,9,hi("#f3e6cf")),st(0,0,2.7,2.7,9,11.6,hi("#e8d3ae"));for(let O of[-1,1])st(O*1.4,0,.1,1.7,9.5,11.2,c.white),st(0,O*1.4,1.7,.1,9.5,11.2,c.white);Pt(0,0,2.2,11.6,15.6,hi("#a5523c"),4),l.push([...X(0,0),11])}if(y==="light"){for(let O=0;O<5;O++)ht(0,0,1.7-O*.16,.4+O*2,2.4+O*2,O%2?c.white:c.red,c.white,10);ht(0,0,1.5,10.4,10.8,c.white,c.white,10),ht(0,0,.8,10.8,12.2,c.yel,c.yel,8),Pt(0,0,1.25,12.2,13.7,c.red,8),l.push([...X(0,0),11.6])}if(y==="bloom")for(let O=0;O<5;O++){let nt=O*1.257,yt=Math.cos(nt)*q*.5,qt=Math.sin(nt)*q*.5;ft(yt,qt,2.6,c.white),Pt(yt,qt,1.2,3.3,2.4,c.pink,7)}}else if(y==="yoga"){ee(1,c.deck),st(0,0,d*.4,v*.36,.5,.8,c.wood);for(let q=0;q<6;q++){let O=q*1.047;ft(Math.cos(O)*d*.15,Math.sin(O)*d*.15,2.7,c.white)}Pt(0,0,d*.23,2.6,4.6,hi("#f2d9a8"),s?8:12),st(d*.34,0,d*.34,.9,.5,.75,c.wood);for(let q=0;q<5;q++)et(Math.cos(q*1.26+.6)*d*.58,Math.sin(q*1.26+.6)*v*.58,q%2?c.gold:c.white),o.push([...X(Math.cos(q*1.26)*d*.72,Math.sin(q*1.26)*v*.72),.62]);l.push([...X(0,0),3])}else if(y==="jap"){ee(0,hi("#a9b59a"));for(let q=0;q<6;q++){let O=(q-2.5)*d*.19,nt=.7+1.7*Math.sin((q+.5)/6*3.14);st(O,0,d*.2,1.5,nt-.35,nt,c.red);for(let yt of[-1,1])st(O,yt*.75,d*.2,.16,nt,nt+.55,c.red)}st(-d*.1,v*.3,1.9,1.9,.5,1.9,hi("#f5e9d6")),Pt(-d*.1,v*.3,2,1.9,3.1,c.dark,4);for(let q=0;q<7;q++){let O=q*.9,nt=Math.cos(O)*d*.66,yt=Math.sin(O)*v*.62;ft(nt,yt,1.5,c.dark),Pt(nt,yt,1.35,1.2,2.9,c.pink,7),Pt(nt,yt,1,2.1,3.5,hi("#ffb3c8"),7)}l.push([...X(0,0),2])}else if(y==="eiffel"){st(0,0,d,v,0,.3,c.stone),It(0,0,d*.86,v*.8,.36,c.gold,.35),z(0,0,d*.4,v*.5,.36,c.rub);let q=c.dark,O=v*.3;for(let nt of[-1,1])for(let yt of[-1,1])for(let qt=0;qt<4;qt++)st(nt*O*(.5-qt*.1),yt*O*(.5-qt*.1),.55,.55,.3+qt*1.5,1.9+qt*1.5,q);st(0,0,O,O,3,3.4,q),st(0,0,O*.6,O*.6,6.1,6.5,q),Pt(0,0,O*.32,6.5,13.5,q,4);for(let nt of[-1,1])for(let yt=0;yt<4;yt++)st((yt-1.5)*d*.24,nt*v*.46,d*.16,.7,.3,1.1,c.hedge);l.push([...X(0,0),7])}else if(y==="gym"){st(0,0,d,v,0,.28,c.stone),z(0,0,d*.92,v*.82,.33,c.org);let q=d<v,O=Math.max(d,v),nt=Math.max(2,Math.round(O/3));for(let yt=0;yt<nt;yt++){let qt=((yt+.5)/nt-.5)*O*.9,$t=q?[0,qt]:[qt,0],Qt=$t[0],he=$t[1];ft(Qt-.6,he,1.9,c.yel),ft(Qt+.6,he,1.9,c.yel),st(Qt,he,1.4,.2,1.8,2,c.red)}}else if(y==="bbq"){B(r,Bt(d,v,1),.26,c.stone);for(let q=0;q<4;q++){let O=(q%2-.5)*d*.5,nt=((q>>1)-.5)*v*.5;st(O,nt,1.5,.9,.3,1,c.wood),et(O,nt,q%2?c.white:c.org)}}else if(y==="petal"){B(r,Bt(d,v,1.05),.24,c.stone),B(r,Bt(d,v,.92),.3,c.grass);for(let q=0;q<6;q++){let O=q*1.047,nt=Math.cos(O)*d*.24,yt=Math.sin(O)*v*.24;ft(nt,yt,3.2,c.white),Pt(nt,yt,2.1,4.2,3,c.white,9)}J(0,0,2.4,.4,c.rub)}};for(let y=0;y<i.length;y++)_(i[y],y),Fe()&&await re();let b=(y,A)=>{let w=new Ne(y.build(),A);return w.receiveShadow=!s,w},m=new pn({vertexColors:!0,side:je,emissive:16767392,emissiveIntensity:0}),f=new pn({vertexColors:!0,side:je,emissive:1620188,emissiveIntensity:.12}),x=b(r,m),M=b(a,f);return x.castShadow=!0,{meshes:[x,M],palms:o,lamps:l,night:[[f,"emissiveIntensity",.12,1],[m,"emissiveIntensity",0,.16]]}}var ud=19,tn=()=>(ud=ud*16807%2147483647)/2147483647,fd=i=>{let t=new fe(i);return[t.r,t.g,t.b]},Us=1024,Pr=1696,Ri={A:[0,320],M:[320,80],N:[400,80],S:[480,352],X:[832,352],V:[1184,208],E:[1392,144],R:[1536,160]},Kl=(i,t)=>1-(Ri[i][0]+Ri[i][1]*(1-t))/Pr,Dh=null;function dd(i){if(Dh)return Dh;let t=i?.5:1,e=m=>{let f=document.createElement("canvas");f.width=Us*m,f.height=Pr*m;let x=f.getContext("2d");return x.scale(m,m),[f,x]},[n,s]=e(t),[r,a]=e(t),[o,l]=e(t*.5),[h,c]=e(i?1/Us:.5);s.fillStyle="#fff",s.fillRect(0,0,Us,Pr),c.fillStyle="#00e600",c.fillRect(0,0,Us,Pr),l.fillStyle="#05070c",l.fillRect(0,0,Us,Pr),a.fillStyle="#05070c",a.fillRect(0,0,Us,Pr);for(let m of["A","S","X","V","E"]){let[f,x]=Ri[m],M=a.createLinearGradient(0,f+x,0,f);M.addColorStop(0,"#5c3c16"),M.addColorStop(.35,"#2c1d0c"),M.addColorStop(1,"#0c0a0c"),a.fillStyle=M,a.fillRect(0,f,Us,x)}let g=["#ffd98c","#ffc769","#ffe9bd","#ffbf5c","#f6d9a4"],p=(m,f,x,M,y=.42,A)=>{s.save(),s.beginPath(),A?(s.moveTo(m,f+M),s.lineTo(m,f+x/2),s.arc(m+x/2,f+x/2,x/2,Math.PI,0),s.lineTo(m+x,f+M),s.closePath()):s.rect(m,f,x,M),s.lineWidth=4,s.strokeStyle="#fdfbf6",s.stroke();let w=s.createLinearGradient(m,f,m+x,f+M);if(w.addColorStop(0,"#4a5f6e"),w.addColorStop(.5,"#8fa9b8"),w.addColorStop(.56,"#50677a"),w.addColorStop(1,"#2c3a46"),s.fillStyle=w,s.fill(),s.clip(),s.fillStyle="rgba(255,255,255,.75)",s.fillRect(m+x/2-.8,f,1.6,M),s.fillRect(m,f+M*.34,x,1.4),s.restore(),c.fillStyle="#003000",c.fillRect(m,f,x,M),tn()<y){let d=g[tn()*5|0];a.fillStyle=d,a.fillRect(m,f,x,M),a.fillStyle="rgba(40,24,6,.55)",a.fillRect(m+x/2-1,f,2,M),tn()<.35&&(l.fillStyle="#8c6c3e",l.fillRect(m,f,x,M))}else a.fillStyle="#141a26",a.fillRect(m,f,x,M)},u=(m,f,x,M=5,y=.2)=>{s.fillStyle="#fffdf8",s.fillRect(m,f,x,M),s.fillStyle=`rgba(40,34,26,${y})`,s.fillRect(m,f+M,x,3.5)},_=(m,f,x,M)=>{s.fillStyle="rgba(70,64,56,.28)",s.fillRect(m,f,x,M),s.fillStyle="#fffdf7",s.fillRect(m,f,x,2.5),s.fillRect(m,f+M-2.5,x,2.5);for(let y=2;y<x;y+=6)s.fillRect(m+y,f,2.2,M)};for(let m=0;m<8;m++){let f=m*128,x=m%4;{let M=Ri.A[0];s.fillStyle=["#ffffff","#f7f2e9","#fbf8f2","#f2ede4"][x],s.fillRect(f,M,128,320),s.fillStyle="rgba(70,60,48,.3)",s.fillRect(f,M,2,320),s.fillStyle="rgba(255,255,255,.9)",s.fillRect(f+3,M,7,320),s.fillRect(f+118,M,7,320),u(f,M,128,8,.3);for(let y of[86,168,246])u(f,M+y,128,5);x===1?(p(f+22,M+24,84,54,.5),p(f+22,M+104,84,56,.5),_(f+16,M+150,96,17)):x===3?(p(f+40,M+22,48,58,.5,1),p(f+40,M+102,48,60,.5,1),_(f+30,M+150,68,17)):(p(f+20,M+24,34,54),p(f+74,M+24,34,54),p(f+20,M+104,34,56),p(f+74,M+104,34,56),_(f+14,M+150,46,17),_(f+68,M+150,46,17)),p(f+20,M+184,34,54),p(f+74,M+184,34,54),s.fillStyle="#d9d0c0",s.fillRect(f+2,M+251,124,69),p(f+14,M+262,52,56,.6),s.fillStyle=x%2?"#5a4030":"#3f474d",s.fillRect(f+78,M+264,32,56),a.fillStyle="#ffdf9a",a.fillRect(f+70,M+262,5,9),a.fillRect(f+113,M+262,5,9)}for(let[M,y,A]of[["M","#566069","#434c54"],["N","#8f5f4b","#774c3b"]]){let w=Ri[M][0],d=s.createLinearGradient(0,w,0,w+80);d.addColorStop(0,A),d.addColorStop(1,y),s.fillStyle=d,s.fillRect(f,w,128,80),s.fillStyle="rgba(0,0,0,.14)";for(let v=8;v<80;v+=9)s.fillRect(f,w+v,128,1.6);s.fillStyle="#e9e5dc",s.fillRect(f,w,128,4),s.fillStyle="rgba(20,20,20,.35)",s.fillRect(f,w,2,80);for(let v of x===1?[64]:[37,91])s.fillStyle="#f6f3ec",s.fillRect(f+v-15,w+20,30,54),p(f+v-9,w+30,18,40,.35)}{let M=Ri.S[0],y=["#e9e3d8","#9c7360","#6f7276","#f4f1ea","#b08a72","#dcd6cb","#585c61","#c9a98c"][m];s.fillStyle=y,s.fillRect(f,M,128,352),s.fillStyle="rgba(0,0,0,.35)",s.fillRect(f,M,2,352);for(let w of[0,66,132,198,264])s.fillStyle="rgba(0,0,0,.28)",s.fillRect(f,M+w,128,4);for(let w of[14,80,146,212])if(p(f+14,M+w,x%2?100:60,46,.55),x%2===0){s.fillStyle="rgba(60,40,28,.55)";for(let d=0;d<6;d++)s.fillRect(f+84+d*6,M+w-4,3,54)}s.fillStyle="#2e3236",s.fillRect(f,M+268,128,84),p(f+8,M+296,112,54,.95);let A=["#c23b32","#e0a12c","#2f7d6b","#3b5f93","#b5482f","#7a4a8a","#d06a3a","#2f6f8f"][m];s.fillStyle=A,s.fillRect(f+10,M+276,108,15),a.fillStyle=A,a.fillRect(f+10,M+276,108,15),l.fillStyle=A,l.globalAlpha=.6,l.fillRect(f+10,M+276,108,15),l.globalAlpha=1}{let M=Ri.X[0];s.fillStyle="#ffffff",s.fillRect(f,M,128,352),s.fillStyle="rgba(70,50,30,.35)",s.fillRect(f,M,2,352),u(f,M,128,10,.3);for(let y of[76,146,214])u(f,M+y,128,5);for(let y of[20,88,156])for(let A of x===2?[20,52,84]:[24,74])p(f+A,M+y,x===2?24:30,50,.5,1);_(f+12,M+130,104,15),s.fillStyle="#efe6d6",s.fillRect(f,M+222,128,130);for(let y of[12,70])p(f+y,M+238,46,112,.95,1)}{let M=Ri.R[0];s.fillStyle=["#b9b5ab","#aaa79f","#c4bfb3","#b1aca2"][x],s.fillRect(f,M,128,160),s.strokeStyle="#ece8df",s.lineWidth=7,s.strokeRect(f+2,M+2,124,156),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(f+24,M+74,58,62),s.fillStyle="#e4dfd4",s.fillRect(f+18,M+66,56,60),m%3===0&&(s.fillStyle="#6f9a55",s.fillRect(f+84,M+14,32,50)),s.fillStyle="#d7dde0",s.beginPath(),s.arc(f+100,M+104,11,0,7),s.fill(),s.fillStyle="#8d9296",s.fillRect(f+90,M+132,20,12),s.fillRect(f+24,M+22,22,13)}}for(let m=0;m<4;m++){let f=m*256;{let x=Ri.V[0];s.fillStyle=["#ffffff","#faf6ee","#fdfbf6","#f5f0e6"][m],s.fillRect(f,x,256,208),u(f,x,256,7,.28),u(f,x+74,256),u(f,x+140,256);for(let M of[18,74,148,204])p(f+M,x+20,34,46),p(f+M,x+86,34,48);p(f+18,x+152,78,54,.6),p(f+160,x+152,78,54,.6),s.fillStyle="#4c3a2e",s.fillRect(f+112,x+150,32,58),s.fillStyle="#fff";for(let M of[104,146])s.fillRect(f+M,x+142,6,66);_(f+104,x+124,48,16),a.fillStyle="#ffdf9a",a.fillRect(f+98,x+156,5,9),a.fillRect(f+153,x+156,5,9)}{let x=Ri.E[0];s.fillStyle="#fbf8f1",s.fillRect(f,x,256,144),u(f,x,256,5,.2),u(f,x+50,256,4,.12),u(f,x+98,256,4,.12);for(let M of[40,116,192])for(let y of[14,62,108])tn()<.7&&p(f+M,x+y,24,30,.4)}}let b=(m,f)=>{let x=new Si(m);return x.wrapS=Oi,f&&(x.colorSpace=on),x.anisotropy=8,x};return Dh={map:b(n,1),rough:b(h),lit:b(r,1),dim:b(o,1)}}var xy={"san-ho":{w:["#ffffff","#f8f6f2","#f3f4f4"],m:"M",r:["#59646d","#4d5860"]},"ngoc-trai":{w:["#ffffff","#faf7f0"],m:"M",r:["#4b5660","#566069"]},"hai-au":{w:["#f6e3d2","#f3d8c4","#f8ebdd"],m:"N",r:["#8f5f4b","#7f5342"]},"dao-dua":{w:["#f2e2c8","#eed9b8","#f6ead6"],m:"N",r:["#96644c","#85573f"]},"co-xanh":{w:["#f9f2e2","#f4ead4","#fbf7ec"],m:"M",r:["#5d6870","#6b7478"]},"cha-la":{w:["#f7efe0","#fbf6ec","#f0e4cf"],m:"N",r:["#8c6450","#a07058"]},"sao-bien":{w:["#fbf6ea","#f3ecdc","#ffffff"],m:"M",r:["#55616b","#64707a"]},"kinh-do":{w:["#f5ecd8","#efe2c6","#faf4e6"],m:"M",r:["#4a545c","#566068"]},"pho-bien":{w:["#ffffff","#f6f1e6"],m:"M",r:["#59646d"]},kt:{w:["#f6e6d2","#ecd5ba","#fbf1e2","#e2c8aa"],s:"S",h:6.5},lhk:{w:["#fbf1dc","#f6e7ca","#fff8ea"],m:"M",r:["#4d565e","#5a646c"]},ven:{w:["#f3d27a","#e9a06c","#f4e7c8","#a9cfe0","#e7b9a4","#f0c987","#c9dcc4","#f6efe0","#d98f78","#9fc1d9"],s:"X",h:6.4},"vinh-xanh":{w:["#ffffff","#faf7f0","#f4f1ea"],m:"M",r:["#5a656e","#6a747c"]},"dao-ngoc":{lw:3.3,ld:4.6,w:["#fbf6ea","#ffffff","#f3ecdc"],m:"M",r:["#5b6a78","#6d7a86"]},"vinh-tay":{w:["#f5e3b8","#f0d8a4","#f8eccf"],m:"M",r:["#4f5a62"]},"thoi-dai":{w:["#f3dcae","#efe0c0","#f7ead0"],m:"N",r:["#85573f","#96644c"]},"anh-duong":{w:["#ffffff","#f2efe9","#e9e2d6","#dfe3e5"],m:"M",f:1,h:5.5,r:["#454f57","#525c64"]},"thien-duong":{w:["#ffffff","#efe9df","#e6ddcf","#f6f3ee"],m:"M",f:1,h:5.5,r:["#4b555d"]},bien:{w:["#ffffff","#eef1f2","#e4e0d8","#f4efe6"],m:"M",f:1,h:5.3,r:["#4b555d"]},"fullton-edition":{w:["#efe8dc","#e3d8c8","#f7f2ea"],m:"M",r:["#4a4f54","#5a5f64"]},"fullton-regal":{w:["#e9dfce","#f3ecdf","#dccfbb"],m:"M",r:["#4c443e","#5d544c"]}};async function pd(i,t,e,n){let s=new en,r=new en,a=xy[i],o=a.w.map(fd),l=(a.r||["#555"]).map(fd),h=e?3:1,c=(_,b,m,f,x,M,y,A,w,d,v,U)=>{if(s.quad(_,b,m,f,x,[y,Kl(M,w),A,Kl(M,w),A,Kl(M,d),y,Kl(M,d)],v),U){let C=s.c.length;for(let k=C-12;k<C-6;k++)s.c[k]*=U}},g=(_,b,m,f,x)=>{let M=r.p.length/3;for(let y of[_,b,m])r.p.push(...y),r.n.push(...f),r.c.push(...x),r.u.push(0,0);r.i.push(M,M+1,M+2)},p=([_,b,m,f,x,M,y])=>{let A=x*Math.PI/180,w=Math.cos(A),d=Math.sin(A),v=-d,U=w,C=_-rn,k=b-an,W=M&&y,N=(G,X,B)=>[C+w*G+v*X,B,k+d*G+U*X];[[M,1],[y,-1]].forEach(([G,X])=>{if(!G)return;let B=a.s?.55:.75,Q=X*(f/2-B),st=W?0:-X*(f/2-.5),z=[v*X,0,U*X],j=[-v*X,0,-U*X],J=G.reduce((pt,ft)=>pt+ft[1],0),ht=(pt,ft,It,Et,Bt,ee=It)=>X>0?[N(pt,It,Et),N(ft,It,Et),N(ft,ee,Bt),N(pt,ee,Bt)]:[N(ft,It,Et),N(pt,It,Et),N(pt,ee,Bt),N(ft,ee,Bt)],Pt=-m/2;G.forEach(([pt,ft])=>{let It=ft*m/J,Et=Pt;if(Pt+=It,pt===0||a.s){let Bt=a.s==="X"?2.5:a.s?2:i==="kinh-do"?2.3:2.03,ee=Math.max(1,Math.round(It/Bt)),q=It/ee,O=a.h||(i==="kinh-do"?5.3:4.9);for(let nt=0;nt<ee;nt+=h){let yt=Math.min(h,ee-nt),qt=Et+nt*q,$t=qt+yt*q,Qt=O+(a.s?(tn()*3|0)*.45-.4:(nt%7===3||nt===0||nt+yt>=ee?.32:0)+(tn()-.5)*.16),he=o[a.s==="X"?(nt/2|0)*7%o.length:tn()*o.length|0],ve=.93+tn()*.1,Se=he.map(Tt=>Math.min(1,Tt*ve)),ye=tn()*8|0,bt=a.s||"A";c(...ht(qt,$t,Q,.1,Qt),z,bt,ye/8,(ye+yt)/8,0,1,Se,.7),W||c(...ht($t,qt,st,.1,Qt),j,bt,ye/8,(ye+yt)/8,0,1,Se,.7);let Ut=Q,L=Qt;if(!a.s&&!a.f){Ut=Q-X*.62,L=Qt+1.2;let Tt=[v*X*.88,.47,U*X*.88];c(...ht(qt,$t,Q,Qt,L,Ut),Tt,a.m,ye/8,(ye+yt)/8,0,1,[1,1,1])}if(c(...ht(qt,$t,Ut,L,L,st),[0,1,0],"R",ye/8,(ye+yt)/8,0,1,[1,1,1]),!e&&!a.s&&tn()<.3){let Tt=(qt+$t)/2,Lt=st+(Ut-st)*.35,Xt=L+.75,xt=.42,vt=[[Tt-xt,Lt-xt],[Tt+xt,Lt-xt],[Tt+xt,Lt+xt],[Tt-xt,Lt+xt]].map(Nt=>{let Kt=N(Nt[0],Nt[1],0);return[Kt[0],Kt[2]]});r.ring(vt,L,Xt,[.86,.84,.8]),r.cap(vt,Xt,[.62,.6,.57])}for(let[Tt,Lt]of[[qt,-1],[$t,1]]){if(!(Lt<0&&nt===0)&&!(Lt>0&&nt+yt>=ee))continue;let Xt=[w*Lt,0,d*Lt],xt=N(Tt,Q,.1),vt=N(Tt,st,.1),Nt=N(Tt,Q,Qt),Kt=N(Tt,st,Qt),R=N(Tt,Ut,L),E=N(Tt,st,L),V=X*Lt>0;c(...V?[xt,vt,Kt,Nt]:[vt,xt,Nt,Kt],Xt,"E",0,.5,0,1,Se,.72),L>Qt&&c(...V?[Nt,Kt,E,R]:[Kt,Nt,R,E],Xt,"E",0,.1,.9,1,[.5,.5,.52].map((wt,ut)=>a.m==="N"?[.56,.4,.33][ut]:wt))}}}else{let Bt=pt===2,ee=Math.max(1,Math.round(It/(Bt?4.9:6.2))),q=It/ee,O=Math.min(Bt?3.9:5.3,q-.75),nt=Math.min(Bt?3.6:3.3,Math.abs(Q-st)-.6);for(let yt=0;yt<ee;yt++){let qt=Et+(yt+.5)*q,$t=Q-X*.25,Qt=$t-X*nt,he=(Bt?4.3:4.15)+tn()*.25;et(qt,$t,Qt,O,he,X,Bt)}}});function et(pt,ft,It,Et,Bt,ee,q){let O=o[tn()*o.length|0].map(V=>V*(.95+tn()*.05)),nt=l[tn()*l.length|0].map(V=>V*(.9+tn()*.2)),yt=pt-Et/2,qt=pt+Et/2,$t=(tn()*4|0)/4,Qt=[w,0,d],he=[-w,0,-d];c(...ht(yt,qt,ft,.1,Bt),z,"V",$t,$t+.25,0,1,O,.74),c(...ht(qt,yt,It,.1,Bt),j,"E",$t,$t+.25,0,1,O,.7);for(let[V,wt,ut]of[[yt,-1,he],[qt,1,Qt]])c(...ee*wt>0?[N(V,ft,.1),N(V,It,.1),N(V,It,Bt),N(V,ft,Bt)]:[N(V,It,.1),N(V,ft,.1),N(V,ft,Bt),N(V,It,Bt)],ut,"E",.3,.5,0,1,O,.7);let ve=.22,Se=Bt+(q?1.7:1.55),ye=Math.abs(ft-It)/2,bt=(ft+It)/2,Ut=Math.max(.25,Et/2-ye*.8),L=N(yt-ve,ft+ee*ve,Bt),Tt=N(qt+ve,ft+ee*ve,Bt),Lt=N(qt+ve,It-ee*ve,Bt),Xt=N(yt-ve,It-ee*ve,Bt),xt=N(pt-Ut,bt,Se),vt=N(pt+Ut,bt,Se),Nt=ye/Math.hypot(ye,Se-Bt),Kt=[v*ee*.75,.66,U*ee*.75],R=[-v*ee*.75,.66,-U*ee*.75],E=(V,wt,ut,Mt,At)=>r.quad(...ee>0?[V,wt,ut,Mt]:[wt,V,Mt,ut],At,[0,0,0,0,0,0,0,0],nt);if(E(L,Tt,vt,xt,Kt),E(Lt,Xt,xt,vt,R),ee>0?(g(Tt,Lt,vt,[w*.75,.66,d*.75],nt),g(Xt,L,xt,[-w*.75,.66,-d*.75],nt)):(g(Lt,Tt,vt,[w*.75,.66,d*.75],nt),g(L,Xt,xt,[-w*.75,.66,-d*.75],nt)),!e){let wt=ft+ee*.32,ut=Bt+.25,Mt=O.map(_t=>Math.min(1,_t*1.03));c(...ht(pt-.75,pt+.75,wt,.1,ut),z,"V",$t+.0977,$t+.1523,0,1,Mt,.8);for(let _t of[-1,1]){let Ct=pt+_t*.75;c(...ee*_t>0?[N(Ct,wt,.1),N(Ct,ft,.1),N(Ct,ft,ut),N(Ct,wt,ut)]:[N(Ct,ft,.1),N(Ct,wt,.1),N(Ct,wt,ut),N(Ct,ft,ut)],_t>0?Qt:he,"E",.02,.08,.5,.8,Mt)}let At=N(pt-.75-.1,wt,ut),at=N(pt+.75+.1,wt,ut),gt=N(pt,wt,ut+.75),kt=N(pt,bt,ut+.75),Gt=N(pt-.75-.1,ft-ee*.5,ut),D=N(pt+.75+.1,ft-ee*.5,ut);ee>0?g(At,at,gt,z,Mt):g(at,At,gt,z,Mt),E(at,D,kt,gt,[w*.6,.8,d*.6]),E(Gt,At,gt,kt,[-w*.6,.8,-d*.6])}}})};for(let _ of t)p(_),Fe()&&await re();let u=([_,b,m,f,x])=>{let M=m*Math.PI/180,y=Math.cos(M),A=Math.sin(M),w=-A,d=y,v=_-rn,U=b-an,C=f||a.lw||4.3,k=x||a.ld||3.7,W=4.2+tn()*.3,N=o[tn()*o.length|0],G=l[tn()*l.length|0].map(ft=>ft*(.9+tn()*.2)),X=(ft,It,Et)=>[v+y*ft+w*It,Et,U+A*ft+d*It],B=(tn()*4|0)/4,Q=[[-C/2,k/2],[C/2,k/2],[C/2,-k/2],[-C/2,-k/2]],st=[[w,0,d],[y,0,A],[-w,0,-d],[-y,0,-A]];for(let ft=0;ft<4;ft++){let It=Q[ft],Et=Q[(ft+1)%4];c(X(...It,.1),X(...Et,.1),X(...Et,W),X(...It,W),st[ft],ft%2?"E":"V",B,B+.25,0,1,N,.74)}let z=.25,j=W+1.8,J=f?Math.max(.3,(C-k)/2):.5,ht=Q.map(([ft,It])=>X(ft+Math.sign(ft)*z,It+Math.sign(It)*z,W)),Pt=X(-J,0,j),et=X(J,0,j),pt=[0,0,0,0,0,0,0,0];if(r.quad(ht[0],ht[1],et,Pt,[w*.7,.7,d*.7],pt,G),r.quad(ht[2],ht[3],Pt,et,[-w*.7,.7,-d*.7],pt,G),g(ht[1],ht[2],et,[y*.7,.7,A*.7],G),g(ht[3],ht[0],Pt,[-y*.7,.7,-A*.7],G),!e&&!a.lw&&!f){let ft=(Et,Bt,ee,q)=>[[Et,q],[Bt,q],[Bt,ee],[Et,ee]].map(O=>{let nt=X(O[0],O[1],0);return[nt[0],nt[2]]}),It=ft(C/2,C/2+1.1,-k/2+.3,k/2-.6);r.ring(It,.1,1.9,N),r.cap(It,1.9,[.8,.78,.73])}};for(let _ of n||[])u(_),Fe()&&await re();return[s.build(),r.build()]}function md(i){let t=i.map(r=>[r[0]-rn,r[1]-an]),e=new en,n=new en,s=t.reduce((r,a,o)=>{let l=t[(o+1)%t.length];return r+a[0]*l[1]-l[0]*a[1]},0);e.ring(t,0,5);{let r=e.p.length/3;t.forEach(a=>{e.p.push(a[0],5,a[1]),e.n.push(0,1,0),e.c.push(1,1,1),e.u.push(0,0)}),ns.triangulateShape(t.map(a=>new jt(...a)),[]).forEach(a=>{let[o,l,h]=a.map(g=>t[g]),c=(l[1]-o[1])*(h[0]-o[0])-(l[0]-o[0])*(h[1]-o[1])>0;e.i.push(...(c?a:[a[0],a[2],a[1]]).map(g=>r+g))})}return t.forEach((r,a)=>{let o=t[(a+1)%t.length],l=o[0]-r[0],h=o[1]-r[1],c=Math.hypot(l,h),g=-h/c,p=l/c,u=s>0?1.5:-1.5;n.quad([r[0],.55,r[1]],[o[0],.55,o[1]],[o[0]+g*u,.55,o[1]+p*u],[r[0]+g*u,.55,r[1]+p*u],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1]),n.quad([r[0],.1,r[1]],[o[0],.1,o[1]],[o[0],2.2,o[1]],[r[0],2.2,r[1]],[g,0,p],[0,0,0,0,0,0,0,0],[1,1,1])}),[e.build(),n.build()]}var Ir=Math.PI/180,[gd,_d]=[650,610],yy=[354,1843],Me={O:[gd,_d],R:[80,190,1130,890],eco:yy,STYLE:{sap1:["#f0e7da","#8f7a6b","#3d4a52","#fbf7ef","#a8988a"],sap2:["#ece3d6","#7f6d62","#3b4850","#f7f3ec","#8f8075"],zen:["#f4f2ee","#3f454d","#3f4e59","#ffffff","#e8862a"],pav:["#f0e2c4","#4a4d54","#465660","#fbf2dc","#c99a4e"],zur:["#f7f2e9","#c3a27c","#4a5b67","#ffffff","#b08a58"],bev:["#e3e6e9","#5f6e80","#40525f","#f6f8fa","#7c8da0"],lon:["#ecdcc8","#8d5a46","#46545c","#f6ecdf","#74503f"],par:["#f3e9d6","#85796a","#475660","#fdf8ec","#56626e"],mwf:["#c2b9b0","#4b4644","#3a4853","#ded7cf","#7d5a42"],sen:["#dccab6","#6b4433","#3f4e58","#efe4d6","#6f4c39"],lop:["#edf0f1","#343d46","#4f93bd","#ffffff","#343d46"],lak:["#cbc2b8","#514b48","#3d4b55","#e2dbd3","#7f604b"],"ngoc-trai":["","","","#fff","#2f6f9f"],"san-ho":["","","","#fff","#3f8f9b"],"hai-au":["","","","#fff","#7c6bb0"],"sao-bien":["","","","#fff","#d98a4a"]},FIN:{zen:1,sen:1,mwf:2,lak:2,lop:1,pav:1},SITE:[[100,545],[108,502],[165,482],[285,432],[380,356],[525,284],[655,208],[692,262],[1e3,510],[1195,658],[1186,848],[1e3,868],[862,922],[760,985],[620,1030],[545,1058],[518,1055],[417,940],[157,636],[96,570]],cl:[["S1.05","S1.06","S1.07"],["S1.08","S1.09"],["S1.01","S1.02","S1.03"],["S1.10","S1.11","S1.12"],["S2.02","S2.03","S2.05"],["S2.06","S2.07","S2.08","S2.09"],["S2.10","S2.11","S2.12"],["S2.15","S2.16","S2.17"],["S2.18","S2.19"],["R1.01","R1.02","R1.03","R1.05"],["P1","P2","P3","P4"],["ZR1","ZR2","ZR3"],["BE1","BE2","BE4"],["LD1","LD2","LD3"],["PR1","PR2","PR5","PR6"],["M1","M2","M3"],["H1","H2","H3"],["L1","L2","L3"],["LOP1","LOP2"],["LOP3","LOP4"],["SE1","SE2","SEP"]],thuyen:[[700,640],[742,612],[812,690],[832,640],[770,735],[690,700],[800,600],[845,700],[640,690],[940,640],[965,660]],nen({g:i,k:t,path:e,fill:n,spline:s,rect:r,E:a}){Object.values(a.ranh).forEach(h=>{n(h,"#a9ab98"),e(i,h,1),i.strokeStyle="#d3ccbc",i.lineWidth=2*t,i.stroke()});let o=Object.values(a.kn).flat(),l=Object.values(a.nt).flat();o.forEach(h=>n(r(h[0],h[1],h[4]*Ir,h[2]+2.6,h[3]+2.4),"#cdc7b9")),l.forEach(h=>n(r(h[0],h[1],h[2]*Ir,h[3]+2.6,h[4]+3.4),"#cdc7b9")),o.forEach(h=>n(r(h[0],h[1],h[4]*Ir,h[2]+.8,h[3]+.6),"#86a065")),l.forEach(h=>n(r(h[0],h[1],h[2]*Ir,h[3]+1.3,h[4]+2),"#7f9d5d")),n(a.uni,"#738b52"),e(i,a.uni,1),i.strokeStyle="#d6cfbf",i.lineWidth=2.6*t,i.stroke(),i.strokeStyle="#d9d0bd",i.lineWidth=2*t,[[[540,742],[600,800],[690,840]],[[470,880],[545,820],[600,800]],[[600,800],[585,880],[540,915]],[[600,800],[660,790]]].forEach(h=>{e(i,s(h,!1)),i.stroke()})},nen2({g:i,k:t,X:e,Y:n}){{let[s,r,a]=[598,760,.55];i.save(),i.translate(e(s),n(r)),i.rotate(a);let o=(l,h,c)=>{i.beginPath(),i.roundRect(-l/2*t,-h/2*t,l*t,h*t,h/2*t),i.fillStyle=c,i.fill()};o(46,25,"#d9d2c3"),o(43,22,"#a9583f"),i.strokeStyle="rgba(255,255,255,.75)",i.lineWidth=.3*t;for(let l of[1.6,3.2])i.beginPath(),i.roundRect((-21.5+l)*t,(-11+l)*t,(43-2*l)*t,(22-2*l)*t,9*t),i.stroke();o(33,12,"#5f8f47"),i.restore()}},chiem({op:i,o:t,rect:e,E:n}){i(e(598,760,.55,48,27),1),t.fill();for(let s of Object.values(n.kn).flat())i(e(s[0],s[1],s[4]*Ir,s[2]+1.6,s[3]+1.6),1),t.fill();for(let s of Object.values(n.nt).flat())i(e(s[0],s[1],s[2]*Ir,s[3]+1.4,s[4]+1.4),1),t.fill()},cay({add:i,scat:t,inP:e,rnd:n,low:s,E:r}){Object.values(r.ranh).forEach(o=>t(o,.02));let a=[[330,470],[400,395],[505,330],[560,420],[545,520],[480,570],[400,560]];for(let o=0;o<(s?110:260);o++){let l=110+n()*1080,h=220+n()*830;if(!e(a,l,h))for(let c=0;c<12;c++)i(l+(n()-.5)*34,h+(n()-.5)*24,.8+n()*.8)}t(a,.006)},rieng({S:i,water:t,mat:e,low:n,night:s}){{let r=t.find(l=>l[0]==="sanho")[1],a=r.reduce((l,h)=>h[0]<l[0]?h:l),o=e(n,{color:13837855,roughness:.5,emissive:10097680,emissiveIntensity:0});s.push([o,"emissiveIntensity",0,1]);for(let l=0;l<6;l++){let h=new Ne(new wn(.5,.9,9+l*7%5,7),o);h.position.set(a[0]-5+Math.cos(l)*1.6-gd,5,a[1]-3+Math.sin(l)*1.6-_d),h.rotation.set(Math.sin(l*2)*.18,0,Math.cos(l*2)*.18),h.castShadow=!0,i.add(h)}}},xq:{tam:[600,640],vanh:[610,470],mep:i=>i[0]<135||i[0]>1150||i[1]<245||i[1]>1010,river:[[-1150,-3800],[-1300,-1600],[-1080,-300],[-1e3,1150],[-560,1750],[-420,2600],[-900,3700],[-700,5200]],canal:[[-520,1560],[-353,1533],[120,1480],[620,1400],[1250,1440],[2300,1700],[5200,2300]],lanes:[[[-2600,300],[-900,420],[40,330],[420,40],[900,-420],[1700,-1500],[2600,-3400]],[[-600,1530],[-100,1200],[260,1010]],[[560,1130],[900,1700],[1100,2700],[1e3,4600]],[[354,2700],[330,1900],[300,1480],[120,1100]],[[1240,760],[1900,900],[3200,700],[5e3,900]],[[900,-420],[1500,100],[2e3,900],[2300,1700]],[[-900,420],[-700,1e3],[-520,1560]]],lang:[[-60,330,120],[-190,560,130],[40,860,105],[240,1130,120],[520,1240,110],[800,1130,105],[1010,1010,80],[1330,560,110],[1300,890,95],[1080,330,90],[840,120,110],[560,60,120],[300,160,130],[80,40,120],[1190,1230,120],[-60,1190,110],[720,1480,120]]},TYPES:{a:"m\u1ECDi lo\u1EA1i",0:"Studio",1:"1PN v\xE0 1PN+1",2:"2PN v\xE0 2PN+1",3:"3PN",lk:"li\u1EC1n k\u1EC1",sh:"shophouse",bt:"bi\u1EC7t th\u1EF1"},HANG:[["a","M\u1ECDi lo\u1EA1i"],["0","Studio"],["1","1PN, 1PN+1"],["2","2PN, 2PN+1"],["3","3PN"]],HANGTT:[["lk","Li\u1EC1n k\u1EC1"],["sh","Shophouse"],["bt","Bi\u1EC7t th\u1EF1"]],gia:"gi\xE1 tham kh\u1EA3o",dv:"n\u01A1i",khu2:!0,chung:i=>i.n.startsWith("The Sapphire")?"c\u1EA3 Sapphire 1 v\xE0 2":"c\u1EA3 ph\xE2n khu",ten:(i,t)=>i.replace("LUMI\xC8RE ","").replace(/^The /,"").replace("Masteri ",t?"M. ":"Masteri "),bong:[600,480],gh:[560,430],toaEco:"ZR2",nha:(i,t)=>i?[1560,[590,530],[-.2,.68,.72]]:[t>1.6?960:1010,[590,560],[-.3,.47,.83]],tam:{am:[[560,560],[650,575]],nk:[[470,610],[455,590]]},goc:{ho:[[905,965,118],[625,640,10]],bien:[[690,850,92],[935,645,4]]},land:["ho-ngoc-trai","bien-ho","vincom","vinuni"],nkz:{s1:"sap1",s2:"sap2"},marks:i=>[["Ecopark, c\xE1ch 3\u20134 km",i[0],i[1],74,2],["H\u1ED3 Ng\u1ECDc Trai",745,735,3,1],["Bi\u1EC3n h\u1ED3 n\u01B0\u1EDBc m\u1EB7n",958,650,3,1],["H\u1ED3 San H\xF4",262,700],["Vincom Mega Mall",1060,635,9],["VinUni",580,792,42,1],["Cao t\u1ED1c H\xE0 N\u1ED9i \u2013 H\u1EA3i Ph\xF2ng",318,840,3,2],["\u0110\u1EA1i l\u1ED9 52m",830,448],["\u0110\u01B0\u1EDDng L\xFD Th\xE1nh T\xF4ng",480,318],["TechnoPark",438,842,66],["\u0110\u1EA1i T\xE2y D\u01B0\u01A1ng",935,485],["Ph\xF2ng kh\xE1m Vinmec",950,768,2]],matnha:(i,t)=>dd(t),async khoinha(i,t,e){let n=t.env,s=i.z,[r,a]=await pd(s,n.kn[s]||[],e,n.nt[s]),[o,l]=md(n.ranh[s]);return[r,a,7.5,[],o,l]}};var[Hi,Wi]=Me.O,vy=1.45,nn=Me.xq,$n=Me.eco,_s=11,xe=()=>(_s=_s*16807%2147483647)/2147483647,gs=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Fs=i=>{let t=new Si(i);return t.colorSpace=on,t.anisotropy=8,t},Ci=i=>i[xe()*i.length|0],My=i=>{let t=16807n,e=BigInt(i),n=1n,s=2147483647n;for(;e;e>>=1n)e&1n&&(n=n*t%s),t=t*t%s;_s=Number(BigInt(_s)*n%s)},Sy=[.3,1.2].map(i=>[Math.cos(i),Math.sin(i)]);async function xd(i,t,e,n,s,r,a,o){let c=nn.tam,g=(bt,Ut)=>{let L=bt.length,Tt=bt[0],Lt=bt[Math.min(3,L-1)],Xt=bt[L-1],xt=bt[Math.max(0,L-4)],vt=(Nt,Kt)=>{let R=Nt[0]-Kt[0],E=Nt[1]-Kt[1],V=Math.hypot(R,E);return[Nt[0]+R/V*Ut,Nt[1]+E/V*Ut]};return[vt(Tt,Lt),...bt,vt(Xt,xt)]},p=g(s,5200),u=nn.mep,_=nn.out?nn.out(g):r.filter(bt=>bt[0]>=6&&(u(bt[1][0])||u(bt[1][bt[1].length-1]))).map(([bt,Ut])=>[bt,g(Ut,2600)]),{river:b,canal:m,lanes:f,thua:x=(bt,Ut)=>bt>c[0]+200&&Ut>c[1]}=nn,M=[],y=(bt,Ut,L)=>{a(o,bt,Ut)||Math.hypot(bt-$n[0],(Ut-$n[1])*1.3)<430||M.push([bt,Ut,L,xe()*3])};nn.lang.forEach(bt=>y(...bt));for(let bt=0;bt<260;bt++){let Ut=xe()*6.283,L=900+xe()*3500,Tt=c[0]+Math.cos(Ut)*L,Lt=c[1]+Math.sin(Ut)*L;x(Tt,Lt)&&xe()<.45||y(Tt,Lt,90+xe()*190*(Tt<c[0]?1.35:1))}let A=["#97917f","#8a6354","#7f8280","#a39d8d","#737d82","#956f60","#aaa493"],w=async(bt,Ut,L)=>{let Tt=bt/(Ut*2),Lt=c[0]-Ut,Xt=c[1]-Ut,[xt,vt]=gs(bt,bt),Nt=Mt=>(Mt-Lt)*Tt,Kt=Mt=>(Mt-Xt)*Tt,R=(Mt,At)=>{vt.beginPath(),Mt.forEach((at,gt)=>vt[gt?"lineTo":"moveTo"](Nt(at[0]),Kt(at[1]))),At&&vt.closePath()},E=(Mt,At,at)=>Mt+at>Lt&&Mt-at<Lt+2*Ut&&At+at>Xt&&At-at<Xt+2*Ut;vt.fillStyle="#73834f",vt.fillRect(0,0,bt,bt),vt.lineCap=vt.lineJoin="round",_s=23;let V=L?62:190,wt=["#7f8d56","#8d9560","#6c7f49","#9a9a69","#5f7443","#87935a","#a19c72"];for(let Mt=Xt-V;Mt<Xt+2*Ut+V;Mt+=V){Fe()&&await re();for(let At=Lt-V;At<Lt+2*Ut+V;At+=V*1.25){let at=At+xe()*V*.4,gt=Mt+xe()*V*.4,kt=Math.sin(at*.0017+gt*.0011)*1.2+(xe()-.5)*.25,Gt=Math.cos(kt),D=Math.sin(kt);vt.setTransform(Gt,D,-D,Gt,Nt(at),Kt(gt));let _t=V*(1+xe()*.5)*Tt,Ct=V*(.8+xe()*.4)*Tt,Vt=2+(xe()*4|0),te=Ci(wt);for(let Zt=0;Zt<Vt;Zt++)vt.globalAlpha=.55+xe()*.35,vt.fillStyle=xe()<.55?te:Ci(wt),vt.fillRect(-_t/2,-Ct/2+Ct*Zt/Vt,_t,Ct/Vt-(L?.8:.4))}}vt.setTransform(1,0,0,1,0,0),vt.globalAlpha=1,[[b,270,"#8f8b72"],[b,225,"#8a7f66"],[m,34,"#71805a"],[m,22,"#5f7a74"]].forEach(([Mt,At,at])=>{R(Mt),vt.strokeStyle=at,vt.lineWidth=At*Tt,vt.stroke()});{let[Mt,At]=$n;vt.save(),vt.translate(Nt(Mt),Kt(At)),vt.scale(1,.8);let at=vt.createRadialGradient(0,0,60*Tt,0,0,420*Tt);at.addColorStop(0,"#5a7646"),at.addColorStop(.75,"rgba(96,122,74,.85)"),at.addColorStop(1,"rgba(96,122,74,0)"),vt.fillStyle=at,vt.beginPath(),vt.arc(0,0,420*Tt,0,7),vt.fill(),vt.restore(),[[-120,30,90,34],[90,-60,70,26],[140,110,100,30]].forEach(([gt,kt,Gt,D])=>{vt.fillStyle="#50828a",vt.beginPath(),vt.ellipse(Nt(Mt+gt),Kt(At+kt),Gt*Tt,D*Tt,.3,0,7),vt.fill()})}for(let[Mt,At,at]of M){if(!E(Mt,At,at*1.4))continue;for(let Gt=0;Gt<5;Gt++)vt.globalAlpha=.5,vt.fillStyle=Ci(["#5b6d43","#66754b","#7c7f60"]),vt.beginPath(),vt.ellipse(Nt(Mt+(xe()-.5)*at),Kt(At+(xe()-.5)*at*.8),at*(.5+xe()*.3)*Tt,at*(.4+xe()*.3)*Tt,xe()*3,0,7),vt.fill();vt.globalAlpha=1;let gt=at*at/(L?40:420),kt=L?1:2.8;for(let Gt=0;Gt<gt;Gt++){Gt%48===0&&Fe()&&await re();let D=xe()*6.283,_t=Math.sqrt(xe())*at*(.8+.25*Math.sin(D*3+Mt)),[Ct,Vt]=Sy[Math.sin(D)>0?0:1];vt.setTransform(Ct,Vt,-Vt,Ct,Nt(Mt+Math.cos(D)*_t),Kt(At+Math.sin(D)*_t*.82)),vt.fillStyle=Ci(A),vt.fillRect(-2.4*kt*Tt,-1.5*kt*Tt,4.8*kt*Tt,3*kt*Tt),Gt%3===0&&(vt.setTransform(1,0,0,1,0,0),vt.fillStyle="#4c613a",vt.beginPath(),vt.arc(Nt(Mt+Math.cos(D+.4)*_t),Kt(At+Math.sin(D+.4)*_t*.8),2.2*kt*Tt,0,7),vt.fill())}vt.setTransform(1,0,0,1,0,0)}Fe()&&await re();let ut=(Mt,At,at)=>{R(Mt),vt.strokeStyle=at,vt.lineWidth=Math.max(L?.8:.9,At*Tt),vt.stroke()};return f.forEach(Mt=>{ut(Mt,11,"#8f8f7c"),ut(Mt,7,"#85857f")}),_.forEach(([Mt,At])=>{ut(At,Mt+4,"#a5a290"),ut(At,Mt,"#75787a")}),nn.ve&&(await re(),nn.ve({g:vt,k:Tt,X:Nt,Y:Kt,P:R,ln:ut,det:L,rnd:xe,pick:Ci})),ut(p,24,"#8a8f72"),ut(p,17,"#74787a"),ut(p,1.6,"#a9ada6"),xt},d=async(bt,Ut)=>{let L=bt/(Ut*2),Tt=c[0]-Ut,Lt=c[1]-Ut,[Xt,xt]=gs(bt,bt),vt=R=>(R-Tt)*L,Nt=R=>(R-Lt)*L;_s=41,xt.fillStyle="#000",xt.fillRect(0,0,bt,bt),xt.lineCap="round";let Kt=(R,E,V)=>{xt.beginPath(),R.forEach(wt=>wt.forEach((ut,Mt)=>xt[Mt?"lineTo":"moveTo"](vt(ut[0]),Nt(ut[1])))),xt.strokeStyle=V,xt.lineWidth=Math.max(1,E*L),xt.shadowColor="#ff9a3c",xt.shadowBlur=16*L,xt.stroke()};Kt(f,5,"#6e4a22"),new Set(_.map(R=>R[0])).forEach(R=>Kt(_.filter(E=>E[0]===R).map(E=>E[1]),R*.7,"#8f5e28")),Kt([p],13,"#a96a2c"),xt.shadowBlur=0,nn.veDem&&(await re(),nn.veDem({g:xt,k:L,X:vt,Y:Nt,rnd:xe,pick:Ci}));for(let[R,E,V]of M){let wt=Math.ceil(V*V/150);if(R+V<Tt-9||R-V>Tt+2*Ut+9||E+V<Lt-9||E-V>Lt+2*Ut+9){My(wt*5);continue}for(let ut=0;ut<wt;ut++){ut%48===0&&Fe()&&await re();let Mt=xe()*6.283,At=Math.sqrt(xe())*V;xt.globalAlpha=.35+xe()*.65,xt.fillStyle=Ci(["#ffca7a","#ffb65c","#fff0cf","#cfe0ff"]);let at=Math.max(1,(1+xe()*1.6)*L);xt.fillRect(vt(R+Math.cos(Mt)*At),Nt(E+Math.sin(Mt)*At*.82),at,at)}}return xt.globalAlpha=1,Xt},v=async(bt,Ut,L,Tt,Lt)=>{let Xt=await w(bt,Ut,L);await re();let xt=await d(Lt,Ut);await re();let vt=new pn({map:Fs(Xt),emissive:16777215,emissiveMap:Fs(xt),emissiveIntensity:0});n.push([vt,"emissiveIntensity",0,.85]);let Nt=new Ne(new qn(Ut*2,Ut*2),vt);return Nt.rotation.x=-Math.PI/2,Nt.position.set(c[0]-Hi,Tt,c[1]-Wi),Nt.renderOrder=L?-.5:-1,i.add(Nt),vt};await v(e?1024:2048,4600,0,-2.2,e?1024:2048);{let bt=await v(e?2048:3072,1350,1,-.7,e?1024:2048),[Ut,L]=gs(128,128),Tt=L.createImageData(128,128),Lt=Array.from({length:128},(Xt,xt)=>{let vt=0;for(let Nt=16;Nt<112;Nt++)vt+=Math.exp(-((xt-Nt)**2)/98);return vt/17.546});for(let Xt=0;Xt<16384;Xt++){let xt=255*Lt[Xt&127]*Lt[Xt>>7];Tt.data.set([xt,xt,xt,255],Xt*4)}L.putImageData(Tt,0,0),bt.alphaMap=new Si(Ut),bt.transparent=!0,bt.depthWrite=!1}let U=new Qe,C=new fe,k=(bt,Ut)=>!a(o,bt,Ut)&&!(nn.tranh&&nn.tranh(bt,Ut)),W=(bt,Ut,L)=>p.some((Tt,Lt)=>{let Xt=p[Lt+1];if(!Xt)return!1;let xt=Xt[0]-Tt[0],vt=Xt[1]-Tt[1],Nt=Math.max(0,Math.min(1,((bt-Tt[0])*xt+(Ut-Tt[1])*vt)/(xt*xt+vt*vt)));return Math.hypot(Tt[0]+xt*Nt-bt,Tt[1]+vt*Nt-Ut)<L})||_.some(([Tt,Lt])=>Lt.some((Xt,xt)=>{let vt=Lt[xt+1];if(!vt)return!1;let Nt=vt[0]-Xt[0],Kt=vt[1]-Xt[1],R=Math.max(0,Math.min(1,((bt-Xt[0])*Nt+(Ut-Xt[1])*Kt)/(Nt*Nt+Kt*Kt)));return Math.hypot(Xt[0]+Nt*R-bt,Xt[1]+Kt*R-Ut)<L}));_s=77;let N=[],G=[];for(let[bt,Ut,L]of M.slice(0,nn.lang.length)){let Tt=L*L/(e?260:95);for(let Lt=0;Lt<Tt;Lt++){Lt%16===0&&Fe()&&await re();let Xt=xe()*6.283,xt=Math.sqrt(xe())*L*(.8+.25*Math.sin(Xt*3+bt)),vt=bt+Math.cos(Xt)*xt,Nt=Ut+Math.sin(Xt)*xt*.82;k(vt,Nt)&&!W(vt,Nt,19)&&(Lt%3?N:G).push([vt,Nt,Math.sin(Xt)>0?.3:1.2])}}for(let bt=0;bt<(e?420:1700);bt++){bt%16===0&&Fe()&&await re();let Ut=xe()*6.283,L=1+xe()*.5,Tt=c[0]+Math.cos(Ut)*nn.vanh[0]*L,Lt=c[1]+Math.sin(Ut)*nn.vanh[1]*L;if(k(Tt,Lt)&&!W(Tt,Lt,14))for(let Xt=0;Xt<3;Xt++)G.push([Tt+(xe()-.5)*26,Lt+(xe()-.5)*20,0])}let X=new as(1,1,1).translate(0,.5,0),B=new Pn(X,new pn,N.length);N.forEach(([bt,Ut,L],Tt)=>{U.position.set(bt-Hi,-.7,Ut-Wi),U.rotation.set(0,-L,0),U.scale.set(4+xe()*3,2.4+xe()*3.6,3+xe()*1.6),U.updateMatrix(),B.setMatrixAt(Tt,U.matrix),B.setColorAt(Tt,C.set(Ci(["#bdb5a5","#aea797","#9c7463","#c6bfb0","#94979a","#ab9a81"])))}),i.add(B),Fe()&&await re();let Q=new Pn(new As(1,0),new pn,G.length);G.forEach(([bt,Ut],L)=>{let Tt=1.7+xe()*1.9;U.position.set(bt-Hi,Tt*.35,Ut-Wi),U.rotation.set(0,xe()*6,0),U.scale.set(Tt,Tt*.85,Tt),U.updateMatrix(),Q.setMatrixAt(L,U.matrix),Q.setColorAt(L,C.setHSL(.2+xe()*.08,.24+xe()*.12,.2+xe()*.1))}),i.add(Q),await re(),_s=5;let st=[];(nn.ecoCum||[[-210,-70,6],[-120,60,5],[-30,-90,6],[40,40,5],[130,-50,5],[200,70,5],[-10,150,4],[-190,160,3]]).forEach(([bt,Ut,L])=>{let Tt=20+xe()*17,Lt=xe()*1.5;for(let Xt=0;Xt<L;Xt++)st.push([$n[0]+bt+Math.cos(Lt)*(Xt-L/2)*21+(xe()-.5)*12,$n[1]+Ut+Math.sin(Lt)*(Xt-L/2)*21+(xe()-.5)*12,Math.max(16,Math.min(41,Tt+(xe()-.5)*13))*vy,Lt+(xe()<.4?1.57:0)])}),(nn.cum||[]).forEach(bt=>st.push(bt));let[j,J]=gs(64,128),[ht,Pt]=gs(64,128);J.fillStyle="#bdb6aa",J.fillRect(0,0,64,128),Pt.fillStyle="#3d2a17",Pt.fillRect(0,0,64,128);for(let bt=0;bt<32;bt++)for(let Ut=0;Ut<10;Ut++)J.fillStyle=Ut%5===2?"#a39a8c":"#6f7d86",J.fillRect(Ut*6.4+1,bt*4+1,4,2.2),xe()<.5&&(Pt.fillStyle=Ci(["#ffb14a","#ff9e35","#ffc56e","#d98428","#ffd9a0"]),Pt.fillRect(Ut*6.4+1,bt*4+1,4,2));let et=new pn({map:Fs(j),emissive:16777215,emissiveMap:Fs(ht),emissiveIntensity:0}),pt=new Pn(X,et,st.length);n.push([et,"emissiveIntensity",0,1.1]),n.push([et.color,"r",1,.62],[et.color,"g",1,.6],[et.color,"b",1,.74]),st.forEach(([bt,Ut,L,Tt],Lt)=>{U.position.set(bt-Hi,-2,Ut-Wi),U.rotation.set(0,-Tt,0),U.scale.set(17,L,9.5),U.updateMatrix(),pt.setMatrixAt(Lt,U.matrix)}),i.add(pt);let[ft,It]=gs(128,64),Et=It.createRadialGradient(64,64,0,64,64,64);[[0,"rgba(255,190,110,.8)"],[.5,"rgba(255,150,80,.25)"],[1,"rgba(255,130,70,0)"]].forEach(bt=>Et.addColorStop(...bt)),It.fillStyle=Et,It.fillRect(0,0,128,64);let Bt=new Cn({map:Fs(ft),transparent:!0,opacity:0,depthWrite:!1,blending:ai,fog:!1});n.push([Bt,"opacity",0,.5]),(nn.quang||[[$n[0],$n[1]+260,1e3,150],[-2300,-500,2600,420]]).forEach(([bt,Ut,L,Tt])=>{let Lt=new Ne(new qn(L,Tt),Bt);Lt.position.set(bt-Hi,Tt/2-12,Ut-Wi),Lt.lookAt(0,Tt/2-12,0),Lt.renderOrder=1,i.add(Lt)}),await re();let ee=[],[q,O,nt,yt]=nn.den||[$n[0]-520,1040,1010,560],qt=(bt,Ut,L)=>{let Tt=0;for(let Lt=1;Lt<bt.length;Lt++){let Xt=bt[Lt-1],xt=bt[Lt],vt=Math.hypot(xt[0]-Xt[0],xt[1]-Xt[1]);for(Tt+=vt;Tt>=Ut;Tt-=Ut){let Nt=1-(Tt-Ut)/vt,Kt=Xt[0]+(xt[0]-Xt[0])*Nt,R=Xt[1]+(xt[1]-Xt[1])*Nt;Math.hypot(Kt-c[0],R-c[1])<3300&&!a(o,Kt,R)&&ee.push(Kt-Hi,L,R-Wi)}}};qt(p,e?34:20,4),f.forEach(bt=>qt(bt,e?60:34,3)),M.forEach(([bt,Ut,L])=>{for(let Tt=0;Tt<(e?5:12);Tt++){let Lt=xe()*6.283,Xt=xe()*L;ee.push(bt+Math.cos(Lt)*Xt-Hi,3,Ut+Math.sin(Lt)*Xt-Wi)}});for(let bt=0;bt<170;bt++)ee.push($n[0]+(xe()-.5)*640-Hi,2+xe()*3,$n[1]-190+xe()*380-Wi);for(let bt=0;bt<(e?90:170);bt++)ee.push(q+xe()*O-Hi,2.5,nt+xe()*yt-Wi);let[$t,Qt]=gs(32,32),he=Qt.createRadialGradient(16,16,0,16,16,16);[[0,"rgba(255,236,196,1)"],[.25,"rgba(255,200,120,.7)"],[1,"rgba(255,150,60,0)"]].forEach(bt=>he.addColorStop(...bt)),Qt.fillStyle=he,Qt.fillRect(0,0,32,32);let ve=new $e;ve.setAttribute("position",new Re(ee,3));let Se=new Mi({map:Fs($t),size:e?30:24,transparent:!0,opacity:0,depthWrite:!1,blending:ai,fog:!0});n.push([Se,"opacity",0,.8]);let ye=new zi(ve,Se);ye.renderOrder=6,ye.frustumCulled=!1,i.add(ye),await re(),nn.them&&nn.them({S:i,night:n,low:e,rnd:xe,o3:U,cT:C,box:X,em:et,tex:Fs,mkc:gs,pick:Ci})}var[rn,an]=Me.O,Yi=1.45,jl=8.2,[Xi,qi,Dn,Qn]=Me.R,yd=7,_e=()=>(yd=yd*16807%2147483647)/2147483647,Nn=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Tn=(i,t,e=!0)=>{let n=new Si(i);return t&&(n.wrapS=n.wrapT=Oi),e&&(n.colorSpace=on),n.anisotropy=8,n},zs=Me.STYLE,Os=Me.SITE,en=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a,o){let l=this.p.length/3;for(let h of[t,e,n,s])this.p.push(...h);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(...o);this.u.push(...a),this.i.push(l,l+1,l+2,l,l+2,l+3)}ring(t,e,n,s=[1,1,1],r=12.8,a=8*Yi,o){let l=0;t.forEach((h,c)=>{let g=t[(c+1)%t.length];l+=h[0]*g[1]-g[0]*h[1]}),l>0&&(t=[...t].reverse()),t.forEach((h,c)=>{let g=t[(c+1)%t.length],p=g[0]-h[0],u=g[1]-h[1],_=Math.hypot(p,u);if(_<.01)return;let b=Math.max(.25,Math.round(_/r*4)/4);if(this.quad([h[0],e,h[1]],[g[0],e,g[1]],[g[0],n,g[1]],[h[0],n,h[1]],[-u/_,0,p/_],[0,e/a,b,e/a,b,n/a,0,n/a],s),o){let m=this.c.length,f=x=>.5+.5*Math.min(1,x/22);[e,e,n,n].forEach((x,M)=>{for(let y=0;y<3;y++)this.c[m-12+M*3+y]*=f(x)})}})}cap(t,e,n=[1,1,1]){let s=0;t.forEach((a,o)=>{let l=t[(o+1)%t.length];s+=a[0]*l[1]-l[0]*a[1]}),s>0&&(t=[...t].reverse());let r=this.p.length/3;t.forEach(a=>{this.p.push(a[0],e,a[1]),this.n.push(0,1,0),this.c.push(...n),this.u.push(0,0)});for(let a=1;a<t.length-1;a++)this.i.push(r,r+a,r+a+1)}build(){let t=new $e;return t.setAttribute("position",new Re(this.p,3)),t.setAttribute("normal",new Re(this.n,3)),t.setAttribute("uv",new Re(this.u,2)),t.setAttribute("color",new Re(this.c,3)),t.setIndex(this.i),t}},jn=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n};CanvasRenderingContext2D.prototype.roundRect||=function(i,t,e,n,s){s=Math.min(s,e/2,n/2),this.moveTo(i+s,t),this.arcTo(i+e,t,i+e,t+n,s),this.arcTo(i+e,t+n,i,t+n,s),this.arcTo(i,t+n,i,t,s),this.arcTo(i,t,i+e,t,s),this.closePath()};var yn=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e),o=n/2,l=s/2;return[[-o,l],[o,l],[o,-l],[-o,-l]].map(([h,c])=>[i+h*r-c*a,t+h*a+c*r])},Pe=i=>{let t=new fe(i);return[t.r,t.g,t.b]},vn=(i,t,e,n,s,r,a,o,l,h,c)=>{let g=yn(e,n,s,r,a);i!==t&&l>24?(i.ring(g,o,23.2,h,void 0,void 0,1),i.ring(g,23.2,l,h)):i.ring(g,o,l,h),t.cap(g,l,c||h)},vd=()=>{let i=new en,t=[1,1,1],e=[.8,.8,.8];return i.quad([-.5,0,1],[.5,0,1],[.5,.42,1],[-.5,.42,1],[0,0,1],new Array(8).fill(0),t),i.quad([-.5,.42,1],[.5,.42,1],[.5,.42,0],[-.5,.42,0],[0,1,0],new Array(8).fill(0),e),i.quad([-.5,0,0],[-.5,0,1],[-.5,.42,1],[-.5,.42,0],[-1,0,0],new Array(8).fill(0),e),i.quad([.5,0,1],[.5,0,0],[.5,.42,0],[.5,.42,1],[1,0,0],new Array(8).fill(0),e),i.build()};async function Fh([i,t,e,n],s,r){let h=y=>{let A=Nn(512*y,512*y);return A[1].scale(y,y),A},c=r?1:2,[g,p]=h(2),[u,_]=r?Nn(1,1):h(c),[b,m]=h(c),[f,x]=h(c);p.fillStyle=i,p.fillRect(0,0,512,512),_.fillStyle="#00e800",_.fillRect(0,0,512,512),m.fillStyle="#2b1905",m.fillRect(0,0,512,512),x.fillStyle="#05070d",x.fillRect(0,0,512,512);let M=(y,A,w,d)=>{let v=p.createLinearGradient(y,A,y+w,A+d);v.addColorStop(0,e),v.addColorStop(.45,"#86a3b5"),v.addColorStop(.52,e),v.addColorStop(1,"#222d35"),p.fillStyle=v,p.fillRect(y,A,w,d),p.fillStyle="rgba(255,255,255,.65)",p.fillRect(y+w/2-.7,A,1.4,d),_.fillStyle="#002400",_.fillRect(y,A,w,d);let U=_e();m.fillStyle=U<.78?["#ffd98c","#ffc25a","#ffeec4","#ffcf78"][U*40%4|0]:"#2a1a08",m.fillRect(y,A,w,d),_e()<.4&&(x.fillStyle=["#d9a65c","#ffd592","#a87a3c","#c7d3dc"][_e()*4|0],x.fillRect(y,A,w,d))};for(let y=0;y<8;y++)for(let A=0;A<4;A++){!A&&Fe()&&await re();let w=A*128,d=y*64;if(A===1&&(p.fillStyle=t,p.fillRect(w,d,60,64)),A===3&&(p.fillStyle=t,p.fillRect(w+116,d,12,64)),s&&A%2?M(w+4,d+6,54,56):M(w+14,d+15,34,36),p.fillStyle="rgba(22,28,34,.72)",p.fillRect(w+60,d+9,56,55),M(w+64,d+13,48,42),p.fillStyle=s?"rgba(190,220,235,.75)":n,p.fillRect(w+57,d+44,62,14),!s){p.fillStyle="rgba(60,70,78,.4)";for(let v=0;v<14;v++)p.fillRect(w+59+v*4.4,d+47,1.3,9)}m.fillStyle="rgba(96,56,14,.75)",m.fillRect(w+57,d+44,62,14),x.fillStyle="rgba(8,10,16,.8)",x.fillRect(w+57,d+44,62,14),A%2===0&&(p.fillStyle=t,p.fillRect(w,d,5,64)),p.fillStyle="rgba(255,255,255,.6)",p.fillRect(w,d,128,3),p.fillStyle="rgba(0,0,0,.26)",p.fillRect(w,d+3,128,3)}return{map:Tn(g,1),rough:Tn(u,1,!1),lit:Tn(b,1),dim:Tn(f,1)}}var Nh=Me.FIN;function Md(i){let t=new en,e=new en,n=[],s=i.f*Yi,r=zs[i.z],a=Pe(r[0]),o=Pe(r[1]),l=Pe(i.z==="zen"?"#dcd9d2":r[4]),h=Pe(r[4]),c=Pe("#b9b6ae"),g=Pe("#d8cdba"),p=[1,1,1],u=i.b.length>1;return i.b.forEach((_,b)=>{let m=(_[0]+_[2])/2-rn,f=(_[1]+_[3])/2-an,x=_[2]-_[0],M=_[3]-_[1],y=Math.atan2(M,x),A=_[4]||jl+1.5,w=Math.hypot(x,M)+(_[4]?-.1*b:u?jl*.8:0),d=Math.cos(y),v=Math.sin(y),U=s-(b%2?2*Yi:0);vn(t,e,m,f,y,w,A-2.9*Math.min(1,A/9.7),0,U,p,c),vn(e,e,m,f,y,w+.1,A-2.8*Math.min(1,A/9.7),U,U+.9,l,c);let C=Math.max(2,Math.round(w/8.5)),k=w/C;for(let W=0;W<C;W++){let N=(W+.5)*k-w/2,G=U+((W+b)%2?1.2:3.4),X=m+d*N,B=f+v*N,Q=k*.62;vn(t,e,X,B,y,Q,A,0,G-1.1,p,c);{let st=Math.max(1,Math.round(Q/12.8*4));for(let z of[-1,1])for(let j=0;j<st;j++){let J=((j+.6875)/st-.5)*Q*z,ht=z*A/2,Pt=X+d*J-v*ht,et=B+v*J+d*ht;for(let pt=4*Yi;pt<G-2;pt+=Yi)n.push(Pt,pt+Yi*.2,et,y,z,Q/st*.5)}}if(vn(e,e,X,B,y,Q+.5,A+.5,G-1.1,G,l,c),W%2===0&&vn(e,e,X,B,y,Q*.45,3,G,G+2.6,a,c),Nh[i.z]&&W%2===0)for(let st of[-1,1])vn(e,e,X+d*st*Q/2,B+v*st*Q/2,y,.55,A+1.2,3,G+(Nh[i.z]>1?3:.6),i.z==="zen"&&W%4===0?h:o,c);Nh[i.z]>1&&vn(e,e,X,B,y,Q+.6,A+1.2,G+3,G+3.6,l,Pe("#8b8680"))}for(let W of[-1,1])vn(e,e,m+d*W*w/2,f+v*W*w/2,y,.7,2.6,0,U+1.6,i.z==="zen"?h:o,c);vn(e,e,m,f,y,w+2.4,A+2.5,0,2.7,g,Pe("#a9b48f")),vn(e,e,m,f,y,w+3,A+3.1,2.7,3.1,l,Pe("#9aa87f"))}),[t.build(),e.build(),s,n]}var Uh={river:1,silk:1},Bs=(i,t=!0,e=6)=>{let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let a=p=>t?i[(p+s)%s]:i[Math.max(0,Math.min(s-1,p))],o=a(r-1),l=a(r),h=a(r+1),c=a(r+2),g=.32;for(let p=0;p<e;p++){let u=p/e,_=u*u,b=_*u;n.push([0,1].map(m=>(2*b-3*_+1)*l[m]+(b-2*_+u)*(h[m]-o[m])*g+(-2*b+3*_)*h[m]+(b-_)*(c[m]-l[m])*g))}}return t||n.push(i[s-1]),n},by=["roughness","metalness","roughnessMap","normalMap","envMapIntensity"],mn=(i,t)=>{if(!i)return new _a(t);let e={...t};return by.forEach(n=>delete e[n]),new pn(e)};function wy(i){let t=new en,e=new en,n=new en,s=new en,r=Pe("#f4f2ea"),a=1.75,o=5,l=a*o,h=["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"].map(Pe),c=(u,_)=>{let b=_.includes("H\u1EA3i \xC2u"),m=b||_.includes("S1")||_.includes("CCTP"),f=Math.atan2(u[1][1]-u[0][1],u[1][0]-u[0][0]),x=Math.hypot(u[1][0]-u[0][0],u[1][1]-u[0][1]),M=Math.hypot(u[3][0]-u[0][0],u[3][1]-u[0][1]),y=(u[0][0]+u[2][0])/2,A=(u[0][1]+u[2][1])/2,w=Math.cos(f),d=Math.sin(f),v=(z,j)=>[y+z*w-j*d,A+z*d+j*w],U=["#1f5f4c","#2f9a5b","#54b04f","#a4cf3f","#f4b62c"],C=(z,j)=>{let J=x/2-z,ht=M/2-z,Pt=[],et=i?3:5;return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([pt,ft,It])=>{for(let Et=0;Et<=et;Et++){let Bt=(It+Et/et)*Math.PI/2;Pt.push(v(pt*(J-j)+Math.cos(Bt)*j,ft*(ht-j)+Math.sin(Bt)*j))}}),Pt},k=C(0,3),W=C(1.1,2.2),N=(z,j,J,ht,Pt,et,pt,ft,It)=>vn(z,z,v(j,J)[0],v(j,J)[1],f,ht,Pt,et,pt,ft,It||ft),G=(z,j,J,ht,Pt,et,pt)=>z.cap(yn(...v(j,J),f,ht,Pt),et,pt);for(let z=0;z<o;z++){let j=z*a;z&&t.cap(k,j+.1,r),e.ring(W,j,j+a,[1,1,1]),t.ring(k,j+(z?.05:0),j+.9,Pe(U[z])),t.ring(k,j+.9,j+1.02,r)}let X=(z,j)=>{for(let ht=0;ht<z;ht++){let Pt=(ht+.5)/z-.5;j(Pt*(x-6),M/2,0),j(Pt*(x-6),-M/2,0)}let J=Math.max(2,Math.round(z*M/x));for(let ht=0;ht<J;ht++){let Pt=(ht+.5)/J-.5;j(x/2,Pt*(M-6),1),j(-x/2,Pt*(M-6),1)}};X(Math.round(x/4.2),(z,j)=>{let J=(ht,Pt)=>ht-Math.sign(ht)*(Math.abs(Math.abs(ht)-Pt)<.01?.35:0);N(t,J(z,x/2),J(j,M/2),.5,.5,0,l,r)});for(let z=1;z<o;z++)X(Math.round(x/(i?4.4:2.3)),(j,J,ht)=>{if(_e()<.3)return;let Pt=ht?[j-Math.sign(j)*.95,J]:[j,J-Math.sign(J)*.95];N(s,Pt[0],Pt[1],ht?1:1.7,ht?1.7:1,z*a+.55,z*a+1.45,h[_e()*6|0])});t.ring(k,l,l+.55,Pe(U[4])),t.cap(C(.25,2.8),l+.3,Pe(m?"#8fcf78":"#d9d5ca"));let B=(z,j,J)=>Array.from({length:i?14:22},(ht,Pt)=>v(z+Math.cos(Pt/(i?14:22)*6.283)*J,j+Math.sin(Pt/(i?14:22)*6.283)*J)),Q=(z,j)=>{for(let J=0;J<o;J++){let ht=B(z,j,4.6),Pt=J*a;t.ring(ht,Pt,Pt+.95,Pe(U[J])),e.ring(B(z,j,3.9),Pt+.95,Pt+a,[1,1,1]),t.cap(ht,Pt+.5,r)}t.ring(B(z,j,4.6),l,l+.7,Pe(U[4])),t.cap(B(z,j,4.6),l+.35,Pe("#cfc9bb")),t.ring(B(z,j,1.5),l+.35,l+.9,r),t.cap(B(z,j,1.5),l+.9,Pe("#8f958f"))};if(m?b&&[-1,1].forEach(z=>Q(z*(x/2-1.5),-M/2+1.5)):Q(x/2-1.5,-M/2+1.5),m){let z=(J,ht,Pt)=>{G(t,-1,J,Pt,3.3,l+.36,Pe("#5fae4b"));for(let et=0;et<=ht;et++)G(t,-1-Pt/2+et*Pt/ht,J,.2,3.1,l+.42,r);for(let et=0;et<ht;et++)!b&&_e()<.55&&N(s,-1-Pt/2+(et+.5)*Pt/ht,J,.95,1.9,l+.42,l+1.2,h[_e()*6|0])},j=Math.round((x-7)/1.5);[-M/2+2.4,-M*.14,M*.14,M/2-2.4].forEach((J,ht)=>z(J,ht%3?j-3:j,(ht%3?j-3:j)*1.5)),N(t,x/2-2.2,1,2.6,M*.42,l+.3,l+2.6,r,Pe("#7fa7cf"))}else{let z=x*.62,j=M*.46,J=-x*.06,ht=-M*.1,Pt=i?8:14,et=j/2;N(t,J,ht,z,j,l+.3,l+1.9,r),n.cap(yn(...v(J,ht),f,z*.86,j*.6),l+1.95,[.35,.85,.95]);for(let pt=0;pt<Pt;pt++){let ft=Math.PI*pt/Pt,It=Math.PI*(pt+1)/Pt,Et=(q,O)=>{let nt=v(J+O*z/2,ht+Math.cos(q)*et);return[nt[0],l+1.9+Math.sin(q)*et*.62,nt[1]]},Bt=(ft+It)/2,ee=[-d*Math.cos(Bt),Math.sin(Bt),w*Math.cos(Bt)];n.quad(Et(ft,-1),Et(ft,1),Et(It,1),Et(It,-1),ee,new Array(8).fill(0),pt%2?[.42,.8,.84]:[.33,.7,.76])}for(let pt of[-1,1]){let ft=[];for(let Et=0;Et<=Pt;Et++){let Bt=Math.PI*Et/Pt,ee=v(J+pt*z/2,ht+Math.cos(Bt)*et);ft.push([ee[0],l+1.9+Math.sin(Bt)*et*.62,ee[1]])}let It=v(J+pt*z/2,ht);for(let Et=0;Et<Pt;Et++)n.quad([It[0],l+1.9,It[1]],ft[Et],ft[Et+1],ft[Et+1],[pt*w,0,pt*d],new Array(8).fill(0),[.5,.8,.84])}for(let pt=0;pt<=7;pt++){let ft=J+(pt/7-.5)*z;for(let It=0;It<Pt;It++){let Et=Math.PI*It/Pt,Bt=Math.PI*(It+1)/Pt,ee=(q,O)=>{let nt=v(ft+O,ht+Math.cos(q)*(et+.12));return[nt[0],l+1.95+Math.sin(q)*(et+.12)*.62,nt[1]]};t.quad(ee(Et,-.16),ee(Et,.16),ee(Bt,.16),ee(Bt,-.16),[0,1,0],new Array(8).fill(0),r)}}G(t,J-1,M*.32,x*.72,M*.24,l+.36,Pe("#62a84a")),[["#e8503a",-.3],["#ffd23f",-.12],["#3fa3d8",.08],["#f58fae",.24]].forEach(([pt,ft])=>{N(t,ft*x,M*.32,1.5,1.5,l+.4,l+1.5,Pe(pt))}),N(t,x*.36,M*.28,x*.14,M*.26,l+.3,l+2,r)}let st=m?[-x/2+2,M/2-.4]:[-x/2+3.2,M/2-.2];N(t,st[0],st[1],.5,.5,l,l+2,Pe("#d8dbe0")),g.push([...v(...st),l+4.4,f])},g=[],p=[];return{add:c,night:p,build(){let u=mn(i,{vertexColors:!0,roughness:.75,side:je}),_=mn(i,{color:3095101,roughness:.9,side:je,emissive:16768926,emissiveIntensity:0}),b=mn(i,{vertexColors:!0,roughness:.12,metalness:.25,side:je,emissive:3126985,emissiveIntensity:0}),m=mn(i,{vertexColors:!0,roughness:.35}),[f,x]=Nn(128,128);x.fillStyle="#1463c8",x.beginPath(),x.roundRect(2,2,124,124,22),x.fill(),x.lineWidth=7,x.strokeStyle="#fff",x.stroke(),x.fillStyle="#fff",x.font="800 92px Arial, sans-serif",x.textAlign="center",x.textBaseline="middle",x.fillText("P",66,69);let M=new Cn({map:Tn(f),transparent:!0,side:je,toneMapped:!1});p.push([_,"emissiveIntensity",0,.8],[b,"emissiveIntensity",0,.55]);let y=[[t,u],[e,_],[n,b],[s,m]].map(([A,w])=>{let d=new Ne(A.build(),w);return d.castShadow=A!==e,d.receiveShadow=!0,d});for(let[A,w,d,v]of g)for(let U of[0,Math.PI]){let C=new Ne(new qn(5,5),M);M.side=0,C.position.set(A,d,w),C.rotation.y=-v+U,y.push(C)}return y}}}async function Sd(i,t,e,n){let s=e.env,r=s.water.map(([T,I,K])=>[T,Bs(I),(K||[]).map(ct=>Bs(ct))]),a=s.roads.map(([T,I,K])=>[T,Bs(I,!1),K]).sort((T,I)=>T[0]-I[0]),o=Bs(s.hw,!1),l=[],h=Math.round(Math.min(n?2048:4096,Math.sqrt((n?338e4:135e5)*Dn/Qn))),c=h/Dn,g=Math.round(Qn*c),[p,u]=Nn(h,g),_=T=>(T-Xi)*c,b=T=>(T-qi)*c,m=(T,I,K)=>{T.beginPath(),I.forEach((ct,ot)=>T[ot?"lineTo":"moveTo"](_(ct[0]),b(ct[1]))),K&&T.closePath()},f=async(T,I,K,ct,ot,Z)=>{for(let Yt=0;Yt<I;Yt++)Yt%64===0&&Fe()&&await re(),T.globalAlpha=ct*(.4+_e()*.6),T.fillStyle=K[_e()*K.length|0],T.beginPath(),T.ellipse(_e()*h,_e()*g,(ot+_e()*(Z-ot))*c,(ot+_e()*(Z-ot))*c*.6,_e()*3,0,7),T.fill();T.globalAlpha=1};u.fillStyle="#71864f",u.fillRect(0,0,h,g),await f(u,900,["#5f7745","#84925f","#9c9a70","#53703f","#8b9163"],.16,5,26),await f(u,7e3,["#4c6638","#8b9a64","#5c7642"],.28,.4,1.6),u.lineJoin=u.lineCap="round";let x=(T,I)=>{m(u,T,1),u.fillStyle=I,u.fill()};s.lots.forEach(T=>{x(T,"#8f9c70"),m(u,T,1),u.strokeStyle="#d6cfbf",u.lineWidth=2.2*c,u.stroke()});let M={g:u,k:c,X:_,Y:b,path:m,fill:x,spline:Bs,rect:yn,E:s,D:e,rnd:_e,low:n};await re(),Me.nen&&Me.nen(M),await re();let y={river:["#8c9a68",5,"#7c8f58"],lagoon:["#f6ead0",24,"#c9c08f"],canal:["#f6ead0",6,"#c9c08f"],pearl:["#d9dcc4",2.4,"#8fa46a"],silk:["#93a873",3,"#7d9460"],wave:["#f3e2bd",3.5,"#e8d6ae"]};r.forEach(([T,I,K])=>[I,...K].forEach((ct,ot)=>{m(u,ct,1);let Z=y[T]||["#f6ead0",11,"#c9c08f"];ot&&(u.fillStyle=T==="lagoon"?"#efe3c6":"#7d9a58",u.fill()),u.strokeStyle=Z[2],u.lineWidth=(Z[1]+3)*c,u.stroke(),u.strokeStyle=Z[0],u.lineWidth=Z[1]*c,u.stroke(),u.strokeStyle="rgba(120,150,130,.55)",u.lineWidth=2*c,u.stroke()})),Fe()&&await re(),s.house.forEach(T=>{m(u,yn(T[0],T[1],T[4]*Math.PI/180,T[2]+2.6,T[3]+3.4),1),u.fillStyle="#c4bdab",u.fill()}),s.house.forEach(T=>{m(u,yn(T[0],T[1],T[4]*Math.PI/180,T[2]+1.2,T[3]+1.8),1),u.fillStyle="#7d9460",u.fill()});let A=Object.fromEntries(e.t.map(T=>[T.k,T.c])),w=T=>T.reduce((I,K)=>[I[0]+A[K][0]/T.length,I[1]+A[K][1]/T.length],[0,0]);Me.cl.forEach((T,I)=>{let[K,ct]=w(T),ot=I%2?-.6:.55;m(u,yn(K,ct,ot,26,20),1),u.fillStyle="#789c57",u.fill()}),Fe()&&await re();let v=s.nk;v.forEach(T=>{m(u,yn(T[1],T[2],T[5]*Math.PI/180,T[3]+6,T[4]+6),1),u.strokeStyle=u.fillStyle="#789c57",u.lineWidth=3*c,u.stroke(),u.fill()}),u.strokeStyle="#ece3d0",u.lineWidth=1.5*c,v.forEach((T,I)=>v.map((K,ct)=>[Math.hypot(K[1]-T[1],K[2]-T[2]),ct]).filter(K=>K[1]!==I&&v[K[1]][7]===T[7]&&K[0]<34).sort((K,ct)=>K[0]-ct[0]).slice(0,2).forEach(([K,ct])=>{let ot=v[ct],Z=I%2?.16:-.16;u.beginPath(),u.moveTo(_(T[1]),b(T[2])),u.quadraticCurveTo(_((T[1]+ot[1])/2+(ot[2]-T[2])*Z),b((T[2]+ot[2])/2-(ot[1]-T[1])*Z),_(ot[1]),b(ot[2])),u.stroke()})),await re();let U=(T,I,K,ct)=>{m(u,T),u.strokeStyle=K,u.lineWidth=I*c,u.setLineDash(ct?ct.map(ot=>ot*c):[]),u.lineCap=ct?"butt":"round",u.stroke(),u.setLineDash([])};a.forEach(([T,I])=>U(I,T+3.6,"#d3ccbc")),U(o,21,"#9aa07f"),a.forEach(([T,I])=>U(I,T,"#62676b")),a.forEach(([T,I])=>{T>=7?(U(I,1.5,"#6b8449"),U(I,T*.55,"rgba(0,0,0,0)")):T>=4&&U(I,.35,"#eceae2",[2.4,2.8])}),Fe()&&await re(),U(o,17,"#74797c"),U(o,15.6,"#63686c"),U(o,1.4,"#b9bdb8"),[-3.9,3.9,-7,7].forEach(T=>{let I=o.map((K,ct)=>{let ot=o[Math.max(0,ct-1)],Z=o[Math.min(o.length-1,ct+1)],Yt=Math.hypot(Z[0]-ot[0],Z[1]-ot[1]);return[K[0]-(Z[1]-ot[1])/Yt*T,K[1]+(Z[0]-ot[0])/Yt*T]});U(I,.35,"#eceae2",Math.abs(T)<5?[4,5]:null)}),await re(),Me.nen2&&Me.nen2(M),await re(),u.shadowColor="rgba(20,28,24,.75)",u.shadowBlur=5*c,u.fillStyle="#8d8877",u.beginPath();for(let T of e.t)T.b.forEach(I=>{yn((I[0]+I[2])/2,(I[1]+I[3])/2,Math.atan2(I[3]-I[1],I[2]-I[0]),Math.hypot(I[2]-I[0],I[3]-I[1])+(I[4]?4:9),I[4]?I[4]+4:jl+5).forEach((K,ct)=>u[ct?"lineTo":"moveTo"](_(K[0]),b(K[1]))),u.closePath()});u.fill(),u.shadowBlur=0,u.shadowColor="transparent",await re();let C=Bs(Os,!0,5);u.globalCompositeOperation="destination-in",u.shadowColor="#000",u.shadowBlur=16*c,m(u,C,1),u.fillStyle="#000",u.fill(),u.shadowBlur=0,u.shadowColor="transparent",u.globalCompositeOperation="source-over",await re();let k=1024,W=k/Dn,[N,G]=Nn(k,Math.round(Qn*W)),X=(T,I,K,ct)=>{G.beginPath(),T.forEach(ot=>ot.forEach((Z,Yt)=>G[Yt?"lineTo":"moveTo"]((Z[0]-Xi)*W,(Z[1]-qi)*W))),G.strokeStyle=K,G.lineWidth=I*W,G.shadowColor="#ff9a3c",G.shadowBlur=ct*W,G.stroke()};G.fillStyle="#000",G.fillRect(0,0,k,N.height),G.lineCap="round";for(let T of new Set(a.map(I=>I[0])))Fe()&&await re(),X(a.filter(I=>I[0]===T).map(I=>I[1]),T*.7,T>6?"#b8732c":"#6e4218",14);X([o],12,"#b0702f",18);for(let T of[!1,!0])G.fillStyle=G.shadowColor=T?"#1f8fa8":"#7a5a2a",G.shadowBlur=5*W,G.beginPath(),v.forEach(I=>{if(/pool|pond|yoga|splash|jap/.test(I[0])!==T)return;let K=Math.min(I[3],I[4])*.5*W,ct=(I[1]-Xi)*W,ot=(I[2]-qi)*W;G.moveTo(ct+K,ot),G.arc(ct,ot,K,0,7)}),G.fill();await re(),Me.dem&&Me.dem({n:G,nk:W,RX:Xi,RY:qi,E:s}),await re();let B=mn(n,{map:Tn(p),roughness:.95,transparent:!0,emissive:16777215,emissiveMap:Tn(N),emissiveIntensity:0});l.push([B,"emissiveIntensity",0,.62]);let Q=new Ne(new qn(Dn,Qn),B);Q.rotation.x=-Math.PI/2,Q.position.set(Xi+Dn/2-rn,0,qi+Qn/2-an),Q.receiveShadow=!0,i.add(Q),await re(),await xd(i,e,n,l,o,a,jn,Os),await re();let[st,z]=Nn(256,256),j=z.createImageData(256,256),J=new Float64Array(65536),ht=(T,I)=>J[(I&255)*256+(T&255)];for(let[T,I,K,ct]of[[2,3,1,0],[5,-2,.7,1],[-3,7,.5,2],[9,5,.35,3],[-11,8,.25,4],[6,-14,.2,5]]){let ot=Math.PI/128,Z=ie=>Float64Array.from({length:256},(ge,Ie)=>ie(Ie)),Yt=Z(ie=>Math.sin(T*ie*ot+ct)),Jt=Z(ie=>Math.cos(T*ie*ot+ct)),ue=Z(ie=>Math.sin(I*ie*ot)),le=Z(ie=>Math.cos(I*ie*ot));Fe()&&await re();for(let ie=0,ge=0;ie<256;ie++)for(let Ie=0;Ie<256;Ie++,ge++)J[ge]+=K*(Yt[Ie]*le[ie]+Jt[Ie]*ue[ie])}for(let T=0;T<256;T++)for(let I=0;I<256;I++){!I&&Fe()&&await re();let K=ht(I-1,T)-ht(I+1,T),ct=ht(I,T-1)-ht(I,T+1),ot=(T*256+I)*4;j.data[ot]=128+K*150,j.data[ot+1]=128+ct*150,j.data[ot+2]=235,j.data[ot+3]=255}z.putImageData(j,0,0);let Pt=Tn(st,1,!1);Pt.repeat.set(1/75,1/75);let[et,pt]=Nn(1024,Math.round(1024*Qn/Dn)),ft=1024/Dn,It={lake:["#1d6480","#2f8696","#8fc4bd"],canal:["#246f83","#38909a","#8fc4bd"],sanho:["#25727a","#3b9190","#93c6b8"],river:["#3a6f66","#517f6f","#87a88d"],lagoon:["#1787a3","#2fadba","#a4ddd6"],pearl:["#237e97","#3f9fae","#9ad3cc"],silk:["#33808c","#4f9c9e","#a2cdbd"],wave:["#27b6cf","#5fd0dc","#d5f3f0"]};for(let[T,I]of r){Fe()&&await re();let K=()=>{pt.beginPath(),I.forEach((ot,Z)=>pt[Z?"lineTo":"moveTo"]((ot[0]-Xi)*ft,(ot[1]-qi)*ft)),pt.closePath()};pt.save(),pt.lineJoin="round",K(),pt.fillStyle=It[T][0],pt.lineWidth=4,pt.strokeStyle=It[T][2],pt.stroke(),pt.fill(),pt.clip();let ct=T==="lagoon"?34:18;for(let ot=0;ot<9;ot++)pt.globalAlpha=.16,pt.strokeStyle=It[T][ot<5?1:2],pt.lineWidth=ct*(1-ot/9.5)*2*ft,K(),pt.stroke();pt.restore()}let Et=Tn(et);Et.repeat.set(1/Dn,1/Qn),Et.offset.set((rn-Xi)/Dn,1-(an-qi)/Qn);let Bt=T=>{let I=mn(n,{color:T,map:Et,roughness:.1,metalness:.1,normalMap:Pt,envMapIntensity:1});return n||I.normalScale.set(.13,.13),I},ee=Bt(16777215);ee.emissive=new fe(11561612),l.push(...n?[]:[[ee,"envMapIntensity",.9,2.4]],[ee,"emissiveIntensity",0,.05]);for(let[,T,I]of r){Fe()&&await re();let K=(Z,Yt)=>(Yt.forEach((Jt,ue)=>Z[ue?"lineTo":"moveTo"](Jt[0]-rn,-(Jt[1]-an))),Z),ct=K(new gr,T);ct.holes=I.map(Z=>K(new Es,Z));let ot=new Ne(new ga(ct),ee);ot.rotation.x=-Math.PI/2,ot.position.y=.22,ot.receiveShadow=!0,i.add(ot)}await re();let[q,O]=Nn(Dn,Qn);O.fillStyle="#fff",O.strokeStyle="#fff";let nt=(T,I)=>{O.beginPath(),T.forEach((K,ct)=>O[ct?"lineTo":"moveTo"](K[0]-Xi,K[1]-qi)),I&&O.closePath()};O.fillRect(0,0,Dn,Qn),O.globalCompositeOperation="destination-out",nt(C,1),O.fill(),O.globalCompositeOperation="source-over",O.lineWidth=8,O.stroke(),r.forEach(([,T,I])=>{nt(T,1),O.fill(),I.forEach(K=>{O.globalCompositeOperation="destination-out",nt(K,1),O.fill(),O.globalCompositeOperation="source-over",O.lineWidth=3,O.stroke()}),nt(T,1),O.lineWidth=3,O.stroke()}),a.forEach(([T,I])=>{nt(I),O.lineWidth=T+2.2,O.stroke()}),nt(o),O.lineWidth=21,O.stroke(),e.t.forEach(T=>T.b.forEach(I=>{nt(yn((I[0]+I[2])/2,(I[1]+I[3])/2,Math.atan2(I[3]-I[1],I[2]-I[0]),Math.hypot(I[2]-I[0],I[3]-I[1])+(I[4]?7:14),I[4]?I[4]+7:jl+8),1),O.fill()})),s.bl.forEach(T=>{nt(T[3],1),O.fill(),O.lineWidth=4,O.stroke()}),s.house.forEach(T=>{nt(yn(T[0],T[1],T[4]*Math.PI/180,T[2]+1.6,T[3]+1.6),1),O.fill()}),v.forEach(T=>{nt(yn(T[1],T[2],T[5]*Math.PI/180,T[3]+4.5,T[4]+4.5),1),O.fill()}),Me.chiem&&Me.chiem({op:nt,o:O,rect:yn,E:s});let yt=O.getImageData(0,0,Dn,Qn).data,qt=(T,I)=>{if(!jn(Os,T,I))return!1;let K=Math.round(T-Xi),ct=Math.round(I-qi);return K<0||ct<0||K>=Dn||ct>=Qn||yt[(ct*Dn+K)*4+3]<60};await re();let $t=(T,I,K)=>{let ct=T.attributes.position,ot=new fe(I),Z=new fe(K||I),Yt=[];T.computeBoundingBox();let Jt=T.boundingBox.min.y,ue=T.boundingBox.max.y;for(let le=0;le<ct.count;le++){let ie=ot.clone().lerp(Z,(ct.getY(le)-Jt)/(ue-Jt||1));Yt.push(ie.r,ie.g,ie.b)}return T.setAttribute("color",new Re(Yt,3)),T.index?T.toNonIndexed():T},Qt=n?0:1,he=(T,I,K,ct)=>{let ot=new As(T,Qt),Z=ot.attributes.position;for(let Yt=0;Yt<Z.count;Yt++){let Jt=Math.sin(Z.getX(Yt)*9+Z.getZ(Yt)*7)*.09+1;Z.setXYZ(Yt,Z.getX(Yt)*Jt+I,Z.getY(Yt)*.85*Jt+K,Z.getZ(Yt)*Jt+ct)}return $t(ot,"#1d351c","#6c8a45")},ve=Cr(n?[$t(new wn(.12,.2,1.3,3,1,!0).translate(0,.6,0),"#6b5540"),he(1.5,0,2,0)]:[$t(new wn(.12,.2,1.3,5).translate(0,.6,0),"#6b5540"),he(1.15,0,2.2,0),he(.85,.7,1.75,.35),he(.8,-.55,1.8,-.5)]);ve.computeVertexNormals();let Se=[];for(let T=0;T<7;T++){let I=T/7*6.283,K=Math.cos(I),ct=Math.sin(I),ot=new $e,Z=.28;ot.setAttribute("position",new Re([0,3.9,0,K*1.1-ct*Z,4.15,ct*1.1+K*Z,K*1.1+ct*Z,4.15,ct*1.1-K*Z,K*1.1-ct*Z,4.15,ct*1.1+K*Z,K*2,3.3,ct*2,K*1.1+ct*Z,4.15,ct*1.1-K*Z],3)),ot.setAttribute("uv",new Re(new Array(12).fill(0),2)),ot.computeVertexNormals(),Se.push($t(ot,"#3a6330","#7f9d50"))}let ye=Cr([$t(new wn(.11,.19,4,5).translate(0,2,0),"#8a745a"),...Se]),bt=[],Ut=[],L=(T,I,K)=>{qt(T,I)&&bt.push([T,I,K])},Tt=(T,I,K,ct)=>{let ot=0;for(let Z=1;Z<T.length;Z++){let Yt=T[Z-1],Jt=T[Z],ue=Math.hypot(Jt[0]-Yt[0],Jt[1]-Yt[1]);if(ue)for(ot+=ue;ot>=K;ot-=K){let le=1-(ot-K)/ue,ie=-(Jt[1]-Yt[1])/ue,ge=(Jt[0]-Yt[0])/ue;ct(Yt[0]+(Jt[0]-Yt[0])*le+ie*I,Yt[1]+(Jt[1]-Yt[1])*le+ge*I,Math.atan2(Jt[1]-Yt[1],Jt[0]-Yt[0]))}}},Lt=n?1.7:1;for(let[T,I]of a)Fe()&&await re(),[-1,1].forEach(K=>Tt(I,K*(T/2+2.7),5.4*Lt,(ct,ot)=>L(ct+_e()-.5,ot+_e()-.5,.95+_e()*.55)));Tt(o,13,6*Lt,(T,I)=>L(T,I,1.1+_e()*.5)),Tt(o,-13,6*Lt,(T,I)=>L(T,I,1.1+_e()*.5));for(let[T,I]of r){Fe()&&await re();let K=[...I,I[0]];[-1,1].forEach(ct=>Tt(K,ct*(T==="canal"?5:T==="lagoon"?9:6),8.5*Lt,(ot,Z)=>{qt(ot,Z)&&(Uh[T]?bt:Ut).push([ot,Z,.95+_e()*.5])}))}let Xt=(T,I)=>{let K=T.map(le=>le[0]),ct=T.map(le=>le[1]),ot=Math.min(...K),Z=Math.max(...K),Yt=Math.min(...ct),Jt=Math.max(...ct),ue=(Z-ot)*(Jt-Yt)*I/Lt;for(let le=0;le<ue;le++){let ie=ot+_e()*(Z-ot),ge=Yt+_e()*(Jt-Yt);jn(T,ie,ge)&&L(ie,ge,.8+_e()*.7)}};for(let T of s.lots)Fe()&&await re(),Xt(T,.017);s.uni&&Xt(s.uni,.03),s.house.forEach(T=>{_e()<.7/Lt&&L(T[0]+(_e()-.5)*7,T[1]+(_e()-.5)*7,.5+_e()*.35)});let xt=[];await re(),Me.cay({add:L,scat:Xt,inP:jn,rnd:_e,low:n,tp:bt,pp:Ut,free:qt,along:Tt,roads:a,E:s});let vt=new Qe,Nt=new fe,Kt=(T,I,K,ct)=>{let ot=new Pn(T,I,K.length);return K.forEach((Z,Yt)=>{ct(Z,Yt,ot),vt.updateMatrix(),ot.setMatrixAt(Yt,vt.matrix)}),ot.castShadow=!0,ot.receiveShadow=!n,i.add(ot),ot},R=async(T,I,K,ct)=>{let ot=new Pn(T,I,K.length);for(let Z=0;Z<K.length;Z++)Z%64===0&&Fe()&&await re(),ct(K[Z],Z,ot),vt.updateMatrix(),ot.setMatrixAt(Z,vt.matrix);return ot.castShadow=!0,ot.receiveShadow=!n,i.add(ot),ot},E=new pn({vertexColors:!0,side:je}),V=new pn({vertexColors:!0}),wt=(T,I,K)=>{vt.position.set(T[0]-rn,0,T[1]-an),vt.rotation.set(0,_e()*6.28,0),vt.scale.setScalar(T[2]*1.25),K.setColorAt(I,Nt.setHSL(.17+_e()*.13,.16+_e()*.26,.62+_e()*.32))};await re();let ut=await hd(v,en,rn,an,n);ut.meshes.forEach(T=>i.add(T)),l.push(...ut.night),ut.palms.forEach(([T,I,K])=>{(!n||_e()<.6)&&Ut.push([T+rn,I+an,K])}),await R(ve,V,bt,wt),await R(ye,E,Ut,wt),await re();let Mt=new en,At=yn(0,0,0,1,1),at=Pe("#f1e9dc");Mt.ring(At,0,.62,at);let gt=yn(0,0,0,1.12,1.16),kt=Pe("#ffffff");[[0,1],[1,2],[2,3],[3,0]].forEach(([T,I])=>{let K=gt[T],ct=gt[I],ot=[[-.22,0],[.22,0],[.22,0],[-.22,0]],Z=ot[I],Yt=ot[T],Jt=ct[0]-K[0],ue=ct[1]-K[1],le=Math.hypot(Jt,ue),ie=[-ue/le*.6,.8,Jt/le*.6];Mt.quad([K[0],.6,K[1]],[ct[0],.6,ct[1]],[Z[0],1,Z[1]],[Yt[0],1,Yt[1]],ie,[0,0,0,0,0,0,0,0],[.999,.999,.999])});let Gt=Mt.build(),D=["#9aa3aa","#8b949c","#a9a59d","#b98a72","#7f8a94"],_t=new en;_t.ring(At,0,.62,at);let Ct=Gt.clone();Ct.setIndex([...Gt.index.array].slice(24));let Vt=new pn({vertexColors:!0,side:je}),te=(T,I,K)=>{vt.position.set(T[0]-rn,0,T[1]-an),vt.rotation.set(0,-T[4]*Math.PI/180,0),vt.scale.set(T[2],5.4*(T[5]||1),T[3]),K.setColorAt(I,Nt.set(K.userData.r?T[5]?["#b0674c","#a35a44","#8b949c","#c0b7a8"][_e()*4|0]:D[(T[0]/90+T[1]/120|0)%5]:"#ffffff").multiplyScalar(.92+_e()*.14))};if(s.house.length){let T=[...s.house,...xt],I=new Pn(_t.build(),Vt,T.length),K=new Pn(Ct,Vt,T.length);K.userData.r=1;for(let ct of[I,K]){for(let ot=0;ot<T.length;ot++)ot%64===0&&Fe()&&await re(),te(T[ot],ot,ct),vt.updateMatrix(),ct.setMatrixAt(ot,vt.matrix);ct.castShadow=!0,ct.receiveShadow=!n,i.add(ct)}}await re();let Zt=await Fh(["#f3efe6","#cfc8ba","#4f6473","#f3efe6"],!1,n),me=new en,Rt=new en,pe=new en,oe=[1,1,1],se=T=>T.map(I=>[I[0]-rn,I[1]-an]),Te=(T,I)=>{let K=T.reduce((ct,ot)=>[ct[0]+ot[0]/T.length,ct[1]+ot[1]/T.length],[0,0]);return T.map(ct=>{let ot=Math.hypot(ct[0]-K[0],ct[1]-K[1]);return[K[0]+(ct[0]-K[0])*(1-I/ot),K[1]+(ct[1]-K[1])*(1-I/ot)]})},Xe=[],fn=wy(n),Vs=([T,I,K,ct,ot=-.72])=>{if(I==="rieng")return;let Z=se(ct),Yt=K*Yi*1.15;if(I==="school"||I==="uni"){let Jt=I==="uni"?Pe("#b9bcbb"):[Pe("#e07b3a"),Pe("#4a7fb5"),Pe("#d9d4c8")][T.length%3],ue=Z.reduce((le,ie)=>[le[0]+ie[0]/4,le[1]+ie[1]/4],[0,0]);if(Z.forEach((le,ie)=>{if(ie===3&&I==="school")return;let ge=Z[(ie+1)%4],Ie=ge[0]-le[0],Ee=ge[1]-le[1],qe=Math.hypot(Ie,Ee),dn=Math.atan2(Ee,Ie),He=(le[0]+ge[0])/2,Ze=(le[1]+ge[1])/2,Bn=Math.hypot(ue[0]-He,ue[1]-Ze),Ga=Math.min(6.5,qe*.3);vn(me,Rt,He+(ue[0]-He)/Bn*3.6,Ze+(ue[1]-Ze)/Bn*3.6,dn,qe-5,Ga,0,Yt,oe,Jt)}),T==="VinUni"){let le=Pe("#f7f3ea"),ie=Pe("#cfd0cb");[[17,0,11],[13,11,15],[9.5,15,23],[7,23,29],[4.6,29,34]].forEach(([ge,Ie,Ee])=>{vn(ge>9?me:Rt,Rt,ue[0],ue[1],.5,ge,ge,Ie,Ee,ge>9?oe:le,ie),vn(Rt,Rt,ue[0],ue[1],.5,ge+.8,ge+.8,Ee-.5,Ee,le,ie)}),Xe.push(["cone",ue[0],39,ue[1],2.2,10,"#f3ead6"],["cone",ue[0],45.5,ue[1],.7,5,"#e0b04a"])}}else if(I==="park")fn.add(Z,T);else if(I==="office"){let Jt=(ie,ge,Ie)=>[ie[0]+(ge[0]-ie[0])*Ie,ie[1]+(ge[1]-ie[1])*Ie],ue=[Z[0],Jt(Z[0],Z[1],.5),Jt(Z[3],Z[2],.5),Z[3]],le=[Jt(Z[0],Z[1],.56),Z[1],Z[2],Jt(Z[3],Z[2],.56)];[[ue,Yt],[le,Yt*.8]].forEach(([ie,ge])=>{pe.ring(ie,0,ge,oe,12,12),Rt.cap(ie,ge,Pe("#8fa6b5")),pe.ring(Te(ie,1.6),ge,ge+3.5,oe,12,12),Rt.cap(Te(ie,1.6),ge+3.5,Pe("#b9cbd6"))})}else if(I==="mall")Rt.ring(Z,0,Yt*.72,Pe("#f6f3ec")),pe.ring(Te(Z,2.5),Yt*.72,Yt,oe),Rt.cap(Z,Yt*.72,Pe("#dcd8cd")),Rt.cap(Te(Z,2.5),Yt,Pe("#e9ecec")),Xe.push(["vault",(Z[0][0]+Z[2][0])/2,Yt,(Z[0][1]+Z[2][1])/2,50,12,ot]);else{if(I==="shop"||I==="med"){let Jt=Z,ue=(ie,ge)=>[0,1].map(Ie=>(Jt[0][Ie]*(1-ie)+Jt[1][Ie]*ie)*(1-ge)+(Jt[3][Ie]*(1-ie)+Jt[2][Ie]*ie)*ge),le=Math.atan2(Jt[1][1]-Jt[0][1],Jt[1][0]-Jt[0][0]);for(let ie=0;ie<9;ie++){let ge=ue(.16+ie%3*.34,.18+(ie/3|0)*.32),Ie=ie%4===1;vn(Rt,Rt,ge[0],ge[1],le,6+_e()*5,4+_e()*3,Yt,Yt+(Ie?.5:1.8),Pe(Ie?"#7fb35a":"#e9e6de"),Pe(Ie?"#7fb35a":ie%3?"#4f86ad":"#f3f1ea"))}}me.ring(Z,0,Yt),Rt.cap(Z,Yt,Pe(I==="shop"?"#a9b0b3":"#d9d4c8"))}};for(let T of s.bl)Fe()&&await re(),Vs(T);await re();let Zi=mn(n,{map:Zt.map,roughnessMap:Zt.rough,roughness:1,vertexColors:!0,emissive:16777215,emissiveMap:Zt.dim,emissiveIntensity:0}),Hs=mn(n,{vertexColors:!0,roughness:.8}),[xs,An]=Nn(128,128),Rn=mn(n,{map:(()=>{for(let T=0;T<8;T++)for(let I=0;I<8;I++)An.fillStyle=["#3f78a6","#2f6592","#5590bb","#285a86"][_e()*4|0],An.fillRect(T*16,I*16,16,16),An.fillStyle="rgba(205,225,238,.5)",An.fillRect(T*16,I*16,16,2),An.fillRect(T*16,I*16,1.5,16);return Tn(xs,1)})(),roughness:.1,metalness:.5,emissive:16777215,emissiveMap:(()=>{let[T,I]=Nn(128,128);I.fillStyle="#0b1626",I.fillRect(0,0,128,128);for(let K=0;K<64;K++)_e()<.3&&(I.fillStyle=_e()<.7?"#ffcf86":"#cfe3ff",I.fillRect(K%8*16+2,(K>>3)*16+4,12,8));return Tn(T,1)})(),emissiveIntensity:0});l.push([Zi,"emissiveIntensity",0,1.2],[Rn,"emissiveIntensity",0,.8]);for(let[T,I]of[[me,Zi],[Rt,Hs],[pe,Rn]]){Fe()&&await re();let K=new Ne(T.build(),I);K.castShadow=K.receiveShadow=!0,i.add(K)}Fe()&&await re(),fn.build().forEach(T=>i.add(T)),l.push(...fn.night);let Ji=mn(n,{color:6737872,roughness:.12,metalness:.3,side:je});Xe.forEach(T=>{let I;T[0]==="cone"?(I=new Ne(new os(T[4],T[5],4),new pn({color:T[6]})),I.position.set(T[1],T[2],T[3]),I.rotation.y=.5+Math.PI/4):(I=new Ne(new wn(1,1,1,18,1,!1,0,Math.PI),Ji),I.scale.set(T[5]*.35,T[4],T[5]/2),I.rotation.set(0,T[6],Math.PI/2,"YXZ"),I.position.set(T[1],T[2],T[3])),I.castShadow=!0,i.add(I)}),await re();let Ki=[];[...a.filter(T=>T[0]>=5),[16,o],[16,o]].forEach(([T,I])=>[-1,1].forEach(K=>Tt(I,K*T*.27,13,(ct,ot,Z)=>{_e()<.55&&jn(Os,ct,ot)&&Ki.push([ct,ot,Z])})));let ui=Cr([new wn(.71,.71,.5,4,1).rotateY(Math.PI/4).scale(1.6,1,.75).translate(0,.45,0),new wn(.5,.66,.42,4,1).rotateY(Math.PI/4).scale(1,1,.75).translate(-.1,.9,0)]);Kt(ui,mn(n,{roughness:.4}),Ki,(T,I,K)=>{vt.position.set(T[0]-rn,0,T[1]-an),vt.rotation.set(0,-T[2],0),vt.scale.setScalar(1),K.setColorAt(I,Nt.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][_e()*6|0]))}),await re();{let T=Me.thuyen.map((I,K)=>[...I,K*1.7]);Kt(Cr([new wn(.9,.5,.8,6).scale(2.2,1,1),new os(1.5,5,3).scale(1,1,.12).translate(0,3,0)]),mn(n,{roughness:.5}),T,(I,K,ct)=>{vt.position.set(I[0]-rn,.5,I[1]-an),vt.rotation.set(0,I[2],0),vt.scale.setScalar(1.15),ct.setColorAt(K,Nt.set(["#ffffff","#ffd23f","#ff7f50","#ffffff"][K%4]))})}let On=[];r.forEach(([T,I])=>{Uh[T]||T==="pearl"||(Tt([...I,I[0]],T==="lagoon"?5.5:3,T==="lagoon"?8:16,(K,ct)=>{!jn(I,K,ct)&&jn(Os,K,ct)&&On.push([K,ct])}),Tt([...I,I[0]],T==="lagoon"?-5.5:-3,T==="lagoon"?8:16,(K,ct)=>{!jn(I,K,ct)&&jn(Os,K,ct)&&On.push([K,ct])}))}),Kt(Cr([$t(new os(1.35,.9,8).translate(0,1.9,0),"#8a6a40","#c79f62"),$t(new wn(.09,.09,1.6,4).translate(0,.8,0),"#7a5f40")]),V,On,(T,I,K)=>{vt.position.set(T[0]-rn,.15,T[1]-an),vt.rotation.set(0,_e()*6,0),vt.scale.setScalar(.9+_e()*.35),K.setColorAt(I,Nt.set("#ffffff"))}),await re(),Me.rieng&&await Me.rieng({S:i,water:r,instA:R,mat:mn,low:n,night:l,Geo:en,col:Pe,box:vn,rect:yn,tex:Tn,mkc:Nn,rnd:_e,E:s,along:Tt,inst:Kt,spline:Bs,vm:V,o3:vt,cT:Nt,free:qt,tree:ve}),await re();let Zn=[],Pi=(T,I,K)=>jn(Os,T,I)&&Zn.push(T-rn,K,I-an);a.forEach(([T,I,K])=>K||Tt(I,T/2+1.4,n?13:8.5,(ct,ot)=>Pi(ct,ot,3.2))),[-10,10].forEach(T=>Tt(o,T,13,(I,K)=>Pi(I,K,4))),r.forEach(([T,I])=>{Uh[T]||[-7,7].forEach(K=>Tt([...I,I[0]],K,T==="lagoon"?7:10,(ct,ot)=>{jn(I,ct,ot)||Pi(ct,ot,1.6)}))}),ut.lamps.forEach(([T,I,K])=>Zn.push(T,K,I));let[fi,P]=Nn(64,64),Y=P.createRadialGradient(32,32,0,32,32,32);[[0,"rgba(255,244,214,1)"],[.14,"rgba(255,214,140,.9)"],[.4,"rgba(255,160,60,.28)"],[1,"rgba(255,140,40,0)"]].forEach(T=>Y.addColorStop(...T)),P.fillStyle=Y,P.fillRect(0,0,64,64);let lt=new $e;lt.setAttribute("position",new Re(Zn,3));let Dt=new Mi({map:Tn(fi),size:n?40:30,transparent:!0,opacity:0,depthWrite:!1,blending:ai,fog:!1}),Ft=new zi(lt,Dt);Ft.renderOrder=6,Ft.frustumCulled=!1,i.add(Ft),l.push([Dt,"opacity",0,.85]),await re();let de=async(T,I)=>{let[K,ct]=Nn(2048,1024),ot=ct.createLinearGradient(0,0,0,1024);T.forEach(([ue,le])=>ot.addColorStop(ue,le)),ct.fillStyle=ot,ct.fillRect(0,0,2048,1024);let Z=(ue,le,ie,ge,Ie,Ee)=>{for(let qe of[ue,ue-2048,ue+2048]){if(qe+ie<0||qe-ie>2048)continue;ct.save(),ct.translate(qe,le),ct.scale(1,ge);let dn=ct.createRadialGradient(0,0,0,0,0,ie);dn.addColorStop(0,`rgba(${Ie},${Ee})`),dn.addColorStop(1,`rgba(${Ie},0)`),ct.fillStyle=dn,ct.fillRect(-ie,-ie,2*ie,2*ie),ct.restore()}};if(((ue,le,ie,ge)=>Z(ue,le,ie,.7,I?"255,244,214":"255,170,90",ge))(600,I?380:505,420,I?.5:.45),I)for(let ue=0;ue<44;ue++){Fe()&&await re();let le=_e()*2048,ie=395+_e()*88,ge=.35+(490-ie)/130;for(let Ie=0;Ie<16;Ie++){let Ee=_e()-.5;Z(le+Ee*150*ge,ie-(1-Ee*Ee*4)*_e()*26*ge,(9+_e()*17)*ge,.75,"255,255,255",.3)}Z(le,ie+5*ge,62*ge,.16,"150,172,196",.22)}else for(let ue=0;ue<70;ue++){Fe()&&await re();let le=_e()*2048,ie=300+_e()*190;for(let ge=0;ge<7;ge++)Z(le+(_e()-.5)*260,ie+(_e()-.5)*16,60+_e()*90,.13,["120,130,175","170,140,160","90,105,155","210,160,140"][_e()*4|0],.1)}let Jt=Tn(K);return Jt.wrapS=Oi,Jt},Ue=await de([[0,"#1f66b4"],[.34,"#3f8fd6"],[.43,"#7fbbea"],[.485,"#d6e8f2"],[.5,"#f3ead8"],[1,"#b9c7a6"]],1),S=await de([[0,"#0a1230"],[.25,"#14234c"],[.4,"#16254e"],[.455,"#243566"],[.482,"#4d5682"],[.499,"#bd8870"],[.506,"#46506f"],[1,"#141d38"]]);await re();let F=new xr(4200,32,24),rt=new Ne(F,new Cn({map:Ue,side:ln,fog:!1,toneMapped:!1,depthWrite:!1})),tt=new Ne(F,new Cn({map:S,side:ln,fog:!1,toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}));rt.renderOrder=-2,tt.renderOrder=-1,i.add(rt,tt),l.push([tt.material,"opacity",0,1]);for(let T of[rt,tt])await re(),t.initTexture(T.material.map);await re();let it=new is;it.add(new Ne(F,rt.material));let Ot=new Tr(t),Wt=Ot.fromScene(it,0,1,9e3).texture;await re();let $=new is,dt=new Cn({map:tt.material.map,side:ln});$.add(new Ne(F,dt));let St=Ot.fromScene($,0,1,9e3).texture;Ot.dispose(),i.environment=Wt;let[Ht,ne]=Nn(128,128),zt=ne.createRadialGradient(64,64,0,64,64,64);return[[0,"rgba(255,190,80,.95)"],[.45,"rgba(255,170,60,.5)"],[1,"rgba(255,150,40,0)"]].forEach(T=>zt.addColorStop(...T)),ne.fillStyle=zt,ne.fillRect(0,0,128,128),{night:l,halo:Tn(Ht),e1:Wt,e2:St,water:Pt,trees:bt.length+Ut.length}}var ce=i=>document.querySelector(i),Ur=i=>[...document.querySelectorAll(i)],Fn=(i,t=1)=>i.toFixed(t).replace(".",","),ze=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Lr=Me.TYPES,Ey=Object.keys(Lr).filter(i=>i!=="a"),bd=i=>{let t=i.filter(n=>n.th).length,e=i.length-t;return[e||!t?e+" t\xF2a":"",t?t+" khu th\u1EA5p t\u1EA7ng":""].filter(Boolean).join(" v\xE0 ")},ti=matchMedia("(prefers-reduced-motion: reduce)").matches,mt={type:"a",lo:null,hi:null,view:!1,vc:[],sel:null,dusk:null},Be,De=null;fetch("data.json").then(i=>{if(!i.ok)throw 0;return i.json()}).then(async i=>{Be=i,Be.by=Object.fromEntries(Be.t.map(s=>[s.k,s])),Ny(),$i();try{De=await Oy(),ce("#stage").classList.add("ready"),De.sync()}catch{ce("#stage").classList.add("nogl"),ce("#stage-msg").textContent="Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 3D. B\u1ED9 l\u1ECDc v\xE0 danh s\xE1ch t\xF2a b\xEAn d\u01B0\u1EDBi v\u1EABn d\xF9ng b\xECnh th\u01B0\u1EDDng."}let t=new URLSearchParams(location.search),e=t.get("toa"),n=t.get("goc");e&&Be.by[e]&&ka(e,!0),n&&De?De.view(n):e&&Be.by[e]&&De&&De.canh(e,t.get("canh"))}).catch(()=>{ce("#stage-msg").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3. Anh/Ch\u1ECB th\u1EED t\u1EA3i l\u1EA1i trang, ho\u1EB7c xem b\u1EA3ng gi\xE1 theo t\xF2a b\xEAn d\u01B0\u1EDBi."});var Gs=i=>i.p[mt.type],Un=()=>mt.lo!=null||mt.hi!=null||mt.view,ks=()=>mt.dusk??Un(),Ed=i=>(mt.lo==null||i>=mt.lo)&&(mt.hi==null||i<=mt.hi),Bh=i=>i[1]==="k"?(mt.lo==null||i[4]>=mt.lo)&&(mt.hi==null||i[3]<=mt.hi):Ed(i[0]),Br=["b\u1EAFc","\u0111\xF4ng b\u1EAFc","\u0111\xF4ng","\u0111\xF4ng nam","nam","t\xE2y nam","t\xE2y","t\xE2y b\u1EAFc"],Ty=["","nh\xECn xa","nh\xECn r\xF5","nh\xECn g\u1EA7n"],Td=["eco","boi","cv"],Or=(i,t)=>i.vl.find(e=>e[0]===t),za=i=>Be.vc.find(t=>t[0]===i),nc=i=>i.length>1?i.slice(0,-1).join(", ")+" v\xE0 "+i[i.length-1]:i[0]||"",Ay=i=>/^(Hồ|Công|Pháo|Bể|Nhánh|Biển|Kênh|Sông|Vườn|Khuôn|Điểm) /.test(i)?i[0].toLowerCase()+i.slice(1):i,Ad=i=>i[0].toUpperCase()+i.slice(1),Gh=i=>Ay(za(i)[2]||za(i)[1]),Vh=i=>i<5?"g\u1EA7n nh\u01B0 m\u1ECDi t\u1EA7ng":"t\u1EEB kho\u1EA3ng t\u1EA7ng "+i,Rd=i=>i?i<15?", ngay s\xE1t":`, c\xE1ch kho\u1EA3ng ${i<995?Math.round(i/10)*10+" m":Fn(i/1e3)+" km"}`:"",Ry=i=>i?". T\u1EEB xa th\u1EA5y th\xE1p tr\u01B0\u1EE3t, m\xE1i v\xF2m tr\u01B0\u1EDBc; m\u1EB7t h\u1ED3 "+(i>90?"g\u1EA7n nh\u01B0 b\u1ECB m\xE1i nh\xE0 ph\xEDa tr\u01B0\u1EDBc che":"ch\u1EC9 l\u1ED9 m\u1ED9t ph\u1EA7n, t\u1EEB kho\u1EA3ng t\u1EA7ng "+i):"",Cd=i=>(typeof i[3]=="string"?i[3]:i[3].map(([t,e])=>`m\u1EB7t ${nc(t.map(n=>Br[n]))} ${Vh(e)}`).join("; "))+Rd(i[2])+Ry(i[5]),Oh=" L\u1ECBch b\u1EAFn ph\xE1o hoa \u0111\u1ED5i theo t\u1EEBng \u0111\u1EE3t, n\xEAn h\u1ECFi l\u1EA1i tr\u01B0\u1EDBc khi \u0111i xem.",Cy={eco:" \u0110\u1EB9p nh\u1EA5t l\xFAc l\xEAn \u0111\xE8n, tr\u1EDDi m\xF9 th\xEC kh\xF3 th\u1EA5y.",phao:Oh,phao2:Oh,phao3:Oh},Ql=i=>/^phao\d?$/.test(i),Py={phao2:10},Pd={1:["qua khe"," Ch\u1EC9 th\u1EA5y qua khe gi\u1EEFa c\xE1c t\xF2a, ch\u1ED7 b\u1EAFn l\u1EC7ch v\xE0i ch\u1EE5c m\xE9t l\xE0 khu\u1EA5t."],2:["s\u1EAFp b\u1ECB che"," T\xF2a v\u0103n ph\xF2ng \u0111ang x\xE2y s\xE1t \u0111i\u1EC3m b\u1EAFn, l\xEAn cao l\xE0 che m\u1EA5t h\u01B0\u1EDBng n\xE0y."],3:[""," T\xF2a v\u0103n ph\xF2ng \u0111ang x\xE2y s\xE1t \u0111i\u1EC3m b\u1EAFn, l\xEAn cao l\xE0 che m\u1EB7t \u0111\xF4ng b\u1EAFc."]},Id=i=>i[6]&&Pd[i[6]][0]||Ty[i[1]],zh=(i,t,e)=>{let n=Or(i,t),s=n&&typeof n[3]!="string"&&n[3].find(r=>r[0].includes(e));return s?s[1]:99},Ld=(i,t)=>Br.map((e,n)=>[n,Math.max(...t.map(s=>zh(i,s,n)))]).sort((e,n)=>e[1]-n[1]).find(e=>e[1]<99),Iy=i=>{let t=i.vl.map(e=>e[0]).filter(e=>!Td.includes(e));return Br.map((e,n)=>{let s=t.filter(r=>zh(i,r,n)<99);return{i:n,L:s,n:Math.max(0,...s.map(r=>zh(i,r,n)))}}).sort((e,n)=>n.L.length-e.L.length||e.n-n.n)[0]},Dd=i=>!mt.view||(mt.vc.length?mt.vc.every(t=>Or(i,t)):i.vr===2),Ly=["lk","sh","bt"],Nd=i=>{let t=Gs(i);return t&&i.th&&mt.type==="a"?Ly.some(e=>i.p[e]&&Bh(i.p[e])):t?Bh(t):mt.lo==null&&mt.hi==null&&(!i.th||mt.type==="a")},Ud=i=>Nd(i)&&Dd(i),Dy=i=>i.l.filter(([t,e])=>(mt.type==="a"||String(e)===mt.type)&&Ed(t)).length,tc=i=>Fn(i,i%1?1:0),Fr=i=>i?i[1]==="k"?(i[3]===i[4]?"":tc(i[3])+"\u2013")+tc(i[4])+" t\u1EF7":(i[1]==="o"?"":"\u2248")+Fn(i[0])+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1",Fd=i=>{let t=n=>tc(Math.min(...n.map(s=>s[3])))+"\u2013"+tc(Math.max(...n.map(s=>s[4]))),e=[i.p.lk,i.p.bt].filter(Boolean);return[e.length&&[i.nh||"Nh\xE0 \u1EDF",t(e)],i.p.sh&&["Shop",t([i.p.sh])]].filter(Boolean)},wd=i=>mt.type!=="a"&&!i.p[mt.type]&&["lk","sh","bt"].includes(mt.type)!==!!i.th||!!i.th&&mt.type!=="a"&&!i.p[mt.type]&&!!i.p.a,ec=i=>i.th&&mt.type==="a"&&i.p.a?Fd(i).map(t=>t.join(" ")).join(" \xB7 ")+" t\u1EF7":Fr(Gs(i));function kh(){let i=mt.lo,t=mt.hi,e=n=>Fn(n,n%1?1:0);return i==null&&t==null?"":i==null?`d\u01B0\u1EDBi ${e(t)} t\u1EF7`:t==null?`t\u1EEB ${e(i)} t\u1EF7`:`${e(i)}\u2013${e(t)} t\u1EF7`}function Ny(){let i=ce("#amdlg");ce("#amx").onclick=()=>i.close(),i.addEventListener("click",s=>{s.target===i&&i.close()}),i.addEventListener("click",s=>{performance.now()-Bd<450&&(s.stopPropagation(),s.preventDefault())},!0),ce("#amprev").onclick=()=>Nr(Dr-1),ce("#amnext").onclick=()=>Nr(Dr+1),ce("#amsee").onclick=()=>{i.close(),ce("#stage").scrollIntoView({block:"center",behavior:ti?"auto":"smooth"}),mt.amk=Dr,De.mode("am"),De.see(Dr)},Ur("[data-type]").forEach(s=>s.onclick=()=>{mt.type=s.dataset.type,$i()}),Ur("[data-r]").forEach(s=>s.onclick=()=>{let r=s.getAttribute("aria-pressed")==="true",[a,o]=s.dataset.r.split("-");mt.lo=r||!a?null:+a,mt.hi=r||!o?null:+o,ce("#lo").value=mt.lo??"",ce("#hi").value=mt.hi??"",$i()});let t=s=>{let r=parseFloat(String(s).replace(",","."));return r>0?r:null},e=()=>{mt.lo=t(ce("#lo").value),mt.hi=t(ce("#hi").value),mt.lo!=null&&mt.hi!=null&&mt.lo>mt.hi&&([mt.lo,mt.hi]=[mt.hi,mt.lo]),$i()},n;["lo","hi"].forEach(s=>ce("#"+s).oninput=()=>{clearTimeout(n),n=setTimeout(e,350)}),ce("#fview").onchange=s=>{mt.view=s.target.checked,mt.vc=[],$i()},ce("#vcs").innerHTML=Be.vc.map(([s,r,a])=>`<button type="button" class="fc" data-vc="${s}">${ze(a||r)} <small></small></button>`).join(""),Ur("[data-vc]").forEach(s=>s.onclick=()=>{let r=s.dataset.vc;mt.vc=mt.vc.includes(r)?mt.vc.filter(a=>a!==r):[...mt.vc,r],$i()}),ce("#reset").onclick=()=>{mt.type="a",mt.lo=mt.hi=mt.dusk=null,mt.view=!1,mt.vc=[],ce("#lo").value=ce("#hi").value="",ce("#fview").checked=!1,$i(),De&&De.home()},document.addEventListener("click",s=>{let r=s.target.closest("[data-am]");if(r){Nr(+r.dataset.am);return}let a=s.target.closest("[data-toa]");if(a){ce("#amdlg").open&&ce("#amdlg").close(),s.preventDefault(),ka(a.dataset.toa,!0),a.closest(".belowmap")&&ce("#ban-do").scrollIntoView({behavior:ti?"auto":"smooth"});return}let o=s.target.closest("[data-goc]");if(o&&De){De.view(o.dataset.goc);let u=ce("#stage").getBoundingClientRect();(u.top<0||u.bottom>innerHeight)&&ce("#stage").scrollIntoView({block:"center",behavior:ti?"auto":"smooth"});return}let l=s.target.closest("[data-canh]");if(l&&De){l.dataset.tu!==mt.sel&&ka(l.dataset.tu,!1),De.canh(l.dataset.tu,l.dataset.canh);let u=ce("#stage").getBoundingClientRect();(u.top<0||u.bottom>innerHeight)&&ce("#stage").scrollIntoView({block:"center",behavior:ti?"auto":"smooth"});return}let h=s.target.closest("[data-loc]");if(h){mt.view=!0,mt.vc=[h.dataset.loc],ce("#fview").checked=!0,mt.sel&&(mt.sel=null),$i(),De&&De.home(),ce("#ban-do").scrollIntoView({behavior:ti?"auto":"smooth"});return}let c=s.target.closest("[data-settype]");if(c){mt.type=c.dataset.settype,$i();return}let g=s.target.closest("[data-xe]");if(g){Nr(+g.dataset.xe);return}let p=s.target.closest("[data-ask]");if(p){let u=document.querySelector('[name="ghi-chu"]');u&&(u.value="Quan t\xE2m "+(Be.by[p.dataset.ask].th?"":"t\xF2a ")+Be.by[p.dataset.ask].n+(kh()?", t\u1EA7m ti\u1EC1n "+kh():"")+(mt.type!=="a"?", "+Lr[mt.type]:""))}s.target.closest("#pclose")&&(mt.sel=null,Hh(),De&&De.sync(),matchMedia("(max-width: 1000px)").matches&&ce("#stage").scrollIntoView({block:"center",behavior:ti?"auto":"smooth"}))}),ce("#mini").onclick=()=>ce("#panel").scrollIntoView({behavior:ti?"auto":"smooth",block:"start"})}function $i(){Ur("[data-type]").forEach(o=>o.setAttribute("aria-pressed",o.dataset.type===mt.type)),Ur("[data-r]").forEach(o=>{let[l,h]=o.dataset.r.split("-");o.setAttribute("aria-pressed",(l?+l:null)===mt.lo&&(h?+h:null)===mt.hi)});let i=o=>{let l=Gs(o);return l?l[1]==="k"?l[3]:l[0]:99},t=o=>Math.min(...mt.vc.map(l=>Or(o,l)[1]))+(mt.vc.length>1&&Ld(o,mt.vc)?9:0),e=Be.t.filter(Ud).sort((o,l)=>(mt.vc.length?t(l)-t(o):0)||i(o)-i(l));ce("#fvc").hidden=!mt.view,mt.view&&Ur("[data-vc]").forEach(o=>{let l=o.dataset.vc,h=mt.vc.includes(l),c=h?mt.vc:[...mt.vc,l],g=Be.t.filter(p=>Nd(p)&&c.every(u=>Or(p,u))).length;o.setAttribute("aria-pressed",h),o.disabled=!g&&!h,o.lastElementChild.textContent=g});let n=Un(),s=kh();n&&(mt.nk||mt.am)&&De&&De.mode("apt");let r=Be.t.filter(o=>o.p[mt.type]||mt.type==="a");ce("#count").innerHTML=n?`<b>${Me.khu2?bd(e):e.length+"/"+Be.t.length+" t\xF2a"}</b> ph\xF9 h\u1EE3p: ${[s&&Me.gia+" "+Lr[mt.type]+" "+s,mt.vc.length?"nh\xECn ra "+nc(mt.vc.map(Gh)):mt.view&&"c\xF3 m\u1EB7t nh\xECn g\u1EA7n ho\u1EB7c nh\xECn r\xF5 c\u1EA3nh \u0111\u1EB9p"].filter(Boolean).join(", ")}${mt.view&&!mt.vc.length?". Ch\u1ECDn c\u1EA3nh \u1EDF tr\xEAn \u0111\u1EC3 l\u1ECDc k\u1EF9 h\u01A1n, t\xEDnh c\u1EA3 n\u01A1i nh\xECn xa.":""}`:`<b>${bd(Me.khu2?r:Be.t)}</b>, \u0111ang xem ${Me.gia} ${Lr[mt.type]}`;let a="";if(s&&e.length<8){let o=Ey.filter(l=>l!==mt.type).map(l=>[l,Be.t.filter(h=>h.p[l]&&Bh(h.p[l])&&Dd(h)).length]).filter(l=>l[1]);o.length?a=(e.length?"Mu\u1ED1n th\xEAm l\u1EF1a ch\u1ECDn? ":`Kh\xF4ng ${Me.dv} n\xE0o c\xF3 ${Me.gia} ${Lr[mt.type]} ${s}. `)+`V\u1EDBi t\u1EA7m n\xE0y, th\u1EED xem: ${o.map(([l,h])=>`<button type="button" class="lk" data-settype="${l}">${Lr[l]} (${h} ${Me.dv})</button>`).join(" ")}`:e.length||(a="Ch\u01B0a c\xF3 t\xF2a n\xE0o kh\u1EDBp. Anh/Ch\u1ECB n\u1EDBi kho\u1EA3ng gi\xE1 ho\u1EB7c b\u1ECF l\u1ECDc h\u01B0\u1EDBng nh\xECn.")}ce("#hint").innerHTML=a,ce("#hint").hidden=!a,ce("#list").innerHTML=n?e.map(o=>{let l=Gs(o),h=s?Dy(o):0;return`<li><button type="button" data-toa="${o.k}"><b>${ze(o.n)}</b><span class="lp">${ec(o)}</span><small>${ze(Be.z[o.z].e||Be.z[o.z].n)}${s?` \xB7 ${o.l.length?h+" tin rao trong t\u1EA7m":l&&l[1]==="k"?"kho\u1EA3ng tham kh\u1EA3o":"ch\u01B0a c\xF3 tin ri\xEAng"}`:""}</small>${mt.view?`<small class="lv">${ze(Uy(o))}</small>`:""}</button></li>`}).join(""):"",ce("#listbox h2").textContent=`${Me.khu2?"N\u01A1i":"T\xF2a"} ph\xF9 h\u1EE3p, ${mt.vc.length?"nh\xECn g\u1EA7n x\u1EBFp tr\u01B0\u1EDBc":"gi\xE1 t\u1EEB th\u1EA5p \u0111\u1EBFn cao"}`,ce("#listbox").hidden=!n||!e.length,Hh(),De&&De.sync()}function Uy(i){if(mt.vc.length>1){let e=Ld(i,mt.vc);return e?`M\u1EB7t ${Br[e[0]]} th\u1EA5y c\u1EA3 ${mt.vc.length} c\u1EA3nh, ${Vh(e[1])}`:i.th?"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t d\xE3y kh\xE1c nhau":"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t m\u1EB7t kh\xE1c nhau c\u1EE7a t\xF2a"}let t=mt.vc.length&&Or(i,mt.vc[0]);return t?Ad((t[1]?Id(t)+", ":"")+Cd(t)):"Th\u1EA5y "+nc(i.vl.filter(e=>e[1]>1&&!Td.includes(e[0])).map(e=>Gh(e[0])))}function ka(i,t){mt.sel=i,Hh(),De&&(De.sync(),t&&De.fly(i))}function Hh(){let i=ce("#panel"),t=Be.by[mt.sel],e=ce("#mini");if(e.hidden=!t,i.parentNode.classList.toggle("co-toa",!!t),!t){i.innerHTML=ce("#ptpl").innerHTML;return}let n=Be.z[t.z],s=Gs(t);e.innerHTML=`<b>${ze(t.n)}</b> ${ec(t).split(" \xB7 ").map(b=>`<i>${b}</i>`).join(" \xB7 ")} <span>Xem \u01B0u, nh\u01B0\u1EE3c \u0111i\u1EC3m \u2193</span>`;let r=Me.chung(n),a=(b,m)=>{let f=t.p[b];return f?f[1]==="k"?`<tr${b===mt.type?' class="on"':""}><th>${m}</th><td><b>${Fr(f)}</b></td><td><small>${ze(f[5]||"kho\u1EA3ng tham kh\u1EA3o")}</small></td></tr>`:`<tr${b===mt.type?' class="on"':""}><th>${m}</th><td><b>${Fr(f)}</b></td><td>${Fn(f[3])===Fn(f[4])?Fn(f[3]):Fn(f[3])+"\u2013"+Fn(f[4])} t\u1EF7<small>${f[1]==="o"?f[2]+" tin c\u1EE7a t\xF2a":f[2]+" tin "+r}</small></td></tr>`:`<tr><th>${m}</th><td colspan="2">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</td></tr>`},o=(b,m)=>{let f=t.p[b];return f?`<tr${b===mt.type?' class="on"':""}><th>${m}</th><td colspan="2"><b>${Fr(f)}</b><small>${ze(f[5]||"")}</small></td></tr>`:""},l=b=>"<ul>"+b.map(m=>`<li>${ze(m)}</li>`).join("")+"</ul>",h=b=>Math.max(1,Math.round(b*75/1e3/20*60)),c=Object.entries(t.w).sort((b,m)=>b[1]-m[1]).map(([b,m])=>`<li><span>${b}</span><b>${m<=15?`${m} ph\xFAt \u0111i b\u1ED9`:`${h(m)} ph\xFAt \u0111i xe`}</b></li>`).join(""),g=t.th?null:Iy(t),p=g&&g.L.length>1?`M\u1EB7t ${Br[g.i]}, ${Vh(g.n)}, th\u1EA5y c\xF9ng l\xFAc ${ze(nc(g.L.map(Gh)))}.`:"",u=t.p.a&&t.p.a[1]==="o",_=Be.am.map((b,m)=>[m,b.xe&&!b.cho?Od(t,b):1e9]).sort((b,m)=>b[1]-m[1])[0];i.innerHTML=`<div class="ph1"><div><p class="eyebrow">${ze(n.e||n.n)}</p><h2>${ze(t.n)}</h2></div><button type="button" id="pclose" aria-label="\u0110\xF3ng">\xD7</button></div>
  <p class="pmeta">${t.mo?ze(t.mo):`${t.f} t\u1EA7ng${t.u?` \xB7 ${t.u.toLocaleString("vi-VN")} c\u0103n`:""}`} \xB7 ${ze(n.h)}</p>
  ${t.ap?`<p class="warn">${ze(typeof t.ap=="string"?t.ap:"V\u1ECB tr\xED t\xF2a n\xE0y tr\xEAn b\u1EA3n \u0111\u1ED3 l\xE0 g\u1EA7n \u0111\xFAng: t\xE0i li\u1EC7u em c\xF3 ch\u1EC9 r\xF5 l\xF4 \u0111\u1EA5t, ch\u01B0a r\xF5 t\xF2a n\xE0o \u0111\u1EE9ng tr\u01B0\u1EDBc, t\xF2a n\xE0o \u0111\u1EE9ng sau.")}</p>`:""}
  ${t.th?`<table class="ptab ptk"><caption>Kho\u1EA3ng ${Me.gia}</caption><tbody>${Me.HANGTT.map(b=>o(...b)).join("")}</tbody></table>`:`<table class="ptab"><caption>${t.p.a&&t.p.a[1]==="k"?"M\u1EE9c gi\xE1 d\u1EF1 ki\u1EBFn":"Gi\xE1 rao trung b\xECnh"}</caption><tbody>${Me.HANG.map(b=>a(...b)).join("")}</tbody></table>`}
  ${n.gia?`<p class="warn">${ze(n.gia)}</p>`:u||t.th?"":t.p.a?`<p class="warn">D\u1EA5u \u2248: t\xF2a n\xE0y qu\xE1 \xEDt tin rao n\xEAn d\xF9ng s\u1ED1 c\u1EE7a ${r}.</p>`:'<p class="warn">Ch\u1EE7 \u0111\u1EA7u t\u01B0 ch\u01B0a c\xF4ng b\u1ED1 t\xEAn t\xF2a n\xE0y n\xEAn em ch\u01B0a g\u1EAFn gi\xE1.</p>'}
  <h3>${t.th?"V\u1ECB tr\xED":"H\u01B0\u1EDBng nh\xECn"} ${t.vr===2?'<span class="tag2">H\u01B0\u1EDBng \u0111\u1EB9p</span>':""}</h3><p>${ze(t.v)}${t.th?"":` <small>${t.vs==="r"?"Theo ghi ch\xFA trong tin rao.":"Suy t\u1EEB v\u1ECB tr\xED tr\xEAn b\u1EA3n \u0111\u1ED3, ch\u01B0a ki\u1EC3m t\u1EA1i c\u0103n."}</small>`}</p>
  ${t.vl.length?`<h3>C\u1EA3nh nh\xECn th\u1EA5y${t.th?"":", theo m\u1EB7t v\xE0 t\u1EA7ng"}</h3>${p?`<p class="nc">${p}</p>`:""}<ul class="vls">${t.vl.map((b,m)=>`<li><b>${ze(za(b[0])[1])}</b>${b[1]?` <span class="muc m${b[1]}">${Id(b)}</span>`:""}<span class="vx">${ze(Ad(Cd(b)))}.${b[6]?Pd[b[6]][1]:""}${Ql(b[0])&&t.vl.slice(0,m).some(f=>Ql(f[0]))?"":Cy[b[0]]||""}${b[4]?` <button type="button" class="lk" data-canh="${b[0]}" data-tu="${t.k}" aria-label="Xem th\u1EED t\u1EEB ban c\xF4ng: ${ze(za(b[0])[1])}">Xem th\u1EED</button>`:""}</span></li>`).join("")}</ul><p class="tiny">Em t\xEDnh t\u1EEB v\u1ECB tr\xED v\xE0 chi\u1EC1u cao nh\xE0 tr\xEAn b\u1EA3n \u0111\u1ED3, c\xF3 th\u1EC3 l\u1EC7ch v\xE0i t\u1EA7ng. C\xE2y l\u1EDBn ho\u1EB7c nh\xE0 x\xE2y sau c\xF3 th\u1EC3 che b\u1EDBt, n\xEAn l\xEAn \u0111\xFAng c\u0103n \u0111\u1EC3 xem.</p>`:""}
  <h3>V\xEC sao c\xF3 gi\xE1 n\xE0y</h3><p>${ze(n.why)}</p>
  <div class="pc"><div class="pro"><h3>\u01AFu \u0111i\u1EC3m</h3>${l(n.pro)}</div><div class="con"><h3>Nh\u01B0\u1EE3c \u0111i\u1EC3m</h3>${l(n.con)}</div></div>
  <h3>Ch\u1ED7 \u0111\u1EC3 \xF4 t\xF4</h3><p class="oto">${n.xe?ze(n.xe):`${n.ham?`<b>${n.ham} t\u1EA7ng h\u1EA7m.</b>`:"<b>Em ch\u01B0a c\xF3 t\xE0i li\u1EC7u ghi s\u1ED1 t\u1EA7ng h\u1EA7m.</b>"} Nh\xE0 \u0111\u1EC3 xe nhi\u1EC1u t\u1EA7ng g\u1EA7n nh\u1EA5t: <button type="button" class="lk" data-xe="${_[0]}">${ze(Be.am[_[0]].n)}</button>, kho\u1EA3ng ${_[1]} ph\xFAt \u0111i b\u1ED9. ${n.ham===1?"Nh\xE0 c\xF3 \xF4 t\xF4 n\xEAn h\u1ECFi ban qu\u1EA3n l\xFD c\xF2n su\u1EA5t g\u1EEDi th\xE1ng kh\xF4ng, r\u1ED3i m\u1EDBi \u0111\u1EB7t c\u1ECDc.":"Su\u1EA5t g\u1EEDi th\xE1ng v\xE0 m\u1EE9c ph\xED c\u1EA7n h\u1ECFi ban qu\u1EA3n l\xFD t\u1EA1i th\u1EDDi \u0111i\u1EC3m mua."}${n.xeq?" "+ze(n.xeq):""}`}</p>
  <h3>C\u01B0 d\xE2n \u0111\u01B0\u1EE3c d\xF9ng</h3>${l(n.am)}
  <h3>\u0110i l\u1EA1i trong khu</h3><ul class="walk">${c}</ul><p class="tiny">\u01AF\u1EDBc t\xEDnh t\u1EEB b\u1EA3n \u0111\u1ED3: \u0111i b\u1ED9 4,5 km/gi\u1EDD, xe 20 km/gi\u1EDD, ch\u01B0a t\xEDnh th\u1EDDi gian ch\u1EDD thang m\xE1y v\xE0 g\u1EEDi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">H\u1ECFi c\u0103n ${t.th?"":"t\xF2a "}${ze(t.n)}</a>${n.u?`<a class="btn btn-ghost" href="${n.u}">Trang ${ze(n.n)}</a>`:""}</div>`,i.scrollTop=0}var Od=(i,t)=>Math.max(1,Math.round(Math.hypot(i.c[0]-t.x,i.c[1]-t.y)*2.95*1.35/75)),Fy=i=>Be.t.map(t=>[t,Od(t,i)]).sort((t,e)=>t[1]-e[1]).slice(0,4),Dr=0,Bd=-999,zd=".webp?v=2";function Nr(i){Dr=(i+Be.am.length)%Be.am.length;let t=Be.am[Dr],e=ce("#amdlg");ce("#amimg").src=`ti/${t.k}${zd}`,ce("#amimg").alt=t.n,ce("#amname").textContent=t.n,ce("#amkind").textContent={c:"\u1EA2nh ch\u1EE5p",p:"\u1EA2nh ph\u1ED1i c\u1EA3nh",m:"\u1EA2nh minh h\u1ECDa",b:"H\xECnh d\u1EF1ng tr\xEAn b\u1EA3n \u0111\u1ED3 n\xE0y"}[t.l]+(t.ng?" \xB7 "+t.ng:""),ce("#amtext").textContent=t.d,ce("#amnear").innerHTML=Fy(t).map(([n,s])=>`<button type="button" class="fc" data-toa="${n.k}">${ze(n.s||n.n)} <small>${s} ph\xFAt</small></button>`).join(""),ce("#amsee").hidden=!De,e.open||e.showModal(),e.scrollTop=0}async function Oy(){let i=ce("#stage"),t=ce("#gl"),e=ce("#labels"),n=ce("#lines"),s=i.clientWidth<700||matchMedia("(pointer: coarse)").matches,r=new Xl({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,s?1.75:2);r.setPixelRatio(a),r.toneMapping=Ea,r.toneMappingExposure=1.06,r.shadowMap.enabled=!0,r.shadowMap.type=Rs,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let o=new is,l=new Mn(34,1,6,9500);o.fog=new ea(14674150,1100,4700);let h=new va(13624309,9212528,1),c=new ba(16770751,3.6);c.position.set(-560,470,330),c.castShadow=!0;{let P=c.shadow.camera;[P.right,P.top]=Me.bong,P.left=-P.right,P.bottom=-P.top,P.near=50,P.far=1700,c.shadow.mapSize.setScalar(s?2048:4096),c.shadow.bias=-6e-4,c.shadow.normalBias=.9}o.add(h,c);let g=(P,Y,lt=0)=>new H(P-rn,lt,Y-an);await re();let p=await Sd(o,r,Be,s),u={},_=[],b=[],m={},f=vd(),x=new qn(1,1).rotateX(-Math.PI/2),M=new Qe,y=new Cn({color:14042437,side:2,transparent:!0,opacity:.9});for(let P of Be.t){(!m[P.z]||P.th||Fe())&&await re();let Y=m[P.z]||(m[P.z]=P.th?Me.matnha(P,s):await Fh(zs[P.z],P.z==="lop",s)),[lt,Dt,Ft,de,Ue,S]=P.th?await Me.khoinha(P,Be,s):Md(P),F=mn(s,{map:Y.map,roughnessMap:Y.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:Y.dim,emissiveIntensity:0}),rt=mn(s,{vertexColors:!0,roughness:.85,emissive:16755002,emissiveIntensity:0});[[lt,F],[Dt,rt]].forEach(([$,dt])=>{let St=new Ne($,dt);St.castShadow=St.receiveShadow=!0,St.userData.k=P.k,o.add(St),P.th||(_.push(St),b.push(St))});let tt=null;if(P.th){let $=new Ne(Ue,y);$.visible=!1,$.userData.k=P.k,o.add($),_.push($),tt=new Ne(S,y),tt.visible=!1,o.add(tt)}let it=mn(s,{color:zs[P.z][3],vertexColors:!0,roughness:.8,emissive:16755002,emissiveIntensity:0});if(!s&&!P.th){let $=new Pn(f,it,de.length/6);for(let dt=0;dt<de.length;dt+=6)M.position.set(de[dt],de[dt+1],de[dt+2]),M.rotation.y=-de[dt+3]+(de[dt+4]<0?Math.PI:0),M.scale.set(de[dt+5],Yi,.95),M.updateMatrix(),$.setMatrixAt(dt/6,M.matrix);$.receiveShadow=!0,o.add($),b.push($)}let Ot=new Ne(x,new Cn({map:p.halo,transparent:!0,opacity:0,depthWrite:!1,blending:ai,fog:!1}));Ot.position.set(P.c[0]-rn,.9,P.c[1]-an),Ot.scale.set(78,1,78),Ot.renderOrder=5,Ot.visible=!1,o.add(Ot);let Wt=document.createElement("button");Wt.type="button",Wt.className="gtag",Wt.tabIndex=-1,Wt.dataset.toa=P.k,e.appendChild(Wt),u[P.k]={t:P,m:F,top:rt,bm:it,bc:new fe(zs[P.z][3]),halo:Ot,fx:Y,e:Wt,vien:tt,a:g(P.c[0],P.c[1],Ft+7),hy:Ft,cur:0,dim:0,w:0}}await re();let A=new Ne(new ma(24,28,48),y);A.rotation.x=-Math.PI/2,A.visible=!1,o.add(A);let w=!1,d=Me.marks($n).map(([P,Y,lt,Dt=3,Ft=0])=>{let de=document.createElement("span");return de.className="mk",de.textContent=P,e.appendChild(de),{e:de,n:P,k:Ft,a:g(Y,lt,Dt)}}),v={e:document.createElement("span"),n:"",k:3,a:new H};v.e.className="mk mkc",e.appendChild(v.e),d.push(v);let U=ce("#cap"),C=null,k=null,W=(()=>{let P=[],Y=[],lt=new fe,Dt=52;[[-27,27,4,16761946],[-10,39,-6,16738908],[8,30,6,7326719],[25,37,-3,16770976],[0,21,9,13208575]].forEach(([Ue,S,F,rt],tt)=>{let it=9+tt%3*2.4;for(let Ot=0;Ot<Dt;Ot++){let Wt=1-2*(Ot+.5)/Dt,$=Ot*2.39996,dt=Math.sqrt(1-Wt*Wt);for(let St=3;St<10;St++){let Ht=St/9;P.push(Ue+Math.cos($)*dt*it*Ht,S+Wt*it*Ht-Ht*Ht*2,F+Math.sin($)*dt*it*Ht),lt.set(rt).multiplyScalar(.2+Ht*.8),Y.push(lt.r,lt.g,lt.b)}}});let Ft=new $e;Ft.setAttribute("position",new Re(P,3)),Ft.setAttribute("color",new Re(Y,3));let de=new zi(Ft,new Mi({size:2.1,map:p.halo,vertexColors:!0,transparent:!0,depthWrite:!1,blending:ai,fog:!1}));return de.visible=!1,de.frustumCulled=!1,de.renderOrder=6,o.add(de),de})();await re();let N=Be.am.map((P,Y)=>{let lt=document.createElement("button");return lt.type="button",lt.className="am",lt.tabIndex=-1,lt.innerHTML=`<img src="ti/${P.k}-nho${zd}" width="228" height="152" alt="" decoding="async"><span>${ze(P.n)}</span>`,lt.onclick=()=>Nr(Y),e.appendChild(lt),{e:lt,q:P,a:g(P.x,P.y,P.h)}}),G=Be.env.nk.filter(P=>P[6]).map(P=>{let Y=document.createElement("span");return Y.className="nk nk-"+({ten:"s",bad:"s",bas:"s",foot:"s",gym:"s",pool:"w",poolr:"w",pond:"w",splash:"w",jap:"g",yoga:"g",play:"k",gard:"g",lawn:"g",gazebo:"g",petal:"g",bbq:"k"}[P[0]]||"p"),Y.textContent=P[6],e.appendChild(Y),{e:Y,z:Me.nkz[P[7]]||P[7],a:g(P[1],P[2],{light:13,clock:15,eiffel:13}[P[0]]||3.5)}}),X=Be.am.map((P,Y)=>({q:P,i:Y})).filter(P=>P.q.xe).map(({q:P,i:Y})=>{let lt=document.createElement("button");return lt.type="button",lt.className=P.cho?"xe cho":"xe",lt.tabIndex=-1,lt.innerHTML=`<b>P</b><span>${ze(P.n)}</span>`,lt.setAttribute("aria-label",P.n),lt.title=P.n,lt.onclick=()=>Nr(Y),e.appendChild(lt),{e:lt,q:P,a:g(P.x,P.y,P.h)}});await re();let B=new Zl(l,t);t.style.touchAction="pan-y";let Q=0;t.addEventListener("touchend",()=>{Q=0}),t.addEventListener("touchmove",P=>{if(P.touches.length<2||(P.cancelable&&P.preventDefault(),!C))return;let[Y,lt]=P.touches,Dt=Math.hypot(Y.clientX-lt.clientX,Y.clientY-lt.clientY);Q&&qt(Q/Dt),Q=Dt},{passive:!1}),t.addEventListener("pointercancel",()=>{Lt=null,B.enableDamping=!1,B.update(),B.enableDamping=!ti}),B.enableDamping=!ti,B.dampingFactor=s?.09:.12;let st=B.rotateSpeed=s?.75:1;B.maxPolarAngle=1.5,B.minPolarAngle=.12,B.minDistance=130,B.maxDistance=1900,B.enableZoom=!0,B.zoomSpeed=.9;let z=!1;t.addEventListener("pointerdown",()=>{z=!0}),i.addEventListener("pointerleave",P=>{P.pointerType==="mouse"&&(z=!1)}),t.addEventListener("wheel",P=>{let Y=z||P.ctrlKey;C&&Y&&(P.preventDefault(),qt(P.deltaY>0?1.07:.93)),(C||!Y)&&P.stopImmediatePropagation()},{capture:!0,passive:!1});let j=0,J=0,ht=0,Pt=0,et=!0,pt=0,ft=null,It=0,Et=()=>{let[P,Y,lt]=Me.nha(J<700,J/ht),Dt=g(...Y);return[Dt.clone().add(new H(...lt).multiplyScalar(P)),Dt]},Bt=[130,1.5],ee=P=>{[B.minDistance,B.maxPolarAngle]=P},q=P=>{P!==l.fov&&(l.fov=P,l.updateProjectionMatrix())},O=[0,0],nt=-1,yt=()=>{B.rotateSpeed=-l.fov/250},qt=P=>{q(Math.max(16,Math.min(72,l.fov*P))),yt(),et=!0},$t=P=>{l.near=P,l.updateProjectionMatrix()},Qt=()=>{let P=B.target.clone().sub(l.position).setLength(.1);B.target.copy(l.position).add(P),B.minDistance=.09,B.maxDistance=.11,B.minPolarAngle=.5,B.maxPolarAngle=2.1,[B.minAzimuthAngle,B.maxAzimuthAngle]=O,B.enablePan=!1,yt(),$t(1.5),et=!0},he=()=>{if(B.maxDistance>1)return;let P=B.target.clone().sub(l.position).setLength(150);B.target.copy(l.position).add(P),B.maxDistance=1900,B.minPolarAngle=.12,B.minAzimuthAngle=-1/0,B.maxAzimuthAngle=1/0,B.enablePan=!0,B.rotateSpeed=st,$t(6)},ve=()=>{let P=B.target.clone().sub(l.position).normalize(),[Y,lt]=O,Dt=(Y+lt)/2,Ft=Math.atan2(-P.x,-P.z)-Dt,de=Dt+Math.atan2(Math.sin(Ft),Math.cos(Ft)),Ue=Math.hypot(P.x,P.z);(de+nt*.2<Y||de+nt*.2>lt)&&(nt=-nt);let S=Math.max(Y,Math.min(lt,de+nt*Math.PI/4));ye(l.position.clone(),l.position.clone().add(new H(-Math.sin(S)*Ue,P.y,-Math.cos(S)*Ue).multiplyScalar(150)),l.fov,Se)},Se=[20,2.1],ye=(P,Y,lt=34,Dt)=>{if(he(),Dt||(C=null),Dt=Dt||Bt,ti){ee(Dt),q(lt),l.position.copy(P),B.target.copy(Y),B.update(),Dt===Se&&Qt(),et=!0;return}Dt[0]<B.minDistance&&ee(Dt),ft={t0:performance.now(),a:l.position.clone(),b:P,c:B.target.clone(),d:Y,f:[l.fov,lt],l:Dt},et=!0},bt=()=>{let P=i.getBoundingClientRect();if(!P.width)return;let Y=!J;J=P.width,ht=P.height;let lt=innerWidth>1e3&&ce(".qc-dock")?.getBoundingClientRect();if(Pt=lt&&lt.width?Math.max(0,P.right-lt.left+8):0,r.setSize(J,ht,!1),l.aspect=J/ht,l.updateProjectionMatrix(),Y){let[Dt,Ft]=Et();l.position.copy(Dt),B.target.copy(Ft),B.update()}et=!0};new ResizeObserver(bt).observe(i),bt(),B.addEventListener("change",()=>{et=!0;let P=B.target,[Y,lt]=Me.gh;P.x=Math.max(-Y,Math.min(Y,P.x)),P.z=Math.max(-lt,Math.min(lt,P.z))}),B.addEventListener("start",()=>{if(C){ft&&(l.position.copy(ft.b),B.target.copy(ft.d),q(ft.f[1]),ft=null,Qt());return}ft=null,D=!1}),B.addEventListener("end",()=>{let P=At[Gt];P&&(Math.hypot(B.target.x-P.a.x,B.target.z-P.a.z)>P.r*1.7+20||l.position.distanceTo(B.target)>760)&&(Gt=null,et=!0)}),s&&e.classList.add("touch");let Ut=P=>{if(!s)return null;let Y=t.getBoundingClientRect(),lt=P.clientX-Y.left,Dt=P.clientY-Y.top,Ft=null;for(let de of me)if(de.e.onclick||de.e.dataset.toa){let Ue=de.x-5,S=de.y-5;if(lt>=Ue&&lt<=Ue+de.w+10&&Dt>=S&&Dt<=S+de.h+10){let F=Math.hypot(lt-de.x-de.w/2,Dt-de.y-de.h/2);(!Ft||F<Ft.d)&&(Ft={e:de.e,d:F})}}return Ft&&Ft.e},L=new vr,Tt=new jt,Lt=null,Xt=P=>{let Y=t.getBoundingClientRect();Tt.set((P.clientX-Y.left)/Y.width*2-1,-(P.clientY-Y.top)/Y.height*2+1),L.setFromCamera(Tt,l);let lt=L.intersectObjects(_)[0];return lt&&lt.object.userData.k};t.addEventListener("pointerdown",P=>Lt=[P.clientX,P.clientY]),t.addEventListener("pointerup",P=>{if(Lt&&Math.hypot(P.clientX-Lt[0],P.clientY-Lt[1])<(s?10:6)){let Y=Ut(P);if(Y){Bd=performance.now(),Y.click(),Lt=null;return}let lt=Xt(P);lt&&ka(lt,!1)}Lt=null}),t.addEventListener("pointermove",P=>{P.pointerType==="mouse"&&!P.buttons&&(t.style.cursor=Xt(P)?"pointer":"grab")});let xt=P=>{if(C){qt(P);return}let Y=l.position.clone().sub(B.target).multiplyScalar(P),lt=Y.length();Y.setLength(Math.max(B.minDistance,Math.min(B.maxDistance,lt))),D=!1,ye(B.target.clone().add(Y),B.target.clone())};ce("#zin").onclick=()=>xt(.7),ce("#zout").onclick=()=>xt(1.4),ce("#rot").onclick=()=>{if(C){ft||ve();return}let P=l.position.clone().sub(B.target).applyAxisAngle(new H(0,1,0),Math.PI/4);D=!1,ye(B.target.clone().add(P),B.target.clone())},ce("#capx").onclick=()=>De.fly(k),ce("#sun").onclick=()=>{let P=!ks();gt=!1,mt.dusk=P===Un()?null:P,De&&De.sync()},ce("#apt").onclick=()=>De.mode("apt"),ce("#amb").onclick=()=>{mt.amk=null,De.mode("am")},ce("#nkb").onclick=()=>De.mode("nk"),ce("#home").onclick=()=>{Gt=null,D=!1,kt();let[P,Y]=Et();ye(P,Y)},await re();let vt=new fe(14411240),Nt=new fe(1780560),Kt=new fe(16768948),R=new fe(10335487),E=new fe(14083829),V=new fe(7637172),wt=new fe(16777215),ut=new fe(5988224),Mt=new fe(16767428),At={};Object.values(u).forEach(P=>{(At[P.t.z]||(At[P.t.z]={z:P.t.z,L:[],a:new H})).L.push(P)}),Object.values(At).forEach(P=>{P.L.forEach(lt=>P.a.add(lt.a)),P.a.divideScalar(P.L.length),P.r=Math.max(26,...P.L.map(lt=>Math.hypot(lt.a.x-P.a.x,lt.a.z-P.a.z)+(lt.t.r||12))),P.hy=Math.max(...P.L.map(lt=>lt.hy)),P.a.y=P.hy+7;let Y=P.e=document.createElement("button");Y.type="button",Y.className="gz",Y.tabIndex=-1,e.appendChild(Y),Y.onclick=()=>{if(P.L[0].t.th&&!mt.nk){Gt=P.z,ka(P.L[0].t.k,!0);return}Gt=P.z;let lt=at(mt.nk||mt.am?1.15:.8).setLength(mt.nk?Math.min(J<700?480:340,Math.max(150,P.r*(J<700?5.4:3.9))):J<700?600:500),Dt=P.a.clone();Dt.y=mt.nk?0:20,ye(Dt.clone().add(lt),Dt)}});let at=P=>{let Y=l.position.clone().sub(B.target),lt=Math.hypot(Y.x,Y.z)||1;return Y.y=Math.max(Y.y,lt*P),Y},gt=!1,kt=()=>{gt&&(gt=!1,mt.dusk=null,De.sync())},Gt=null,D=!1,_t=(P,Y)=>P.flatMap(lt=>Y.map(Dt=>[Dt,lt])).sort((lt,Dt)=>Math.hypot(lt[0],lt[1]*1.2)-Math.hypot(Dt[0],Dt[1]*1.2)),Ct=[[0,6],[0,24],[0,42],[0,60]],Vt=_t([-26,-14,-5,4,14,24,34],[0,-14,14,-26,26,-38,38]),te=_t([6,28,50,72,94,116],[0,-40,40,-80,80]),Zt=[];for(let P of[6,24,42,60,80,105,130])for(let Y of[0,-35,35,-65,65,-95,95])Zt.push([Y,P]);for(let P of[-14,-36])for(let Y of[-60,60,-95,95])Zt.push([Y,P]);Zt.sort((P,Y)=>Math.hypot(P[0],P[1])-Math.hypot(Y[0],Y[1]));for(let P of[-140,140,-185,185])for(let Y of[0,30,60,-30])Zt.push([P,Y]);for(let P of[-16,-38,-60])for(let Y of[0,30,-30,55,-55,80,-80,110,-110])Zt.push([Y,P]);for(let P of[-90,-115,-140])for(let Y of[0,45,-45,90,-90])Zt.push([Y,P]);let me=[],Rt=(P,Y,lt,Dt,Ft,de,Ue,S)=>{P.style.transform=`translate3d(${Y.toFixed(1)}px,${lt.toFixed(1)}px,0)`,me.push({e:P,x:Y,y:lt,a:Dt,dx:Y-Ft,dy:lt-de,w:Ue,h:S})},pe=(P,Y)=>{P._v!==Y&&(P._v=Y,P.style.visibility=Y?"visible":"hidden")},oe=new H;function se(){for(let P of me){oe.copy(P.a).project(l),P.x=(oe.x+1)/2*J+P.dx,P.y=(1-oe.y)/2*ht+P.dy;let Y=oe.z<1&&P.x>-P.w*.5&&P.x<J-P.w*.5&&P.y>(J<700?58:0)&&P.y<ht-8;pe(P.e,Y),Y&&(P.e.style.transform=`translate3d(${P.x.toFixed(1)}px,${P.y.toFixed(1)}px,0)`)}}let Te=Me.land,Xe=ce(".mctl").offsetWidth+22;function fn(){me.length=0;let P="",Y=new H,lt=[[0,0,J<=700?J:Xe,62]],Dt=($,dt,St,Ht)=>lt.some(ne=>$<ne[2]&&St>ne[0]&&dt<ne[3]&&Ht>ne[1])?!1:(lt.push([$,dt,St,Ht]),!0),Ft=()=>{let $=J<700,dt=$?40:58,St=$?26:34,Ht=$?76:96,ne=$?23:27,zt=mt.amk==null?N:[N[mt.amk],...N.filter((ot,Z)=>Z!==mt.amk)],T=[];for(let ot of zt){if(ot.on=!1,!mt.am){pe(ot.e,!1);continue}Y.copy(ot.a).project(l);let Z=(Y.x+1)/2*J,Yt=(1-Y.y)/2*ht;if(Y.z>1||Z<14||Z>J-14||Yt<60||Yt>ht-6){pe(ot.e,!1);continue}T.push([ot,Z,Yt])}let I=(ot,Z,Yt,Jt)=>{let ue=Jt===1?Ht:Jt===2?St:14,le=Jt===1?dt+7:Jt===2?St+6:7,ie=Jt===1?le+ne:Jt===2?le:14;return Jt===1&&(Z<ue/2||Z>J-ue/2||Yt+ne>ht)||Jt<3&&!Te.includes(ot.q.k)&&T.some(([ge,Ie,Ee])=>ge!==ot&&Ie>Z-ue/2-6&&Ie<Z+ue/2+6&&Ee>Yt-le-6&&Ee<Yt-le+ie+6)||!Dt(Z-ue/2-2,Yt-le-2,Z+ue/2+2,Yt-le+ie+1)?!1:(ot.on=!0,ot.lv=Jt,ot.e.dataset.lv=Jt,Rt(ot.e,Z-ue/2,Yt-le,ot.a,Z,Yt,ue,ie),pe(ot.e,!0),!0)};T.filter(([ot,Z,Yt])=>!I(ot,Z,Yt,1)).filter(([ot,Z,Yt])=>!I(ot,Z,Yt,2)).forEach(([ot,Z,Yt])=>[[0,0],[18,0],[-18,0],[0,18],[0,-18],[30,14],[-30,14]].some(([Jt,ue])=>I(ot,Z+Jt,Yt+ue,3))||pe(ot.e,!1))},de=[];for(let $ of X){if(D||mt.am){pe($.e,!1);continue}$.ws||($.ws=[0,1].map(zt=>($.e.classList.toggle("gon",!zt),$.e.offsetWidth)),$.k=1),Y.copy($.a).project(l);let dt=(Y.x+1)/2*J,St=(1-Y.y)/2*ht,Ht=$.ws[0]/2+1,ne=Y.z<1&&dt>Ht&&dt<J-Ht&&St>84&&St<ht+4?[4,16,30].find(zt=>Dt(dt-Ht,St-zt-22,dt+Ht,St-zt)):0;ne?de.push([$,dt,St,ne,lt[lt.length-1]]):pe($.e,!1)}let Ue=J>=700||l.position.distanceTo(B.target)<620;for(let[$,dt,St,Ht,ne]of de){let zt=$.ws[1]/2+1,T=Ue&&dt>zt&&dt<J-zt&&!lt.some(I=>I!==ne&&dt-zt<I[2]&&dt+zt>I[0]&&St-Ht-22<I[3]&&St-Ht>I[1])?1:0;T&&(ne[0]=dt-zt,ne[2]=dt+zt),$.k!==T&&($.k=T,$.e.classList.toggle("gon",!T)),Rt($.e,dt-$.ws[T]/2,St-Ht-22,$.a,dt,St,$.ws[T],22),pe($.e,!0)}mt.am&&Ft();let S=l.position.distanceTo(B.target)>(J<700?760:660),F=Object.values(u).filter($=>$.on).length,rt=Object.values(At);for(let $ of rt)$.on=!1;let tt=()=>{if(S)for(let $ of rt.filter(dt=>(!Un()||dt.n)&&!wd(dt.L[0].t)).map(dt=>(Y.copy(dt.a).project(l),dt.sy=-Y.y,dt)).sort((dt,St)=>dt.sy-St.sy)){Y.copy($.a).project(l);let dt=(Y.x+1)/2*J,St=(1-Y.y)/2*ht;if(Y.z>1||dt<0||dt>J||St<0||St>ht)continue;let Ht=!1;for(let[ne,zt]of Zt){if(J<700&&Math.abs(ne)>130)continue;let T=Math.max($.w/2+3,Math.min(J-$.w/2-3-Pt,dt+ne));if(St-zt-$.h>1&&St-zt<ht-4&&Dt(T-$.w/2-3,St-zt-$.h-1,T+$.w/2+3,St-zt+1)&&(Ht=!0,$.on=!0,Rt($.e,T-$.w/2,St-zt-$.h,$.a,dt,St,$.w,$.h),(zt>0||zt<=-90)&&(P+=`M${T.toFixed(1)} ${(zt>0?St-zt:St-zt-$.h).toFixed(1)}L${dt.toFixed(1)} ${(St+6).toFixed(1)}`)),Ht)break}}},it=()=>{let $=G.filter(St=>{let Ht=!Gt||St.z===Gt;return Ht||pe(St.e,!1),Ht}),dt=l.position.distanceTo(B.target);for(let St of $){let Ht=!1;if(mt.nk&&dt<(J<700?560:640)){let ne=St.w||(St.w=St.e.offsetWidth),zt=19;Y.copy(St.a).project(l);let T=(Y.x+1)/2*J,I=(1-Y.y)/2*ht;if(Y.z<1&&T>ne/2&&T<J-ne/2&&I>60&&I<ht-4){for(let K of[4,16,28])if(Dt(T-ne/2-1,I-K-zt,T+ne/2+1,I-K)){Ht=!0,Rt(St.e,T-ne/2,I-K-zt,St.a,T,I,ne,zt);break}}}pe(St.e,Ht)}},Ot=!0;J<700&&Ot&&tt(),mt.nk&&it();let Wt=Object.values(u).map($=>(Y.copy($.a).project(l),{o:$,x:(Y.x+1)/2*J,y:(1-Y.y)/2*ht,z:Y.z,pr:($.t.k===mt.sel?100:0)+($.on&&Un()?10:0)+($.t.z===Gt?5:0)+($.t.vr===2?.3:0)-Y.z})).sort(($,dt)=>dt.pr-$.pr);for(let $ of Wt){let{o:dt}=$,St=dt.t.k===mt.sel,Ht=(S||mt.nk||Gt&&dt.t.z!==Gt&&!Un())&&!St,ne=(Ht?dt.wm:dt.w)||60,zt=St?32:Ht?16:21,T=!1,I=0,K=0,ct=!D&&!(S&&!St&&(!Un()||F>12))&&!(mt.am&&!St)&&!(mt.nk&&!St&&(S||Gt&&dt.t.z!==Gt))&&$.z<1&&$.x>ne/2&&$.x<J-ne/2&&$.y>40&&$.y<ht+10;if(dt.e.classList.toggle("nm",Ht),dt.e.classList.toggle("gt-cur",!S&&!mt.nk&&dt.t.z===Gt),ct&&!(Un()&&!dt.on&&!St)&&!((wd(dt.t)||S&&dt.t.th)&&!St))for([K,I]of Ht?Vt:dt.t.z===Gt?te:Ct){let ot=$.x+K;if(ot>ne/2&&ot<J-ne/2&&$.y-I-zt>1&&Dt(ot-ne/2-1,$.y-I-zt,ot+ne/2+1,$.y-I)){T=!0;break}}pe(dt.e,T),T&&(Rt(dt.e,$.x+K-ne/2,$.y-I-zt,dt.a,$.x,$.y,ne,zt),I>0&&(P+=`M${($.x+K).toFixed(1)} ${($.y-I-2).toFixed(1)}L${$.x.toFixed(1)} ${$.y.toFixed(1)}`))}J>=700&&Ot&&tt(),mt.nk||it(),mt.am||Ft();for(let $ of rt)pe($.e,$.on);n.setAttribute("d",P),U.hidden=!D||!C;for(let $ of d){if(D?$.k!==D:$.k===3||S&&!$.k||N.some(zt=>zt.on&&zt.q.n.includes($.n))){pe($.e,!1);continue}Y.copy($.a).project(l);let dt=(Y.x+1)/2*J,St=(1-Y.y)/2*ht,Ht=$.w||($.w=$.e.offsetWidth),ne=Y.z<1&&dt>Ht/2&&dt<J-Ht/2&&St>20&&St<ht-10&&Dt(dt-Ht/2,St-9,dt+Ht/2,St+9);pe($.e,ne),ne&&Rt($.e,dt-Ht/2,St-9,$.a,dt,St,Ht,18)}}function Vs(){let P=pt;o.fog.color.copy(vt).lerp(Nt,P),c.color.copy(Kt).lerp(R,P),c.intensity=4.1-P*3.2,h.color.copy(E).lerp(V,P),h.intensity=s?1.75-P*.75:.8+P*.05,o.environmentIntensity=.55-P*.3,o.environment=P>.5?p.e2:p.e1;let Y=!Un();p.night.forEach(([lt,Dt,Ft,de])=>{lt[Dt]=Ft+(de-Ft)*P});for(let lt of Object.values(u)){let Dt=lt.cur>.02,Ft=lt.t.k===mt.sel;lt.m.emissiveMap=Dt||Y?lt.fx.lit:lt.fx.dim,lt.m.emissiveIntensity=Dt?Math.max(P*.8,lt.cur*(.5+P*1.5)):P*(Y?.8:.4),lt.top.emissiveIntensity=lt.cur*.3,lt.m.color.copy(wt).lerp(ut,lt.dim),Ft&&!Dt&&lt.m.color.copy(Mt),lt.top.color.copy(lt.m.color),lt.bm.color.copy(lt.bc).multiply(lt.m.color),lt.bm.emissiveIntensity=Dt?lt.cur*.3:0,lt.halo.visible=Dt&&!lt.t.th,lt.halo.material.opacity=lt.cur*.85}}let Zi=!s&&!ti,Hs=0,xs=!0,An=!1,Rn=0,Ji=0,Ki=0,ui=0,On=0,Zn=null,Pi=!1;new IntersectionObserver(P=>{let Y=P[P.length-1];xs=Y.isIntersecting,document.body.classList.toggle("xem-bd",Y.intersectionRatio>.5)},{threshold:[0,.02,.5,.55]}).observe(i);function fi(P){if(requestAnimationFrame(fi),!xs)return;let Y=Math.min(.05,(P-It)/1e3||.016);if(It=P,ft){let S=Math.min(1,(P-ft.t0)/700),F=1-Math.pow(1-S,3);if(l.position.lerpVectors(ft.a,ft.b,F),B.target.lerpVectors(ft.c,ft.d,F),q(ft.f[0]+(ft.f[1]-ft.f[0])*F),S>=1){let rt=ft.l;ee(rt),ft=null,rt===Se&&Qt()}et=!0}B.update();let lt=Un()?1:0,Dt=(S,F)=>ti||Math.abs(S-F)<.01?F:S+(F-S)*Math.min(1,Y*7),Ft=Dt(pt,ks()?1:0);Ft!==pt&&(pt=Ft,et=!0);let de=Dt(j,mt.nk?1:0);if(de!==j){j=de;let S=1-j*.93;b.forEach(F=>F.scale.y=S);for(let F of Object.values(u))F.a.y=F.hy*S+7-j*4;for(let F of Object.values(At))F.a.y=F.hy*S+7;(!s||j===0||j===1)&&(r.shadowMap.needsUpdate=!0),et=!0}for(let S of Object.values(u)){let F=Dt(S.cur,lt&&S.on?1:0),rt=Dt(S.dim,lt&&!S.on?1:0);(F!==S.cur||rt!==S.dim)&&(S.cur=F,S.dim=rt,et=!0)}if(!et&&An&&P-Rn>140&&(An=!1,e.classList.remove("mv"),fn()),!et){On=0,ui=0,Zi&&P-Hs>50&&!Lh()&&(Hs=P,p.water.offset.set(P*6e-6,P*4e-6),r.render(o,l));return}et=!1;let Ue=P-Rn<500;if(Rn=P,Vs(),W.visible=Ql(C)&&ks(),A.visible=w&&!C,r.render(o,l),Ue&&(ui++,On+=Math.min(120,P-Ki),ui>=14)){let S=On/ui,F=rt=>{a=rt,r.setPixelRatio(rt),r.setSize(J,ht,!1),r.render(o,l)};ui=On=0,Zn&&S>Zn[0]*.88?(F(Zn[1]),Pi=!0):!Pi&&S>23&&a>1?(Zn=[S,a],F(Math.max(1,a-(S>40?.5:.25)))):Zn=null}Ki=P,Ue&&!An&&(An=!0,e.classList.add("mv")),An&&P-Ji<330?se():(Ji=P,fn())}{let P=new Set;o.traverse(Y=>{let lt=Y.material;if(lt)for(let Dt of["map","emissiveMap"])lt[Dt]&&P.add(lt[Dt])}),Object.values(m).forEach(Y=>P.add(Y.lit));for(let Y of P)r.initTexture(Y),await re()}t.addEventListener("webglcontextrestored",()=>{r.shadowMap.needsUpdate=!0,et=!0});{let P=Object.values(u);P.forEach(Y=>Y.halo.visible=!Y.t.th),A.visible=!0;{let Y=new Set,lt=[];o.traverse(Dt=>{Dt.material&&!Y.has(Dt.material)&&(Y.add(Dt.material),lt.push(Dt))});for(let Dt of lt)r.compile(Dt,l,o),Fe()&&await re()}await Promise.race([r.compileAsync(o,l),new Promise(Y=>setTimeout(Y,5e3))]);{let Y=l.clone(),lt=[];Y.layers.set(1);for(let Dt of[h,c])Dt.layers.enable(1);for(o.traverseVisible(Dt=>{Dt.geometry&&lt.push(Dt)}),await re(),r.setScissorTest(!0),r.setScissor(0,0,1,1);lt.length;){let Dt=lt.splice(0,5).map(Ft=>[Ft,Ft.frustumCulled]);for(let[Ft]of Dt)Ft.layers.enable(1),Ft.frustumCulled=!1;r.shadowMap.needsUpdate=!0,r.render(o,Y);for(let[Ft,de]of Dt)Ft.layers.disable(1),Ft.frustumCulled=de;Fe()&&await re()}r.setScissorTest(!1),r.shadowMap.needsUpdate=!0}P.forEach(Y=>Y.halo.visible=!1),A.visible=!1}return requestAnimationFrame(fi),typeof THU<"u"&&THU&&(window.__m={cam(P,Y,lt,Dt,Ft,de){mt.dusk=de,De.sync();let Ue=g(P,Y);ye(Ue.clone().add(new H(Math.sin(Ft)*Math.cos(Dt),Math.sin(Dt),Math.cos(Ft)*Math.cos(Dt)).multiplyScalar(lt)),Ue)}}),{sync(){let P=ks(),Y=ce("#sun");i.classList.toggle("dusk",P),Y.setAttribute("aria-pressed",P),Y.setAttribute("aria-label",P?"T\u1EAFt \u0111\xE8n, v\u1EC1 c\u1EA3nh ban ng\xE0y":"L\xEAn \u0111\xE8n, xem c\u1EA3nh ban \u0111\xEAm"),Y.querySelector("span").textContent=P?"T\u1EAFt \u0111\xE8n":"L\xEAn \u0111\xE8n";for(let Ft of Object.values(u))Ft.on=Ud(Ft.t),Ft.e.innerHTML=`<b>${ze(Ft.t.s||Ft.t.n)}</b><s>${ze(Ft.t.s||Ft.t.k)}</s> <i>${ec(Ft.t)}</i>`,Ft.e.className="gtag"+(Un()&&Ft.on?" lit":"")+(Ft.t.k===mt.sel?" sel":""),Ft.e.setAttribute("aria-label",`${Ft.t.n}, ${ec(Ft.t)}`);let lt=Object.values(u);lt.forEach(Ft=>{Ft.w=Ft.e.offsetWidth}),lt.forEach(Ft=>Ft.e.classList.add("nm")),lt.forEach(Ft=>{Ft.wm=Ft.e.offsetWidth}),lt.forEach(Ft=>Ft.e.classList.remove("nm"));for(let Ft of Object.values(At)){let de=Un()?Ft.L.filter(Wt=>Wt.on):Ft.L,Ue=de.map(Wt=>Gs(Wt.t)).filter(Boolean),S=Ue.map(Wt=>Wt[0]),F=Math.min(...S),rt=Math.max(...S),tt=Ue.length&&Ue.every(Wt=>Wt[1]!=="o")?"\u2248":"";Ft.n=de.length;let it=Ft.L[0].t,Ot=it.th&&mt.type==="a"&&it.p.a;Ft.e.className="gz"+(Un()?" lit":"")+(Ot?" hai":""),Ft.e.innerHTML=Ot?`<i><u style="background:${zs[Ft.z][4]}"></u>${ze(Me.ten(Be.z[Ft.z].n,J<700))}</i><b>${Fd(it).map((Wt,$,dt)=>`<span>${Wt[0]} ${Wt[1]}${$===dt.length-1?" t\u1EF7":""}</span>`).join("")}</b>`:`<u style="background:${zs[Ft.z][4]}"></u><i>${ze(Me.ten(Be.z[Ft.z].n,J<700))}</i><b>${Ft.L[0].t.th?Fr(Gs(Ft.L[0].t)):Ue.length&&Ue.every(Wt=>Wt[1]==="k")?Fr(["","k",0,Math.min(...Ue.map(Wt=>Wt[3])),Math.max(...Ue.map(Wt=>Wt[4]))]):Ue.length?tt+(Fn(F)===Fn(rt)?Fn(F):Fn(F)+"\u2013"+Fn(rt))+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1"}</b>${Un()&&!Ft.L[0].t.th?`<small>${de.length} t\xF2a</small>`:""}`}for(let Ft of Object.values(At))Ft.w=Ft.e.offsetWidth,Ft.h=Ft.e.offsetHeight;let Dt=u[mt.sel];w=!!Dt&&!Dt.t.th,Dt&&A.position.set(Dt.a.x,2,Dt.a.z);for(let Ft of Object.values(u))Ft.vien&&(Ft.vien.visible=Ft===Dt);et=!0},view(P){if((mt.am||mt.nk)&&De.mode("apt"),Gt=null,D=!1,P==="ecopark"){let Ft=u[Me.toaEco],de=g(...$n),Ue=de.sub(Ft.a).setY(0).normalize(),S=new H(Ft.a.x,Ft.hy*.86,Ft.a.z).addScaledVector(Ue,30),F=S.clone().addScaledVector(Ue,150);F.y-=13,ks()||(mt.dusk=gt=!0,De.sync()),ye(S,F),D=2;return}kt();let Y=Me.goc[P];if(!Y){De.home();return}let[lt,Dt]=Y.map(Ft=>g(...Ft));J<700&&(lt=Dt.clone().add(lt.sub(Dt).multiplyScalar(1.25))),ye(lt,Dt),D=1,et=!0},canh(P,Y){let lt=Be.by[P],Dt=lt&&Or(lt,Y),Ft=Dt&&Dt[4];if(!Ft)return;let[de,Ue,S,F,rt,tt]=Ft,it=Ql(Y),Ot=Py[Y]||0,Wt=it||Y==="eco",[,$,dt]=za(Y);(mt.am||mt.nk)&&De.mode("apt"),Gt=null,(Wt?!ks():ks()&&(gt||mt.dusk===null))&&(mt.dusk=Wt,gt=!0,De.sync());let St=g(de,Ue,(6+(S-2)*3.25)/2.95),Ht=g(rt,tt,it?38+Ot:2),ne=Ht.clone().sub(St).setY(0).normalize();St.addScaledVector(ne,1.5);let zt=Math.atan2(-ne.x,-ne.z),T=_.filter(ct=>ct.userData.k===P).map(ct=>new Ne(ct.geometry,ct.material)),I=new vr;I.far=9;let K=ct=>(I.set(St,new H(-Math.sin(ct),0,-Math.cos(ct))),!I.intersectObjects(T).length);if(O=[-1,1].map(ct=>{let ot=.12;for(;ot<2.6&&K(zt+ct*ot);)ot+=.12;return zt+ct*(ot-.12)}),Y==="eco"){let[ct,ot]=Me.gh,Z=150;do Ht.copy(St).addScaledVector(ne,Z);while((Math.abs(Ht.x)>ct||Math.abs(Ht.z)>ot)&&(Z-=15)>30);Ht.y=St.y-Z*.07}nt=-1,k=P,ye(St,Ht,J<ht*1.1?62:50,Se),C=Y,D=Y==="eco"?2:3,v.e.textContent=(dt||$)+Rd(Dt[2]),v.w=0,v.a.copy(g(rt,tt,it?51+Ot+Math.hypot(Ht.x-St.x,Ht.z-St.z)*.036:Y==="song"?17:8)),W.position.copy(g(rt,tt,Ot)),U.firstChild.textContent=`\u0110\u1EE9ng \u1EDF t\u1EA7ng ${S}, m\u1EB7t ${Br[F]}, t\xF2a ${lt.s||lt.n}.${it?" Ph\xE1o hoa v\u1EBD minh h\u1ECDa.":""} K\xE9o \u0111\u1EC3 nh\xECn quanh.`},fly(P){D=!1,kt();let Y=u[P],lt=(C?at(.62):l.position.clone().sub(B.target)).setLength(Y.t.r?Math.max(J<700?420:330,Y.t.r*(J<700?4.6:3.1)):J<700?420:380);Y.t.r&&lt.copy(at(.75).setLength(lt.length()));let Dt=Y.a.clone();Dt.y=mt.nk?0:Y.a.y*.5,ye(Dt.clone().add(lt),Dt)},mode(P){mt.am=P==="am",mt.nk=P==="nk",[["#apt",P==="apt"],["#amb",mt.am],["#nkb",mt.nk]].forEach(([Y,lt])=>ce(Y).setAttribute("aria-pressed",lt)),e.classList.toggle("noi",mt.nk),e.classList.toggle("amon",mt.am);for(let Y of Object.values(u).filter(lt=>!lt.t.th))for(let[lt,Dt]of[[Y.m,.34],[Y.top,.5],[Y.bm,.12]])lt.transparent=mt.am,lt.opacity=mt.am?Dt:1,lt.needsUpdate=!0;if(r.shadowMap.needsUpdate=!0,De.sync(),mt.am&&!Gt&&mt.amk==null&&l.position.distanceTo(B.target)>700){let Y=g(...Me.tam.am[J<700?0:1]);ye(Y.clone().add(at(1.05).setLength(J<700?1640:1180)),Y)}if(mt.nk){D=!1;let Y=l.position.distanceTo(B.target)>700,lt=Y?g(...Me.tam.nk[J<700?0:1]):B.target.clone();lt.y=0;let Dt=at(1.15);Y?Dt.setLength(J<700?900:700):C&&Dt.setLength(J<700?480:340),ye(lt.clone().add(Dt),lt)}},home(){Gt=null,D=!1,gt=!1;let[P,Y]=Et();ye(P,Y)},see(P){D=!1;let Y=N[P],lt=l.position.clone().sub(B.target);lt.y=Math.max(lt.y,lt.length()*.55),lt.setLength(J<700?470:430),ye(Y.a.clone().add(lt),Y.a.clone())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
