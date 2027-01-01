(()=>{var as={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},au=0,Ec=1,ou=2;var bs=1,lu=2,pr=3,ls=0,ln=1,nn=2,Es=0,mr=1,Ei=2,wc=3,Tc=4,cu=5;var ws=100,hu=101,uu=102,du=103,fu=104,pu=200,mu=201,gu=202,_u=203,Ac=204,Rc=205,xu=206,yu=207,vu=208,Mu=209,Su=210,bu=211,Eu=212,wu=213,Tu=214,oo=0,lo=1,co=2,js=3,ho=4,uo=5,fo=6,po=7,Ho=0,Au=1,Ru=2,wi=0,Cc=1,Pc=2,Ic=3,pa=4,Lc=5,Dc=6,Nc=7;var Uc=300,zi=301,cs=302,ma=303,ga=304,Qs=1e3,_i=1001,mo=1002,Je=1003,Wo=1004;var Fc=1005;var Cn=1006,Cu=1007;var Ts=1008;var Un=1009,Oc=1010,Bc=1011,gr=1012,Xo=1013,oi=1014,Ln=1015,li=1016,qo=1017,Yo=1018,As=1020,zc=35902,kc=35899,Gc=1021,Vc=1022,ci=1023,yi=1026,Ti=1027,$o=1028,Zo=1029,hs=1030,Jo=1031;var Ko=1033,_a=33776,xa=33777,ya=33778,va=33779,jo=35840,Qo=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,al=37489,Ma=37490,ol=37491,ll=37808,cl=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,_l=37817,xl=37818,yl=37819,vl=37820,Ml=37821,Sl=36492,bl=36494,El=36495,wl=36283,Tl=36284,Sa=36285,Al=36286;var Br=2300,go=2301,ro=2302,dc=2303,fc=2400,pc=2401,mc=2402;var Pu=3200;var ba=0,Iu=1,ki="",mn="srgb",zr="srgb-linear",kr="linear",Be="srgb";var ao=7680;var Lu=519,Du=512,Nu=513,Uu=514,Hc=515,Fu=516,Ou=517,Wc=518,Xc=519,Bu=35044;var qc="300 es",ti=2e3,tr=2001;function Jd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kd.Float16Array=Float16Array);function jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){let i=Gr("canvas");return i.style.display="block",i}var vh={},er=null;function Yc(...i){let t="THREE."+i.shift();er?er("log",t,...i):console.log(t,...i)}function ku(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function me(...i){i=ku(i);let t="THREE."+i.shift();if(er)er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function pe(...i){i=ku(i);let t="THREE."+i.shift();if(er)er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xi(...i){let t=i.join(" ");t in vh||(vh[t]=!0,me(...i))}function Gu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vu={[oo]:oo,[co]:fo,[ho]:ho,[js]:uo,[lo]:lo,[fo]:co,[po]:po,[uo]:js},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,Nr=Math.PI/180,nr=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function $c(i,t){return(i%t+t)%t}function Qd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function tf(i,t,e){return i!==t?(e-i)/(t-i):0}function Ur(i,t,e){return(1-e)*i+e*t}function ef(i,t,e,n){return Ur(i,t,1-Math.exp(-e*n))}function nf(i,t=1){return t-Math.abs($c(i,t*2)-t)}function sf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function af(i,t){return i+Math.floor(Math.random()*(t-i+1))}function of(i,t){return i+Math.random()*(t-i)}function lf(i){return i*(.5-Math.random())}function cf(i){i!==void 0&&(Mh=i);let t=Mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hf(i){return i*Nr}function uf(i){return i*nr}function df(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ff(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),p=r((t-n)/2),d=a((t-n)/2),m=r((n-t)/2),u=a((n-t)/2);switch(s){case"XYX":i.set(o*c,l*p,l*d,o*h);break;case"YZY":i.set(l*d,o*c,l*p,o*h);break;case"ZXZ":i.set(l*p,l*d,o*c,o*h);break;case"XZX":i.set(o*c,l*u,l*m,o*h);break;case"YXY":i.set(l*m,o*c,l*u,o*h);break;case"ZYZ":i.set(l*u,l*m,o*c,o*h);break;default:me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Rl={DEG2RAD:Nr,RAD2DEG:nr,generateUUID:Rs,clamp:Ee,euclideanModulo:$c,mapLinear:Qd,inverseLerp:tf,lerp:Ur,damp:ef,pingpong:nf,smoothstep:sf,smootherstep:rf,randInt:af,randFloat:of,randFloatSpread:lf,seededRandom:cf,degToRad:hf,radToDeg:uf,isPowerOfTwo:df,ceilPowerOfTwo:ff,floorPowerOfTwo:Ea,setQuaternionFromProperEuler:pf,normalize:Wu,denormalize:Hu},Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],p=n[s+3],d=r[a+0],m=r[a+1],u=r[a+2],b=r[a+3];if(p!==b||l!==d||h!==m||c!==u){let g=l*d+h*m+c*u+p*b;g<0&&(d=-d,m=-m,u=-u,b=-b,g=-g);let _=1-o;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);_=Math.sin(_*v)/E,o=Math.sin(o*v)/E,l=l*_+d*o,h=h*_+m*o,c=c*_+u*o,p=p*_+b*o}else{l=l*_+d*o,h=h*_+m*o,c=c*_+u*o,p=p*_+b*o;let v=1/Math.sqrt(l*l+h*h+c*c+p*p);l*=v,h*=v,c*=v,p*=v}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],p=r[a],d=r[a+1],m=r[a+2],u=r[a+3];return t[e]=o*u+c*p+l*m-h*d,t[e+1]=l*u+c*d+h*p-o*m,t[e+2]=h*u+c*m+o*d-l*p,t[e+3]=c*u-o*p-l*d-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),p=o(r/2),d=l(n/2),m=l(s/2),u=l(r/2);switch(a){case"XYZ":this._x=d*c*p+h*m*u,this._y=h*m*p-d*c*u,this._z=h*c*u+d*m*p,this._w=h*c*p-d*m*u;break;case"YXZ":this._x=d*c*p+h*m*u,this._y=h*m*p-d*c*u,this._z=h*c*u-d*m*p,this._w=h*c*p+d*m*u;break;case"ZXY":this._x=d*c*p-h*m*u,this._y=h*m*p+d*c*u,this._z=h*c*u+d*m*p,this._w=h*c*p-d*m*u;break;case"ZYX":this._x=d*c*p-h*m*u,this._y=h*m*p+d*c*u,this._z=h*c*u-d*m*p,this._w=h*c*p+d*m*u;break;case"YZX":this._x=d*c*p+h*m*u,this._y=h*m*p+d*c*u,this._z=h*c*u-d*m*p,this._w=h*c*p-d*m*u;break;case"XZY":this._x=d*c*p-h*m*u,this._y=h*m*p-d*c*u,this._z=h*c*u+d*m*p,this._w=h*c*p+d*m*u;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],p=e[10],d=n+o+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(c-l)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(c-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+c)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*h+a*p-o*c,this.y=n+l*c+o*h-r*p,this.z=s+l*p+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new V,Sh=new Hn,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],p=n[7],d=n[2],m=n[5],u=n[8],b=s[0],g=s[3],_=s[6],v=s[1],E=s[4],M=s[7],C=s[2],x=s[5],f=s[8];return r[0]=a*b+o*v+l*C,r[3]=a*g+o*E+l*x,r[6]=a*_+o*M+l*f,r[1]=h*b+c*v+p*C,r[4]=h*g+c*E+p*x,r[7]=h*_+c*M+p*f,r[2]=d*b+m*v+u*C,r[5]=d*g+m*E+u*x,r[8]=d*_+m*M+u*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=c*a-o*h,d=o*l-c*r,m=h*r-a*l,u=e*p+n*d+s*m;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/u;return t[0]=p*b,t[1]=(s*h-c*n)*b,t[2]=(o*n-s*a)*b,t[3]=d*b,t[4]=(c*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=m*b,t[7]=(n*l-h*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vl=new xe,bh=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mf(){let i={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Be&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zr]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:bh,fromXYZ:Eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:bh,fromXYZ:Eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var Le=mf();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,_o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=Gr("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gf=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hl(s[a].image)):r.push(Hl(s[a]))}else r=Hl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var _f=0,Wl=new V,Pn=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=Cn,a=Ts,o=ci,l=Un,h=i.DEFAULT_ANISOTROPY,c=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Rs(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qs:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qs:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Uc;Pn.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],p=l[8],d=l[1],m=l[5],u=l[9],b=l[2],g=l[6],_=l[10];if(Math.abs(c-d)<.01&&Math.abs(p-b)<.01&&Math.abs(u-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(p+b)<.1&&Math.abs(u+g)<.1&&Math.abs(h+m+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,M=(m+1)/2,C=(_+1)/2,x=(c+d)/4,f=(p+b)/4,w=(u+g)/4;return E>M&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=x/n,r=f/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=x/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=f/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-u)*(g-u)+(p-b)*(p-b)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(g-u)/v,this.y=(p-b)/v,this.z=(d-c)/v,this.w=Math.acos((h+m+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xo=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ze=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,h,c,p,d,m,u,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,p,d,m,u,b,g)}set(t,e,n,s,r,a,o,l,h,c,p,d,m,u,b,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=h,_[6]=c,_[10]=p,_[14]=d,_[3]=m,_[7]=u,_[11]=b,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=a*c,m=a*p,u=o*c,b=o*p;e[0]=l*c,e[4]=-l*p,e[8]=h,e[1]=m+u*h,e[5]=d-b*h,e[9]=-o*l,e[2]=b-d*h,e[6]=u+m*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*c,m=l*p,u=h*c,b=h*p;e[0]=d+b*o,e[4]=u*o-m,e[8]=a*h,e[1]=a*p,e[5]=a*c,e[9]=-o,e[2]=m*o-u,e[6]=b+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*c,m=l*p,u=h*c,b=h*p;e[0]=d-b*o,e[4]=-a*p,e[8]=u+m*o,e[1]=m+u*o,e[5]=a*c,e[9]=b-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*c,m=a*p,u=o*c,b=o*p;e[0]=l*c,e[4]=u*h-m,e[8]=d*h+b,e[1]=l*p,e[5]=b*h+d,e[9]=m*h-u,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*h,u=o*l,b=o*h;e[0]=l*c,e[4]=b-d*p,e[8]=u*p+m,e[1]=p,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=m*p+u,e[10]=d-b*p}else if(t.order==="XZY"){let d=a*l,m=a*h,u=o*l,b=o*h;e[0]=l*c,e[4]=-p,e[8]=h*c,e[1]=d*p+b,e[5]=a*c,e[9]=m*p-u,e[2]=u*p-m,e[6]=o*c,e[10]=b*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xf,t,yf)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Yi.crossVectors(n,zn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Yi.crossVectors(n,zn)),Yi.normalize(),Ca.crossVectors(zn,Yi),s[0]=Yi.x,s[4]=Ca.x,s[8]=zn.x,s[1]=Yi.y,s[5]=Ca.y,s[9]=zn.y,s[2]=Yi.z,s[6]=Ca.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],p=n[5],d=n[9],m=n[13],u=n[2],b=n[6],g=n[10],_=n[14],v=n[3],E=n[7],M=n[11],C=n[15],x=s[0],f=s[4],w=s[8],F=s[12],T=s[1],k=s[5],Y=s[9],I=s[13],z=s[2],H=s[6],it=s[10],G=s[14],ot=s[3],W=s[7],X=s[11],ft=s[15];return r[0]=a*x+o*T+l*z+h*ot,r[4]=a*f+o*k+l*H+h*W,r[8]=a*w+o*Y+l*it+h*X,r[12]=a*F+o*I+l*G+h*ft,r[1]=c*x+p*T+d*z+m*ot,r[5]=c*f+p*k+d*H+m*W,r[9]=c*w+p*Y+d*it+m*X,r[13]=c*F+p*I+d*G+m*ft,r[2]=u*x+b*T+g*z+_*ot,r[6]=u*f+b*k+g*H+_*W,r[10]=u*w+b*Y+g*it+_*X,r[14]=u*F+b*I+g*G+_*ft,r[3]=v*x+E*T+M*z+C*ot,r[7]=v*f+E*k+M*H+C*W,r[11]=v*w+E*Y+M*it+C*X,r[15]=v*F+E*I+M*G+C*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],p=t[6],d=t[10],m=t[14],u=t[3],b=t[7],g=t[11],_=t[15],v=l*m-h*d,E=o*m-h*p,M=o*d-l*p,C=a*m-h*c,x=a*d-l*c,f=a*p-o*c;return e*(b*v-g*E+_*M)-n*(u*v-g*C+_*x)+s*(u*E-b*C+_*f)-r*(u*M-b*x+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=t[9],d=t[10],m=t[11],u=t[12],b=t[13],g=t[14],_=t[15],v=e*o-n*a,E=e*l-s*a,M=e*h-r*a,C=n*l-s*o,x=n*h-r*o,f=s*h-r*l,w=c*b-p*u,F=c*g-d*u,T=c*_-m*u,k=p*g-d*b,Y=p*_-m*b,I=d*_-m*g,z=v*I-E*Y+M*k+C*T-x*F+f*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(o*I-l*Y+h*k)*H,t[1]=(s*Y-n*I-r*k)*H,t[2]=(b*f-g*x+_*C)*H,t[3]=(d*x-p*f-m*C)*H,t[4]=(l*T-a*I-h*F)*H,t[5]=(e*I-s*T+r*F)*H,t[6]=(g*M-u*f-_*E)*H,t[7]=(c*f-d*M+m*E)*H,t[8]=(a*Y-o*T+h*w)*H,t[9]=(n*T-e*Y-r*w)*H,t[10]=(u*x-b*M+_*v)*H,t[11]=(p*M-c*x-m*v)*H,t[12]=(o*F-a*k-l*w)*H,t[13]=(e*k-n*F+s*w)*H,t[14]=(b*E-u*C-g*v)*H,t[15]=(c*C-p*E+d*v)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,p=o+o,d=r*h,m=r*c,u=r*p,b=a*c,g=a*p,_=o*p,v=l*h,E=l*c,M=l*p,C=n.x,x=n.y,f=n.z;return s[0]=(1-(b+_))*C,s[1]=(m+M)*C,s[2]=(u-E)*C,s[3]=0,s[4]=(m-M)*x,s[5]=(1-(d+_))*x,s[6]=(g+v)*x,s[7]=0,s[8]=(u+E)*f,s[9]=(g-v)*f,s[10]=(1-(d+b))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let h=1/a,c=1/o,p=1/l;return ni.elements[0]*=h,ni.elements[1]*=h,ni.elements[2]*=h,ni.elements[4]*=c,ni.elements[5]*=c,ni.elements[6]*=c,ni.elements[8]*=p,ni.elements[9]*=p,ni.elements[10]*=p,e.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ti,l=!1){let h=this.elements,c=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),u,b;if(l)u=r/(a-r),b=a*r/(a-r);else if(o===ti)u=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===tr)u=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=p,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=b,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ti,l=!1){let h=this.elements,c=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),u,b;if(l)u=1/(a-r),b=a/(a-r);else if(o===ti)u=-2/(a-r),b=-(a+r)/(a-r);else if(o===tr)u=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=p,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=u,h[14]=b,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new V,ni=new ze,xf=new V(0,0,0),yf=new V(1,1,1),Yi=new V,Ca=new V,zn=new V,wh=new ze,Th=new Hn,vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],p=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vf=0,Ah=new V,Bs=new Hn,Ii=new ze,Pa=new V,Ar=new V,Mf=new V,Sf=new Hn,Rh=new V(1,0,0),Ch=new V(0,1,0),Ph=new V(0,0,1),Ih={type:"added"},bf={type:"removed"},zs={type:"childadded",child:null},Xl={type:"childremoved",child:null},ql=!0,Yl=!0,en=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new vi,n=new Hn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new xe}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=ql,this.matrixWorldAutoUpdate=Yl,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Ph,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pa.copy(t):Pa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Ar,Pa,this.up):Ii.lookAt(Pa,Ar,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ii),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ih),zs.child=t,this.dispatchEvent(zs),zs.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bf),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ih),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,Mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let p=l[h];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),p=a(t.shapes),d=a(t.skeletons),m=a(t.animations),u=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),u.length>0&&(n.nodes=u)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl=t}};en.DEFAULT_UP=new V(0,1,0);var _s=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ef={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,n),_=this._getHandJoint(h,b);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let c=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],d=c.position.distanceTo(p.position),m=.02,u=.005;h.inputState.pinching&&d>m+u?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=m-u&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ef)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _s;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},ds={h:0,s:0,l:0};function $l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=$c(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$l(a,r,t+1/3),this.g=$l(a,r,t),this.b=$l(a,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=Xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return Le.workingToColorSpace(yn.copy(this),t),Math.round(Ee(yn.r*255,0,255))*65536+Math.round(Ee(yn.g*255,0,255))*256+Math.round(Ee(yn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let p=a-o;switch(h=c<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=mn){Le.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(ds),ii.s===0&&(ii.h=ds.h),ds.s===0&&(ds.h=ii.h);let n=Ur(ii.h,ds.h,e),s=Ur(ii.s,ds.s,e),r=Ur(ii.l,ds.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new se;se.NAMES=Xu;var Hr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ki=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new V,Li=new V,Zl=new V,Di=new V,ks=new V,Gs=new V,Lh=new V,Jl=new V,Kl=new V,jl=new V,Ql=new We,tc=new We,ec=new We,Wr=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Li.subVectors(n,e),Zl.subVectors(t,e);let a=si.dot(si),o=si.dot(Li),l=si.dot(Zl),h=Li.dot(Li),c=Li.dot(Zl),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,m=(h*l-o*c)*d,u=(a*c-o*l)*d;return r.set(1-m-u,u,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ql.setScalar(0),tc.setScalar(0),ec.setScalar(0),Ql.fromBufferAttribute(t,e),tc.fromBufferAttribute(t,n),ec.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ql,r.x),a.addScaledVector(tc,r.y),a.addScaledVector(ec,r.z),a}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Li.subVectors(t,e),si.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),si.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ks.subVectors(s,n),Gs.subVectors(r,n),Jl.subVectors(t,n);let l=ks.dot(Jl),h=Gs.dot(Jl);if(l<=0&&h<=0)return e.copy(n);Kl.subVectors(t,s);let c=ks.dot(Kl),p=Gs.dot(Kl);if(c>=0&&p<=c)return e.copy(s);let d=l*p-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(ks,a);jl.subVectors(t,r);let m=ks.dot(jl),u=Gs.dot(jl);if(u>=0&&m<=u)return e.copy(r);let b=m*h-l*u;if(b<=0&&h>=0&&u<=0)return o=h/(h-u),e.copy(n).addScaledVector(Gs,o);let g=c*u-m*p;if(g<=0&&p-c>=0&&m-u>=0)return Lh.subVectors(r,s),o=(p-c)/(p-c+(m-u)),e.copy(s).addScaledVector(Lh,o);let _=1/(g+b+d);return a=b*_,o=d*_,e.copy(n).addScaledVector(ks,a).addScaledVector(Gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rr),La.subVectors(this.max,Rr),Vs.subVectors(t.a,Rr),Hs.subVectors(t.b,Rr),Ws.subVectors(t.c,Rr),!nc(wf,Vs,Hs,Ws,La)))return!1;$i.subVectors(Hs,Vs),Zi.subVectors(Ws,Hs),fs.subVectors(Vs,Ws);let e=[0,-$i.z,$i.y,0,-Zi.z,Zi.y,0,-fs.z,fs.y,$i.z,0,-$i.x,Zi.z,0,-Zi.x,fs.z,0,-fs.x,-$i.y,$i.x,0,-Zi.y,Zi.x,0,-fs.y,fs.x,0];return nc(e,Vs,Hs,Ws,La)?(Da.crossVectors($i,Zi),e=[Da.x,Da.y,Da.z],nc(e,Vs,Hs,Ws,La)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new V,new V,new V,new V,new V,new V,new V,new V],ri=new V,Ia=new Mi,Vs=new V,Hs=new V,Ws=new V,$i=new V,Zi=new V,fs=new V,Rr=new V,La=new V,Da=new V,ps=new V,wf=[1,0,0,0,1,0,0,0,1];function nc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),h=e.dot(ps),c=n.dot(ps);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var rn=new V,Na=new Gt,Tf=0,Vn=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?Zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Na.fromBufferAttribute(this,e),Na.applyMatrix3(t),this.setXY(e,Na.x,Na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wu(t,this.array)}};var ar=class extends Vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var or=class extends Vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends Vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Af=new Mi,Cr=new V,ic=new V,Oi=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Af.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(ic)),this.expandByPoint(Cr.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rf=0,Qn=new ze,sc=new en,Xs=new V,kn=new Mi,Pr=new Mi,mi=new V,Ua=new V,Fa=new V,Qe=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?or:ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return sc.lookAt(t),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ua.addVectors(this.boundingBox.min,kn.min),Fa.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Ua),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ua.addVectors(kn.min,Pr.min),Fa.addVectors(kn.max,Pr.max),kn.expandByPoint(Ua),kn.expandByPoint(Fa)):(kn.expandByPoint(Pr.min),kn.expandByPoint(Pr.max))}kn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)mi.fromBufferAttribute(o,h),l&&(Xs.fromBufferAttribute(t,h),mi.add(Xs)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new V,l[F]=new V;let c=new V,p=new V,d=new V,m=new Gt,u=new Gt,b=new Gt,g=new V,_=new V;function v(F,T,k){h[F]=h[T]=h[k]=1,c.fromBufferAttribute(n,F),p.fromBufferAttribute(n,T),d.fromBufferAttribute(n,k),m.fromBufferAttribute(r,F),u.fromBufferAttribute(r,T),b.fromBufferAttribute(r,k),p.sub(c),d.sub(c),u.sub(m),b.sub(m);let Y=1/(u.x*b.y-b.x*u.y);isFinite(Y)&&(g.copy(p).multiplyScalar(b.y).addScaledVector(d,-u.y).multiplyScalar(Y),_.copy(d).multiplyScalar(u.x).addScaledVector(p,-b.x).multiplyScalar(Y),o[F].add(g),o[T].add(g),o[k].add(g),l[F].add(_),l[T].add(_),l[k].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,T=E.length;F<T;++F){let k=E[F],Y=k.start,I=k.count;for(let z=Y,H=Math.min(t.count,Y+I);z<H;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new V,C=new V,x=new V,f=new V;function w(F){x.fromBufferAttribute(s,F),f.copy(x);let T=o[F];M.copy(T),M.sub(x.multiplyScalar(x.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),C.crossVectors(f,T);let Y=C.dot(l[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,Y)}for(let F=0,T=n.count;F<T;++F)h[F]&&w(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,h=new V,c=new V,p=new V;if(t)for(let d=0,m=t.count;d<m;d+=3){let u=t.getX(d+0),b=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,g),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),o.fromBufferAttribute(n,u),l.fromBufferAttribute(n,b),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,p=o.normalized,d=new h.constructor(l.length*c),m=0,u=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?m=l[b]*o.data.stride+o.offset:m=l[b]*c;for(let _=0;_<c;_++)d[u++]=h[m++]}return new Vn(d,c,p)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,p=h.length;c<p;c++){let d=h[c],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let p=0,d=h.length;p<d;p++){let m=h[p];c.push(m.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],p=r[h];for(let d=0,m=p.length;d<m;d++)c.push(p[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rc=new V,Cf=new V,Pf=new xe,Gn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rc.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pf.getNormalMatrix(t),s=this.coplanarPoint(rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},If=0,Si=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=mr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Rc,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new V,ac=new V,Oa=new V,Ba=new V,ji=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ac.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),Ba.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Oa),o=Ba.dot(this.direction),l=-Ba.dot(Oa),h=Ba.lengthSq(),c=Math.abs(1-a*a),p,d,m,u;if(c>0)if(p=a*l-o,d=a*o-l,u=r*c,p>=0)if(d>=-u)if(d<=u){let b=1/c;p*=b,d*=b,m=p*(p+a*d+2*o)+d*(a*p+d+2*l)+h}else d=r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+h;else d=-r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+h;else d<=-u?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+h):d<=u?(p=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+h):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+h);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ac).addScaledVector(Oa,d),m}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(o=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,p=t.x-a.x,d=t.y-a.y,m=t.z-a.z,u=e.x-a.x,b=e.y-a.y,g=e.z-a.z,_=n.x-a.x,v=n.y-a.y,E=n.z-a.z,M=Math.abs(l),C=Math.abs(h),x=Math.abs(c),f,w,F,T,k,Y,I,z,H,it,G,ot;if(M>=C&&M>=x?(F=l,Y=p,H=u,ot=_,l>=0?(f=h,w=c,T=d,k=m,I=b,z=g,it=v,G=E):(f=c,w=h,T=m,k=d,I=g,z=b,it=E,G=v)):C>=x?(F=h,Y=d,H=b,ot=v,h>=0?(f=c,w=l,T=m,k=p,I=g,z=u,it=E,G=_):(f=l,w=c,T=p,k=m,I=u,z=g,it=_,G=E)):(F=c,Y=m,H=g,ot=E,c>=0?(f=l,w=h,T=p,k=d,I=u,z=b,it=_,G=v):(f=h,w=l,T=d,k=p,I=b,z=u,it=v,G=_)),F===0)return null;let W=f/F,X=w/F,ft=1/F,ut=T-W*Y,Dt=k-X*Y,tt=I-W*H,xt=z-X*H,Ft=it-W*ot,Ot=G-X*ot,bt=Ft*xt-Ot*tt,jt=ut*Ot-Dt*Ft,J=tt*Dt-xt*ut;if(s){if(bt<0||jt<0||J<0)return null}else if((bt<0||jt<0||J<0)&&(bt>0||jt>0||J>0))return null;let O=bt+jt+J;if(O===0)return null;let at=ft*(bt*Y+jt*H+J*ot);return(O>0?at<0:at>0)?null:this.at(at/O,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dh=new ze,ms=new ji,za=new Oi,Nh=new V,ka=new V,Ga=new V,Va=new V,Uh=new V,Fh=new V,Oh=new V,Ha=new Gt,Wa=new Gt,Xa=new Gt,oc=new We,qa=new We,Bh=new V,Ya=new V,Ie=class extends en{constructor(t=new Qe,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){qa.setScalar(0);for(let h=0,c=a.length;h<c;h++){let p=l[h];p!==0&&(oc.fromBufferAttribute(a[h],e),o?qa.addScaledVector(oc,p):qa.addScaledVector(oc.sub(n),p))}n.add(qa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(za.containsPoint(ms.origin)===!1&&(ms.intersectSphere(za,Nh)===null||ms.origin.distanceToSquared(Nh)>(t.far-t.near)**2))&&(Dh.copy(r).invert(),ms.copy(t.ray).applyMatrix4(Dh),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,p=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,b=d.length;u<b;u++){let g=d[u],_=a[g.materialIndex],v=Math.max(g.start,m.start),E=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let M=v,C=E;M<C;M+=3){let x=o.getX(M),f=o.getX(M+1),w=o.getX(M+2);s=$a(this,_,t,n,h,c,p,x,f,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let g=u,_=b;g<_;g+=3){let v=o.getX(g),E=o.getX(g+1),M=o.getX(g+2);s=$a(this,a,t,n,h,c,p,v,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,b=d.length;u<b;u++){let g=d[u],_=a[g.materialIndex],v=Math.max(g.start,m.start),E=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let M=v,C=E;M<C;M+=3){let x=M,f=M+1,w=M+2;s=$a(this,_,t,n,h,c,p,x,f,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let g=u,_=b;g<_;g+=3){let v=g,E=g+1,M=g+2;s=$a(this,a,t,n,h,c,p,v,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Lf(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ls,o),l===null)return null;Ya.copy(o),Ya.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Ya);return h<e.near||h>e.far?null:{distance:h,point:Ya.clone(),object:i}}function $a(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,ka),i.getVertexAttribute("position",l,Ga),i.getVertexAttribute("position",h,Va);let c=Lf(i,t,e,n,ka,Ga,Va,Bh);if(c){let p=new V;Wr.getBarycoord(Bh,ka,Ga,Va,p),s&&(i.getVertexAttribute("uv",o,Ha),i.getVertexAttribute("uv",l,Wa),i.getVertexAttribute("uv",h,Xa),c.uv=new Gt().addScaledVector(Ha,p.x).addScaledVector(Wa,p.y).addScaledVector(Xa,p.z)),r&&(i.getVertexAttribute("uv1",o,Ha),i.getVertexAttribute("uv1",l,Wa),i.getVertexAttribute("uv1",h,Xa),c.uv1=new Gt().addScaledVector(Ha,p.x).addScaledVector(Wa,p.y).addScaledVector(Xa,p.z)),a&&(i.getVertexAttribute("normal",o,Uh),i.getVertexAttribute("normal",l,Fh),i.getVertexAttribute("normal",h,Oh),c.normal=new V().addScaledVector(Uh,p.x).addScaledVector(Fh,p.y).addScaledVector(Oh,p.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new V,materialIndex:0};Wr.getNormal(ka,Ga,Va,d.normal),c.face=d,c.barycoord=p}return c}var Xr=class extends Pn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=Je,c=Je,p,d){super(null,a,o,l,h,c,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends Vn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new ze,zh=new ze,Za=[],kh=new Mi,Df=new ze,Ir=new Ie,Lr=new Oi,Xn=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Df)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),kh.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(kh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Lr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),zh.multiplyMatrices(n,qs),Ir.matrixWorld=zh,Ir.raycast(t,Za);for(let a=0,o=Za.length;a<o;a++){let l=Za[a];l.instanceId=r,l.object=this,e.push(l)}Za.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,$o,Ln));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new Oi,Nf=new Gt(.5,.5),Ja=new V,Qi=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],p=r[5],d=r[6],m=r[7],u=r[8],b=r[9],g=r[10],_=r[11],v=r[12],E=r[13],M=r[14],C=r[15];if(s[0].setComponents(h-a,m-c,_-u,C-v).normalize(),s[1].setComponents(h+a,m+c,_+u,C+v).normalize(),s[2].setComponents(h+o,m+p,_+b,C+E).normalize(),s[3].setComponents(h-o,m-p,_-b,C-E).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(h-l,m-d,_-g,C-M).normalize();else if(s[4].setComponents(h-l,m-d,_-g,C-M).normalize(),e===ti)s[5].setComponents(h+l,m+d,_+g,C+M).normalize();else if(e===tr)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Nf.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gh=new ze,vo=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(Gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ts=class extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vh=new ze,gc=new ji,Ka=new Oi,ja=new V,xs=class extends en{constructor(t=new Qe,e=new ts){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;Vh.copy(s).invert(),gc.copy(t.ray).applyMatrix4(Vh);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let u=d,b=m;u<b;u++){let g=h.getX(u);ja.fromBufferAttribute(p,g),Hh(ja,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let u=d,b=m;u<b;u++)ja.fromBufferAttribute(p,u),Hh(ja,u,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hh(i,t,e,n,s,r,a){let o=gc.distanceSqToPoint(i);if(o<e){let l=new V;gc.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var qr=class extends Pn{constructor(t=[],e=zi,n,s,r,a,o,l,h,c){super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},es=class extends Pn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends Pn{constructor(t,e,n=oi,s,r,a,o=Je,l=Je,h,c=yi,p=1){if(c!==yi&&c!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yr=class extends Bi{constructor(t,e=oi,n=zi,s,r,a=Je,o=Je,l,h=yi){let c={width:t,height:t,depth:1},p=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,l,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$r=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ns=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],p=[],d=0,m=0;u("z","y","x",-1,-1,n,e,t,a,r,0),u("z","y","x",1,-1,n,e,-t,a,r,1),u("x","z","y",1,1,t,n,e,s,a,2),u("x","z","y",1,-1,t,n,-e,s,a,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(p,2));function u(b,g,_,v,E,M,C,x,f,w,F){let T=M/f,k=C/w,Y=M/2,I=C/2,z=x/2,H=f+1,it=w+1,G=0,ot=0,W=new V;for(let X=0;X<it;X++){let ft=X*k-I;for(let ut=0;ut<H;ut++){let Dt=ut*T-Y;W[b]=Dt*v,W[g]=ft*E,W[_]=z,h.push(W.x,W.y,W.z),W[b]=0,W[g]=0,W[_]=x>0?1:-1,c.push(W.x,W.y,W.z),p.push(ut/f),p.push(1-X/w),G+=1}}for(let X=0;X<w;X++)for(let ft=0;ft<f;ft++){let ut=d+ft+H*X,Dt=d+ft+H*(X+1),tt=d+(ft+1)+H*(X+1),xt=d+(ft+1)+H*X;l.push(ut,Dt,xt),l.push(Dt,tt,xt),ot+=6}o.addGroup(m,ot,F),m+=ot,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var In=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],p=[],d=[],m=[],u=0,b=[],g=n/2,_=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new Re(p,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(m,2));function v(){let M=new V,C=new V,x=0,f=(e-t)/n;for(let w=0;w<=r;w++){let F=[],T=w/r,k=T*(e-t)+t;for(let Y=0;Y<=s;Y++){let I=Y/s,z=I*l+o,H=Math.sin(z),it=Math.cos(z);C.x=k*H,C.y=-T*n+g,C.z=k*it,p.push(C.x,C.y,C.z),M.set(H,f,it).normalize(),d.push(M.x,M.y,M.z),m.push(I,1-T),F.push(u++)}b.push(F)}for(let w=0;w<s;w++)for(let F=0;F<r;F++){let T=b[F][w],k=b[F+1][w],Y=b[F+1][w+1],I=b[F][w+1];(t>0||F!==0)&&(c.push(T,k,I),x+=3),(e>0||F!==r-1)&&(c.push(k,Y,I),x+=3)}h.addGroup(_,x,0),_+=x}function E(M){let C=u,x=new Gt,f=new V,w=0,F=M===!0?t:e,T=M===!0?1:-1;for(let Y=1;Y<=s;Y++)p.push(0,g*T,0),d.push(0,T,0),m.push(.5,.5),u++;let k=u;for(let Y=0;Y<=s;Y++){let z=Y/s*l+o,H=Math.cos(z),it=Math.sin(z);f.x=F*it,f.y=g*T,f.z=F*H,p.push(f.x,f.y,f.z),d.push(0,T,0),x.x=H*.5+.5,x.y=it*.5*T+.5,m.push(x.x,x.y),u++}for(let Y=0;Y<s;Y++){let I=C+Y,z=k+Y;M===!0?c.push(z,z+1,I):c.push(z+1,z,I),w+=3}h.addGroup(_,w,M===!0?1:2),_+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ys=class i extends In{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mo=class i extends Qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new V,M=new V,C=new V;for(let x=0;x<e.length;x+=3)m(e[x+0],E),m(e[x+1],M),m(e[x+2],C),l(E,M,C,v)}function l(v,E,M,C){let x=C+1,f=[];for(let w=0;w<=x;w++){f[w]=[];let F=v.clone().lerp(M,w/x),T=E.clone().lerp(M,w/x),k=x-w;for(let Y=0;Y<=k;Y++)Y===0&&w===x?f[w][Y]=F:f[w][Y]=F.clone().lerp(T,Y/k)}for(let w=0;w<x;w++)for(let F=0;F<2*(x-w)-1;F++){let T=Math.floor(F/2);F%2===0?(d(f[w][T+1]),d(f[w+1][T]),d(f[w][T])):(d(f[w][T+1]),d(f[w+1][T+1]),d(f[w+1][T]))}}function h(v){let E=new V;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(v),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function c(){let v=new V;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let M=g(v)/2/Math.PI+.5,C=_(v)/Math.PI+.5;a.push(M,1-C)}u(),p()}function p(){for(let v=0;v<a.length;v+=6){let E=a[v+0],M=a[v+2],C=a[v+4],x=Math.max(E,M,C),f=Math.min(E,M,C);x>.9&&f<.1&&(E<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),C<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function m(v,E){let M=v*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function u(){let v=new V,E=new V,M=new V,C=new V,x=new Gt,f=new Gt,w=new Gt;for(let F=0,T=0;F<r.length;F+=9,T+=6){v.set(r[F+0],r[F+1],r[F+2]),E.set(r[F+3],r[F+4],r[F+5]),M.set(r[F+6],r[F+7],r[F+8]),x.set(a[T+0],a[T+1]),f.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),C.copy(v).add(E).add(M).divideScalar(3);let k=g(C);b(x,T+0,v,k),b(f,T+2,E,k),b(w,T+4,M,k)}}function b(v,E,M,C){C<0&&v.x===1&&(a[E]=v.x-1),M.x===0&&M.z===0&&(a[E]=C/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],d=n[s+1]-c,m=(a-c)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Gt:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new ze;for(let m=0;m<=t;m++){let u=m/t;s[m]=this.getTangentAt(u,new V)}r[0]=new V,a[0]=new V;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),p<=h&&(h=p,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(Ee(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,u))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ee(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],m*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},cr=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,m=h-this.aY;l=d*c-m*p+this.aX,h=d*p+m*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},So=class extends cr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,p){let d=(a-r)/h-(o-r)/(h+c)+(o-a)/c,m=(o-a)/c-(l-a)/(c+p)+(l-o)/p;d*=c,m*=c,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Wh=new V,Xh=new V,lc=new Jc,cc=new Jc,hc=new Jc,bo=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(Xh.subVectors(s[0],s[1]).add(s[0]),h=Xh);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Wh.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Wh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,u=Math.pow(h.distanceToSquared(p),m),b=Math.pow(p.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(c),m);b<1e-4&&(b=1),u<1e-4&&(u=b),g<1e-4&&(g=b),lc.initNonuniformCatmullRom(h.x,p.x,d.x,c.x,u,b,g),cc.initNonuniformCatmullRom(h.y,p.y,d.y,c.y,u,b,g),hc.initNonuniformCatmullRom(h.z,p.z,d.z,c.z,u,b,g)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(h.x,p.x,d.x,c.x,this.tension),cc.initCatmullRom(h.y,p.y,d.y,c.y,this.tension),hc.initCatmullRom(h.z,p.z,d.z,c.z,this.tension));return n.set(lc.calc(l),cc.calc(l),hc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Uf(i,t){let e=1-i;return e*e*t}function Ff(i,t){return 2*(1-i)*i*t}function Of(i,t){return i*i*t}function Fr(i,t,e,n){return Uf(i,t)+Ff(i,e)+Of(i,n)}function Bf(i,t){let e=1-i;return e*e*e*t}function zf(i,t){let e=1-i;return 3*e*e*i*t}function kf(i,t){return 3*(1-i)*i*i*t}function Gf(i,t){return i*i*i*t}function Or(i,t,e,n,s){return Bf(i,t)+zf(i,e)+kf(i,n)+Gf(i,s)}var Zr=class extends qn{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(t,s.x,r.x,a.x,o.x),Or(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Eo=class extends qn{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(t,s.x,r.x,a.x,o.x),Or(t,s.y,r.y,a.y,o.y),Or(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jr=class extends qn{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends qn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends qn{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(t,s.x,r.x,a.x),Fr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends qn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(t,s.x,r.x,a.x),Fr(t,s.y,r.y,a.y),Fr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(qh(o,l.x,h.x,c.x,p.x),qh(o,l.y,h.y,c.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},Yh=Object.freeze({__proto__:null,ArcCurve:So,CatmullRomCurve3:bo,CubicBezierCurve:Zr,CubicBezierCurve3:Eo,EllipseCurve:cr,LineCurve:Jr,LineCurve3:wo,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:To,SplineCurve:jr}),Ao=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Yh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},vs=class extends Ao{constructor(t){super(),this.type="Path",this.currentPoint=new Gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jr(this.currentPoint.clone(),new Gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Kr(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Zr(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s),new Gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new cr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hr=class extends vs{constructor(t){super(t),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vs().fromJSON(s))}return this}};function Vf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=qu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=Yf(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let c=o,p=l;for(let d=e;d<s;d+=e){let m=i[d],u=i[d+1];m<o&&(o=m),u<l&&(l=u),m>c&&(c=m),u>p&&(p=u)}h=Math.max(c-o,p-l),h=h!==0?32767/h:0}return Qr(r,a,e,o,l,h,0),a}function qu(i,t,e,n,s){let r;if(s===sp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=$h(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=$h(a/n|0,i[a],i[a+1],r);return r&&ur(r,r.next)&&(ea(r),r=r.next),r}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ur(e,e.next)||Ze(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&jf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?Wf(i,n,s,r):Hf(i)){t.push(l.i,i.i,h.i),ea(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Xf(Ms(i),t),Qr(i,t,e,n,s,r,2)):a===2&&qf(i,t,e,n,s,r):Qr(Ms(i),t,e,n,s,r,1);break}}}function Hf(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=Math.min(s,r,a),p=Math.min(o,l,h),d=Math.max(s,r,a),m=Math.max(o,l,h),u=n.next;for(;u!==t;){if(u.x>=c&&u.x<=d&&u.y>=p&&u.y<=m&&Dr(s,o,r,l,a,h,u.x,u.y)&&Ze(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Wf(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,p=r.y,d=a.y,m=Math.min(o,l,h),u=Math.min(c,p,d),b=Math.max(o,l,h),g=Math.max(c,p,d),_=_c(m,u,t,e,n),v=_c(b,g,t,e,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=_&&M&&M.z<=v;){if(E.x>=m&&E.x<=b&&E.y>=u&&E.y<=g&&E!==s&&E!==a&&Dr(o,c,l,p,h,d,E.x,E.y)&&Ze(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=m&&M.x<=b&&M.y>=u&&M.y<=g&&M!==s&&M!==a&&Dr(o,c,l,p,h,d,M.x,M.y)&&Ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=_;){if(E.x>=m&&E.x<=b&&E.y>=u&&E.y<=g&&E!==s&&E!==a&&Dr(o,c,l,p,h,d,E.x,E.y)&&Ze(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=m&&M.x<=b&&M.y>=u&&M.y<=g&&M!==s&&M!==a&&Dr(o,c,l,p,h,d,M.x,M.y)&&Ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Xf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ur(n,s)&&$u(n,e,e.next,s)&&ta(n,s)&&ta(s,n)&&(t.push(n.i,e.i,s.i),ea(e),ea(e.next),e=i=s),e=e.next}while(e!==i);return Ms(e)}function qf(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ep(a,o)){let l=Zu(a,o);a=Ms(a,a.next),l=Ms(l,l.next),Qr(a,t,e,n,s,r,0),Qr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=qu(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(tp(h))}s.sort($f);for(let r=0;r<s.length;r++)e=Zf(s[r],e);return e}function $f(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zf(i,t){let e=Jf(i,t);if(!e)return t;let n=Zu(e,i);return Ms(n,n.next),Ms(e,e.next)}function Jf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ur(i,e))return e;do{if(ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yu(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);ta(e,i)&&(p<c||p===c&&(e.x>a.x||e.x===a.x&&Kf(a,e)))&&(a=e,c=p)}e=e.next}while(e!==o);return a}function Kf(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function jf(i,t,e,n){let s=i;do s.z===0&&(s.z=_c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qf(s)}function Qf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function _c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function tp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Dr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Yu(i,t,e,n,s,r,a,o)}function ep(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!np(i,t)&&(ta(i,t)&&ta(t,i)&&ip(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||ur(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ur(i,t){return i.x===t.x&&i.y===t.y}function $u(i,t,e,n){let s=to(Ze(i,t,e)),r=to(Ze(i,t,n)),a=to(Ze(e,n,i)),o=to(Ze(e,n,t));return!!(s!==r&&a!==o||s===0&&Qa(i,e,t)||r===0&&Qa(i,n,t)||a===0&&Qa(e,i,n)||o===0&&Qa(e,t,n))}function Qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function to(i){return i>0?1:i<0?-1:0}function np(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$u(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ta(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function ip(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zu(i,t){let e=xc(i.i,i.x,i.y),n=xc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $h(i,t,e,n){let s=xc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var yc=class{static triangulate(t,e,n=2){return Vf(t,e,n)}},Ks=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zh(t),Jh(n,t);let a=t.length;e.forEach(Zh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Jh(n,e[l]);let o=yc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ss=class i extends Mo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Yn=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,p=t/o,d=e/l,m=[],u=[],b=[],g=[];for(let _=0;_<c;_++){let v=_*d-a;for(let E=0;E<h;E++){let M=E*p-r;u.push(M,-v,0),b.push(0,0,1),g.push(E/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){let E=v+h*_,M=v+h*(_+1),C=v+1+h*(_+1),x=v+1+h*_;m.push(E,M,x),m.push(M,C,x)}this.setIndex(m),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(b,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},na=class i extends Qe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],c=[],p=t,d=(e-t)/s,m=new V,u=new Gt;for(let b=0;b<=s;b++){for(let g=0;g<=n;g++){let _=r+g/n*a;m.x=p*Math.cos(_),m.y=p*Math.sin(_),l.push(m.x,m.y,m.z),h.push(0,0,1),u.x=(m.x/e+1)/2,u.y=(m.y/e+1)/2,c.push(u.x,u.y)}p+=d}for(let b=0;b<s;b++){let g=b*(n+1);for(let _=0;_<n;_++){let v=_+g,E=v,M=v+n+1,C=v+n+2,x=v+1;o.push(E,M,x),o.push(M,C,x)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ia=class i extends Qe{constructor(t=new hr([new Gt(0,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(a,2));function h(c){let p=s.length/3,d=c.extractPoints(e),m=d.shape,u=d.holes;Ks.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,_=u.length;g<_;g++){let v=u[g];Ks.isClockWise(v)===!0&&(u[g]=v.reverse())}let b=Ks.triangulateShape(m,u);for(let g=0,_=u.length;g<_;g++){let v=u[g];m=m.concat(v)}for(let g=0,_=m.length;g<_;g++){let v=m[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,_=b.length;g<_;g++){let v=b[g],E=v[0]+p,M=v[1]+p,C=v[2]+p;n.push(E,M,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return rp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function rp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var sa=class i extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],p=new V,d=new V,m=[],u=[],b=[],g=[];for(let _=0;_<=n;_++){let v=[],E=_/n,M=a+E*o,C=t*Math.cos(M),x=Math.sqrt(t*t-C*C),f=0;_===0&&a===0?f=.5/e:_===n&&l===Math.PI&&(f=-.5/e);for(let w=0;w<=e;w++){let F=w/e,T=s+F*r;p.x=-x*Math.cos(T),p.y=C,p.z=x*Math.sin(T),u.push(p.x,p.y,p.z),d.copy(p).normalize(),b.push(d.x,d.y,d.z),g.push(F+f,1-E),v.push(h++)}c.push(v)}for(let _=0;_<n;_++)for(let v=0;v<e;v++){let E=c[_][v+1],M=c[_][v],C=c[_+1][v],x=c[_+1][v+1];(_!==0||a>0)&&m.push(E,M,x),(_!==n-1||l<Math.PI)&&m.push(M,C,x)}this.setIndex(m),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(b,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Kh(s))s.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Kh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ap(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var Ju={clone:Cs,merge:vn},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ro=class extends bi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ra=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gn=class extends Si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Co=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Po=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Io=class extends is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=t,o=2*e-n;break;case mc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pc:a=t,l=2*n-e;break;case mc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,u=(n-e)/(s-e),b=u*u,g=b*u,_=-d*g+2*d*b-d*u,v=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*u+1,E=(-1-m)*g+(1.5+m)*b+.5*u,M=m*g-m*b;for(let C=0;C!==o;++C)r[C]=_*a[c+C]+v*a[h+C]+E*a[l+C]+M*a[p+C];return r}},Lo=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),p=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*p+a[l+d]*c;return r}},Do=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},No=class extends is{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,p=this.outTangents;if(!c||!p){let u=(n-e)/(s-e),b=1-u;for(let g=0;g!==o;++g)r[g]=a[h+g]*b+a[l+g]*u;return r}let d=o*2,m=t-1;for(let u=0;u!==o;++u){let b=a[h+u],g=a[l+u],_=m*d+u*2,v=p[_],E=p[_+1],M=t*d+u*2,C=c[M],x=c[M+1],f=hp(n,e,v,C,s);r[u]=Ku(f,b,E,x,g)}return r}};function Ku(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ku(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),eo(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new No(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case go:e=this.InterpolantFactoryMethodLinear;break;case ro:e=this.InterpolantFactoryMethodSmooth;break;case dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return me("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;eo(this.settings)&&(jh(this.settings.inTangents,t),jh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;eo(this.settings)&&(Qh(this.settings.inTangents,t),Qh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){pe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){pe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&jd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){pe("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let p=o*n,d=p-n,m=p+n;for(let u=0;u!==n;++u){let b=e[p+u];if(b!==e[d+u]||b!==e[m+u]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=go;var ss=class extends $n{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Br;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="color";var Fo=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};Fo.prototype.ValueTypeName="number";var Oo=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)Hn.slerpFlat(r,0,a,h-o,a,h,l);return r}},aa=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends $n{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Br;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="vector";var zo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return h.push(c,p),this},this.removeHandler=function(c){let p=h.indexOf(c);return p!==-1&&h.splice(p,2),this},this.getHandler=function(c){for(let p=0,d=h.length;p<d;p+=2){let m=h[p],u=h[p+1];if(m.global&&(m.lastIndex=0),m.test(c))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ju=new zo,ko=class{constructor(t){this.manager=t!==void 0?t:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},la=class extends oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uc=new ze,tu=new V,eu=new V,Go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(tu),eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},no=new V,io=new Hn,gi=new V,ca=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(no,io,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(no,io,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new V,nu=new Gt,iu=new Gt,Rn=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,nu,iu),e.subVectors(iu,nu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ha=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vc=class extends Go{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $s=-90,Zs=1,dr=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn($s,Zs,t,e);s.layers=this.layers,this.add(s);let r=new Rn($s,Zs,t,e);r.layers=this.layers,this.add(r);let a=new Rn($s,Zs,t,e);a.layers=this.layers,this.add(a);let o=new Rn($s,Zs,t,e);o.layers=this.layers,this.add(o);let l=new Rn($s,Zs,t,e);l.layers=this.layers,this.add(l);let h=new Rn($s,Zs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(p,d,m),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Vo=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jc="\\[\\]\\.:\\/",up=new RegExp("["+jc+"]","g"),Qc="[^"+jc+"]",dp="[^"+jc.replace("\\.","")+"]",fp=/((?:WC+[\/:])*)/.source.replace("WC",Qc),pp=/(WCOD+)?/.source.replace("WCOD",dp),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),_p=new RegExp("^"+fp+pp+mp+gp+"$"),xp=["material","materials","bones","map"],so=["__proto__","constructor","prototype"],Mc=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(up,"")}static parseTrackName(t){let e=_p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(so.includes(n)||so.includes(e.objectIndex)||so.includes(s)||so.includes(r)){pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Mc;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ox=new Float32Array(1);var su=new ze,da=class{constructor(t,e,n=0,s=1/0){this.ray=new ji(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(su),this}intersectObject(t,e=!0,n=[]){return Sc(t,this,n,e),n.sort(ru),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Sc(t[s],this,n,e);return n.sort(ru),n}};function ru(i,t){return i.distance-t.distance}function Sc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Sc(r[a],t,e,!0)}}var fr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var fa=class extends ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function th(i,t,e,n){let s=yp(n);switch(e){case Gc:return i*t;case $o:return i*t/s.components*s.byteLength;case Zo:return i*t/s.components*s.byteLength;case hs:return i*t*2/s.components*s.byteLength;case Jo:return i*t*2/s.components*s.byteLength;case Vc:return i*t*3/s.components*s.byteLength;case ci:return i*t*4/s.components*s.byteLength;case Ko:return i*t*4/s.components*s.byteLength;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:case el:return Math.max(i,16)*Math.max(t,8)/4;case jo:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:case rl:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:case Ma:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sl:case bl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yp(i){switch(i){case Un:case Oc:return{byteLength:1,components:1};case gr:case Bc:case li:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case oi:case Xo:case Ln:return{byteLength:4,components:1};case zc:case kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tp(i){let t=new WeakMap;function e(l,h){let c=l.array,p=l.usage,d=c.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,c,p),l.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,h,c){let p=h.array,d=h.updateRanges;if(i.bindBuffer(c,l),d.length===0)i.bufferSubData(c,0,p);else{d.sort(s);let m=0;for(let u=1;u<d.length;u++){let b=d[m],g=d[u];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++m,d[m]=g)}d.length=m+1;for(let u=0,b=d.length;u<b;u++){let g=d[u];i.bufferSubData(c,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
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
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Gp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_m=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xm=`#ifdef USE_ANISOTROPY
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
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Em=`uniform sampler2D dfgLUT;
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
}`,wm=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fm=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,km=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform samplerCube tCube;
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
}`,t0=`uniform float size;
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 color;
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
}`,s0=`uniform float rotation;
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
}`,r0=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Ap,alphahash_pars_fragment:Rp,alphamap_fragment:Cp,alphamap_pars_fragment:Pp,alphatest_fragment:Ip,alphatest_pars_fragment:Lp,aomap_fragment:Dp,aomap_pars_fragment:Np,batching_pars_vertex:Up,batching_vertex:Fp,begin_vertex:Op,beginnormal_vertex:Bp,bsdfs:zp,iridescence_fragment:kp,bumpmap_pars_fragment:Gp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:$p,color_vertex:Zp,common:Jp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:jp,displacementmap_vertex:Qp,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:am,envmap_pars_vertex:om,envmap_physical_pars_fragment:xm,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:dm,gradientmap_pars_fragment:fm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:_m,lights_toon_fragment:ym,lights_toon_pars_fragment:vm,lights_phong_fragment:Mm,lights_phong_pars_fragment:Sm,lights_physical_fragment:bm,lights_physical_pars_fragment:Em,lights_fragment_begin:wm,lights_fragment_maps:Tm,lights_fragment_end:Am,lightprobes_pars_fragment:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Im,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Nm,map_particle_fragment:Um,map_particle_pars_fragment:Fm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Bm,morphinstance_vertex:zm,morphcolor_vertex:km,morphnormal_vertex:Gm,morphtarget_pars_vertex:Vm,morphtarget_vertex:Hm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:qm,normal_pars_vertex:Ym,normal_vertex:$m,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:jm,iridescence_pars_fragment:Qm,opaque_fragment:tg,packing:eg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:ag,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:cg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:dg,skinning_pars_vertex:fg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:_g,tonemapping_fragment:xg,tonemapping_pars_fragment:yg,transmission_fragment:vg,transmission_pars_fragment:Mg,uv_pars_fragment:Sg,uv_pars_vertex:bg,uv_vertex:Eg,worldpos_vertex:wg,background_vert:Tg,background_frag:Ag,backgroundCube_vert:Rg,backgroundCube_frag:Cg,cube_vert:Pg,cube_frag:Ig,depth_vert:Lg,depth_frag:Dg,distance_vert:Ng,distance_frag:Ug,equirect_vert:Fg,equirect_frag:Og,linedashed_vert:Bg,linedashed_frag:zg,meshbasic_vert:kg,meshbasic_frag:Gg,meshlambert_vert:Vg,meshlambert_frag:Hg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:qg,meshnormal_frag:Yg,meshphong_vert:$g,meshphong_frag:Zg,meshphysical_vert:Jg,meshphysical_frag:Kg,meshtoon_vert:jg,meshtoon_frag:Qg,points_vert:t0,points_frag:e0,shadow_vert:n0,shadow_frag:i0,sprite_vert:s0,sprite_frag:r0},Aa=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Es});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===Ts&&(e.minFilter=Cn),new dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new Ie(new ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===zi||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(i,t,e){return new Aa(i,{minFilter:Ts,generateMipmaps:t,type:li,colorSpace:zr,depthBuffer:e})}function yr(i,t,e){return new bi({name:i,uniforms:t,vertexShader:Te.cube_vert,fragmentShader:e,side:ln,blending:Es,depthTest:!1,depthWrite:!1})}function Qu(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function td(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a0=256,ed=256,o0=512,ih=class{constructor(t){this._cubeMapGenerator=new Il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ea(6/r),16),a0),o=Math.min(2*a,ed),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ll(a,!1,!1),n.texture.minFilter=Cn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=l0());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zi||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ea(s),ed),o0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function l0(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Zt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Ri={basic:{uniforms:vn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:vn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:vn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:vn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:vn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new se(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:vn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:vn([Zt.points,Zt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:vn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:vn([Zt.common,Zt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:vn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:vn([Zt.sprite,Zt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:vn([Zt.common,Zt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:vn([Zt.lights,Zt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Ri.physical={uniforms:vn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var Cl={r:0,b:0,g:0},c0=new ze,Md=new xe;Md.set(-1,0,0,0,1,0,0,0,1);function h0(i,t,e,n,s,r){let a=new se(0),o=s===!0?0:1,l,h,c=null,p=0,d=null,m=new WeakMap,u=null;function b(C){let x=C.isScene===!0?C.background:null;if(x&&x.isTexture){let f=x.mapping;(f===zi||f===cs||f===ma||f===ga)&&C.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=g(C):x=t.get(x)}return x}function g(C){let x=C.background,f=m.get(C);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(C,f));let w=C.backgroundBlurriness;if(f.texture!==x||f.version!==x.pmremVersion||f.blurriness!==w){let F=x.image;if(!(F&&(x.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;u===null&&(u=new ih(i)),f.renderTarget=u.fromTexture(x,w,f.renderTarget),f.texture!==x&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),x.addEventListener("dispose",f.onTextureDispose),f.texture=x),f.version=x.pmremVersion,f.blurriness=w}return f.renderTarget.texture}function _(C){let x=!1,f=b(C);f===null?E(a,o):f&&f.isColor&&(E(f,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,x){let f=b(x);f&&f.isCubeTexture?(h===void 0&&(h=new Ie(new ns(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Cs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,F,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(c0.makeRotationFromEuler(x.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Md),h.material.toneMapped=Le.getTransfer(f.colorSpace)!==Be,(c!==f||p!==f.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,c=f,p=f.version,d=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Ie(new Yn(2,2),new bi({name:"BackgroundMaterial",uniforms:Cs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Le.getTransfer(f.colorSpace)!==Be,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(c!==f||p!==f.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,c=f,p=f.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function E(C,x){C.getRGB(Cl,Kc(i)),e.buffers.color.setClear(Cl.r,Cl.g,Cl.b,x,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(C,x=1){a.set(C),o=x,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,E(a,o)},render:_,addToRenderList:v,dispose:M}}function u0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(k,Y,I,z,H){let it=!1,G=p(k,z,I,Y);r!==G&&(r=G,h(r.object)),it=m(k,z,I,H),it&&u(k,z,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,M(k,Y,I,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function h(k){return i.bindVertexArray(k)}function c(k){return i.deleteVertexArray(k)}function p(k,Y,I,z){let H=z.wireframe===!0,it=n[Y.id];it===void 0&&(it={},n[Y.id]=it);let G=k.isInstancedMesh===!0?k.id:0,ot=it[G];ot===void 0&&(ot={},it[G]=ot);let W=ot[I.id];W===void 0&&(W={},ot[I.id]=W);let X=W[H];return X===void 0&&(X=d(l()),W[H]=X),X}function d(k){let Y=[],I=[],z=[];for(let H=0;H<e;H++)Y[H]=0,I[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:I,attributeDivisors:z,object:k,attributes:{},index:null}}function m(k,Y,I,z){let H=r.attributes,it=Y.attributes,G=0,ot=I.getAttributes();for(let W in ot)if(ot[W].location>=0){let ft=H[W],ut=it[W];if(ut===void 0&&(W==="instanceMatrix"&&k.instanceMatrix&&(ut=k.instanceMatrix),W==="instanceColor"&&k.instanceColor&&(ut=k.instanceColor)),ft===void 0||ft.attribute!==ut||ut&&ft.data!==ut.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function u(k,Y,I,z){let H={},it=Y.attributes,G=0,ot=I.getAttributes();for(let W in ot)if(ot[W].location>=0){let ft=it[W];ft===void 0&&(W==="instanceMatrix"&&k.instanceMatrix&&(ft=k.instanceMatrix),W==="instanceColor"&&k.instanceColor&&(ft=k.instanceColor));let ut={};ut.attribute=ft,ft&&ft.data&&(ut.data=ft.data),H[W]=ut,G++}r.attributes=H,r.attributesNum=G,r.index=z}function b(){let k=r.newAttributes;for(let Y=0,I=k.length;Y<I;Y++)k[Y]=0}function g(k){_(k,0)}function _(k,Y){let I=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;I[k]=1,z[k]===0&&(i.enableVertexAttribArray(k),z[k]=1),H[k]!==Y&&(i.vertexAttribDivisor(k,Y),H[k]=Y)}function v(){let k=r.newAttributes,Y=r.enabledAttributes;for(let I=0,z=Y.length;I<z;I++)Y[I]!==k[I]&&(i.disableVertexAttribArray(I),Y[I]=0)}function E(k,Y,I,z,H,it,G){G===!0?i.vertexAttribIPointer(k,Y,I,H,it):i.vertexAttribPointer(k,Y,I,z,H,it)}function M(k,Y,I,z){b();let H=z.attributes,it=I.getAttributes(),G=Y.defaultAttributeValues;for(let ot in it){let W=it[ot];if(W.location>=0){let X=H[ot];if(X===void 0&&(ot==="instanceMatrix"&&k.instanceMatrix&&(X=k.instanceMatrix),ot==="instanceColor"&&k.instanceColor&&(X=k.instanceColor)),X!==void 0){let ft=X.normalized,ut=X.itemSize,Dt=t.get(X);if(Dt===void 0)continue;let tt=Dt.buffer,xt=Dt.type,Ft=Dt.bytesPerElement,Ot=xt===i.INT||xt===i.UNSIGNED_INT||X.gpuType===Xo;if(X.isInterleavedBufferAttribute){let bt=X.data,jt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,J=X.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let O=0;O<W.locationSize;O++)_(W.location+O,bt.meshPerAttribute);k.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let O=0;O<W.locationSize;O++)g(W.location+O);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let O=0;O<W.locationSize;O++)E(W.location+O,ut/W.locationSize,xt,ft,jt*Ft,(J+ut/W.locationSize*O)*Ft,Ot)}else{if(X.isInstancedBufferAttribute){for(let bt=0;bt<W.locationSize;bt++)_(W.location+bt,X.meshPerAttribute);k.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let bt=0;bt<W.locationSize;bt++)g(W.location+bt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let bt=0;bt<W.locationSize;bt++)E(W.location+bt,ut/W.locationSize,xt,ft,ut*Ft,ut/W.locationSize*bt*Ft,Ot)}}else if(G!==void 0){let ft=G[ot];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(W.location,ft);break;case 3:i.vertexAttrib3fv(W.location,ft);break;case 4:i.vertexAttrib4fv(W.location,ft);break;default:i.vertexAttrib1fv(W.location,ft)}}}}v()}function C(){F();for(let k in n){let Y=n[k];for(let I in Y){let z=Y[I];for(let H in z){let it=z[H];for(let G in it)c(it[G].object),delete it[G];delete z[H]}}delete n[k]}}function x(k){if(n[k.id]===void 0)return;let Y=n[k.id];for(let I in Y){let z=Y[I];for(let H in z){let it=z[H];for(let G in it)c(it[G].object),delete it[G];delete z[H]}}delete n[k.id]}function f(k){for(let Y in n){let I=n[Y];for(let z in I){let H=I[z];if(H[k.id]===void 0)continue;let it=H[k.id];for(let G in it)c(it[G].object),delete it[G];delete H[k.id]}}}function w(k){for(let Y in n){let I=n[Y],z=k.isInstancedMesh===!0?k.id:0,H=I[z];if(H!==void 0){for(let it in H){let G=H[it];for(let ot in G)c(G[ot].object),delete G[ot];delete H[it]}delete I[z],Object.keys(I).length===0&&delete n[Y]}}}function F(){T(),a=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:x,releaseStatesOfObject:w,releaseStatesOfProgram:f,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function d0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let d=0;for(let m=0;m<c;m++)d+=h[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function f0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==ci&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let w=f===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==Un&&f!==Ln&&!w&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(me("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:u,maxTextureSize:b,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:C,samples:x}}function p0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Gn,o=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||n!==0||s;return s=d,n=p.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=c(p,d,0)},this.setState=function(p,d,m){let u=p.clippingPlanes,b=p.clipIntersection,g=p.clipShadows,_=i.get(p);if(!s||u===null||u.length===0||r&&!g)r?c(null):h();else{let v=r?0:n,E=v*4,M=_.clippingState||null;l.value=M,M=c(u,d,E,m);for(let C=0;C!==E;++C)M[C]=e[C];_.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(p,d,m,u){let b=p!==null?p.length:0,g=null;if(b!==0){if(g=l.value,u!==!0||g===null){let _=m+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<_)&&(g=new Float32Array(_));for(let E=0,M=m;E!==b;++E,M+=4)a.copy(p[E]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}var nd=256,m0=3,g0=20,Sd=256,bd=16,_0=3,x0=new V,y0=new se,xr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=x0}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,u=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(y0));let g=new dr(n,s,c);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=u,t.background=b,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nd,Ea(t))}_fromTexture(t,e){t.mapping===zi||t.mapping===cs?this._setSize(t.image.length===0?nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ll(t,!1,!1),n=Math.log2(t)-m0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v0(),this._integrationMaterial=M0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-_0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Sd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=S0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function v0(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sd}u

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
	`)}function M0(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bd}},`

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
	`)}function S0(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g0}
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
	`)}function b0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===ma||m===ga)if(t.has(d)){let u=t.get(d).texture;return o(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let b=new Aa(u.height);return b.fromEquirectangularTexture(i,d),t.set(d,b),d.addEventListener("dispose",h),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,u=m===ma||m===ga,b=m===zi||m===cs;if(u||b){let g=e.get(d),_=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new xr(i)),g=u?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return u&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new xr(i)),g=u?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function o(d,m){return m===ma?d.mapping=zi:m===ga&&(d.mapping=cs),d}function l(d){let m=0,u=6;for(let b=0;b<u;b++)d[b]!==void 0&&m++;return m===u}function h(d){let m=d.target;m.removeEventListener("dispose",h);let u=t.get(m);u!==void 0&&(t.delete(m),u.dispose())}function c(d){let m=d.target;m.removeEventListener("dispose",c);let u=e.get(m);u!==void 0&&(e.delete(m),u.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function E0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function w0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id],a.unregister(u);let b=r.get(u);b&&(t.remove(b),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function h(u,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function c(u){let b=u.attributes;for(let g in b)t.update(b[g],i.ARRAY_BUFFER)}function p(u){let b=u.index,g=u.attributes.position,_=0;if(g===void 0)return;let v=b!==null?b.count:g.count-1,E=g.count>=65535?or:ar,M=new E(Math.ceil(v/3)*6,1),C=M.array;if(b!==null){let f=b.array;_=b.version;for(let w=0,F=0;w<v;w+=3){let T=f[w+0],k=f[w+1],Y=f[w+2];C[F++]=T,C[F++]=k,C[F++]=k,C[F++]=Y,C[F++]=Y,C[F++]=T}}else{_=g.version;for(let f=0,w=0;f<v;f+=3){let F=f+0,T=f+1,k=f+2;C[w++]=F,C[w++]=T,C[w++]=T,C[w++]=k,C[w++]=k,C[w++]=F}}M.version=_;let x=r.get(u);x&&t.remove(x),r.set(u,M)}function d(u){let b=r.get(u);if(b){let g=u.index;g!==null&&b.version<g.version&&p(u)}else p(u);return r.get(u)}function m(){for(let u in s){let b=s[u].deref();b!==void 0&&l(b)}}return{get:h,update:c,getWireframeAttribute:d,dispose:m}}function T0(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),e.update(d,n,1)}function h(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,p*a,m),e.update(d,n,m))}function c(p,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let b=0;for(let g=0;g<m;g++)b+=d[g];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function A0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function R0(i,t,e){let n=new WeakMap,s=new We;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==p){let F=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;m===!0&&(E=1),u===!0&&(E=2),b===!0&&(E=3);let M=o.attributes.position.count*E,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let x=new Float32Array(M*C*4*p),f=new Vr(x,M,C,p);f.type=Ln,f.needsUpdate=!0;let w=E*4;for(let T=0;T<p;T++){let k=g[T],Y=_[T],I=v[T],z=M*C*4*T;for(let H=0;H<k.count;H++){let it=H*w;m===!0&&(s.fromBufferAttribute(k,H),x[z+it+0]=s.x,x[z+it+1]=s.y,x[z+it+2]=s.z,x[z+it+3]=0),u===!0&&(s.fromBufferAttribute(Y,H),x[z+it+4]=s.x,x[z+it+5]=s.y,x[z+it+6]=s.z,x[z+it+7]=0),b===!0&&(s.fromBufferAttribute(I,H),x[z+it+8]=s.x,x[z+it+9]=s.y,x[z+it+10]=s.z,x[z+it+11]=I.itemSize===4?s.w:1)}}d={count:p,texture:f,size:new Gt(M,C)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let b=0;b<h.length;b++)m+=h[b];let u=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function C0(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,p=h.geometry,d=t.get(h,p);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return d}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var P0={[Cc]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Ic]:"CINEON_TONE_MAPPING",[pa]:"ACES_FILMIC_TONE_MAPPING",[Dc]:"AGX_TONE_MAPPING",[Nc]:"NEUTRAL_TONE_MAPPING",[Lc]:"CUSTOM_TONE_MAPPING"};function I0(i,t,e,n,s,r){let a=new Wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Qe;c.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Re([0,2,0,0,2,0],2));let p=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ie(c,p),m=new ha(-1,1,1,-1,0,1),u=null,b=null,g=!1,_,v=null,E=[],M=!1,C=performance.now();this.setSize=function(x,f){a.setSize(x,f),o!==null&&o.setSize(x,f),l!==null&&l.setSize(x,f);for(let w=0;w<E.length;w++){let F=E[w];F.setSize&&F.setSize(x,f)}},this.setEffects=function(x){E=x,M=E.length>0&&E[0].isRenderPass===!0;let f=a.width,w=a.height;E.length>0&&o===null&&(o=new Wn(f,w,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(f,w,{type:li,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&E.some(T=>T.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&h===null&&(h=new Bi(f,w),r===!0&&(h.format=Ti,h.type=As)),a.dispose(),a.depthTexture=F?h:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let T=0;T<E.length;T++){let k=E[T];k.setSize&&k.setSize(f,w),F&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(h)}},this.begin=function(x,f){if(g||x.toneMapping===wi&&E.length===0)return!1;if(v=f,f!==null){let w=f.width,F=f.height;(a.width!==w||a.height!==F)&&this.setSize(w,F)}return M===!1&&x.setRenderTarget(a),_=x.toneMapping,x.toneMapping=wi,!0},this.hasRenderPass=function(){return M},this.end=function(x){x.toneMapping=_,g=!0;let f=performance.now(),w=(f-C)/1e3;C=f;let F=a,T=o;for(let k=0;k<E.length;k++){let Y=E[k];Y.enabled!==!1&&(Y.render(x,T,F,w),Y.needsSwap!==!1&&(F=T,T=T===o?l:o))}if(u!==x.outputColorSpace||b!==x.toneMapping){u=x.outputColorSpace,b=x.toneMapping,p.defines={},Le.getTransfer(u)===Be&&(p.defines.SRGB_TRANSFER="");let k=P0[b];k&&(p.defines[k]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=F.texture,x.setRenderTarget(v),x.render(d,m),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),p.dispose()}}var Ed=new Pn,wd=new Bi(1,1),Td=new Yr(1),Ad=new Vr,Rd=new yo,Cd=new qr,id=[],sd=[],rd=new Float32Array(16),ad=new Float32Array(9),od=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=id[s];if(r===void 0&&(r=new Float32Array(s),id[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nl(i,t){let e=sd[t];e===void 0&&(e=new Int32Array(t),sd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function F0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;od.set(n),i.uniformMatrix2fv(this.addr,!1,od),hn(e,n)}}function O0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;ad.set(n),i.uniformMatrix3fv(this.addr,!1,ad),hn(e,n)}}function B0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;rd.set(n),i.uniformMatrix4fv(this.addr,!1,rd),hn(e,n)}}function z0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function H0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function Ul(i){return i.version===0&&(i.compareFunction=Xc,i.needsUpdate=!0),i}function Y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul(wd):r=Ed,e.setTexture2D(t||r,s)}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rd,s)}function Z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ul(Td):r=Cd,e.setTextureCube(t||r,s)}function J0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ad,s)}function K0(i){switch(i){case 5126:return L0;case 35664:return D0;case 35665:return N0;case 35666:return U0;case 35674:return F0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return G0;case 35669:case 35673:return V0;case 5125:return H0;case 36294:return W0;case 36295:return X0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return J0}}function j0(i,t){i.uniform1fv(this.addr,t)}function Q0(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function t_(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function e_(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function n_(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function i_(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function s_(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function r_(i,t){i.uniform1iv(this.addr,t)}function a_(i,t){i.uniform2iv(this.addr,t)}function o_(i,t){i.uniform3iv(this.addr,t)}function l_(i,t){i.uniform4iv(this.addr,t)}function c_(i,t){i.uniform1uiv(this.addr,t)}function h_(i,t){i.uniform2uiv(this.addr,t)}function u_(i,t){i.uniform3uiv(this.addr,t)}function d_(i,t){i.uniform4uiv(this.addr,t)}function f_(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ul(wd):a=Ed;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function p_(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Rd,r[a])}function m_(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ul(Td):a=Cd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function g_(i,t,e){let n=this.cache,s=t.length,r=Nl(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ad,r[a])}function __(i){switch(i){case 5126:return j0;case 35664:return Q0;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}var sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=K0(e.type)}},rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=__(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function ld(i,t){i.seq.push(t),i.map[t.id]=t}function x_(i,t,e){let n=i.name,s=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),a=eh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){ld(e,h===void 0?new sh(o,i,t):new rh(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new ah(o),ld(e,p)),e=p}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);x_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function cd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var y_=37297,v_=0;function M_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var hd=new xe;function S_(i){Le._getMatrix(hd,Le.workingColorSpace,i);let t=`mat3( ${hd.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ud(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+M_(i.getShaderSource(t),o)}else return r}function b_(i,t){let e=S_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var E_={[Cc]:"Linear",[Pc]:"Reinhard",[Ic]:"Cineon",[pa]:"ACESFilmic",[Dc]:"AgX",[Nc]:"Neutral",[Lc]:"Custom"};function w_(i,t){let e=E_[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new V;function T_(){Le.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function R_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ta(i){return i!==""}function dd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(i){return i.replace(P_,I_)}function I_(i,t){let e=Te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return oh(e)}var L_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(i){return i.replace(L_,D_)}function D_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function md(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var N_={[bs]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function U_(i){return N_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var F_={[cs]:"ENVMAP_MODE_REFRACTION"};function O_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":F_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var B_={[Ho]:"ENVMAP_BLENDING_MULTIPLY",[Au]:"ENVMAP_BLENDING_MIX",[Ru]:"ENVMAP_BLENDING_ADD"};function z_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":B_[i.combine]||"ENVMAP_BLENDING_NONE"}function k_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=U_(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=O_(e),p=z_(e),d=A_(e),m=R_(r),u=s.createProgram(),b,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ta).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ta).join(`
`),g.length>0&&(g+=`
`)):(b=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),g=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Te.tonemapping_pars_fragment:"",e.toneMapping!==wi?w_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,b_("linearToOutputTexel",e.outputColorSpace),T_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),a=oh(a),a=dd(a,e),a=fd(a,e),o=oh(o),o=dd(o,e),o=fd(o,e),a=pd(a),o=pd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=_+b+a,E=_+g+o,M=cd(s,s.VERTEX_SHADER,v),C=cd(s,s.FRAGMENT_SHADER,E);s.attachShader(u,M),s.attachShader(u,C),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function x(T){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(u)||"",Y=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(C)||"",z=k.trim(),H=Y.trim(),it=I.trim(),G=!0,ot=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,M,C);else{let W=ud(s,M,"vertex"),X=ud(s,C,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+W+`
`+X)}else z!==""?me("WebGLProgram: Program Info Log:",z):(H===""||it==="")&&(ot=!1);ot&&(T.diagnostics={runnable:G,programLog:z,vertexShader:{log:H,prefix:b},fragmentShader:{log:it,prefix:g}})}s.deleteShader(M),s.deleteShader(C),f=new _r(s,u),w=C_(s,u)}let f;this.getUniforms=function(){return f===void 0&&x(this),f};let w;this.getAttributes=function(){return w===void 0&&x(this),w};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(u,y_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v_++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=M,this.fragmentShader=C,this}var G_=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ch(t),e.set(t,n)),n}},ch=class{constructor(t){this.id=G_++,this.code=t,this.usedTimes=0}};function V_(i){return i===hs||i===Ma||i===Sa}function H_(i,t,e,n,s,r){let a=new sr,o=new lh,l=new Set,h=[],c=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function u(f,w,F,T,k,Y){let I=T.fog,z=k.geometry,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?T.environment:null,it=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,G=t.get(f.envMap||H,it),ot=d[f.type],W=n.precision;f.precision!==null&&(W=n.getMaxPrecision(f.precision),W!==f.precision&&me("WebGLProgram.getParameters:",f.precision,"not supported, using",W,"instead."));let X=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ft=X!==void 0?X.length:0,ut=0;z.morphAttributes.position!==void 0&&(ut=1),z.morphAttributes.normal!==void 0&&(ut=2),z.morphAttributes.color!==void 0&&(ut=3);let Dt,tt,xt,Ft;if(ot){let nt=Ri[ot];Dt=nt.vertexShader,tt=nt.fragmentShader}else{Dt=f.vertexShader,tt=f.fragmentShader;let nt=o.getVertexShaderStage(f),Ut=o.getFragmentShaderStage(f);o.update(f,nt,Ut),xt=nt.id,Ft=Ut.id}let Ot=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),jt=k.isInstancedMesh===!0,J=k.isBatchedMesh===!0,O=!!f.map,at=!!f.matcap,Mt=!!G,vt=Mt&&G.isPMREMTexture===!0,Kt=!!f.aoMap,Wt=!!f.lightMap,ue=!!f.bumpMap&&f.wireframe===!1,ne=!!f.normalMap,Ce=!!f.displacementMap,Pe=!!f.emissiveMap,_e=!!f.metalnessMap,be=!!f.roughnessMap,Et=f.anisotropy>0,D=f.clearcoat>0,kt=f.diffuseRoughness>0,Pt=f.dispersion>0,Nt=f.retroreflectivity>0,ct=f.iridescence>0,Qt=f.sheen>0,lt=f.transmission>0,At=Et&&!!f.anisotropyMap,R=D&&!!f.clearcoatMap,y=D&&!!f.clearcoatNormalMap,Z=D&&!!f.clearcoatRoughnessMap,mt=kt&&!!f.diffuseRoughnessMap,dt=ct&&!!f.iridescenceMap,Ct=ct&&!!f.iridescenceThicknessMap,yt=Qt&&!!f.sheenColorMap,et=Qt&&!!f.sheenRoughnessMap,j=!!f.specularMap,Lt=!!f.specularColorMap,Xt=!!f.specularIntensityMap,U=lt&&!!f.transmissionMap,st=lt&&!!f.thicknessMap,St=!!f.gradientMap,It=!!f.alphaMap,Bt=f.alphaTest>0,Ht=!!f.alphaHash,P=!!f.extensions,L=wi;f.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(L=i.toneMapping);let q=vt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,pt={shaderID:ot,shaderType:f.type,shaderName:f.name,vertexShader:Dt,fragmentShader:tt,defines:f.defines,customVertexShaderID:xt,customFragmentShaderID:Ft,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:W,batching:J,batchingColor:J&&k._colorsTexture!==null,instancing:jt,instancingColor:jt&&k.instanceColor!==null,instancingMorph:jt&&k.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:O,matcap:at,envMap:Mt,envMapMode:Mt&&G.mapping,envMapPMREM:vt,envMapMaxLod:vt?q.length-1:null,envMapSize:vt?q[0].width:null,aoMap:Kt,lightMap:Wt,bumpMap:ue,normalMap:ne,displacementMap:Ce,emissiveMap:Pe,normalMapObjectSpace:ne&&f.normalMapType===Iu,normalMapTangentSpace:ne&&f.normalMapType===ba,packedNormalMap:ne&&f.normalMapType===ba&&V_(f.normalMap.format),metalnessMap:_e,roughnessMap:be,anisotropy:Et,anisotropyMap:At,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:Z,diffuseRoughness:kt,diffuseRoughnessMap:mt,dispersion:Pt,retroreflection:Nt,iridescence:ct,iridescenceMap:dt,iridescenceThicknessMap:Ct,sheen:Qt,sheenColorMap:yt,sheenRoughnessMap:et,specularMap:j,specularColorMap:Lt,specularIntensityMap:Xt,transmission:lt,transmissionMap:U,thicknessMap:st,gradientMap:St,opaque:f.transparent===!1&&f.blending===mr&&f.alphaToCoverage===!1,alphaMap:It,alphaTest:Bt,alphaHash:Ht,combine:f.combine,mapUv:O&&m(f.map.channel),aoMapUv:Kt&&m(f.aoMap.channel),lightMapUv:Wt&&m(f.lightMap.channel),bumpMapUv:ue&&m(f.bumpMap.channel),normalMapUv:ne&&m(f.normalMap.channel),displacementMapUv:Ce&&m(f.displacementMap.channel),emissiveMapUv:Pe&&m(f.emissiveMap.channel),metalnessMapUv:_e&&m(f.metalnessMap.channel),roughnessMapUv:be&&m(f.roughnessMap.channel),anisotropyMapUv:At&&m(f.anisotropyMap.channel),clearcoatMapUv:R&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:et&&m(f.sheenRoughnessMap.channel),specularMapUv:j&&m(f.specularMap.channel),specularColorMapUv:Lt&&m(f.specularColorMap.channel),specularIntensityMapUv:Xt&&m(f.specularIntensityMap.channel),transmissionMapUv:U&&m(f.transmissionMap.channel),thicknessMapUv:st&&m(f.thicknessMap.channel),alphaMapUv:It&&m(f.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ne||Et),vertexNormals:!!z.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!z.attributes.uv&&(O||It),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||z.attributes.normal===void 0&&ne===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:bt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:ut,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(nt=>nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:L,decodeVideoTexture:O&&f.map.isVideoTexture===!0&&Le.getTransfer(f.map.colorSpace)===Be,decodeVideoTextureEmissive:Pe&&f.emissiveMap.isVideoTexture===!0&&Le.getTransfer(f.emissiveMap.colorSpace)===Be,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===nn,flipSided:f.side===ln,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:P&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(P&&f.extensions.multiDraw===!0||J)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function b(f){let w=[];if(f.shaderID?w.push(f.shaderID):(w.push(f.customVertexShaderID),w.push(f.customFragmentShaderID)),f.defines!==void 0)for(let F in f.defines)w.push(F),w.push(f.defines[F]);return f.isRawShaderMaterial===!1&&(g(w,f),_(w,f)),w.push(f.customProgramCacheKey),w.join()}function g(f,w){f.push(w.precision),f.push(w.outputColorSpace),f.push(w.envMapMode),f.push(w.envMapPMREM),f.push(w.envMapMaxLod),f.push(w.envMapSize),f.push(w.mapUv),f.push(w.alphaMapUv),f.push(w.lightMapUv),f.push(w.aoMapUv),f.push(w.bumpMapUv),f.push(w.normalMapUv),f.push(w.displacementMapUv),f.push(w.emissiveMapUv),f.push(w.metalnessMapUv),f.push(w.roughnessMapUv),f.push(w.anisotropyMapUv),f.push(w.clearcoatMapUv),f.push(w.clearcoatNormalMapUv),f.push(w.clearcoatRoughnessMapUv),f.push(w.diffuseRoughnessMapUv),f.push(w.iridescenceMapUv),f.push(w.iridescenceThicknessMapUv),f.push(w.sheenColorMapUv),f.push(w.sheenRoughnessMapUv),f.push(w.specularMapUv),f.push(w.specularColorMapUv),f.push(w.specularIntensityMapUv),f.push(w.transmissionMapUv),f.push(w.thicknessMapUv),f.push(w.combine),f.push(w.fogExp2),f.push(w.sizeAttenuation),f.push(w.morphTargetsCount),f.push(w.numSunLights),f.push(w.numDirLights),f.push(w.numPointLights),f.push(w.numSpotLights),f.push(w.numSpotLightMaps),f.push(w.numHemiLights),f.push(w.numRectAreaLights),f.push(w.numSunLightShadows),f.push(w.numDirLightShadows),f.push(w.numPointLightShadows),f.push(w.numSpotLightShadows),f.push(w.numSpotLightShadowsWithMaps),f.push(w.numLightProbeGrids),f.push(w.shadowMapType),f.push(w.toneMapping),f.push(w.numClippingPlanes),f.push(w.numClipIntersection),f.push(w.depthPacking)}function _(f,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function v(f){let w=d[f.type],F;if(w){let T=Ri[w];F=Ju.clone(T.uniforms)}else F=f.uniforms;return F}function E(f,w){let F=c.get(w);return F!==void 0?++F.usedTimes:(F=new k_(i,w,f,s),h.push(F),c.set(w,F)),F}function M(f){if(--f.usedTimes===0){let w=h.indexOf(f);h[w]=h[h.length-1],h.pop(),c.delete(f.cacheKey),f.destroy()}}function C(f){o.remove(f)}function x(){o.dispose()}return{getParameters:u,getProgramCacheKey:b,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:C,programs:h,dispose:x}}function W_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function X_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _d(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,u,b,g,_){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:m,material:u,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:_},i[t]=v):(v.id=d.id,v.object=d,v.geometry=m,v.material=u,v.materialVariant=a(d),v.groupOrder=b,v.renderOrder=d.renderOrder,v.z=g,v.group=_),t++,v}function l(d,m,u,b,g,_,v){v.reversedDepth===!0&&(g=-g);let E=o(d,m,u,b,g,_);u.transmission>0?n.push(E):u.transparent===!0?s.push(E):e.push(E)}function h(d,m,u,b,g,_){let v=o(d,m,u,b,g,_);u.transmission>0?n.unshift(v):u.transparent===!0?s.unshift(v):e.unshift(v)}function c(d,m){e.length>1&&e.sort(d||X_),n.length>1&&n.sort(m||gd),s.length>1&&s.sort(m||gd)}function p(){for(let d=t,m=i.length;d<m;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:p,sort:c}}function q_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _d,i.set(n,[a])):s>=r.length?(a=new _d,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Y_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new se};break;case"SpotLight":e={position:new V,direction:new V,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function $_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Z_=0;function J_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function K_(i){let t=new Y_,e=$_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new ze,a=new ze;function o(h){let c=0,p=0,d=0,m=0,u=0,b=0,g=0,_=0,v=0,E=0,M=0,C=0,x=0,f=0,w=0,F=0;h.sort(J_);for(let k=0,Y=h.length;k<Y;k++){let I=h[k],z=I.color,H=I.intensity,it=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===hs?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=z.r*H,p+=z.g*H,d+=z.b*H;else if(I.isSunLight){let ot=t.get(I);if(ot.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,X=e.get(I);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[u]=X,n.sunShadowMap[u]=G;let ft=W.getViewportCount();for(let ut=0;ut<ft;ut++)n.sunShadowMatrix[b+ut]=W.getMatrix(ut),n.sunShadowCascade[b+ut]=W._cascadeData[ut];b+=ft,u++}n.sun[m]=ot,m++}else if(I.isDirectionalLight){let ot=t.get(I);if(ot.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,X=e.get(I);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=I.shadow.matrix,C++}n.directional[g]=ot,g++}else if(I.isSpotLight){let ot=t.get(I);ot.position.setFromMatrixPosition(I.matrixWorld),ot.color.copy(z).multiplyScalar(H),ot.distance=it,ot.coneCos=Math.cos(I.angle),ot.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ot.decay=I.decay,n.spot[v]=ot;let W=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,W.updateMatrices(I),I.castShadow&&F++),n.spotLightMatrix[v]=W.matrix,I.castShadow){let X=e.get(I);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=G,f++}v++}else if(I.isRectAreaLight){let ot=t.get(I);ot.color.copy(z).multiplyScalar(H),ot.halfWidth.set(I.width*.5,0,0),ot.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=ot,E++}else if(I.isPointLight){let ot=t.get(I);if(ot.color.copy(I.color).multiplyScalar(I.intensity),ot.distance=I.distance,ot.decay=I.decay,I.castShadow){let W=I.shadow,X=e.get(I);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,X.shadowCameraNear=W.camera.near,X.shadowCameraFar=W.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=I.shadow.matrix,x++}n.point[_]=ot,_++}else if(I.isHemisphereLight){let ot=t.get(I);ot.skyColor.copy(I.color).multiplyScalar(H),ot.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[M]=ot,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=p,n.ambient[2]=d;let T=n.hash;(T.sunLength!==m||T.directionalLength!==g||T.pointLength!==_||T.spotLength!==v||T.rectAreaLength!==E||T.hemiLength!==M||T.numSunShadows!==u||T.numDirectionalShadows!==C||T.numPointShadows!==x||T.numSpotShadows!==f||T.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=_,n.hemi.length=M,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+w-F,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=F,T.sunLength=m,T.directionalLength=g,T.pointLength=_,T.spotLength=v,T.rectAreaLength=E,T.hemiLength=M,T.numSunShadows=u,T.numDirectionalShadows=C,T.numPointShadows=x,T.numSpotShadows=f,T.numSpotMaps=w,n.version=Z_++)}function l(h,c){let p=0,d=0,m=0,u=0,b=0,g=0,_=c.matrixWorldInverse;for(let v=0,E=h.length;v<E;v++){let M=h[v];if(M.isSunLight){let C=n.sun[p];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(_),p++}else if(M.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),d++}else if(M.isSpotLight){let C=n.spot[u];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),u++}else if(M.isRectAreaLight){let C=n.rectArea[b];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(_),a.identity(),r.copy(M.matrixWorld),r.premultiply(_),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(_),m++}else if(M.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function xd(i){let t=new K_(i),e=[],n=[],s=[];function r(p){c.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function h(p){t.setupView(e,p)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function j_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new xd(i),t.set(s,[o])):r>=a.length?(o=new xd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Q_=`void main() {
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
}`,ex=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],nx=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],yd=new ze,wa=new V,nh=new V;function ix(i,t,e){let n=new Qi,s=new Gt,r=new Gt,a=new We,o=new Co,l=new Po,h={},c=e.maxTextureSize,p={[ls]:ln,[ln]:ls,[nn]:nn},d=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Q_,fragmentShader:tx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let u=new Qe;u.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ie(u,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let _=this.type;this.render=function(x,f,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;this.type===lu&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let F=i.getRenderTarget(),T=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Es),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let I=_!==this.type;I&&f.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=x.length;z<H;z++){let it=x[z],G=it.shadow;if(G===void 0){me("WebGLShadowMap:",it,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ot=G.getFrameExtents();s.multiply(ot),r.copy(G.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ot.x),s.x=r.x*ot.x,G.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ot.y),s.y=r.y*ot.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===pr){if(it.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Wn(s.x,s.y,{format:hs,type:li,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),G.map.texture.name=it.name+".shadowMap",G.map.depthTexture=new Bi(s.x,s.y,Ln),G.map.depthTexture.name=it.name+".shadowMapDepth",G.map.depthTexture.format=yi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Je,G.map.depthTexture.magFilter=Je}else it.isPointLight?(G.map=new Aa(s.x),G.map.depthTexture=new Yr(s.x,oi)):(G.map=new Wn(s.x,s.y),G.map.depthTexture=new Bi(s.x,s.y,oi)),G.map.depthTexture.name=it.name+".shadowMap",G.map.depthTexture.format=yi,this.type===bs?(G.map.depthTexture.compareFunction=W?Wc:Hc,G.map.depthTexture.minFilter=Cn,G.map.depthTexture.magFilter=Cn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Je,G.map.depthTexture.magFilter=Je);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let X=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();it.isPointLight!==!0&&G.updateMatrices(it,w);let ft=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let ut=0;ut<X;ut++){let Dt=G.getCamera(ut);if(it.isPointLight){let tt=G.camera,xt=G.matrix,Ft=it.distance||tt.far;Ft!==tt.far&&(tt.far=Ft,tt.updateProjectionMatrix()),wa.setFromMatrixPosition(it.matrixWorld),tt.position.copy(wa),nh.copy(tt.position),nh.add(ex[ut]),tt.up.copy(nx[ut]),tt.lookAt(nh),tt.updateMatrixWorld(),xt.makeTranslation(-wa.x,-wa.y,-wa.z),yd.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(yd,tt.coordinateSystem,tt.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(G.map),i.clear());let tt=G.getViewport(ut);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),Y.viewport(a)}n=G.getFrustum(ut),M(f,w,Dt,it,ft,this.type)}G.isPointLightShadow!==!0&&this.type===pr&&v(G,w),G.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(F,T,k)};function v(x,f){let w=t.update(b);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,m.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),x.mapPass===null?x.mapPass=new Wn(s.x,s.y,{format:hs,type:li}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),d.uniforms.shadow_pass.value=x.map.depthTexture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(f,null,w,d,b,null),m.uniforms.shadow_pass.value=x.mapPass.texture,m.uniforms.resolution.value.set(x.map.width,x.map.height),m.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(f,null,w,m,b,null)}function E(x,f,w,F){let T=null,k=w.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(k!==void 0)T=k;else if(T=w.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let Y=T.uuid,I=f.uuid,z=h[Y];z===void 0&&(z={},h[Y]=z);let H=z[I];H===void 0&&(H=T.clone(),z[I]=H,f.addEventListener("dispose",C)),T=H}if(T.visible=f.visible,T.wireframe=f.wireframe,F===pr?T.side=f.shadowSide!==null?f.shadowSide:f.side:T.side=f.shadowSide!==null?f.shadowSide:p[f.side],T.alphaMap=f.alphaMap,T.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,T.map=f.map,T.clipShadows=f.clipShadows,T.clippingPlanes=f.clippingPlanes,T.clipIntersection=f.clipIntersection,T.displacementMap=f.displacementMap,T.displacementScale=f.displacementScale,T.displacementBias=f.displacementBias,T.wireframeLinewidth=f.wireframeLinewidth,T.linewidth=f.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Y=i.properties.get(T);Y.light=w}return T}function M(x,f,w,F,T,k){if(x.visible===!1)return;if(x.layers.test(T)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&k===pr)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,x.matrixWorld);let z=t.update(x),H=x.material;if(Array.isArray(H)){let it=z.groups;for(let G=0,ot=it.length;G<ot;G++){let W=it[G],X=H[W.materialIndex];if(X&&X.visible){let ft=E(x,X,F,k);x.onBeforeShadow(i,x,f,w,z,ft,W),i.renderBufferDirect(w,null,z,ft,x,W),x.onAfterShadow(i,x,f,w,z,ft,W)}}}else if(H.visible){let it=E(x,H,F,k);x.onBeforeShadow(i,x,f,w,z,it,null),i.renderBufferDirect(w,null,z,it,x,null),x.onAfterShadow(i,x,f,w,z,it,null)}}let I=x.children;for(let z=0,H=I.length;z<H;z++)M(I[z],f,w,F,T,k)}function C(x){x.target.removeEventListener("dispose",C);for(let w in h){let F=h[w],T=x.target.uuid;T in F&&(F[T].dispose(),delete F[T])}}}function sx(i,t){function e(){let U=!1,st=new We,St=null,It=new We(0,0,0,0);return{setMask:function(Bt){St!==Bt&&!U&&(i.colorMask(Bt,Bt,Bt,Bt),St=Bt)},setLocked:function(Bt){U=Bt},setClear:function(Bt,Ht,P,L,q){q===!0&&(Bt*=L,Ht*=L,P*=L),st.set(Bt,Ht,P,L),It.equals(st)===!1&&(i.clearColor(Bt,Ht,P,L),It.copy(st))},reset:function(){U=!1,St=null,It.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,St=null,It=null,Bt=null;return{setReversed:function(Ht){if(st!==Ht){let P=t.get("EXT_clip_control");Ht?P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT):P.clipControlEXT(P.LOWER_LEFT_EXT,P.NEGATIVE_ONE_TO_ONE_EXT),st=Ht;let L=Bt;Bt=null,this.setClear(L)}},getReversed:function(){return st},setTest:function(Ht){Ht?bt(i.DEPTH_TEST):jt(i.DEPTH_TEST)},setMask:function(Ht){St!==Ht&&!U&&(i.depthMask(Ht),St=Ht)},setFunc:function(Ht){if(st&&(Ht=Vu[Ht]),It!==Ht){switch(Ht){case oo:i.depthFunc(i.NEVER);break;case lo:i.depthFunc(i.ALWAYS);break;case co:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case ho:i.depthFunc(i.EQUAL);break;case uo:i.depthFunc(i.GEQUAL);break;case fo:i.depthFunc(i.GREATER);break;case po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=Ht}},setLocked:function(Ht){U=Ht},setClear:function(Ht){Bt!==Ht&&(Bt=Ht,st&&(Ht=1-Ht),i.clearDepth(Ht))},reset:function(){U=!1,St=null,It=null,Bt=null,st=!1}}}function s(){let U=!1,st=null,St=null,It=null,Bt=null,Ht=null,P=null,L=null,q=null;return{setTest:function(pt){U||(pt?bt(i.STENCIL_TEST):jt(i.STENCIL_TEST))},setMask:function(pt){st!==pt&&!U&&(i.stencilMask(pt),st=pt)},setFunc:function(pt,nt,Ut){(St!==pt||It!==nt||Bt!==Ut)&&(i.stencilFunc(pt,nt,Ut),St=pt,It=nt,Bt=Ut)},setOp:function(pt,nt,Ut){(Ht!==pt||P!==nt||L!==Ut)&&(i.stencilOp(pt,nt,Ut),Ht=pt,P=nt,L=Ut)},setLocked:function(pt){U=pt},setClear:function(pt){q!==pt&&(i.clearStencil(pt),q=pt)},reset:function(){U=!1,st=null,St=null,It=null,Bt=null,Ht=null,P=null,L=null,q=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,c={},p={},d={},m=new WeakMap,u=[],b=null,g=!1,_=null,v=null,E=null,M=null,C=null,x=null,f=null,w=new se(0,0,0),F=0,T=!1,k=null,Y=null,I=null,z=null,H=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ot=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=ot>=1):W.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=ot>=2);let X=null,ft={},ut=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),tt=new We().fromArray(ut),xt=new We().fromArray(Dt);function Ft(U,st,St,It){let Bt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(U,Ht),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let P=0;P<St;P++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(st+P,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Ht}let Ot={};Ot[i.TEXTURE_2D]=Ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(js),ne(!1),Ce(Ec),bt(i.CULL_FACE),Wt(Es);function bt(U){c[U]!==!0&&(i.enable(U),c[U]=!0)}function jt(U){c[U]!==!1&&(i.disable(U),c[U]=!1)}function J(U,st){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===st&&d[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),d[i.DRAW_FRAMEBUFFER]=st,d[i.READ_FRAMEBUFFER]=st,!0):d[U]===st?!1:(i.bindFramebuffer(U,st),d[U]=st,!0)}function O(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function at(U,st){let St=u,It=!1;if(U){St=m.get(st),St===void 0&&(St=[],m.set(st,St));let Bt=U.textures;if(St.length!==Bt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,P=Bt.length;Ht<P;Ht++)St[Ht]=i.COLOR_ATTACHMENT0+Ht;St.length=Bt.length,It=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,It=!0);It&&i.drawBuffers(St)}function Mt(U){return b!==U?(i.useProgram(U),b=U,!0):!1}let vt={[ws]:i.FUNC_ADD,[hu]:i.FUNC_SUBTRACT,[uu]:i.FUNC_REVERSE_SUBTRACT};vt[du]=i.MIN,vt[fu]=i.MAX;let Kt={[pu]:i.ZERO,[mu]:i.ONE,[gu]:i.SRC_COLOR,[Ac]:i.SRC_ALPHA,[Su]:i.SRC_ALPHA_SATURATE,[vu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[_u]:i.ONE_MINUS_SRC_COLOR,[Rc]:i.ONE_MINUS_SRC_ALPHA,[Mu]:i.ONE_MINUS_DST_COLOR,[yu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function Wt(U,st,St,It,Bt,Ht,P,L,q,pt){if(U===Es){g===!0&&(jt(i.BLEND),g=!1);return}if(g===!1&&(bt(i.BLEND),g=!0),U!==cu){if(U!==_||pt!==T){if((v!==ws||C!==ws)&&(i.blendEquation(i.FUNC_ADD),v=ws,C=ws),pt)switch(U){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pe("WebGLState: Invalid blending: ",U);break}else switch(U){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wc:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",U);break}E=null,M=null,x=null,f=null,w.set(0,0,0),F=0,_=U,T=pt}return}Bt=Bt||st,Ht=Ht||St,P=P||It,(st!==v||Bt!==C)&&(i.blendEquationSeparate(vt[st],vt[Bt]),v=st,C=Bt),(St!==E||It!==M||Ht!==x||P!==f)&&(i.blendFuncSeparate(Kt[St],Kt[It],Kt[Ht],Kt[P]),E=St,M=It,x=Ht,f=P),(L.equals(w)===!1||q!==F)&&(i.blendColor(L.r,L.g,L.b,q),w.copy(L),F=q),_=U,T=!1}function ue(U,st){U.side===nn?jt(i.CULL_FACE):bt(i.CULL_FACE);let St=U.side===ln;st&&(St=!St),ne(St),U.blending===mr&&U.transparent===!1?Wt(Es):Wt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let It=U.stencilWrite;o.setTest(It),It&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(U){k!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),k=U)}function Ce(U){U!==au?(bt(i.CULL_FACE),U!==Y&&(U===Ec?i.cullFace(i.BACK):U===ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):jt(i.CULL_FACE),Y=U}function Pe(U){U!==I&&(G&&i.lineWidth(U),I=U)}function _e(U,st,St){U?(bt(i.POLYGON_OFFSET_FILL),(z!==st||H!==St)&&(z=st,H=St,a.getReversed()&&(st=-st,St=-St),i.polygonOffset(st,St))):jt(i.POLYGON_OFFSET_FILL)}function be(U){U?bt(i.SCISSOR_TEST):jt(i.SCISSOR_TEST)}function Et(U){U===void 0&&(U=i.TEXTURE0+it-1),X!==U&&(i.activeTexture(U),X=U)}function D(U,st,St){St===void 0&&(X===null?St=i.TEXTURE0+it-1:St=X);let It=ft[St];It===void 0&&(It={type:void 0,texture:void 0},ft[St]=It),(It.type!==U||It.texture!==st)&&(X!==St&&(i.activeTexture(St),X=St),i.bindTexture(U,st||Ot[U]),It.type=U,It.texture=st)}function kt(){let U=ft[X];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(U){pe("WebGLState:",U)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(U){pe("WebGLState:",U)}}function ct(){try{i.texSubImage2D(...arguments)}catch(U){pe("WebGLState:",U)}}function Qt(){try{i.texSubImage3D(...arguments)}catch(U){pe("WebGLState:",U)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){pe("WebGLState:",U)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(U){pe("WebGLState:",U)}}function R(){try{i.texStorage2D(...arguments)}catch(U){pe("WebGLState:",U)}}function y(){try{i.texStorage3D(...arguments)}catch(U){pe("WebGLState:",U)}}function Z(){try{i.texImage2D(...arguments)}catch(U){pe("WebGLState:",U)}}function mt(){try{i.texImage3D(...arguments)}catch(U){pe("WebGLState:",U)}}function dt(U){return p[U]!==void 0?p[U]:i.getParameter(U)}function Ct(U,st){p[U]!==st&&(i.pixelStorei(U,st),p[U]=st)}function yt(U){tt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),tt.copy(U))}function et(U){xt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),xt.copy(U))}function j(U,st){let St=h.get(st);St===void 0&&(St=new WeakMap,h.set(st,St));let It=St.get(U);It===void 0&&(It=i.getUniformBlockIndex(st,U.name),i.uniformBlockBinding(st,It,It),St.set(U,It))}function Lt(U,st,St){let Bt=h.get(st).get(U);l[Bt]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,St),l[Bt]=St)}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},p={},X=null,ft={},d={},l={},m=new WeakMap,u=[],b=null,g=!1,_=null,v=null,E=null,M=null,C=null,x=null,f=null,w=new se(0,0,0),F=0,T=!1,k=null,Y=null,I=null,z=null,H=null,tt.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:jt,bindFramebuffer:J,getBoundFramebuffer:O,drawBuffers:at,useProgram:Mt,setBlending:Wt,setMaterial:ue,setFlipSided:ne,setCullFace:Ce,setLineWidth:Pe,setPolygonOffset:_e,setScissorTest:be,activeTexture:Et,bindTexture:D,unbindTexture:kt,compressedTexImage2D:Pt,compressedTexImage3D:Nt,texImage2D:Z,texImage3D:mt,pixelStorei:Ct,getParameter:dt,updateUBOMapping:j,uniformBlockBinding:Lt,texStorage2D:R,texStorage3D:y,texSubImage2D:ct,texSubImage3D:Qt,compressedTexSubImage2D:lt,compressedTexSubImage3D:At,scissor:yt,viewport:et,reset:Xt}}function rx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Gt,c=new WeakMap,p=new Set,d,m=new WeakMap,u=new Set,b=new FinalizationRegistry(R=>u.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,y){return g?new OffscreenCanvas(R,y):Gr("canvas")}function v(R,y,Z){let mt=1,dt=At(R);if((dt.width>Z||dt.height>Z)&&(mt=Z/Math.max(dt.width,dt.height)),mt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ct=Math.floor(mt*dt.width),yt=Math.floor(mt*dt.height);d===void 0&&(d=_(Ct,yt));let et=y?_(Ct,yt):d;return et.width=Ct,et.height=yt,et.getContext("2d").drawImage(R,0,0,Ct,yt),me("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Ct+"x"+yt+")."),et}else return"data"in R&&me("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),R;return R}function E(R){return R.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,y,Z,mt,dt,Ct=!1){if(R!==null){if(i[R]!==void 0)return i[R];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;mt&&(yt=t.get("EXT_texture_norm16"),yt||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=y;if(y===i.RED&&(Z===i.FLOAT&&(et=i.R32F),Z===i.HALF_FLOAT&&(et=i.R16F),Z===i.UNSIGNED_BYTE&&(et=i.R8),Z===i.UNSIGNED_SHORT&&yt&&(et=yt.R16_EXT),Z===i.SHORT&&yt&&(et=yt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.R8UI),Z===i.UNSIGNED_SHORT&&(et=i.R16UI),Z===i.UNSIGNED_INT&&(et=i.R32UI),Z===i.BYTE&&(et=i.R8I),Z===i.SHORT&&(et=i.R16I),Z===i.INT&&(et=i.R32I)),y===i.RG&&(Z===i.FLOAT&&(et=i.RG32F),Z===i.HALF_FLOAT&&(et=i.RG16F),Z===i.UNSIGNED_BYTE&&(et=i.RG8),Z===i.UNSIGNED_SHORT&&yt&&(et=yt.RG16_EXT),Z===i.SHORT&&yt&&(et=yt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RG8UI),Z===i.UNSIGNED_SHORT&&(et=i.RG16UI),Z===i.UNSIGNED_INT&&(et=i.RG32UI),Z===i.BYTE&&(et=i.RG8I),Z===i.SHORT&&(et=i.RG16I),Z===i.INT&&(et=i.RG32I)),y===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Z===i.UNSIGNED_INT&&(et=i.RGB32UI),Z===i.BYTE&&(et=i.RGB8I),Z===i.SHORT&&(et=i.RGB16I),Z===i.INT&&(et=i.RGB32I)),y===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Z===i.UNSIGNED_INT&&(et=i.RGBA32UI),Z===i.BYTE&&(et=i.RGBA8I),Z===i.SHORT&&(et=i.RGBA16I),Z===i.INT&&(et=i.RGBA32I)),y===i.RGB&&(Z===i.UNSIGNED_SHORT&&yt&&(et=yt.RGB16_EXT),Z===i.SHORT&&yt&&(et=yt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),y===i.RGBA){let j=Ct?kr:Le.getTransfer(dt);Z===i.FLOAT&&(et=i.RGBA32F),Z===i.HALF_FLOAT&&(et=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(et=j===Be?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&yt&&(et=yt.RGBA16_EXT),Z===i.SHORT&&yt&&(et=yt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function f(R,y){let Z;return R?y===null||y===oi||y===As?Z=i.DEPTH24_STENCIL8:y===Ln?Z=i.DEPTH32F_STENCIL8:y===gr&&(Z=i.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===oi||y===As?Z=i.DEPTH_COMPONENT24:y===Ln?Z=i.DEPTH_COMPONENT32F:y===gr&&(Z=i.DEPTH_COMPONENT16),Z}function w(R,y){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Je&&R.minFilter!==Cn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function F(R){let y=new WeakRef(R);n.get(R).__ref=y,u.add(y),b.register(R,y,y)}function T(R){let y=n.get(R).__ref;y!==void 0&&(u.delete(y),b.unregister(y))}function k(R){I(R.target)}function Y(R){z(R.target)}function I(R){R.removeEventListener("dispose",k),T(R),it(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&p.delete(R)}function z(R){R.removeEventListener("dispose",Y),T(R),ot(R)}function H(){for(let R of u){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?z(y):I(y))}u.clear(),p.clear()}function it(R){let y=n.get(R);if(y.__webglInit===void 0)return;let Z=R.source,mt=m.get(Z);if(mt){let dt=mt[y.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&G(R),Object.keys(mt).length===0&&m.delete(Z)}n.remove(R)}function G(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let Z=R.source,mt=m.get(Z);delete mt[y.__cacheKey],a.memory.textures--}function ot(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let Z=R.depthTexture;if(Z&&Z.renderTarget===R&&I(Z),R.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(y.__webglFramebuffer[dt]))for(let Ct=0;Ct<y.__webglFramebuffer[dt].length;Ct++)i.deleteFramebuffer(y.__webglFramebuffer[dt][Ct]);else i.deleteFramebuffer(y.__webglFramebuffer[dt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[dt])}else{if(Array.isArray(y.__webglFramebuffer))for(let dt=0;dt<y.__webglFramebuffer.length;dt++)i.deleteFramebuffer(y.__webglFramebuffer[dt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let dt=0;dt<y.__webglColorRenderbuffer.length;dt++)y.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[dt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let mt=R.textures;for(let dt=0,Ct=mt.length;dt<Ct;dt++){let yt=n.get(mt[dt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(mt[dt])}n.remove(R)}let W=0;function X(){W=0}function ft(){return W}function ut(R){W=R}function Dt(){let R=W;return R>=s.maxTextures&&me("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function tt(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function xt(R,y){let Z=n.get(R);if(R.isVideoTexture&&Qt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Z.__version!==R.version){let mt=R.image;if(mt===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(Z,R,y);return}}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+y)}function Ft(R,y){let Z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){Wt(Z,R,y);return}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+y)}function Ot(R,y){let Z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){Wt(Z,R,y);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+y)}function bt(R,y){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){ue(Z,R,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+y)}let jt={[Qs]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},J={[Je]:i.NEAREST,[Wo]:i.NEAREST_MIPMAP_NEAREST,[Fc]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Cu]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},O={[Du]:i.NEVER,[Xc]:i.ALWAYS,[Nu]:i.LESS,[Hc]:i.LEQUAL,[Uu]:i.EQUAL,[Wc]:i.GEQUAL,[Fu]:i.GREATER,[Ou]:i.NOTEQUAL};function at(R,y){let Z=y.magFilter,mt=y.minFilter;if(y.type===Ln&&y.format!==yi&&y.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((Z!==Je||mt!==Je&&mt!==Wo)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Je,mt=mt!==Je&&mt!==Cn&&y.mipmaps.length>0?Wo:Je),i.texParameteri(R,i.TEXTURE_WRAP_S,jt[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,jt[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,jt[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,J[Z]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,J[mt]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,O[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Je||y.minFilter!==Fc&&y.minFilter!==Ts||y.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Mt(R,y){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",k),F(y));let mt=y.source,dt=m.get(mt);dt===void 0&&(dt={},m.set(mt,dt));let Ct=tt(y);if(Ct!==R.__cacheKey){dt[Ct]===void 0&&(dt[Ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),dt[Ct].usedTimes++;let yt=dt[R.__cacheKey];yt!==void 0&&(dt[R.__cacheKey].usedTimes--,yt.usedTimes===0&&G(y)),R.__cacheKey=Ct,R.__webglTexture=dt[Ct].texture}return Z}function vt(R,y,Z){return Math.floor(Math.floor(R/Z)/y)}function Kt(R,y,Z,mt){let Ct=R.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,Z,mt,y.data);else{Ct.sort((Xt,U)=>Xt.start-U.start);let yt=0;for(let Xt=1;Xt<Ct.length;Xt++){let U=Ct[yt],st=Ct[Xt],St=U.start+U.count,It=vt(st.start,y.width,4),Bt=vt(U.start,y.width,4);st.start<=St+1&&It===Bt&&vt(st.start+st.count-1,y.width,4)===It?U.count=Math.max(U.count,st.start+st.count-U.start):(++yt,Ct[yt]=st)}Ct.length=yt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),Lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Xt=0,U=Ct.length;Xt<U;Xt++){let st=Ct[Xt],St=Math.floor(st.start/4),It=Math.ceil(st.count/4),Bt=St%y.width,Ht=Math.floor(St/y.width),P=It,L=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,Bt,Ht,P,L,Z,mt,y.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function Wt(R,y,Z){let mt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(mt=i.TEXTURE_3D);let dt=Mt(R,y),Ct=y.source;e.bindTexture(mt,R.__webglTexture,i.TEXTURE0+Z);let yt=n.get(Ct);if(Ct.version!==yt.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let L=Le.getPrimaries(Le.workingColorSpace),q=y.colorSpace===ki?null:Le.getPrimaries(y.colorSpace),pt=y.colorSpace===ki||L===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let j=v(y.image,!1,s.maxTextureSize);j=lt(y,j);let Lt=r.convert(y.format,y.colorSpace),Xt=r.convert(y.type),U=x(y.internalFormat,Lt,Xt,y.normalized,y.colorSpace,y.isVideoTexture);at(mt,y);let st,St=y.mipmaps,It=y.isVideoTexture!==!0,Bt=yt.__version===void 0||dt===!0,Ht=Ct.dataReady,P=w(y,j);if(y.isDepthTexture)U=f(y.format===Ti,y.type),Bt&&(It?e.texStorage2D(i.TEXTURE_2D,1,U,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,U,j.width,j.height,0,Lt,Xt,null));else if(y.isDataTexture)if(St.length>0){It&&Bt&&e.texStorage2D(i.TEXTURE_2D,P,U,St[0].width,St[0].height);for(let L=0,q=St.length;L<q;L++)st=St[L],It?Ht&&e.texSubImage2D(i.TEXTURE_2D,L,0,0,st.width,st.height,Lt,Xt,st.data):e.texImage2D(i.TEXTURE_2D,L,U,st.width,st.height,0,Lt,Xt,st.data);y.generateMipmaps=!1}else It?(Bt&&e.texStorage2D(i.TEXTURE_2D,P,U,j.width,j.height),Ht&&Kt(y,j,Lt,Xt)):e.texImage2D(i.TEXTURE_2D,0,U,j.width,j.height,0,Lt,Xt,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){It&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,P,U,St[0].width,St[0].height,j.depth);for(let L=0,q=St.length;L<q;L++)if(st=St[L],y.format!==ci)if(Lt!==null)if(It){if(Ht)if(y.layerUpdates.size>0){let pt=th(st.width,st.height,y.format,y.type);for(let nt of y.layerUpdates){let Ut=st.data.subarray(nt*pt/st.data.BYTES_PER_ELEMENT,(nt+1)*pt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,L,0,0,nt,st.width,st.height,1,Lt,Ut)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,L,0,0,0,st.width,st.height,j.depth,Lt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,L,U,st.width,st.height,j.depth,0,st.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,L,0,0,0,st.width,st.height,j.depth,Lt,Xt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,L,U,st.width,st.height,j.depth,0,Lt,Xt,st.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{It&&Bt&&e.texStorage2D(i.TEXTURE_2D,P,U,St[0].width,St[0].height);for(let L=0,q=St.length;L<q;L++)st=St[L],y.format!==ci?Lt!==null?It?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,L,0,0,st.width,st.height,Lt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,L,U,st.width,st.height,0,st.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?Ht&&e.texSubImage2D(i.TEXTURE_2D,L,0,0,st.width,st.height,Lt,Xt,st.data):e.texImage2D(i.TEXTURE_2D,L,U,st.width,st.height,0,Lt,Xt,st.data)}else if(y.isDataArrayTexture)if(It){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,P,U,j.width,j.height,j.depth),Ht)if(y.layerUpdates.size>0){let L=th(j.width,j.height,y.format,y.type);for(let q of y.layerUpdates){let pt=j.data.subarray(q*L/j.data.BYTES_PER_ELEMENT,(q+1)*L/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,j.width,j.height,1,Lt,Xt,pt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Lt,Xt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,j.width,j.height,j.depth,0,Lt,Xt,j.data);else if(y.isData3DTexture)It?(Bt&&e.texStorage3D(i.TEXTURE_3D,P,U,j.width,j.height,j.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Lt,Xt,j.data)):e.texImage3D(i.TEXTURE_3D,0,U,j.width,j.height,j.depth,0,Lt,Xt,j.data);else if(y.isFramebufferTexture){if(Bt)if(It)e.texStorage2D(i.TEXTURE_2D,P,U,j.width,j.height);else{let L=j.width,q=j.height;for(let pt=0;pt<P;pt++)e.texImage2D(i.TEXTURE_2D,pt,U,L,q,0,Lt,Xt,null),L>>=1,q>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let L=i.canvas;if(L.getAttribute("content")!=="drawable"&&L.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==L){L.appendChild(j),p.add(y),L.onpaint=Ut=>{let ye=Ut.changedElements;for(let re of p)ye.includes(re.image)&&(re.needsUpdate=!0)},L.requestPaint();return}let q;try{q=L.getElementImageDefaultSize(j)}catch(Ut){if(Ut.name!=="InvalidStateError")throw Ut;L.requestPaint();return}let pt=Math.ceil(q.width),nt=Math.ceil(q.height);if(pt===0||nt===0)return;(Bt||R.__width!==pt||R.__height!==nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,pt,nt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=pt,R.__height=nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:pt,height:nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(It&&Bt){let L=At(St[0]);e.texStorage2D(i.TEXTURE_2D,P,U,L.width,L.height)}for(let L=0,q=St.length;L<q;L++)st=St[L],It?Ht&&e.texSubImage2D(i.TEXTURE_2D,L,0,0,Lt,Xt,st):e.texImage2D(i.TEXTURE_2D,L,U,Lt,Xt,st);y.generateMipmaps=!1}else if(It){if(Bt){let L=At(j);e.texStorage2D(i.TEXTURE_2D,P,U,L.width,L.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Xt,j)}else e.texImage2D(i.TEXTURE_2D,0,U,Lt,Xt,j);E(y)&&y.mipmapsAutoUpdate===!0&&M(mt),yt.__version=Ct.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ue(R,y,Z){if(y.image.length!==6)return;let mt=Mt(R,y),dt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Z);let Ct=n.get(dt);if(dt.version!==Ct.__version||mt===!0){e.activeTexture(i.TEXTURE0+Z);let yt=Le.getPrimaries(Le.workingColorSpace),et=y.colorSpace===ki?null:Le.getPrimaries(y.colorSpace),j=y.colorSpace===ki||yt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let Lt=y.isCompressedTexture||y.image[0].isCompressedTexture,Xt=y.image[0]&&y.image[0].isDataTexture,U=[];for(let nt=0;nt<6;nt++)!Lt&&!Xt?U[nt]=v(y.image[nt],!0,s.maxCubemapSize):U[nt]=Xt?y.image[nt].image:y.image[nt],U[nt]=lt(y,U[nt]);let st=U[0],St=r.convert(y.format,y.colorSpace),It=r.convert(y.type),Bt=x(y.internalFormat,St,It,y.normalized,y.colorSpace),Ht=y.isVideoTexture!==!0,P=Ct.__version===void 0||mt===!0,L=dt.dataReady,q=w(y,st);at(i.TEXTURE_CUBE_MAP,y);let pt;if(y.isDepthTexture){if(Bt=f(y.format===Ti,y.type),P)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,st.width,st.height);else for(let nt=0;nt<6;nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Bt,st.width,st.height,0,St,It,null)}else if(Lt){Ht&&P&&e.texStorage2D(i.TEXTURE_CUBE_MAP,q,Bt,st.width,st.height);for(let nt=0;nt<6;nt++){pt=U[nt].mipmaps;for(let Ut=0;Ut<pt.length;Ut++){let ye=pt[Ut];y.format!==ci?St!==null?Ht?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,0,0,ye.width,ye.height,St,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,Bt,ye.width,ye.height,0,ye.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,0,0,ye.width,ye.height,St,It,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,Bt,ye.width,ye.height,0,St,It,ye.data)}}}else{if(pt=y.mipmaps,Ht&&P){pt.length>0&&q++;let nt=At(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,q,Bt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Xt){Ht?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,U[nt].width,U[nt].height,St,It,U[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Bt,U[nt].width,U[nt].height,0,St,It,U[nt].data);for(let Ut=0;Ut<pt.length;Ut++){let re=pt[Ut].image[nt].image;Ht?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,0,0,re.width,re.height,St,It,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,Bt,re.width,re.height,0,St,It,re.data)}}else{Ht?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,St,It,U[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Bt,St,It,U[nt]);for(let Ut=0;Ut<pt.length;Ut++){let ye=pt[Ut];Ht?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,0,0,St,It,ye.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,Bt,St,It,ye.image[nt])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Ct.__version=dt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ne(R,y,Z,mt,dt,Ct){let yt=r.convert(Z.format,Z.colorSpace),et=r.convert(Z.type),j=x(Z.internalFormat,yt,et,Z.normalized,Z.colorSpace),Lt=n.get(y),Xt=n.get(Z);if(Xt.__renderTarget=y,!Lt.__hasExternalTextures){let U=Math.max(1,y.width>>Ct),st=Math.max(1,y.height>>Ct);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Ct,j,U,st,y.depth,0,yt,et,null):e.texImage2D(dt,Ct,j,U,st,0,yt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,dt,Xt.__webglTexture,0,Nt(y)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,dt,Xt.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(R,y,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let mt=y.depthTexture,dt=mt&&mt.isDepthTexture?mt.type:null,Ct=f(y.stencilBuffer,dt),yt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(y),Ct,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(y),Ct,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,R)}else{let mt=y.textures;for(let dt=0;dt<mt.length;dt++){let Ct=mt[dt],yt=r.convert(Ct.format,Ct.colorSpace),et=r.convert(Ct.type),j=x(Ct.internalFormat,yt,et,Ct.normalized,Ct.colorSpace);ct(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(y),j,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(y),j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(R,y,Z){let mt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(y.depthTexture);dt.__renderTarget=y;let Ct=mt?y.depthTexture.image[0]:y.depthTexture.image;(!dt.__webglTexture||Ct.width!==y.width||Ct.height!==y.height)&&(Ct.width=y.width,Ct.height=y.height,y.depthTexture.needsUpdate=!0),mt?bt(y.depthTexture,0):xt(y.depthTexture,0);let yt=dt.__webglTexture,et=Nt(y),j=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Lt=y.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===yi)ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,j,yt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,j,yt,0);else if(y.depthTexture.format===Ti)ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,j,yt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,j,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(R){let y=n.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let mt=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),mt){let dt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,mt.removeEventListener("dispose",dt)};mt.addEventListener("dispose",dt),y.__depthDisposeCallback=dt}y.__boundDepthTexture=mt}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(Z)for(let mt=0;mt<6;mt++)Pe(y.__webglFramebuffer[mt],R,mt);else R.texture.mipmaps.length>0?Pe(y.__webglFramebuffer[0],R,0):Pe(y.__webglFramebuffer,R,0);else if(Z){y.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[mt]),y.__webglDepthbuffer[mt]===void 0)y.__webglDepthbuffer[mt]=i.createRenderbuffer(),Ce(y.__webglDepthbuffer[mt],R,!1);else{let dt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=y.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ce(y.__webglDepthbuffer,R,!1);else{let dt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(R,y,Z){let mt=n.get(R);y!==void 0&&ne(mt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&_e(R)}function Et(R){let y=R.texture,Z=n.get(R),mt=n.get(y);R.addEventListener("dispose",Y),F(R);let dt=R.textures,Ct=R.isWebGLCubeRenderTarget===!0,yt=dt.length>1;if(yt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=y.version,a.memory.textures++),Ct){Z.__webglFramebuffer=[];for(let et=0;et<6;et++)if(y.mipmaps.length>0){Z.__webglFramebuffer[et]=[];for(let j=0;j<y.mipmaps.length;j++)Z.__webglFramebuffer[et][j]=i.createFramebuffer()}else Z.__webglFramebuffer[et]=i.createFramebuffer()}else{if(y.mipmaps.length>0){Z.__webglFramebuffer=[];for(let et=0;et<y.mipmaps.length;et++)Z.__webglFramebuffer[et]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(yt)for(let et=0,j=dt.length;et<j;et++){let Lt=n.get(dt[et]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let et=0;et<dt.length;et++){let j=dt[et];Z.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[et]);let Lt=r.convert(j.format,j.colorSpace),Xt=r.convert(j.type),U=x(j.internalFormat,Lt,Xt,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),st=Nt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,U,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Z.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(Z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),at(i.TEXTURE_CUBE_MAP,y);for(let et=0;et<6;et++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)ne(Z.__webglFramebuffer[et][j],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,j);else ne(Z.__webglFramebuffer[et],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);E(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let et=0,j=dt.length;et<j;et++){let Lt=dt[et],Xt=n.get(Lt),U=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Xt.__webglTexture),at(U,Lt),ne(Z.__webglFramebuffer,R,Lt,i.COLOR_ATTACHMENT0+et,U,0),E(Lt)&&M(U)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,mt.__webglTexture),at(et,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)ne(Z.__webglFramebuffer[j],R,y,i.COLOR_ATTACHMENT0,et,j);else ne(Z.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,et,0);E(y)?M(et):y.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&_e(R)}function D(R){let y=R.textures;for(let Z=0,mt=y.length;Z<mt;Z++){let dt=y[Z];if(E(dt)&&dt.mipmapsAutoUpdate===!0){let Ct=C(R),yt=n.get(dt).__webglTexture;e.bindTexture(Ct,yt),M(Ct),e.unbindTexture()}}}let kt=[];function Pt(R){if(R.samples>0){if(ct(R)===!1){let y=R.textures,Z=R.width,mt=R.height,dt=i.COLOR_BUFFER_BIT,Ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(R),et=y.length>1;if(et)for(let Lt=0;Lt<y.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Lt=0;Lt<y.length;Lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Lt]);let Xt=n.get(y[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,Z,mt,0,0,Z,mt,dt,i.NEAREST),l===!0&&(kt.length=0,kt.push(i.COLOR_ATTACHMENT0+Lt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&kt.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let Lt=0;Lt<y.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Lt]);let Xt=n.get(y[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Nt(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Qt(R){let y=a.render.frame;c.get(R)!==y&&(c.set(R,y),R.update())}function lt(R,y){let Z=R.colorSpace,mt=R.format,dt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Z!==zr&&Z!==ki&&(Le.getTransfer(Z)===Be?(mt!==ci||dt!==Un)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",Z)),y}function At(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=Dt,this.resetTextureUnits=X,this.getTextureUnits=ft,this.setTextureUnits=ut,this.setTexture2D=xt,this.setTexture2DArray=Ft,this.setTexture3D=Ot,this.setTextureCube=bt,this.rebindTextures=be,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ct,this.dispose=H}function ax(i,t){function e(n,s=ki){let r,a=Le.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oc)return i.BYTE;if(n===Bc)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Gc)return i.ALPHA;if(n===Vc)return i.RGB;if(n===ci)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===$o)return i.RED;if(n===Zo)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===Jo)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===_a||n===xa||n===ya||n===va)if(a===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Qo||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl||n===rl||n===al||n===Ma||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return a===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return r.COMPRESSED_R11_EAC;if(n===al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===bl||n===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sl)return a===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Tl||n===Sa||n===Al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ox=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bi({vertexShader:ox,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,p=null,d=null,m=null,u=null,b=typeof XRWebGLBinding<"u",g=new hh,_={},v=e.getContextAttributes(),E=null,M=null,C=[],x=[],f=new Gt,w=null,F=null,T=new Rn;T.viewport=new We;let k=new Rn;k.viewport=new We;let Y=[T,k],I=new Vo,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let xt=C[tt];return xt===void 0&&(xt=new rr,C[tt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(tt){let xt=C[tt];return xt===void 0&&(xt=new rr,C[tt]=xt),xt.getGripSpace()},this.getHand=function(tt){let xt=C[tt];return xt===void 0&&(xt=new rr,C[tt]=xt),xt.getHandSpace()};function it(tt){let xt=x.indexOf(tt.inputSource);if(xt===-1)return;let Ft=C[xt];Ft!==void 0&&(Ft.update(tt.inputSource,tt.frame,h||a),Ft.dispatchEvent({type:tt.type,data:tt.inputSource}))}function G(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ot);for(let tt=0;tt<C.length;tt++){let xt=x[tt];xt!==null&&(x[tt]=null,C[tt].disconnect(xt))}z=null,H=null,g.reset();for(let tt in _)delete _[tt];if(t.setRenderTarget(E),m=null,d=null,p=null,s=null,M=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(f.width,f.height,!1),F!==null){let tt=F.camera;tt.fov=F.fov,tt.zoom=F.zoom,tt.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ot),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(f),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ft=null,Ot=null,bt=null;v.depth&&(bt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ft=v.stencil?Ti:yi,Ot=v.stencil?As:oi);let jt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(jt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Wn(d.textureWidth,d.textureHeight,{format:ci,type:Un,depthTexture:new Bi(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Ft),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ft={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Ft),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Wn(m.framebufferWidth,m.framebufferHeight,{format:ci,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ot(tt){for(let xt=0;xt<tt.removed.length;xt++){let Ft=tt.removed[xt],Ot=x.indexOf(Ft);Ot>=0&&(x[Ot]=null,C[Ot].disconnect(Ft))}for(let xt=0;xt<tt.added.length;xt++){let Ft=tt.added[xt],Ot=x.indexOf(Ft);if(Ot===-1){for(let jt=0;jt<C.length;jt++)if(jt>=x.length){x.push(Ft),Ot=jt;break}else if(x[jt]===null){x[jt]=Ft,Ot=jt;break}if(Ot===-1)break}let bt=C[Ot];bt&&bt.connect(Ft)}}function W(tt,xt){xt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(xt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let xt=tt.near,Ft=tt.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(Ft=g.depthFar)),I.near=k.near=T.near=xt,I.far=k.far=T.far=Ft,(z!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,H=I.far),I.layers.mask=tt.layers.mask|6,T.layers.mask=I.layers.mask&-5,k.layers.mask=I.layers.mask&-3;let Ot=tt.parent,bt=I.cameras;W(I,Ot);for(let jt=0;jt<bt.length;jt++)W(bt[jt],Ot);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),F===null&&tt.isPerspectiveCamera&&(F={camera:tt,fov:tt.fov,zoom:tt.zoom}),X(tt,I,Ot)};function X(tt,xt,Ft){Ft===null?tt.matrix.copy(xt.matrixWorld):(tt.matrix.copy(Ft.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(xt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(xt.projectionMatrix),tt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=nr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(tt){return _[tt]};let ft=null;function ut(tt,xt){if(c=xt.getViewerPose(h||a),u=xt,c!==null){let Ft=c.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let Ot=!1;Ft.length!==I.cameras.length&&(I.cameras.length=0,Ot=!0);for(let O=0;O<Ft.length;O++){let at=Ft[O],Mt=null;if(m!==null)Mt=m.getViewport(at);else{let Kt=p.getViewSubImage(d,at);Mt=Kt.viewport,O===0&&(t.setRenderTargetTextures(M,Kt.colorTexture,Kt.depthStencilTexture),t.setRenderTarget(M))}let vt=Y[O];vt===void 0&&(vt=new Rn,vt.layers.enable(O),vt.viewport=new We,Y[O]=vt),vt.matrix.fromArray(at.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(at.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),O===0&&(I.matrix.copy(vt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ot===!0&&I.cameras.push(vt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=n.getBinding();let O=p.getDepthInformation(Ft[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(bt&&bt.includes("camera-access")&&b){t.state.unbindTexture(),p=n.getBinding();for(let O=0;O<Ft.length;O++){let at=Ft[O].camera;if(at){let Mt=_[at];Mt||(Mt=new $r,_[at]=Mt);let vt=p.getCameraImage(at);Mt.sourceTexture=vt}}}}for(let Ft=0;Ft<C.length;Ft++){let Ot=x[Ft],bt=C[Ft];Ot!==null&&bt!==void 0&&bt.update(Ot,xt,h||a)}ft&&ft(tt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),u=null}let Dt=new vd;Dt.setAnimationLoop(ut),this.setAnimationLoop=function(tt){ft=tt},this.dispose=function(){}}},cx=new ze,Pd=new xe;Pd.set(-1,0,0,0,1,0,0,0,1);function hx(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Kc(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,v,E,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),p(g,_)):_.isMeshPhongMaterial?(r(g,_),c(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),d(g,_),_.isMeshPhysicalMaterial&&m(g,_,M)):_.isMeshMatcapMaterial?(r(g,_),u(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),b(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,v,E):_.isSpriteMaterial?h(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===ln&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===ln&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let v=t.get(_),E=v.envMap,M=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pd),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,v,E){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*v,g.scale.value=E*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function p(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function d(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function m(g,_,v){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ln&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,_){_.matcap&&(g.matcap.value=_.matcap)}function b(g,_){let v=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ux(i,t,e,n){let s={},r={};function a(v,E){let M=E.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,E){let M=s[v.id];M===void 0&&(u(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let C=E.program;n.updateUBOMapping(v,C);let x=t.render.frame;r[v.id]!==x&&(h(v),r[v.id]=x)}function l(v){let E=i.createBuffer(),M=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function h(v){let E=s[v.id],M=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let x=0,f=M.length;x<f;x++){let w=M[x];if(Array.isArray(w))for(let F=0,T=w.length;F<T;F++)c(w[F],x,F,C);else c(w,x,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(v,E,M,C){if(d(v,E,M,C)===!0){let x=v.__offset,f=v.value;if(Array.isArray(f)){let w=0;for(let F=0;F<f.length;F++){let T=f[F],k=b(T,!0);p(T,v.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else p(f,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,v.__data)}}function p(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function d(v,E,M,C){let x=v.value,f=E+"_"+M;if(Array.isArray(x)){C[f]===void 0&&(C[f]=[]);let w=C[f],F=!1;for(let T=0;T<x.length;T++)m(x[T],w,T)===!0&&(F=!0);return F}return m(x,C,f)}function m(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let C=E[M];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function u(v){let E=v.uniforms,M=0,C=16;for(let f=0,w=E.length;f<w;f++){let F=Array.isArray(E[f])?E[f]:[E[f]];for(let T=0,k=F.length;T<k;T++){let Y=F[T],I=Array.isArray(Y.value)?Y.value:[Y.value],z=Array.isArray(E[f])||Array.isArray(Y.value),H=M;for(let G=0,ot=I.length;G<ot;G++){let W=I[G],X=b(W,z),ft=M%C,ut=ft%X.boundary,Dt=ft+ut;M+=ut,Dt!==0&&C-Dt<X.storage&&(M+=C-Dt),G===0&&(H=M),M+=X.storage}let it=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new it((M-H)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=H}}let x=M%C;return x>0&&(M+=C-x),v.__size=M,v.__cache={},this}function b(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):me("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let E=v.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function _(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:_}}var dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function fx(){return Ai===null&&(Ai=new Xr(dx,16,16,hs,li),Ai.name="DFG_LUT",Ai.minFilter=Cn,Ai.magFilter=Cn,Ai.wrapS=_i,Ai.wrapT=_i,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Dl=class{constructor(t={}){let{canvas:e=zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Un}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let b=m,g=new Set([Ko,Jo,Zo]),_=new Set([Un,oi,gr,As,qo,Yo]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,x=null,f=[],w=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,k=!1,Y=null,I=null,z=null,H=null;this._outputColorSpace=mn;let it=0,G=0,ot=null,W=-1,X=null,ft=new We,ut=new We,Dt=null,tt=new se(0),xt=0,Ft=e.width,Ot=e.height,bt=1,jt=null,J=null,O=new We(0,0,Ft,Ot),at=new We(0,0,Ft,Ot),Mt=!1,vt=new Qi,Kt=new vo,Wt=!1,ue=!1,ne=new ze,Ce=new V,Pe=new We,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Et(){return ot===null?bt:1}let D=n;function kt(S,B){return e.getContext(S,B)}let Pt,Nt,ct,Qt,lt,At,R,y,Z,mt,dt,Ct,yt,et,j,Lt,Xt,U,st,St,It,Bt,Ht;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",q,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),D===null){let B="webgl2";if(D=kt(B,S),D===null)throw kt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}P()}catch(S){throw e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),pe("WebGLRenderer: "+S.message),S}function P(){Pt=new E0(D),Pt.init(),It=new ax(D,Pt),Nt=new f0(D,Pt,t,It),ct=new sx(D,Pt),Nt.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),I=D.createFramebuffer(),z=D.createFramebuffer(),H=D.createFramebuffer(),Qt=new A0(D),lt=new W_,At=new rx(D,Pt,ct,lt,Nt,It,Qt),R=new b0(T),y=new Tp(D),Bt=new u0(D,y),Z=new w0(D,y,Qt,Bt),mt=new C0(D,Z,y,Bt,Qt),U=new R0(D,Nt,At),j=new p0(lt),dt=new H_(T,R,Pt,Nt,Bt,j),Ct=new hx(T,lt),yt=new q_,et=new j_(Pt),Xt=new h0(T,R,ct,mt,u,l),Lt=new ix(T,mt,Nt),Ht=new ux(D,Qt,Nt,ct),st=new d0(D,Pt,Qt),St=new T0(D,Pt,Qt),Qt.programs=dt.programs,T.capabilities=Nt,T.extensions=Pt,T.properties=lt,T.renderLists=yt,T.shadowMap=Lt,T.state=ct,T.info=Qt}b!==Un&&(F=new I0(b,e.width,e.height,o,s,r));let L=new uh(T,D);this.xr=L,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=Pt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Pt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(S){S===void 0||S===bt||(bt=S,this.setSize(Ft,Ot,!1))},this.getSize=function(S){return S.set(Ft,Ot)},this.setSize=function(S,B,rt=!0){if(L.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}Ft=S,Ot=B,e.width=Math.floor(S*bt),e.height=Math.floor(B*bt),rt===!0&&(e.style.width=S+"px",e.style.height=B+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(Ft*bt,Ot*bt).floor()},this.setDrawingBufferSize=function(S,B,rt){Ft=S,Ot=B,bt=rt,e.width=Math.floor(S*rt),e.height=Math.floor(B*rt),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,S,B)},this.setEffects=function(S){if(b===Un){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let B=0;B<S.length;B++)if(S[B].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ft)},this.getViewport=function(S){return S.copy(O)},this.setViewport=function(S,B,rt,K){S.isVector4?O.set(S.x,S.y,S.z,S.w):O.set(S,B,rt,K),ct.viewport(ft.copy(O).multiplyScalar(Et()).round())},this.getScissor=function(S){return S.copy(at)},this.setScissor=function(S,B,rt,K){S.isVector4?at.set(S.x,S.y,S.z,S.w):at.set(S,B,rt,K),ct.scissor(ut.copy(at).multiplyScalar(Et()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(S){ct.setScissorTest(Mt=S)},this.setOpaqueSort=function(S){jt=S},this.setTransparentSort=function(S){J=S},this.getClearColor=function(S){return S.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,rt=!0){let K=0;if(S){let Q=!1;if(ot!==null){let zt=ot.texture.format;Q=g.has(zt)}if(Q){let zt=ot.texture.type,ee=_.has(zt),Vt=Xt.getClearColor(),$t=Xt.getClearAlpha(),oe=Vt.r,fe=Vt.g,A=Vt.b;ee?(v[0]=oe,v[1]=fe,v[2]=A,v[3]=$t,D.clearBufferuiv(D.COLOR,0,v)):(E[0]=oe,E[1]=fe,E[2]=A,E[3]=$t,D.clearBufferiv(D.COLOR,0,E))}else K|=D.COLOR_BUFFER_BIT}B&&(K|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),Y=S},this.dispose=function(){e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),F!==null&&F.dispose(),Xt.dispose(),yt.dispose(),et.dispose(),At.dispose(),lt.dispose(),R.dispose(),mt.dispose(),Z.dispose(),Bt.dispose(),Ht.dispose(),dt.dispose(),L.dispose(),L.removeEventListener("sessionstart",fn),L.removeEventListener("sessionend",pn),an.stop()};function q(S){S.preventDefault(),Yc("WebGLRenderer: Context Lost."),k=!0}function pt(){Yc("WebGLRenderer: Context Restored."),k=!1;let S=Qt.autoReset,B=Lt.enabled,rt=Lt.autoUpdate,K=Lt.needsUpdate,Q=Lt.type;P(),Qt.autoReset=S,Lt.enabled=B,Lt.autoUpdate=rt,Lt.needsUpdate=K,Lt.type=Q}function nt(S){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ut(S){let B=S.target;B.removeEventListener("dispose",Ut),ye(B)}function ye(S){re(S),lt.remove(S)}function re(S){let B=lt.get(S).programs;B!==void 0&&(B.forEach(function(rt){dt.releaseProgram(rt)}),(S.isShaderMaterial||S.isNodeMaterial)&&dt.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,rt,K,Q,zt){B===null&&(B=_e);let ee=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Vt=Ue(S,B,rt,K,Q);ct.setMaterial(K,ee);let $t=rt.index,oe=1;if(K.wireframe===!0){if($t=Z.getWireframeAttribute(rt),$t===void 0)return;oe=2}let fe=rt.drawRange,A=rt.attributes.position,N=fe.start*oe,$=(fe.start+fe.count)*oe;zt!==null&&(N=Math.max(N,zt.start*oe),$=Math.min($,(zt.start+zt.count)*oe)),$t!==null?(N=Math.max(N,0),$=Math.min($,$t.count)):A!=null&&(N=Math.max(N,0),$=Math.min($,A.count));let ht=$-N;if(ht<0||ht===1/0)return;Bt.setup(Q,K,Vt,rt,$t);let gt,_t=st;if($t!==null&&(gt=y.get($t),_t=St,_t.setIndex(gt)),Q.isMesh)K.wireframe===!0?(ct.setLineWidth(K.wireframeLinewidth*Et()),_t.setMode(D.LINES)):_t.setMode(D.TRIANGLES);else if(Q.isLine){let Jt=K.linewidth;Jt===void 0&&(Jt=1),ct.setLineWidth(Jt*Et()),Q.isLineSegments?_t.setMode(D.LINES):Q.isLineLoop?_t.setMode(D.LINE_LOOP):_t.setMode(D.LINE_STRIP)}else Q.isPoints?_t.setMode(D.POINTS):Q.isSprite&&_t.setMode(D.TRIANGLES);if(Q.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))_t.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Jt=Q._multiDrawStarts,wt=Q._multiDrawCounts,le=Q._multiDrawCount,qt=$t?y.get($t).bytesPerElement:1,ie=lt.get(K).currentProgram.getUniforms();for(let de=0;de<le;de++)ie.setValue(D,"_gl_DrawID",de),_t.render(Jt[de]/qt,wt[de])}else if(Q.isInstancedMesh)_t.renderInstances(N,ht,Q.count);else if(rt.isInstancedBufferGeometry){let Jt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,wt=Math.min(rt.instanceCount,Jt);_t.renderInstances(N,ht,wt)}else _t.render(N,ht)};function ve(S,B,rt,K){Y!==null&&S.isNodeMaterial&&Y.setObject(K,S),Wt===!0&&j.setState(S,rt,!1),S.transparent===!0&&S.side===nn&&S.forceSinglePass===!1?(S.side=ln,S.needsUpdate=!0,Ne(S,B,K),S.side=ls,S.needsUpdate=!0,Ne(S,B,K),S.side=nn):Ne(S,B,K)}this.compile=function(S,B,rt=null){rt===null&&(rt=S),Y!==null&&Y.renderStart(S,B,rt),x=et.get(rt),x.init(B),w.push(x),rt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(x.pushLight(Q),Q.castShadow&&x.pushShadow(Q))}),S!==rt&&S.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(x.pushLight(Q),Q.castShadow&&x.pushShadow(Q))}),x.setupLights(),Y!==null&&Y.updateLights(x.state.lightsArray),ue=this.localClippingEnabled,Wt=j.init(this.clippingPlanes,ue),Wt===!0&&j.setGlobalState(this.clippingPlanes,B),Y!==null&&Lt.render(x.state.shadowsArray,rt,B);let K=new Set;return S.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let zt=Q.material;if(zt)if(Array.isArray(zt))for(let ee=0;ee<zt.length;ee++){let Vt=zt[ee];ve(Vt,rt,B,Q),K.add(Vt)}else ve(zt,rt,B,Q),K.add(zt)}),x=w.pop(),Y!==null&&Y.renderEnd(),K},this.compileAsync=function(S,B,rt=null){let K=this.compile(S,B,rt);return new Promise(Q=>{function zt(){if(K.forEach(function(ee){let $t=lt.get(ee).currentProgram;($t===void 0||$t.isReady())&&K.delete(ee)}),K.size===0){Q(S);return}setTimeout(zt,10)}Pt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let qe=null;function Bn(S){qe&&qe(S)}function fn(){an.stop()}function pn(){an.start()}let an=new vd;an.setAnimationLoop(Bn),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(S){qe=S,L.setAnimationLoop(S),S===null?an.stop():an.start()},L.addEventListener("sessionstart",fn),L.addEventListener("sessionend",pn),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;Y!==null&&Y.renderStart(S,B);let rt=L.enabled===!0&&L.isPresenting===!0,K=F!==null&&(ot===null||rt)&&F.begin(T,ot);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),L.enabled===!0&&L.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(L.cameraAutoUpdate===!0&&L.updateCamera(B),B=L.getCamera()),S.isScene===!0&&S.onBeforeRender(T,S,B,ot),x=et.get(S,w.length),x.init(B),x.state.textureUnits=At.getTextureUnits(),w.push(x),ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Kt.setFromArrayCamera(B):vt.setFromProjectionMatrix(ne,ti,B.reversedDepth),ue=this.localClippingEnabled,Wt=j.init(this.clippingPlanes,ue),C=yt.get(S,f.length),C.init(),f.push(C),this.info.render.frame++,L.enabled===!0&&L.isPresenting===!0){let ee=T.xr.getDepthSensingMesh();ee!==null&&Tt(ee,B,-1/0,T.sortObjects)}Tt(S,B,0,T.sortObjects),C.finish(),Y!==null&&Y.updateLights(x.state.lightsArray),T.sortObjects===!0&&C.sort(jt,J),be=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1,be&&Xt.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&j.beginShadows();let Q=x.state.shadowsArray;if(Lt.render(Q,S,B),Wt===!0&&j.endShadows(),(K&&F.hasRenderPass())===!1){let ee=C.opaque,Vt=C.transmissive;if(x.setupLights(),B.isArrayCamera){let $t=B.cameras;if(Vt.length>0)for(let oe=0,fe=$t.length;oe<fe;oe++){let A=$t[oe];te(ee,Vt,S,A)}be&&Xt.render(S);for(let oe=0,fe=$t.length;oe<fe;oe++){let A=$t[oe];Yt(C,S,A,A.viewport)}}else Vt.length>0&&te(ee,Vt,S,B),be&&Xt.render(S),Yt(C,S,B)}ot!==null&&G===0&&(At.updateMultisampleRenderTarget(ot),At.updateRenderTargetMipmap(ot)),K&&F.end(T),S.isScene===!0&&S.onAfterRender(T,S,B),Bt.resetDefaultState(),W=-1,X=null,w.pop(),w.length>0?(x=w[w.length-1],At.setTextureUnits(x.state.textureUnits),Wt===!0&&j.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,f.pop(),f.length>0?C=f[f.length-1]:C=null,Y!==null&&Y.renderEnd()};function Tt(S,B,rt,K){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)rt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)x.pushLight(S),S.castShadow&&x.pushShadow(S);else if(S.isSprite){let ee=B.isArrayCamera?Kt:vt;if(!S.frustumCulled||S.intersectsFrustum(ee)){K&&Pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ne);let Vt=mt.update(S),$t=S.material;$t.visible&&C.push(S,Vt,$t,rt,Pe.z,null,B)}}else if(S.isMesh||S.isLine||S.isPoints){let ee=B.isArrayCamera?Kt:vt;if(!S.frustumCulled||S.intersectsFrustum(ee)){let Vt=mt.update(S),$t=S.material;if(K&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pe.copy(S.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Pe.copy(Vt.boundingSphere.center)),Pe.applyMatrix4(S.matrixWorld).applyMatrix4(ne)),Array.isArray($t)){let oe=Vt.groups;for(let fe=0,A=oe.length;fe<A;fe++){let N=oe[fe],$=$t[N.materialIndex];$&&$.visible&&C.push(S,Vt,$,rt,Pe.z,N,B)}}else $t.visible&&C.push(S,Vt,$t,rt,Pe.z,null,B)}}}let zt=S.children;for(let ee=0,Vt=zt.length;ee<Vt;ee++)Tt(zt[ee],B,rt,K)}function Yt(S,B,rt,K){let{opaque:Q,transmissive:zt,transparent:ee}=S;x.setupLightsView(rt),Wt===!0&&j.setGlobalState(T.clippingPlanes,rt),K&&ct.viewport(ft.copy(K)),Q.length>0&&Me(Q,B,rt),zt.length>0&&Me(zt,B,rt),ee.length>0&&Me(ee,B,rt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function te(S,B,rt,K){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[K.id]===void 0){let N=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[K.id]=new Wn(1,1,{generateMipmaps:!0,type:N?li:Un,minFilter:Ts,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let zt=x.state.transmissionRenderTarget[K.id],ee=K.viewport||ft;zt.setSize(ee.z*T.transmissionResolutionScale,ee.w*T.transmissionResolutionScale);let Vt=T.getRenderTarget(),$t=T.getActiveCubeFace(),oe=T.getActiveMipmapLevel();T.setRenderTarget(zt),T.getClearColor(tt),xt=T.getClearAlpha(),xt<1&&T.setClearColor(16777215,.5),T.clear(),be&&Xt.render(rt);let fe=T.toneMapping;T.toneMapping=wi;let A=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),x.setupLightsView(K),Wt===!0&&j.setGlobalState(T.clippingPlanes,K),Me(S,rt,K),At.updateMultisampleRenderTarget(zt),At.updateRenderTargetMipmap(zt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let N=!1;for(let $=0,ht=B.length;$<ht;$++){let gt=B[$],{object:_t,geometry:Jt,material:wt,group:le}=gt;if(wt.side===nn&&_t.layers.test(K.layers)){let qt=wt.side;wt.side=ln,wt.needsUpdate=!0,Se(_t,rt,K,Jt,wt,le),wt.side=qt,wt.needsUpdate=!0,N=!0}}N===!0&&(At.updateMultisampleRenderTarget(zt),At.updateRenderTargetMipmap(zt))}T.setRenderTarget(Vt,$t,oe),T.setClearColor(tt,xt),A!==void 0&&(K.viewport=A),T.toneMapping=fe}function Me(S,B,rt){let K=B.isScene===!0?B.overrideMaterial:null;for(let Q=0,zt=S.length;Q<zt;Q++){let ee=S[Q],{object:Vt,geometry:$t,group:oe}=ee,fe=ee.material;fe.allowOverride===!0&&K!==null&&(fe=K),Vt.layers.test(rt.layers)&&Se(Vt,B,rt,$t,fe,oe)}}function Se(S,B,rt,K,Q,zt){Y!==null&&Q.isNodeMaterial&&Y.setObject(S,Q),S.onBeforeRender(T,B,rt,K,Q,zt),S.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Q.onBeforeRender(T,B,rt,K,S,zt),Q.transparent===!0&&Q.side===nn&&Q.forceSinglePass===!1?(Q.side=ln,Q.needsUpdate=!0,T.renderBufferDirect(rt,B,K,Q,S,zt),Q.side=ls,Q.needsUpdate=!0,T.renderBufferDirect(rt,B,K,Q,S,zt),Q.side=nn):T.renderBufferDirect(rt,B,K,Q,S,zt),S.onAfterRender(T,B,rt,K,Q,zt)}function Ae(S){let B=0;for(let rt of S)rt.texture!==null&&B++;return B}function Ne(S,B,rt){B.isScene!==!0&&(B=_e);let K=lt.get(S),Q=x.state.lights,zt=x.state.shadowsArray,ee=Q.state.version,Vt=dt.getParameters(S,Q.state,zt,B,rt,x.state.lightProbeGridArray),$t=dt.getProgramCacheKey(Vt),oe=K.programs;K.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,K.fog=B.fog;let fe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;K.envMap=R.get(S.envMap||K.environment,fe),K.envMapRotation=K.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,oe===void 0&&(S.addEventListener("dispose",Ut),oe=new Map,K.programs=oe,K.programVariants=new Map);let A=oe.get($t);if(A!==void 0){if(K.currentProgram===A&&K.lightsStateVersion===ee)return qi(S,Vt),A}else Vt.uniforms=dt.getUniforms(S),Y!==null&&S.isNodeMaterial&&Y.build(S,rt,Vt),S.onBeforeCompile(Vt,T),A=dt.acquireProgram(Vt,$t),oe.set($t,A),K.uniforms=Vt.uniforms;let N=K.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(N.clippingPlanes=j.uniform),qi(S,Vt),K.needsLights=Ke(S),K.lightsStateVersion=ee,K.needsLights&&(N.ambientLightColor.value=Q.state.ambient,N.sunLights.value=Q.state.sun,N.sunLightShadows.value=Q.state.sunShadow,N.directionalLights.value=Q.state.directional,N.directionalLightShadows.value=Q.state.directionalShadow,N.spotLights.value=Q.state.spot,N.spotLightShadows.value=Q.state.spotShadow,N.rectAreaLights.value=Q.state.rectArea,N.ltc_1.value=Q.state.rectAreaLTC1,N.ltc_2.value=Q.state.rectAreaLTC2,N.pointLights.value=Q.state.point,N.pointLightShadows.value=Q.state.pointShadow,N.hemisphereLights.value=Q.state.hemi,N.sunShadowMatrix.value=Q.state.sunShadowMatrix,N.sunShadowCascade.value=Q.state.sunShadowCascade,N.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,N.spotLightMatrix.value=Q.state.spotLightMatrix,N.spotLightMap.value=Q.state.spotLightMap,N.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=Ae(x.state.lightProbeGridArray),K.currentProgram=A,K.uniformsList=null,A}function Oe(S,B,rt,K,Q){let zt=lt.get(S),ee=zt.currentProgram.id+","+K+","+Q,Vt=zt.programVariants.get(ee);return Vt===void 0?(Vt=Ne(S,B,rt),zt.programVariants.set(ee,Vt)):(zt.currentProgram=Vt,zt.uniformsList=null,zt.outputColorSpace=K,zt.toneMapping=Q),Vt}function Tn(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=_r.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function qi(S,B){let rt=lt.get(S);rt.outputColorSpace=B.outputColorSpace,rt.batching=B.batching,rt.batchingColor=B.batchingColor,rt.instancing=B.instancing,rt.instancingColor=B.instancingColor,rt.instancingMorph=B.instancingMorph,rt.skinning=B.skinning,rt.morphTargets=B.morphTargets,rt.morphNormals=B.morphNormals,rt.morphColors=B.morphColors,rt.morphTargetsCount=B.morphTargetsCount,rt.numClippingPlanes=B.numClippingPlanes,rt.numIntersection=B.numClipIntersection,rt.vertexAlphas=B.vertexAlphas,rt.vertexTangents=B.vertexTangents,rt.toneMapping=B.toneMapping}function Ue(S,B,rt,K,Q){B.isScene!==!0&&(B=_e),At.resetTextureUnits();let zt=B.fog,ee=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?B.environment:null,Vt=ot===null?T.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Le.workingColorSpace,$t=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,oe=R.get(K.envMap||ee,$t),fe=K.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,A=!!rt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),N=!!rt.morphAttributes.position,$=!!rt.morphAttributes.normal,ht=!!rt.morphAttributes.color,gt=wi;K.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(gt=T.toneMapping);let _t=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Jt=_t!==void 0?_t.length:0,wt=lt.get(K),le=x.state.lights;if(Wt===!0&&(ue===!0||S!==X)){let Ve=S===X&&K.id===W;j.setState(K,S,Ve)}let qt=!1,ie=!1;K.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==le.state.version||Q.isBatchedMesh&&wt.batching===!1||!Q.isBatchedMesh&&wt.batching===!0||Q.isBatchedMesh&&wt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&wt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&wt.instancing===!1||!Q.isInstancedMesh&&wt.instancing===!0||Q.isSkinnedMesh&&wt.skinning===!1||!Q.isSkinnedMesh&&wt.skinning===!0||Q.isInstancedMesh&&wt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&wt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&wt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&wt.instancingMorph===!1&&Q.morphTexture!==null||wt.envMap!==oe||K.fog===!0&&wt.fog!==zt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==j.numPlanes||wt.numIntersection!==j.numIntersection)||wt.vertexAlphas!==fe||wt.vertexTangents!==A||wt.morphTargets!==N||wt.morphNormals!==$||wt.morphColors!==ht||wt.morphTargetsCount!==Jt||wt.numLightProbeGrids!==Ae(x.state.lightProbeGridArray)?qt=!0:(wt.outputColorSpace!==Vt||wt.toneMapping!==gt)&&(ie=!0):(qt=!0,wt.__version=K.version);let de=wt.currentProgram;(qt===!0||ie===!0)&&(de=ie===!0?Oe(K,B,Q,Vt,gt):Ne(K,B,Q),Y&&K.isNodeMaterial&&Y.onUpdateProgram(K,de,wt));let He=!1,on=!1,fi=!1,De=de.getUniforms(),je=wt.uniforms;if(ct.useProgram(de.program)&&(He=!0,on=!0,fi=!0),K.id!==W&&(W=K.id,on=!0),He||X!==S){ct.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),De.setValue(D,"projectionMatrix",S.projectionMatrix),De.setValue(D,"viewMatrix",S.matrixWorldInverse);let tn=De.map.cameraPosition;tn!==void 0&&tn.setValue(D,Ce.setFromMatrixPosition(S.matrixWorld)),Nt.logarithmicDepthBuffer&&De.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&De.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),X!==S&&(X=S,on=!0,fi=!0)}if(wt.needsLights&&(le.state.sunShadowMap.length>0&&De.setValue(D,"sunShadowMap",le.state.sunShadowMap,At),le.state.directionalShadowMap.length>0&&De.setValue(D,"directionalShadowMap",le.state.directionalShadowMap,At),le.state.spotShadowMap.length>0&&De.setValue(D,"spotShadowMap",le.state.spotShadowMap,At),le.state.pointShadowMap.length>0&&De.setValue(D,"pointShadowMap",le.state.pointShadowMap,At)),Q.isSkinnedMesh){De.setOptional(D,Q,"bindMatrix"),De.setOptional(D,Q,"bindMatrixInverse");let Ve=Q.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),De.setValue(D,"boneTexture",Ve.boneTexture,At))}Q.isBatchedMesh&&(De.setOptional(D,Q,"batchingTexture"),De.setValue(D,"batchingTexture",Q._matricesTexture,At),De.setOptional(D,Q,"batchingIdTexture"),De.setValue(D,"batchingIdTexture",Q._indirectTexture,At),De.setOptional(D,Q,"batchingColorTexture"),Q._colorsTexture!==null&&De.setValue(D,"batchingColorTexture",Q._colorsTexture,At));let An=rt.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&U.update(Q,rt,de),(on||wt.receiveShadow!==Q.receiveShadow)&&(wt.receiveShadow=Q.receiveShadow,De.setValue(D,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&B.environment!==null&&(je.envMapIntensity.value=B.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=fx()),on){if(De.setValue(D,"toneMappingExposure",T.toneMappingExposure),wt.needsLights&&Xe(je,fi),zt&&K.fog===!0&&Ct.refreshFogUniforms(je,zt),Ct.refreshMaterialUniforms(je,K,bt,Ot,x.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Ve=M,tn=0;for(let pi of x.state.lightProbeGridArray)pi.texture!==null&&(Ve.textures[tn]=pi.texture,Ve.min[tn]=pi.boundingBox.min,Ve.max[tn]=pi.boundingBox.max,Ve.resolution[tn]=pi.resolution,Ve.intensity[tn]=pi.intensity,tn++);for(let pi in Ve)Ve[pi].length=tn;je.probesSH.value=Ve.textures,je.probesMin.value=Ve.min,je.probesMax.value=Ve.max,je.probesResolution.value=Ve.resolution,je.probesIntensity.value=Ve.intensity}_r.upload(D,Tn(wt),je,At)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(_r.upload(D,Tn(wt),je,At),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&De.setValue(D,"center",Q.center),De.setValue(D,"modelViewMatrix",Q.modelViewMatrix),De.setValue(D,"normalMatrix",Q.normalMatrix),De.setValue(D,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let Ve=K.uniformsGroups;for(let tn=0,pi=Ve.length;tn<pi;tn++){let yh=Ve[tn];Ht.update(yh,de),Ht.bind(yh,de)}}return de}function Xe(S,B){S.ambientLightColor.needsUpdate=B,S.sunLights.needsUpdate=B,S.sunLightShadows.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function Ke(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(S,B,rt){let K=lt.get(S);K.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),lt.get(S.texture).__webglTexture=B,lt.get(S.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:rt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let rt=lt.get(S);rt.__webglFramebuffer=B,rt.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,rt=0){ot=S,it=B,G=rt;let K=null,Q=!1,zt=!1;if(S){let Vt=lt.get(S);if(Vt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(D.FRAMEBUFFER,Vt.__webglFramebuffer),ft.copy(S.viewport),ut.copy(S.scissor),Dt=S.scissorTest,ct.viewport(ft),ct.scissor(ut),ct.setScissorTest(Dt),W=-1;return}else if(Vt.__webglFramebuffer===void 0)At.setupRenderTarget(S);else if(Vt.__hasExternalTextures)At.rebindTextures(S,lt.get(S.texture).__webglTexture,lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let fe=S.depthTexture;if(Vt.__boundDepthTexture!==fe){if(fe!==null&&lt.has(fe)&&(S.width!==fe.image.width||S.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(S)}}let $t=S.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(zt=!0);let oe=lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(oe[B])?K=oe[B][rt]:K=oe[B],Q=!0):S.samples>0&&At.useMultisampledRTT(S)===!1?K=lt.get(S).__webglMultisampledFramebuffer:Array.isArray(oe)?K=oe[rt]:K=oe,ft.copy(S.viewport),ut.copy(S.scissor),Dt=S.scissorTest}else ft.copy(O).multiplyScalar(bt).round(),ut.copy(at).multiplyScalar(bt).round(),Dt=Mt;if(rt!==0&&(K=I),ct.bindFramebuffer(D.FRAMEBUFFER,K)&&ct.drawBuffers(S,K),ct.viewport(ft),ct.scissor(ut),ct.setScissorTest(Dt),Q){let Vt=lt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Vt.__webglTexture,rt)}else if(zt){let Vt=B;for(let $t=0;$t<S.textures.length;$t++){let oe=lt.get(S.textures[$t]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+$t,oe.__webglTexture,rt,Vt)}}else if(S!==null&&rt!==0){let Vt=lt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Vt.__webglTexture,rt)}W=-1};function sn(S){let B=lt.get(S);return(B.__readFormat!==S.format||B.__readType!==S.type)&&(B.__readFormat=S.format,B.__readType=S.type,B.__formatReadable=Nt.textureFormatReadable(S.format),B.__typeReadable=Nt.textureTypeReadable(S.type)),B}this.readRenderTargetPixels=function(S,B,rt,K,Q,zt,ee,Vt=0){if(!(S&&S.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ee!==void 0&&($t=$t[ee]),Array.isArray($t)&&($t=$t[0]),$t){let oe=ct.getBoundFramebuffer(D.READ_FRAMEBUFFER);ct.bindFramebuffer(D.READ_FRAMEBUFFER,$t);try{let fe=S.textures[Vt],A=fe.format,N=fe.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Vt);let $=sn(fe);if($.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-K&&rt>=0&&rt<=S.height-Q&&D.readPixels(B,rt,K,Q,It.convert(A),It.convert(N),zt)}finally{ct.bindFramebuffer(D.READ_FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(S,B,rt,K,Q,zt,ee,Vt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ee!==void 0&&($t=$t[ee]),Array.isArray($t)&&($t=$t[0]),$t)if(B>=0&&B<=S.width-K&&rt>=0&&rt<=S.height-Q){let oe=ct.getBoundFramebuffer(D.READ_FRAMEBUFFER);ct.bindFramebuffer(D.READ_FRAMEBUFFER,$t);let fe=S.textures[Vt],A=fe.format,N=fe.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Vt);let $=sn(fe);if($.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ht),D.bufferData(D.PIXEL_PACK_BUFFER,zt.byteLength,D.STREAM_READ),D.readPixels(B,rt,K,Q,It.convert(A),It.convert(N),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(D.READ_FRAMEBUFFER,oe);let gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Gu(D,gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ht),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,zt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ht),D.deleteSync(gt),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,rt=0){let K=Math.pow(2,-rt),Q=Math.floor(S.image.width*K),zt=Math.floor(S.image.height*K),ee=B!==null?B.x:0,Vt=B!==null?B.y:0;At.setTexture2D(S,0),ct.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,rt,0,0,ee,Vt,Q,zt),ct.unbindTexture()},this.copyTextureToTexture=function(S,B,rt=null,K=null,Q=0,zt=0){let ee,Vt,$t,oe,fe,A,N,$,ht,gt=S.isCompressedTexture?S.mipmaps[zt]:S.image;if(rt!==null)ee=rt.max.x-rt.min.x,Vt=rt.max.y-rt.min.y,$t=rt.isBox3?rt.max.z-rt.min.z:1,oe=rt.min.x,fe=rt.min.y,A=rt.isBox3?rt.min.z:0;else{let De=Math.pow(2,-Q);ee=Math.floor(S.width*De),Vt=Math.floor(S.height*De),S.isDataArrayTexture?$t=gt.depth:S.isData3DTexture?$t=Math.floor(gt.depth*De):$t=1,oe=0,fe=0,A=0}K!==null?(N=K.x,$=K.y,ht=K.z):(N=0,$=0,ht=0);let _t=It.convert(B.format),Jt=It.convert(B.type),wt;B.isData3DTexture?(At.setTexture3D(B,0),wt=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(At.setTexture2DArray(B,0),wt=D.TEXTURE_2D_ARRAY):(At.setTexture2D(B,0),wt=D.TEXTURE_2D),ct.activeTexture(D.TEXTURE0),ct.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),ct.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ct.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let le=ct.getParameter(D.UNPACK_ROW_LENGTH),qt=ct.getParameter(D.UNPACK_IMAGE_HEIGHT),ie=ct.getParameter(D.UNPACK_SKIP_PIXELS),de=ct.getParameter(D.UNPACK_SKIP_ROWS),He=ct.getParameter(D.UNPACK_SKIP_IMAGES);ct.pixelStorei(D.UNPACK_ROW_LENGTH,gt.width),ct.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gt.height),ct.pixelStorei(D.UNPACK_SKIP_PIXELS,oe),ct.pixelStorei(D.UNPACK_SKIP_ROWS,fe),ct.pixelStorei(D.UNPACK_SKIP_IMAGES,A);let on=S.isDataArrayTexture||S.isData3DTexture,fi=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let De=lt.get(S),je=lt.get(B),An=lt.get(De.__renderTarget),Ve=lt.get(je.__renderTarget);ct.bindFramebuffer(D.READ_FRAMEBUFFER,An.__webglFramebuffer),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let tn=0;tn<$t;tn++)on&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.get(S).__webglTexture,Q,A+tn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.get(B).__webglTexture,zt,ht+tn)),D.blitFramebuffer(oe,fe,oe+ee,fe+Vt,N,$,N+ee,$+Vt,D.DEPTH_BUFFER_BIT,D.NEAREST);ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Q!==0||S.isRenderTargetTexture||lt.has(S)){let De=lt.get(S),je=lt.get(B);ct.bindFramebuffer(D.READ_FRAMEBUFFER,z),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let An=0;An<$t;An++)on?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.__webglTexture,Q,A+An):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,Q),fi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,je.__webglTexture,zt,ht+An):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,je.__webglTexture,zt),Q!==0?D.blitFramebuffer(oe,fe,oe+ee,fe+Vt,N,$,N+ee,$+Vt,D.COLOR_BUFFER_BIT,D.NEAREST):fi?D.copyTexSubImage3D(wt,zt,N,$,ht+An,oe,fe,ee,Vt):D.copyTexSubImage2D(wt,zt,N,$,oe,fe,ee,Vt);ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else fi?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(wt,zt,N,$,ht,ee,Vt,$t,_t,Jt,gt.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(wt,zt,N,$,ht,gt.width,gt.height,$t,_t,gt.data):D.texSubImage3D(wt,zt,N,$,ht,ee,Vt,$t,_t,Jt,gt):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,zt,N,$,ee,Vt,_t,Jt,gt.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,zt,N,$,gt.width,gt.height,_t,gt.data):D.texSubImage2D(D.TEXTURE_2D,zt,N,$,ee,Vt,_t,Jt,gt);ct.pixelStorei(D.UNPACK_ROW_LENGTH,le),ct.pixelStorei(D.UNPACK_IMAGE_HEIGHT,qt),ct.pixelStorei(D.UNPACK_SKIP_PIXELS,ie),ct.pixelStorei(D.UNPACK_SKIP_ROWS,de),ct.pixelStorei(D.UNPACK_SKIP_IMAGES,He),zt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&D.generateMipmap(wt),ct.unbindTexture()},this.initRenderTarget=function(S){lt.get(S).__webglFramebuffer===void 0&&At.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?At.setTextureCube(S,0):S.isData3DTexture?At.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?At.setTexture2DArray(S,0):At.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){it=0,G=0,ot=null,ct.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var Id={type:"change"},fh={type:"start"},Dd={type:"end"},Fl=new ji,Ld=new Gn,px=Math.cos(70*Rl.DEG2RAD),un=new V,Fn=2*Math.PI,Fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dh=1e-6,Ol=class extends fa{constructor(t,e=null){super(t,e),this.state=Fe.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:as.ROTATE,MIDDLE:as.DOLLY,RIGHT:as.PAN},this.touches={ONE:os.ROTATE,TWO:os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new Hn,this._lastTargetPosition=new V,this._quat=new Hn().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fr,this._sphericalDelta=new fr,this._scale=1,this._panOffset=new V,this._rotateStart=new Gt,this._rotateEnd=new Gt,this._rotateDelta=new Gt,this._panStart=new Gt,this._panEnd=new Gt,this._panDelta=new Gt,this._dollyStart=new Gt,this._dollyEnd=new Gt,this._dollyDelta=new Gt,this._dollyDirection=new V,this._mouse=new Gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gx.bind(this),this._onPointerDown=mx.bind(this),this._onPointerUp=_x.bind(this),this._onContextMenu=Ex.bind(this),this._onMouseWheel=vx.bind(this),this._onKeyDown=Mx.bind(this),this._onTouchStart=Sx.bind(this),this._onTouchMove=bx.bind(this),this._onMouseDown=xx.bind(this),this._onMouseMove=yx.bind(this),this._interceptControlDown=wx.bind(this),this._interceptControlUp=Tx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Id),this.update(),this.state=Fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;un.copy(e).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===Fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Fn:n>Math.PI&&(n-=Fn),s<-Math.PI?s+=Fn:s>Math.PI&&(s-=Fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),e.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=un.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new V(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Fl.origin.copy(this.object.position),Fl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fl.direction))<px?this.object.lookAt(this.target):(Ld.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fl.intersectPlane(Ld,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dh||this._lastTargetPosition.distanceToSquared(this.target)>dh?(this.dispatchEvent(Id),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Fn/60*this.autoRotateSpeed*t:Fn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){un.setFromMatrixColumn(e,0),un.multiplyScalar(-t),this._panOffset.add(un)}_panUp(t,e){this.screenSpacePanning===!0?un.setFromMatrixColumn(e,1):(un.setFromMatrixColumn(e,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(t),this._panOffset.add(un)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;un.copy(s).sub(this.target);let r=un.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function mx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function gx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function _x(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dd),this.state=Fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function xx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case as.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Fe.DOLLY;break;case as.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Fe.ROTATE}break;case as.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Fe.PAN}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(fh)}function yx(i){switch(this.state){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function vx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Fe.NONE||(i.preventDefault(),this.dispatchEvent(fh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Dd))}function Mx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Sx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case os.ROTATE:if(this.enableRotate===!1){this.state=Fe.NONE;break}this._handleTouchStartRotate(i),this.state=Fe.TOUCH_ROTATE;break;case os.PAN:if(this.enablePan===!1){this.state=Fe.NONE;break}this._handleTouchStartPan(i),this.state=Fe.TOUCH_PAN;break;default:this.state=Fe.NONE}break;case 2:switch(this.touches.TWO){case os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Fe.TOUCH_DOLLY_PAN;break;case os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Fe.TOUCH_DOLLY_ROTATE;break;default:this.state=Fe.NONE}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(fh)}function bx(i){switch(this._trackPointer(i),this.state){case Fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Fe.NONE}}function Ex(i){this.enabled!==!1&&i.preventDefault()}function wx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Qe;l.morphTargetsRelative=o;let h=0;for(let c=0;c<i.length;++c){let p=i[c],d=0,m=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in p.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(p.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in p.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(p.morphAttributes[u]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=p.index.count;else if(p.attributes.position!==void 0)u=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,u,c),h+=u}}if(e){let c=0,p=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let u=0;u<m.count;++u)p.push(m.getX(u)+c);c+=i[d].attributes.position.count}l.setIndex(p)}for(let c in r){let p=Nd(r[c]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,p)}for(let c in a){let p=a[c][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<p;++d){let m=[];for(let b=0;b<a[c].length;++b)m.push(a[c][b][d]);let u=Nd(m);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(u)}}}return l}function Nd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=c.isInterleavedBufferAttribute?Ln:c.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new Vn(a,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let p=l/e;for(let d=0,m=c.count;d<m;d++)for(let u=0;u<e;u++){let b=c.getComponent(d,u);o.setComponent(d+p,u,b)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}var Ax=new Float64Array(1),kM=new Int32Array(Ax.buffer);var hi=i=>{let t=new se(i);return[t.r,t.g,t.b]};function Ud(i,t,e,n,s){let r=new t,a=new t,o=[],l=[],h=s?10:18,c=Object.fromEntries(Object.entries({wood:"#b9793f",deck:"#d8b98c",white:"#ffffff",stone:"#e9dfcb",green:"#3f9a4e",blue:"#2f74c4",navy:"#1f5aa5",red:"#d2493a",org:"#f08a2c",yel:"#ffc930",pink:"#f58fae",grass:"#6cc04a",grass2:"#58ad3c",pur:"#8d6bd0",sky:"#4fc3ea",hedge:"#3d7a35",gold:"#d9a441",dark:"#5a4a3f",rub:"#f2b25a",mint:"#6fd0b4"}).map(([E,M])=>[E,hi(M)])),p=hi("#29c3e6"),d=hi("#8deaf2"),m=hi("#3fb8c4");i.forEach(([E,M,C,x,f,w,F],T)=>{let k=w*Math.PI/180,Y=Math.cos(k),I=Math.sin(k),z=(J,O)=>[M-e+J*Y-O*I,C-n+J*I+O*Y],H=(J,O,at,Mt)=>{let vt=O.reduce((Kt,Wt)=>[Kt[0]+Wt[0]/O.length,Kt[1]+Wt[1]/O.length],[0,0]);O.forEach((Kt,Wt)=>J.cap([vt,Kt,O[(Wt+1)%O.length]],at,Mt))},it=(J,O,at,Mt)=>[z(J-at/2,O-Mt/2),z(J+at/2,O-Mt/2),z(J+at/2,O+Mt/2),z(J-at/2,O+Mt/2)],G=(J,O,at,Mt,vt,Kt,Wt,ue)=>{let ne=it(J,O,at,Mt);r.ring(ne,vt,Kt,Wt),r.cap(ne,Kt,ue||Wt)},ot=(J,O,at,Mt,vt,Kt)=>r.cap(it(J,O,at,Mt),vt,Kt),W=(J,O,at,Mt=at,vt=h)=>Array.from({length:vt},(Kt,Wt)=>z(J+Math.cos(Wt/vt*6.283)*at,O+Math.sin(Wt/vt*6.283)*Mt)),X=(J,O,at,Mt,vt,Kt,Wt)=>r.cap(W(J,O,at,Kt,Wt),Mt,vt),ft=(J,O,at,Mt,vt,Kt,Wt,ue=6)=>{let ne=W(J,O,at,at,ue);r.ring(ne,Mt,vt,Kt),r.cap(ne,vt,Wt||Kt)},ut=(J,O,at,Mt,vt,Kt,Wt=6)=>{let ue=W(J,O,at,at,Wt),ne=z(J,O);ue.forEach((Ce,Pe)=>{let _e=ue[(Pe+1)%Wt],be=r.p.length/3,Et=(Ce[0]+_e[0])/2-ne[0],D=(Ce[1]+_e[1])/2-ne[1],kt=Math.hypot(Et,D),Pt=Pe%2?1:.88;r.p.push(Ce[0],Mt,Ce[1],_e[0],Mt,_e[1],ne[0],vt,ne[1]);for(let Nt=0;Nt<3;Nt++)r.n.push(Et/kt*.6,.8,D/kt*.6),r.c.push(...Kt.map(ct=>ct*Pt)),r.u.push(0,0);r.i.push(be,be+2,be+1)})},Dt=(J,O,at)=>{ut(J,O,1.05,1.5,2.2,at,6),G(J,O,.14,.14,.3,1.6,c.white)},tt=(J,O)=>G(J,O,.6,1.5,.4,.75,c.white),xt=(J,O,at,Mt)=>G(J,O,.22,.22,0,at,Mt),Ft=(J,O,at,Mt,vt,Kt,Wt=.24)=>{ot(J,O-Mt/2,at,Wt,vt,Kt),ot(J,O+Mt/2,at,Wt,vt,Kt),ot(J-at/2,O,Wt,Mt,vt,Kt),ot(J+at/2,O,Wt,Mt,vt,Kt)},Ot=(J,O,at)=>{for(let Mt of[-1,1])G(0,Mt*O/2,J,.12,.2,.95,at),G(Mt*J/2,0,.12,O,.2,.95,at)},bt=(J,O,at)=>{let Mt=s?16:28;return Array.from({length:Mt},(vt,Kt)=>{let Wt=Kt/Mt*6.283,ue=1+.16*Math.sin(2*Wt+T)+.09*Math.sin(3*Wt+T*2);return z(Math.cos(Wt)*J/2*ue*at,Math.sin(Wt)*O/2*ue*at)})},jt=(J,O)=>{let at=J?Mt=>W(0,0,x/2*Mt,f/2*Mt,s?16:28):Mt=>bt(x,f,Mt);r.ring(at(1.12),0,.42,O),H(r,at(1.12),.42,O),H(a,at(.94),.5,p),H(a,at(.98),.46,d)};if(E==="pool"||E==="poolr"){jt(E==="poolr",E==="poolr"?c.wood:c.deck);let J=Math.max(2,Math.min(s?4:7,Math.round((x+f)/5)));for(let O=0;O<J;O++){let at=(O+.5)/J*6.283+T,Mt=Math.cos(at)*x*.58,vt=Math.sin(at)*f*.58;Dt(Mt,vt,O%2?c.white:c.org),x>5&&(tt(Mt+.9,vt),o.push([...z(Math.cos(at+.4)*(x*.58+2),Math.sin(at+.4)*(f*.58+2)),.62]))}l.push([...z(0,0),1.5])}else if(E==="pond"){jt(0,c.stone),[[.15,.1],[-.2,-.15]].forEach(([J,O],at)=>at||x>5?ft(J*x,O*f,.5,.5,.9,c.stone):ut(J*x,O*f,.5,.5,2.4,c.white,5));for(let J=0;J<3;J++)o.push([...z(Math.cos(J*2.1+T)*(x/2+1.6),Math.sin(J*2.1+T)*(f/2+1.6)),.55])}else if(E==="ten"||E==="bad"){let J=x<f,O=Math.max(x,f),at=Math.min(x,f),Mt=(Pe,_e,be,Et,D,kt)=>J?ot(_e,Pe,Et,be,D,kt):ot(Pe,_e,be,Et,D,kt),vt=E==="ten"?c.green:T%3?c.mint:c.rub,Kt=E==="ten"?c.blue:T%3?c.navy:c.red;G(0,0,x,f,0,.3,vt);let Wt=O*.72,ue=at*.66;Mt(0,0,Wt,ue,.36,Kt);let ne=(Pe,_e,be,Et)=>Mt(Pe,_e,be,Et,.42,c.white),Ce=Math.min(.26,at*.06);ne(0,ue/2,Wt,Ce),ne(0,-ue/2,Wt,Ce),ne(Wt/2,0,Ce,ue),ne(-Wt/2,0,Ce,ue),at>3&&(ne(0,ue*.37,Wt,Ce*.8),ne(0,-ue*.37,Wt,Ce*.8),ne(Wt*.26,0,Ce*.8,ue*.74),ne(-Wt*.26,0,Ce*.8,ue*.74),ne(0,0,Wt*.52,Ce*.8)),J?G(0,0,ue*1.08,.12,.3,1.05,c.white):G(0,0,.12,ue*1.08,.3,1.05,c.white),E==="ten"&&!s&&Ot(x,f,c.hedge)}else if(E==="bas"){let J=x<f,O=Math.max(x,f),at=Math.min(x,f),Mt=(Kt,Wt)=>J?[Wt,Kt]:[Kt,Wt],vt=(Kt,Wt)=>J?[Wt,Kt]:[Kt,Wt];G(0,0,x,f,0,.3,c.mint),ot(0,0,...vt(O*.9,at*.86),.35,c.org),Ft(0,0,...vt(O*.86,at*.8),.42,c.white),ot(0,0,...vt(.22,at*.8),.42,c.white),X(0,0,at*.17,.42,c.white,at*.17,12),X(0,0,at*.13,.46,c.red,at*.13,12);for(let Kt of[-1,1])ot(...Mt(Kt*O*.35,0),...vt(O*.16,at*.32),.4,c.red),G(...Mt(Kt*O*.44,0),.2,.2,.3,2.3,c.white),G(...Mt(Kt*O*.42,0),...vt(.15,1.3),2,2.9,c.white)}else if(E==="foot"){G(0,0,x,f,0,.3,c.grass2);let J=x<f,O=Math.max(x,f),at=Math.min(x,f);for(let Mt=0;Mt<6;Mt+=2){let vt=-O/2+(Mt+.5)*O/6;J?ot(0,vt,x,O/6,.34,c.grass):ot(vt,0,O/6,f,.34,c.grass)}Ft(0,0,x*.92,f*.9,.4,c.white,.28),J?ot(0,0,x*.92,.28,.4,c.white):ot(0,0,.28,f*.9,.4,c.white),X(0,0,at*.17,.4,c.white,at*.17,14),X(0,0,at*.13,.44,c.grass2,at*.13,14);for(let Mt of[-1,1])J?G(0,Mt*O*.46,at*.3,.3,.3,1.5,c.white):G(Mt*O*.46,0,.3,at*.3,.3,1.5,c.white);s||Ot(x,f,c.hedge)}else if(E==="play"){let J=Math.min(x,f);H(r,bt(x,f,1),.3,c.rub),H(r,bt(x,f,.66),.36,c.sky),X(-x*.24,f*.2,J*.16,.42,c.pink,J*.16,8),X(x*.25,-f*.2,J*.14,.42,c.yel,J*.14,8);let O=Math.min(1.25,Math.max(.7,J/7));for(let Mt of[-1,1])ft(Mt*1.3*O,0,.75*O,.3,2.4*O,Mt<0?c.red:c.yel),ut(Mt*1.3*O,0,1.05*O,2.4*O,3.7*O,Mt<0?c.blue:c.red);G(0,0,2.2*O,.5*O,1.5*O,1.9*O,c.wood);let at=[z(1.6*O,.6*O),z(1*O,.6*O),z(1*O,3*O),z(1.6*O,3*O)];r.quad([at[0][0],1.9*O,at[0][1]],[at[1][0],1.9*O,at[1][1]],[at[2][0],.4,at[2][1]],[at[3][0],.4,at[3][1]],[0,1,0],[0,0,0,0,0,0,0,0],c.sky),J>5&&(ft(-x*.28,-f*.18,.9,.3,.8,c.pur,c.pink),ut(x*.28,f*.2,.9,.3,1.7,c.mint,6))}else if(E==="splash")H(r,bt(x,f,1),.3,c.rub),H(a,bt(x,f,.8),.42,d),X(x*.15,0,Math.min(x,f)*.2,.5,c.sky,Math.min(x,f)*.2,8),[c.red,c.yel,c.pur].forEach((J,O)=>{let at=(O-1)*x*.24,Mt=(O%2-.5)*f*.3;xt(at,Mt,2,c.white),ut(at,Mt,1,1.9,2.7,J,6)});else if(E==="lawn"||E==="gard"){if(H(r,bt(x,f,1),.24,c.stone),H(r,bt(x,f,.88),.3,c.grass),E==="gard")ot(0,0,x*.8,.8,.36,c.stone),ot(0,0,.8,f*.8,.36,c.stone),X(0,0,Math.min(x,f)*.2,.4,c.stone,void 0,10),[c.pink,c.yel,c.pur,c.red].forEach((J,O)=>X((O%2?.22:-.22)*x,(O>1?.22:-.22)*f,Math.min(x,f)*.1,.42,J,void 0,7));else if([c.pink,c.yel].forEach((J,O)=>X((O?.24:-.24)*x,(O?-.2:.2)*f,Math.min(x,f)*.13,.4,J,void 0,7)),F.includes("BBQ"))for(let J=0;J<6;J++){let O=(J%3-1)*x*.24,at=(J>2?.2:-.2)*f;G(O,at,1.5,.8,.3,1,c.wood),J%2&&Dt(O,at,c.white)}}else if(E==="plaza"||E==="clock"||E==="bloom"||E==="gazebo"||E==="light"){let J=Math.min(x,f)/2;if(X(0,0,J,.26,c.stone),X(0,0,J*.8,.32,E==="bloom"?c.pink:E==="clock"?c.sky:c.rub),X(0,0,J*.62,.38,c.stone),X(0,0,J*.36,.44,E==="plaza"?d:c.grass),E==="plaza"&&J>2.4){a.cap(W(0,0,J*.33,J*.33,10),.56,p),ut(0,0,.45,.5,2.6,c.white,5);for(let O=0;O<6;O++)G(Math.cos(O*1.047)*J*.72,Math.sin(O*1.047)*J*.72,.9,.4,.3,.75,c.wood)}if(E==="gazebo"){for(let O=0;O<4;O++)xt((O%2-.5)*2,((O>>1)-.5)*2,2.2,c.wood);ut(0,0,2.1,2.1,3.7,c.red,6)}if(E==="clock"){G(0,0,2.2,2.2,.4,9,hi("#f3e6cf")),G(0,0,2.7,2.7,9,11.6,hi("#e8d3ae"));for(let O of[-1,1])G(O*1.4,0,.1,1.7,9.5,11.2,c.white),G(0,O*1.4,1.7,.1,9.5,11.2,c.white);ut(0,0,2.2,11.6,15.6,hi("#a5523c"),4),l.push([...z(0,0),11])}if(E==="light"){for(let O=0;O<5;O++)ft(0,0,1.7-O*.16,.4+O*2,2.4+O*2,O%2?c.white:c.red,c.white,10);ft(0,0,1.5,10.4,10.8,c.white,c.white,10),ft(0,0,.8,10.8,12.2,c.yel,c.yel,8),ut(0,0,1.25,12.2,13.7,c.red,8),l.push([...z(0,0),11.6])}if(E==="bloom")for(let O=0;O<5;O++){let at=O*1.257,Mt=Math.cos(at)*J*.5,vt=Math.sin(at)*J*.5;xt(Mt,vt,2.6,c.white),ut(Mt,vt,1.2,3.3,2.4,c.pink,7)}}else if(E==="yoga"){jt(1,c.deck),G(0,0,x*.4,f*.36,.5,.8,c.wood);for(let J=0;J<6;J++){let O=J*1.047;xt(Math.cos(O)*x*.15,Math.sin(O)*x*.15,2.7,c.white)}ut(0,0,x*.23,2.6,4.6,hi("#f2d9a8"),s?8:12),G(x*.34,0,x*.34,.9,.5,.75,c.wood);for(let J=0;J<5;J++)Dt(Math.cos(J*1.26+.6)*x*.58,Math.sin(J*1.26+.6)*f*.58,J%2?c.gold:c.white),o.push([...z(Math.cos(J*1.26)*x*.72,Math.sin(J*1.26)*f*.72),.62]);l.push([...z(0,0),3])}else if(E==="jap"){jt(0,hi("#a9b59a"));for(let J=0;J<6;J++){let O=(J-2.5)*x*.19,at=.7+1.7*Math.sin((J+.5)/6*3.14);G(O,0,x*.2,1.5,at-.35,at,c.red);for(let Mt of[-1,1])G(O,Mt*.75,x*.2,.16,at,at+.55,c.red)}G(-x*.1,f*.3,1.9,1.9,.5,1.9,hi("#f5e9d6")),ut(-x*.1,f*.3,2,1.9,3.1,c.dark,4);for(let J=0;J<7;J++){let O=J*.9,at=Math.cos(O)*x*.66,Mt=Math.sin(O)*f*.62;xt(at,Mt,1.5,c.dark),ut(at,Mt,1.35,1.2,2.9,c.pink,7),ut(at,Mt,1,2.1,3.5,hi("#ffb3c8"),7)}l.push([...z(0,0),2])}else if(E==="eiffel"){G(0,0,x,f,0,.3,c.stone),Ft(0,0,x*.86,f*.8,.36,c.gold,.35),ot(0,0,x*.4,f*.5,.36,c.rub);let J=c.dark,O=f*.3;for(let at of[-1,1])for(let Mt of[-1,1])for(let vt=0;vt<4;vt++)G(at*O*(.5-vt*.1),Mt*O*(.5-vt*.1),.55,.55,.3+vt*1.5,1.9+vt*1.5,J);G(0,0,O,O,3,3.4,J),G(0,0,O*.6,O*.6,6.1,6.5,J),ut(0,0,O*.32,6.5,13.5,J,4);for(let at of[-1,1])for(let Mt=0;Mt<4;Mt++)G((Mt-1.5)*x*.24,at*f*.46,x*.16,.7,.3,1.1,c.hedge);l.push([...z(0,0),7])}else if(E==="gym"){G(0,0,x,f,0,.28,c.stone),ot(0,0,x*.92,f*.82,.33,c.org);let J=x<f,O=Math.max(x,f),at=Math.max(2,Math.round(O/3));for(let Mt=0;Mt<at;Mt++){let vt=((Mt+.5)/at-.5)*O*.9,Kt=J?[0,vt]:[vt,0],Wt=Kt[0],ue=Kt[1];xt(Wt-.6,ue,1.9,c.yel),xt(Wt+.6,ue,1.9,c.yel),G(Wt,ue,1.4,.2,1.8,2,c.red)}}else if(E==="bbq"){H(r,bt(x,f,1),.26,c.stone);for(let J=0;J<4;J++){let O=(J%2-.5)*x*.5,at=((J>>1)-.5)*f*.5;G(O,at,1.5,.9,.3,1,c.wood),Dt(O,at,J%2?c.white:c.org)}}else if(E==="petal"){H(r,bt(x,f,1.05),.24,c.stone),H(r,bt(x,f,.92),.3,c.grass);for(let J=0;J<6;J++){let O=J*1.047,at=Math.cos(O)*x*.24,Mt=Math.sin(O)*f*.24;xt(at,Mt,3.2,c.white),ut(at,Mt,2.1,4.2,3,c.white,9)}X(0,0,2.4,.4,c.rub)}});let u=(E,M)=>{let C=new Ie(E.build(),M);return C.receiveShadow=!s,C},b=new gn({vertexColors:!0,side:nn,emissive:16767392,emissiveIntensity:0}),g=new gn({vertexColors:!0,side:nn,emissive:1620188,emissiveIntensity:.12}),_=u(r,b),v=u(a,g);return _.castShadow=!0,{meshes:[_,v],palms:o,lamps:l,night:[[g,"emissiveIntensity",.12,1],[b,"emissiveIntensity",0,.16]]}}var[Fd,Od]=[650,610],Rx=[354,1843],ge={O:[Fd,Od],R:[80,190,1130,890],eco:Rx,STYLE:{sap1:["#f0e7da","#8f7a6b","#3d4a52","#fbf7ef","#a8988a"],sap2:["#ece3d6","#7f6d62","#3b4850","#f7f3ec","#8f8075"],zen:["#f4f2ee","#3f454d","#3f4e59","#ffffff","#e8862a"],pav:["#f0e2c4","#4a4d54","#465660","#fbf2dc","#c99a4e"],zur:["#f7f2e9","#c3a27c","#4a5b67","#ffffff","#b08a58"],bev:["#e3e6e9","#5f6e80","#40525f","#f6f8fa","#7c8da0"],lon:["#ecdcc8","#8d5a46","#46545c","#f6ecdf","#74503f"],par:["#f3e9d6","#85796a","#475660","#fdf8ec","#56626e"],mwf:["#c2b9b0","#4b4644","#3a4853","#ded7cf","#7d5a42"],sen:["#dccab6","#6b4433","#3f4e58","#efe4d6","#6f4c39"],lop:["#edf0f1","#343d46","#4f93bd","#ffffff","#343d46"],lak:["#cbc2b8","#514b48","#3d4b55","#e2dbd3","#7f604b"]},FIN:{zen:1,sen:1,mwf:2,lak:2,lop:1,pav:1},SITE:[[100,545],[108,502],[165,482],[285,432],[380,356],[525,284],[655,208],[692,262],[1e3,510],[1195,658],[1186,848],[1e3,868],[862,922],[760,985],[620,1030],[545,1058],[518,1055],[417,940],[157,636],[96,570]],cl:[["S1.05","S1.06","S1.07"],["S1.08","S1.09"],["S1.01","S1.02","S1.03"],["S1.10","S1.11","S1.12"],["S2.02","S2.03","S2.05"],["S2.06","S2.07","S2.08","S2.09"],["S2.10","S2.11","S2.12"],["S2.15","S2.16","S2.17"],["S2.18","S2.19"],["R1.01","R1.02","R1.03","R1.05"],["P1","P2","P3","P4"],["ZR1","ZR2","ZR3"],["BE1","BE2","BE4"],["LD1","LD2","LD3"],["PR1","PR2","PR5","PR6"],["M1","M2","M3"],["H1","H2","H3"],["L1","L2","L3"],["LOP1","LOP2"],["LOP3","LOP4"],["SE1","SE2","SEP"]],thuyen:[[700,640],[742,612],[812,690],[832,640],[770,735],[690,700],[800,600],[845,700],[640,690],[940,640],[965,660]],nen({g:i,k:t,path:e,fill:n,spline:s,E:r}){n(r.uni,"#738b52"),e(i,r.uni,1),i.strokeStyle="#d6cfbf",i.lineWidth=2.6*t,i.stroke(),i.strokeStyle="#d9d0bd",i.lineWidth=2*t,[[[540,742],[600,800],[690,840]],[[470,880],[545,820],[600,800]],[[600,800],[585,880],[540,915]],[[600,800],[660,790]]].forEach(a=>{e(i,s(a,!1)),i.stroke()})},nen2({g:i,k:t,X:e,Y:n}){{let[s,r,a]=[598,760,.55];i.save(),i.translate(e(s),n(r)),i.rotate(a);let o=(l,h,c)=>{i.beginPath(),i.roundRect(-l/2*t,-h/2*t,l*t,h*t,h/2*t),i.fillStyle=c,i.fill()};o(46,25,"#d9d2c3"),o(43,22,"#a9583f"),i.strokeStyle="rgba(255,255,255,.75)",i.lineWidth=.3*t;for(let l of[1.6,3.2])i.beginPath(),i.roundRect((-21.5+l)*t,(-11+l)*t,(43-2*l)*t,(22-2*l)*t,9*t),i.stroke();o(33,12,"#5f8f47"),i.restore()}},chiem({op:i,o:t,rect:e}){i(e(598,760,.55,48,27),1),t.fill()},cay({add:i,scat:t,inP:e,rnd:n,low:s}){let r=[[330,470],[400,395],[505,330],[560,420],[545,520],[480,570],[400,560]];for(let a=0;a<(s?110:260);a++){let o=110+n()*1080,l=220+n()*830;if(!e(r,o,l))for(let h=0;h<12;h++)i(o+(n()-.5)*34,l+(n()-.5)*24,.8+n()*.8)}t(r,.006)},rieng({S:i,water:t,mat:e,low:n,night:s}){{let r=t.find(l=>l[0]==="sanho")[1],a=r.reduce((l,h)=>h[0]<l[0]?h:l),o=e(n,{color:13837855,roughness:.5,emissive:10097680,emissiveIntensity:0});s.push([o,"emissiveIntensity",0,1]);for(let l=0;l<6;l++){let h=new Ie(new In(.5,.9,9+l*7%5,7),o);h.position.set(a[0]-5+Math.cos(l)*1.6-Fd,5,a[1]-3+Math.sin(l)*1.6-Od),h.rotation.set(Math.sin(l*2)*.18,0,Math.cos(l*2)*.18),h.castShadow=!0,i.add(h)}}},xq:{tam:[600,640],vanh:[610,470],mep:i=>i[0]<135||i[0]>1150||i[1]<245||i[1]>1010,river:[[-1150,-3800],[-1300,-1600],[-1080,-300],[-1e3,1150],[-560,1750],[-420,2600],[-900,3700],[-700,5200]],canal:[[-520,1560],[-353,1533],[120,1480],[620,1400],[1250,1440],[2300,1700],[5200,2300]],lanes:[[[-2600,300],[-900,420],[40,330],[420,40],[900,-420],[1700,-1500],[2600,-3400]],[[-600,1530],[-100,1200],[260,1010]],[[560,1130],[900,1700],[1100,2700],[1e3,4600]],[[354,2700],[330,1900],[300,1480],[120,1100]],[[1240,760],[1900,900],[3200,700],[5e3,900]],[[900,-420],[1500,100],[2e3,900],[2300,1700]],[[-900,420],[-700,1e3],[-520,1560]]],lang:[[-60,330,120],[-190,560,130],[40,860,105],[240,1130,120],[520,1240,110],[800,1130,105],[1010,1010,80],[1330,560,110],[1300,890,95],[1080,330,90],[840,120,110],[560,60,120],[300,160,130],[80,40,120],[1190,1230,120],[-60,1190,110],[720,1480,120]]},TYPES:{a:"m\u1ECDi lo\u1EA1i c\u0103n",0:"Studio",1:"1PN v\xE0 1PN+1",2:"2PN v\xE0 2PN+1",3:"3PN"},HANG:[["a","M\u1ECDi lo\u1EA1i"],["0","Studio"],["1","1PN, 1PN+1"],["2","2PN, 2PN+1"],["3","3PN"]],gia:"gi\xE1 trung b\xECnh",dv:"t\xF2a",chung:i=>i.n.startsWith("The Sapphire")?"c\u1EA3 Sapphire 1 v\xE0 2":"c\u1EA3 ph\xE2n khu",chuEco:"C\u0103n t\u1EA7ng cao \u1EDF m\u1EB7t quay ra cao t\u1ED1c c\xF3 th\u1EC3 nh\xECn xa sang Ecopark, c\xE1ch kho\u1EA3ng 3\u20134 km, \u0111\u1EB9p nh\u1EA5t l\xFAc l\xEAn \u0111\xE8n. M\u1EB7t n\xE0y c\u0169ng g\u1EA7n ti\u1EBFng xe h\u01A1n, n\xEAn m\u1EDF c\u1EEDa nghe th\u1EED khi xem c\u0103n.",ten:(i,t)=>i.replace("LUMI\xC8RE ","").replace(/^The /,"").replace("Masteri ",t?"M. ":"Masteri "),bong:[600,480],gh:[560,430],toaEco:"ZR2",nha:(i,t)=>i?[1420,[500,542],[-.2,.62,.76]]:[t>1.6?960:1010,[590,560],[-.3,.47,.83]],tam:{am:[[560,560],[650,575]],nk:[[470,610],[455,590]]},goc:{ho:[[905,965,118],[625,640,10]],bien:[[690,850,92],[935,645,4]]},land:["ho-ngoc-trai","bien-ho","vincom","vinuni"],nkz:{s1:"sap1",s2:"sap2"},marks:i=>[["Ecopark, c\xE1ch 3\u20134 km",i[0],i[1],74,2],["H\u1ED3 Ng\u1ECDc Trai",745,735,3,1],["Bi\u1EC3n h\u1ED3 n\u01B0\u1EDBc m\u1EB7n",958,650,3,1],["H\u1ED3 San H\xF4",262,700],["Vincom Mega Mall",1060,635,9],["VinUni",580,792,42,1],["Cao t\u1ED1c H\xE0 N\u1ED9i \u2013 H\u1EA3i Ph\xF2ng",318,840,3,2],["\u0110\u1EA1i l\u1ED9 52m",830,448],["\u0110\u01B0\u1EDDng L\xFD Th\xE1nh T\xF4ng",480,318],["TechnoPark",438,842,66],["\u0110\u1EA1i T\xE2y D\u01B0\u01A1ng",935,485],["Ph\xF2ng kh\xE1m Vinmec",950,768,2]]};var[Gi,Vi]=ge.O,Cx=1.45,dn=ge.xq,Zn=ge.eco,Sr=11,he=()=>(Sr=Sr*16807%2147483647)/2147483647,us=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Ps=i=>{let t=new es(i);return t.colorSpace=mn,t.anisotropy=8,t},Ci=i=>i[he()*i.length|0];async function Bd(i,t,e,n,s,r,a,o,l){let p=dn.tam,d=(Et,D)=>{let kt=Et.length,Pt=Et[0],Nt=Et[Math.min(3,kt-1)],ct=Et[kt-1],Qt=Et[Math.max(0,kt-4)],lt=(At,R)=>{let y=At[0]-R[0],Z=At[1]-R[1],mt=Math.hypot(y,Z);return[At[0]+y/mt*D,At[1]+Z/mt*D]};return[lt(Pt,Nt),...Et,lt(ct,Qt)]},m=d(s,5200),u=dn.mep,b=dn.out?dn.out(d):r.filter(Et=>Et[0]>=6&&(u(Et[1][0])||u(Et[1][Et[1].length-1]))).map(([Et,D])=>[Et,d(D,2600)]),{river:g,canal:_,lanes:v,thua:E=(Et,D)=>Et>p[0]+200&&D>p[1]}=dn,M=[],C=(Et,D,kt)=>{a(o,Et,D)||Math.hypot(Et-Zn[0],(D-Zn[1])*1.3)<430||M.push([Et,D,kt,he()*3])};dn.lang.forEach(Et=>C(...Et));for(let Et=0;Et<260;Et++){let D=he()*6.283,kt=900+he()*3500,Pt=p[0]+Math.cos(D)*kt,Nt=p[1]+Math.sin(D)*kt;E(Pt,Nt)&&he()<.45||C(Pt,Nt,90+he()*190*(Pt<p[0]?1.35:1))}let x=["#97917f","#8a6354","#7f8280","#a39d8d","#737d82","#956f60","#aaa493"],f=(Et,D,kt)=>{let Pt=Et/(D*2),Nt=p[0]-D,ct=p[1]-D,[Qt,lt]=us(Et,Et),At=yt=>(yt-Nt)*Pt,R=yt=>(yt-ct)*Pt,y=(yt,et)=>{lt.beginPath(),yt.forEach((j,Lt)=>lt[Lt?"lineTo":"moveTo"](At(j[0]),R(j[1]))),et&&lt.closePath()},Z=(yt,et,j)=>yt+j>Nt&&yt-j<Nt+2*D&&et+j>ct&&et-j<ct+2*D;lt.fillStyle="#73834f",lt.fillRect(0,0,Et,Et),lt.lineCap=lt.lineJoin="round",Sr=23;let mt=kt?62:190,dt=["#7f8d56","#8d9560","#6c7f49","#9a9a69","#5f7443","#87935a","#a19c72"];for(let yt=ct-mt;yt<ct+2*D+mt;yt+=mt)for(let et=Nt-mt;et<Nt+2*D+mt;et+=mt*1.25){let j=et+he()*mt*.4,Lt=yt+he()*mt*.4,Xt=Math.sin(j*.0017+Lt*.0011)*1.2+(he()-.5)*.25;lt.save(),lt.translate(At(j),R(Lt)),lt.rotate(Xt);let U=mt*(1+he()*.5)*Pt,st=mt*(.8+he()*.4)*Pt,St=2+(he()*4|0),It=Ci(dt);for(let Bt=0;Bt<St;Bt++)lt.globalAlpha=.55+he()*.35,lt.fillStyle=he()<.55?It:Ci(dt),lt.fillRect(-U/2,-st/2+st*Bt/St,U,st/St-(kt?.8:.4));lt.restore()}lt.globalAlpha=1,[[g,270,"#8f8b72"],[g,225,"#8a7f66"],[_,34,"#71805a"],[_,22,"#5f7a74"]].forEach(([yt,et,j])=>{y(yt),lt.strokeStyle=j,lt.lineWidth=et*Pt,lt.stroke()});{let[yt,et]=Zn;lt.save(),lt.translate(At(yt),R(et)),lt.scale(1,.8);let j=lt.createRadialGradient(0,0,60*Pt,0,0,420*Pt);j.addColorStop(0,"#5a7646"),j.addColorStop(.75,"rgba(96,122,74,.85)"),j.addColorStop(1,"rgba(96,122,74,0)"),lt.fillStyle=j,lt.beginPath(),lt.arc(0,0,420*Pt,0,7),lt.fill(),lt.restore(),[[-120,30,90,34],[90,-60,70,26],[140,110,100,30]].forEach(([Lt,Xt,U,st])=>{lt.fillStyle="#50828a",lt.beginPath(),lt.ellipse(At(yt+Lt),R(et+Xt),U*Pt,st*Pt,.3,0,7),lt.fill()})}M.forEach(([yt,et,j])=>{if(!Z(yt,et,j*1.4))return;for(let U=0;U<5;U++)lt.globalAlpha=.5,lt.fillStyle=Ci(["#5b6d43","#66754b","#7c7f60"]),lt.beginPath(),lt.ellipse(At(yt+(he()-.5)*j),R(et+(he()-.5)*j*.8),j*(.5+he()*.3)*Pt,j*(.4+he()*.3)*Pt,he()*3,0,7),lt.fill();lt.globalAlpha=1;let Lt=j*j/(kt?40:420),Xt=kt?1:2.8;for(let U=0;U<Lt;U++){let st=he()*6.283,St=Math.sqrt(he())*j*(.8+.25*Math.sin(st*3+yt)),It=Math.sin(st)>0?.3:1.2;lt.save(),lt.translate(At(yt+Math.cos(st)*St),R(et+Math.sin(st)*St*.82)),lt.rotate(It),lt.fillStyle=Ci(x),lt.fillRect(-2.4*Xt*Pt,-1.5*Xt*Pt,4.8*Xt*Pt,3*Xt*Pt),lt.restore(),U%3===0&&(lt.fillStyle="#4c613a",lt.beginPath(),lt.arc(At(yt+Math.cos(st+.4)*St),R(et+Math.sin(st+.4)*St*.8),2.2*Xt*Pt,0,7),lt.fill())}});let Ct=(yt,et,j)=>{y(yt),lt.strokeStyle=j,lt.lineWidth=Math.max(kt?.8:.9,et*Pt),lt.stroke()};return v.forEach(yt=>{Ct(yt,11,"#8f8f7c"),Ct(yt,7,"#85857f")}),b.forEach(([yt,et])=>{Ct(et,yt+4,"#a5a290"),Ct(et,yt,"#75787a")}),dn.ve&&dn.ve({g:lt,k:Pt,X:At,Y:R,P:y,ln:Ct,det:kt,rnd:he,pick:Ci}),Ct(m,24,"#8a8f72"),Ct(m,17,"#74787a"),Ct(m,1.6,"#a9ada6"),Qt},w=(Et,D)=>{let kt=Et/(D*2),Pt=p[0]-D,Nt=p[1]-D,[ct,Qt]=us(Et,Et),lt=y=>(y-Pt)*kt,At=y=>(y-Nt)*kt;Sr=41,Qt.fillStyle="#000",Qt.fillRect(0,0,Et,Et),Qt.lineCap="round";let R=(y,Z,mt)=>{Qt.beginPath(),y.forEach((dt,Ct)=>Qt[Ct?"lineTo":"moveTo"](lt(dt[0]),At(dt[1]))),Qt.strokeStyle=mt,Qt.lineWidth=Math.max(1,Z*kt),Qt.shadowColor="#ff9a3c",Qt.shadowBlur=16*kt,Qt.stroke()};return v.forEach(y=>R(y,5,"#6e4a22")),b.forEach(([y,Z])=>R(Z,y*.7,"#8f5e28")),R(m,13,"#a96a2c"),Qt.shadowBlur=0,dn.veDem&&dn.veDem({g:Qt,k:kt,X:lt,Y:At,rnd:he,pick:Ci}),M.forEach(([y,Z,mt])=>{for(let dt=0;dt<mt*mt/150;dt++){let Ct=he()*6.283,yt=Math.sqrt(he())*mt;Qt.globalAlpha=.35+he()*.65,Qt.fillStyle=Ci(["#ffca7a","#ffb65c","#fff0cf","#cfe0ff"]);let et=Math.max(1,(1+he()*1.6)*kt);Qt.fillRect(lt(y+Math.cos(Ct)*yt),At(Z+Math.sin(Ct)*yt*.82),et,et)}}),Qt.globalAlpha=1,ct},F=async(Et,D,kt,Pt,Nt)=>{let ct=f(Et,D,kt);await l();let Qt=w(Nt,D);await l();let lt=new gn({map:Ps(ct),emissive:16777215,emissiveMap:Ps(Qt),emissiveIntensity:0});n.push([lt,"emissiveIntensity",0,.85]);let At=new Ie(new Yn(D*2,D*2),lt);return At.rotation.x=-Math.PI/2,At.position.set(p[0]-Gi,Pt,p[1]-Vi),At.renderOrder=kt?0:-1,i.add(At),lt};await F(e?1024:2048,4600,0,-2.2,e?1024:2048);{let Et=await F(e?2048:3072,1350,1,-.7,e?1024:2048),[D,kt]=us(128,128);kt.fillStyle="#000",kt.fillRect(0,0,128,128),kt.filter="blur(7px)",kt.fillStyle="#fff",kt.fillRect(16,16,96,96),Et.alphaMap=new es(D),Et.transparent=!0,Et.depthWrite=!1}let T=new en,k=new se,Y=(Et,D)=>!a(o,Et,D),I=(Et,D,kt)=>m.some((Pt,Nt)=>{let ct=m[Nt+1];if(!ct)return!1;let Qt=ct[0]-Pt[0],lt=ct[1]-Pt[1],At=Math.max(0,Math.min(1,((Et-Pt[0])*Qt+(D-Pt[1])*lt)/(Qt*Qt+lt*lt)));return Math.hypot(Pt[0]+Qt*At-Et,Pt[1]+lt*At-D)<kt})||b.some(([Pt,Nt])=>Nt.some((ct,Qt)=>{let lt=Nt[Qt+1];if(!lt)return!1;let At=lt[0]-ct[0],R=lt[1]-ct[1],y=Math.max(0,Math.min(1,((Et-ct[0])*At+(D-ct[1])*R)/(At*At+R*R)));return Math.hypot(ct[0]+At*y-Et,ct[1]+R*y-D)<kt}));Sr=77;let z=[],H=[];M.slice(0,dn.lang.length).forEach(([Et,D,kt])=>{let Pt=kt*kt/(e?260:95);for(let Nt=0;Nt<Pt;Nt++){let ct=he()*6.283,Qt=Math.sqrt(he())*kt*(.8+.25*Math.sin(ct*3+Et)),lt=Et+Math.cos(ct)*Qt,At=D+Math.sin(ct)*Qt*.82;Y(lt,At)&&!I(lt,At,19)&&(Nt%3?z:H).push([lt,At,Math.sin(ct)>0?.3:1.2])}});for(let Et=0;Et<(e?420:1700);Et++){let D=he()*6.283,kt=1+he()*.5,Pt=p[0]+Math.cos(D)*dn.vanh[0]*kt,Nt=p[1]+Math.sin(D)*dn.vanh[1]*kt;if(Y(Pt,Nt)&&!I(Pt,Nt,14))for(let ct=0;ct<3;ct++)H.push([Pt+(he()-.5)*26,Nt+(he()-.5)*20,0])}let it=new ns(1,1,1).translate(0,.5,0),G=new Xn(it,new gn,z.length);z.forEach(([Et,D,kt],Pt)=>{T.position.set(Et-Gi,-.7,D-Vi),T.rotation.set(0,-kt,0),T.scale.set(4+he()*3,2.4+he()*3.6,3+he()*1.6),T.updateMatrix(),G.setMatrixAt(Pt,T.matrix),G.setColorAt(Pt,k.set(Ci(["#bdb5a5","#aea797","#9c7463","#c6bfb0","#94979a","#ab9a81"])))}),i.add(G);let ot=new Xn(new Ss(1,0),new gn,H.length);H.forEach(([Et,D],kt)=>{let Pt=1.7+he()*1.9;T.position.set(Et-Gi,Pt*.35,D-Vi),T.rotation.set(0,he()*6,0),T.scale.set(Pt,Pt*.85,Pt),T.updateMatrix(),ot.setMatrixAt(kt,T.matrix),ot.setColorAt(kt,k.setHSL(.2+he()*.08,.24+he()*.12,.2+he()*.1))}),i.add(ot),Sr=5;let W=[];(dn.ecoCum||[[-210,-70,6],[-120,60,5],[-30,-90,6],[40,40,5],[130,-50,5],[200,70,5],[-10,150,4],[-190,160,3]]).forEach(([Et,D,kt])=>{let Pt=20+he()*17,Nt=he()*1.5;for(let ct=0;ct<kt;ct++)W.push([Zn[0]+Et+Math.cos(Nt)*(ct-kt/2)*21+(he()-.5)*12,Zn[1]+D+Math.sin(Nt)*(ct-kt/2)*21+(he()-.5)*12,Math.max(16,Math.min(41,Pt+(he()-.5)*13))*Cx,Nt+(he()<.4?1.57:0)])}),(dn.cum||[]).forEach(Et=>W.push(Et));let[ft,ut]=us(64,128),[Dt,tt]=us(64,128);ut.fillStyle="#bdb6aa",ut.fillRect(0,0,64,128),tt.fillStyle="#3d2a17",tt.fillRect(0,0,64,128);for(let Et=0;Et<32;Et++)for(let D=0;D<10;D++)ut.fillStyle=D%5===2?"#a39a8c":"#6f7d86",ut.fillRect(D*6.4+1,Et*4+1,4,2.2),he()<.5&&(tt.fillStyle=Ci(["#ffb14a","#ff9e35","#ffc56e","#d98428","#ffd9a0"]),tt.fillRect(D*6.4+1,Et*4+1,4,2));let xt=new gn({map:Ps(ft),emissive:16777215,emissiveMap:Ps(Dt),emissiveIntensity:0}),Ft=new Xn(it,xt,W.length);n.push([xt,"emissiveIntensity",0,1.1]),n.push([xt.color,"r",1,.62],[xt.color,"g",1,.6],[xt.color,"b",1,.74]),W.forEach(([Et,D,kt,Pt],Nt)=>{T.position.set(Et-Gi,-2,D-Vi),T.rotation.set(0,-Pt,0),T.scale.set(17,kt,9.5),T.updateMatrix(),Ft.setMatrixAt(Nt,T.matrix)}),i.add(Ft);let[Ot,bt]=us(128,64),jt=bt.createRadialGradient(64,64,0,64,64,64);[[0,"rgba(255,190,110,.8)"],[.5,"rgba(255,150,80,.25)"],[1,"rgba(255,130,70,0)"]].forEach(Et=>jt.addColorStop(...Et)),bt.fillStyle=jt,bt.fillRect(0,0,128,64);let J=new Nn({map:Ps(Ot),transparent:!0,opacity:0,depthWrite:!1,blending:Ei,fog:!1});n.push([J,"opacity",0,.5]),(dn.quang||[[Zn[0],Zn[1]+260,1e3,150],[-2300,-500,2600,420]]).forEach(([Et,D,kt,Pt])=>{let Nt=new Ie(new Yn(kt,Pt),J);Nt.position.set(Et-Gi,Pt/2-12,D-Vi),Nt.lookAt(0,Pt/2-12,0),Nt.renderOrder=1,i.add(Nt)});let O=[],[at,Mt,vt,Kt]=dn.den||[Zn[0]-520,1040,1010,560],Wt=(Et,D,kt)=>{let Pt=0;for(let Nt=1;Nt<Et.length;Nt++){let ct=Et[Nt-1],Qt=Et[Nt],lt=Math.hypot(Qt[0]-ct[0],Qt[1]-ct[1]);for(Pt+=lt;Pt>=D;Pt-=D){let At=1-(Pt-D)/lt,R=ct[0]+(Qt[0]-ct[0])*At,y=ct[1]+(Qt[1]-ct[1])*At;Math.hypot(R-p[0],y-p[1])<3300&&!a(o,R,y)&&O.push(R-Gi,kt,y-Vi)}}};Wt(m,e?34:20,4),v.forEach(Et=>Wt(Et,e?60:34,3)),M.forEach(([Et,D,kt])=>{for(let Pt=0;Pt<(e?5:12);Pt++){let Nt=he()*6.283,ct=he()*kt;O.push(Et+Math.cos(Nt)*ct-Gi,3,D+Math.sin(Nt)*ct-Vi)}});for(let Et=0;Et<170;Et++)O.push(Zn[0]+(he()-.5)*640-Gi,2+he()*3,Zn[1]-190+he()*380-Vi);for(let Et=0;Et<(e?90:170);Et++)O.push(at+he()*Mt-Gi,2.5,vt+he()*Kt-Vi);let[ue,ne]=us(32,32),Ce=ne.createRadialGradient(16,16,0,16,16,16);[[0,"rgba(255,236,196,1)"],[.25,"rgba(255,200,120,.7)"],[1,"rgba(255,150,60,0)"]].forEach(Et=>Ce.addColorStop(...Et)),ne.fillStyle=Ce,ne.fillRect(0,0,32,32);let Pe=new Qe;Pe.setAttribute("position",new Re(O,3));let _e=new ts({map:Ps(ue),size:e?30:24,transparent:!0,opacity:0,depthWrite:!1,blending:Ei,fog:!0});n.push([_e,"opacity",0,.8]);let be=new xs(Pe,_e);be.renderOrder=6,be.frustumCulled=!1,i.add(be),dn.them&&dn.them({S:i,night:n,low:e,rnd:he,o3:T,cT:k,box:it,em:xt,tex:Ps,mkc:us,pick:Ci})}var[Sn,bn]=ge.O,Xi=1.45,ei=8.2,[Hi,Wi,Jn,ui]=ge.R,zd=7,ce=()=>(zd=zd*16807%2147483647)/2147483647,Kn=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Dn=(i,t,e=!0)=>{let n=new es(i);return t&&(n.wrapS=n.wrapT=Qs),e&&(n.colorSpace=mn),n.anisotropy=8,n},br=ge.STYLE,Is=ge.SITE,wn=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a,o){let l=this.p.length/3;for(let h of[t,e,n,s])this.p.push(...h);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(...o);this.u.push(...a),this.i.push(l,l+1,l+2,l,l+2,l+3)}ring(t,e,n,s=[1,1,1],r=12.8,a=8*Xi,o){let l=0;t.forEach((h,c)=>{let p=t[(c+1)%t.length];l+=h[0]*p[1]-p[0]*h[1]}),l>0&&(t=[...t].reverse()),t.forEach((h,c)=>{let p=t[(c+1)%t.length],d=p[0]-h[0],m=p[1]-h[1],u=Math.hypot(d,m);if(u<.01)return;let b=Math.max(.25,Math.round(u/r*4)/4);if(this.quad([h[0],e,h[1]],[p[0],e,p[1]],[p[0],n,p[1]],[h[0],n,h[1]],[-m/u,0,d/u],[0,e/a,b,e/a,b,n/a,0,n/a],s),o){let g=this.c.length,_=v=>.5+.5*Math.min(1,v/22);[e,e,n,n].forEach((v,E)=>{for(let M=0;M<3;M++)this.c[g-12+E*3+M]*=_(v)})}})}cap(t,e,n=[1,1,1]){let s=0;t.forEach((a,o)=>{let l=t[(o+1)%t.length];s+=a[0]*l[1]-l[0]*a[1]}),s>0&&(t=[...t].reverse());let r=this.p.length/3;t.forEach(a=>{this.p.push(a[0],e,a[1]),this.n.push(0,1,0),this.c.push(...n),this.u.push(0,0)});for(let a=1;a<t.length-1;a++)this.i.push(r,r+a,r+a+1)}build(){let t=new Qe;return t.setAttribute("position",new Re(this.p,3)),t.setAttribute("normal",new Re(this.n,3)),t.setAttribute("uv",new Re(this.u,2)),t.setAttribute("color",new Re(this.c,3)),t.setIndex(this.i),t}},di=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Mn=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e),o=n/2,l=s/2;return[[-o,l],[o,l],[o,-l],[-o,-l]].map(([h,c])=>[i+h*r-c*a,t+h*a+c*r])},we=i=>{let t=new se(i);return[t.r,t.g,t.b]},En=(i,t,e,n,s,r,a,o,l,h,c)=>{let p=Mn(e,n,s,r,a);i!==t&&l>24?(i.ring(p,o,23.2,h,void 0,void 0,1),i.ring(p,23.2,l,h)):i.ring(p,o,l,h),t.cap(p,l,c||h)},kd=()=>{let i=new wn,t=[1,1,1],e=[.8,.8,.8];return i.quad([-.5,0,1],[.5,0,1],[.5,.42,1],[-.5,.42,1],[0,0,1],new Array(8).fill(0),t),i.quad([-.5,.42,1],[.5,.42,1],[.5,.42,0],[-.5,.42,0],[0,1,0],new Array(8).fill(0),e),i.quad([-.5,0,0],[-.5,0,1],[-.5,.42,1],[-.5,.42,0],[-1,0,0],new Array(8).fill(0),e),i.quad([.5,0,1],[.5,0,0],[.5,.42,0],[.5,.42,1],[1,0,0],new Array(8).fill(0),e),i.build()};function gh([i,t,e,n],s,r){let h=M=>{let C=Kn(512*M,512*M);return C[1].scale(M,M),C},c=r?1:2,[p,d]=h(2),[m,u]=h(c),[b,g]=h(c),[_,v]=h(c);d.fillStyle=i,d.fillRect(0,0,512,512),u.fillStyle="#00e800",u.fillRect(0,0,512,512),g.fillStyle="#2b1905",g.fillRect(0,0,512,512),v.fillStyle="#05070d",v.fillRect(0,0,512,512);let E=(M,C,x,f)=>{let w=d.createLinearGradient(M,C,M+x,C+f);w.addColorStop(0,e),w.addColorStop(.45,"#86a3b5"),w.addColorStop(.52,e),w.addColorStop(1,"#222d35"),d.fillStyle=w,d.fillRect(M,C,x,f),d.fillStyle="rgba(255,255,255,.65)",d.fillRect(M+x/2-.7,C,1.4,f),u.fillStyle="#002400",u.fillRect(M,C,x,f);let F=ce();g.fillStyle=F<.78?["#ffd98c","#ffc25a","#ffeec4","#ffcf78"][F*40%4|0]:"#2a1a08",g.fillRect(M,C,x,f),ce()<.4&&(v.fillStyle=["#d9a65c","#ffd592","#a87a3c","#c7d3dc"][ce()*4|0],v.fillRect(M,C,x,f))};for(let M=0;M<8;M++)for(let C=0;C<4;C++){let x=C*128,f=M*64;if(C===1&&(d.fillStyle=t,d.fillRect(x,f,60,64)),C===3&&(d.fillStyle=t,d.fillRect(x+116,f,12,64)),s&&C%2?E(x+4,f+6,54,56):E(x+14,f+15,34,36),d.fillStyle="rgba(22,28,34,.72)",d.fillRect(x+60,f+9,56,55),E(x+64,f+13,48,42),d.fillStyle=s?"rgba(190,220,235,.75)":n,d.fillRect(x+57,f+44,62,14),!s){d.fillStyle="rgba(60,70,78,.4)";for(let w=0;w<14;w++)d.fillRect(x+59+w*4.4,f+47,1.3,9)}g.fillStyle="rgba(96,56,14,.75)",g.fillRect(x+57,f+44,62,14),v.fillStyle="rgba(8,10,16,.8)",v.fillRect(x+57,f+44,62,14),C%2===0&&(d.fillStyle=t,d.fillRect(x,f,5,64)),d.fillStyle="rgba(255,255,255,.6)",d.fillRect(x,f,128,3),d.fillStyle="rgba(0,0,0,.26)",d.fillRect(x,f+3,128,3)}return{map:Dn(p,1),rough:Dn(m,1,!1),lit:Dn(b,1),dim:Dn(_,1)}}var ph=ge.FIN;function Gd(i){let t=new wn,e=new wn,n=[],s=i.f*Xi,r=br[i.z],a=we(r[0]),o=we(r[1]),l=we(i.z==="zen"?"#dcd9d2":r[4]),h=we(r[4]),c=we("#b9b6ae"),p=we("#d8cdba"),d=[1,1,1],m=i.b.length>1;return i.b.forEach((u,b)=>{let g=(u[0]+u[2])/2-Sn,_=(u[1]+u[3])/2-bn,v=u[2]-u[0],E=u[3]-u[1],M=Math.atan2(E,v),C=Math.hypot(v,E)+(m?ei*.8:0),x=Math.cos(M),f=Math.sin(M),w=s-(b%2?2*Xi:0);En(t,e,g,_,M,C,ei-1.4,0,w,d,c),En(e,e,g,_,M,C+.1,ei-1.3,w,w+.9,l,c);let F=Math.max(2,Math.round(C/8.5)),T=C/F;for(let k=0;k<F;k++){let Y=(k+.5)*T-C/2,I=w+((k+b)%2?1.2:3.4),z=g+x*Y,H=_+f*Y,it=T*.62;En(t,e,z,H,M,it,ei+1.5,0,I-1.1,d,c);{let G=Math.max(1,Math.round(it/12.8*4));for(let ot of[-1,1])for(let W=0;W<G;W++){let X=((W+.6875)/G-.5)*it*ot,ft=ot*(ei+1.5)/2,ut=z+x*X-f*ft,Dt=H+f*X+x*ft;for(let tt=4*Xi;tt<I-2;tt+=Xi)n.push(ut,tt+Xi*.2,Dt,M,ot,it/G*.5)}}if(En(e,e,z,H,M,it+.5,ei+2,I-1.1,I,l,c),k%2===0&&En(e,e,z,H,M,it*.45,3,I,I+2.6,a,c),ph[i.z]&&k%2===0)for(let G of[-1,1])En(e,e,z+x*G*it/2,H+f*G*it/2,M,.55,ei+2.7,3,I+(ph[i.z]>1?3:.6),i.z==="zen"&&k%4===0?h:o,c);ph[i.z]>1&&En(e,e,z,H,M,it+.6,ei+2.7,I+3,I+3.6,l,we("#8b8680"))}for(let k of[-1,1])En(e,e,g+x*k*C/2,_+f*k*C/2,M,.7,2.6,0,w+1.6,i.z==="zen"?h:o,c);En(e,e,g,_,M,C+2.4,ei+4,0,2.7,p,we("#a9b48f")),En(e,e,g,_,M,C+3,ei+4.6,2.7,3.1,l,we("#9aa87f"))}),[t.build(),e.build(),s,n]}var mh={river:1,silk:1},Ls=(i,t=!0,e=6)=>{let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let a=d=>t?i[(d+s)%s]:i[Math.max(0,Math.min(s-1,d))],o=a(r-1),l=a(r),h=a(r+1),c=a(r+2),p=.32;for(let d=0;d<e;d++){let m=d/e,u=m*m,b=u*m;n.push([0,1].map(g=>(2*b-3*u+1)*l[g]+(b-2*u+m)*(h[g]-o[g])*p+(-2*b+3*u)*h[g]+(b-u)*(c[g]-l[g])*p))}}return t||n.push(i[s-1]),n},Px=["roughness","metalness","roughnessMap","normalMap","envMapIntensity"],_n=(i,t)=>{if(!i)return new ra(t);let e={...t};return Px.forEach(n=>delete e[n]),new gn(e)};function Ix(i){let t=new wn,e=new wn,n=new wn,s=new wn,r=we("#f4f2ea"),a=1.75,o=5,l=a*o,h=["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"].map(we),c=(m,u)=>{let b=u.includes("H\u1EA3i \xC2u"),g=b||u.includes("S1")||u.includes("CCTP"),_=Math.atan2(m[1][1]-m[0][1],m[1][0]-m[0][0]),v=Math.hypot(m[1][0]-m[0][0],m[1][1]-m[0][1]),E=Math.hypot(m[3][0]-m[0][0],m[3][1]-m[0][1]),M=(m[0][0]+m[2][0])/2,C=(m[0][1]+m[2][1])/2,x=Math.cos(_),f=Math.sin(_),w=(W,X)=>[M+W*x-X*f,C+W*f+X*x],F=["#1f5f4c","#2f9a5b","#54b04f","#a4cf3f","#f4b62c"],T=(W,X)=>{let ft=v/2-W,ut=E/2-W,Dt=[],tt=i?3:5;return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([xt,Ft,Ot])=>{for(let bt=0;bt<=tt;bt++){let jt=(Ot+bt/tt)*Math.PI/2;Dt.push(w(xt*(ft-X)+Math.cos(jt)*X,Ft*(ut-X)+Math.sin(jt)*X))}}),Dt},k=T(0,3),Y=T(1.1,2.2),I=(W,X,ft,ut,Dt,tt,xt,Ft,Ot)=>En(W,W,w(X,ft)[0],w(X,ft)[1],_,ut,Dt,tt,xt,Ft,Ot||Ft),z=(W,X,ft,ut,Dt,tt,xt)=>W.cap(Mn(...w(X,ft),_,ut,Dt),tt,xt);for(let W=0;W<o;W++){let X=W*a;W&&t.cap(k,X+.1,r),e.ring(Y,X,X+a,[1,1,1]),t.ring(k,X+(W?.05:0),X+.9,we(F[W])),t.ring(k,X+.9,X+1.02,r)}let H=(W,X)=>{for(let ut=0;ut<W;ut++){let Dt=(ut+.5)/W-.5;X(Dt*(v-6),E/2,0),X(Dt*(v-6),-E/2,0)}let ft=Math.max(2,Math.round(W*E/v));for(let ut=0;ut<ft;ut++){let Dt=(ut+.5)/ft-.5;X(v/2,Dt*(E-6),1),X(-v/2,Dt*(E-6),1)}};H(Math.round(v/4.2),(W,X)=>{let ft=(ut,Dt)=>ut-Math.sign(ut)*(Math.abs(Math.abs(ut)-Dt)<.01?.35:0);I(t,ft(W,v/2),ft(X,E/2),.5,.5,0,l,r)});for(let W=1;W<o;W++)H(Math.round(v/(i?4.4:2.3)),(X,ft,ut)=>{if(ce()<.3)return;let Dt=ut?[X-Math.sign(X)*.95,ft]:[X,ft-Math.sign(ft)*.95];I(s,Dt[0],Dt[1],ut?1:1.7,ut?1.7:1,W*a+.55,W*a+1.45,h[ce()*6|0])});t.ring(k,l,l+.55,we(F[4])),t.cap(T(.25,2.8),l+.3,we(g?"#8fcf78":"#d9d5ca"));let it=(W,X,ft)=>Array.from({length:i?14:22},(ut,Dt)=>w(W+Math.cos(Dt/(i?14:22)*6.283)*ft,X+Math.sin(Dt/(i?14:22)*6.283)*ft)),G=(W,X)=>{for(let ft=0;ft<o;ft++){let ut=it(W,X,4.6),Dt=ft*a;t.ring(ut,Dt,Dt+.95,we(F[ft])),e.ring(it(W,X,3.9),Dt+.95,Dt+a,[1,1,1]),t.cap(ut,Dt+.5,r)}t.ring(it(W,X,4.6),l,l+.7,we(F[4])),t.cap(it(W,X,4.6),l+.35,we("#cfc9bb")),t.ring(it(W,X,1.5),l+.35,l+.9,r),t.cap(it(W,X,1.5),l+.9,we("#8f958f"))};if(g?b&&[-1,1].forEach(W=>G(W*(v/2-1.5),-E/2+1.5)):G(v/2-1.5,-E/2+1.5),g){let W=(ft,ut,Dt)=>{z(t,-1,ft,Dt,3.3,l+.36,we("#5fae4b"));for(let tt=0;tt<=ut;tt++)z(t,-1-Dt/2+tt*Dt/ut,ft,.2,3.1,l+.42,r);for(let tt=0;tt<ut;tt++)!b&&ce()<.55&&I(s,-1-Dt/2+(tt+.5)*Dt/ut,ft,.95,1.9,l+.42,l+1.2,h[ce()*6|0])},X=Math.round((v-7)/1.5);[-E/2+2.4,-E*.14,E*.14,E/2-2.4].forEach((ft,ut)=>W(ft,ut%3?X-3:X,(ut%3?X-3:X)*1.5)),I(t,v/2-2.2,1,2.6,E*.42,l+.3,l+2.6,r,we("#7fa7cf"))}else{let W=v*.62,X=E*.46,ft=-v*.06,ut=-E*.1,Dt=i?8:14,tt=X/2;I(t,ft,ut,W,X,l+.3,l+1.9,r),n.cap(Mn(...w(ft,ut),_,W*.86,X*.6),l+1.95,[.35,.85,.95]);for(let xt=0;xt<Dt;xt++){let Ft=Math.PI*xt/Dt,Ot=Math.PI*(xt+1)/Dt,bt=(O,at)=>{let Mt=w(ft+at*W/2,ut+Math.cos(O)*tt);return[Mt[0],l+1.9+Math.sin(O)*tt*.62,Mt[1]]},jt=(Ft+Ot)/2,J=[-f*Math.cos(jt),Math.sin(jt),x*Math.cos(jt)];n.quad(bt(Ft,-1),bt(Ft,1),bt(Ot,1),bt(Ot,-1),J,new Array(8).fill(0),xt%2?[.42,.8,.84]:[.33,.7,.76])}for(let xt of[-1,1]){let Ft=[];for(let bt=0;bt<=Dt;bt++){let jt=Math.PI*bt/Dt,J=w(ft+xt*W/2,ut+Math.cos(jt)*tt);Ft.push([J[0],l+1.9+Math.sin(jt)*tt*.62,J[1]])}let Ot=w(ft+xt*W/2,ut);for(let bt=0;bt<Dt;bt++)n.quad([Ot[0],l+1.9,Ot[1]],Ft[bt],Ft[bt+1],Ft[bt+1],[xt*x,0,xt*f],new Array(8).fill(0),[.5,.8,.84])}for(let xt=0;xt<=7;xt++){let Ft=ft+(xt/7-.5)*W;for(let Ot=0;Ot<Dt;Ot++){let bt=Math.PI*Ot/Dt,jt=Math.PI*(Ot+1)/Dt,J=(O,at)=>{let Mt=w(Ft+at,ut+Math.cos(O)*(tt+.12));return[Mt[0],l+1.95+Math.sin(O)*(tt+.12)*.62,Mt[1]]};t.quad(J(bt,-.16),J(bt,.16),J(jt,.16),J(jt,-.16),[0,1,0],new Array(8).fill(0),r)}}z(t,ft-1,E*.32,v*.72,E*.24,l+.36,we("#62a84a")),[["#e8503a",-.3],["#ffd23f",-.12],["#3fa3d8",.08],["#f58fae",.24]].forEach(([xt,Ft])=>{I(t,Ft*v,E*.32,1.5,1.5,l+.4,l+1.5,we(xt))}),I(t,v*.36,E*.28,v*.14,E*.26,l+.3,l+2,r)}let ot=g?[-v/2+2,E/2-.4]:[-v/2+3.2,E/2-.2];I(t,ot[0],ot[1],.5,.5,l,l+2,we("#d8dbe0")),p.push([...w(...ot),l+4.4,_])},p=[],d=[];return{add:c,night:d,build(){let m=_n(i,{vertexColors:!0,roughness:.75,side:nn}),u=_n(i,{color:3095101,roughness:.9,side:nn,emissive:16768926,emissiveIntensity:0}),b=_n(i,{vertexColors:!0,roughness:.12,metalness:.25,side:nn,emissive:3126985,emissiveIntensity:0}),g=_n(i,{vertexColors:!0,roughness:.35}),[_,v]=Kn(128,128);v.fillStyle="#1463c8",v.beginPath(),v.roundRect(2,2,124,124,22),v.fill(),v.lineWidth=7,v.strokeStyle="#fff",v.stroke(),v.fillStyle="#fff",v.font="800 92px Arial, sans-serif",v.textAlign="center",v.textBaseline="middle",v.fillText("P",66,69);let E=new Nn({map:Dn(_),transparent:!0,side:nn,toneMapped:!1});d.push([u,"emissiveIntensity",0,.8],[b,"emissiveIntensity",0,.55]);let M=[[t,m],[e,u],[n,b],[s,g]].map(([C,x])=>{let f=new Ie(C.build(),x);return f.castShadow=C!==e,f.receiveShadow=!0,f});for(let[C,x,f,w]of p)for(let F of[0,Math.PI]){let T=new Ie(new Yn(5,5),E);E.side=0,T.position.set(C,f,x),T.rotation.y=-w+F,M.push(T)}return M}}}async function Vd(i,t,e,n,s){let r=e.env,a=r.water.map(([A,N,$])=>[A,Ls(N),($||[]).map(ht=>Ls(ht))]),o=r.roads.map(([A,N])=>[A,Ls(N,!1)]).sort((A,N)=>A[0]-N[0]),l=Ls(r.hw,!1),h=[],c=n?2048:4096,p=c/Jn,d=Math.round(ui*p),[m,u]=Kn(c,d),b=A=>(A-Hi)*p,g=A=>(A-Wi)*p,_=(A,N,$)=>{A.beginPath(),N.forEach((ht,gt)=>A[gt?"lineTo":"moveTo"](b(ht[0]),g(ht[1]))),$&&A.closePath()},v=(A,N,$,ht,gt,_t)=>{for(let Jt=0;Jt<N;Jt++)A.globalAlpha=ht*(.4+ce()*.6),A.fillStyle=$[ce()*$.length|0],A.beginPath(),A.ellipse(ce()*c,ce()*d,(gt+ce()*(_t-gt))*p,(gt+ce()*(_t-gt))*p*.6,ce()*3,0,7),A.fill();A.globalAlpha=1};u.fillStyle="#71864f",u.fillRect(0,0,c,d),v(u,900,["#5f7745","#84925f","#9c9a70","#53703f","#8b9163"],.16,5,26),v(u,7e3,["#4c6638","#8b9a64","#5c7642"],.28,.4,1.6),u.lineJoin=u.lineCap="round";let E=(A,N)=>{_(u,A,1),u.fillStyle=N,u.fill()};r.lots.forEach(A=>{E(A,"#8f9c70"),_(u,A,1),u.strokeStyle="#d6cfbf",u.lineWidth=2.2*p,u.stroke()});let M={g:u,k:p,X:b,Y:g,path:_,fill:E,spline:Ls,rect:Mn,E:r,D:e,rnd:ce,low:n};ge.nen&&ge.nen(M);let C={river:["#8c9a68",5,"#7c8f58"],lagoon:["#f6ead0",24,"#c9c08f"],canal:["#f6ead0",6,"#c9c08f"],pearl:["#d9dcc4",2.4,"#8fa46a"],silk:["#93a873",3,"#7d9460"],wave:["#f3e2bd",3.5,"#e8d6ae"]};a.forEach(([A,N,$])=>[N,...$].forEach((ht,gt)=>{_(u,ht,1);let _t=C[A]||["#f6ead0",11,"#c9c08f"];gt&&(u.fillStyle=A==="lagoon"?"#efe3c6":"#7d9a58",u.fill()),u.strokeStyle=_t[2],u.lineWidth=(_t[1]+3)*p,u.stroke(),u.strokeStyle=_t[0],u.lineWidth=_t[1]*p,u.stroke(),u.strokeStyle="rgba(120,150,130,.55)",u.lineWidth=2*p,u.stroke()})),r.house.forEach(A=>{_(u,Mn(A[0],A[1],A[4]*Math.PI/180,A[2]+2.6,A[3]+3.4),1),u.fillStyle="#c4bdab",u.fill()}),r.house.forEach(A=>{_(u,Mn(A[0],A[1],A[4]*Math.PI/180,A[2]+1.2,A[3]+1.8),1),u.fillStyle="#7d9460",u.fill()});let x=Object.fromEntries(e.t.map(A=>[A.k,A.c])),f=A=>A.reduce((N,$)=>[N[0]+x[$][0]/A.length,N[1]+x[$][1]/A.length],[0,0]);ge.cl.forEach((A,N)=>{let[$,ht]=f(A),gt=N%2?-.6:.55;_(u,Mn($,ht,gt,26,20),1),u.fillStyle="#789c57",u.fill()});let F=r.nk;F.forEach(A=>{_(u,Mn(A[1],A[2],A[5]*Math.PI/180,A[3]+6,A[4]+6),1),u.strokeStyle=u.fillStyle="#789c57",u.lineWidth=3*p,u.stroke(),u.fill()}),u.strokeStyle="#ece3d0",u.lineWidth=1.5*p,F.forEach((A,N)=>F.map(($,ht)=>[Math.hypot($[1]-A[1],$[2]-A[2]),ht]).filter($=>$[1]!==N&&F[$[1]][7]===A[7]&&$[0]<34).sort(($,ht)=>$[0]-ht[0]).slice(0,2).forEach(([$,ht])=>{let gt=F[ht],_t=N%2?.16:-.16;u.beginPath(),u.moveTo(b(A[1]),g(A[2])),u.quadraticCurveTo(b((A[1]+gt[1])/2+(gt[2]-A[2])*_t),g((A[2]+gt[2])/2-(gt[1]-A[1])*_t),b(gt[1]),g(gt[2])),u.stroke()}));let T=(A,N,$,ht)=>{_(u,A),u.strokeStyle=$,u.lineWidth=N*p,u.setLineDash(ht?ht.map(gt=>gt*p):[]),u.lineCap=ht?"butt":"round",u.stroke(),u.setLineDash([])};o.forEach(([A,N])=>T(N,A+3.6,"#d3ccbc")),T(l,21,"#9aa07f"),o.forEach(([A,N])=>T(N,A,"#62676b")),o.forEach(([A,N])=>{A>=7?(T(N,1.5,"#6b8449"),T(N,A*.55,"rgba(0,0,0,0)")):A>=4&&T(N,.35,"#eceae2",[2.4,2.8])}),T(l,17,"#74797c"),T(l,15.6,"#63686c"),T(l,1.4,"#b9bdb8"),[-3.9,3.9,-7,7].forEach(A=>{let N=l.map(($,ht)=>{let gt=l[Math.max(0,ht-1)],_t=l[Math.min(l.length-1,ht+1)],Jt=Math.hypot(_t[0]-gt[0],_t[1]-gt[1]);return[$[0]-(_t[1]-gt[1])/Jt*A,$[1]+(_t[0]-gt[0])/Jt*A]});T(N,.35,"#eceae2",Math.abs(A)<5?[4,5]:null)}),ge.nen2&&ge.nen2(M),u.shadowColor="rgba(20,28,24,.75)",u.shadowBlur=5*p,u.fillStyle="#8d8877",e.t.forEach(A=>A.b.forEach(N=>{_(u,Mn((N[0]+N[2])/2,(N[1]+N[3])/2,Math.atan2(N[3]-N[1],N[2]-N[0]),Math.hypot(N[2]-N[0],N[3]-N[1])+9,ei+5),1),u.fill()})),u.shadowBlur=0,u.shadowColor="transparent";let k=Ls(Is,!0,5);u.globalCompositeOperation="destination-in",u.shadowColor="#000",u.shadowBlur=16*p,_(u,k,1),u.fillStyle="#000",u.fill(),u.shadowBlur=0,u.shadowColor="transparent",u.globalCompositeOperation="source-over";let Y=1024,I=Y/Jn,[z,H]=Kn(Y,Math.round(ui*I)),it=(A,N,$,ht)=>{H.beginPath(),A.forEach((gt,_t)=>H[_t?"lineTo":"moveTo"]((gt[0]-Hi)*I,(gt[1]-Wi)*I)),H.strokeStyle=$,H.lineWidth=N*I,H.shadowColor="#ff9a3c",H.shadowBlur=ht*I,H.stroke()};H.fillStyle="#000",H.fillRect(0,0,Y,z.height),H.lineCap="round",o.forEach(([A,N])=>it(N,A*.7,A>6?"#b8732c":"#6e4218",14)),it(l,12,"#b0702f",18),F.forEach(A=>{let N=/pool|pond|yoga|splash|jap/.test(A[0]);H.fillStyle=H.shadowColor=N?"#1f8fa8":"#7a5a2a",H.shadowBlur=5*I,H.beginPath(),H.arc((A[1]-Hi)*I,(A[2]-Wi)*I,Math.min(A[3],A[4])*.5*I,0,7),H.fill()}),ge.dem&&ge.dem({n:H,nk:I,RX:Hi,RY:Wi,E:r});let G=_n(n,{map:Dn(m),roughness:.95,transparent:!0,emissive:16777215,emissiveMap:Dn(z),emissiveIntensity:0});h.push([G,"emissiveIntensity",0,.62]);let ot=new Ie(new Yn(Jn,ui),G);ot.rotation.x=-Math.PI/2,ot.position.set(Hi+Jn/2-Sn,0,Wi+ui/2-bn),ot.receiveShadow=!0,i.add(ot),await s(),await Bd(i,e,n,h,l,o,di,Is,s),await s();let[W,X]=Kn(256,256),ft=X.createImageData(256,256),ut=(A,N)=>{let $=0;for(let[ht,gt,_t,Jt]of[[2,3,1,0],[5,-2,.7,1],[-3,7,.5,2],[9,5,.35,3],[-11,8,.25,4],[6,-14,.2,5]])$+=_t*Math.sin((ht*A+gt*N)/256*Math.PI*2+Jt);return $},Dt=new Float64Array(65536),tt=(A,N)=>Dt[(N&255)*256+(A&255)];for(let A=0;A<65536;A++)Dt[A]=ut(A&255,A>>8);for(let A=0;A<256;A++)for(let N=0;N<256;N++){let $=tt(N-1,A)-tt(N+1,A),ht=tt(N,A-1)-tt(N,A+1),gt=(A*256+N)*4;ft.data[gt]=128+$*150,ft.data[gt+1]=128+ht*150,ft.data[gt+2]=235,ft.data[gt+3]=255}X.putImageData(ft,0,0);let xt=Dn(W,1,!1);xt.repeat.set(1/75,1/75);let[Ft,Ot]=Kn(1024,Math.round(1024*ui/Jn)),bt=1024/Jn,jt={lake:["#1d6480","#2f8696","#8fc4bd"],canal:["#246f83","#38909a","#8fc4bd"],sanho:["#25727a","#3b9190","#93c6b8"],river:["#3a6f66","#517f6f","#87a88d"],lagoon:["#1787a3","#2fadba","#a4ddd6"],pearl:["#237e97","#3f9fae","#9ad3cc"],silk:["#33808c","#4f9c9e","#a2cdbd"],wave:["#27b6cf","#5fd0dc","#d5f3f0"]};a.forEach(([A,N])=>{let $=()=>{Ot.beginPath(),N.forEach((gt,_t)=>Ot[_t?"lineTo":"moveTo"]((gt[0]-Hi)*bt,(gt[1]-Wi)*bt)),Ot.closePath()};Ot.save(),Ot.lineJoin="round",$(),Ot.fillStyle=jt[A][0],Ot.lineWidth=4,Ot.strokeStyle=jt[A][2],Ot.stroke(),Ot.fill(),Ot.clip();let ht=A==="lagoon"?34:18;for(let gt=0;gt<9;gt++)Ot.globalAlpha=.16,Ot.strokeStyle=jt[A][gt<5?1:2],Ot.lineWidth=ht*(1-gt/9.5)*2*bt,$(),Ot.stroke();Ot.restore()});let J=Dn(Ft);J.repeat.set(1/Jn,1/ui),J.offset.set((Sn-Hi)/Jn,1-(bn-Wi)/ui);let O=A=>{let N=_n(n,{color:A,map:J,roughness:.1,metalness:.1,normalMap:xt,envMapIntensity:1});return n||N.normalScale.set(.13,.13),N},at=O(16777215);at.emissive=new se(11561612),h.push(...n?[]:[[at,"envMapIntensity",.9,2.4]],[at,"emissiveIntensity",0,.05]),a.forEach(([,A,N])=>{let $=(_t,Jt)=>(Jt.forEach((wt,le)=>_t[le?"lineTo":"moveTo"](wt[0]-Sn,-(wt[1]-bn))),_t),ht=$(new hr,A);ht.holes=N.map(_t=>$(new vs,_t));let gt=new Ie(new ia(ht),at);gt.rotation.x=-Math.PI/2,gt.position.y=.22,gt.receiveShadow=!0,i.add(gt)}),await s();let[Mt,vt]=Kn(Jn,ui);vt.fillStyle="#fff",vt.strokeStyle="#fff";let Kt=(A,N)=>{vt.beginPath(),A.forEach(($,ht)=>vt[ht?"lineTo":"moveTo"]($[0]-Hi,$[1]-Wi)),N&&vt.closePath()};vt.fillRect(0,0,Jn,ui),vt.globalCompositeOperation="destination-out",Kt(k,1),vt.fill(),vt.globalCompositeOperation="source-over",vt.lineWidth=8,vt.stroke(),a.forEach(([,A,N])=>{Kt(A,1),vt.fill(),N.forEach($=>{vt.globalCompositeOperation="destination-out",Kt($,1),vt.fill(),vt.globalCompositeOperation="source-over",vt.lineWidth=3,vt.stroke()}),Kt(A,1),vt.lineWidth=3,vt.stroke()}),o.forEach(([A,N])=>{Kt(N),vt.lineWidth=A+2.2,vt.stroke()}),Kt(l),vt.lineWidth=21,vt.stroke(),e.t.forEach(A=>A.b.forEach(N=>{Kt(Mn((N[0]+N[2])/2,(N[1]+N[3])/2,Math.atan2(N[3]-N[1],N[2]-N[0]),Math.hypot(N[2]-N[0],N[3]-N[1])+14,ei+8),1),vt.fill()})),r.bl.forEach(A=>{Kt(A[3],1),vt.fill(),vt.lineWidth=4,vt.stroke()}),r.house.forEach(A=>{Kt(Mn(A[0],A[1],A[4]*Math.PI/180,A[2]+1.6,A[3]+1.6),1),vt.fill()}),F.forEach(A=>{Kt(Mn(A[1],A[2],A[5]*Math.PI/180,A[3]+4.5,A[4]+4.5),1),vt.fill()}),ge.chiem&&ge.chiem({op:Kt,o:vt,rect:Mn,E:r});let Wt=vt.getImageData(0,0,Jn,ui).data,ue=(A,N)=>{if(!di(Is,A,N))return!1;let $=Math.round(A-Hi),ht=Math.round(N-Wi);return $<0||ht<0||$>=Jn||ht>=ui||Wt[(ht*Jn+$)*4+3]<60};await s();let ne=(A,N,$)=>{let ht=A.attributes.position,gt=new se(N),_t=new se($||N),Jt=[];A.computeBoundingBox();let wt=A.boundingBox.min.y,le=A.boundingBox.max.y;for(let qt=0;qt<ht.count;qt++){let ie=gt.clone().lerp(_t,(ht.getY(qt)-wt)/(le-wt||1));Jt.push(ie.r,ie.g,ie.b)}return A.setAttribute("color",new Re(Jt,3)),A.index?A.toNonIndexed():A},Ce=n?0:1,Pe=(A,N,$,ht)=>{let gt=new Ss(A,Ce),_t=gt.attributes.position;for(let Jt=0;Jt<_t.count;Jt++){let wt=Math.sin(_t.getX(Jt)*9+_t.getZ(Jt)*7)*.09+1;_t.setXYZ(Jt,_t.getX(Jt)*wt+N,_t.getY(Jt)*.85*wt+$,_t.getZ(Jt)*wt+ht)}return ne(gt,"#1d351c","#6c8a45")},_e=Mr(n?[ne(new In(.12,.2,1.3,3,1,!0).translate(0,.6,0),"#6b5540"),Pe(1.5,0,2,0)]:[ne(new In(.12,.2,1.3,5).translate(0,.6,0),"#6b5540"),Pe(1.15,0,2.2,0),Pe(.85,.7,1.75,.35),Pe(.8,-.55,1.8,-.5)]);_e.computeVertexNormals();let be=[];for(let A=0;A<7;A++){let N=A/7*6.283,$=Math.cos(N),ht=Math.sin(N),gt=new Qe,_t=.28;gt.setAttribute("position",new Re([0,3.9,0,$*1.1-ht*_t,4.15,ht*1.1+$*_t,$*1.1+ht*_t,4.15,ht*1.1-$*_t,$*1.1-ht*_t,4.15,ht*1.1+$*_t,$*2,3.3,ht*2,$*1.1+ht*_t,4.15,ht*1.1-$*_t],3)),gt.setAttribute("uv",new Re(new Array(12).fill(0),2)),gt.computeVertexNormals(),be.push(ne(gt,"#3a6330","#7f9d50"))}let Et=Mr([ne(new In(.11,.19,4,5).translate(0,2,0),"#8a745a"),...be]),D=[],kt=[],Pt=(A,N,$)=>{ue(A,N)&&D.push([A,N,$])},Nt=(A,N,$,ht)=>{let gt=0;for(let _t=1;_t<A.length;_t++){let Jt=A[_t-1],wt=A[_t],le=Math.hypot(wt[0]-Jt[0],wt[1]-Jt[1]);if(le)for(gt+=le;gt>=$;gt-=$){let qt=1-(gt-$)/le,ie=-(wt[1]-Jt[1])/le,de=(wt[0]-Jt[0])/le;ht(Jt[0]+(wt[0]-Jt[0])*qt+ie*N,Jt[1]+(wt[1]-Jt[1])*qt+de*N,Math.atan2(wt[1]-Jt[1],wt[0]-Jt[0]))}}},ct=n?1.7:1;o.forEach(([A,N])=>[-1,1].forEach($=>Nt(N,$*(A/2+2.7),5.4*ct,(ht,gt)=>Pt(ht+ce()-.5,gt+ce()-.5,.95+ce()*.55)))),Nt(l,13,6*ct,(A,N)=>Pt(A,N,1.1+ce()*.5)),Nt(l,-13,6*ct,(A,N)=>Pt(A,N,1.1+ce()*.5)),a.forEach(([A,N])=>{let $=[...N,N[0]];[-1,1].forEach(ht=>Nt($,ht*(A==="canal"?5:A==="lagoon"?9:6),8.5*ct,(gt,_t)=>{ue(gt,_t)&&(mh[A]?D:kt).push([gt,_t,.95+ce()*.5])}))});let Qt=(A,N)=>{let $=A.map(qt=>qt[0]),ht=A.map(qt=>qt[1]),gt=Math.min(...$),_t=Math.max(...$),Jt=Math.min(...ht),wt=Math.max(...ht),le=(_t-gt)*(wt-Jt)*N/ct;for(let qt=0;qt<le;qt++){let ie=gt+ce()*(_t-gt),de=Jt+ce()*(wt-Jt);di(A,ie,de)&&Pt(ie,de,.8+ce()*.7)}};r.lots.forEach(A=>Qt(A,.017)),r.uni&&Qt(r.uni,.03),r.house.forEach(A=>{ce()<.7/ct&&Pt(A[0]+(ce()-.5)*7,A[1]+(ce()-.5)*7,.5+ce()*.35)});let lt=[];ge.cay({add:Pt,scat:Qt,inP:di,rnd:ce,low:n,tp:D,pp:kt,free:ue,along:Nt,roads:o,E:r});let At=new en,R=new se,y=(A,N,$,ht)=>{let gt=new Xn(A,N,$.length);return $.forEach((_t,Jt)=>{ht(_t,Jt,gt),At.updateMatrix(),gt.setMatrixAt(Jt,At.matrix)}),gt.castShadow=!0,gt.receiveShadow=!n,i.add(gt),gt},Z=new gn({vertexColors:!0,side:nn}),mt=new gn({vertexColors:!0}),dt=(A,N,$)=>{At.position.set(A[0]-Sn,0,A[1]-bn),At.rotation.set(0,ce()*6.28,0),At.scale.setScalar(A[2]*1.25),$.setColorAt(N,R.setHSL(.17+ce()*.13,.16+ce()*.26,.62+ce()*.32))},Ct=Ud(F,wn,Sn,bn,n);Ct.meshes.forEach(A=>i.add(A)),h.push(...Ct.night),Ct.palms.forEach(([A,N,$])=>{(!n||ce()<.6)&&kt.push([A+Sn,N+bn,$])}),y(_e,mt,D,dt),y(Et,Z,kt,dt),await s();let yt=new wn,et=Mn(0,0,0,1,1),j=we("#f1e9dc");yt.ring(et,0,.62,j);let Lt=Mn(0,0,0,1.12,1.16),Xt=we("#ffffff");[[0,1],[1,2],[2,3],[3,0]].forEach(([A,N])=>{let $=Lt[A],ht=Lt[N],gt=[[-.22,0],[.22,0],[.22,0],[-.22,0]],_t=gt[N],Jt=gt[A],wt=ht[0]-$[0],le=ht[1]-$[1],qt=Math.hypot(wt,le),ie=[-le/qt*.6,.8,wt/qt*.6];yt.quad([$[0],.6,$[1]],[ht[0],.6,ht[1]],[_t[0],1,_t[1]],[Jt[0],1,Jt[1]],ie,[0,0,0,0,0,0,0,0],[.999,.999,.999])});let U=yt.build(),st=["#9aa3aa","#8b949c","#a9a59d","#b98a72","#7f8a94"],St=new wn;St.ring(et,0,.62,j);let It=U.clone();It.setIndex([...U.index.array].slice(24));let Bt=new gn({vertexColors:!0,side:nn}),Ht=(A,N,$)=>{At.position.set(A[0]-Sn,0,A[1]-bn),At.rotation.set(0,-A[4]*Math.PI/180,0),At.scale.set(A[2],5.4*(A[5]||1),A[3]),$.setColorAt(N,R.set($.userData.r?A[5]?["#b0674c","#a35a44","#8b949c","#c0b7a8"][ce()*4|0]:st[(A[0]/90+A[1]/120|0)%5]:"#ffffff").multiplyScalar(.92+ce()*.14))};if(r.house.length){let A=[...r.house,...lt],N=new Xn(St.build(),Bt,A.length),$=new Xn(It,Bt,A.length);$.userData.r=1;for(let ht of[N,$])A.forEach((gt,_t)=>{Ht(gt,_t,ht),At.updateMatrix(),ht.setMatrixAt(_t,At.matrix)}),ht.castShadow=!0,ht.receiveShadow=!n,i.add(ht)}await s();let P=gh(["#f3efe6","#cfc8ba","#4f6473","#f3efe6"]),L=new wn,q=new wn,pt=new wn,nt=[1,1,1],Ut=A=>A.map(N=>[N[0]-Sn,N[1]-bn]),ye=(A,N)=>{let $=A.reduce((ht,gt)=>[ht[0]+gt[0]/A.length,ht[1]+gt[1]/A.length],[0,0]);return A.map(ht=>{let gt=Math.hypot(ht[0]-$[0],ht[1]-$[1]);return[$[0]+(ht[0]-$[0])*(1-N/gt),$[1]+(ht[1]-$[1])*(1-N/gt)]})},re=[],ve=Ix(n);r.bl.forEach(([A,N,$,ht,gt=-.72])=>{let _t=Ut(ht),Jt=$*Xi*1.15;if(N==="school"||N==="uni"){let wt=N==="uni"?we("#b9bcbb"):[we("#e07b3a"),we("#4a7fb5"),we("#d9d4c8")][A.length%3],le=_t.reduce((qt,ie)=>[qt[0]+ie[0]/4,qt[1]+ie[1]/4],[0,0]);if(_t.forEach((qt,ie)=>{if(ie===3&&N==="school")return;let de=_t[(ie+1)%4],He=de[0]-qt[0],on=de[1]-qt[1],fi=Math.hypot(He,on),De=Math.atan2(on,He),je=(qt[0]+de[0])/2,An=(qt[1]+de[1])/2,Ve=Math.hypot(le[0]-je,le[1]-An),tn=Math.min(6.5,fi*.3);En(L,q,je+(le[0]-je)/Ve*3.6,An+(le[1]-An)/Ve*3.6,De,fi-5,tn,0,Jt,nt,wt)}),A==="VinUni"){let qt=we("#f7f3ea"),ie=we("#cfd0cb");[[17,0,11],[13,11,15],[9.5,15,23],[7,23,29],[4.6,29,34]].forEach(([de,He,on])=>{En(de>9?L:q,q,le[0],le[1],.5,de,de,He,on,de>9?nt:qt,ie),En(q,q,le[0],le[1],.5,de+.8,de+.8,on-.5,on,qt,ie)}),re.push(["cone",le[0],39,le[1],2.2,10,"#f3ead6"],["cone",le[0],45.5,le[1],.7,5,"#e0b04a"])}}else if(N==="park")ve.add(_t,A);else if(N==="office"){let wt=(ie,de,He)=>[ie[0]+(de[0]-ie[0])*He,ie[1]+(de[1]-ie[1])*He],le=[_t[0],wt(_t[0],_t[1],.5),wt(_t[3],_t[2],.5),_t[3]],qt=[wt(_t[0],_t[1],.56),_t[1],_t[2],wt(_t[3],_t[2],.56)];[[le,Jt],[qt,Jt*.8]].forEach(([ie,de])=>{pt.ring(ie,0,de,nt,12,12),q.cap(ie,de,we("#8fa6b5")),pt.ring(ye(ie,1.6),de,de+3.5,nt,12,12),q.cap(ye(ie,1.6),de+3.5,we("#b9cbd6"))})}else if(N==="mall")q.ring(_t,0,Jt*.72,we("#f6f3ec")),pt.ring(ye(_t,2.5),Jt*.72,Jt,nt),q.cap(_t,Jt*.72,we("#dcd8cd")),q.cap(ye(_t,2.5),Jt,we("#e9ecec")),re.push(["vault",(_t[0][0]+_t[2][0])/2,Jt,(_t[0][1]+_t[2][1])/2,50,12,gt]);else{if(N==="shop"||N==="med"){let wt=_t,le=(ie,de)=>[0,1].map(He=>(wt[0][He]*(1-ie)+wt[1][He]*ie)*(1-de)+(wt[3][He]*(1-ie)+wt[2][He]*ie)*de),qt=Math.atan2(wt[1][1]-wt[0][1],wt[1][0]-wt[0][0]);for(let ie=0;ie<9;ie++){let de=le(.16+ie%3*.34,.18+(ie/3|0)*.32),He=ie%4===1;En(q,q,de[0],de[1],qt,6+ce()*5,4+ce()*3,Jt,Jt+(He?.5:1.8),we(He?"#7fb35a":"#e9e6de"),we(He?"#7fb35a":ie%3?"#4f86ad":"#f3f1ea"))}}L.ring(_t,0,Jt),q.cap(_t,Jt,we(N==="shop"?"#a9b0b3":"#d9d4c8"))}});let qe=_n(n,{map:P.map,roughnessMap:P.rough,roughness:1,vertexColors:!0,emissive:16777215,emissiveMap:P.dim,emissiveIntensity:0}),Bn=_n(n,{vertexColors:!0,roughness:.8}),[fn,pn]=Kn(128,128),an=_n(n,{map:(()=>{for(let A=0;A<8;A++)for(let N=0;N<8;N++)pn.fillStyle=["#3f78a6","#2f6592","#5590bb","#285a86"][ce()*4|0],pn.fillRect(A*16,N*16,16,16),pn.fillStyle="rgba(205,225,238,.5)",pn.fillRect(A*16,N*16,16,2),pn.fillRect(A*16,N*16,1.5,16);return Dn(fn,1)})(),roughness:.1,metalness:.5,emissive:16777215,emissiveMap:(()=>{let[A,N]=Kn(128,128);N.fillStyle="#0b1626",N.fillRect(0,0,128,128);for(let $=0;$<64;$++)ce()<.3&&(N.fillStyle=ce()<.7?"#ffcf86":"#cfe3ff",N.fillRect($%8*16+2,($>>3)*16+4,12,8));return Dn(A,1)})(),emissiveIntensity:0});h.push([qe,"emissiveIntensity",0,1.2],[an,"emissiveIntensity",0,.8]),[[L,qe],[q,Bn],[pt,an]].forEach(([A,N])=>{let $=new Ie(A.build(),N);$.castShadow=$.receiveShadow=!0,i.add($)}),ve.build().forEach(A=>i.add(A)),h.push(...ve.night);let Tt=_n(n,{color:6737872,roughness:.12,metalness:.3,side:nn});re.forEach(A=>{let N;A[0]==="cone"?(N=new Ie(new ys(A[4],A[5],4),new gn({color:A[6]})),N.position.set(A[1],A[2],A[3]),N.rotation.y=.5+Math.PI/4):(N=new Ie(new In(1,1,1,18,1,!1,0,Math.PI),Tt),N.scale.set(A[5]*.35,A[4],A[5]/2),N.rotation.set(0,A[6],Math.PI/2,"YXZ"),N.position.set(A[1],A[2],A[3])),N.castShadow=!0,i.add(N)}),await s();let Yt=[];[...o.filter(A=>A[0]>=5),[16,l],[16,l]].forEach(([A,N])=>[-1,1].forEach($=>Nt(N,$*A*.27,13,(ht,gt,_t)=>{ce()<.55&&di(Is,ht,gt)&&Yt.push([ht,gt,_t])})));let te=Mr([new In(.71,.71,.5,4,1).rotateY(Math.PI/4).scale(1.6,1,.75).translate(0,.45,0),new In(.5,.66,.42,4,1).rotateY(Math.PI/4).scale(1,1,.75).translate(-.1,.9,0)]);y(te,_n(n,{roughness:.4}),Yt,(A,N,$)=>{At.position.set(A[0]-Sn,0,A[1]-bn),At.rotation.set(0,-A[2],0),At.scale.setScalar(1),$.setColorAt(N,R.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][ce()*6|0]))});{let A=ge.thuyen.map((N,$)=>[...N,$*1.7]);y(Mr([new In(.9,.5,.8,6).scale(2.2,1,1),new ys(1.5,5,3).scale(1,1,.12).translate(0,3,0)]),_n(n,{roughness:.5}),A,(N,$,ht)=>{At.position.set(N[0]-Sn,.5,N[1]-bn),At.rotation.set(0,N[2],0),At.scale.setScalar(1.15),ht.setColorAt($,R.set(["#ffffff","#ffd23f","#ff7f50","#ffffff"][$%4]))})}let Me=[];a.forEach(([A,N])=>{mh[A]||A==="pearl"||(Nt([...N,N[0]],A==="lagoon"?5.5:3,A==="lagoon"?8:16,($,ht)=>{!di(N,$,ht)&&di(Is,$,ht)&&Me.push([$,ht])}),Nt([...N,N[0]],A==="lagoon"?-5.5:-3,A==="lagoon"?8:16,($,ht)=>{!di(N,$,ht)&&di(Is,$,ht)&&Me.push([$,ht])}))}),y(Mr([ne(new ys(1.35,.9,8).translate(0,1.9,0),"#8a6a40","#c79f62"),ne(new In(.09,.09,1.6,4).translate(0,.8,0),"#7a5f40")]),mt,Me,(A,N,$)=>{At.position.set(A[0]-Sn,.15,A[1]-bn),At.rotation.set(0,ce()*6,0),At.scale.setScalar(.9+ce()*.35),$.setColorAt(N,R.set("#ffffff"))}),ge.rieng&&ge.rieng({S:i,water:a,mat:_n,low:n,night:h,Geo:wn,col:we,box:En,rect:Mn,tex:Dn,mkc:Kn,rnd:ce,E:r,along:Nt,inst:y,spline:Ls,vm:mt,o3:At,cT:R,free:ue,tree:_e});let Se=[],Ae=(A,N,$)=>di(Is,A,N)&&Se.push(A-Sn,$,N-bn);o.forEach(([A,N])=>Nt(N,A/2+1.4,n?13:8.5,($,ht)=>Ae($,ht,3.2))),[-10,10].forEach(A=>Nt(l,A,13,(N,$)=>Ae(N,$,4))),a.forEach(([A,N])=>{mh[A]||[-7,7].forEach($=>Nt([...N,N[0]],$,A==="lagoon"?7:10,(ht,gt)=>{di(N,ht,gt)||Ae(ht,gt,1.6)}))}),Ct.lamps.forEach(([A,N,$])=>Se.push(A,$,N));let[Ne,Oe]=Kn(64,64),Tn=Oe.createRadialGradient(32,32,0,32,32,32);[[0,"rgba(255,244,214,1)"],[.14,"rgba(255,214,140,.9)"],[.4,"rgba(255,160,60,.28)"],[1,"rgba(255,140,40,0)"]].forEach(A=>Tn.addColorStop(...A)),Oe.fillStyle=Tn,Oe.fillRect(0,0,64,64);let qi=new Qe;qi.setAttribute("position",new Re(Se,3));let Ue=new ts({map:Dn(Ne),size:n?40:30,transparent:!0,opacity:0,depthWrite:!1,blending:Ei,fog:!1}),Xe=new xs(qi,Ue);Xe.renderOrder=6,Xe.frustumCulled=!1,i.add(Xe),h.push([Ue,"opacity",0,.85]),await s();let Ke=(A,N)=>{let[$,ht]=Kn(2048,1024),gt=ht.createLinearGradient(0,0,0,1024);A.forEach(([wt,le])=>gt.addColorStop(wt,le)),ht.fillStyle=gt,ht.fillRect(0,0,2048,1024);let _t=(wt,le,qt,ie,de,He)=>{ht.save(),ht.translate(wt,le),ht.scale(1,ie);let on=ht.createRadialGradient(0,0,0,0,0,qt);on.addColorStop(0,`rgba(${de},${He})`),on.addColorStop(1,`rgba(${de},0)`),ht.fillStyle=on,ht.fillRect(-qt,-qt,2*qt,2*qt),ht.restore()};if(((wt,le,qt,ie)=>_t(wt,le,qt,.7,N?"255,244,214":"255,170,90",ie))(600,N?380:505,420,N?.5:.45),N)for(let wt=0;wt<44;wt++){let le=ce()*2048,qt=395+ce()*88,ie=.35+(490-qt)/130;for(let de=0;de<16;de++){let He=ce()-.5;_t(le+He*150*ie,qt-(1-He*He*4)*ce()*26*ie,(9+ce()*17)*ie,.75,"255,255,255",.3)}_t(le,qt+5*ie,62*ie,.16,"150,172,196",.22)}else for(let wt=0;wt<70;wt++){let le=ce()*2048,qt=300+ce()*190;for(let ie=0;ie<7;ie++)_t(le+(ce()-.5)*260,qt+(ce()-.5)*16,60+ce()*90,.13,["120,130,175","170,140,160","90,105,155","210,160,140"][ce()*4|0],.1)}return Dn($)},sn=new sa(4200,32,24),S=new Ie(sn,new Nn({map:Ke([[0,"#1f66b4"],[.34,"#3f8fd6"],[.43,"#7fbbea"],[.485,"#d6e8f2"],[.5,"#f3ead8"],[1,"#b9c7a6"]],1),side:ln,fog:!1,toneMapped:!1,depthWrite:!1})),B=new Ie(sn,new Nn({map:Ke([[0,"#0a1230"],[.25,"#14234c"],[.4,"#16254e"],[.455,"#243566"],[.482,"#4d5682"],[.499,"#bd8870"],[.506,"#46506f"],[1,"#141d38"]]),side:ln,fog:!1,toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}));S.renderOrder=-2,B.renderOrder=-1,i.add(S,B),h.push([B.material,"opacity",0,1]);let rt=new Ki;rt.add(new Ie(sn,S.material));let K=new xr(t),Q=K.fromScene(rt,0,1,9e3).texture,zt=new Ki,ee=new Nn({map:B.material.map,side:ln});zt.add(new Ie(sn,ee));let Vt=K.fromScene(zt,0,1,9e3).texture;K.dispose(),i.environment=Q;let[$t,oe]=Kn(128,128),fe=oe.createRadialGradient(64,64,0,64,64,64);return[[0,"rgba(255,190,80,.95)"],[.45,"rgba(255,170,60,.5)"],[1,"rgba(255,150,40,0)"]].forEach(A=>fe.addColorStop(...A)),oe.fillStyle=fe,oe.fillRect(0,0,128,128),{night:h,halo:Dn($t),e1:Q,e2:Vt,water:xt,trees:D.length+kt.length}}var ae=i=>document.querySelector(i),zl=i=>[...document.querySelectorAll(i)],jn=(i,t=1)=>i.toFixed(t).replace(".",","),$e=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Er=ge.TYPES,Lx=Object.keys(Er).filter(i=>i!=="a"),Hd=i=>{let t=i.filter(n=>n.th).length,e=i.length-t;return[e||!t?e+" t\xF2a":"",t?t+" khu th\u1EA5p t\u1EA7ng":""].filter(Boolean).join(" v\xE0 ")},Ra=()=>new Promise(i=>setTimeout(i)),Pi=matchMedia("(prefers-reduced-motion: reduce)").matches,Rt={type:"a",lo:null,hi:null,view:!1,sel:null,dusk:null},Ge,ke=null;fetch("data.json").then(i=>{if(!i.ok)throw 0;return i.json()}).then(async i=>{Ge=i,Ge.by=Object.fromEntries(Ge.t.map(s=>[s.k,s])),Nx(),Ds();try{ke=await Fx(),ae("#stage").classList.add("ready"),ke.sync()}catch{ae("#stage").classList.add("nogl"),ae("#stage-msg").textContent="Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 3D. B\u1ED9 l\u1ECDc v\xE0 danh s\xE1ch t\xF2a b\xEAn d\u01B0\u1EDBi v\u1EABn d\xF9ng b\xECnh th\u01B0\u1EDDng."}let t=new URLSearchParams(location.search),e=t.get("toa"),n=t.get("goc");e&&Ge.by[e]&&kl(e,!0),n&&ke&&ke.view(n)}).catch(()=>{ae("#stage-msg").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3. Anh/Ch\u1ECB th\u1EED t\u1EA3i l\u1EA1i trang, ho\u1EB7c xem b\u1EA3ng gi\xE1 theo t\xF2a b\xEAn d\u01B0\u1EDBi."});var Ns=i=>i.p[Rt.type],On=()=>Rt.lo!=null||Rt.hi!=null||Rt.view,Bl=()=>Rt.dusk??On(),Xd=i=>(Rt.lo==null||i>=Rt.lo)&&(Rt.hi==null||i<=Rt.hi),qd=i=>i[1]==="k"?(Rt.lo==null||i[4]>=Rt.lo)&&(Rt.hi==null||i[3]<=Rt.hi):Xd(i[0]),Yd=i=>{let t=Ns(i);return(!!t||Rt.lo==null&&Rt.hi==null&&(!i.th||Rt.type==="a"))&&(!t||qd(t))&&(!Rt.view||i.vr===2)},Dx=i=>i.l.filter(([t,e])=>(Rt.type==="a"||String(e)===Rt.type)&&Xd(t)).length,Wd=i=>jn(i,i%1?1:0),Us=i=>i?i[1]==="k"?(i[3]===i[4]?"":Wd(i[3])+"\u2013")+Wd(i[4])+" t\u1EF7":(i[1]==="o"?"":"\u2248")+jn(i[0])+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1";function _h(){let i=Rt.lo,t=Rt.hi,e=n=>jn(n,n%1?1:0);return i==null&&t==null?"":i==null?`d\u01B0\u1EDBi ${e(t)} t\u1EF7`:t==null?`t\u1EEB ${e(i)} t\u1EF7`:`${e(i)}\u2013${e(t)} t\u1EF7`}function Nx(){let i=ae("#amdlg");ae("#amx").onclick=()=>i.close(),i.addEventListener("click",s=>{s.target===i&&i.close()}),i.addEventListener("click",s=>{performance.now()-Zd<450&&(s.stopPropagation(),s.preventDefault())},!0),ae("#amprev").onclick=()=>Tr(wr-1),ae("#amnext").onclick=()=>Tr(wr+1),ae("#amsee").onclick=()=>{i.close(),ae("#stage").scrollIntoView({block:"center",behavior:Pi?"auto":"smooth"}),Rt.amk=wr,ke.mode("am"),ke.see(wr)},zl("[data-type]").forEach(s=>s.onclick=()=>{Rt.type=s.dataset.type,Ds()}),zl("[data-r]").forEach(s=>s.onclick=()=>{let r=s.getAttribute("aria-pressed")==="true",[a,o]=s.dataset.r.split("-");Rt.lo=r||!a?null:+a,Rt.hi=r||!o?null:+o,ae("#lo").value=Rt.lo??"",ae("#hi").value=Rt.hi??"",Ds()});let t=s=>{let r=parseFloat(String(s).replace(",","."));return r>0?r:null},e=()=>{Rt.lo=t(ae("#lo").value),Rt.hi=t(ae("#hi").value),Rt.lo!=null&&Rt.hi!=null&&Rt.lo>Rt.hi&&([Rt.lo,Rt.hi]=[Rt.hi,Rt.lo]),Ds()},n;["lo","hi"].forEach(s=>ae("#"+s).oninput=()=>{clearTimeout(n),n=setTimeout(e,350)}),ae("#fview").onchange=s=>{Rt.view=s.target.checked,Ds()},ae("#reset").onclick=()=>{Rt.type="a",Rt.lo=Rt.hi=Rt.dusk=null,Rt.view=!1,ae("#lo").value=ae("#hi").value="",ae("#fview").checked=!1,Ds(),ke&&ke.home()},document.addEventListener("click",s=>{let r=s.target.closest("[data-am]");if(r){Tr(+r.dataset.am);return}let a=s.target.closest("[data-toa]");if(a){ae("#amdlg").open&&ae("#amdlg").close(),s.preventDefault(),kl(a.dataset.toa,!0),a.closest(".belowmap")&&ae("#ban-do").scrollIntoView({behavior:Pi?"auto":"smooth"});return}let o=s.target.closest("[data-goc]");if(o&&ke){ke.view(o.dataset.goc,o.dataset.tu);let p=ae("#stage").getBoundingClientRect();(p.top<0||p.bottom>innerHeight)&&ae("#stage").scrollIntoView({block:"center",behavior:Pi?"auto":"smooth"});return}let l=s.target.closest("[data-settype]");if(l){Rt.type=l.dataset.settype,Ds();return}let h=s.target.closest("[data-xe]");if(h){Tr(+h.dataset.xe);return}let c=s.target.closest("[data-ask]");if(c){let p=document.querySelector('[name="ghi-chu"]');p&&(p.value="Quan t\xE2m "+(Ge.by[c.dataset.ask].th?"":"t\xF2a ")+Ge.by[c.dataset.ask].n+(_h()?", t\u1EA7m ti\u1EC1n "+_h():"")+(Rt.type!=="a"?", "+Er[Rt.type]:""))}s.target.closest("#pclose")&&(Rt.sel=null,xh(),ke&&ke.sync(),matchMedia("(max-width: 1000px)").matches&&ae("#stage").scrollIntoView({block:"center",behavior:Pi?"auto":"smooth"}))}),ae("#mini").onclick=()=>ae("#panel").scrollIntoView({behavior:Pi?"auto":"smooth",block:"start"})}function Ds(){zl("[data-type]").forEach(a=>a.setAttribute("aria-pressed",a.dataset.type===Rt.type)),zl("[data-r]").forEach(a=>{let[o,l]=a.dataset.r.split("-");a.setAttribute("aria-pressed",(o?+o:null)===Rt.lo&&(l?+l:null)===Rt.hi)});let i=a=>{let o=Ns(a);return o?o[1]==="k"?o[3]:o[0]:99},t=Ge.t.filter(Yd).sort((a,o)=>i(a)-i(o)),e=On(),n=_h();e&&(Rt.nk||Rt.am)&&ke&&ke.mode("apt");let s=Ge.t.filter(a=>a.p[Rt.type]||Rt.type==="a");ae("#count").innerHTML=e?`<b>${ge.khu2?Hd(t):t.length+"/"+Ge.t.length+" t\xF2a"}</b> ph\xF9 h\u1EE3p: ${[n&&ge.gia+" "+Er[Rt.type]+" "+n,Rt.view&&"h\u01B0\u1EDBng nh\xECn \u0111\u1EB9p"].filter(Boolean).join(", ")}`:`<b>${Hd(ge.khu2?s:Ge.t)}</b>, \u0111ang xem ${ge.gia} ${Er[Rt.type]}`;let r="";if(n&&t.length<8){let a=Lx.filter(o=>o!==Rt.type).map(o=>[o,Ge.t.filter(l=>l.p[o]&&qd(l.p[o])&&(!Rt.view||l.vr===2)).length]).filter(o=>o[1]);a.length?r=(t.length?"Mu\u1ED1n th\xEAm l\u1EF1a ch\u1ECDn? ":`Kh\xF4ng ${ge.dv} n\xE0o c\xF3 ${ge.gia} ${Er[Rt.type]} ${n}. `)+`V\u1EDBi t\u1EA7m n\xE0y, th\u1EED xem: ${a.map(([o,l])=>`<button type="button" class="lk" data-settype="${o}">${Er[o]} (${l} ${ge.dv})</button>`).join(" ")}`:t.length||(r="Ch\u01B0a c\xF3 t\xF2a n\xE0o kh\u1EDBp. Anh/Ch\u1ECB n\u1EDBi kho\u1EA3ng gi\xE1 ho\u1EB7c b\u1ECF l\u1ECDc h\u01B0\u1EDBng nh\xECn.")}ae("#hint").innerHTML=r,ae("#hint").hidden=!r,ae("#list").innerHTML=e?t.map(a=>{let o=Ns(a),l=n?Dx(a):0;return`<li><button type="button" data-toa="${a.k}"><b>${$e(a.n)}</b><span class="lp">${Us(o)}</span><small>${$e(Ge.z[a.z].e||Ge.z[a.z].n)}${n?` \xB7 ${a.l.length?l+" tin rao trong t\u1EA7m":"ch\u01B0a c\xF3 tin ri\xEAng"}`:""}</small></button></li>`}).join(""):"",ae("#listbox").hidden=!e||!t.length,xh(),ke&&ke.sync()}function kl(i,t){Rt.sel=i,xh(),ke&&(ke.sync(),t&&ke.fly(i))}function xh(){let i=ae("#panel"),t=Ge.by[Rt.sel],e=ae("#mini");if(e.hidden=!t,i.parentNode.classList.toggle("co-toa",!!t),!t){i.innerHTML=ae("#ptpl").innerHTML;return}let n=Ge.z[t.z],s=Ns(t);e.innerHTML=`<b>${$e(t.n)}</b> ${Us(s)} <span>Xem \u01B0u, nh\u01B0\u1EE3c \u0111i\u1EC3m \u2193</span>`;let r=ge.chung(n),a=(m,u)=>{let b=t.p[m];return b?`<tr${m===Rt.type?' class="on"':""}><th>${u}</th><td><b>${Us(b)}</b></td><td>${jn(b[3])===jn(b[4])?jn(b[3]):jn(b[3])+"\u2013"+jn(b[4])} t\u1EF7<small>${b[1]==="o"?b[2]+" tin c\u1EE7a t\xF2a":b[1]==="z"?b[2]+" tin "+r:"kho\u1EA3ng gi\xE1 ph\xE2n khu"}</small></td></tr>`:`<tr><th>${u}</th><td colspan="2">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</td></tr>`},o=(m,u)=>{let b=t.p[m];return b?`<tr${m===Rt.type?' class="on"':""}><th>${u}</th><td colspan="2"><b>${Us(b)}</b><small>${$e(b[5]||"")}</small></td></tr>`:""},l=m=>"<ul>"+m.map(u=>`<li>${$e(u)}</li>`).join("")+"</ul>",h=m=>Math.max(1,Math.round(m*75/1e3/20*60)),c=Object.entries(t.w).sort((m,u)=>m[1]-u[1]).map(([m,u])=>`<li><span>${m}</span><b>${u<=15?`${u} ph\xFAt \u0111i b\u1ED9`:`${h(u)} ph\xFAt \u0111i xe`}</b></li>`).join(""),p=t.p.a&&t.p.a[1]==="o",d=Ge.am.map((m,u)=>[u,m.xe&&!m.cho?$d(t,m):1e9]).sort((m,u)=>m[1]-u[1])[0];i.innerHTML=`<div class="ph1"><div><p class="eyebrow">${$e(n.e||n.n)}</p><h2>${$e(t.n)}</h2></div><button type="button" id="pclose" aria-label="\u0110\xF3ng">\xD7</button></div>
  <p class="pmeta">${t.mo?$e(t.mo):`${t.f} t\u1EA7ng${t.u?` \xB7 ${t.u.toLocaleString("vi-VN")} c\u0103n`:""}`} \xB7 ${$e(n.h)}</p>
  ${t.ap?`<p class="warn">${$e(typeof t.ap=="string"?t.ap:"V\u1ECB tr\xED t\xF2a n\xE0y tr\xEAn b\u1EA3n \u0111\u1ED3 l\xE0 g\u1EA7n \u0111\xFAng: t\xE0i li\u1EC7u em c\xF3 ch\u1EC9 r\xF5 l\xF4 \u0111\u1EA5t, ch\u01B0a r\xF5 t\xF2a n\xE0o \u0111\u1EE9ng tr\u01B0\u1EDBc, t\xF2a n\xE0o \u0111\u1EE9ng sau.")}</p>`:""}
  ${t.th?`<table class="ptab ptk"><caption>Kho\u1EA3ng gi\xE1 rao</caption><tbody>${ge.HANGTT.map(m=>o(...m)).join("")}</tbody></table>`:`<table class="ptab"><caption>Gi\xE1 rao trung b\xECnh</caption><tbody>${ge.HANG.map(m=>a(...m)).join("")}</tbody></table>`}
  ${n.gia?`<p class="warn">${$e(n.gia)}</p>`:p||t.th?"":t.p.a?`<p class="warn">D\u1EA5u \u2248: t\xF2a n\xE0y qu\xE1 \xEDt tin rao n\xEAn d\xF9ng s\u1ED1 c\u1EE7a ${r}.</p>`:'<p class="warn">Ch\u1EE7 \u0111\u1EA7u t\u01B0 ch\u01B0a c\xF4ng b\u1ED1 t\xEAn t\xF2a n\xE0y n\xEAn em ch\u01B0a g\u1EAFn gi\xE1.</p>'}
  <h3>${t.th?"V\u1ECB tr\xED":"H\u01B0\u1EDBng nh\xECn"} ${t.vr===2?'<span class="tag2">H\u01B0\u1EDBng \u0111\u1EB9p</span>':""}</h3><p>${$e(t.v)}${t.th?"":` <small>${t.vs==="r"?"Theo ghi ch\xFA trong tin rao.":"Suy t\u1EEB v\u1ECB tr\xED tr\xEAn b\u1EA3n \u0111\u1ED3, ch\u01B0a ki\u1EC3m t\u1EA1i c\u0103n."}</small>`}</p>
  ${t.eco?`<p class="eco">${ge.chuEco} <button type="button" class="lk" data-goc="ecopark" data-tu="${t.k}">Xem th\u1EED h\u01B0\u1EDBng n\xE0y v\u1EC1 \u0111\xEAm</button></p>`:""}
  <h3>V\xEC sao c\xF3 gi\xE1 n\xE0y</h3><p>${$e(n.why)}</p>
  <div class="pc"><div class="pro"><h3>\u01AFu \u0111i\u1EC3m</h3>${l(n.pro)}</div><div class="con"><h3>Nh\u01B0\u1EE3c \u0111i\u1EC3m</h3>${l(n.con)}</div></div>
  <h3>Ch\u1ED7 \u0111\u1EC3 \xF4 t\xF4</h3><p class="oto">${n.xe?$e(n.xe):`${n.ham?`<b>${n.ham} t\u1EA7ng h\u1EA7m.</b>`:"<b>Em ch\u01B0a c\xF3 t\xE0i li\u1EC7u ghi s\u1ED1 t\u1EA7ng h\u1EA7m.</b>"} Nh\xE0 \u0111\u1EC3 xe nhi\u1EC1u t\u1EA7ng g\u1EA7n nh\u1EA5t: <button type="button" class="lk" data-xe="${d[0]}">${$e(Ge.am[d[0]].n)}</button>, kho\u1EA3ng ${d[1]} ph\xFAt \u0111i b\u1ED9. ${n.ham===1?"Nh\xE0 c\xF3 \xF4 t\xF4 n\xEAn h\u1ECFi ban qu\u1EA3n l\xFD c\xF2n su\u1EA5t g\u1EEDi th\xE1ng kh\xF4ng, r\u1ED3i m\u1EDBi \u0111\u1EB7t c\u1ECDc.":"Su\u1EA5t g\u1EEDi th\xE1ng v\xE0 m\u1EE9c ph\xED c\u1EA7n h\u1ECFi ban qu\u1EA3n l\xFD t\u1EA1i th\u1EDDi \u0111i\u1EC3m mua."}${n.xeq?" "+$e(n.xeq):""}`}</p>
  <h3>C\u01B0 d\xE2n \u0111\u01B0\u1EE3c d\xF9ng</h3>${l(n.am)}
  <h3>\u0110i l\u1EA1i trong khu</h3><ul class="walk">${c}</ul><p class="tiny">\u01AF\u1EDBc t\xEDnh t\u1EEB b\u1EA3n \u0111\u1ED3: \u0111i b\u1ED9 4,5 km/gi\u1EDD, xe 20 km/gi\u1EDD, ch\u01B0a t\xEDnh th\u1EDDi gian ch\u1EDD thang m\xE1y v\xE0 g\u1EEDi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">H\u1ECFi c\u0103n ${t.th?"":"t\xF2a "}${$e(t.n)}</a>${n.u?`<a class="btn btn-ghost" href="${n.u}">Trang ${$e(n.n)}</a>`:""}</div>`,i.scrollTop=0}var $d=(i,t)=>Math.max(1,Math.round(Math.hypot(i.c[0]-t.x,i.c[1]-t.y)*2.95*1.35/75)),Ux=i=>Ge.t.map(t=>[t,$d(t,i)]).sort((t,e)=>t[1]-e[1]).slice(0,4),wr=0,Zd=-999;function Tr(i){wr=(i+Ge.am.length)%Ge.am.length;let t=Ge.am[wr],e=ae("#amdlg");ae("#amimg").src=`ti/${t.k}.webp`,ae("#amimg").alt=t.n,ae("#amname").textContent=t.n,ae("#amkind").textContent={c:"\u1EA2nh ch\u1EE5p",p:"\u1EA2nh ph\u1ED1i c\u1EA3nh",m:"\u1EA2nh minh h\u1ECDa",b:"H\xECnh d\u1EF1ng tr\xEAn b\u1EA3n \u0111\u1ED3 n\xE0y"}[t.l],ae("#amtext").textContent=t.d,ae("#amnear").innerHTML=Ux(t).map(([n,s])=>`<button type="button" class="fc" data-toa="${n.k}">${$e(n.s||n.n)} <small>${s} ph\xFAt</small></button>`).join(""),ae("#amsee").hidden=!ke,e.open||e.showModal(),e.scrollTop=0}async function Fx(){let i=ae("#stage"),t=ae("#gl"),e=ae("#labels"),n=ae("#lines"),s=i.clientWidth<700||matchMedia("(pointer: coarse)").matches,r=new Dl({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,s?1.75:2);r.setPixelRatio(a),r.toneMapping=pa,r.toneMappingExposure=1.06,r.shadowMap.enabled=!0,r.shadowMap.type=bs,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let o=new Ki,l=new Rn(34,1,6,9500);o.fog=new Hr(14674150,1100,4700);let h=new la(13624309,9212528,1),c=new ua(16770751,3.6);c.position.set(-560,470,330),c.castShadow=!0;{let P=c.shadow.camera;[P.right,P.top]=ge.bong,P.left=-P.right,P.bottom=-P.top,P.near=50,P.far=1700,c.shadow.mapSize.setScalar(s?2048:4096),c.shadow.bias=-6e-4,c.shadow.normalBias=.9}o.add(h,c);let p=(P,L,q=0)=>new V(P-Sn,q,L-bn);await Ra();let d=await Vd(o,r,Ge,s,Ra),m={},u=[],b=[],g={},_=kd(),v=new Yn(1,1).rotateX(-Math.PI/2),E=new en,M=new Nn({color:14042437,side:2,transparent:!0,opacity:.9});for(let P of Ge.t){(!g[P.z]||P.th)&&await Ra();let L=g[P.z]||(g[P.z]=P.th?ge.matnha(P,s):gh(br[P.z],P.z==="lop",s)),[q,pt,nt,Ut,ye,re]=P.th?ge.khoinha(P,Ge,s):Gd(P),ve=_n(s,{map:L.map,roughnessMap:L.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:L.dim,emissiveIntensity:0}),qe=_n(s,{vertexColors:!0,roughness:.85,emissive:16755002,emissiveIntensity:0});[[q,ve],[pt,qe]].forEach(([Tt,Yt])=>{let te=new Ie(Tt,Yt);te.castShadow=te.receiveShadow=!0,te.userData.k=P.k,o.add(te),P.th||(u.push(te),b.push(te))});let Bn=null;if(P.th){let Tt=new Ie(ye,M);Tt.visible=!1,Tt.userData.k=P.k,o.add(Tt),u.push(Tt),Bn=new Ie(re,M),Bn.visible=!1,o.add(Bn)}let fn=_n(s,{color:br[P.z][3],vertexColors:!0,roughness:.8,emissive:16755002,emissiveIntensity:0});if(!s&&!P.th){let Tt=new Xn(_,fn,Ut.length/6);for(let Yt=0;Yt<Ut.length;Yt+=6)E.position.set(Ut[Yt],Ut[Yt+1],Ut[Yt+2]),E.rotation.y=-Ut[Yt+3]+(Ut[Yt+4]<0?Math.PI:0),E.scale.set(Ut[Yt+5],Xi,.95),E.updateMatrix(),Tt.setMatrixAt(Yt/6,E.matrix);Tt.receiveShadow=!0,o.add(Tt),b.push(Tt)}let pn=new Ie(v,new Nn({map:d.halo,transparent:!0,opacity:0,depthWrite:!1,blending:Ei,fog:!1}));pn.position.set(P.c[0]-Sn,.9,P.c[1]-bn),pn.scale.set(78,1,78),pn.renderOrder=5,pn.visible=!1,o.add(pn);let an=document.createElement("button");an.type="button",an.className="gtag",an.tabIndex=-1,an.dataset.toa=P.k,e.appendChild(an),m[P.k]={t:P,m:ve,top:qe,bm:fn,bc:new se(br[P.z][3]),halo:pn,fx:L,e:an,vien:Bn,a:p(P.c[0],P.c[1],nt+7),hy:nt,cur:0,dim:0,w:0}}await Ra();let C=new Ie(new na(24,28,48),M);C.rotation.x=-Math.PI/2,C.visible=!1,o.add(C);let x=ge.marks(Zn).map(([P,L,q,pt=3,nt=0])=>{let Ut=document.createElement("span");return Ut.className="mk",Ut.textContent=P,e.appendChild(Ut),{e:Ut,n:P,k:nt,a:p(L,q,pt)}}),f=Ge.am.map((P,L)=>{let q=document.createElement("button");return q.type="button",q.className="am",q.tabIndex=-1,q.innerHTML=`<img src="ti/${P.k}-nho.webp" width="228" height="152" alt="" decoding="async"><span>${$e(P.n)}</span>`,q.onclick=()=>Tr(L),e.appendChild(q),{e:q,q:P,a:p(P.x,P.y,P.h)}}),w=Ge.env.nk.filter(P=>P[6]).map(P=>{let L=document.createElement("span");return L.className="nk nk-"+({ten:"s",bad:"s",bas:"s",foot:"s",gym:"s",pool:"w",poolr:"w",pond:"w",splash:"w",jap:"g",yoga:"g",play:"k",gard:"g",lawn:"g",gazebo:"g",petal:"g",bbq:"k"}[P[0]]||"p"),L.textContent=P[6],e.appendChild(L),{e:L,z:ge.nkz[P[7]]||P[7],a:p(P[1],P[2],{light:13,clock:15,eiffel:13}[P[0]]||3.5)}}),F=Ge.am.map((P,L)=>({q:P,i:L})).filter(P=>P.q.xe).map(({q:P,i:L})=>{let q=document.createElement("button");return q.type="button",q.className=P.cho?"xe cho":"xe",q.tabIndex=-1,q.innerHTML=`<b>P</b><span>${$e(P.n)}</span>`,q.setAttribute("aria-label",P.n),q.title=P.n,q.onclick=()=>Tr(L),e.appendChild(q),{e:q,q:P,a:p(P.x,P.y,P.h)}}),T=new Ol(l,t);t.style.touchAction="pan-y",t.addEventListener("touchmove",P=>{P.touches.length>1&&P.cancelable&&P.preventDefault()},{passive:!1}),t.addEventListener("pointercancel",()=>{xt=null,T.enableDamping=!1,T.update(),T.enableDamping=!Pi}),T.enableDamping=!Pi,T.dampingFactor=s?.09:.12,s&&(T.rotateSpeed=.75),T.maxPolarAngle=1.5,T.minPolarAngle=.12,T.minDistance=130,T.maxDistance=1900,T.enableZoom=!0,T.zoomSpeed=.9;let k=!1;t.addEventListener("pointerdown",()=>{k=!0}),i.addEventListener("pointerleave",P=>{P.pointerType==="mouse"&&(k=!1)}),t.addEventListener("wheel",P=>{!k&&!P.ctrlKey&&P.stopImmediatePropagation()},{capture:!0});let Y=0,I=0,z=0,H=!0,it=0,G=null,ot=0,W=()=>{let[P,L,q]=ge.nha(I<700,I/z),pt=p(...L);return[pt.clone().add(new V(...q).multiplyScalar(P)),pt]},X=(P,L)=>{if(Pi){l.position.copy(P),T.target.copy(L),T.update(),H=!0;return}G={t0:performance.now(),a:l.position.clone(),b:P,c:T.target.clone(),d:L},H=!0},ft=()=>{let P=i.getBoundingClientRect();if(!P.width)return;let L=!I;if(I=P.width,z=P.height,r.setSize(I,z,!1),l.aspect=I/z,l.updateProjectionMatrix(),L){let[q,pt]=W();l.position.copy(q),T.target.copy(pt),T.update()}H=!0};new ResizeObserver(ft).observe(i),ft(),T.addEventListener("change",()=>{H=!0;let P=T.target,[L,q]=ge.gh;P.x=Math.max(-L,Math.min(L,P.x)),P.z=Math.max(-q,Math.min(q,P.z))}),T.addEventListener("start",()=>{G=null,be=!1}),T.addEventListener("end",()=>{let P=ue[_e];P&&(Math.hypot(T.target.x-P.a.x,T.target.z-P.a.z)>P.r*1.7+20||l.position.distanceTo(T.target)>760)&&(_e=null,H=!0)}),s&&e.classList.add("touch");let ut=P=>{if(!s)return null;let L=t.getBoundingClientRect(),q=P.clientX-L.left,pt=P.clientY-L.top,nt=null;for(let Ut of ct)if(Ut.e.onclick||Ut.e.dataset.toa){let ye=Ut.x-5,re=Ut.y-5;if(q>=ye&&q<=ye+Ut.w+10&&pt>=re&&pt<=re+Ut.h+10){let ve=Math.hypot(q-Ut.x-Ut.w/2,pt-Ut.y-Ut.h/2);(!nt||ve<nt.d)&&(nt={e:Ut.e,d:ve})}}return nt&&nt.e},Dt=new da,tt=new Gt,xt=null,Ft=P=>{let L=t.getBoundingClientRect();tt.set((P.clientX-L.left)/L.width*2-1,-(P.clientY-L.top)/L.height*2+1),Dt.setFromCamera(tt,l);let q=Dt.intersectObjects(u)[0];return q&&q.object.userData.k};t.addEventListener("pointerdown",P=>xt=[P.clientX,P.clientY]),t.addEventListener("pointerup",P=>{if(xt&&Math.hypot(P.clientX-xt[0],P.clientY-xt[1])<(s?10:6)){let L=ut(P);if(L){Zd=performance.now(),L.click(),xt=null;return}let q=Ft(P);q&&kl(q,!1)}xt=null}),t.addEventListener("pointermove",P=>{P.pointerType==="mouse"&&!P.buttons&&(t.style.cursor=Ft(P)?"pointer":"grab")});let Ot=P=>{let L=l.position.clone().sub(T.target).multiplyScalar(P),q=L.length();L.setLength(Math.max(T.minDistance,Math.min(T.maxDistance,q))),X(T.target.clone().add(L),T.target.clone())};ae("#zin").onclick=()=>Ot(.7),ae("#zout").onclick=()=>Ot(1.4),ae("#rot").onclick=()=>{let P=l.position.clone().sub(T.target).applyAxisAngle(new V(0,1,0),Math.PI/4);X(T.target.clone().add(P),T.target.clone())},ae("#sun").onclick=()=>{let P=!Bl();Ce=!1,Rt.dusk=P===On()?null:P,ke.sync()},ae("#apt").onclick=()=>ke.mode("apt"),ae("#amb").onclick=()=>{Rt.amk=null,ke.mode("am")},ae("#nkb").onclick=()=>ke.mode("nk"),ae("#home").onclick=()=>{_e=null,be=!1,Pe();let[P,L]=W();X(P,L)};let bt=new se(14411240),jt=new se(1780560),J=new se(16768948),O=new se(10335487),at=new se(14083829),Mt=new se(7637172),vt=new se(16777215),Kt=new se(5988224),Wt=new se(16767428),ue={};Object.values(m).forEach(P=>{(ue[P.t.z]||(ue[P.t.z]={z:P.t.z,L:[],a:new V})).L.push(P)}),Object.values(ue).forEach(P=>{P.L.forEach(q=>P.a.add(q.a)),P.a.divideScalar(P.L.length),P.r=Math.max(26,...P.L.map(q=>Math.hypot(q.a.x-P.a.x,q.a.z-P.a.z)+(q.t.r||12))),P.hy=Math.max(...P.L.map(q=>q.hy)),P.a.y=P.hy+7;let L=P.e=document.createElement("button");L.type="button",L.className="gz",L.tabIndex=-1,e.appendChild(L),L.onclick=()=>{if(P.L[0].t.th&&!Rt.nk){_e=P.z,kl(P.L[0].t.k,!0);return}_e=P.z;let q=ne(Rt.nk||Rt.am?1.15:.8).setLength(Rt.nk?Math.min(I<700?480:340,Math.max(150,P.r*(I<700?5.4:3.9))):I<700?600:500),pt=P.a.clone();pt.y=Rt.nk?0:20,X(pt.clone().add(q),pt)}});let ne=P=>{let L=l.position.clone().sub(T.target),q=Math.hypot(L.x,L.z)||1;return L.y=Math.max(L.y,q*P),L},Ce=!1,Pe=()=>{Ce&&(Ce=!1,Rt.dusk=null,ke.sync())},_e=null,be=!1,Et=(P,L)=>P.flatMap(q=>L.map(pt=>[pt,q])).sort((q,pt)=>Math.hypot(q[0],q[1]*1.2)-Math.hypot(pt[0],pt[1]*1.2)),D=[[0,6],[0,24],[0,42],[0,60]],kt=Et([-26,-14,-5,4,14,24,34],[0,-14,14,-26,26,-38,38]),Pt=Et([6,28,50,72,94,116],[0,-40,40,-80,80]),Nt=[];for(let P of[6,24,42,60,80,105,130])for(let L of[0,-35,35,-65,65,-95,95])Nt.push([L,P]);for(let P of[-14,-36])for(let L of[-60,60,-95,95])Nt.push([L,P]);Nt.sort((P,L)=>Math.hypot(P[0],P[1])-Math.hypot(L[0],L[1]));for(let P of[-140,140,-185,185])for(let L of[0,30,60,-30])Nt.push([P,L]);for(let P of[-16,-38,-60])for(let L of[0,30,-30,55,-55,80,-80,110,-110])Nt.push([L,P]);let ct=[],Qt=(P,L,q,pt,nt,Ut,ye,re)=>{P.style.transform=`translate3d(${L.toFixed(1)}px,${q.toFixed(1)}px,0)`,ct.push({e:P,x:L,y:q,a:pt,dx:L-nt,dy:q-Ut,w:ye,h:re})},lt=(P,L)=>{P._v!==L&&(P._v=L,P.style.visibility=L?"visible":"hidden")},At=new V;function R(){for(let P of ct){At.copy(P.a).project(l),P.x=(At.x+1)/2*I+P.dx,P.y=(1-At.y)/2*z+P.dy;let L=At.z<1&&P.x>-P.w*.5&&P.x<I-P.w*.5&&P.y>(I<700?58:0)&&P.y<z-8;lt(P.e,L),L&&(P.e.style.transform=`translate3d(${P.x.toFixed(1)}px,${P.y.toFixed(1)}px,0)`)}}let y=ge.land,Z=ae(".mctl").offsetWidth+22;function mt(){ct.length=0;let P="",L=new V,q=[[0,0,I<=700?I:Z,62]],pt=(Tt,Yt,te,Me)=>q.some(Se=>Tt<Se[2]&&te>Se[0]&&Yt<Se[3]&&Me>Se[1])?!1:(q.push([Tt,Yt,te,Me]),!0),nt=()=>{let Tt=I<700,Yt=Tt?40:58,te=Tt?26:34,Me=Tt?76:96,Se=Tt?23:27,Ae=Rt.amk==null?f:[f[Rt.amk],...f.filter((Ue,Xe)=>Xe!==Rt.amk)],Ne=[];for(let Ue of Ae){if(Ue.on=!1,!Rt.am){lt(Ue.e,!1);continue}L.copy(Ue.a).project(l);let Xe=(L.x+1)/2*I,Ke=(1-L.y)/2*z;if(L.z>1||Xe<14||Xe>I-14||Ke<60||Ke>z-6){lt(Ue.e,!1);continue}Ne.push([Ue,Xe,Ke])}let Oe=(Ue,Xe,Ke,sn)=>{let S=sn===1?Me:sn===2?te:14,B=sn===1?Yt+7:sn===2?te+6:7,rt=sn===1?B+Se:sn===2?B:14;return sn===1&&(Xe<S/2||Xe>I-S/2||Ke+Se>z)||sn<3&&!y.includes(Ue.q.k)&&Ne.some(([K,Q,zt])=>K!==Ue&&Q>Xe-S/2-6&&Q<Xe+S/2+6&&zt>Ke-B-6&&zt<Ke-B+rt+6)||!pt(Xe-S/2-2,Ke-B-2,Xe+S/2+2,Ke-B+rt+1)?!1:(Ue.on=!0,Ue.lv=sn,Ue.e.dataset.lv=sn,Qt(Ue.e,Xe-S/2,Ke-B,Ue.a,Xe,Ke,S,rt),lt(Ue.e,!0),!0)};Ne.filter(([Ue,Xe,Ke])=>!Oe(Ue,Xe,Ke,1)).filter(([Ue,Xe,Ke])=>!Oe(Ue,Xe,Ke,2)).forEach(([Ue,Xe,Ke])=>[[0,0],[18,0],[-18,0],[0,18],[0,-18],[30,14],[-30,14]].some(([sn,S])=>Oe(Ue,Xe+sn,Ke+S,3))||lt(Ue.e,!1))},Ut=[];for(let Tt of F){if(be||Rt.am){lt(Tt.e,!1);continue}Tt.ws||(Tt.ws=[0,1].map(Ae=>(Tt.e.classList.toggle("gon",!Ae),Tt.e.offsetWidth)),Tt.k=1),L.copy(Tt.a).project(l);let Yt=(L.x+1)/2*I,te=(1-L.y)/2*z,Me=Tt.ws[0]/2+1,Se=L.z<1&&Yt>Me&&Yt<I-Me&&te>84&&te<z+4?[4,16,30].find(Ae=>pt(Yt-Me,te-Ae-22,Yt+Me,te-Ae)):0;Se?Ut.push([Tt,Yt,te,Se,q[q.length-1]]):lt(Tt.e,!1)}let ye=I>=700||l.position.distanceTo(T.target)<620;for(let[Tt,Yt,te,Me,Se]of Ut){let Ae=Tt.ws[1]/2+1,Ne=ye&&Yt>Ae&&Yt<I-Ae&&!q.some(Oe=>Oe!==Se&&Yt-Ae<Oe[2]&&Yt+Ae>Oe[0]&&te-Me-22<Oe[3]&&te-Me>Oe[1])?1:0;Ne&&(Se[0]=Yt-Ae,Se[2]=Yt+Ae),Tt.k!==Ne&&(Tt.k=Ne,Tt.e.classList.toggle("gon",!Ne)),Qt(Tt.e,Yt-Tt.ws[Ne]/2,te-Me-22,Tt.a,Yt,te,Tt.ws[Ne],22),lt(Tt.e,!0)}Rt.am&&nt();let re=l.position.distanceTo(T.target)>(I<700?760:660),ve=Object.values(m).filter(Tt=>Tt.on).length,qe=Object.values(ue);for(let Tt of qe)Tt.on=!1;let Bn=()=>{if(re)for(let Tt of qe.filter(Yt=>!On()||Yt.n).map(Yt=>(L.copy(Yt.a).project(l),Yt.sy=-L.y,Yt)).sort((Yt,te)=>Yt.sy-te.sy)){L.copy(Tt.a).project(l);let Yt=(L.x+1)/2*I,te=(1-L.y)/2*z;if(L.z>1||Yt<0||Yt>I||te<0||te>z)continue;let Me=!1;for(let[Se,Ae]of Nt){if(I<700&&Math.abs(Se)>130)continue;let Ne=Math.max(Tt.w/2+3,Math.min(I-Tt.w/2-3,Yt+Se));if(te-Ae-Tt.h>1&&pt(Ne-Tt.w/2-3,te-Ae-Tt.h-1,Ne+Tt.w/2+3,te-Ae+1)&&(Me=!0,Tt.on=!0,Qt(Tt.e,Ne-Tt.w/2,te-Ae-Tt.h,Tt.a,Yt,te,Tt.w,Tt.h),Ae>0&&(P+=`M${Ne.toFixed(1)} ${(te-Ae).toFixed(1)}L${Yt.toFixed(1)} ${(te+6).toFixed(1)}`)),Me)break}}},fn=()=>{let Tt=w.filter(te=>{let Me=!_e||te.z===_e;return Me||lt(te.e,!1),Me}),Yt=l.position.distanceTo(T.target);for(let te of Tt){let Me=!1;if(Rt.nk&&Yt<(I<700?560:640)){let Se=te.w||(te.w=te.e.offsetWidth),Ae=19;L.copy(te.a).project(l);let Ne=(L.x+1)/2*I,Oe=(1-L.y)/2*z;if(L.z<1&&Ne>Se/2&&Ne<I-Se/2&&Oe>60&&Oe<z-4){for(let Tn of[4,16,28])if(pt(Ne-Se/2-1,Oe-Tn-Ae,Ne+Se/2+1,Oe-Tn)){Me=!0,Qt(te.e,Ne-Se/2,Oe-Tn-Ae,te.a,Ne,Oe,Se,Ae);break}}}lt(te.e,Me)}},pn=!0;I<700&&pn&&Bn(),Rt.nk&&fn();let an=Object.values(m).map(Tt=>(L.copy(Tt.a).project(l),{o:Tt,x:(L.x+1)/2*I,y:(1-L.y)/2*z,z:L.z,pr:(Tt.t.k===Rt.sel?100:0)+(Tt.on&&On()?10:0)+(Tt.t.z===_e?5:0)+(Tt.t.vr===2?.3:0)-L.z})).sort((Tt,Yt)=>Yt.pr-Tt.pr);for(let Tt of an){let{o:Yt}=Tt,te=Yt.t.k===Rt.sel,Me=(re||Rt.nk||_e&&Yt.t.z!==_e&&!On())&&!te,Se=(Me?Yt.wm:Yt.w)||60,Ae=te?32:Me?16:21,Ne=!1,Oe=0,Tn=0,qi=!be&&!(re&&!te&&(!On()||ve>12))&&!(Rt.am&&!te)&&!(Rt.nk&&!te&&(re||_e&&Yt.t.z!==_e))&&Tt.z<1&&Tt.x>Se/2&&Tt.x<I-Se/2&&Tt.y>40&&Tt.y<z+10;if(Yt.e.classList.toggle("nm",Me),Yt.e.classList.toggle("gt-cur",!re&&!Rt.nk&&Yt.t.z===_e),qi&&!(On()&&!Yt.on&&!te))for([Tn,Oe]of Me?kt:Yt.t.z===_e?Pt:D){let Ue=Tt.x+Tn;if(Ue>Se/2&&Ue<I-Se/2&&Tt.y-Oe-Ae>1&&pt(Ue-Se/2-1,Tt.y-Oe-Ae,Ue+Se/2+1,Tt.y-Oe)){Ne=!0;break}}lt(Yt.e,Ne),Ne&&(Qt(Yt.e,Tt.x+Tn-Se/2,Tt.y-Oe-Ae,Yt.a,Tt.x,Tt.y,Se,Ae),Oe>0&&(P+=`M${(Tt.x+Tn).toFixed(1)} ${(Tt.y-Oe-2).toFixed(1)}L${Tt.x.toFixed(1)} ${Tt.y.toFixed(1)}`))}I>=700&&pn&&Bn(),Rt.nk||fn(),Rt.am||nt();for(let Tt of qe)lt(Tt.e,Tt.on);n.setAttribute("d",P);for(let Tt of x){if(be?Tt.k!==be:re&&!Tt.k||f.some(Ae=>Ae.on&&Ae.q.n.includes(Tt.n))){lt(Tt.e,!1);continue}L.copy(Tt.a).project(l);let Yt=(L.x+1)/2*I,te=(1-L.y)/2*z,Me=Tt.w||(Tt.w=Tt.e.offsetWidth),Se=L.z<1&&Yt>Me/2&&Yt<I-Me/2&&te>20&&te<z-10&&pt(Yt-Me/2,te-9,Yt+Me/2,te+9);lt(Tt.e,Se),Se&&Qt(Tt.e,Yt-Me/2,te-9,Tt.a,Yt,te,Me,18)}}function dt(){let P=it;o.fog.color.copy(bt).lerp(jt,P),c.color.copy(J).lerp(O,P),c.intensity=4.1-P*3.2,h.color.copy(at).lerp(Mt,P),h.intensity=s?1.75-P*.75:.8+P*.05,o.environmentIntensity=.55-P*.3,o.environment=P>.5?d.e2:d.e1;let L=!On();d.night.forEach(([q,pt,nt,Ut])=>{q[pt]=nt+(Ut-nt)*P});for(let q of Object.values(m)){let pt=q.cur>.02,nt=q.t.k===Rt.sel;q.m.emissiveMap=pt||L?q.fx.lit:q.fx.dim,q.m.emissiveIntensity=pt?Math.max(P*.8,q.cur*(.5+P*1.5)):P*(L?.8:.4),q.top.emissiveIntensity=q.cur*.3,q.m.color.copy(vt).lerp(Kt,q.dim),nt&&!pt&&q.m.color.copy(Wt),q.top.color.copy(q.m.color),q.bm.color.copy(q.bc).multiply(q.m.color),q.bm.emissiveIntensity=pt?q.cur*.3:0,q.halo.visible=pt&&!q.t.th,q.halo.material.opacity=q.cur*.85}}let Ct=!s&&!Pi,yt=0,et=!0,j=!1,Lt=0,Xt=0,U=0,st=0,St=0,It=null,Bt=!1;new IntersectionObserver(P=>{let L=P[P.length-1];et=L.isIntersecting,document.body.classList.toggle("xem-bd",L.intersectionRatio>.5)},{threshold:[0,.02,.5,.55]}).observe(i);function Ht(P){if(requestAnimationFrame(Ht),!et)return;let L=Math.min(.05,(P-ot)/1e3||.016);if(ot=P,G){let re=Math.min(1,(P-G.t0)/700),ve=1-Math.pow(1-re,3);l.position.lerpVectors(G.a,G.b,ve),T.target.lerpVectors(G.c,G.d,ve),re>=1&&(G=null),H=!0}T.update();let q=On()?1:0,pt=(re,ve)=>Pi||Math.abs(re-ve)<.01?ve:re+(ve-re)*Math.min(1,L*7),nt=pt(it,Bl()?1:0);nt!==it&&(it=nt,H=!0);let Ut=pt(Y,Rt.nk?1:0);if(Ut!==Y){Y=Ut;let re=1-Y*.93;b.forEach(ve=>ve.scale.y=re);for(let ve of Object.values(m))ve.a.y=ve.hy*re+7-Y*4;for(let ve of Object.values(ue))ve.a.y=ve.hy*re+7;(!s||Y===0||Y===1)&&(r.shadowMap.needsUpdate=!0),H=!0}for(let re of Object.values(m)){let ve=pt(re.cur,q&&re.on?1:0),qe=pt(re.dim,q&&!re.on?1:0);(ve!==re.cur||qe!==re.dim)&&(re.cur=ve,re.dim=qe,H=!0)}if(!H&&j&&P-Lt>140&&(j=!1,e.classList.remove("mv"),mt()),!H){St=0,st=0,Ct&&P-yt>50&&(yt=P,d.water.offset.set(P*6e-6,P*4e-6),r.render(o,l));return}H=!1;let ye=P-Lt<500;if(Lt=P,dt(),r.render(o,l),ye&&(st++,St+=Math.min(120,P-U),st>=14)){let re=St/st,ve=qe=>{a=qe,r.setPixelRatio(qe),r.setSize(I,z,!1),r.render(o,l)};st=St=0,It&&re>It[0]*.88?(ve(It[1]),Bt=!0):!Bt&&re>23&&a>1?(It=[re,a],ve(Math.max(1,a-(re>40?.5:.25)))):It=null}U=P,ye&&!j&&(j=!0,e.classList.add("mv")),j&&P-Xt<330?R():(Xt=P,mt())}{let P=new Set;o.traverse(L=>{let q=L.material;if(q)for(let pt of["map","emissiveMap"])q[pt]&&P.add(q[pt])}),Object.values(g).forEach(L=>P.add(L.lit));for(let L of P)r.initTexture(L),await Ra()}t.addEventListener("webglcontextrestored",()=>{r.shadowMap.needsUpdate=!0,H=!0});{let P=Object.values(m);P.forEach(L=>L.halo.visible=!L.t.th),C.visible=!0,await Promise.race([r.compileAsync(o,l),new Promise(L=>setTimeout(L,5e3))]),P.forEach(L=>L.halo.visible=!1),C.visible=!1}return requestAnimationFrame(Ht),{sync(){let P=Bl(),L=ae("#sun");i.classList.toggle("dusk",P),L.setAttribute("aria-pressed",P),L.setAttribute("aria-label",P?"T\u1EAFt \u0111\xE8n, v\u1EC1 c\u1EA3nh ban ng\xE0y":"L\xEAn \u0111\xE8n, xem c\u1EA3nh ban \u0111\xEAm"),L.querySelector("span").textContent=P?"T\u1EAFt \u0111\xE8n":"L\xEAn \u0111\xE8n";for(let nt of Object.values(m)){nt.on=Yd(nt.t);let Ut=Ns(nt.t);nt.e.innerHTML=`<b>${$e(nt.t.s||nt.t.n)}</b><s>${$e(nt.t.s||nt.t.k)}</s> <i>${Ut?Us(Ut):"ch\u01B0a c\xF3 gi\xE1"}</i>`,nt.e.className="gtag"+(On()&&nt.on?" lit":"")+(nt.t.k===Rt.sel?" sel":""),nt.e.setAttribute("aria-label",`${nt.t.n}, ${Us(Ut)}`)}let q=Object.values(m);q.forEach(nt=>{nt.w=nt.e.offsetWidth}),q.forEach(nt=>nt.e.classList.add("nm")),q.forEach(nt=>{nt.wm=nt.e.offsetWidth}),q.forEach(nt=>nt.e.classList.remove("nm"));for(let nt of Object.values(ue)){let Ut=On()?nt.L.filter(fn=>fn.on):nt.L,ye=Ut.map(fn=>Ns(fn.t)).filter(Boolean),re=ye.map(fn=>fn[0]),ve=Math.min(...re),qe=Math.max(...re),Bn=ye.length&&ye.every(fn=>fn[1]!=="o")?"\u2248":"";nt.n=Ut.length,nt.e.className="gz"+(On()?" lit":""),nt.e.innerHTML=`<u style="background:${br[nt.z][4]}"></u><i>${$e(ge.ten(Ge.z[nt.z].n,I<700))}</i><b>${nt.L[0].t.th?Us(Ns(nt.L[0].t)):ye.length?Bn+(jn(ve)===jn(qe)?jn(ve):jn(ve)+"\u2013"+jn(qe))+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1"}</b>${On()&&!nt.L[0].t.th?`<small>${Ut.length} t\xF2a</small>`:""}`}for(let nt of Object.values(ue))nt.w=nt.e.offsetWidth,nt.h=nt.e.offsetHeight;let pt=m[Rt.sel];C.visible=!!pt&&!pt.t.th,pt&&C.position.set(pt.a.x,2,pt.a.z);for(let nt of Object.values(m))nt.vien&&(nt.vien.visible=nt===pt);H=!0},view(P,L){if((Rt.am||Rt.nk)&&ke.mode("apt"),_e=null,be=!1,P==="ecopark"){let Ut=m[L&&Ge.by[L].eco?L:ge.toaEco],ye=p(...Zn),re=ye.sub(Ut.a).setY(0).normalize(),ve=new V(Ut.a.x,Ut.hy*.86,Ut.a.z).addScaledVector(re,30),qe=ve.clone().addScaledVector(re,150);qe.y-=13,Bl()||(Rt.dusk=Ce=!0,ke.sync()),X(ve,qe),be=2;return}Pe();let q=ge.goc[P];if(!q){ke.home();return}let[pt,nt]=q.map(Ut=>p(...Ut));I<700&&(pt=nt.clone().add(pt.sub(nt).multiplyScalar(1.25))),X(pt,nt),be=1,H=!0},fly(P){be=!1,Pe();let L=m[P],q=l.position.clone().sub(T.target).setLength(L.t.r?Math.max(I<700?420:330,L.t.r*(I<700?4.6:3.1)):I<700?420:380);L.t.r&&q.copy(ne(.75).setLength(q.length()));let pt=L.a.clone();pt.y=Rt.nk?0:L.a.y*.5,X(pt.clone().add(q),pt)},mode(P){Rt.am=P==="am",Rt.nk=P==="nk",[["#apt",P==="apt"],["#amb",Rt.am],["#nkb",Rt.nk]].forEach(([L,q])=>ae(L).setAttribute("aria-pressed",q)),e.classList.toggle("noi",Rt.nk),e.classList.toggle("amon",Rt.am);for(let L of Object.values(m).filter(q=>!q.t.th))for(let[q,pt]of[[L.m,.34],[L.top,.5],[L.bm,.12]])q.transparent=Rt.am,q.opacity=Rt.am?pt:1,q.needsUpdate=!0;if(r.shadowMap.needsUpdate=!0,ke.sync(),Rt.am&&!_e&&Rt.amk==null&&l.position.distanceTo(T.target)>700){let L=p(...ge.tam.am[I<700?0:1]);X(L.clone().add(ne(1.05).setLength(I<700?1640:1180)),L)}if(Rt.nk){be=!1;let L=l.position.distanceTo(T.target)>700,q=L?p(...ge.tam.nk[I<700?0:1]):T.target.clone();q.y=0;let pt=ne(1.15);L&&pt.setLength(I<700?900:700),X(q.clone().add(pt),q)}},home(){_e=null,be=!1,Ce=!1;let[P,L]=W();X(P,L)},see(P){be=!1;let L=f[P],q=l.position.clone().sub(T.target);q.y=Math.max(q.y,q.length()*.55),q.setLength(I<700?470:430),X(L.a.clone().add(q),L.a.clone())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
