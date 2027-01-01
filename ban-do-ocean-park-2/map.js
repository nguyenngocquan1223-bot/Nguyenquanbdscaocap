(()=>{var gs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Su=0,Fc=1,bu=2;var Ps=1,wu=2,Sr=3,xs=0,mn=1,Je=2,Ls=0,br=1,Pi=2,Oc=3,Bc=4,Eu=5;var Ds=100,Tu=101,Au=102,Ru=103,Cu=104,Iu=200,Pu=201,Lu=202,Du=203,zc=204,kc=205,Nu=206,Uu=207,Fu=208,Ou=209,Bu=210,zu=211,ku=212,Gu=213,Vu=214,yo=0,vo=1,Mo=2,rr=3,So=4,bo=5,wo=6,Eo=7,jo=0,Hu=1,Wu=2,Li=0,Gc=1,Vc=2,Hc=3,wa=4,Wc=5,Xc=6,qc=7;var Yc=300,Yi=301,ys=302,Ea=303,Ta=304,os=1e3,Si=1001,To=1002,Qe=1003,Qo=1004;var Zc=1005;var Un=1006,Xu=1007;var Ns=1008;var kn=1009,$c=1010,Jc=1011,wr=1012,tl=1013,di=1014,Bn=1015,pi=1016,el=1017,nl=1018,Us=1020,Kc=35902,jc=35899,Qc=1021,th=1022,mi=1023,wi=1026,Di=1027,il=1028,sl=1029,vs=1030,rl=1031;var al=1033,Aa=33776,Ra=33777,Ca=33778,Ia=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37488,ml=37489,Pa=37490,gl=37491,_l=37808,xl=37809,yl=37810,vl=37811,Ml=37812,Sl=37813,bl=37814,wl=37815,El=37816,Tl=37817,Al=37818,Rl=37819,Cl=37820,Il=37821,Pl=36492,Ll=36494,Dl=36495,Nl=36283,Ul=36284,La=36285,Fl=36286;var Yr=2300,Ao=2301,_o=2302,bc=2303,wc=2400,Ec=2401,Tc=2402;var qu=3200;var Da=0,Yu=1,Zi="",pn="srgb",Zr="srgb-linear",$r="linear",Be="srgb";var xo=7680;var Zu=519,$u=512,Ju=513,Ku=514,eh=515,ju=516,Qu=517,nh=518,ih=519,tf=35044;var sh="300 es",ri=2e3,ar=2001;function _d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var xd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xd.Float16Array=Float16Array);function yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=Jr("canvas");return i.style.display="block",i}var Oh={},or=null;function rh(...i){let t="THREE."+i.shift();or?or("log",t,...i):console.log(t,...i)}function nf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ve(...i){i=nf(i);let t="THREE."+i.shift();if(or)or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=nf(i);let t="THREE."+i.shift();if(or)or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bi(...i){let t=i.join(" ");t in Oh||(Oh[t]=!0,ve(...i))}function sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rf={[yo]:yo,[Mo]:wo,[So]:So,[rr]:bo,[vo]:vo,[wo]:Mo,[Eo]:Eo,[bo]:rr},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=1234567,Hr=Math.PI/180,lr=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function ah(i,t){return(i%t+t)%t}function vd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Md(i,t,e){return i!==t?(e-i)/(t-i):0}function Wr(i,t,e){return(1-e)*i+e*t}function Sd(i,t,e,n){return Wr(i,t,1-Math.exp(-e*n))}function bd(i,t=1){return t-Math.abs(ah(i,t*2)-t)}function wd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ed(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Td(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ad(i,t){return i+Math.random()*(t-i)}function Rd(i){return i*(.5-Math.random())}function Cd(i){i!==void 0&&(Bh=i);let t=Bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Id(i){return i*Hr}function Pd(i){return i*lr}function Ld(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Na(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),p=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),d=a((n-t)/2);switch(s){case"XYX":i.set(o*c,l*p,l*u,o*h);break;case"YZY":i.set(l*u,o*c,l*p,o*h);break;case"ZXZ":i.set(l*p,l*u,o*c,o*h);break;case"XZX":i.set(o*c,l*d,l*f,o*h);break;case"YXY":i.set(l*f,o*c,l*d,o*h);break;case"ZYZ":i.set(l*d,l*f,o*c,o*h);break;default:ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function of(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ol={DEG2RAD:Hr,RAD2DEG:lr,generateUUID:Fs,clamp:Re,euclideanModulo:ah,mapLinear:vd,inverseLerp:Md,lerp:Wr,damp:Sd,pingpong:bd,smoothstep:wd,smootherstep:Ed,randInt:Td,randFloat:Ad,randFloatSpread:Rd,seededRandom:Cd,degToRad:Id,radToDeg:Pd,isPowerOfTwo:Ld,ceilPowerOfTwo:Dd,floorPowerOfTwo:Na,setQuaternionFromProperEuler:Nd,normalize:of,denormalize:af},kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],p=n[s+3],u=r[a+0],f=r[a+1],d=r[a+2],M=r[a+3];if(p!==M||l!==u||h!==f||c!==d){let g=l*u+h*f+c*d+p*M;g<0&&(u=-u,f=-f,d=-d,M=-M,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),x=Math.sin(y);m=Math.sin(m*y)/x,o=Math.sin(o*y)/x,l=l*m+u*o,h=h*m+f*o,c=c*m+d*o,p=p*m+M*o}else{l=l*m+u*o,h=h*m+f*o,c=c*m+d*o,p=p*m+M*o;let y=1/Math.sqrt(l*l+h*h+c*c+p*p);l*=y,h*=y,c*=y,p*=y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],p=r[a],u=r[a+1],f=r[a+2],d=r[a+3];return t[e]=o*d+c*p+l*f-h*u,t[e+1]=l*d+c*u+h*p-o*f,t[e+2]=h*d+c*f+o*u-l*p,t[e+3]=c*d-o*p-l*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),p=o(r/2),u=l(n/2),f=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=u*c*p+h*f*d,this._y=h*f*p-u*c*d,this._z=h*c*d+u*f*p,this._w=h*c*p-u*f*d;break;case"YXZ":this._x=u*c*p+h*f*d,this._y=h*f*p-u*c*d,this._z=h*c*d-u*f*p,this._w=h*c*p+u*f*d;break;case"ZXY":this._x=u*c*p-h*f*d,this._y=h*f*p+u*c*d,this._z=h*c*d+u*f*p,this._w=h*c*p-u*f*d;break;case"ZYX":this._x=u*c*p-h*f*d,this._y=h*f*p+u*c*d,this._z=h*c*d-u*f*p,this._w=h*c*p+u*f*d;break;case"YZX":this._x=u*c*p+h*f*d,this._y=h*f*p+u*c*d,this._z=h*c*d-u*f*p,this._w=h*c*p-u*f*d;break;case"XZY":this._x=u*c*p-h*f*d,this._y=h*f*p-u*c*d,this._z=h*c*d+u*f*p,this._w=h*c*p+u*f*d;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],p=e[10],u=n+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*h+a*p-o*c,this.y=n+l*c+o*h-r*p,this.z=s+l*p+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jl.copy(this).projectOnVector(t),this.sub(jl)}reflect(t){return this.sub(jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jl=new Z,zh=new Jn,Se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],p=n[7],u=n[2],f=n[5],d=n[8],M=s[0],g=s[3],m=s[6],y=s[1],x=s[4],S=s[7],A=s[2],v=s[5],_=s[8];return r[0]=a*M+o*y+l*A,r[3]=a*g+o*x+l*v,r[6]=a*m+o*S+l*_,r[1]=h*M+c*y+p*A,r[4]=h*g+c*x+p*v,r[7]=h*m+c*S+p*_,r[2]=u*M+f*y+d*A,r[5]=u*g+f*x+d*v,r[8]=u*m+f*S+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=c*a-o*h,u=o*l-c*r,f=h*r-a*l,d=e*p+n*u+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/d;return t[0]=p*M,t[1]=(s*h-c*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(c*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*l-h*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(t,e)),this}rotate(t){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-t)),this}translate(t,e){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new Se,kh=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){let i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Be&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:kh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:kh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var Le=Ud();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=Jr("canvas")),Ws.width=t.width,Ws.height=t.height;let s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fd=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tc(s[a].image)):r.push(tc(s[a]))}else r=tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}var Od=0,ec=new Z,Fn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,r=Un,a=Ns,o=mi,l=kn,h=i.DEFAULT_ANISOTROPY,c=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Fs(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ve(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Yc;Fn.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],p=l[8],u=l[1],f=l[5],d=l[9],M=l[2],g=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(p-M)<.01&&Math.abs(d-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(p+M)<.1&&Math.abs(d+g)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(h+1)/2,S=(f+1)/2,A=(m+1)/2,v=(c+u)/4,_=(p+M)/4,w=(d+g)/4;return x>S&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=v/n,r=_/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=v/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-d)*(g-d)+(p-M)*(p-M)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(p-M)/y,this.z=(u-c)/y,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Co{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Kr=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ze=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,h,c,p,u,f,d,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,p,u,f,d,M,g)}set(t,e,n,s,r,a,o,l,h,c,p,u,f,d,M,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=p,m[14]=u,m[3]=f,m[7]=d,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*c,f=a*p,d=o*c,M=o*p;e[0]=l*c,e[4]=-l*p,e[8]=h,e[1]=f+d*h,e[5]=u-M*h,e[9]=-o*l,e[2]=M-u*h,e[6]=d+f*h,e[10]=a*l}else if(t.order==="YXZ"){let u=l*c,f=l*p,d=h*c,M=h*p;e[0]=u+M*o,e[4]=d*o-f,e[8]=a*h,e[1]=a*p,e[5]=a*c,e[9]=-o,e[2]=f*o-d,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*c,f=l*p,d=h*c,M=h*p;e[0]=u-M*o,e[4]=-a*p,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*c,e[9]=M-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*c,f=a*p,d=o*c,M=o*p;e[0]=l*c,e[4]=d*h-f,e[8]=u*h+M,e[1]=l*p,e[5]=M*h+u,e[9]=f*h-d,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*h,d=o*l,M=o*h;e[0]=l*c,e[4]=M-u*p,e[8]=d*p+f,e[1]=p,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*p+d,e[10]=u-M*p}else if(t.order==="XZY"){let u=a*l,f=a*h,d=o*l,M=o*h;e[0]=l*c,e[4]=-p,e[8]=h*c,e[1]=u*p+M,e[5]=a*c,e[9]=f*p-d,e[2]=d*p-f,e[6]=o*c,e[10]=M*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bd,t,zd)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ns.crossVectors(n,qn),ns.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ns.crossVectors(n,qn)),ns.normalize(),ka.crossVectors(qn,ns),s[0]=ns.x,s[4]=ka.x,s[8]=qn.x,s[1]=ns.y,s[5]=ka.y,s[9]=qn.y,s[2]=ns.z,s[6]=ka.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],p=n[5],u=n[9],f=n[13],d=n[2],M=n[6],g=n[10],m=n[14],y=n[3],x=n[7],S=n[11],A=n[15],v=s[0],_=s[4],w=s[8],V=s[12],R=s[1],k=s[5],N=s[9],E=s[13],L=s[2],F=s[6],X=s[10],D=s[14],$=s[3],O=s[7],H=s[11],nt=s[15];return r[0]=a*v+o*R+l*L+h*$,r[4]=a*_+o*k+l*F+h*O,r[8]=a*w+o*N+l*X+h*H,r[12]=a*V+o*E+l*D+h*nt,r[1]=c*v+p*R+u*L+f*$,r[5]=c*_+p*k+u*F+f*O,r[9]=c*w+p*N+u*X+f*H,r[13]=c*V+p*E+u*D+f*nt,r[2]=d*v+M*R+g*L+m*$,r[6]=d*_+M*k+g*F+m*O,r[10]=d*w+M*N+g*X+m*H,r[14]=d*V+M*E+g*D+m*nt,r[3]=y*v+x*R+S*L+A*$,r[7]=y*_+x*k+S*F+A*O,r[11]=y*w+x*N+S*X+A*H,r[15]=y*V+x*E+S*D+A*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],p=t[6],u=t[10],f=t[14],d=t[3],M=t[7],g=t[11],m=t[15],y=l*f-h*u,x=o*f-h*p,S=o*u-l*p,A=a*f-h*c,v=a*u-l*c,_=a*p-o*c;return e*(M*y-g*x+m*S)-n*(d*y-g*A+m*v)+s*(d*x-M*A+m*_)-r*(d*S-M*v+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=t[9],u=t[10],f=t[11],d=t[12],M=t[13],g=t[14],m=t[15],y=e*o-n*a,x=e*l-s*a,S=e*h-r*a,A=n*l-s*o,v=n*h-r*o,_=s*h-r*l,w=c*M-p*d,V=c*g-u*d,R=c*m-f*d,k=p*g-u*M,N=p*m-f*M,E=u*m-f*g,L=y*E-x*N+S*k+A*R-v*V+_*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return t[0]=(o*E-l*N+h*k)*F,t[1]=(s*N-n*E-r*k)*F,t[2]=(M*_-g*v+m*A)*F,t[3]=(u*v-p*_-f*A)*F,t[4]=(l*R-a*E-h*V)*F,t[5]=(e*E-s*R+r*V)*F,t[6]=(g*S-d*_-m*x)*F,t[7]=(c*_-u*S+f*x)*F,t[8]=(a*N-o*R+h*w)*F,t[9]=(n*R-e*N-r*w)*F,t[10]=(d*v-M*S+m*y)*F,t[11]=(p*S-c*v-f*y)*F,t[12]=(o*V-a*k-l*w)*F,t[13]=(e*k-n*V+s*w)*F,t[14]=(M*x-d*A-g*y)*F,t[15]=(c*A-p*x+u*y)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,p=o+o,u=r*h,f=r*c,d=r*p,M=a*c,g=a*p,m=o*p,y=l*h,x=l*c,S=l*p,A=n.x,v=n.y,_=n.z;return s[0]=(1-(M+m))*A,s[1]=(f+S)*A,s[2]=(d-x)*A,s[3]=0,s[4]=(f-S)*v,s[5]=(1-(u+m))*v,s[6]=(g+y)*v,s[7]=0,s[8]=(d+x)*_,s[9]=(g-y)*_,s[10]=(1-(u+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let h=1/a,c=1/o,p=1/l;return li.elements[0]*=h,li.elements[1]*=h,li.elements[2]*=h,li.elements[4]*=c,li.elements[5]*=c,li.elements[6]*=c,li.elements[8]*=p,li.elements[9]*=p,li.elements[10]*=p,e.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ri,l=!1){let h=this.elements,c=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,M;if(l)d=r/(a-r),M=a*r/(a-r);else if(o===ri)d=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ar)d=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=p,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ri,l=!1){let h=this.elements,c=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),d,M;if(l)d=1/(a-r),M=a/(a-r);else if(o===ri)d=-2/(a-r),M=-(a+r)/(a-r);else if(o===ar)d=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=p,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=d,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xs=new Z,li=new ze,Bd=new Z(0,0,0),zd=new Z(1,1,1),ns=new Z,ka=new Z,qn=new Z,Vh=new ze,Hh=new Jn,Ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],p=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kd=0,Wh=new Z,qs=new Jn,zi=new ze,Ga=new Z,Fr=new Z,Gd=new Z,Vd=new Jn,Xh=new Z(1,0,0),qh=new Z(0,1,0),Yh=new Z(0,0,1),Zh={type:"added"},Hd={type:"removed"},Ys={type:"childadded",child:null},nc={type:"childremoved",child:null},ic=!0,sc=!0,sn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new Ei,n=new Jn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new Se}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Fr,Ga,this.up):zi.lookAt(Ga,Fr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(zi),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let p=l[h];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),p=a(t.shapes),u=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc=t}};sn.DEFAULT_UP=new Z(0,1,0);var As=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wd={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new As,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new As,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new As,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),m=this._getHandJoint(h,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],u=c.position.distanceTo(p.position),f=.02,d=.005;h.inputState.pinching&&u>f+d?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-d&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new As;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=ah(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rc(a,r,t+1/3),this.g=rc(a,r,t),this.b=rc(a,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&ve("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ve("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ve("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ve("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return Le.workingToColorSpace(En.copy(this),t),Math.round(Re(En.r*255,0,255))*65536+Math.round(Re(En.g*255,0,255))*256+Math.round(Re(En.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let p=a-o;switch(h=c<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=pn){Le.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Ss),ci.s===0&&(ci.h=Ss.h),Ss.s===0&&(Ss.h=ci.h);let n=Wr(ci.h,Ss.h,e),s=Wr(ci.s,Ss.s,e),r=Wr(ci.l,Ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new re;re.NAMES=lf;var jr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ls=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new Z,ki=new Z,ac=new Z,Gi=new Z,Zs=new Z,$s=new Z,$h=new Z,oc=new Z,lc=new Z,cc=new Z,hc=new We,uc=new We,fc=new We,Qr=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),ki.subVectors(n,e),ac.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(ki),l=hi.dot(ac),h=ki.dot(ki),c=ki.dot(ac),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,f=(h*l-o*c)*u,d=(a*c-o*l)*u;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return hc.setScalar(0),uc.setScalar(0),fc.setScalar(0),hc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,n),fc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hc,r.x),a.addScaledVector(uc,r.y),a.addScaledVector(fc,r.z),a}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),ki.subVectors(t,e),hi.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),hi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,n),$s.subVectors(r,n),oc.subVectors(t,n);let l=Zs.dot(oc),h=$s.dot(oc);if(l<=0&&h<=0)return e.copy(n);lc.subVectors(t,s);let c=Zs.dot(lc),p=$s.dot(lc);if(c>=0&&p<=c)return e.copy(s);let u=l*p-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(Zs,a);cc.subVectors(t,r);let f=Zs.dot(cc),d=$s.dot(cc);if(d>=0&&f<=d)return e.copy(r);let M=f*h-l*d;if(M<=0&&h>=0&&d<=0)return o=h/(h-d),e.copy(n).addScaledVector($s,o);let g=c*d-f*p;if(g<=0&&p-c>=0&&f-d>=0)return $h.subVectors(r,s),o=(p-c)/(p-c+(f-d)),e.copy(s).addScaledVector($h,o);let m=1/(g+M+u);return a=M*m,o=u*m,e.copy(n).addScaledVector(Zs,a).addScaledVector($s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Or),Ha.subVectors(this.max,Or),Js.subVectors(t.a,Or),Ks.subVectors(t.b,Or),js.subVectors(t.c,Or),!dc(Xd,Js,Ks,js,Ha)))return!1;is.subVectors(Ks,Js),ss.subVectors(js,Ks),bs.subVectors(Js,js);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-bs.z,bs.y,is.z,0,-is.x,ss.z,0,-ss.x,bs.z,0,-bs.x,-is.y,is.x,0,-ss.y,ss.x,0,-bs.y,bs.x,0];return dc(e,Js,Ks,js,Ha)?(Wa.crossVectors(is,ss),e=[Wa.x,Wa.y,Wa.z],dc(e,Js,Ks,js,Ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ui=new Z,Va=new Ti,Js=new Z,Ks=new Z,js=new Z,is=new Z,ss=new Z,bs=new Z,Or=new Z,Ha=new Z,Wa=new Z,ws=new Z,Xd=[1,0,0,0,1,0,0,0,1];function dc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ws.fromArray(i,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),h=e.dot(ws),c=n.dot(ws);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var ln=new Z,Xa=new kt,qd=0,$n=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tf,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.array)}};var fr=class extends $n{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var dr=class extends $n{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends $n{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yd=new Ti,Br=new Z,pc=new Z,Xi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(pc)),this.expandByPoint(Br.copy(t.center).sub(pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zd=0,si=new ze,mc=new sn,Qs=new Z,Yn=new Ti,zr=new Ti,vi=new Z,qa=new Z,Ya=new Z,$e=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_d(t)?dr:fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,Yn.min),Ya.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(qa.addVectors(Yn.min,zr.min),Ya.addVectors(Yn.max,zr.max),Yn.expandByPoint(qa),Yn.expandByPoint(Ya)):(Yn.expandByPoint(zr.min),Yn.expandByPoint(zr.max))}Yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)vi.fromBufferAttribute(o,h),l&&(Qs.fromBufferAttribute(t,h),vi.add(Qs)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $n(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let V=0;V<n.count;V++)o[V]=new Z,l[V]=new Z;let c=new Z,p=new Z,u=new Z,f=new kt,d=new kt,M=new kt,g=new Z,m=new Z;function y(V,R,k){h[V]=h[R]=h[k]=1,c.fromBufferAttribute(n,V),p.fromBufferAttribute(n,R),u.fromBufferAttribute(n,k),f.fromBufferAttribute(r,V),d.fromBufferAttribute(r,R),M.fromBufferAttribute(r,k),p.sub(c),u.sub(c),d.sub(f),M.sub(f);let N=1/(d.x*M.y-M.x*d.y);isFinite(N)&&(g.copy(p).multiplyScalar(M.y).addScaledVector(u,-d.y).multiplyScalar(N),m.copy(u).multiplyScalar(d.x).addScaledVector(p,-M.x).multiplyScalar(N),o[V].add(g),o[R].add(g),o[k].add(g),l[V].add(m),l[R].add(m),l[k].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let V=0,R=x.length;V<R;++V){let k=x[V],N=k.start,E=k.count;for(let L=N,F=Math.min(t.count,N+E);L<F;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let S=new Z,A=new Z,v=new Z,_=new Z;function w(V){v.fromBufferAttribute(s,V),_.copy(v);let R=o[V];S.copy(R),S.sub(v.multiplyScalar(v.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),A.crossVectors(_,R);let N=A.dot(l[V])<0?-1:1;a.setXYZW(V,S.x,S.y,S.z,N)}for(let V=0,R=n.count;V<R;++V)h[V]&&w(V);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,h=new Z,c=new Z,p=new Z;if(t)for(let u=0,f=t.count;u<f;u+=3){let d=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,p=o.normalized,u=new h.constructor(l.length*c),f=0,d=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*c;for(let m=0;m<c;m++)u[d++]=h[f++]}return new $n(u,c,p)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,p=h.length;c<p;c++){let u=h[c],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let p=0,u=h.length;p<u;p++){let f=h[p];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],p=r[h];for(let u=0,f=p.length;u<f;u++)c.push(p[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gc=new Z,$d=new Z,Jd=new Se,Zn=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gc.subVectors(n,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jd.getNormalMatrix(t),s=this.coplanarPoint(gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kd=0,Ai=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=br,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=kc,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ve(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hi=new Z,_c=new Z,Za=new Z,$a=new Z,cs=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_c.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),$a.copy(this.origin).sub(_c);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Za),o=$a.dot(this.direction),l=-$a.dot(Za),h=$a.lengthSq(),c=Math.abs(1-a*a),p,u,f,d;if(c>0)if(p=a*l-o,u=a*o-l,d=r*c,p>=0)if(u>=-d)if(u<=d){let M=1/c;p*=M,u*=M,f=p*(p+a*u+2*o)+u*(a*p+u+2*l)+h}else u=r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+h;else u=-r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+h;else u<=-d?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+h):u<=d?(p=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+h);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(_c).addScaledVector(Za,u),f}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,p=t.x-a.x,u=t.y-a.y,f=t.z-a.z,d=e.x-a.x,M=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,x=n.z-a.z,S=Math.abs(l),A=Math.abs(h),v=Math.abs(c),_,w,V,R,k,N,E,L,F,X,D,$;if(S>=A&&S>=v?(V=l,N=p,F=d,$=m,l>=0?(_=h,w=c,R=u,k=f,E=M,L=g,X=y,D=x):(_=c,w=h,R=f,k=u,E=g,L=M,X=x,D=y)):A>=v?(V=h,N=u,F=M,$=y,h>=0?(_=c,w=l,R=f,k=p,E=g,L=d,X=x,D=m):(_=l,w=c,R=p,k=f,E=d,L=g,X=m,D=x)):(V=c,N=f,F=g,$=x,c>=0?(_=l,w=h,R=p,k=u,E=d,L=M,X=m,D=y):(_=h,w=l,R=u,k=p,E=M,L=d,X=y,D=m)),V===0)return null;let O=_/V,H=w/V,nt=1/V,j=R-O*N,tt=k-H*N,q=E-O*F,K=L-H*F,ht=X-O*$,ut=D-H*$,rt=ht*K-ut*q,Ht=j*ut-tt*ht,et=q*tt-K*j;if(s){if(rt<0||Ht<0||et<0)return null}else if((rt<0||Ht<0||et<0)&&(rt>0||Ht>0||et>0))return null;let W=rt+Ht+et;if(W===0)return null;let st=nt*(rt*N+Ht*F+et*$);return(W>0?st<0:st>0)?null:this.at(st/W,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jh=new ze,Es=new cs,Ja=new Xi,Kh=new Z,Ka=new Z,ja=new Z,Qa=new Z,jh=new Z,Qh=new Z,tu=new Z,to=new kt,eo=new kt,no=new kt,xc=new We,io=new We,eu=new Z,so=new Z,ee=class extends sn{constructor(t=new $e,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){io.setScalar(0);for(let h=0,c=a.length;h<c;h++){let p=l[h];p!==0&&(xc.fromBufferAttribute(a[h],e),o?io.addScaledVector(xc,p):io.addScaledVector(xc.sub(n),p))}n.add(io)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(Ja.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Ja,Kh)===null||Es.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,M=u.length;d<M;d++){let g=u[d],m=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=y,A=x;S<A;S+=3){let v=o.getX(S),_=o.getX(S+1),w=o.getX(S+2);s=ro(this,m,t,n,h,c,p,v,_,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let g=d,m=M;g<m;g+=3){let y=o.getX(g),x=o.getX(g+1),S=o.getX(g+2);s=ro(this,a,t,n,h,c,p,y,x,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,M=u.length;d<M;d++){let g=u[d],m=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=y,A=x;S<A;S+=3){let v=S,_=S+1,w=S+2;s=ro(this,m,t,n,h,c,p,v,_,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let g=d,m=M;g<m;g+=3){let y=g,x=g+1,S=g+2;s=ro(this,a,t,n,h,c,p,y,x,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function jd(i,t,e,n,s,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===xs,o),l===null)return null;so.copy(o),so.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(so);return h<e.near||h>e.far?null:{distance:h,point:so.clone(),object:i}}function ro(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,Ka),i.getVertexAttribute("position",l,ja),i.getVertexAttribute("position",h,Qa);let c=jd(i,t,e,n,Ka,ja,Qa,eu);if(c){let p=new Z;Qr.getBarycoord(eu,Ka,ja,Qa,p),s&&(i.getVertexAttribute("uv",o,to),i.getVertexAttribute("uv",l,eo),i.getVertexAttribute("uv",h,no),c.uv=new kt().addScaledVector(to,p.x).addScaledVector(eo,p.y).addScaledVector(no,p.z)),r&&(i.getVertexAttribute("uv1",o,to),i.getVertexAttribute("uv1",l,eo),i.getVertexAttribute("uv1",h,no),c.uv1=new kt().addScaledVector(to,p.x).addScaledVector(eo,p.y).addScaledVector(no,p.z)),a&&(i.getVertexAttribute("normal",o,jh),i.getVertexAttribute("normal",l,Qh),i.getVertexAttribute("normal",h,tu),c.normal=new Z().addScaledVector(jh,p.x).addScaledVector(Qh,p.y).addScaledVector(tu,p.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new Z,materialIndex:0};Qr.getNormal(Ka,ja,Qa,u.normal),c.face=u,c.barycoord=p}return c}var ta=class extends Fn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=Qe,c=Qe,p,u){super(null,a,o,l,h,c,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class extends $n{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new ze,nu=new ze,ao=[],iu=new Ti,Qd=new ze,kr=new ee,Gr=new Xi,An=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),iu.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Gr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),nu.multiplyMatrices(n,tr),kr.matrixWorld=nu,kr.raycast(t,ao);for(let a=0,o=ao.length;a<o;a++){let l=ao[a];l.instanceId=r,l.object=this,e.push(l)}ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(s*this.count),s,this.count,il,Bn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new Xi,tp=new kt(.5,.5),oo=new Z,hs=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],p=r[5],u=r[6],f=r[7],d=r[8],M=r[9],g=r[10],m=r[11],y=r[12],x=r[13],S=r[14],A=r[15];if(s[0].setComponents(h-a,f-c,m-d,A-y).normalize(),s[1].setComponents(h+a,f+c,m+d,A+y).normalize(),s[2].setComponents(h+o,f+p,m+M,A+x).normalize(),s[3].setComponents(h-o,f-p,m-M,A-x).normalize(),n)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(h-l,f-u,m-g,A-S).normalize();else if(s[4].setComponents(h-l,f-u,m-g,A-S).normalize(),e===ri)s[5].setComponents(h+l,f+u,m+g,A+S).normalize();else if(e===ar)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=tp.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oo.x=s.normal.x>0?t.max.x:t.min.x,oo.y=s.normal.y>0?t.max.y:t.min.y,oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},su=new ze,Po=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hs),n[s].setFromProjectionMatrix(su,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var us=class extends Ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ru=new ze,Ac=new cs,lo=new Xi,co=new Z,Rs=class extends sn{constructor(t=new $e,e=new us){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;ru.copy(s).invert(),Ac.copy(t.ray).applyMatrix4(ru);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let d=u,M=f;d<M;d++){let g=h.getX(d);co.fromBufferAttribute(p,g),au(co,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let d=u,M=f;d<M;d++)co.fromBufferAttribute(p,d),au(co,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function au(i,t,e,n,s,r,a){let o=Ac.distanceSqToPoint(i);if(o<e){let l=new Z;Ac.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ea=class extends Fn{constructor(t=[],e=Yi,n,s,r,a,o,l,h,c){super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends Fn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends Fn{constructor(t,e,n=di,s,r,a,o=Qe,l=Qe,h,c=wi,p=1){if(c!==wi&&c!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},na=class extends qi{constructor(t,e=di,n=Yi,s,r,a=Qe,o=Qe,l,h=wi){let c={width:t,height:t,depth:1},p=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,l,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ia=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sn=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],p=[],u=0,f=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(p,2));function d(M,g,m,y,x,S,A,v,_,w,V){let R=S/_,k=A/w,N=S/2,E=A/2,L=v/2,F=_+1,X=w+1,D=0,$=0,O=new Z;for(let H=0;H<X;H++){let nt=H*k-E;for(let j=0;j<F;j++){let tt=j*R-N;O[M]=tt*y,O[g]=nt*x,O[m]=L,h.push(O.x,O.y,O.z),O[M]=0,O[g]=0,O[m]=v>0?1:-1,c.push(O.x,O.y,O.z),p.push(j/_),p.push(1-H/w),D+=1}}for(let H=0;H<w;H++)for(let nt=0;nt<_;nt++){let j=u+nt+F*H,tt=u+nt+F*(H+1),q=u+(nt+1)+F*(H+1),K=u+(nt+1)+F*H;l.push(j,tt,K),l.push(tt,q,K),$+=6}o.addGroup(f,$,V),f+=$,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xe=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],p=[],u=[],f=[],d=0,M=[],g=n/2,m=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2));function y(){let S=new Z,A=new Z,v=0,_=(e-t)/n;for(let w=0;w<=r;w++){let V=[],R=w/r,k=R*(e-t)+t;for(let N=0;N<=s;N++){let E=N/s,L=E*l+o,F=Math.sin(L),X=Math.cos(L);A.x=k*F,A.y=-R*n+g,A.z=k*X,p.push(A.x,A.y,A.z),S.set(F,_,X).normalize(),u.push(S.x,S.y,S.z),f.push(E,1-R),V.push(d++)}M.push(V)}for(let w=0;w<s;w++)for(let V=0;V<r;V++){let R=M[V][w],k=M[V+1][w],N=M[V+1][w+1],E=M[V][w+1];(t>0||V!==0)&&(c.push(R,k,E),v+=3),(e>0||V!==r-1)&&(c.push(k,N,E),v+=3)}h.addGroup(m,v,0),m+=v}function x(S){let A=d,v=new kt,_=new Z,w=0,V=S===!0?t:e,R=S===!0?1:-1;for(let N=1;N<=s;N++)p.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),d++;let k=d;for(let N=0;N<=s;N++){let L=N/s*l+o,F=Math.cos(L),X=Math.sin(L);_.x=V*X,_.y=g*R,_.z=V*F,p.push(_.x,_.y,_.z),u.push(0,R,0),v.x=F*.5+.5,v.y=X*.5*R+.5,f.push(v.x,v.y),d++}for(let N=0;N<s;N++){let E=A+N,L=k+N;S===!0?c.push(L,L+1,E):c.push(L+1,L,E),w+=3}h.addGroup(m,w,S===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},On=class i extends Xe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lo=class i extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new Z,S=new Z,A=new Z;for(let v=0;v<e.length;v+=3)f(e[v+0],x),f(e[v+1],S),f(e[v+2],A),l(x,S,A,y)}function l(y,x,S,A){let v=A+1,_=[];for(let w=0;w<=v;w++){_[w]=[];let V=y.clone().lerp(S,w/v),R=x.clone().lerp(S,w/v),k=v-w;for(let N=0;N<=k;N++)N===0&&w===v?_[w][N]=V:_[w][N]=V.clone().lerp(R,N/k)}for(let w=0;w<v;w++)for(let V=0;V<2*(v-w)-1;V++){let R=Math.floor(V/2);V%2===0?(u(_[w][R+1]),u(_[w+1][R]),u(_[w][R])):(u(_[w][R+1]),u(_[w+1][R+1]),u(_[w+1][R]))}}function h(y){let x=new Z;for(let S=0;S<r.length;S+=3)x.x=r[S+0],x.y=r[S+1],x.z=r[S+2],x.normalize().multiplyScalar(y),r[S+0]=x.x,r[S+1]=x.y,r[S+2]=x.z}function c(){let y=new Z;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let S=g(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;a.push(S,1-A)}d(),p()}function p(){for(let y=0;y<a.length;y+=6){let x=a[y+0],S=a[y+2],A=a[y+4],v=Math.max(x,S,A),_=Math.min(x,S,A);v>.9&&_<.1&&(x<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,x){let S=y*3;x.x=t[S+0],x.y=t[S+1],x.z=t[S+2]}function d(){let y=new Z,x=new Z,S=new Z,A=new Z,v=new kt,_=new kt,w=new kt;for(let V=0,R=0;V<r.length;V+=9,R+=6){y.set(r[V+0],r[V+1],r[V+2]),x.set(r[V+3],r[V+4],r[V+5]),S.set(r[V+6],r[V+7],r[V+8]),v.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),A.copy(y).add(x).add(S).divideScalar(3);let k=g(A);M(v,R+0,y,k),M(_,R+2,x,k),M(w,R+4,S,k)}}function M(y,x,S,A){A<0&&y.x===1&&(a[x]=y.x-1),S.x===0&&S.z===0&&(a[x]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ve("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],u=n[s+1]-c,f=(a-c)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new kt:new Z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],a=[],o=new Z,l=new ze;for(let f=0;f<=t;f++){let d=f/t;s[f]=this.getTangentAt(d,new Z)}r[0]=new Z,a[0]=new Z;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),p<=h&&(h=p,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,d))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],f*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,f=h-this.aY;l=u*c-f*p+this.aX,h=u*p+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Do=class extends mr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,p){let u=(a-r)/h-(o-r)/(h+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+p)+(l-o)/p;u*=c,f*=c,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ou=new Z,lu=new Z,yc=new lh,vc=new lh,Mc=new lh,gr=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(lu.subVectors(s[0],s[1]).add(s[0]),h=lu);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=ou),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(h.distanceToSquared(p),f),M=Math.pow(p.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(c),f);M<1e-4&&(M=1),d<1e-4&&(d=M),g<1e-4&&(g=M),yc.initNonuniformCatmullRom(h.x,p.x,u.x,c.x,d,M,g),vc.initNonuniformCatmullRom(h.y,p.y,u.y,c.y,d,M,g),Mc.initNonuniformCatmullRom(h.z,p.z,u.z,c.z,d,M,g)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(h.x,p.x,u.x,c.x,this.tension),vc.initCatmullRom(h.y,p.y,u.y,c.y,this.tension),Mc.initCatmullRom(h.z,p.z,u.z,c.z,this.tension));return n.set(yc.calc(l),vc.calc(l),Mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function ep(i,t){let e=1-i;return e*e*t}function np(i,t){return 2*(1-i)*i*t}function ip(i,t){return i*i*t}function Xr(i,t,e,n){return ep(i,t)+np(i,e)+ip(i,n)}function sp(i,t){let e=1-i;return e*e*e*t}function rp(i,t){let e=1-i;return 3*e*e*i*t}function ap(i,t){return 3*(1-i)*i*i*t}function op(i,t){return i*i*i*t}function qr(i,t,e,n,s){return sp(i,t)+rp(i,e)+ap(i,n)+op(i,s)}var sa=class extends jn{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(t,s.x,r.x,a.x,o.x),qr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends jn{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(t,s.x,r.x,a.x,o.x),qr(t,s.y,r.y,a.y,o.y),qr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends jn{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends jn{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends jn{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(t,s.x,r.x,a.x),Xr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends jn{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(t,s.x,r.x,a.x),Xr(t,s.y,r.y,a.y),Xr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(cu(o,l.x,h.x,c.x,p.x),cu(o,l.y,h.y,c.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},Rc=Object.freeze({__proto__:null,ArcCurve:Do,CatmullRomCurve3:gr,CubicBezierCurve:sa,CubicBezierCurve3:No,EllipseCurve:mr,LineCurve:ra,LineCurve3:Uo,QuadraticBezierCurve:aa,QuadraticBezierCurve3:oa,SplineCurve:la}),Fo=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Rc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Cs=class extends Fo{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ra(this.currentPoint.clone(),new kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new aa(this.currentPoint.clone(),new kt(t,e),new kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new sa(this.currentPoint.clone(),new kt(t,e),new kt(n,s),new kt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new la(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new mr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_r=class extends Cs{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Cs().fromJSON(s))}return this}};function lp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=dp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let c=o,p=l;for(let u=e;u<s;u+=e){let f=i[u],d=i[u+1];f<o&&(o=f),d<l&&(l=d),f>c&&(c=f),d>p&&(p=d)}h=Math.max(c-o,p-l),h=h!==0?32767/h:0}return ca(r,a,e,o,l,h,0),a}function cf(i,t,e,n,s){let r;if(s===wp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hu(a/n|0,i[a],i[a+1],r);return r&&xr(r,r.next)&&(ua(r),r=r.next),r}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xr(e,e.next)||je(e.prev,e,e.next)===0)){if(ua(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ca(i,t,e,n,s,r,a){if(!i)return;!a&&r&&xp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?hp(i,n,s,r):cp(i)){t.push(l.i,i.i,h.i),ua(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=up(Is(i),t),ca(i,t,e,n,s,r,2)):a===2&&fp(i,t,e,n,s,r):ca(Is(i),t,e,n,s,r,1);break}}}function cp(i){let t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=Math.min(s,r,a),p=Math.min(o,l,h),u=Math.max(s,r,a),f=Math.max(o,l,h),d=n.next;for(;d!==t;){if(d.x>=c&&d.x<=u&&d.y>=p&&d.y<=f&&Vr(s,o,r,l,a,h,d.x,d.y)&&je(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function hp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(je(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,p=r.y,u=a.y,f=Math.min(o,l,h),d=Math.min(c,p,u),M=Math.max(o,l,h),g=Math.max(c,p,u),m=Cc(f,d,t,e,n),y=Cc(M,g,t,e,n),x=i.prevZ,S=i.nextZ;for(;x&&x.z>=m&&S&&S.z<=y;){if(x.x>=f&&x.x<=M&&x.y>=d&&x.y<=g&&x!==s&&x!==a&&Vr(o,c,l,p,h,u,x.x,x.y)&&je(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=f&&S.x<=M&&S.y>=d&&S.y<=g&&S!==s&&S!==a&&Vr(o,c,l,p,h,u,S.x,S.y)&&je(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=M&&x.y>=d&&x.y<=g&&x!==s&&x!==a&&Vr(o,c,l,p,h,u,x.x,x.y)&&je(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=M&&S.y>=d&&S.y<=g&&S!==s&&S!==a&&Vr(o,c,l,p,h,u,S.x,S.y)&&je(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function up(i,t){let e=i;do{let n=e.prev,s=e.next.next;!xr(n,s)&&uf(n,e,e.next,s)&&ha(n,s)&&ha(s,n)&&(t.push(n.i,e.i,s.i),ua(e),ua(e.next),e=i=s),e=e.next}while(e!==i);return Is(e)}function fp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mp(a,o)){let l=ff(a,o);a=Is(a,a.next),l=Is(l,l.next),ca(a,t,e,n,s,r,0),ca(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function dp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=cf(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(vp(h))}s.sort(pp);for(let r=0;r<s.length;r++)e=mp(s[r],e);return e}function pp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function mp(i,t){let e=gp(i,t);if(!e)return t;let n=ff(e,i);return Is(n,n.next),Is(e,e.next)}function gp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(xr(i,e))return e;do{if(xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hf(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);ha(e,i)&&(p<c||p===c&&(e.x>a.x||e.x===a.x&&_p(a,e)))&&(a=e,c=p)}e=e.next}while(e!==o);return a}function _p(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function xp(i,t,e,n){let s=i;do s.z===0&&(s.z=Cc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yp(s)}function yp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Cc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Vr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&hf(i,t,e,n,s,r,a,o)}function Mp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sp(i,t)&&(ha(i,t)&&ha(t,i)&&bp(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||xr(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xr(i,t){return i.x===t.x&&i.y===t.y}function uf(i,t,e,n){let s=uo(je(i,t,e)),r=uo(je(i,t,n)),a=uo(je(e,n,i)),o=uo(je(e,n,t));return!!(s!==r&&a!==o||s===0&&ho(i,e,t)||r===0&&ho(i,n,t)||a===0&&ho(e,i,n)||o===0&&ho(e,t,n))}function ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function uo(i){return i>0?1:i<0?-1:0}function Sp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ha(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function bp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ff(i,t){let e=Ic(i.i,i.x,i.y),n=Ic(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hu(i,t,e,n){let s=Ic(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ic(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Pc=class{static triangulate(t,e,n=2){return lp(t,e,n)}},as=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];uu(t),fu(n,t);let a=t.length;e.forEach(uu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,fu(n,e[l]);let o=Pc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ci=class i extends Lo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Rn=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,p=t/o,u=e/l,f=[],d=[],M=[],g=[];for(let m=0;m<c;m++){let y=m*u-a;for(let x=0;x<h;x++){let S=x*p-r;d.push(S,-y,0),M.push(0,0,1),g.push(x/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let x=y+h*m,S=y+h*(m+1),A=y+1+h*(m+1),v=y+1+h*m;f.push(x,S,v),f.push(S,A,v)}this.setIndex(f),this.setAttribute("position",new Me(d,3)),this.setAttribute("normal",new Me(M,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},fa=class i extends $e{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],c=[],p=t,u=(e-t)/s,f=new Z,d=new kt;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=p*Math.cos(m),f.y=p*Math.sin(m),l.push(f.x,f.y,f.z),h.push(0,0,1),d.x=(f.x/e+1)/2,d.y=(f.y/e+1)/2,c.push(d.x,d.y)}p+=u}for(let M=0;M<s;M++){let g=M*(n+1);for(let m=0;m<n;m++){let y=m+g,x=y,S=y+n+1,A=y+n+2,v=y+1;o.push(x,S,v),o.push(S,A,v)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},da=class i extends $e{constructor(t=new _r([new kt(0,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(r,3)),this.setAttribute("uv",new Me(a,2));function h(c){let p=s.length/3,u=c.extractPoints(e),f=u.shape,d=u.holes;as.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=d.length;g<m;g++){let y=d[g];as.isClockWise(y)===!0&&(d[g]=y.reverse())}let M=as.triangulateShape(f,d);for(let g=0,m=d.length;g<m;g++){let y=d[g];f=f.concat(y)}for(let g=0,m=f.length;g<m;g++){let y=f[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,m=M.length;g<m;g++){let y=M[g],x=y[0]+p,S=y[1]+p,A=y[2]+p;n.push(x,S,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ep(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Ep(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var fs=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],p=new Z,u=new Z,f=[],d=[],M=[],g=[];for(let m=0;m<=n;m++){let y=[],x=m/n,S=a+x*o,A=t*Math.cos(S),v=Math.sqrt(t*t-A*A),_=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let V=w/e,R=s+V*r;p.x=-v*Math.cos(R),p.y=A,p.z=v*Math.sin(R),d.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),g.push(V+_,1-x),y.push(h++)}c.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let x=c[m][y+1],S=c[m][y],A=c[m+1][y],v=c[m+1][y+1];(m!==0||a>0)&&f.push(x,S,v),(m!==n-1||l<Math.PI)&&f.push(S,A,v)}this.setIndex(f),this.setAttribute("position",new Me(d,3)),this.setAttribute("normal",new Me(M,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yr=class i extends $e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],p=[],u=new Z,f=new Z,d=new Z;for(let M=0;M<=n;M++){let g=a+M/n*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),h.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),p.push(m/s),p.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=s;g++){let m=(s+1)*M+g-1,y=(s+1)*(M-1)+g-1,x=(s+1)*(M-1)+g,S=(s+1)*M+g;l.push(m,y,S),l.push(y,x,S)}this.setIndex(l),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var pa=class i extends $e{constructor(t=new oa(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Z,l=new Z,h=new kt,c=new Z,p=[],u=[],f=[],d=[];M(),this.setIndex(d),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2));function M(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),y(),m()}function g(x){c=t.getPointAt(x/e,c);let S=a.normals[x],A=a.binormals[x];for(let v=0;v<=s;v++){let _=v/s*Math.PI*2,w=Math.sin(_),V=-Math.cos(_);l.x=V*S.x+w*A.x,l.y=V*S.y+w*A.y,l.z=V*S.z+w*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,p.push(o.x,o.y,o.z)}}function m(){for(let x=1;x<=e;x++)for(let S=1;S<=s;S++){let A=(s+1)*(x-1)+(S-1),v=(s+1)*x+(S-1),_=(s+1)*x+S,w=(s+1)*(x-1)+S;d.push(A,v,w),d.push(v,_,w)}}function y(){for(let x=0;x<=e;x++)for(let S=0;S<=s;S++)h.x=x/e,h.y=S/s,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Rc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(du(s))s.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(du(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ch(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var df={clone:Os,merge:Cn},Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oo=class extends Ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ma=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var cn=class extends Ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bo=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zo=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,o=2*e-n;break;case Tc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:a=t,l=2*n-e;break;case Tc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),M=d*d,g=M*d,m=-u*g+2*u*M-u*d,y=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*d+1,x=(-1-f)*g+(1.5+f)*M+.5*d,S=f*g-f*M;for(let A=0;A!==o;++A)r[A]=m*a[c+A]+y*a[h+A]+x*a[l+A]+S*a[p+A];return r}},Go=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),p=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*p+a[l+u]*c;return r}},Vo=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ho=class extends ds{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,p=this.outTangents;if(!c||!p){let d=(n-e)/(s-e),M=1-d;for(let g=0;g!==o;++g)r[g]=a[h+g]*M+a[l+g]*d;return r}let u=o*2,f=t-1;for(let d=0;d!==o;++d){let M=a[h+d],g=a[l+d],m=f*u+d*2,y=p[m],x=p[m+1],S=t*u+d*2,A=c[S],v=c[S+1],_=Ip(n,e,y,A,s);r[d]=pf(_,M,x,v,g)}return r}};function pf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Cp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ip(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=pf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Cp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fo(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case Ao:e=this.InterpolantFactoryMethodLinear;break;case _o:e=this.InterpolantFactoryMethodSmooth;break;case bc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ve("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fo(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fo(this.settings)&&(mu(this.settings.inTangents,t),mu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ye("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ye("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&yd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){ye("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,f=p+n;for(let d=0;d!==n;++d){let M=e[p+d];if(M!==e[u+d]||M!==e[f+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[p+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Ao;var ps=class extends Qn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Yr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="color";var Xo=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="number";var qo=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)Jn.slerpFlat(r,0,a,h-o,a,h,l);return r}},ga=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Qn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Yr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="vector";var Zo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return h.push(c,p),this},this.removeHandler=function(c){let p=h.indexOf(c);return p!==-1&&h.splice(p,2),this},this.getHandler=function(c){for(let p=0,u=h.length;p<u;p+=2){let f=h[p],d=h[p+1];if(f.global&&(f.lastIndex=0),f.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new Zo,$o=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xa=class extends _a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sc=new ze,gu=new Z,_u=new Z,Jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(gu),_u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_u),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Sc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},po=new Z,mo=new Jn,Mi=new Z,ya=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(po,mo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(po,mo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new Z,xu=new kt,yu=new kt,Nn=class extends ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,xu,yu),e.subVectors(yu,xu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var va=class extends ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lc=class extends Jo{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Lc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var nr=-90,ir=1,vr=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new Nn(nr,ir,t,e);r.layers=this.layers,this.add(r);let a=new Nn(nr,ir,t,e);a.layers=this.layers,this.add(a);let o=new Nn(nr,ir,t,e);o.layers=this.layers,this.add(o);let l=new Nn(nr,ir,t,e);l.layers=this.layers,this.add(l);let h=new Nn(nr,ir,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(p,u,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ko=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hh="\\[\\]\\.:\\/",Pp=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",Lp="[^"+hh.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",uh),Np=/(WCOD+)?/.source.replace("WCOD",Lp),Up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),Op=new RegExp("^"+Dp+Np+Up+Fp+"$"),Bp=["material","materials","bones","map"],go=["__proto__","constructor","prototype"],Dc=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pp,"")}static parseTrackName(t){let e=Op.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(go.includes(n)||go.includes(e.objectIndex)||go.includes(s)||go.includes(r)){ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Dc;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iy=new Float32Array(1);var vu=new ze,Sa=class{constructor(t,e,n=0,s=1/0){this.ray=new cs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vu),this}intersectObject(t,e=!0,n=[]){return Nc(t,this,n,e),n.sort(Mu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nc(t[s],this,n,e);return n.sort(Mu),n}};function Mu(i,t){return i.distance-t.distance}function Nc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nc(r[a],t,e,!0)}}var Mr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Uc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ba=class extends fi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function fh(i,t,e,n){let s=zp(n);switch(e){case Qc:return i*t;case il:return i*t/s.components*s.byteLength;case sl:return i*t/s.components*s.byteLength;case vs:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case th:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case fl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:case Pa:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(i){switch(i){case kn:case $c:return{byteLength:1,components:1};case wr:case Jc:case pi:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case di:case tl:case Bn:return{byteLength:4,components:1};case Kc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Of(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qp(i){let t=new WeakMap;function e(l,h){let c=l.array,p=l.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,p),l.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,c){let p=h.array,u=h.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,p);else{u.sort(s);let f=0;for(let d=1;d<u.length;d++){let M=u[f],g=u[d];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,M=u.length;d<M;d++){let g=u[d];i.bufferSubData(c,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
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
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gm=`#define PI 3.141592653589793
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
} // validated`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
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
}`,Nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bm=`#ifdef USE_ANISOTROPY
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
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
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
#endif`,Wm=`uniform sampler2D dfgLUT;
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
}`,Xm=`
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n0=`#if defined( USE_POINTS_UV )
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
#endif`,i0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a0=`#if defined( USE_MORPHCOLORS )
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
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m0=`#ifdef USE_NORMALMAP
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
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P0=`float getShadowMask() {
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
}`,L0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`uniform float backgroundBlurriness;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`#include <common>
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
}`,Q0=`#if DEPTH_PACKING == 3200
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
}`,tg=`#define DISTANCE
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
}`,eg=`#define DISTANCE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`uniform float scale;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,og=`uniform vec3 diffuse;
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
}`,lg=`#define LAMBERT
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
}`,cg=`#define LAMBERT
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
}`,hg=`#define MATCAP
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
}`,ug=`#define MATCAP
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
}`,fg=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,pg=`#define PHONG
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
}`,mg=`#define PHONG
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
}`,gg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
}`,xg=`#define TOON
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
}`,yg=`#define TOON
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
}`,vg=`uniform float size;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,bg=`uniform vec3 color;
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
}`,wg=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:Yp,alphahash_pars_fragment:Zp,alphamap_fragment:$p,alphamap_pars_fragment:Jp,alphatest_fragment:Kp,alphatest_pars_fragment:jp,aomap_fragment:Qp,aomap_pars_fragment:tm,batching_pars_vertex:em,batching_vertex:nm,begin_vertex:im,beginnormal_vertex:sm,bsdfs:rm,iridescence_fragment:am,bumpmap_pars_fragment:om,clipping_planes_fragment:lm,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:hm,clipping_planes_vertex:um,color_fragment:fm,color_pars_fragment:dm,color_pars_vertex:pm,color_vertex:mm,common:gm,defaultnormal_vertex:_m,displacementmap_pars_vertex:xm,displacementmap_vertex:ym,emissivemap_fragment:vm,emissivemap_pars_fragment:Mm,colorspace_fragment:Sm,colorspace_pars_fragment:bm,envmap_fragment:wm,envmap_common_pars_fragment:Em,envmap_pars_fragment:Tm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Bm,envmap_vertex:Rm,fog_vertex:Cm,fog_pars_vertex:Im,fog_fragment:Pm,fog_pars_fragment:Lm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Fm,lights_pars_begin:Om,lights_toon_fragment:zm,lights_toon_pars_fragment:km,lights_phong_fragment:Gm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:Ym,lightprobes_pars_fragment:Zm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:jm,map_fragment:Qm,map_pars_fragment:t0,map_particle_fragment:e0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:s0,morphinstance_vertex:r0,morphcolor_vertex:a0,morphnormal_vertex:o0,morphtarget_pars_vertex:l0,morphtarget_vertex:c0,normal_fragment_begin:h0,normal_fragment_maps:u0,normal_pars_fragment:f0,normal_pars_vertex:d0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:y0,opaque_fragment:v0,packing:M0,premultiplied_alpha_fragment:S0,project_vertex:b0,dithering_fragment:w0,dithering_pars_fragment:E0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:R0,shadowmap_pars_vertex:C0,shadowmap_vertex:I0,shadowmask_pars_fragment:P0,skinbase_vertex:L0,skinning_pars_vertex:D0,skinning_vertex:N0,skinnormal_vertex:U0,specularmap_fragment:F0,specularmap_pars_fragment:O0,tonemapping_fragment:B0,tonemapping_pars_fragment:z0,transmission_fragment:k0,transmission_pars_fragment:G0,uv_pars_fragment:V0,uv_pars_vertex:H0,uv_vertex:W0,worldpos_vertex:X0,background_vert:q0,background_frag:Y0,backgroundCube_vert:Z0,backgroundCube_frag:$0,cube_vert:J0,cube_frag:K0,depth_vert:j0,depth_frag:Q0,distance_vert:tg,distance_frag:eg,equirect_vert:ng,equirect_frag:ig,linedashed_vert:sg,linedashed_frag:rg,meshbasic_vert:ag,meshbasic_frag:og,meshlambert_vert:lg,meshlambert_frag:cg,meshmatcap_vert:hg,meshmatcap_frag:ug,meshnormal_vert:fg,meshnormal_frag:dg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:_g,meshtoon_vert:xg,meshtoon_frag:yg,points_vert:vg,points_frag:Mg,shadow_vert:Sg,shadow_frag:bg,sprite_vert:wg,sprite_frag:Eg},Oa=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ls});r.uniforms.tEquirect.value=e;let a=new ee(s,r),o=e.minFilter;return e.minFilter===Ns&&(e.minFilter=Un),new vr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vr(1,10,null),this._boxMesh=new ee(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yi||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gl(i,t,e){return new Oa(i,{minFilter:Ns,generateMipmaps:t,type:pi,colorSpace:Zr,depthBuffer:e})}function Ar(i,t,e){return new Ii({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:mn,blending:Ls,depthTest:!1,depthWrite:!1})}function gf(i){return Ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(i){return Ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tg=256,xf=256,Ag=512,mh=class{constructor(t){this._cubeMapGenerator=new kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Na(6/r),16),Tg),o=Math.min(2*a,xf),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Gl(a,!1,!1),n.texture.minFilter=Un);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Rg());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yi||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Na(s),xf),Ag);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Rg(){return Ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var jt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Ui={basic:{uniforms:Cn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Cn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Cn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Cn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Cn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new re(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Cn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Cn([jt.points,jt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Cn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Cn([jt.common,jt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Cn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Cn([jt.sprite,jt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Cn([jt.common,jt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Cn([jt.lights,jt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Ui.physical={uniforms:Cn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Bl={r:0,b:0,g:0},Cg=new ze,Bf=new Se;Bf.set(-1,0,0,0,1,0,0,0,1);function Ig(i,t,e,n,s,r){let a=new re(0),o=s===!0?0:1,l,h,c=null,p=0,u=null,f=new WeakMap,d=null;function M(A){let v=A.isScene===!0?A.background:null;if(v&&v.isTexture){let _=v.mapping;(_===Yi||_===ys||_===Ea||_===Ta)&&A.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(A):v=t.get(v)}return v}function g(A){let v=A.background,_=f.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(A,_));let w=A.backgroundBlurriness;if(_.texture!==v||_.version!==v.pmremVersion||_.blurriness!==w){let V=v.image;if(!(V&&(v.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;d===null&&(d=new mh(i)),_.renderTarget=d.fromTexture(v,w,_.renderTarget),_.texture!==v&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),v.addEventListener("dispose",_.onTextureDispose),_.texture=v),_.version=v.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function m(A){let v=!1,_=M(A);_===null?x(a,o):_&&_.isColor&&(x(_,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,v){let _=M(v);_&&_.isCubeTexture?(h===void 0&&(h=new ee(new Sn(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Os(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,V,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Bf),h.material.toneMapped=Le.getTransfer(_.colorSpace)!==Be,(c!==_||p!==_.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,c=_,p=_.version,u=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ee(new Rn(2,2),new Ii({name:"BackgroundMaterial",uniforms:Os(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Le.getTransfer(_.colorSpace)!==Be,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||p!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=_,p=_.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function x(A,v){A.getRGB(Bl,ch(i)),e.buffers.color.setClear(Bl.r,Bl.g,Bl.b,v,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),o=v,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,x(a,o)},render:m,addToRenderList:y,dispose:S}}function Pg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(k,N,E,L,F){let X=!1,D=p(k,L,E,N);r!==D&&(r=D,h(r.object)),X=f(k,L,E,F),X&&d(k,L,E,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(k,N,E,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function h(k){return i.bindVertexArray(k)}function c(k){return i.deleteVertexArray(k)}function p(k,N,E,L){let F=L.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let D=k.isInstancedMesh===!0?k.id:0,$=X[D];$===void 0&&($={},X[D]=$);let O=$[E.id];O===void 0&&(O={},$[E.id]=O);let H=O[F];return H===void 0&&(H=u(l()),O[F]=H),H}function u(k){let N=[],E=[],L=[];for(let F=0;F<e;F++)N[F]=0,E[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:E,attributeDivisors:L,object:k,attributes:{},index:null}}function f(k,N,E,L){let F=r.attributes,X=N.attributes,D=0,$=E.getAttributes();for(let O in $)if($[O].location>=0){let nt=F[O],j=X[O];if(j===void 0&&(O==="instanceMatrix"&&k.instanceMatrix&&(j=k.instanceMatrix),O==="instanceColor"&&k.instanceColor&&(j=k.instanceColor)),nt===void 0||nt.attribute!==j||j&&nt.data!==j.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function d(k,N,E,L){let F={},X=N.attributes,D=0,$=E.getAttributes();for(let O in $)if($[O].location>=0){let nt=X[O];nt===void 0&&(O==="instanceMatrix"&&k.instanceMatrix&&(nt=k.instanceMatrix),O==="instanceColor"&&k.instanceColor&&(nt=k.instanceColor));let j={};j.attribute=nt,nt&&nt.data&&(j.data=nt.data),F[O]=j,D++}r.attributes=F,r.attributesNum=D,r.index=L}function M(){let k=r.newAttributes;for(let N=0,E=k.length;N<E;N++)k[N]=0}function g(k){m(k,0)}function m(k,N){let E=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;E[k]=1,L[k]===0&&(i.enableVertexAttribArray(k),L[k]=1),F[k]!==N&&(i.vertexAttribDivisor(k,N),F[k]=N)}function y(){let k=r.newAttributes,N=r.enabledAttributes;for(let E=0,L=N.length;E<L;E++)N[E]!==k[E]&&(i.disableVertexAttribArray(E),N[E]=0)}function x(k,N,E,L,F,X,D){D===!0?i.vertexAttribIPointer(k,N,E,F,X):i.vertexAttribPointer(k,N,E,L,F,X)}function S(k,N,E,L){M();let F=L.attributes,X=E.getAttributes(),D=N.defaultAttributeValues;for(let $ in X){let O=X[$];if(O.location>=0){let H=F[$];if(H===void 0&&($==="instanceMatrix"&&k.instanceMatrix&&(H=k.instanceMatrix),$==="instanceColor"&&k.instanceColor&&(H=k.instanceColor)),H!==void 0){let nt=H.normalized,j=H.itemSize,tt=t.get(H);if(tt===void 0)continue;let q=tt.buffer,K=tt.type,ht=tt.bytesPerElement,ut=K===i.INT||K===i.UNSIGNED_INT||H.gpuType===tl;if(H.isInterleavedBufferAttribute){let rt=H.data,Ht=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,et=H.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let W=0;W<O.locationSize;W++)m(O.location+W,rt.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let W=0;W<O.locationSize;W++)g(O.location+W);i.bindBuffer(i.ARRAY_BUFFER,q);for(let W=0;W<O.locationSize;W++)x(O.location+W,j/O.locationSize,K,nt,Ht*ht,(et+j/O.locationSize*W)*ht,ut)}else{if(H.isInstancedBufferAttribute){for(let rt=0;rt<O.locationSize;rt++)m(O.location+rt,H.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let rt=0;rt<O.locationSize;rt++)g(O.location+rt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let rt=0;rt<O.locationSize;rt++)x(O.location+rt,j/O.locationSize,K,nt,j*ht,j/O.locationSize*rt*ht,ut)}}else if(D!==void 0){let nt=D[$];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(O.location,nt);break;case 3:i.vertexAttrib3fv(O.location,nt);break;case 4:i.vertexAttrib4fv(O.location,nt);break;default:i.vertexAttrib1fv(O.location,nt)}}}}y()}function A(){V();for(let k in n){let N=n[k];for(let E in N){let L=N[E];for(let F in L){let X=L[F];for(let D in X)c(X[D].object),delete X[D];delete L[F]}}delete n[k]}}function v(k){if(n[k.id]===void 0)return;let N=n[k.id];for(let E in N){let L=N[E];for(let F in L){let X=L[F];for(let D in X)c(X[D].object),delete X[D];delete L[F]}}delete n[k.id]}function _(k){for(let N in n){let E=n[N];for(let L in E){let F=E[L];if(F[k.id]===void 0)continue;let X=F[k.id];for(let D in X)c(X[D].object),delete X[D];delete F[k.id]}}}function w(k){for(let N in n){let E=n[N],L=k.isInstancedMesh===!0?k.id:0,F=E[L];if(F!==void 0){for(let X in F){let D=F[X];for(let $ in D)c(D[$].object),delete D[$];delete F[X]}delete E[L],Object.keys(E).length===0&&delete n[N]}}}function V(){R(),a=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function Lg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let u=0;for(let f=0;f<c;f++)u+=h[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==mi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==kn&&_!==Bn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(ve("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:d,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:S,maxSamples:A,samples:v}}function Ng(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Zn,o=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||n!==0||s;return s=u,n=p.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=c(p,u,0)},this.setState=function(p,u,f){let d=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,m=i.get(p);if(!s||d===null||d.length===0||r&&!g)r?c(null):h();else{let y=r?0:n,x=y*4,S=m.clippingState||null;l.value=S,S=c(d,u,x,f);for(let A=0;A!==x;++A)S[A]=e[A];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(p,u,f,d){let M=p!==null?p.length:0,g=null;if(M!==0){if(g=l.value,d!==!0||g===null){let m=f+M*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,S=f;x!==M;++x,S+=4)a.copy(p[x]).applyMatrix4(y,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var yf=256,Ug=3,Fg=20,zf=256,kf=16,Og=3,Bg=new Z,zg=new re,Tr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Bg}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(zg));let g=new vr(n,s,c);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=d,t.background=M,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yf,Na(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===ys?this._setSize(t.image.length===0?yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gl(t,!1,!1),n=Math.log2(t)-Ug;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kg(),this._integrationMaterial=Gg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Og)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function kg(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zf}u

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
	`)}function Gg(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function Vg(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fg}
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
	`)}function Hg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ea||f===Ta)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let M=new Oa(d.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",h),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,d=f===Ea||f===Ta,M=f===Yi||f===ys;if(d||M){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Tr(i)),g=d?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return d&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new Tr(i)),g=d?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",c),g.texture):null}}}return u}function o(u,f){return f===Ea?u.mapping=Yi:f===Ta&&(u.mapping=ys),u}function l(u){let f=0,d=6;for(let M=0;M<d;M++)u[M]!==void 0&&f++;return f===d}function h(u){let f=u.target;f.removeEventListener("dispose",h);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Wg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&bi("WebGLRenderer: "+n+" extension not supported."),s}}}function Xg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let M=r.get(d);M&&(t.remove(M),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function h(d,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function c(d){let M=d.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function p(d){let M=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let y=M!==null?M.count:g.count-1,x=g.count>=65535?dr:fr,S=new x(Math.ceil(y/3)*6,1),A=S.array;if(M!==null){let _=M.array;m=M.version;for(let w=0,V=0;w<y;w+=3){let R=_[w+0],k=_[w+1],N=_[w+2];A[V++]=R,A[V++]=k,A[V++]=k,A[V++]=N,A[V++]=N,A[V++]=R}}else{m=g.version;for(let _=0,w=0;_<y;_+=3){let V=_+0,R=_+1,k=_+2;A[w++]=V,A[w++]=R,A[w++]=R,A[w++]=k,A[w++]=k,A[w++]=V}}S.version=m;let v=r.get(d);v&&t.remove(v),r.set(d,S)}function u(d){let M=r.get(d);if(M){let g=d.index;g!==null&&M.version<g.version&&p(d)}else p(d);return r.get(d)}function f(){for(let d in s){let M=s[d].deref();M!==void 0&&l(M)}}return{get:h,update:c,getWireframeAttribute:u,dispose:f}}function qg(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function h(p,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,p*a,f),e.update(u,n,f))}function c(p,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,f);let M=0;for(let g=0;g<f;g++)M+=u[g];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zg(i,t,e){let n=new WeakMap,s=new We;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==p){let V=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",V)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;f===!0&&(x=1),d===!0&&(x=2),M===!0&&(x=3);let S=o.attributes.position.count*x,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let v=new Float32Array(S*A*4*p),_=new Kr(v,S,A,p);_.type=Bn,_.needsUpdate=!0;let w=x*4;for(let R=0;R<p;R++){let k=g[R],N=m[R],E=y[R],L=S*A*4*R;for(let F=0;F<k.count;F++){let X=F*w;f===!0&&(s.fromBufferAttribute(k,F),v[L+X+0]=s.x,v[L+X+1]=s.y,v[L+X+2]=s.z,v[L+X+3]=0),d===!0&&(s.fromBufferAttribute(N,F),v[L+X+4]=s.x,v[L+X+5]=s.y,v[L+X+6]=s.z,v[L+X+7]=0),M===!0&&(s.fromBufferAttribute(E,F),v[L+X+8]=s.x,v[L+X+9]=s.y,v[L+X+10]=s.z,v[L+X+11]=E.itemSize===4?s.w:1)}}u={count:p,texture:_,size:new kt(S,A)},n.set(o,u),o.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<h.length;M++)f+=h[M];let d=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $g(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,p=h.geometry,u=t.get(h,p);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var Jg={[Gc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[wa]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function Kg(i,t,e,n,s,r){let a=new Kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new $e;c.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Me([0,2,0,0,2,0],2));let p=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ee(c,p),f=new va(-1,1,1,-1,0,1),d=null,M=null,g=!1,m,y=null,x=[],S=!1,A=performance.now();this.setSize=function(v,_){a.setSize(v,_),o!==null&&o.setSize(v,_),l!==null&&l.setSize(v,_);for(let w=0;w<x.length;w++){let V=x[w];V.setSize&&V.setSize(v,_)}},this.setEffects=function(v){x=v,S=x.length>0&&x[0].isRenderPass===!0;let _=a.width,w=a.height;x.length>0&&o===null&&(o=new Kn(_,w,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new Kn(_,w,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let V=s===!0&&x.some(R=>R.needsDepthTexture===!0);V!==(a.depthTexture!==null)&&(V===!0&&h===null&&(h=new qi(_,w),r===!0&&(h.format=Di,h.type=Us)),a.dispose(),a.depthTexture=V?h:null,a.resolveDepthBuffer=V,a.storeMultisampledDepthBuffer=V);for(let R=0;R<x.length;R++){let k=x[R];k.setSize&&k.setSize(_,w),V&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(h)}},this.begin=function(v,_){if(g||v.toneMapping===Li&&x.length===0)return!1;if(y=_,_!==null){let w=_.width,V=_.height;(a.width!==w||a.height!==V)&&this.setSize(w,V)}return S===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Li,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=m,g=!0;let _=performance.now(),w=(_-A)/1e3;A=_;let V=a,R=o;for(let k=0;k<x.length;k++){let N=x[k];N.enabled!==!1&&(N.render(v,R,V,w),N.needsSwap!==!1&&(V=R,R=R===o?l:o))}if(d!==v.outputColorSpace||M!==v.toneMapping){d=v.outputColorSpace,M=v.toneMapping,p.defines={},Le.getTransfer(d)===Be&&(p.defines.SRGB_TRANSFER="");let k=Jg[M];k&&(p.defines[k]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=V.texture,v.setRenderTarget(y),v.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),p.dispose()}}var Gf=new Fn,Vf=new qi(1,1),Hf=new na(1),Wf=new Kr,Xf=new Io,qf=new ea,vf=[],Mf=[],Sf=new Float32Array(16),bf=new Float32Array(9),wf=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hl(i,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;wf.set(n),i.uniformMatrix2fv(this.addr,!1,wf),_n(e,n)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),_n(e,n)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Sf.set(n),i.uniformMatrix4fv(this.addr,!1,Sf),_n(e,n)}}function r_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function Wl(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wl(Vf):r=Gf,e.setTexture2D(t||r,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xf,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wl(Hf):r=qf,e.setTextureCube(t||r,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wf,s)}function __(i){switch(i){case 5126:return jg;case 35664:return Qg;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function x_(i,t){i.uniform1fv(this.addr,t)}function y_(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function v_(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function M_(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function S_(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function b_(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w_(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E_(i,t){i.uniform1iv(this.addr,t)}function T_(i,t){i.uniform2iv(this.addr,t)}function A_(i,t){i.uniform3iv(this.addr,t)}function R_(i,t){i.uniform4iv(this.addr,t)}function C_(i,t){i.uniform1uiv(this.addr,t)}function I_(i,t){i.uniform2uiv(this.addr,t)}function P_(i,t){i.uniform3uiv(this.addr,t)}function L_(i,t){i.uniform4uiv(this.addr,t)}function D_(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wl(Vf):a=Gf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function N_(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xf,r[a])}function U_(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wl(Hf):a=qf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function F_(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wf,r[a])}function O_(i){switch(i){case 5126:return x_;case 35664:return y_;case 35665:return v_;case 35666:return M_;case 35674:return S_;case 35675:return b_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return I_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}var gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=__(e.type)}},_h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O_(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function Ef(i,t){i.seq.push(t),i.map[t.id]=t}function B_(i,t,e){let n=i.name,s=n.length;for(dh.lastIndex=0;;){let r=dh.exec(n),a=dh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Ef(e,h===void 0?new gh(o,i,t):new _h(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new xh(o),Ef(e,p)),e=p}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);B_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var z_=37297,k_=0;function G_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Af=new Se;function V_(i){Le._getMatrix(Af,Le.workingColorSpace,i);let t=`mat3( ${Af.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+G_(i.getShaderSource(t),o)}else return r}function H_(i,t){let e=V_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W_={[Gc]:"Linear",[Vc]:"Reinhard",[Hc]:"Cineon",[wa]:"ACESFilmic",[Xc]:"AgX",[qc]:"Neutral",[Wc]:"Custom"};function X_(i,t){let e=W_[t];return e===void 0?(ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zl=new Z;function q_(){Le.getLuminanceCoefficients(zl);let i=zl.x.toFixed(4),t=zl.y.toFixed(4),e=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function Z_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Fa(i){return i!==""}function Cf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function If(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(J_,K_)}function K_(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yh(e)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(i){return i.replace(j_,Q_)}function Q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var tx={[Ps]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function ex(i){return tx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nx={[ys]:"ENVMAP_MODE_REFRACTION"};function ix(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":nx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sx={[jo]:"ENVMAP_BLENDING_MULTIPLY",[Hu]:"ENVMAP_BLENDING_MIX",[Wu]:"ENVMAP_BLENDING_ADD"};function rx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sx[i.combine]||"ENVMAP_BLENDING_NONE"}function ax(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ex(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=ix(e),p=rx(e),u=Y_(e),f=Z_(r),d=s.createProgram(),M,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fa).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fa).join(`
`),g.length>0&&(g+=`
`)):(M=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),g=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Li?X_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,H_("linearToOutputTexel",e.outputColorSpace),q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),a=yh(a),a=Cf(a,e),a=If(a,e),o=yh(o),o=Cf(o,e),o=If(o,e),a=Pf(a),o=Pf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+M+a,x=m+g+o,S=Tf(s,s.VERTEX_SHADER,y),A=Tf(s,s.FRAGMENT_SHADER,x);s.attachShader(d,S),s.attachShader(d,A),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function v(R){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(S)||"",E=s.getShaderInfoLog(A)||"",L=k.trim(),F=N.trim(),X=E.trim(),D=!0,$=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,S,A);else{let O=Rf(s,S,"vertex"),H=Rf(s,A,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+O+`
`+H)}else L!==""?ve("WebGLProgram: Program Info Log:",L):(F===""||X==="")&&($=!1);$&&(R.diagnostics={runnable:D,programLog:L,vertexShader:{log:F,prefix:M},fragmentShader:{log:X,prefix:g}})}s.deleteShader(S),s.deleteShader(A),_=new Er(s,d),w=$_(s,d)}let _;this.getUniforms=function(){return _===void 0&&v(this),_};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let V=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(d,z_)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=A,this}var ox=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mh(t),e.set(t,n)),n}},Mh=class{constructor(t){this.id=ox++,this.code=t,this.usedTimes=0}};function lx(i){return i===vs||i===Pa||i===La}function cx(i,t,e,n,s,r){let a=new hr,o=new vh,l=new Set,h=[],c=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,w,V,R,k,N){let E=R.fog,L=k.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||F,X),$=u[_.type],O=n.precision;_.precision!==null&&(O=n.getMaxPrecision(_.precision),O!==_.precision&&ve("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let H=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=H!==void 0?H.length:0,j=0;L.morphAttributes.position!==void 0&&(j=1),L.morphAttributes.normal!==void 0&&(j=2),L.morphAttributes.color!==void 0&&(j=3);let tt,q,K,ht;if($){let ft=Ui[$];tt=ft.vertexShader,q=ft.fragmentShader}else{tt=_.vertexShader,q=_.fragmentShader;let ft=o.getVertexShaderStage(_),Bt=o.getFragmentShaderStage(_);o.update(_,ft,Bt),K=ft.id,ht=Bt.id}let ut=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),Ht=k.isInstancedMesh===!0,et=k.isBatchedMesh===!0,W=!!_.map,st=!!_.matcap,_t=!!D,xt=_t&&D.isPMREMTexture===!0,Gt=!!_.aoMap,Wt=!!_.lightMap,ne=!!_.bumpMap&&_.wireframe===!1,te=!!_.normalMap,xe=!!_.displacementMap,we=!!_.emissiveMap,ue=!!_.metalnessMap,de=!!_.roughnessMap,St=_.anisotropy>0,U=_.clearcoat>0,Ot=_.diffuseRoughness>0,At=_.dispersion>0,Nt=_.retroreflectivity>0,mt=_.iridescence>0,Zt=_.sheen>0,gt=_.transmission>0,Ct=St&&!!_.anisotropyMap,C=U&&!!_.clearcoatMap,b=U&&!!_.clearcoatNormalMap,J=U&&!!_.clearcoatRoughnessMap,Mt=Ot&&!!_.diffuseRoughnessMap,yt=mt&&!!_.iridescenceMap,Lt=mt&&!!_.iridescenceThicknessMap,wt=Zt&&!!_.sheenColorMap,ct=Zt&&!!_.sheenRoughnessMap,ot=!!_.specularMap,Ft=!!_.specularColorMap,Xt=!!_.specularIntensityMap,G=gt&&!!_.transmissionMap,dt=gt&&!!_.thicknessMap,Rt=!!_.gradientMap,Ut=!!_.alphaMap,zt=_.alphaTest>0,Yt=!!_.alphaHash,P=!!_.extensions,B=Li;_.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(B=i.toneMapping);let Q=xt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,bt={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:tt,fragmentShader:q,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:ht,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:et,batchingColor:et&&k._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&k.instanceColor!==null,instancingMorph:Ht&&k.morphTexture!==null,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:W,matcap:st,envMap:_t,envMapMode:_t&&D.mapping,envMapPMREM:xt,envMapMaxLod:xt?Q.length-1:null,envMapSize:xt?Q[0].width:null,aoMap:Gt,lightMap:Wt,bumpMap:ne,normalMap:te,displacementMap:xe,emissiveMap:we,normalMapObjectSpace:te&&_.normalMapType===Yu,normalMapTangentSpace:te&&_.normalMapType===Da,packedNormalMap:te&&_.normalMapType===Da&&lx(_.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:St,anisotropyMap:Ct,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:J,diffuseRoughness:Ot,diffuseRoughnessMap:Mt,dispersion:At,retroreflection:Nt,iridescence:mt,iridescenceMap:yt,iridescenceThicknessMap:Lt,sheen:Zt,sheenColorMap:wt,sheenRoughnessMap:ct,specularMap:ot,specularColorMap:Ft,specularIntensityMap:Xt,transmission:gt,transmissionMap:G,thicknessMap:dt,gradientMap:Rt,opaque:_.transparent===!1&&_.blending===br&&_.alphaToCoverage===!1,alphaMap:Ut,alphaTest:zt,alphaHash:Yt,combine:_.combine,mapUv:W&&f(_.map.channel),aoMapUv:Gt&&f(_.aoMap.channel),lightMapUv:Wt&&f(_.lightMap.channel),bumpMapUv:ne&&f(_.bumpMap.channel),normalMapUv:te&&f(_.normalMap.channel),displacementMapUv:xe&&f(_.displacementMap.channel),emissiveMapUv:we&&f(_.emissiveMap.channel),metalnessMapUv:ue&&f(_.metalnessMap.channel),roughnessMapUv:de&&f(_.roughnessMap.channel),anisotropyMapUv:Ct&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ct&&f(_.sheenRoughnessMap.channel),specularMapUv:ot&&f(_.specularMap.channel),specularColorMapUv:Ft&&f(_.specularColorMap.channel),specularIntensityMapUv:Xt&&f(_.specularIntensityMap.channel),transmissionMapUv:G&&f(_.transmissionMap.channel),thicknessMapUv:dt&&f(_.thicknessMap.channel),alphaMapUv:Ut&&f(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(te||St),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!L.attributes.uv&&(W||Ut),fog:!!E,useFog:_.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:rt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:j,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:B,decodeVideoTexture:W&&_.map.isVideoTexture===!0&&Le.getTransfer(_.map.colorSpace)===Be,decodeVideoTextureEmissive:we&&_.emissiveMap.isVideoTexture===!0&&Le.getTransfer(_.emissiveMap.colorSpace)===Be,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Je,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:P&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(P&&_.extensions.multiDraw===!0||et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function M(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let V in _.defines)w.push(V),w.push(_.defines[V]);return _.isRawShaderMaterial===!1&&(g(w,_),m(w,_)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let w=u[_.type],V;if(w){let R=Ui[w];V=df.clone(R.uniforms)}else V=_.uniforms;return V}function x(_,w){let V=c.get(w);return V!==void 0?++V.usedTimes:(V=new ax(i,w,_,s),h.push(V),c.set(w,V)),V}function S(_){if(--_.usedTimes===0){let w=h.indexOf(_);h[w]=h[h.length-1],h.pop(),c.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function v(){o.dispose()}return{getParameters:d,getProgramCacheKey:M,getUniforms:y,acquireProgram:x,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:v}}function hx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ux(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Df(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,d,M,g,m){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:d,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:m},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=d,y.materialVariant=a(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=g,y.group=m),t++,y}function l(u,f,d,M,g,m,y){y.reversedDepth===!0&&(g=-g);let x=o(u,f,d,M,g,m);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):e.push(x)}function h(u,f,d,M,g,m){let y=o(u,f,d,M,g,m);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function c(u,f){e.length>1&&e.sort(u||ux),n.length>1&&n.sort(f||Df),s.length>1&&s.sort(f||Df)}function p(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:p,sort:c}}function fx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Nf,i.set(n,[a])):s>=r.length?(a=new Nf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new re};break;case"SpotLight":e={position:new Z,direction:new Z,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function px(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var mx=0;function gx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _x(i){let t=new dx,e=px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new ze,a=new ze;function o(h){let c=0,p=0,u=0,f=0,d=0,M=0,g=0,m=0,y=0,x=0,S=0,A=0,v=0,_=0,w=0,V=0;h.sort(gx);for(let k=0,N=h.length;k<N;k++){let E=h[k],L=E.color,F=E.intensity,X=E.distance,D=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===vs?D=E.shadow.map.texture:D=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)c+=L.r*F,p+=L.g*F,u+=L.b*F;else if(E.isSunLight){let $=t.get(E);if($.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,H=e.get(E);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[d]=H,n.sunShadowMap[d]=D;let nt=O.getViewportCount();for(let j=0;j<nt;j++)n.sunShadowMatrix[M+j]=O.getMatrix(j),n.sunShadowCascade[M+j]=O._cascadeData[j];M+=nt,d++}n.sun[f]=$,f++}else if(E.isDirectionalLight){let $=t.get(E);if($.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,H=e.get(E);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,n.directionalShadow[g]=H,n.directionalShadowMap[g]=D,n.directionalShadowMatrix[g]=E.shadow.matrix,A++}n.directional[g]=$,g++}else if(E.isSpotLight){let $=t.get(E);$.position.setFromMatrixPosition(E.matrixWorld),$.color.copy(L).multiplyScalar(F),$.distance=X,$.coneCos=Math.cos(E.angle),$.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),$.decay=E.decay,n.spot[y]=$;let O=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,O.updateMatrices(E),E.castShadow&&V++),n.spotLightMatrix[y]=O.matrix,E.castShadow){let H=e.get(E);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=D,_++}y++}else if(E.isRectAreaLight){let $=t.get(E);$.color.copy(L).multiplyScalar(F),$.halfWidth.set(E.width*.5,0,0),$.halfHeight.set(0,E.height*.5,0),n.rectArea[x]=$,x++}else if(E.isPointLight){let $=t.get(E);if($.color.copy(E.color).multiplyScalar(E.intensity),$.distance=E.distance,$.decay=E.decay,E.castShadow){let O=E.shadow,H=e.get(E);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,H.shadowCameraNear=O.camera.near,H.shadowCameraFar=O.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=E.shadow.matrix,v++}n.point[m]=$,m++}else if(E.isHemisphereLight){let $=t.get(E);$.skyColor.copy(E.color).multiplyScalar(F),$.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[S]=$,S++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=p,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==x||R.hemiLength!==S||R.numSunShadows!==d||R.numDirectionalShadows!==A||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=x,n.point.length=m,n.hemi.length=S,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-V,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=V,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=y,R.rectAreaLength=x,R.hemiLength=S,R.numSunShadows=d,R.numDirectionalShadows=A,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=w,n.version=mx++)}function l(h,c){let p=0,u=0,f=0,d=0,M=0,g=0,m=c.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let S=h[y];if(S.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),p++}else if(S.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(S.isSpotLight){let A=n.spot[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Uf(i){let t=new _x(i),e=[],n=[],s=[];function r(p){c.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function h(p){t.setupView(e,p)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function xx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Uf(i),t.set(s,[o])):r>=a.length?(o=new Uf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`,Mx=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Sx=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Ff=new ze,Ua=new Z,ph=new Z;function bx(i,t,e){let n=new hs,s=new kt,r=new kt,a=new We,o=new Bo,l=new zo,h={},c=e.maxTextureSize,p={[xs]:mn,[mn]:xs,[Je]:Je},u=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:yx,fragmentShader:vx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let d=new $e;d.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ee(d,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let m=this.type;this.render=function(v,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===wu&&(ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let V=i.getRenderTarget(),R=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ls),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let E=m!==this.type;E&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=v.length;L<F;L++){let X=v[L],D=X.shadow;if(D===void 0){ve("WebGLShadowMap:",X,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let $=D.getFrameExtents();s.multiply($),r.copy(D.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/$.x),s.x=r.x*$.x,D.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/$.y),s.y=r.y*$.y,D.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=O,D.map===null||E===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Sr){if(X.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Kn(s.x,s.y,{format:vs,type:pi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),D.map.texture.name=X.name+".shadowMap",D.map.depthTexture=new qi(s.x,s.y,Bn),D.map.depthTexture.name=X.name+".shadowMapDepth",D.map.depthTexture.format=wi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Qe,D.map.depthTexture.magFilter=Qe}else X.isPointLight?(D.map=new Oa(s.x),D.map.depthTexture=new na(s.x,di)):(D.map=new Kn(s.x,s.y),D.map.depthTexture=new qi(s.x,s.y,di)),D.map.depthTexture.name=X.name+".shadowMap",D.map.depthTexture.format=wi,this.type===Ps?(D.map.depthTexture.compareFunction=O?nh:eh,D.map.depthTexture.minFilter=Un,D.map.depthTexture.magFilter=Un):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Qe,D.map.depthTexture.magFilter=Qe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let H=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();X.isPointLight!==!0&&D.updateMatrices(X,w);let nt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let j=0;j<H;j++){let tt=D.getCamera(j);if(X.isPointLight){let q=D.camera,K=D.matrix,ht=X.distance||q.far;ht!==q.far&&(q.far=ht,q.updateProjectionMatrix()),Ua.setFromMatrixPosition(X.matrixWorld),q.position.copy(Ua),ph.copy(q.position),ph.add(Mx[j]),q.up.copy(Sx[j]),q.lookAt(ph),q.updateMatrixWorld(),K.makeTranslation(-Ua.x,-Ua.y,-Ua.z),Ff.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Ff,q.coordinateSystem,q.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,j),i.clear();else{j===0&&(i.setRenderTarget(D.map),i.clear());let q=D.getViewport(j);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),N.viewport(a)}n=D.getFrustum(j),S(_,w,tt,X,nt,this.type)}D.isPointLightShadow!==!0&&this.type===Sr&&y(D,w),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(V,R,k)};function y(v,_){let w=t.update(M);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Kn(s.x,s.y,{format:vs,type:pi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(_,null,w,u,M,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(_,null,w,f,M,null)}function x(v,_,w,V){let R=null,k=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(k!==void 0)R=k;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=R.uuid,E=_.uuid,L=h[N];L===void 0&&(L={},h[N]=L);let F=L[E];F===void 0&&(F=R.clone(),L[E]=F,_.addEventListener("dispose",A)),R=F}if(R.visible=_.visible,R.wireframe=_.wireframe,V===Sr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:p[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=w}return R}function S(v,_,w,V,R,k){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&k===Sr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let L=t.update(v),F=v.material;if(Array.isArray(F)){let X=L.groups;for(let D=0,$=X.length;D<$;D++){let O=X[D],H=F[O.materialIndex];if(H&&H.visible){let nt=x(v,H,V,k);v.onBeforeShadow(i,v,_,w,L,nt,O),i.renderBufferDirect(w,null,L,nt,v,O),v.onAfterShadow(i,v,_,w,L,nt,O)}}}else if(F.visible){let X=x(v,F,V,k);v.onBeforeShadow(i,v,_,w,L,X,null),i.renderBufferDirect(w,null,L,X,v,null),v.onAfterShadow(i,v,_,w,L,X,null)}}let E=v.children;for(let L=0,F=E.length;L<F;L++)S(E[L],_,w,V,R,k)}function A(v){v.target.removeEventListener("dispose",A);for(let w in h){let V=h[w],R=v.target.uuid;R in V&&(V[R].dispose(),delete V[R])}}}function wx(i,t){function e(){let G=!1,dt=new We,Rt=null,Ut=new We(0,0,0,0);return{setMask:function(zt){Rt!==zt&&!G&&(i.colorMask(zt,zt,zt,zt),Rt=zt)},setLocked:function(zt){G=zt},setClear:function(zt,Yt,P,B,Q){Q===!0&&(zt*=B,Yt*=B,P*=B),dt.set(zt,Yt,P,B),Ut.equals(dt)===!1&&(i.clearColor(zt,Yt,P,B),Ut.copy(dt))},reset:function(){G=!1,Rt=null,Ut.set(-1,0,0,0)}}}function n(){let G=!1,dt=!1,Rt=null,Ut=null,zt=null;return{setReversed:function(Yt){if(dt!==Yt){let P=t.get("EXT_clip_control");Yt?P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT):P.clipControlEXT(P.LOWER_LEFT_EXT,P.NEGATIVE_ONE_TO_ONE_EXT),dt=Yt;let B=zt;zt=null,this.setClear(B)}},getReversed:function(){return dt},setTest:function(Yt){Yt?rt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(Yt){Rt!==Yt&&!G&&(i.depthMask(Yt),Rt=Yt)},setFunc:function(Yt){if(dt&&(Yt=rf[Yt]),Ut!==Yt){switch(Yt){case yo:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case wo:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=Yt}},setLocked:function(Yt){G=Yt},setClear:function(Yt){zt!==Yt&&(zt=Yt,dt&&(Yt=1-Yt),i.clearDepth(Yt))},reset:function(){G=!1,Rt=null,Ut=null,zt=null,dt=!1}}}function s(){let G=!1,dt=null,Rt=null,Ut=null,zt=null,Yt=null,P=null,B=null,Q=null;return{setTest:function(bt){G||(bt?rt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(bt){dt!==bt&&!G&&(i.stencilMask(bt),dt=bt)},setFunc:function(bt,ft,Bt){(Rt!==bt||Ut!==ft||zt!==Bt)&&(i.stencilFunc(bt,ft,Bt),Rt=bt,Ut=ft,zt=Bt)},setOp:function(bt,ft,Bt){(Yt!==bt||P!==ft||B!==Bt)&&(i.stencilOp(bt,ft,Bt),Yt=bt,P=ft,B=Bt)},setLocked:function(bt){G=bt},setClear:function(bt){Q!==bt&&(i.clearStencil(bt),Q=bt)},reset:function(){G=!1,dt=null,Rt=null,Ut=null,zt=null,Yt=null,P=null,B=null,Q=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,c={},p={},u={},f=new WeakMap,d=[],M=null,g=!1,m=null,y=null,x=null,S=null,A=null,v=null,_=null,w=new re(0,0,0),V=0,R=!1,k=null,N=null,E=null,L=null,F=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,$=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=$>=1):O.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=$>=2);let H=null,nt={},j=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),q=new We().fromArray(j),K=new We().fromArray(tt);function ht(G,dt,Rt,Ut){let zt=new Uint8Array(4),Yt=i.createTexture();i.bindTexture(G,Yt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let P=0;P<Rt;P++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(dt+P,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Yt}let ut={};ut[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(rr),te(!1),xe(Fc),rt(i.CULL_FACE),Wt(Ls);function rt(G){c[G]!==!0&&(i.enable(G),c[G]=!0)}function Ht(G){c[G]!==!1&&(i.disable(G),c[G]=!1)}function et(G,dt){return G===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===dt&&u[i.READ_FRAMEBUFFER]===dt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,dt),u[i.DRAW_FRAMEBUFFER]=dt,u[i.READ_FRAMEBUFFER]=dt,!0):u[G]===dt?!1:(i.bindFramebuffer(G,dt),u[G]=dt,!0)}function W(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),u[G]||null}function st(G,dt){let Rt=d,Ut=!1;if(G){Rt=f.get(dt),Rt===void 0&&(Rt=[],f.set(dt,Rt));let zt=G.textures;if(Rt.length!==zt.length||Rt[0]!==i.COLOR_ATTACHMENT0){for(let Yt=0,P=zt.length;Yt<P;Yt++)Rt[Yt]=i.COLOR_ATTACHMENT0+Yt;Rt.length=zt.length,Ut=!0}}else Rt[0]!==i.BACK&&(Rt[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(Rt)}function _t(G){return M!==G?(i.useProgram(G),M=G,!0):!1}let xt={[Ds]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[Au]:i.FUNC_REVERSE_SUBTRACT};xt[Ru]=i.MIN,xt[Cu]=i.MAX;let Gt={[Iu]:i.ZERO,[Pu]:i.ONE,[Lu]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Fu]:i.DST_COLOR,[Nu]:i.DST_ALPHA,[Du]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[Ou]:i.ONE_MINUS_DST_COLOR,[Uu]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[ku]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[Vu]:i.ONE_MINUS_CONSTANT_ALPHA};function Wt(G,dt,Rt,Ut,zt,Yt,P,B,Q,bt){if(G===Ls){g===!0&&(Ht(i.BLEND),g=!1);return}if(g===!1&&(rt(i.BLEND),g=!0),G!==Eu){if(G!==m||bt!==R){if((y!==Ds||A!==Ds)&&(i.blendEquation(i.FUNC_ADD),y=Ds,A=Ds),bt)switch(G){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pi:i.blendFunc(i.ONE,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",G);break}else switch(G){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oc:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",G);break}x=null,S=null,v=null,_=null,w.set(0,0,0),V=0,m=G,R=bt}return}zt=zt||dt,Yt=Yt||Rt,P=P||Ut,(dt!==y||zt!==A)&&(i.blendEquationSeparate(xt[dt],xt[zt]),y=dt,A=zt),(Rt!==x||Ut!==S||Yt!==v||P!==_)&&(i.blendFuncSeparate(Gt[Rt],Gt[Ut],Gt[Yt],Gt[P]),x=Rt,S=Ut,v=Yt,_=P),(B.equals(w)===!1||Q!==V)&&(i.blendColor(B.r,B.g,B.b,Q),w.copy(B),V=Q),m=G,R=!1}function ne(G,dt){G.side===Je?Ht(i.CULL_FACE):rt(i.CULL_FACE);let Rt=G.side===mn;dt&&(Rt=!Rt),te(Rt),G.blending===br&&G.transparent===!1?Wt(Ls):Wt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Ut=G.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ue(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(G){k!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),k=G)}function xe(G){G!==Su?(rt(i.CULL_FACE),G!==N&&(G===Fc?i.cullFace(i.BACK):G===bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),N=G}function we(G){G!==E&&(D&&i.lineWidth(G),E=G)}function ue(G,dt,Rt){G?(rt(i.POLYGON_OFFSET_FILL),(L!==dt||F!==Rt)&&(L=dt,F=Rt,a.getReversed()&&(dt=-dt,Rt=-Rt),i.polygonOffset(dt,Rt))):Ht(i.POLYGON_OFFSET_FILL)}function de(G){G?rt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function St(G){G===void 0&&(G=i.TEXTURE0+X-1),H!==G&&(i.activeTexture(G),H=G)}function U(G,dt,Rt){Rt===void 0&&(H===null?Rt=i.TEXTURE0+X-1:Rt=H);let Ut=nt[Rt];Ut===void 0&&(Ut={type:void 0,texture:void 0},nt[Rt]=Ut),(Ut.type!==G||Ut.texture!==dt)&&(H!==Rt&&(i.activeTexture(Rt),H=Rt),i.bindTexture(G,dt||ut[G]),Ut.type=G,Ut.texture=dt)}function Ot(){let G=nt[H];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(G){ye("WebGLState:",G)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(G){ye("WebGLState:",G)}}function mt(){try{i.texSubImage2D(...arguments)}catch(G){ye("WebGLState:",G)}}function Zt(){try{i.texSubImage3D(...arguments)}catch(G){ye("WebGLState:",G)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ye("WebGLState:",G)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ye("WebGLState:",G)}}function C(){try{i.texStorage2D(...arguments)}catch(G){ye("WebGLState:",G)}}function b(){try{i.texStorage3D(...arguments)}catch(G){ye("WebGLState:",G)}}function J(){try{i.texImage2D(...arguments)}catch(G){ye("WebGLState:",G)}}function Mt(){try{i.texImage3D(...arguments)}catch(G){ye("WebGLState:",G)}}function yt(G){return p[G]!==void 0?p[G]:i.getParameter(G)}function Lt(G,dt){p[G]!==dt&&(i.pixelStorei(G,dt),p[G]=dt)}function wt(G){q.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),q.copy(G))}function ct(G){K.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),K.copy(G))}function ot(G,dt){let Rt=h.get(dt);Rt===void 0&&(Rt=new WeakMap,h.set(dt,Rt));let Ut=Rt.get(G);Ut===void 0&&(Ut=i.getUniformBlockIndex(dt,G.name),i.uniformBlockBinding(dt,Ut,Ut),Rt.set(G,Ut))}function Ft(G,dt,Rt){let zt=h.get(dt).get(G);l[zt]!==Rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,zt,Rt),l[zt]=Rt)}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},p={},H=null,nt={},u={},l={},f=new WeakMap,d=[],M=null,g=!1,m=null,y=null,x=null,S=null,A=null,v=null,_=null,w=new re(0,0,0),V=0,R=!1,k=null,N=null,E=null,L=null,F=null,q.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Ht,bindFramebuffer:et,getBoundFramebuffer:W,drawBuffers:st,useProgram:_t,setBlending:Wt,setMaterial:ne,setFlipSided:te,setCullFace:xe,setLineWidth:we,setPolygonOffset:ue,setScissorTest:de,activeTexture:St,bindTexture:U,unbindTexture:Ot,compressedTexImage2D:At,compressedTexImage3D:Nt,texImage2D:J,texImage3D:Mt,pixelStorei:Lt,getParameter:yt,updateUBOMapping:ot,uniformBlockBinding:Ft,texStorage2D:C,texStorage3D:b,texSubImage2D:mt,texSubImage3D:Zt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Ct,scissor:wt,viewport:ct,reset:Xt}}function Ex(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new kt,c=new WeakMap,p=new Set,u,f=new WeakMap,d=new Set,M=new FinalizationRegistry(C=>d.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return g?new OffscreenCanvas(C,b):Jr("canvas")}function y(C,b,J){let Mt=1,yt=Ct(C);if((yt.width>J||yt.height>J)&&(Mt=J/Math.max(yt.width,yt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Lt=Math.floor(Mt*yt.width),wt=Math.floor(Mt*yt.height);u===void 0&&(u=m(Lt,wt));let ct=b?m(Lt,wt):u;return ct.width=Lt,ct.height=wt,ct.getContext("2d").drawImage(C,0,0,Lt,wt),ve("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Lt+"x"+wt+")."),ct}else return"data"in C&&ve("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),C;return C}function x(C){return C.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,b,J,Mt,yt,Lt=!1){if(C!==null){if(i[C]!==void 0)return i[C];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let wt;Mt&&(wt=t.get("EXT_texture_norm16"),wt||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=b;if(b===i.RED&&(J===i.FLOAT&&(ct=i.R32F),J===i.HALF_FLOAT&&(ct=i.R16F),J===i.UNSIGNED_BYTE&&(ct=i.R8),J===i.UNSIGNED_SHORT&&wt&&(ct=wt.R16_EXT),J===i.SHORT&&wt&&(ct=wt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.R8UI),J===i.UNSIGNED_SHORT&&(ct=i.R16UI),J===i.UNSIGNED_INT&&(ct=i.R32UI),J===i.BYTE&&(ct=i.R8I),J===i.SHORT&&(ct=i.R16I),J===i.INT&&(ct=i.R32I)),b===i.RG&&(J===i.FLOAT&&(ct=i.RG32F),J===i.HALF_FLOAT&&(ct=i.RG16F),J===i.UNSIGNED_BYTE&&(ct=i.RG8),J===i.UNSIGNED_SHORT&&wt&&(ct=wt.RG16_EXT),J===i.SHORT&&wt&&(ct=wt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RG8UI),J===i.UNSIGNED_SHORT&&(ct=i.RG16UI),J===i.UNSIGNED_INT&&(ct=i.RG32UI),J===i.BYTE&&(ct=i.RG8I),J===i.SHORT&&(ct=i.RG16I),J===i.INT&&(ct=i.RG32I)),b===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),J===i.UNSIGNED_INT&&(ct=i.RGB32UI),J===i.BYTE&&(ct=i.RGB8I),J===i.SHORT&&(ct=i.RGB16I),J===i.INT&&(ct=i.RGB32I)),b===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),J===i.UNSIGNED_INT&&(ct=i.RGBA32UI),J===i.BYTE&&(ct=i.RGBA8I),J===i.SHORT&&(ct=i.RGBA16I),J===i.INT&&(ct=i.RGBA32I)),b===i.RGB&&(J===i.UNSIGNED_SHORT&&wt&&(ct=wt.RGB16_EXT),J===i.SHORT&&wt&&(ct=wt.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),b===i.RGBA){let ot=Lt?$r:Le.getTransfer(yt);J===i.FLOAT&&(ct=i.RGBA32F),J===i.HALF_FLOAT&&(ct=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ct=ot===Be?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&wt&&(ct=wt.RGBA16_EXT),J===i.SHORT&&wt&&(ct=wt.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(C,b){let J;return C?b===null||b===di||b===Us?J=i.DEPTH24_STENCIL8:b===Bn?J=i.DEPTH32F_STENCIL8:b===wr&&(J=i.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===di||b===Us?J=i.DEPTH_COMPONENT24:b===Bn?J=i.DEPTH_COMPONENT32F:b===wr&&(J=i.DEPTH_COMPONENT16),J}function w(C,b){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qe&&C.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function V(C){let b=new WeakRef(C);n.get(C).__ref=b,d.add(b),M.register(C,b,b)}function R(C){let b=n.get(C).__ref;b!==void 0&&(d.delete(b),M.unregister(b))}function k(C){E(C.target)}function N(C){L(C.target)}function E(C){C.removeEventListener("dispose",k),R(C),X(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&p.delete(C)}function L(C){C.removeEventListener("dispose",N),R(C),$(C)}function F(){for(let C of d){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):E(b))}d.clear(),p.clear()}function X(C){let b=n.get(C);if(b.__webglInit===void 0)return;let J=C.source,Mt=f.get(J);if(Mt){let yt=Mt[b.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&D(C),Object.keys(Mt).length===0&&f.delete(J)}n.remove(C)}function D(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let J=C.source,Mt=f.get(J);delete Mt[b.__cacheKey],a.memory.textures--}function $(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let J=C.depthTexture;if(J&&J.renderTarget===C&&E(J),C.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(b.__webglFramebuffer[yt]))for(let Lt=0;Lt<b.__webglFramebuffer[yt].length;Lt++)i.deleteFramebuffer(b.__webglFramebuffer[yt][Lt]);else i.deleteFramebuffer(b.__webglFramebuffer[yt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[yt])}else{if(Array.isArray(b.__webglFramebuffer))for(let yt=0;yt<b.__webglFramebuffer.length;yt++)i.deleteFramebuffer(b.__webglFramebuffer[yt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let yt=0;yt<b.__webglColorRenderbuffer.length;yt++)b.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[yt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Mt=C.textures;for(let yt=0,Lt=Mt.length;yt<Lt;yt++){let wt=n.get(Mt[yt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(Mt[yt])}n.remove(C)}let O=0;function H(){O=0}function nt(){return O}function j(C){O=C}function tt(){let C=O;return C>=s.maxTextures&&ve("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function q(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function K(C,b){let J=n.get(C);if(C.isVideoTexture&&Zt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&J.__version!==C.version){let Mt=C.image;if(Mt===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(J,C,b);return}}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+b)}function ht(C,b){let J=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){Wt(J,C,b);return}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+b)}function ut(C,b){let J=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){Wt(J,C,b);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+b)}function rt(C,b){let J=n.get(C);if(C.version>0&&J.__version!==C.version){ne(J,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+b)}let Ht={[os]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[To]:i.MIRRORED_REPEAT},et={[Qe]:i.NEAREST,[Qo]:i.NEAREST_MIPMAP_NEAREST,[Zc]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Xu]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},W={[$u]:i.NEVER,[ih]:i.ALWAYS,[Ju]:i.LESS,[eh]:i.LEQUAL,[Ku]:i.EQUAL,[nh]:i.GEQUAL,[ju]:i.GREATER,[Qu]:i.NOTEQUAL};function st(C,b){let J=b.magFilter,Mt=b.minFilter;if(b.type===Bn&&b.format!==wi&&b.format!==Di&&t.has("OES_texture_float_linear")===!1&&((J!==Qe||Mt!==Qe&&Mt!==Qo)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Qe,Mt=Mt!==Qe&&Mt!==Un&&b.mipmaps.length>0?Qo:Qe),i.texParameteri(C,i.TEXTURE_WRAP_S,Ht[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ht[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ht[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,et[J]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,et[Mt]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,W[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qe||b.minFilter!==Zc&&b.minFilter!==Ns||b.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let yt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function _t(C,b){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",k),V(b));let Mt=b.source,yt=f.get(Mt);yt===void 0&&(yt={},f.set(Mt,yt));let Lt=q(b);if(Lt!==C.__cacheKey){yt[Lt]===void 0&&(yt[Lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),yt[Lt].usedTimes++;let wt=yt[C.__cacheKey];wt!==void 0&&(yt[C.__cacheKey].usedTimes--,wt.usedTimes===0&&D(b)),C.__cacheKey=Lt,C.__webglTexture=yt[Lt].texture}return J}function xt(C,b,J){return Math.floor(Math.floor(C/J)/b)}function Gt(C,b,J,Mt){let Lt=C.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,J,Mt,b.data);else{Lt.sort((Xt,G)=>Xt.start-G.start);let wt=0;for(let Xt=1;Xt<Lt.length;Xt++){let G=Lt[wt],dt=Lt[Xt],Rt=G.start+G.count,Ut=xt(dt.start,b.width,4),zt=xt(G.start,b.width,4);dt.start<=Rt+1&&Ut===zt&&xt(dt.start+dt.count-1,b.width,4)===Ut?G.count=Math.max(G.count,dt.start+dt.count-G.start):(++wt,Lt[wt]=dt)}Lt.length=wt+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),Ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Xt=0,G=Lt.length;Xt<G;Xt++){let dt=Lt[Xt],Rt=Math.floor(dt.start/4),Ut=Math.ceil(dt.count/4),zt=Rt%b.width,Yt=Math.floor(Rt/b.width),P=Ut,B=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(i.TEXTURE_2D,0,zt,Yt,P,B,J,Mt,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function Wt(C,b,J){let Mt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Mt=i.TEXTURE_3D);let yt=_t(C,b),Lt=b.source;e.bindTexture(Mt,C.__webglTexture,i.TEXTURE0+J);let wt=n.get(Lt);if(Lt.version!==wt.__version||yt===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let B=Le.getPrimaries(Le.workingColorSpace),Q=b.colorSpace===Zi?null:Le.getPrimaries(b.colorSpace),bt=b.colorSpace===Zi||B===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ot=y(b.image,!1,s.maxTextureSize);ot=gt(b,ot);let Ft=r.convert(b.format,b.colorSpace),Xt=r.convert(b.type),G=v(b.internalFormat,Ft,Xt,b.normalized,b.colorSpace,b.isVideoTexture);st(Mt,b);let dt,Rt=b.mipmaps,Ut=b.isVideoTexture!==!0,zt=wt.__version===void 0||yt===!0,Yt=Lt.dataReady,P=w(b,ot);if(b.isDepthTexture)G=_(b.format===Di,b.type),zt&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,G,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,G,ot.width,ot.height,0,Ft,Xt,null));else if(b.isDataTexture)if(Rt.length>0){Ut&&zt&&e.texStorage2D(i.TEXTURE_2D,P,G,Rt[0].width,Rt[0].height);for(let B=0,Q=Rt.length;B<Q;B++)dt=Rt[B],Ut?Yt&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,dt.width,dt.height,Ft,Xt,dt.data):e.texImage2D(i.TEXTURE_2D,B,G,dt.width,dt.height,0,Ft,Xt,dt.data);b.generateMipmaps=!1}else Ut?(zt&&e.texStorage2D(i.TEXTURE_2D,P,G,ot.width,ot.height),Yt&&Gt(b,ot,Ft,Xt)):e.texImage2D(i.TEXTURE_2D,0,G,ot.width,ot.height,0,Ft,Xt,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ut&&zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,P,G,Rt[0].width,Rt[0].height,ot.depth);for(let B=0,Q=Rt.length;B<Q;B++)if(dt=Rt[B],b.format!==mi)if(Ft!==null)if(Ut){if(Yt)if(b.layerUpdates.size>0){let bt=fh(dt.width,dt.height,b.format,b.type);for(let ft of b.layerUpdates){let Bt=dt.data.subarray(ft*bt/dt.data.BYTES_PER_ELEMENT,(ft+1)*bt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,ft,dt.width,dt.height,1,Ft,Bt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,dt.width,dt.height,ot.depth,Ft,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,B,G,dt.width,dt.height,ot.depth,0,dt.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?Yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,dt.width,dt.height,ot.depth,Ft,Xt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,B,G,dt.width,dt.height,ot.depth,0,Ft,Xt,dt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ut&&zt&&e.texStorage2D(i.TEXTURE_2D,P,G,Rt[0].width,Rt[0].height);for(let B=0,Q=Rt.length;B<Q;B++)dt=Rt[B],b.format!==mi?Ft!==null?Ut?Yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,B,0,0,dt.width,dt.height,Ft,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,B,G,dt.width,dt.height,0,dt.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?Yt&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,dt.width,dt.height,Ft,Xt,dt.data):e.texImage2D(i.TEXTURE_2D,B,G,dt.width,dt.height,0,Ft,Xt,dt.data)}else if(b.isDataArrayTexture)if(Ut){if(zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,P,G,ot.width,ot.height,ot.depth),Yt)if(b.layerUpdates.size>0){let B=fh(ot.width,ot.height,b.format,b.type);for(let Q of b.layerUpdates){let bt=ot.data.subarray(Q*B/ot.data.BYTES_PER_ELEMENT,(Q+1)*B/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ot.width,ot.height,1,Ft,Xt,bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Ft,Xt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,ot.width,ot.height,ot.depth,0,Ft,Xt,ot.data);else if(b.isData3DTexture)Ut?(zt&&e.texStorage3D(i.TEXTURE_3D,P,G,ot.width,ot.height,ot.depth),Yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Ft,Xt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,G,ot.width,ot.height,ot.depth,0,Ft,Xt,ot.data);else if(b.isFramebufferTexture){if(zt)if(Ut)e.texStorage2D(i.TEXTURE_2D,P,G,ot.width,ot.height);else{let B=ot.width,Q=ot.height;for(let bt=0;bt<P;bt++)e.texImage2D(i.TEXTURE_2D,bt,G,B,Q,0,Ft,Xt,null),B>>=1,Q>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let B=i.canvas;if(B.getAttribute("content")!=="drawable"&&B.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==B){B.appendChild(ot),p.add(b),B.onpaint=Bt=>{let be=Bt.changedElements;for(let oe of p)be.includes(oe.image)&&(oe.needsUpdate=!0)},B.requestPaint();return}let Q;try{Q=B.getElementImageDefaultSize(ot)}catch(Bt){if(Bt.name!=="InvalidStateError")throw Bt;B.requestPaint();return}let bt=Math.ceil(Q.width),ft=Math.ceil(Q.height);if(bt===0||ft===0)return;(zt||C.__width!==bt||C.__height!==ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ft,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=bt,C.__height=ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:bt,height:ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Ut&&zt){let B=Ct(Rt[0]);e.texStorage2D(i.TEXTURE_2D,P,G,B.width,B.height)}for(let B=0,Q=Rt.length;B<Q;B++)dt=Rt[B],Ut?Yt&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,Ft,Xt,dt):e.texImage2D(i.TEXTURE_2D,B,G,Ft,Xt,dt);b.generateMipmaps=!1}else if(Ut){if(zt){let B=Ct(ot);e.texStorage2D(i.TEXTURE_2D,P,G,B.width,B.height)}Yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,Xt,ot)}else e.texImage2D(i.TEXTURE_2D,0,G,Ft,Xt,ot);x(b)&&b.mipmapsAutoUpdate===!0&&S(Mt),wt.__version=Lt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ne(C,b,J){if(b.image.length!==6)return;let Mt=_t(C,b),yt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+J);let Lt=n.get(yt);if(yt.version!==Lt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+J);let wt=Le.getPrimaries(Le.workingColorSpace),ct=b.colorSpace===Zi?null:Le.getPrimaries(b.colorSpace),ot=b.colorSpace===Zi||wt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Ft=b.isCompressedTexture||b.image[0].isCompressedTexture,Xt=b.image[0]&&b.image[0].isDataTexture,G=[];for(let ft=0;ft<6;ft++)!Ft&&!Xt?G[ft]=y(b.image[ft],!0,s.maxCubemapSize):G[ft]=Xt?b.image[ft].image:b.image[ft],G[ft]=gt(b,G[ft]);let dt=G[0],Rt=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type),zt=v(b.internalFormat,Rt,Ut,b.normalized,b.colorSpace),Yt=b.isVideoTexture!==!0,P=Lt.__version===void 0||Mt===!0,B=yt.dataReady,Q=w(b,dt);st(i.TEXTURE_CUBE_MAP,b);let bt;if(b.isDepthTexture){if(zt=_(b.format===Di,b.type),P)if(Yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,zt,dt.width,dt.height);else for(let ft=0;ft<6;ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,zt,dt.width,dt.height,0,Rt,Ut,null)}else if(Ft){Yt&&P&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Q,zt,dt.width,dt.height);for(let ft=0;ft<6;ft++){bt=G[ft].mipmaps;for(let Bt=0;Bt<bt.length;Bt++){let be=bt[Bt];b.format!==mi?Rt!==null?Yt?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt,0,0,be.width,be.height,Rt,be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt,zt,be.width,be.height,0,be.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt,0,0,be.width,be.height,Rt,Ut,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt,zt,be.width,be.height,0,Rt,Ut,be.data)}}}else{if(bt=b.mipmaps,Yt&&P){bt.length>0&&Q++;let ft=Ct(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Q,zt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(Xt){Yt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,G[ft].width,G[ft].height,Rt,Ut,G[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,zt,G[ft].width,G[ft].height,0,Rt,Ut,G[ft].data);for(let Bt=0;Bt<bt.length;Bt++){let oe=bt[Bt].image[ft].image;Yt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt+1,0,0,oe.width,oe.height,Rt,Ut,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt+1,zt,oe.width,oe.height,0,Rt,Ut,oe.data)}}else{Yt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Rt,Ut,G[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,zt,Rt,Ut,G[ft]);for(let Bt=0;Bt<bt.length;Bt++){let be=bt[Bt];Yt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt+1,0,0,Rt,Ut,be.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt+1,zt,Rt,Ut,be.image[ft])}}}x(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Lt.__version=yt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function te(C,b,J,Mt,yt,Lt){let wt=r.convert(J.format,J.colorSpace),ct=r.convert(J.type),ot=v(J.internalFormat,wt,ct,J.normalized,J.colorSpace),Ft=n.get(b),Xt=n.get(J);if(Xt.__renderTarget=b,!Ft.__hasExternalTextures){let G=Math.max(1,b.width>>Lt),dt=Math.max(1,b.height>>Lt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,Lt,ot,G,dt,b.depth,0,wt,ct,null):e.texImage2D(yt,Lt,ot,G,dt,0,wt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),mt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,yt,Xt.__webglTexture,0,Nt(b)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,yt,Xt.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(C,b,J){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let Mt=b.depthTexture,yt=Mt&&Mt.isDepthTexture?Mt.type:null,Lt=_(b.stencilBuffer,yt),wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(b),Lt,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(b),Lt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,C)}else{let Mt=b.textures;for(let yt=0;yt<Mt.length;yt++){let Lt=Mt[yt],wt=r.convert(Lt.format,Lt.colorSpace),ct=r.convert(Lt.type),ot=v(Lt.internalFormat,wt,ct,Lt.normalized,Lt.colorSpace);mt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(b),ot,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(b),ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ot,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(C,b,J){let Mt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=n.get(b.depthTexture);yt.__renderTarget=b;let Lt=Mt?b.depthTexture.image[0]:b.depthTexture.image;(!yt.__webglTexture||Lt.width!==b.width||Lt.height!==b.height)&&(Lt.width=b.width,Lt.height=b.height,b.depthTexture.needsUpdate=!0),Mt?rt(b.depthTexture,0):K(b.depthTexture,0);let wt=yt.__webglTexture,ct=Nt(b),ot=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Ft=b.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===wi)mt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,ot,wt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,ot,wt,0);else if(b.depthTexture.format===Di)mt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,ot,wt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,ot,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(C){let b=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let Mt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Mt){let yt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Mt.removeEventListener("dispose",yt)};Mt.addEventListener("dispose",yt),b.__depthDisposeCallback=yt}b.__boundDepthTexture=Mt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(J)for(let Mt=0;Mt<6;Mt++)we(b.__webglFramebuffer[Mt],C,Mt);else C.texture.mipmaps.length>0?we(b.__webglFramebuffer[0],C,0):we(b.__webglFramebuffer,C,0);else if(J){b.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Mt]),b.__webglDepthbuffer[Mt]===void 0)b.__webglDepthbuffer[Mt]=i.createRenderbuffer(),xe(b.__webglDepthbuffer[Mt],C,!1);else{let yt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=b.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),xe(b.__webglDepthbuffer,C,!1);else{let yt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(C,b,J){let Mt=n.get(C);b!==void 0&&te(Mt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ue(C)}function St(C){let b=C.texture,J=n.get(C),Mt=n.get(b);C.addEventListener("dispose",N),V(C);let yt=C.textures,Lt=C.isWebGLCubeRenderTarget===!0,wt=yt.length>1;if(wt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=b.version,a.memory.textures++),Lt){J.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(b.mipmaps.length>0){J.__webglFramebuffer[ct]=[];for(let ot=0;ot<b.mipmaps.length;ot++)J.__webglFramebuffer[ct][ot]=i.createFramebuffer()}else J.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(b.mipmaps.length>0){J.__webglFramebuffer=[];for(let ct=0;ct<b.mipmaps.length;ct++)J.__webglFramebuffer[ct]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ct=0,ot=yt.length;ct<ot;ct++){let Ft=n.get(yt[ct]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&mt(C)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ct=0;ct<yt.length;ct++){let ot=yt[ct];J.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ct]);let Ft=r.convert(ot.format,ot.colorSpace),Xt=r.convert(ot.type),G=v(ot.internalFormat,Ft,Xt,ot.normalized,ot.colorSpace,C.isXRRenderTarget===!0),dt=Nt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,G,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,J.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(J.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),st(i.TEXTURE_CUBE_MAP,b);for(let ct=0;ct<6;ct++)if(b.mipmaps.length>0)for(let ot=0;ot<b.mipmaps.length;ot++)te(J.__webglFramebuffer[ct][ot],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ot);else te(J.__webglFramebuffer[ct],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);x(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let ct=0,ot=yt.length;ct<ot;ct++){let Ft=yt[ct],Xt=n.get(Ft),G=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(G=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Xt.__webglTexture),st(G,Ft),te(J.__webglFramebuffer,C,Ft,i.COLOR_ATTACHMENT0+ct,G,0),x(Ft)&&S(G)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,Mt.__webglTexture),st(ct,b),b.mipmaps.length>0)for(let ot=0;ot<b.mipmaps.length;ot++)te(J.__webglFramebuffer[ot],C,b,i.COLOR_ATTACHMENT0,ct,ot);else te(J.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ct,0);x(b)?S(ct):b.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ue(C)}function U(C){let b=C.textures;for(let J=0,Mt=b.length;J<Mt;J++){let yt=b[J];if(x(yt)&&yt.mipmapsAutoUpdate===!0){let Lt=A(C),wt=n.get(yt).__webglTexture;e.bindTexture(Lt,wt),S(Lt),e.unbindTexture()}}}let Ot=[];function At(C){if(C.samples>0){if(mt(C)===!1){let b=C.textures,J=C.width,Mt=C.height,yt=i.COLOR_BUFFER_BIT,Lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(C),ct=b.length>1;if(ct)for(let Ft=0;Ft<b.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ft=0;Ft<b.length;Ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Ft]);let Xt=n.get(b[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,J,Mt,0,0,J,Mt,yt,i.NEAREST),l===!0&&(Ot.length=0,Ot.push(i.COLOR_ATTACHMENT0+Ft),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ot.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let Ft=0;Ft<b.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Ft]);let Xt=n.get(b[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Nt(C){return Math.min(s.maxSamples,C.samples)}function mt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Zt(C){let b=a.render.frame;c.get(C)!==b&&(c.set(C,b),C.update())}function gt(C,b){let J=C.colorSpace,Mt=C.format,yt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Zr&&J!==Zi&&(Le.getTransfer(J)===Be?(Mt!==mi||yt!==kn)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",J)),b}function Ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=tt,this.resetTextureUnits=H,this.getTextureUnits=nt,this.setTextureUnits=j,this.setTexture2D=K,this.setTexture2DArray=ht,this.setTexture3D=ut,this.setTextureCube=rt,this.rebindTextures=de,this.setupRenderTarget=St,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=te,this.useMultisampledRTT=mt,this.dispose=F}function Tx(i,t){function e(n,s=Zi){let r,a=Le.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$c)return i.BYTE;if(n===Jc)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===th)return i.RGB;if(n===mi)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Ia)if(a===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===Pa||n===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===fl)return a===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Ll||n===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return a===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Ul||n===La||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ii({vertexShader:Ax,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,p=null,u=null,f=null,d=null,M=typeof XRWebGLBinding<"u",g=new Sh,m={},y=e.getContextAttributes(),x=null,S=null,A=[],v=[],_=new kt,w=null,V=null,R=new Nn;R.viewport=new We;let k=new Nn;k.viewport=new We;let N=[R,k],E=new Ko,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=A[q];return K===void 0&&(K=new ur,A[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=A[q];return K===void 0&&(K=new ur,A[q]=K),K.getGripSpace()},this.getHand=function(q){let K=A[q];return K===void 0&&(K=new ur,A[q]=K),K.getHandSpace()};function X(q){let K=v.indexOf(q.inputSource);if(K===-1)return;let ht=A[K];ht!==void 0&&(ht.update(q.inputSource,q.frame,h||a),ht.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",$);for(let q=0;q<A.length;q++){let K=v[q];K!==null&&(v[q]=null,A[q].disconnect(K))}L=null,F=null,g.reset();for(let q in m)delete m[q];if(t.setRenderTarget(x),f=null,u=null,p=null,s=null,S=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),V!==null){let q=V.camera;q.fov=V.fov,q.zoom=V.zoom,q.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",D),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,ut=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?Di:wi,ut=y.stencil?Us:di);let Ht={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Kn(u.textureWidth,u.textureHeight,{format:mi,type:kn,depthTexture:new qi(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Kn(f.framebufferWidth,f.framebufferHeight,{format:mi,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(q){for(let K=0;K<q.removed.length;K++){let ht=q.removed[K],ut=v.indexOf(ht);ut>=0&&(v[ut]=null,A[ut].disconnect(ht))}for(let K=0;K<q.added.length;K++){let ht=q.added[K],ut=v.indexOf(ht);if(ut===-1){for(let Ht=0;Ht<A.length;Ht++)if(Ht>=v.length){v.push(ht),ut=Ht;break}else if(v[Ht]===null){v[Ht]=ht,ut=Ht;break}if(ut===-1)break}let rt=A[ut];rt&&rt.connect(ht)}}function O(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,ht=q.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),E.near=k.near=R.near=K,E.far=k.far=R.far=ht,(L!==E.near||F!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,F=E.far),E.layers.mask=q.layers.mask|6,R.layers.mask=E.layers.mask&-5,k.layers.mask=E.layers.mask&-3;let ut=q.parent,rt=E.cameras;O(E,ut);for(let Ht=0;Ht<rt.length;Ht++)O(rt[Ht],ut);E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrixInverse.copy(R.projectionMatrixInverse),V===null&&q.isPerspectiveCamera&&(V={camera:q,fov:q.fov,zoom:q.zoom}),H(q,E,ut)};function H(q,K,ht){ht===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(ht.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=lr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(q){return m[q]};let nt=null;function j(q,K){if(c=K.getViewerPose(h||a),d=K,c!==null){let ht=c.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let ut=!1;ht.length!==E.cameras.length&&(E.cameras.length=0,ut=!0);for(let W=0;W<ht.length;W++){let st=ht[W],_t=null;if(f!==null)_t=f.getViewport(st);else{let Gt=p.getViewSubImage(u,st);_t=Gt.viewport,W===0&&(t.setRenderTargetTextures(S,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(S))}let xt=N[W];xt===void 0&&(xt=new Nn,xt.layers.enable(W),xt.viewport=new We,N[W]=xt),xt.matrix.fromArray(st.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(st.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(_t.x,_t.y,_t.width,_t.height),W===0&&(E.matrix.copy(xt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ut===!0&&E.cameras.push(xt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=n.getBinding();let W=p.getDepthInformation(ht[0]);W&&W.isValid&&W.texture&&g.init(W,s.renderState)}if(rt&&rt.includes("camera-access")&&M){t.state.unbindTexture(),p=n.getBinding();for(let W=0;W<ht.length;W++){let st=ht[W].camera;if(st){let _t=m[st];_t||(_t=new ia,m[st]=_t);let xt=p.getCameraImage(st);_t.sourceTexture=xt}}}}for(let ht=0;ht<A.length;ht++){let ut=v[ht],rt=A[ht];ut!==null&&rt!==void 0&&rt.update(ut,K,h||a)}nt&&nt(q,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),d=null}let tt=new Of;tt.setAnimationLoop(j),this.setAnimationLoop=function(q){nt=q},this.dispose=function(){}}},Cx=new ze,Yf=new Se;Yf.set(-1,0,0,0,1,0,0,0,1);function Ix(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ch(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,x,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),c(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,x):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),x=y.envMap,S=y.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(S)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Yf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Px(i,t,e,n){let s={},r={};function a(y,x){let S=x.program;n.uniformBlockBinding(y,S,s[y.id])}function o(y,x){let S=s[y.id];S===void 0&&(d(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",g));let A=x.program;n.updateUBOMapping(y,A);let v=t.render.frame;r[y.id]!==v&&(h(y),r[y.id]=v)}function l(y){let x=i.createBuffer(),S=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function h(y){let x=s[y.id],S=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let v=0,_=S.length;v<_;v++){let w=S[v];if(Array.isArray(w))for(let V=0,R=w.length;V<R;V++)c(w[V],v,V,A);else c(w,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(y,x,S,A){if(u(y,x,S,A)===!0){let v=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let V=0;V<_.length;V++){let R=_[V],k=M(R,!0);p(R,y.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function p(y,x,S){typeof y=="number"||typeof y=="boolean"?x[S]=y:y.isMatrix3?(x[S]=y.elements[0],x[S+1]=y.elements[1],x[S+2]=y.elements[2],x[S+3]=0,x[S+4]=y.elements[3],x[S+5]=y.elements[4],x[S+6]=y.elements[5],x[S+7]=0,x[S+8]=y.elements[6],x[S+9]=y.elements[7],x[S+10]=y.elements[8],x[S+11]=0):ArrayBuffer.isView(y)?x.set(y.subarray(0,x.length-S),S):y.toArray(x,S)}function u(y,x,S,A){let v=y.value,_=x+"_"+S;if(Array.isArray(v)){A[_]===void 0&&(A[_]=[]);let w=A[_],V=!1;for(let R=0;R<v.length;R++)f(v[R],w,R)===!0&&(V=!0);return V}return f(v,A,_)}function f(y,x,S){if(x[S]===void 0)return typeof y=="number"||typeof y=="boolean"?x[S]=y:ArrayBuffer.isView(y)?x[S]=y.slice():x[S]=y.clone(),!0;{let A=x[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return x[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function d(y){let x=y.uniforms,S=0,A=16;for(let _=0,w=x.length;_<w;_++){let V=Array.isArray(x[_])?x[_]:[x[_]];for(let R=0,k=V.length;R<k;R++){let N=V[R],E=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(x[_])||Array.isArray(N.value),F=S;for(let D=0,$=E.length;D<$;D++){let O=E[D],H=M(O,L),nt=S%A,j=nt%H.boundary,tt=nt+j;S+=j,tt!==0&&A-tt<H.storage&&(S+=A-tt),D===0&&(F=S),S+=H.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((S-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}let v=S%A;return v>0&&(S+=A-v),y.__size=S,y.__cache={},this}function M(y,x){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",y),x===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){let x=y.target;x.removeEventListener("dispose",g),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var Lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function Dx(){return Ni===null&&(Ni=new ta(Lx,16,16,vs,pi),Ni.name="DFG_LUT",Ni.minFilter=Un,Ni.magFilter=Un,Ni.wrapS=Si,Ni.wrapT=Si,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Vl=class{constructor(t={}){let{canvas:e=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=kn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let M=f,g=new Set([al,rl,sl]),m=new Set([kn,di,wr,Us,el,nl]),y=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,v=null,_=[],w=[],V=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,N=null,E=null,L=null,F=null;this._outputColorSpace=pn;let X=0,D=0,$=null,O=-1,H=null,nt=new We,j=new We,tt=null,q=new re(0),K=0,ht=e.width,ut=e.height,rt=1,Ht=null,et=null,W=new We(0,0,ht,ut),st=new We(0,0,ht,ut),_t=!1,xt=new hs,Gt=new Po,Wt=!1,ne=!1,te=new ze,xe=new Z,we=new We,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function St(){return $===null?rt:1}let U=n;function Ot(T,Y){return e.getContext(T,Y)}let At,Nt,mt,Zt,gt,Ct,C,b,J,Mt,yt,Lt,wt,ct,ot,Ft,Xt,G,dt,Rt,Ut,zt,Yt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),U===null){let Y="webgl2";if(U=Ot(Y,T),U===null)throw Ot(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}P()}catch(T){throw e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),ye("WebGLRenderer: "+T.message),T}function P(){At=new Wg(U),At.init(),Ut=new Tx(U,At),Nt=new Dg(U,At,t,Ut),mt=new wx(U,At),Nt.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),E=U.createFramebuffer(),L=U.createFramebuffer(),F=U.createFramebuffer(),Zt=new Yg(U),gt=new hx,Ct=new Ex(U,At,mt,gt,Nt,Ut,Zt),C=new Hg(R),b=new qp(U),zt=new Pg(U,b),J=new Xg(U,b,Zt,zt),Mt=new $g(U,J,b,zt,Zt),G=new Zg(U,Nt,Ct),ot=new Ng(gt),yt=new cx(R,C,At,Nt,zt,ot),Lt=new Ix(R,gt),wt=new fx,ct=new xx(At),Xt=new Ig(R,C,mt,Mt,d,l),Ft=new bx(R,Mt,Nt),Yt=new Px(U,Zt,Nt,mt),dt=new Lg(U,At,Zt),Rt=new qg(U,At,Zt),Zt.programs=yt.programs,R.capabilities=Nt,R.extensions=At,R.properties=gt,R.renderLists=wt,R.shadowMap=Ft,R.state=mt,R.info=Zt}M!==kn&&(V=new Kg(M,e.width,e.height,o,s,r));let B=new bh(R,U);this.xr=B,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=At.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=At.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(T){T===void 0||T===rt||(rt=T,this.setSize(ht,ut,!1))},this.getSize=function(T){return T.set(ht,ut)},this.setSize=function(T,Y,pt=!0){if(B.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=T,ut=Y,e.width=Math.floor(T*rt),e.height=Math.floor(Y*rt),pt===!0&&(e.style.width=T+"px",e.style.height=Y+"px"),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,T,Y)},this.getDrawingBufferSize=function(T){return T.set(ht*rt,ut*rt).floor()},this.setDrawingBufferSize=function(T,Y,pt){ht=T,ut=Y,rt=pt,e.width=Math.floor(T*pt),e.height=Math.floor(Y*pt),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,T,Y)},this.setEffects=function(T){if(M===kn){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let Y=0;Y<T.length;Y++)if(T[Y].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(nt)},this.getViewport=function(T){return T.copy(W)},this.setViewport=function(T,Y,pt,at){T.isVector4?W.set(T.x,T.y,T.z,T.w):W.set(T,Y,pt,at),mt.viewport(nt.copy(W).multiplyScalar(St()).round())},this.getScissor=function(T){return T.copy(st)},this.setScissor=function(T,Y,pt,at){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,Y,pt,at),mt.scissor(j.copy(st).multiplyScalar(St()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(T){mt.setScissorTest(_t=T)},this.setOpaqueSort=function(T){Ht=T},this.setTransparentSort=function(T){et=T},this.getClearColor=function(T){return T.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(T=!0,Y=!0,pt=!0){let at=0;if(T){let lt=!1;if($!==null){let Vt=$.texture.format;lt=g.has(Vt)}if(lt){let Vt=$.texture.type,se=m.has(Vt),qt=Xt.getClearColor(),Kt=Xt.getClearAlpha(),ce=qt.r,ge=qt.g,I=qt.b;se?(y[0]=ce,y[1]=ge,y[2]=I,y[3]=Kt,U.clearBufferuiv(U.COLOR,0,y)):(x[0]=ce,x[1]=ge,x[2]=I,x[3]=Kt,U.clearBufferiv(U.COLOR,0,x))}else at|=U.COLOR_BUFFER_BIT}Y&&(at|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(at|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&U.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),V!==null&&V.dispose(),Xt.dispose(),wt.dispose(),ct.dispose(),Ct.dispose(),gt.dispose(),C.dispose(),Mt.dispose(),J.dispose(),zt.dispose(),Yt.dispose(),yt.dispose(),B.dispose(),B.removeEventListener("sessionstart",vn),B.removeEventListener("sessionend",Mn),fn.stop()};function Q(T){T.preventDefault(),rh("WebGLRenderer: Context Lost."),k=!0}function bt(){rh("WebGLRenderer: Context Restored."),k=!1;let T=Zt.autoReset,Y=Ft.enabled,pt=Ft.autoUpdate,at=Ft.needsUpdate,lt=Ft.type;P(),Zt.autoReset=T,Ft.enabled=Y,Ft.autoUpdate=pt,Ft.needsUpdate=at,Ft.type=lt}function ft(T){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bt(T){let Y=T.target;Y.removeEventListener("dispose",Bt),be(Y)}function be(T){oe(T),gt.remove(T)}function oe(T){let Y=gt.get(T).programs;Y!==void 0&&(Y.forEach(function(pt){yt.releaseProgram(pt)}),(T.isShaderMaterial||T.isNodeMaterial)&&yt.releaseShaderCache(T))}this.renderBufferDirect=function(T,Y,pt,at,lt,Vt){Y===null&&(Y=ue);let se=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,qt=Ue(T,Y,pt,at,lt);mt.setMaterial(at,se);let Kt=pt.index,ce=1;if(at.wireframe===!0){if(Kt=J.getWireframeAttribute(pt),Kt===void 0)return;ce=2}let ge=pt.drawRange,I=pt.attributes.position,z=ge.start*ce,it=(ge.start+ge.count)*ce;Vt!==null&&(z=Math.max(z,Vt.start*ce),it=Math.min(it,(Vt.start+Vt.count)*ce)),Kt!==null?(z=Math.max(z,0),it=Math.min(it,Kt.count)):I!=null&&(z=Math.max(z,0),it=Math.min(it,I.count));let vt=it-z;if(vt<0||vt===1/0)return;zt.setup(lt,at,qt,pt,Kt);let Et,Tt=dt;if(Kt!==null&&(Et=b.get(Kt),Tt=Rt,Tt.setIndex(Et)),lt.isMesh)at.wireframe===!0?(mt.setLineWidth(at.wireframeLinewidth*St()),Tt.setMode(U.LINES)):Tt.setMode(U.TRIANGLES);else if(lt.isLine){let Qt=at.linewidth;Qt===void 0&&(Qt=1),mt.setLineWidth(Qt*St()),lt.isLineSegments?Tt.setMode(U.LINES):lt.isLineLoop?Tt.setMode(U.LINE_LOOP):Tt.setMode(U.LINE_STRIP)}else lt.isPoints?Tt.setMode(U.POINTS):lt.isSprite&&Tt.setMode(U.TRIANGLES);if(lt.isBatchedMesh)if(At.get("WEBGL_multi_draw"))Tt.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let Qt=lt._multiDrawStarts,It=lt._multiDrawCounts,he=lt._multiDrawCount,$t=Kt?b.get(Kt).bytesPerElement:1,ae=gt.get(at).currentProgram.getUniforms();for(let me=0;me<he;me++)ae.setValue(U,"_gl_DrawID",me),Tt.render(Qt[me]/$t,It[me])}else if(lt.isInstancedMesh)Tt.renderInstances(z,vt,lt.count);else if(pt.isInstancedBufferGeometry){let Qt=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,It=Math.min(pt.instanceCount,Qt);Tt.renderInstances(z,vt,It)}else Tt.render(z,vt)};function Ee(T,Y,pt,at){N!==null&&T.isNodeMaterial&&N.setObject(at,T),Wt===!0&&ot.setState(T,pt,!1),T.transparent===!0&&T.side===Je&&T.forceSinglePass===!1?(T.side=mn,T.needsUpdate=!0,Ne(T,Y,at),T.side=xs,T.needsUpdate=!0,Ne(T,Y,at),T.side=Je):Ne(T,Y,at)}this.compile=function(T,Y,pt=null){pt===null&&(pt=T),N!==null&&N.renderStart(T,Y,pt),v=ct.get(pt),v.init(Y),w.push(v),pt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Y.layers)&&(v.pushLight(lt),lt.castShadow&&v.pushShadow(lt))}),T!==pt&&T.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Y.layers)&&(v.pushLight(lt),lt.castShadow&&v.pushShadow(lt))}),v.setupLights(),N!==null&&N.updateLights(v.state.lightsArray),ne=this.localClippingEnabled,Wt=ot.init(this.clippingPlanes,ne),Wt===!0&&ot.setGlobalState(this.clippingPlanes,Y),N!==null&&Ft.render(v.state.shadowsArray,pt,Y);let at=new Set;return T.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let Vt=lt.material;if(Vt)if(Array.isArray(Vt))for(let se=0;se<Vt.length;se++){let qt=Vt[se];Ee(qt,pt,Y,lt),at.add(qt)}else Ee(Vt,pt,Y,lt),at.add(Vt)}),v=w.pop(),N!==null&&N.renderEnd(),at},this.compileAsync=function(T,Y,pt=null){let at=this.compile(T,Y,pt);return new Promise(lt=>{function Vt(){if(at.forEach(function(se){let Kt=gt.get(se).currentProgram;(Kt===void 0||Kt.isReady())&&at.delete(se)}),at.size===0){lt(T);return}setTimeout(Vt,10)}At.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let Ye=null;function Xn(T){Ye&&Ye(T)}function vn(){fn.stop()}function Mn(){fn.start()}let fn=new Of;fn.setAnimationLoop(Xn),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(T){Ye=T,B.setAnimationLoop(T),T===null?fn.stop():fn.start()},B.addEventListener("sessionstart",vn),B.addEventListener("sessionend",Mn),this.render=function(T,Y){if(Y!==void 0&&Y.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;N!==null&&N.renderStart(T,Y);let pt=B.enabled===!0&&B.isPresenting===!0,at=V!==null&&($===null||pt)&&V.begin(R,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(Y),Y=B.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,Y,$),v=ct.get(T,w.length),v.init(Y),v.state.textureUnits=Ct.getTextureUnits(),w.push(v),te.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Gt.setFromArrayCamera(Y):xt.setFromProjectionMatrix(te,ri,Y.reversedDepth),ne=this.localClippingEnabled,Wt=ot.init(this.clippingPlanes,ne),A=wt.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let se=R.xr.getDepthSensingMesh();se!==null&&Pt(se,Y,-1/0,R.sortObjects)}Pt(T,Y,0,R.sortObjects),A.finish(),N!==null&&N.updateLights(v.state.lightsArray),R.sortObjects===!0&&A.sort(Ht,et),de=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,de&&Xt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&ot.beginShadows();let lt=v.state.shadowsArray;if(Ft.render(lt,T,Y),Wt===!0&&ot.endShadows(),(at&&V.hasRenderPass())===!1){let se=A.opaque,qt=A.transmissive;if(v.setupLights(),Y.isArrayCamera){let Kt=Y.cameras;if(qt.length>0)for(let ce=0,ge=Kt.length;ce<ge;ce++){let I=Kt[ce];ie(se,qt,T,I)}de&&Xt.render(T);for(let ce=0,ge=Kt.length;ce<ge;ce++){let I=Kt[ce];Jt(A,T,I,I.viewport)}}else qt.length>0&&ie(se,qt,T,Y),de&&Xt.render(T),Jt(A,T,Y)}$!==null&&D===0&&(Ct.updateMultisampleRenderTarget($),Ct.updateRenderTargetMipmap($)),at&&V.end(R),T.isScene===!0&&T.onAfterRender(R,T,Y),zt.resetDefaultState(),O=-1,H=null,w.pop(),w.length>0?(v=w[w.length-1],Ct.setTextureUnits(v.state.textureUnits),Wt===!0&&ot.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,N!==null&&N.renderEnd()};function Pt(T,Y,pt,at){if(T.visible===!1)return;if(T.layers.test(Y.layers)){if(T.isGroup)pt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Y);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){let se=Y.isArrayCamera?Gt:xt;if(!T.frustumCulled||T.intersectsFrustum(se)){at&&we.setFromMatrixPosition(T.matrixWorld).applyMatrix4(te);let qt=Mt.update(T),Kt=T.material;Kt.visible&&A.push(T,qt,Kt,pt,we.z,null,Y)}}else if(T.isMesh||T.isLine||T.isPoints){let se=Y.isArrayCamera?Gt:xt;if(!T.frustumCulled||T.intersectsFrustum(se)){let qt=Mt.update(T),Kt=T.material;if(at&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),we.copy(T.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),we.copy(qt.boundingSphere.center)),we.applyMatrix4(T.matrixWorld).applyMatrix4(te)),Array.isArray(Kt)){let ce=qt.groups;for(let ge=0,I=ce.length;ge<I;ge++){let z=ce[ge],it=Kt[z.materialIndex];it&&it.visible&&A.push(T,qt,it,pt,we.z,z,Y)}}else Kt.visible&&A.push(T,qt,Kt,pt,we.z,null,Y)}}}let Vt=T.children;for(let se=0,qt=Vt.length;se<qt;se++)Pt(Vt[se],Y,pt,at)}function Jt(T,Y,pt,at){let{opaque:lt,transmissive:Vt,transparent:se}=T;v.setupLightsView(pt),Wt===!0&&ot.setGlobalState(R.clippingPlanes,pt),at&&mt.viewport(nt.copy(at)),lt.length>0&&Te(lt,Y,pt),Vt.length>0&&Te(Vt,Y,pt),se.length>0&&Te(se,Y,pt),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function ie(T,Y,pt,at){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[at.id]===void 0){let z=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[at.id]=new Kn(1,1,{generateMipmaps:!0,type:z?pi:kn,minFilter:Ns,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let Vt=v.state.transmissionRenderTarget[at.id],se=at.viewport||nt;Vt.setSize(se.z*R.transmissionResolutionScale,se.w*R.transmissionResolutionScale);let qt=R.getRenderTarget(),Kt=R.getActiveCubeFace(),ce=R.getActiveMipmapLevel();R.setRenderTarget(Vt),R.getClearColor(q),K=R.getClearAlpha(),K<1&&R.setClearColor(16777215,.5),R.clear(),de&&Xt.render(pt);let ge=R.toneMapping;R.toneMapping=Li;let I=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),v.setupLightsView(at),Wt===!0&&ot.setGlobalState(R.clippingPlanes,at),Te(T,pt,at),Ct.updateMultisampleRenderTarget(Vt),Ct.updateRenderTargetMipmap(Vt),At.has("WEBGL_multisampled_render_to_texture")===!1){let z=!1;for(let it=0,vt=Y.length;it<vt;it++){let Et=Y[it],{object:Tt,geometry:Qt,material:It,group:he}=Et;if(It.side===Je&&Tt.layers.test(at.layers)){let $t=It.side;It.side=mn,It.needsUpdate=!0,Ae(Tt,pt,at,Qt,It,he),It.side=$t,It.needsUpdate=!0,z=!0}}z===!0&&(Ct.updateMultisampleRenderTarget(Vt),Ct.updateRenderTargetMipmap(Vt))}R.setRenderTarget(qt,Kt,ce),R.setClearColor(q,K),I!==void 0&&(at.viewport=I),R.toneMapping=ge}function Te(T,Y,pt){let at=Y.isScene===!0?Y.overrideMaterial:null;for(let lt=0,Vt=T.length;lt<Vt;lt++){let se=T[lt],{object:qt,geometry:Kt,group:ce}=se,ge=se.material;ge.allowOverride===!0&&at!==null&&(ge=at),qt.layers.test(pt.layers)&&Ae(qt,Y,pt,Kt,ge,ce)}}function Ae(T,Y,pt,at,lt,Vt){N!==null&&lt.isNodeMaterial&&N.setObject(T,lt),T.onBeforeRender(R,Y,pt,at,lt,Vt),T.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),lt.onBeforeRender(R,Y,pt,at,T,Vt),lt.transparent===!0&&lt.side===Je&&lt.forceSinglePass===!1?(lt.side=mn,lt.needsUpdate=!0,R.renderBufferDirect(pt,Y,at,lt,T,Vt),lt.side=xs,lt.needsUpdate=!0,R.renderBufferDirect(pt,Y,at,lt,T,Vt),lt.side=Je):R.renderBufferDirect(pt,Y,at,lt,T,Vt),T.onAfterRender(R,Y,pt,at,lt,Vt)}function Pe(T){let Y=0;for(let pt of T)pt.texture!==null&&Y++;return Y}function Ne(T,Y,pt){Y.isScene!==!0&&(Y=ue);let at=gt.get(T),lt=v.state.lights,Vt=v.state.shadowsArray,se=lt.state.version,qt=yt.getParameters(T,lt.state,Vt,Y,pt,v.state.lightProbeGridArray),Kt=yt.getProgramCacheKey(qt),ce=at.programs;at.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?Y.environment:null,at.fog=Y.fog;let ge=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;at.envMap=C.get(T.envMap||at.environment,ge),at.envMapRotation=at.environment!==null&&T.envMap===null?Y.environmentRotation:T.envMapRotation,ce===void 0&&(T.addEventListener("dispose",Bt),ce=new Map,at.programs=ce,at.programVariants=new Map);let I=ce.get(Kt);if(I!==void 0){if(at.currentProgram===I&&at.lightsStateVersion===se)return es(T,qt),I}else qt.uniforms=yt.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,pt,qt),T.onBeforeCompile(qt,R),I=yt.acquireProgram(qt,Kt),ce.set(Kt,I),at.uniforms=qt.uniforms;let z=at.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(z.clippingPlanes=ot.uniform),es(T,qt),at.needsLights=tn(T),at.lightsStateVersion=se,at.needsLights&&(z.ambientLightColor.value=lt.state.ambient,z.sunLights.value=lt.state.sun,z.sunLightShadows.value=lt.state.sunShadow,z.directionalLights.value=lt.state.directional,z.directionalLightShadows.value=lt.state.directionalShadow,z.spotLights.value=lt.state.spot,z.spotLightShadows.value=lt.state.spotShadow,z.rectAreaLights.value=lt.state.rectArea,z.ltc_1.value=lt.state.rectAreaLTC1,z.ltc_2.value=lt.state.rectAreaLTC2,z.pointLights.value=lt.state.point,z.pointLightShadows.value=lt.state.pointShadow,z.hemisphereLights.value=lt.state.hemi,z.sunShadowMatrix.value=lt.state.sunShadowMatrix,z.sunShadowCascade.value=lt.state.sunShadowCascade,z.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,z.spotLightMatrix.value=lt.state.spotLightMatrix,z.spotLightMap.value=lt.state.spotLightMap,z.pointShadowMatrix.value=lt.state.pointShadowMatrix),at.numLightProbeGrids=Pe(v.state.lightProbeGridArray),at.currentProgram=I,at.uniformsList=null,I}function Oe(T,Y,pt,at,lt){let Vt=gt.get(T),se=Vt.currentProgram.id+","+at+","+lt,qt=Vt.programVariants.get(se);return qt===void 0?(qt=Ne(T,Y,pt),Vt.programVariants.set(se,qt)):(Vt.currentProgram=qt,Vt.uniformsList=null,Vt.outputColorSpace=at,Vt.toneMapping=lt),qt}function Ln(T){if(T.uniformsList===null){let Y=T.currentProgram.getUniforms();T.uniformsList=Er.seqWithValue(Y.seq,T.uniforms)}return T.uniformsList}function es(T,Y){let pt=gt.get(T);pt.outputColorSpace=Y.outputColorSpace,pt.batching=Y.batching,pt.batchingColor=Y.batchingColor,pt.instancing=Y.instancing,pt.instancingColor=Y.instancingColor,pt.instancingMorph=Y.instancingMorph,pt.skinning=Y.skinning,pt.morphTargets=Y.morphTargets,pt.morphNormals=Y.morphNormals,pt.morphColors=Y.morphColors,pt.morphTargetsCount=Y.morphTargetsCount,pt.numClippingPlanes=Y.numClippingPlanes,pt.numIntersection=Y.numClipIntersection,pt.vertexAlphas=Y.vertexAlphas,pt.vertexTangents=Y.vertexTangents,pt.toneMapping=Y.toneMapping}function Ue(T,Y,pt,at,lt){Y.isScene!==!0&&(Y=ue),Ct.resetTextureUnits();let Vt=Y.fog,se=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?Y.environment:null,qt=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Le.workingColorSpace,Kt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,ce=C.get(at.envMap||se,Kt),ge=at.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,I=!!pt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),z=!!pt.morphAttributes.position,it=!!pt.morphAttributes.normal,vt=!!pt.morphAttributes.color,Et=Li;at.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Et=R.toneMapping);let Tt=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Qt=Tt!==void 0?Tt.length:0,It=gt.get(at),he=v.state.lights;if(Wt===!0&&(ne===!0||T!==H)){let Ve=T===H&&at.id===O;ot.setState(at,T,Ve)}let $t=!1,ae=!1;at.version===It.__version?It.needsLights&&It.lightsStateVersion!==he.state.version||lt.isBatchedMesh&&It.batching===!1||!lt.isBatchedMesh&&It.batching===!0||lt.isBatchedMesh&&It.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&It.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&It.instancing===!1||!lt.isInstancedMesh&&It.instancing===!0||lt.isSkinnedMesh&&It.skinning===!1||!lt.isSkinnedMesh&&It.skinning===!0||lt.isInstancedMesh&&It.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&It.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&It.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&It.instancingMorph===!1&&lt.morphTexture!==null||It.envMap!==ce||at.fog===!0&&It.fog!==Vt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==ot.numPlanes||It.numIntersection!==ot.numIntersection)||It.vertexAlphas!==ge||It.vertexTangents!==I||It.morphTargets!==z||It.morphNormals!==it||It.morphColors!==vt||It.morphTargetsCount!==Qt||It.numLightProbeGrids!==Pe(v.state.lightProbeGridArray)?$t=!0:(It.outputColorSpace!==qt||It.toneMapping!==Et)&&(ae=!0):($t=!0,It.__version=at.version);let me=It.currentProgram;($t===!0||ae===!0)&&(me=ae===!0?Oe(at,Y,lt,qt,Et):Ne(at,Y,lt),N&&at.isNodeMaterial&&N.onUpdateProgram(at,me,It));let He=!1,dn=!1,xi=!1,De=me.getUniforms(),en=It.uniforms;if(mt.useProgram(me.program)&&(He=!0,dn=!0,xi=!0),at.id!==O&&(O=at.id,dn=!0),He||H!==T){mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),De.setValue(U,"projectionMatrix",T.projectionMatrix),De.setValue(U,"viewMatrix",T.matrixWorldInverse);let nn=De.map.cameraPosition;nn!==void 0&&nn.setValue(U,xe.setFromMatrixPosition(T.matrixWorld)),Nt.logarithmicDepthBuffer&&De.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&De.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),H!==T&&(H=T,dn=!0,xi=!0)}if(It.needsLights&&(he.state.sunShadowMap.length>0&&De.setValue(U,"sunShadowMap",he.state.sunShadowMap,Ct),he.state.directionalShadowMap.length>0&&De.setValue(U,"directionalShadowMap",he.state.directionalShadowMap,Ct),he.state.spotShadowMap.length>0&&De.setValue(U,"spotShadowMap",he.state.spotShadowMap,Ct),he.state.pointShadowMap.length>0&&De.setValue(U,"pointShadowMap",he.state.pointShadowMap,Ct)),lt.isSkinnedMesh){De.setOptional(U,lt,"bindMatrix"),De.setOptional(U,lt,"bindMatrixInverse");let Ve=lt.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),De.setValue(U,"boneTexture",Ve.boneTexture,Ct))}lt.isBatchedMesh&&(De.setOptional(U,lt,"batchingTexture"),De.setValue(U,"batchingTexture",lt._matricesTexture,Ct),De.setOptional(U,lt,"batchingIdTexture"),De.setValue(U,"batchingIdTexture",lt._indirectTexture,Ct),De.setOptional(U,lt,"batchingColorTexture"),lt._colorsTexture!==null&&De.setValue(U,"batchingColorTexture",lt._colorsTexture,Ct));let Dn=pt.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&G.update(lt,pt,me),(dn||It.receiveShadow!==lt.receiveShadow)&&(It.receiveShadow=lt.receiveShadow,De.setValue(U,"receiveShadow",lt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&Y.environment!==null&&(en.envMapIntensity.value=Y.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Dx()),dn){if(De.setValue(U,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&qe(en,xi),Vt&&at.fog===!0&&Lt.refreshFogUniforms(en,Vt),Lt.refreshMaterialUniforms(en,at,rt,ut,v.state.transmissionRenderTarget[T.id]),It.needsLights&&It.numLightProbeGrids>0){let Ve=S,nn=0;for(let yi of v.state.lightProbeGridArray)yi.texture!==null&&(Ve.textures[nn]=yi.texture,Ve.min[nn]=yi.boundingBox.min,Ve.max[nn]=yi.boundingBox.max,Ve.resolution[nn]=yi.resolution,Ve.intensity[nn]=yi.intensity,nn++);for(let yi in Ve)Ve[yi].length=nn;en.probesSH.value=Ve.textures,en.probesMin.value=Ve.min,en.probesMax.value=Ve.max,en.probesResolution.value=Ve.resolution,en.probesIntensity.value=Ve.intensity}Er.upload(U,Ln(It),en,Ct)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Er.upload(U,Ln(It),en,Ct),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&De.setValue(U,"center",lt.center),De.setValue(U,"modelViewMatrix",lt.modelViewMatrix),De.setValue(U,"normalMatrix",lt.normalMatrix),De.setValue(U,"modelMatrix",lt.matrixWorld),at.uniformsGroups!==void 0){let Ve=at.uniformsGroups;for(let nn=0,yi=Ve.length;nn<yi;nn++){let Fh=Ve[nn];Yt.update(Fh,me),Yt.bind(Fh,me)}}return me}function qe(T,Y){T.ambientLightColor.needsUpdate=Y,T.sunLights.needsUpdate=Y,T.sunLightShadows.needsUpdate=Y,T.directionalLights.needsUpdate=Y,T.directionalLightShadows.needsUpdate=Y,T.pointLights.needsUpdate=Y,T.pointLightShadows.needsUpdate=Y,T.spotLights.needsUpdate=Y,T.spotLightShadows.needsUpdate=Y,T.rectAreaLights.needsUpdate=Y,T.hemisphereLights.needsUpdate=Y}function tn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,Y,pt){let at=gt.get(T);at.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),gt.get(T.texture).__webglTexture=Y,gt.get(T.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:pt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,Y){let pt=gt.get(T);pt.__webglFramebuffer=Y,pt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(T,Y=0,pt=0){$=T,X=Y,D=pt;let at=null,lt=!1,Vt=!1;if(T){let qt=gt.get(T);if(qt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(U.FRAMEBUFFER,qt.__webglFramebuffer),nt.copy(T.viewport),j.copy(T.scissor),tt=T.scissorTest,mt.viewport(nt),mt.scissor(j),mt.setScissorTest(tt),O=-1;return}else if(qt.__webglFramebuffer===void 0)Ct.setupRenderTarget(T);else if(qt.__hasExternalTextures)Ct.rebindTextures(T,gt.get(T.texture).__webglTexture,gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ge=T.depthTexture;if(qt.__boundDepthTexture!==ge){if(ge!==null&&gt.has(ge)&&(T.width!==ge.image.width||T.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(T)}}let Kt=T.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Vt=!0);let ce=gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ce[Y])?at=ce[Y][pt]:at=ce[Y],lt=!0):T.samples>0&&Ct.useMultisampledRTT(T)===!1?at=gt.get(T).__webglMultisampledFramebuffer:Array.isArray(ce)?at=ce[pt]:at=ce,nt.copy(T.viewport),j.copy(T.scissor),tt=T.scissorTest}else nt.copy(W).multiplyScalar(rt).round(),j.copy(st).multiplyScalar(rt).round(),tt=_t;if(pt!==0&&(at=E),mt.bindFramebuffer(U.FRAMEBUFFER,at)&&mt.drawBuffers(T,at),mt.viewport(nt),mt.scissor(j),mt.setScissorTest(tt),lt){let qt=gt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Y,qt.__webglTexture,pt)}else if(Vt){let qt=Y;for(let Kt=0;Kt<T.textures.length;Kt++){let ce=gt.get(T.textures[Kt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Kt,ce.__webglTexture,pt,qt)}}else if(T!==null&&pt!==0){let qt=gt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qt.__webglTexture,pt)}O=-1};function on(T){let Y=gt.get(T);return(Y.__readFormat!==T.format||Y.__readType!==T.type)&&(Y.__readFormat=T.format,Y.__readType=T.type,Y.__formatReadable=Nt.textureFormatReadable(T.format),Y.__typeReadable=Nt.textureTypeReadable(T.type)),Y}this.readRenderTargetPixels=function(T,Y,pt,at,lt,Vt,se,qt=0){if(!(T&&T.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&se!==void 0&&(Kt=Kt[se]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt){let ce=mt.getBoundFramebuffer(U.READ_FRAMEBUFFER);mt.bindFramebuffer(U.READ_FRAMEBUFFER,Kt);try{let ge=T.textures[qt],I=ge.format,z=ge.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+qt);let it=on(ge);if(it.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=T.width-at&&pt>=0&&pt<=T.height-lt&&U.readPixels(Y,pt,at,lt,Ut.convert(I),Ut.convert(z),Vt)}finally{mt.bindFramebuffer(U.READ_FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(T,Y,pt,at,lt,Vt,se,qt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&se!==void 0&&(Kt=Kt[se]),Array.isArray(Kt)&&(Kt=Kt[0]),Kt)if(Y>=0&&Y<=T.width-at&&pt>=0&&pt<=T.height-lt){let ce=mt.getBoundFramebuffer(U.READ_FRAMEBUFFER);mt.bindFramebuffer(U.READ_FRAMEBUFFER,Kt);let ge=T.textures[qt],I=ge.format,z=ge.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+qt);let it=on(ge);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.bufferData(U.PIXEL_PACK_BUFFER,Vt.byteLength,U.STREAM_READ),U.readPixels(Y,pt,at,lt,Ut.convert(I),Ut.convert(z),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(U.READ_FRAMEBUFFER,ce);let Et=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await sf(U,Et,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Vt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(vt),U.deleteSync(Et),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,Y=null,pt=0){let at=Math.pow(2,-pt),lt=Math.floor(T.image.width*at),Vt=Math.floor(T.image.height*at),se=Y!==null?Y.x:0,qt=Y!==null?Y.y:0;Ct.setTexture2D(T,0),mt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,pt,0,0,se,qt,lt,Vt),mt.unbindTexture()},this.copyTextureToTexture=function(T,Y,pt=null,at=null,lt=0,Vt=0){let se,qt,Kt,ce,ge,I,z,it,vt,Et=T.isCompressedTexture?T.mipmaps[Vt]:T.image;if(pt!==null)se=pt.max.x-pt.min.x,qt=pt.max.y-pt.min.y,Kt=pt.isBox3?pt.max.z-pt.min.z:1,ce=pt.min.x,ge=pt.min.y,I=pt.isBox3?pt.min.z:0;else{let De=Math.pow(2,-lt);se=Math.floor(T.width*De),qt=Math.floor(T.height*De),T.isDataArrayTexture?Kt=Et.depth:T.isData3DTexture?Kt=Math.floor(Et.depth*De):Kt=1,ce=0,ge=0,I=0}at!==null?(z=at.x,it=at.y,vt=at.z):(z=0,it=0,vt=0);let Tt=Ut.convert(Y.format),Qt=Ut.convert(Y.type),It;Y.isData3DTexture?(Ct.setTexture3D(Y,0),It=U.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ct.setTexture2DArray(Y,0),It=U.TEXTURE_2D_ARRAY):(Ct.setTexture2D(Y,0),It=U.TEXTURE_2D),mt.activeTexture(U.TEXTURE0),mt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Y.flipY),mt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),mt.pixelStorei(U.UNPACK_ALIGNMENT,Y.unpackAlignment);let he=mt.getParameter(U.UNPACK_ROW_LENGTH),$t=mt.getParameter(U.UNPACK_IMAGE_HEIGHT),ae=mt.getParameter(U.UNPACK_SKIP_PIXELS),me=mt.getParameter(U.UNPACK_SKIP_ROWS),He=mt.getParameter(U.UNPACK_SKIP_IMAGES);mt.pixelStorei(U.UNPACK_ROW_LENGTH,Et.width),mt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Et.height),mt.pixelStorei(U.UNPACK_SKIP_PIXELS,ce),mt.pixelStorei(U.UNPACK_SKIP_ROWS,ge),mt.pixelStorei(U.UNPACK_SKIP_IMAGES,I);let dn=T.isDataArrayTexture||T.isData3DTexture,xi=Y.isDataArrayTexture||Y.isData3DTexture;if(T.isDepthTexture){let De=gt.get(T),en=gt.get(Y),Dn=gt.get(De.__renderTarget),Ve=gt.get(en.__renderTarget);mt.bindFramebuffer(U.READ_FRAMEBUFFER,Dn.__webglFramebuffer),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let nn=0;nn<Kt;nn++)dn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(T).__webglTexture,lt,I+nn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(Y).__webglTexture,Vt,vt+nn)),U.blitFramebuffer(ce,ge,ce+se,ge+qt,z,it,z+se,it+qt,U.DEPTH_BUFFER_BIT,U.NEAREST);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(lt!==0||T.isRenderTargetTexture||gt.has(T)){let De=gt.get(T),en=gt.get(Y);mt.bindFramebuffer(U.READ_FRAMEBUFFER,L),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let Dn=0;Dn<Kt;Dn++)dn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.__webglTexture,lt,I+Dn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,lt),xi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,en.__webglTexture,Vt,vt+Dn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,en.__webglTexture,Vt),lt!==0?U.blitFramebuffer(ce,ge,ce+se,ge+qt,z,it,z+se,it+qt,U.COLOR_BUFFER_BIT,U.NEAREST):xi?U.copyTexSubImage3D(It,Vt,z,it,vt+Dn,ce,ge,se,qt):U.copyTexSubImage2D(It,Vt,z,it,ce,ge,se,qt);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xi?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(It,Vt,z,it,vt,se,qt,Kt,Tt,Qt,Et.data):Y.isCompressedArrayTexture?U.compressedTexSubImage3D(It,Vt,z,it,vt,Et.width,Et.height,Kt,Tt,Et.data):U.texSubImage3D(It,Vt,z,it,vt,se,qt,Kt,Tt,Qt,Et):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Vt,z,it,se,qt,Tt,Qt,Et.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Vt,z,it,Et.width,Et.height,Tt,Et.data):U.texSubImage2D(U.TEXTURE_2D,Vt,z,it,se,qt,Tt,Qt,Et);mt.pixelStorei(U.UNPACK_ROW_LENGTH,he),mt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,$t),mt.pixelStorei(U.UNPACK_SKIP_PIXELS,ae),mt.pixelStorei(U.UNPACK_SKIP_ROWS,me),mt.pixelStorei(U.UNPACK_SKIP_IMAGES,He),Vt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&U.generateMipmap(It),mt.unbindTexture()},this.initRenderTarget=function(T){gt.get(T).__webglFramebuffer===void 0&&Ct.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ct.setTextureCube(T,0):T.isData3DTexture?Ct.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ct.setTexture2DArray(T,0):Ct.setTexture2D(T,0),mt.unbindTexture()},this.resetState=function(){X=0,D=0,$=null,mt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var Zf={type:"change"},Eh={type:"start"},Jf={type:"end"},Xl=new cs,$f=new Zn,Nx=Math.cos(70*Ol.DEG2RAD),xn=new Z,Gn=2*Math.PI,Fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wh=1e-6,ql=class extends ba{constructor(t,e=null){super(t,e),this.state=Fe.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gs.ROTATE,MIDDLE:gs.DOLLY,RIGHT:gs.PAN},this.touches={ONE:_s.ROTATE,TWO:_s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new Jn,this._lastTargetPosition=new Z,this._quat=new Jn().setFromUnitVectors(t.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mr,this._sphericalDelta=new Mr,this._scale=1,this._panOffset=new Z,this._rotateStart=new kt,this._rotateEnd=new kt,this._rotateDelta=new kt,this._panStart=new kt,this._panEnd=new kt,this._panDelta=new kt,this._dollyStart=new kt,this._dollyEnd=new kt,this._dollyDelta=new kt,this._dollyDirection=new Z,this._mouse=new kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fx.bind(this),this._onPointerDown=Ux.bind(this),this._onPointerUp=Ox.bind(this),this._onContextMenu=Wx.bind(this),this._onMouseWheel=kx.bind(this),this._onKeyDown=Gx.bind(this),this._onTouchStart=Vx.bind(this),this._onTouchMove=Hx.bind(this),this._onMouseDown=Bx.bind(this),this._onMouseMove=zx.bind(this),this._interceptControlDown=Xx.bind(this),this._interceptControlUp=qx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Zf),this.update(),this.state=Fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;xn.copy(e).sub(this.target),xn.applyQuaternion(this._quat),this._spherical.setFromVector3(xn),this.autoRotate&&this.state===Fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),s<-Math.PI?s+=Gn:s>Math.PI&&(s-=Gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(xn.setFromSpherical(this._spherical),xn.applyQuaternion(this._quatInverse),e.copy(this.target).add(xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=xn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new Z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new Z(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Xl.origin.copy(this.object.position),Xl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xl.direction))<Nx?this.object.lookAt(this.target):($f.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xl.intersectPlane($f,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wh||this._lastTargetPosition.distanceToSquared(this.target)>wh?(this.dispatchEvent(Zf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Gn/60*this.autoRotateSpeed*t:Gn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xn.setFromMatrixColumn(e,0),xn.multiplyScalar(-t),this._panOffset.add(xn)}_panUp(t,e){this.screenSpacePanning===!0?xn.setFromMatrixColumn(e,1):(xn.setFromMatrixColumn(e,0),xn.crossVectors(this.object.up,xn)),xn.multiplyScalar(t),this._panOffset.add(xn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;xn.copy(s).sub(this.target);let r=xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ux(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Fx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ox(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jf),this.state=Fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Bx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Fe.DOLLY;break;case gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Fe.ROTATE}break;case gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Fe.PAN}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(Eh)}function zx(i){switch(this.state){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function kx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Fe.NONE||(i.preventDefault(),this.dispatchEvent(Eh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Jf))}function Gx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Vx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case _s.ROTATE:if(this.enableRotate===!1){this.state=Fe.NONE;break}this._handleTouchStartRotate(i),this.state=Fe.TOUCH_ROTATE;break;case _s.PAN:if(this.enablePan===!1){this.state=Fe.NONE;break}this._handleTouchStartPan(i),this.state=Fe.TOUCH_PAN;break;default:this.state=Fe.NONE}break;case 2:switch(this.touches.TWO){case _s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Fe.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Fe.TOUCH_DOLLY_ROTATE;break;default:this.state=Fe.NONE}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(Eh)}function Hx(i){switch(this._trackPointer(i),this.state){case Fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Fe.NONE}}function Wx(i){this.enabled!==!1&&i.preventDefault()}function Xx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $i(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new $e;l.morphTargetsRelative=o;let h=0;for(let c=0;c<i.length;++c){let p=i[c],u=0,f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in p.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(p.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in p.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(p.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=p.index.count;else if(p.attributes.position!==void 0)d=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,p=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let d=0;d<f.count;++d)p.push(f.getX(d)+c);c+=i[u].attributes.position.count}l.setIndex(p)}for(let c in r){let p=Kf(r[c]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,p)}for(let c in a){let p=a[c][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<p;++u){let f=[];for(let M=0;M<a[c].length;++M)f.push(a[c][M][u]);let d=Kf(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(d)}}}return l}function Kf(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=c.isInterleavedBufferAttribute?Bn:c.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new $n(a,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let p=l/e;for(let u=0,f=c.count;u<f;u++)for(let d=0;d<e;d++){let M=c.getComponent(u,d);o.setComponent(u+p,d,M)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}var Yx=new Float64Array(1),sM=new Int32Array(Yx.buffer);var gi=i=>{let t=new re(i);return[t.r,t.g,t.b]};function jf(i,t,e,n,s){let r=new t,a=new t,o=[],l=[],h=s?10:18,c=Object.fromEntries(Object.entries({wood:"#b9793f",deck:"#d8b98c",white:"#ffffff",stone:"#e9dfcb",green:"#3f9a4e",blue:"#2f74c4",navy:"#1f5aa5",red:"#d2493a",org:"#f08a2c",yel:"#ffc930",pink:"#f58fae",grass:"#6cc04a",grass2:"#58ad3c",pur:"#8d6bd0",sky:"#4fc3ea",hedge:"#3d7a35",gold:"#d9a441",dark:"#5a4a3f",rub:"#f2b25a",mint:"#6fd0b4"}).map(([x,S])=>[x,gi(S)])),p=gi("#29c3e6"),u=gi("#8deaf2"),f=gi("#3fb8c4");i.forEach(([x,S,A,v,_,w,V],R)=>{let k=w*Math.PI/180,N=Math.cos(k),E=Math.sin(k),L=(et,W)=>[S-e+et*N-W*E,A-n+et*E+W*N],F=(et,W,st,_t)=>{let xt=W.reduce((Gt,Wt)=>[Gt[0]+Wt[0]/W.length,Gt[1]+Wt[1]/W.length],[0,0]);W.forEach((Gt,Wt)=>et.cap([xt,Gt,W[(Wt+1)%W.length]],st,_t))},X=(et,W,st,_t)=>[L(et-st/2,W-_t/2),L(et+st/2,W-_t/2),L(et+st/2,W+_t/2),L(et-st/2,W+_t/2)],D=(et,W,st,_t,xt,Gt,Wt,ne)=>{let te=X(et,W,st,_t);r.ring(te,xt,Gt,Wt),r.cap(te,Gt,ne||Wt)},$=(et,W,st,_t,xt,Gt)=>r.cap(X(et,W,st,_t),xt,Gt),O=(et,W,st,_t=st,xt=h)=>Array.from({length:xt},(Gt,Wt)=>L(et+Math.cos(Wt/xt*6.283)*st,W+Math.sin(Wt/xt*6.283)*_t)),H=(et,W,st,_t,xt,Gt,Wt)=>r.cap(O(et,W,st,Gt,Wt),_t,xt),nt=(et,W,st,_t,xt,Gt,Wt,ne=6)=>{let te=O(et,W,st,st,ne);r.ring(te,_t,xt,Gt),r.cap(te,xt,Wt||Gt)},j=(et,W,st,_t,xt,Gt,Wt=6)=>{let ne=O(et,W,st,st,Wt),te=L(et,W);ne.forEach((xe,we)=>{let ue=ne[(we+1)%Wt],de=r.p.length/3,St=(xe[0]+ue[0])/2-te[0],U=(xe[1]+ue[1])/2-te[1],Ot=Math.hypot(St,U),At=we%2?1:.88;r.p.push(xe[0],_t,xe[1],ue[0],_t,ue[1],te[0],xt,te[1]);for(let Nt=0;Nt<3;Nt++)r.n.push(St/Ot*.6,.8,U/Ot*.6),r.c.push(...Gt.map(mt=>mt*At)),r.u.push(0,0);r.i.push(de,de+2,de+1)})},tt=(et,W,st)=>{j(et,W,1.05,1.5,2.2,st,6),D(et,W,.14,.14,.3,1.6,c.white)},q=(et,W)=>D(et,W,.6,1.5,.4,.75,c.white),K=(et,W,st,_t)=>D(et,W,.22,.22,0,st,_t),ht=(et,W,st,_t,xt,Gt,Wt=.24)=>{$(et,W-_t/2,st,Wt,xt,Gt),$(et,W+_t/2,st,Wt,xt,Gt),$(et-st/2,W,Wt,_t,xt,Gt),$(et+st/2,W,Wt,_t,xt,Gt)},ut=(et,W,st)=>{for(let _t of[-1,1])D(0,_t*W/2,et,.12,.2,.95,st),D(_t*et/2,0,.12,W,.2,.95,st)},rt=(et,W,st)=>{let _t=s?16:28;return Array.from({length:_t},(xt,Gt)=>{let Wt=Gt/_t*6.283,ne=1+.16*Math.sin(2*Wt+R)+.09*Math.sin(3*Wt+R*2);return L(Math.cos(Wt)*et/2*ne*st,Math.sin(Wt)*W/2*ne*st)})},Ht=(et,W)=>{let st=et?_t=>O(0,0,v/2*_t,_/2*_t,s?16:28):_t=>rt(v,_,_t);r.ring(st(1.12),0,.42,W),F(r,st(1.12),.42,W),F(a,st(.94),.5,p),F(a,st(.98),.46,u)};if(x==="pool"||x==="poolr"){Ht(x==="poolr",x==="poolr"?c.wood:c.deck);let et=Math.max(2,Math.min(s?4:7,Math.round((v+_)/5)));for(let W=0;W<et;W++){let st=(W+.5)/et*6.283+R,_t=Math.cos(st)*v*.58,xt=Math.sin(st)*_*.58;tt(_t,xt,W%2?c.white:c.org),v>5&&(q(_t+.9,xt),o.push([...L(Math.cos(st+.4)*(v*.58+2),Math.sin(st+.4)*(_*.58+2)),.62]))}l.push([...L(0,0),1.5])}else if(x==="pond"){Ht(0,c.stone),[[.15,.1],[-.2,-.15]].forEach(([et,W],st)=>st||v>5?nt(et*v,W*_,.5,.5,.9,c.stone):j(et*v,W*_,.5,.5,2.4,c.white,5));for(let et=0;et<3;et++)o.push([...L(Math.cos(et*2.1+R)*(v/2+1.6),Math.sin(et*2.1+R)*(_/2+1.6)),.55])}else if(x==="ten"||x==="bad"){let et=v<_,W=Math.max(v,_),st=Math.min(v,_),_t=(we,ue,de,St,U,Ot)=>et?$(ue,we,St,de,U,Ot):$(we,ue,de,St,U,Ot),xt=x==="ten"?c.green:R%3?c.mint:c.rub,Gt=x==="ten"?c.blue:R%3?c.navy:c.red;D(0,0,v,_,0,.3,xt);let Wt=W*.72,ne=st*.66;_t(0,0,Wt,ne,.36,Gt);let te=(we,ue,de,St)=>_t(we,ue,de,St,.42,c.white),xe=Math.min(.26,st*.06);te(0,ne/2,Wt,xe),te(0,-ne/2,Wt,xe),te(Wt/2,0,xe,ne),te(-Wt/2,0,xe,ne),st>3&&(te(0,ne*.37,Wt,xe*.8),te(0,-ne*.37,Wt,xe*.8),te(Wt*.26,0,xe*.8,ne*.74),te(-Wt*.26,0,xe*.8,ne*.74),te(0,0,Wt*.52,xe*.8)),et?D(0,0,ne*1.08,.12,.3,1.05,c.white):D(0,0,.12,ne*1.08,.3,1.05,c.white),x==="ten"&&!s&&ut(v,_,c.hedge)}else if(x==="bas"){let et=v<_,W=Math.max(v,_),st=Math.min(v,_),_t=(Gt,Wt)=>et?[Wt,Gt]:[Gt,Wt],xt=(Gt,Wt)=>et?[Wt,Gt]:[Gt,Wt];D(0,0,v,_,0,.3,c.mint),$(0,0,...xt(W*.9,st*.86),.35,c.org),ht(0,0,...xt(W*.86,st*.8),.42,c.white),$(0,0,...xt(.22,st*.8),.42,c.white),H(0,0,st*.17,.42,c.white,st*.17,12),H(0,0,st*.13,.46,c.red,st*.13,12);for(let Gt of[-1,1])$(..._t(Gt*W*.35,0),...xt(W*.16,st*.32),.4,c.red),D(..._t(Gt*W*.44,0),.2,.2,.3,2.3,c.white),D(..._t(Gt*W*.42,0),...xt(.15,1.3),2,2.9,c.white)}else if(x==="foot"){D(0,0,v,_,0,.3,c.grass2);let et=v<_,W=Math.max(v,_),st=Math.min(v,_);for(let _t=0;_t<6;_t+=2){let xt=-W/2+(_t+.5)*W/6;et?$(0,xt,v,W/6,.34,c.grass):$(xt,0,W/6,_,.34,c.grass)}ht(0,0,v*.92,_*.9,.4,c.white,.28),et?$(0,0,v*.92,.28,.4,c.white):$(0,0,.28,_*.9,.4,c.white),H(0,0,st*.17,.4,c.white,st*.17,14),H(0,0,st*.13,.44,c.grass2,st*.13,14);for(let _t of[-1,1])et?D(0,_t*W*.46,st*.3,.3,.3,1.5,c.white):D(_t*W*.46,0,.3,st*.3,.3,1.5,c.white);s||ut(v,_,c.hedge)}else if(x==="play"){let et=Math.min(v,_);F(r,rt(v,_,1),.3,c.rub),F(r,rt(v,_,.66),.36,c.sky),H(-v*.24,_*.2,et*.16,.42,c.pink,et*.16,8),H(v*.25,-_*.2,et*.14,.42,c.yel,et*.14,8);let W=Math.min(1.25,Math.max(.7,et/7));for(let _t of[-1,1])nt(_t*1.3*W,0,.75*W,.3,2.4*W,_t<0?c.red:c.yel),j(_t*1.3*W,0,1.05*W,2.4*W,3.7*W,_t<0?c.blue:c.red);D(0,0,2.2*W,.5*W,1.5*W,1.9*W,c.wood);let st=[L(1.6*W,.6*W),L(1*W,.6*W),L(1*W,3*W),L(1.6*W,3*W)];r.quad([st[0][0],1.9*W,st[0][1]],[st[1][0],1.9*W,st[1][1]],[st[2][0],.4,st[2][1]],[st[3][0],.4,st[3][1]],[0,1,0],[0,0,0,0,0,0,0,0],c.sky),et>5&&(nt(-v*.28,-_*.18,.9,.3,.8,c.pur,c.pink),j(v*.28,_*.2,.9,.3,1.7,c.mint,6))}else if(x==="splash")F(r,rt(v,_,1),.3,c.rub),F(a,rt(v,_,.8),.42,u),H(v*.15,0,Math.min(v,_)*.2,.5,c.sky,Math.min(v,_)*.2,8),[c.red,c.yel,c.pur].forEach((et,W)=>{let st=(W-1)*v*.24,_t=(W%2-.5)*_*.3;K(st,_t,2,c.white),j(st,_t,1,1.9,2.7,et,6)});else if(x==="lawn"||x==="gard"){if(F(r,rt(v,_,1),.24,c.stone),F(r,rt(v,_,.88),.3,c.grass),x==="gard")$(0,0,v*.8,.8,.36,c.stone),$(0,0,.8,_*.8,.36,c.stone),H(0,0,Math.min(v,_)*.2,.4,c.stone,void 0,10),[c.pink,c.yel,c.pur,c.red].forEach((et,W)=>H((W%2?.22:-.22)*v,(W>1?.22:-.22)*_,Math.min(v,_)*.1,.42,et,void 0,7));else if([c.pink,c.yel].forEach((et,W)=>H((W?.24:-.24)*v,(W?-.2:.2)*_,Math.min(v,_)*.13,.4,et,void 0,7)),V.includes("BBQ"))for(let et=0;et<6;et++){let W=(et%3-1)*v*.24,st=(et>2?.2:-.2)*_;D(W,st,1.5,.8,.3,1,c.wood),et%2&&tt(W,st,c.white)}}else if(x==="plaza"||x==="clock"||x==="bloom"||x==="gazebo"||x==="light"){let et=Math.min(v,_)/2;if(H(0,0,et,.26,c.stone),H(0,0,et*.8,.32,x==="bloom"?c.pink:x==="clock"?c.sky:c.rub),H(0,0,et*.62,.38,c.stone),H(0,0,et*.36,.44,x==="plaza"?u:c.grass),x==="plaza"&&et>2.4){a.cap(O(0,0,et*.33,et*.33,10),.56,p),j(0,0,.45,.5,2.6,c.white,5);for(let W=0;W<6;W++)D(Math.cos(W*1.047)*et*.72,Math.sin(W*1.047)*et*.72,.9,.4,.3,.75,c.wood)}if(x==="gazebo"){for(let W=0;W<4;W++)K((W%2-.5)*2,((W>>1)-.5)*2,2.2,c.wood);j(0,0,2.1,2.1,3.7,c.red,6)}if(x==="clock"){D(0,0,2.2,2.2,.4,9,gi("#f3e6cf")),D(0,0,2.7,2.7,9,11.6,gi("#e8d3ae"));for(let W of[-1,1])D(W*1.4,0,.1,1.7,9.5,11.2,c.white),D(0,W*1.4,1.7,.1,9.5,11.2,c.white);j(0,0,2.2,11.6,15.6,gi("#a5523c"),4),l.push([...L(0,0),11])}if(x==="light"){for(let W=0;W<5;W++)nt(0,0,1.7-W*.16,.4+W*2,2.4+W*2,W%2?c.white:c.red,c.white,10);nt(0,0,1.5,10.4,10.8,c.white,c.white,10),nt(0,0,.8,10.8,12.2,c.yel,c.yel,8),j(0,0,1.25,12.2,13.7,c.red,8),l.push([...L(0,0),11.6])}if(x==="bloom")for(let W=0;W<5;W++){let st=W*1.257,_t=Math.cos(st)*et*.5,xt=Math.sin(st)*et*.5;K(_t,xt,2.6,c.white),j(_t,xt,1.2,3.3,2.4,c.pink,7)}}else if(x==="yoga"){Ht(1,c.deck),D(0,0,v*.4,_*.36,.5,.8,c.wood);for(let et=0;et<6;et++){let W=et*1.047;K(Math.cos(W)*v*.15,Math.sin(W)*v*.15,2.7,c.white)}j(0,0,v*.23,2.6,4.6,gi("#f2d9a8"),s?8:12),D(v*.34,0,v*.34,.9,.5,.75,c.wood);for(let et=0;et<5;et++)tt(Math.cos(et*1.26+.6)*v*.58,Math.sin(et*1.26+.6)*_*.58,et%2?c.gold:c.white),o.push([...L(Math.cos(et*1.26)*v*.72,Math.sin(et*1.26)*_*.72),.62]);l.push([...L(0,0),3])}else if(x==="jap"){Ht(0,gi("#a9b59a"));for(let et=0;et<6;et++){let W=(et-2.5)*v*.19,st=.7+1.7*Math.sin((et+.5)/6*3.14);D(W,0,v*.2,1.5,st-.35,st,c.red);for(let _t of[-1,1])D(W,_t*.75,v*.2,.16,st,st+.55,c.red)}D(-v*.1,_*.3,1.9,1.9,.5,1.9,gi("#f5e9d6")),j(-v*.1,_*.3,2,1.9,3.1,c.dark,4);for(let et=0;et<7;et++){let W=et*.9,st=Math.cos(W)*v*.66,_t=Math.sin(W)*_*.62;K(st,_t,1.5,c.dark),j(st,_t,1.35,1.2,2.9,c.pink,7),j(st,_t,1,2.1,3.5,gi("#ffb3c8"),7)}l.push([...L(0,0),2])}else if(x==="eiffel"){D(0,0,v,_,0,.3,c.stone),ht(0,0,v*.86,_*.8,.36,c.gold,.35),$(0,0,v*.4,_*.5,.36,c.rub);let et=c.dark,W=_*.3;for(let st of[-1,1])for(let _t of[-1,1])for(let xt=0;xt<4;xt++)D(st*W*(.5-xt*.1),_t*W*(.5-xt*.1),.55,.55,.3+xt*1.5,1.9+xt*1.5,et);D(0,0,W,W,3,3.4,et),D(0,0,W*.6,W*.6,6.1,6.5,et),j(0,0,W*.32,6.5,13.5,et,4);for(let st of[-1,1])for(let _t=0;_t<4;_t++)D((_t-1.5)*v*.24,st*_*.46,v*.16,.7,.3,1.1,c.hedge);l.push([...L(0,0),7])}else if(x==="gym"){D(0,0,v,_,0,.28,c.stone),$(0,0,v*.92,_*.82,.33,c.org);let et=v<_,W=Math.max(v,_),st=Math.max(2,Math.round(W/3));for(let _t=0;_t<st;_t++){let xt=((_t+.5)/st-.5)*W*.9,Gt=et?[0,xt]:[xt,0],Wt=Gt[0],ne=Gt[1];K(Wt-.6,ne,1.9,c.yel),K(Wt+.6,ne,1.9,c.yel),D(Wt,ne,1.4,.2,1.8,2,c.red)}}else if(x==="bbq"){F(r,rt(v,_,1),.26,c.stone);for(let et=0;et<4;et++){let W=(et%2-.5)*v*.5,st=((et>>1)-.5)*_*.5;D(W,st,1.5,.9,.3,1,c.wood),tt(W,st,et%2?c.white:c.org)}}else if(x==="petal"){F(r,rt(v,_,1.05),.24,c.stone),F(r,rt(v,_,.92),.3,c.grass);for(let et=0;et<6;et++){let W=et*1.047,st=Math.cos(W)*v*.24,_t=Math.sin(W)*_*.24;K(st,_t,3.2,c.white),j(st,_t,2.1,4.2,3,c.white,9)}H(0,0,2.4,.4,c.rub)}});let d=(x,S)=>{let A=new ee(x.build(),S);return A.receiveShadow=!s,A},M=new cn({vertexColors:!0,side:Je,emissive:16767392,emissiveIntensity:0}),g=new cn({vertexColors:!0,side:Je,emissive:1620188,emissiveIntensity:.12}),m=d(r,M),y=d(a,g);return m.castShadow=!0,{meshes:[m,y],palms:o,lamps:l,night:[[g,"emissiveIntensity",.12,1],[M,"emissiveIntensity",0,.16]]}}var Qf=19,rn=()=>(Qf=Qf*16807%2147483647)/2147483647,td=i=>{let t=new re(i);return[t.r,t.g,t.b]},Cr=1024,Ir=1696,Fi={A:[0,320],M:[320,80],N:[400,80],S:[480,352],X:[832,352],V:[1184,208],E:[1392,144],R:[1536,160]},Yl=(i,t)=>1-(Fi[i][0]+Fi[i][1]*(1-t))/Ir,Th=null;function Ah(i){if(Th)return Th;let t=i?.5:1,e=g=>{let m=document.createElement("canvas");m.width=Cr*g,m.height=Ir*g;let y=m.getContext("2d");return y.scale(g,g),[m,y]},[n,s]=e(t),[r,a]=e(t),[o,l]=e(t*.5),[h,c]=e(t*.5);s.fillStyle="#fff",s.fillRect(0,0,Cr,Ir),c.fillStyle="#00e600",c.fillRect(0,0,Cr,Ir),l.fillStyle="#05070c",l.fillRect(0,0,Cr,Ir),a.fillStyle="#05070c",a.fillRect(0,0,Cr,Ir);for(let g of["A","S","X","V","E"]){let[m,y]=Fi[g],x=a.createLinearGradient(0,m+y,0,m);x.addColorStop(0,"#5c3c16"),x.addColorStop(.35,"#2c1d0c"),x.addColorStop(1,"#0c0a0c"),a.fillStyle=x,a.fillRect(0,m,Cr,y)}let p=["#ffd98c","#ffc769","#ffe9bd","#ffbf5c","#f6d9a4"],u=(g,m,y,x,S=.42,A)=>{s.save(),s.beginPath(),A?(s.moveTo(g,m+x),s.lineTo(g,m+y/2),s.arc(g+y/2,m+y/2,y/2,Math.PI,0),s.lineTo(g+y,m+x),s.closePath()):s.rect(g,m,y,x),s.lineWidth=4,s.strokeStyle="#fdfbf6",s.stroke();let v=s.createLinearGradient(g,m,g+y,m+x);if(v.addColorStop(0,"#4a5f6e"),v.addColorStop(.5,"#8fa9b8"),v.addColorStop(.56,"#50677a"),v.addColorStop(1,"#2c3a46"),s.fillStyle=v,s.fill(),s.clip(),s.fillStyle="rgba(255,255,255,.75)",s.fillRect(g+y/2-.8,m,1.6,x),s.fillRect(g,m+x*.34,y,1.4),s.restore(),c.fillStyle="#003000",c.fillRect(g,m,y,x),rn()<S){let _=p[rn()*5|0];a.fillStyle=_,a.fillRect(g,m,y,x),a.fillStyle="rgba(40,24,6,.55)",a.fillRect(g+y/2-1,m,2,x),rn()<.35&&(l.fillStyle="#8c6c3e",l.fillRect(g,m,y,x))}else a.fillStyle="#141a26",a.fillRect(g,m,y,x)},f=(g,m,y,x=5,S=.2)=>{s.fillStyle="#fffdf8",s.fillRect(g,m,y,x),s.fillStyle=`rgba(40,34,26,${S})`,s.fillRect(g,m+x,y,3.5)},d=(g,m,y,x)=>{s.fillStyle="rgba(70,64,56,.28)",s.fillRect(g,m,y,x),s.fillStyle="#fffdf7",s.fillRect(g,m,y,2.5),s.fillRect(g,m+x-2.5,y,2.5);for(let S=2;S<y;S+=6)s.fillRect(g+S,m,2.2,x)};for(let g=0;g<8;g++){let m=g*128,y=g%4;{let x=Fi.A[0];s.fillStyle=["#ffffff","#f7f2e9","#fbf8f2","#f2ede4"][y],s.fillRect(m,x,128,320),s.fillStyle="rgba(70,60,48,.3)",s.fillRect(m,x,2,320),s.fillStyle="rgba(255,255,255,.9)",s.fillRect(m+3,x,7,320),s.fillRect(m+118,x,7,320),f(m,x,128,8,.3);for(let S of[86,168,246])f(m,x+S,128,5);y===1?(u(m+22,x+24,84,54,.5),u(m+22,x+104,84,56,.5),d(m+16,x+150,96,17)):y===3?(u(m+40,x+22,48,58,.5,1),u(m+40,x+102,48,60,.5,1),d(m+30,x+150,68,17)):(u(m+20,x+24,34,54),u(m+74,x+24,34,54),u(m+20,x+104,34,56),u(m+74,x+104,34,56),d(m+14,x+150,46,17),d(m+68,x+150,46,17)),u(m+20,x+184,34,54),u(m+74,x+184,34,54),s.fillStyle="#d9d0c0",s.fillRect(m+2,x+251,124,69),u(m+14,x+262,52,56,.6),s.fillStyle=y%2?"#5a4030":"#3f474d",s.fillRect(m+78,x+264,32,56),a.fillStyle="#ffdf9a",a.fillRect(m+70,x+262,5,9),a.fillRect(m+113,x+262,5,9)}for(let[x,S,A]of[["M","#566069","#434c54"],["N","#8f5f4b","#774c3b"]]){let v=Fi[x][0],_=s.createLinearGradient(0,v,0,v+80);_.addColorStop(0,A),_.addColorStop(1,S),s.fillStyle=_,s.fillRect(m,v,128,80),s.fillStyle="rgba(0,0,0,.14)";for(let w=8;w<80;w+=9)s.fillRect(m,v+w,128,1.6);s.fillStyle="#e9e5dc",s.fillRect(m,v,128,4),s.fillStyle="rgba(20,20,20,.35)",s.fillRect(m,v,2,80);for(let w of y===1?[64]:[37,91])s.fillStyle="#f6f3ec",s.fillRect(m+w-15,v+20,30,54),u(m+w-9,v+30,18,40,.35)}{let x=Fi.S[0],S=["#e9e3d8","#9c7360","#6f7276","#f4f1ea","#b08a72","#dcd6cb","#585c61","#c9a98c"][g];s.fillStyle=S,s.fillRect(m,x,128,352),s.fillStyle="rgba(0,0,0,.35)",s.fillRect(m,x,2,352);for(let v of[0,66,132,198,264])s.fillStyle="rgba(0,0,0,.28)",s.fillRect(m,x+v,128,4);for(let v of[14,80,146,212])if(u(m+14,x+v,y%2?100:60,46,.55),y%2===0){s.fillStyle="rgba(60,40,28,.55)";for(let _=0;_<6;_++)s.fillRect(m+84+_*6,x+v-4,3,54)}s.fillStyle="#2e3236",s.fillRect(m,x+268,128,84),u(m+8,x+296,112,54,.95);let A=["#c23b32","#e0a12c","#2f7d6b","#3b5f93","#b5482f","#7a4a8a","#d06a3a","#2f6f8f"][g];s.fillStyle=A,s.fillRect(m+10,x+276,108,15),a.fillStyle=A,a.fillRect(m+10,x+276,108,15),l.fillStyle=A,l.globalAlpha=.6,l.fillRect(m+10,x+276,108,15),l.globalAlpha=1}{let x=Fi.X[0];s.fillStyle="#ffffff",s.fillRect(m,x,128,352),s.fillStyle="rgba(70,50,30,.35)",s.fillRect(m,x,2,352),f(m,x,128,10,.3);for(let S of[76,146,214])f(m,x+S,128,5);for(let S of[20,88,156])for(let A of y===2?[20,52,84]:[24,74])u(m+A,x+S,y===2?24:30,50,.5,1);d(m+12,x+130,104,15),s.fillStyle="#efe6d6",s.fillRect(m,x+222,128,130);for(let S of[12,70])u(m+S,x+238,46,112,.95,1)}{let x=Fi.R[0];s.fillStyle=["#b9b5ab","#aaa79f","#c4bfb3","#b1aca2"][y],s.fillRect(m,x,128,160),s.strokeStyle="#ece8df",s.lineWidth=7,s.strokeRect(m+2,x+2,124,156),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(m+24,x+74,58,62),s.fillStyle="#e4dfd4",s.fillRect(m+18,x+66,56,60),g%3===0&&(s.fillStyle="#6f9a55",s.fillRect(m+84,x+14,32,50)),s.fillStyle="#d7dde0",s.beginPath(),s.arc(m+100,x+104,11,0,7),s.fill(),s.fillStyle="#8d9296",s.fillRect(m+90,x+132,20,12),s.fillRect(m+24,x+22,22,13)}}for(let g=0;g<4;g++){let m=g*256;{let y=Fi.V[0];s.fillStyle=["#ffffff","#faf6ee","#fdfbf6","#f5f0e6"][g],s.fillRect(m,y,256,208),f(m,y,256,7,.28),f(m,y+74,256),f(m,y+140,256);for(let x of[18,74,148,204])u(m+x,y+20,34,46),u(m+x,y+86,34,48);u(m+18,y+152,78,54,.6),u(m+160,y+152,78,54,.6),s.fillStyle="#4c3a2e",s.fillRect(m+112,y+150,32,58),s.fillStyle="#fff";for(let x of[104,146])s.fillRect(m+x,y+142,6,66);d(m+104,y+124,48,16),a.fillStyle="#ffdf9a",a.fillRect(m+98,y+156,5,9),a.fillRect(m+153,y+156,5,9)}{let y=Fi.E[0];s.fillStyle="#fbf8f1",s.fillRect(m,y,256,144),f(m,y,256,5,.2),f(m,y+50,256,4,.12),f(m,y+98,256,4,.12);for(let x of[40,116,192])for(let S of[14,62,108])rn()<.7&&u(m+x,y+S,24,30,.4)}}let M=(g,m)=>{let y=new Ri(g);return y.wrapS=os,m&&(y.colorSpace=pn),y.anisotropy=8,y};return Th={map:M(n,1),rough:M(h),lit:M(r,1),dim:M(o,1)}}var Zx={"san-ho":{w:["#ffffff","#f8f6f2","#f3f4f4"],m:"M",r:["#59646d","#4d5860"]},"ngoc-trai":{w:["#ffffff","#faf7f0"],m:"M",r:["#4b5660","#566069"]},"hai-au":{w:["#f6e3d2","#f3d8c4","#f8ebdd"],m:"N",r:["#8f5f4b","#7f5342"]},"dao-dua":{w:["#f2e2c8","#eed9b8","#f6ead6"],m:"N",r:["#96644c","#85573f"]},"co-xanh":{w:["#f9f2e2","#f4ead4","#fbf7ec"],m:"M",r:["#5d6870","#6b7478"]},"cha-la":{w:["#f7efe0","#fbf6ec","#f0e4cf"],m:"N",r:["#8c6450","#a07058"]},"sao-bien":{w:["#fbf6ea","#f3ecdc","#ffffff"],m:"M",r:["#55616b","#64707a"]},"kinh-do":{w:["#f5ecd8","#efe2c6","#faf4e6"],m:"M",r:["#4a545c","#566068"]},"pho-bien":{w:["#ffffff","#f6f1e6"],m:"M",r:["#59646d"]},kt:{w:["#f6e6d2","#ecd5ba","#fbf1e2","#e2c8aa"],s:"S",h:6.5},lhk:{w:["#fbf1dc","#f6e7ca","#fff8ea"],m:"M",r:["#4d565e","#5a646c"]},ven:{w:["#f3d27a","#e9a06c","#f4e7c8","#a9cfe0","#e7b9a4","#f0c987","#c9dcc4","#f6efe0","#d98f78","#9fc1d9"],s:"X",h:6.4}};function Rh(i,t,e,n){let s=new an,r=new an,a=Zx[i],o=a.w.map(td),l=(a.r||["#555"]).map(td),h=e?3:1,c=(u,f,d,M,g,m,y,x,S,A,v,_)=>{if(s.quad(u,f,d,M,g,[y,Yl(m,S),x,Yl(m,S),x,Yl(m,A),y,Yl(m,A)],v),_){let w=s.c.length;for(let V=w-12;V<w-6;V++)s.c[V]*=_}},p=(u,f,d,M,g)=>{let m=r.p.length/3;for(let y of[u,f,d])r.p.push(...y),r.n.push(...M),r.c.push(...g),r.u.push(0,0);r.i.push(m,m+1,m+2)};return t.forEach(([u,f,d,M,g,m,y])=>{let x=g*Math.PI/180,S=Math.cos(x),A=Math.sin(x),v=-A,_=S,w=u-hn,V=f-un,R=m&&y,k=(N,E,L)=>[w+S*N+v*E,L,V+A*N+_*E];[[m,1],[y,-1]].forEach(([N,E])=>{if(!N)return;let L=a.s?.55:.75,F=E*(M/2-L),X=R?0:-E*(M/2-.5),D=[v*E,0,_*E],$=[-v*E,0,-_*E],O=N.reduce((tt,q)=>tt+q[1],0),H=(tt,q,K,ht,ut,rt=K)=>E>0?[k(tt,K,ht),k(q,K,ht),k(q,rt,ut),k(tt,rt,ut)]:[k(q,K,ht),k(tt,K,ht),k(tt,rt,ut),k(q,rt,ut)],nt=-d/2;N.forEach(([tt,q])=>{let K=q*d/O,ht=nt;if(nt+=K,tt===0||a.s){let ut=a.s==="X"?2.5:a.s?2:i==="kinh-do"?2.3:2.03,rt=Math.max(1,Math.round(K/ut)),Ht=K/rt,et=a.h||(i==="kinh-do"?5.3:4.9);for(let W=0;W<rt;W+=h){let st=Math.min(h,rt-W),_t=ht+W*Ht,xt=_t+st*Ht,Gt=et+(a.s?(rn()*3|0)*.45-.4:(W%7===3||W===0||W+st>=rt?.32:0)+(rn()-.5)*.16),Wt=o[a.s==="X"?(W/2|0)*7%o.length:rn()*o.length|0],ne=.93+rn()*.1,te=Wt.map(St=>Math.min(1,St*ne)),xe=rn()*8|0,we=a.s||"A";c(...H(_t,xt,F,.1,Gt),D,we,xe/8,(xe+st)/8,0,1,te,.7),R||c(...H(xt,_t,X,.1,Gt),$,we,xe/8,(xe+st)/8,0,1,te,.7);let ue=F,de=Gt;if(!a.s){ue=F-E*.62,de=Gt+1.2;let St=[v*E*.88,.47,_*E*.88];c(...H(_t,xt,F,Gt,de,ue),St,a.m,xe/8,(xe+st)/8,0,1,[1,1,1])}if(c(...H(_t,xt,ue,de,de,X),[0,1,0],"R",xe/8,(xe+st)/8,0,1,[1,1,1]),!e&&!a.s&&rn()<.3){let St=(_t+xt)/2,U=X+(ue-X)*.35,Ot=de+.75,At=.42,Nt=[[St-At,U-At],[St+At,U-At],[St+At,U+At],[St-At,U+At]].map(mt=>{let Zt=k(mt[0],mt[1],0);return[Zt[0],Zt[2]]});r.ring(Nt,de,Ot,[.86,.84,.8]),r.cap(Nt,Ot,[.62,.6,.57])}for(let[St,U]of[[_t,-1],[xt,1]]){if(!(U<0&&W===0)&&!(U>0&&W+st>=rt))continue;let Ot=[S*U,0,A*U],At=k(St,F,.1),Nt=k(St,X,.1),mt=k(St,F,Gt),Zt=k(St,X,Gt),gt=k(St,ue,de),Ct=k(St,X,de),C=E*U>0;c(...C?[At,Nt,Zt,mt]:[Nt,At,mt,Zt],Ot,"E",0,.5,0,1,te,.72),de>Gt&&c(...C?[mt,Zt,Ct,gt]:[Zt,mt,gt,Ct],Ot,"E",0,.1,.9,1,[.5,.5,.52].map((b,J)=>a.m==="N"?[.56,.4,.33][J]:b))}}}else{let ut=tt===2,rt=Math.max(1,Math.round(K/(ut?4.9:6.2))),Ht=K/rt,et=Math.min(ut?3.9:5.3,Ht-.75),W=Math.min(ut?3.6:3.3,Math.abs(F-X)-.6);for(let st=0;st<rt;st++){let _t=ht+(st+.5)*Ht,xt=F-E*.25,Gt=xt-E*W,Wt=(ut?4.3:4.15)+rn()*.25;j(_t,xt,Gt,et,Wt,E,ut)}}});function j(tt,q,K,ht,ut,rt,Ht){let et=o[rn()*o.length|0].map(C=>C*(.95+rn()*.05)),W=l[rn()*l.length|0].map(C=>C*(.9+rn()*.2)),st=tt-ht/2,_t=tt+ht/2,xt=(rn()*4|0)/4,Gt=[S,0,A],Wt=[-S,0,-A];c(...H(st,_t,q,.1,ut),D,"V",xt,xt+.25,0,1,et,.74),c(...H(_t,st,K,.1,ut),$,"E",xt,xt+.25,0,1,et,.7);for(let[C,b,J]of[[st,-1,Wt],[_t,1,Gt]])c(...rt*b>0?[k(C,q,.1),k(C,K,.1),k(C,K,ut),k(C,q,ut)]:[k(C,K,.1),k(C,q,.1),k(C,q,ut),k(C,K,ut)],J,"E",.3,.5,0,1,et,.7);let ne=.22,te=ut+(Ht?1.7:1.55),xe=Math.abs(q-K)/2,we=(q+K)/2,ue=Math.max(.25,ht/2-xe*.8),de=k(st-ne,q+rt*ne,ut),St=k(_t+ne,q+rt*ne,ut),U=k(_t+ne,K-rt*ne,ut),Ot=k(st-ne,K-rt*ne,ut),At=k(tt-ue,we,te),Nt=k(tt+ue,we,te),mt=xe/Math.hypot(xe,te-ut),Zt=[v*rt*.75,.66,_*rt*.75],gt=[-v*rt*.75,.66,-_*rt*.75],Ct=(C,b,J,Mt,yt)=>r.quad(...rt>0?[C,b,J,Mt]:[b,C,Mt,J],yt,[0,0,0,0,0,0,0,0],W);if(Ct(de,St,Nt,At,Zt),Ct(U,Ot,At,Nt,gt),rt>0?(p(St,U,Nt,[S*.75,.66,A*.75],W),p(Ot,de,At,[-S*.75,.66,-A*.75],W)):(p(U,St,Nt,[S*.75,.66,A*.75],W),p(de,Ot,At,[-S*.75,.66,-A*.75],W)),!e){let b=q+rt*.32,J=ut+.25,Mt=et.map(Xt=>Math.min(1,Xt*1.03));c(...H(tt-.75,tt+.75,b,.1,J),D,"V",xt+.0977,xt+.1523,0,1,Mt,.8);for(let Xt of[-1,1]){let G=tt+Xt*.75;c(...rt*Xt>0?[k(G,b,.1),k(G,q,.1),k(G,q,J),k(G,b,J)]:[k(G,q,.1),k(G,b,.1),k(G,b,J),k(G,q,J)],Xt>0?Gt:Wt,"E",.02,.08,.5,.8,Mt)}let yt=k(tt-.75-.1,b,J),Lt=k(tt+.75+.1,b,J),wt=k(tt,b,J+.75),ct=k(tt,we,J+.75),ot=k(tt-.75-.1,q-rt*.5,J),Ft=k(tt+.75+.1,q-rt*.5,J);rt>0?p(yt,Lt,wt,D,Mt):p(Lt,yt,wt,D,Mt),Ct(Lt,Ft,ct,wt,[S*.6,.8,A*.6]),Ct(ot,yt,wt,ct,[-S*.6,.8,-A*.6])}}})}),(n||[]).forEach(([u,f,d])=>{let M=d*Math.PI/180,g=Math.cos(M),m=Math.sin(M),y=-m,x=g,S=u-hn,A=f-un,v=4.3,_=3.7,w=4.2+rn()*.3,V=o[rn()*o.length|0],R=l[rn()*l.length|0].map(j=>j*(.9+rn()*.2)),k=(j,tt,q)=>[S+g*j+y*tt,q,A+m*j+x*tt],N=(rn()*4|0)/4,E=[[-v/2,_/2],[v/2,_/2],[v/2,-_/2],[-v/2,-_/2]],L=[[y,0,x],[g,0,m],[-y,0,-x],[-g,0,-m]];for(let j=0;j<4;j++){let tt=E[j],q=E[(j+1)%4];c(k(...tt,.1),k(...q,.1),k(...q,w),k(...tt,w),L[j],j%2?"E":"V",N,N+.25,0,1,V,.74)}let F=.25,X=w+1.8,D=.5,$=E.map(([j,tt])=>k(j+Math.sign(j)*F,tt+Math.sign(tt)*F,w)),O=k(-D,0,X),H=k(D,0,X),nt=[0,0,0,0,0,0,0,0];if(r.quad($[0],$[1],H,O,[y*.7,.7,x*.7],nt,R),r.quad($[2],$[3],O,H,[-y*.7,.7,-x*.7],nt,R),p($[1],$[2],H,[g*.7,.7,m*.7],R),p($[3],$[0],O,[-g*.7,.7,-m*.7],R),!e){let j=(q,K,ht,ut)=>[[q,ut],[K,ut],[K,ht],[q,ht]].map(rt=>{let Ht=k(rt[0],rt[1],0);return[Ht[0],Ht[2]]}),tt=j(v/2,v/2+1.1,-_/2+.3,_/2-.6);r.ring(tt,.1,1.9,V),r.cap(tt,1.9,[.8,.78,.73])}}),[s.build(),r.build()]}function ed(i){let t=i.map(r=>[r[0]-hn,r[1]-un]),e=new an,n=new an,s=t.reduce((r,a,o)=>{let l=t[(o+1)%t.length];return r+a[0]*l[1]-l[0]*a[1]},0);e.ring(t,0,5);{let r=e.p.length/3;t.forEach(a=>{e.p.push(a[0],5,a[1]),e.n.push(0,1,0),e.c.push(1,1,1),e.u.push(0,0)}),as.triangulateShape(t.map(a=>new kt(...a)),[]).forEach(a=>{let[o,l,h]=a.map(p=>t[p]),c=(l[1]-o[1])*(h[0]-o[0])-(l[0]-o[0])*(h[1]-o[1])>0;e.i.push(...(c?a:[a[0],a[2],a[1]]).map(p=>r+p))})}return t.forEach((r,a)=>{let o=t[(a+1)%t.length],l=o[0]-r[0],h=o[1]-r[1],c=Math.hypot(l,h),p=-h/c,u=l/c,f=s>0?1.5:-1.5;n.quad([r[0],.55,r[1]],[o[0],.55,o[1]],[o[0]+p*f,.55,o[1]+u*f],[r[0]+p*f,.55,r[1]+u*f],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1]),n.quad([r[0],.1,r[1]],[o[0],.1,o[1]],[o[0],2.2,o[1]],[r[0],2.2,r[1]],[p,0,u],[0,0,0,0,0,0,0,0],[1,1,1])}),[e.build(),n.build()]}var[Vn,Hn]=[600,700],Ch=[-940,50],nd=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e);return[[-n/2,s/2],[n/2,s/2],[n/2,-s/2],[-n/2,-s/2]].map(([o,l])=>[i+o*r-l*a,t+o*a+l*r])},sd=-23*Math.PI/180,Ba=(i,t)=>{let e=i.reduce((n,s)=>[n[0]+s[0]/i.length,n[1]+s[1]/i.length],[0,0]);return i.map(n=>{let s=Math.hypot(n[0]-e[0],n[1]-e[1]);return[e[0]+(n[0]-e[0])*(1+t/s),e[1]+(n[1]-e[1])*(1+t/s)]})},id=i=>{let[t,e]=i.kd,n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=[(e[0]-t[0])/n*25,(e[1]-t[1])/n*25],r=i.cot;return[[t,[r[0]-s[0],r[1]-s[1]]],[[r[0]+s[0],r[1]+s[1]],e]]},_e={O:[Vn,Hn],R:[20,225,1150,870],eco:Ch,STYLE:{sb:["#ece6da","#48544c","#4b5a5f","#f4efe4","#3f5347"],gc:["#b9b0a7","#4f4845","#3c4a55","#d9d1c7","#8a5f45"],tr:["#c0ae9f","#5f4a40","#3f4b55","#dfd3c6","#7a5a48"],oc:["#dcd3c6","#5d4c42","#44525c","#f0e9dd","#6b5244"],pl:["#b3967a","#4b433d","#3b4850","#d2bda5","#b5793f"],"san-ho":["","","","#fff","#3f8f9b"],"ngoc-trai":["","","","#fff","#2f6f9f"],"kinh-do":["","","","#fff","#c39a3c"],"sao-bien":["","","","#fff","#d98a4a"],"co-xanh":["","","","#fff","#6b9a4b"],"hai-au":["","","","#fff","#7c6bb0"],"dao-dua":["","","","#fff","#3f9a72"],"cha-la":["","","","#fff","#a8553f"],kt:["","","","#fff","#c2387a"]},FIN:{sb:2,gc:2,tr:2,oc:2,pl:1},SITE:[[14,500],[140,476],[330,440],[505,415],[528,362],[620,322],[735,268],[822,238],[846,262],[880,352],[918,372],[962,470],[998,620],[1040,742],[1072,872],[1160,964],[1108,1012],[990,1060],[880,1098],[600,1092],[345,1090],[262,1e3],[118,690],[36,540]],cl:[["SB-L1","SB-Z1","SB-Z2","SB-L2"],["GC-L1","GC-Z1","GC-L2"],["GC-Z2","GC-L3","GC-Z3","GC-L4"],["OC-1","OC-2","OC-3","OC-4"],["TR-N1","TR-N2","TR-N3"],["TR-C1","TR-C2","TR-C3"],["TR-S1","TR-S2","TR-S3"],["PL-P1","PL-P2","PL-P3","PL-P5"]],thuyen:[[755,520],[748,545],[768,580],[781,612],[852,560],[842,528],[860,610],[826,778],[888,792],[1002,800],[985,745],[900,884],[955,862],[636,334],[744,296]],nen({g:i,k:t,X:e,Y:n,path:s,fill:r,spline:a,rect:o,E:l,D:h,rnd:c}){let p=(u,f,d)=>{s(i,u),i.strokeStyle=d,i.lineWidth=f*t,i.stroke()};r(l.rw,"#e6dcc2"),s(i,l.rw,1),i.strokeStyle="#cfc4a8",i.lineWidth=2*t,i.stroke(),(l.lang||[]).forEach(u=>r(u,"#8a9168")),l.bl.forEach(([,u,,f])=>{r(Ba(f,u==="med"?19:u==="mall"?7:6),"#cfc9bb"),u==="med"&&(r(Ba(f,15),"#86a866"),r(Ba(f,7),"#d9d3c5")),u==="school"&&r(Ba(f,-8),"#9dba74")}),Object.entries(l.ranh).forEach(([u,f])=>{r(f,{ven:"#d9cdb6",kt:"#b9b2a6",lhk:"#b7a795"}[u]||"#8dac69"),s(i,f,1),i.strokeStyle="#d3ccbc",i.lineWidth=2*t,i.stroke()}),l.dnt.forEach(u=>{p(a(u,!1),6.4,"#d3ccbc"),p(a(u,!1),3.4,"#83878a")});for(let[u,f]of Object.entries(l.kn)){let d=u==="kt"||u==="ven"||u==="lhk";d||(f.forEach(M=>r(o(M[0],M[1],M[4]*Math.PI/180,M[2]+9,M[3]+8.4),"#83878a")),f.forEach(M=>r(o(M[0],M[1],M[4]*Math.PI/180,M[2]+2.6,M[3]+2.4),"#cdc7b9"))),f.forEach(M=>r(o(M[0],M[1],M[4]*Math.PI/180,M[2]+.8,M[3]+.6),d?"#c8bfae":"#86a065"))}l.nt.forEach(([u,f,d])=>r(o(u,f,d*Math.PI/180,6.6,6.6),"#86a86a")),l.cv.forEach(u=>{r(u,"#7fa65a"),s(i,u,1),i.strokeStyle="#e6dfcf",i.lineWidth=1.5*t,i.stroke();let f=(M,g,m)=>[u[M][0]+(u[g][0]-u[M][0])*m,u[M][1]+(u[g][1]-u[M][1])*m],d=[(u[0][0]+u[2][0])/2,(u[0][1]+u[2][1])/2];for(let[M,g]of[[f(0,1,.25),f(3,2,.7)],[f(0,1,.75),f(3,2,.3)],[f(0,3,.5),f(1,2,.5)]])i.beginPath(),i.moveTo(e(M[0]),n(M[1])),i.quadraticCurveTo(e(d[0])+4*t,n(d[1])-3*t,e(g[0]),n(g[1])),i.strokeStyle="#ece5d4",i.lineWidth=1.3*t,i.stroke()}),l.ep.forEach(u=>{r(u,"#84ad5c"),s(i,u,1),i.strokeStyle="#ece5d4",i.lineWidth=2.4*t,i.stroke()}),s(i,a(l.epl,!1,8)),i.strokeStyle="#ece5d4",i.lineWidth=2.6*t,i.stroke(),r(l.qt,"#e6dac4"),s(i,l.qt,1),i.strokeStyle="#cdbf9f",i.lineWidth=1.2*t,i.stroke();{let u=(f,d,M,g,m,y=0)=>{i.beginPath(),i.ellipse(f,d,M,g,y,0,7),i.fillStyle=m,i.fill()};i.save(),i.translate(e(l.cot[0]),n(l.cot[1])),i.rotate(sd),i.scale(t,t);for(let f of[-1,1]){for(let d of[-12,12])u(f*24,d,9.4,9.4,"#7fa658"),u(f*24,d,6.8,6.8,"#efe5d2"),u(f*24,d,5.2,5.2,"#86ad5e"),u(f*24,d,2.2,2.2,"#dc8fb0");u(f*13,19,5,2.6,"#7fa658",f*.5),u(f*13,-19,5,2.6,"#7fa658",-f*.5),u(f*32.4,0,1.9,5,"#dc8fb0")}u(0,0,17,17,"#f0e6d4"),i.lineWidth=.8,i.strokeStyle="#d2a9a4";for(let f of[16.2,12.4])i.beginPath(),i.arc(0,0,f,0,7),i.stroke();for(let f=0;f<24;f++)i.save(),i.rotate(f/24*6.283),i.fillStyle=f%2?"#e2c9b4":"#e8a9b8",i.beginPath(),i.ellipse(0,-14.3,1,1.7,0,0,7),i.fill(),i.restore();u(0,0,9.6,9.6,"#d8c8aa"),u(0,0,8.4,8.4,"#7cc4d2"),u(0,0,6,6,"#efe7d6"),u(0,0,4.2,4.2,"#d2b98a"),i.restore()}p(l.hl,15,"#929a6d")},nen2({g:i,k:t,X:e,Y:n,path:s,E:r,spline:a}){let o=(c,p,u,f)=>{s(i,c),i.strokeStyle=u,i.lineWidth=p*t,i.lineCap="butt",f&&i.setLineDash(f.map(d=>d*t)),i.stroke(),i.setLineDash([]),i.lineCap="round"},l=a(r.sanho,!1);o(l,5.6,"#7ba457"),o(l,1.3,"#e9e1cf"),id(r).forEach(c=>{o(c,12,"#ddd2bd"),o(c,5,"#86ad5e"),o(c,1.2,"#f0e9da"),[-4.3,4.3].forEach(p=>{let[u,f]=c,d=Math.hypot(f[0]-u[0],f[1]-u[1]),M=[-(f[1]-u[1])/d*p,(f[0]-u[0])/d*p];o([[u[0]+M[0],u[1]+M[1]],[f[0]+M[0],f[1]+M[1]]],.5,"#b59a6a",[2.4,1.6])})});{let[c,p]=r.vx;for(let[u,f]of[[13.4,"#d3ccbc"],[11.8,"#62676b"],[7,"#d3ccbc"],[6.2,"#7ba457"],[2.8,"#d9a441"]])i.beginPath(),i.arc(e(c),n(p),u*t,0,7),i.fillStyle=f,i.fill()}let h=(c,p,u,f,d,M,g)=>{i.save(),i.translate(e(c),n(p)),i.beginPath(),i.arc(0,0,u*t,0,7),i.fillStyle=d,i.fill();for(let m=0;m<f;m++)i.save(),i.rotate(m/f*6.283),i.beginPath(),i.ellipse(0,-u*.55*t,u*.2*t,u*.42*t,0,0,7),i.fillStyle=m%2?M:g,i.fill(),i.restore();i.beginPath(),i.arc(0,0,u*.3*t,0,7),i.fillStyle="#9fd6de",i.fill(),i.restore()};h(...r.ktq,13,10,"#f1e6d6","#e39a5c","#c9d7da"),h(...r.hoa,11,12,"#efe6d2","#b9a27e","#d7c6a4");{let c=r.nk.find(p=>p[0]==="nhan");if(c){i.save(),i.translate(e(c[1]),n(c[2])),i.rotate(c[5]*Math.PI/180);let p=c[3]*t,u=c[4]*t;for(let f=0;f<10;f++)i.fillStyle=f%2?"#8fbb62":"#79a54f",i.fillRect(-p/2+p*f/10,-u/2,p/10+1,u);i.restore()}}},dem({n:i,nk:t,RX:e,RY:n,E:s}){i.shadowBlur=0;let r=(a,o)=>{i.beginPath(),a.forEach((l,h)=>i[h?"lineTo":"moveTo"]((l[0]-e)*t,(l[1]-n)*t)),i.closePath(),i.fillStyle=o,i.fill()};Object.entries(s.ranh).forEach(([a,o])=>r(o,a==="kt"||a==="ven"||a==="lhk"?"#9a5f26":"#1f2410"));for(let[a,o]of Object.entries(s.kn))["kt","ven","lhk"].includes(a)||o.forEach(l=>r(nd(l[0],l[1],l[4]*Math.PI/180,l[2]+7,l[3]+7),"#74461b"));for(let a of Object.values(s.kn))a.forEach(o=>r(nd(o[0],o[1],o[4]*Math.PI/180,o[2],o[3]),"#1c1108"));s.cv.forEach(a=>r(a,"#3c2c12")),s.ep.forEach(a=>r(a,"#2e2610")),r(s.qt,"#8a5a24"),i.lineWidth=12*t,i.strokeStyle="#8f5c26",i.beginPath(),s.kd.forEach((a,o)=>i[o?"lineTo":"moveTo"]((a[0]-e)*t,(a[1]-n)*t)),i.stroke()},chiem({op:i,o:t,rect:e,E:n}){Object.values(n.ranh).forEach(s=>{i(s,1),t.fill()}),n.nt.forEach(([s,r,a])=>{i(e(s,r,a*Math.PI/180,7,7),1),t.fill()}),n.dnt.forEach(s=>{i(s),t.lineWidth=6,t.stroke()}),i(n.qt,1),t.fill(),i(n.kd),t.lineWidth=12,t.stroke(),t.beginPath(),t.arc(n.vx[0]-_e.R[0],n.vx[1]-_e.R[1],14,0,7),t.fill()},cay({add:i,scat:t,inP:e,rnd:n,low:s,tp:r,pp:a,free:o,along:l,E:h}){let c=s?.55:1,p=(u,f,d=r,M=.7)=>{let g=u.map(_=>_[0]),m=u.map(_=>_[1]),y=Math.min(...g),x=Math.max(...g),S=Math.min(...m),A=Math.max(...m),v=(x-y)*(A-S)*f*c;for(let _=0;_<v;_++){let w=y+n()*(x-y),V=S+n()*(A-S);e(u,w,V)&&d.push([w,V,M+n()*.55])}};h.cv.forEach(u=>p(u,.035)),h.ep.forEach(u=>{p(u,.012),l([...u,u[0]],-2.4,s?9:5,(f,d)=>r.push([f,d,.85+n()*.4]))}),h.bl.forEach(([,u,,f])=>{if(u==="mall")return;let d=Ba(f,u==="med"?11:3);l([...d,d[0]],0,s?10:6,(M,g)=>r.push([M,g,.8+n()*.4]))}),h.xanh.forEach(([u,f])=>t(u,f)),h.lots.forEach(u=>{let f=u.reduce((g,m)=>g+m[0],0)/u.length,d=u.reduce((g,m)=>g+m[1],0)/u.length,M=u.map(g=>{let m=Math.hypot(g[0]-f,g[1]-d),y=Math.max(.2,1-3.4/m);return[f+(g[0]-f)*y,d+(g[1]-d)*y]});l([...M,M[0]],0,s?11:6,(g,m)=>n()<.8&&r.push([g,m,.8+n()*.45]))}),(h.lang||[]).forEach(u=>t(u,.03)),t(h.rw,.004);{let u=[...h.rw,h.rw[0]];l(u,3,s?9:5.5,(f,d)=>o(f,d)&&a.push([f,d,1+n()*.5])),l(u,-3,s?9:5.5,(f,d)=>o(f,d)&&a.push([f,d,1+n()*.5]))}l(h.sanho,0,s?11:6,(u,f)=>a.push([u+n()*2-1,f,1+n()*.35])),id(h).forEach(u=>{l(u,0,s?12:7,(f,d)=>a.push([f,d,1.05+n()*.25]));for(let f of[-5.4,5.4])l(u,f,s?12:7,(d,M)=>r.push([d,M,.62+n()*.2]))}),h.dnt.forEach(u=>[-2.6,2.6].forEach(f=>l(u,f,s?9:5,(d,M)=>a.push([d,M,.7+n()*.3]))))},rieng({S:i,mat:t,low:e,night:n,Geo:s,col:r,box:a,rect:o,tex:l,mkc:h,rnd:c,E:p,along:u,inst:f,spline:d,vm:M,o3:g,cT:m,tree:y}){let x=(N,E,L,F,X=0)=>(N.position.set(E-Vn,L,F-Hn),N.rotation.y=X,N.castShadow=!0,N.receiveShadow=!0,i.add(N),N),S=new s,A=N=>N.map(E=>[E[0]-Vn,E[1]-Hn]),v=(N,E,L,F,X,D,$,O,H)=>a(S,S,N-Vn,E-Hn,L,F,X,D,$,r(O),r(H||O));for(let N of["ven","lhk"]){let E=Ah(e),[L,F]=Rh(N,p.kn[N],e),X=t(e,{map:E.map,roughnessMap:E.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:E.lit,emissiveIntensity:0});n.push([X,"emissiveIntensity",0,.95]);for(let[D,$]of[[L,X],[F,t(e,{vertexColors:!0,roughness:.85})]]){let O=new ee(D,$);O.castShadow=O.receiveShadow=!0,i.add(O)}}{let N=[];for(let[X,D]of Object.entries(p.kn)){let $=e?13:X==="kt"||X==="ven"?6.4:4.9;D.forEach(O=>{let H=O[4]*Math.PI/180,nt=Math.cos(H),j=Math.sin(H);[[O[5],1],[O[6],-1]].forEach(([tt,q])=>{if(!tt)return;let K=q*(O[3]/2+.55);for(let ht=-O[2]/2+1.2+c()*2;ht<O[2]/2-.6;ht+=$*(.8+c()*.4))N.push([O[0]+ht*nt-K*j,O[1]+ht*j+K*nt,.55+c()*.35,X==="kt"&&c()<.7])})})}p.qt.forEach((X,D)=>{let $=p.qt[(D+1)%4],O=p.cot,H=Math.hypot($[0]-X[0],$[1]-X[1]);for(let nt of[.93,.84])for(let j=2;j<H;j+=e?9:5){let tt=X[0]+($[0]-X[0])*j/H,q=X[1]+($[1]-X[1])*j/H;Math.abs(j-H/2)>5&&N.push([O[0]+(tt-O[0])*nt,O[1]+(q-O[1])*nt,.7+c()*.3,D%2===0&&nt<.9])}});let E=new Ci(1.15,0),L=E.attributes.position,F=[];for(let X=0;X<L.count;X++){let D=(L.getY(X)+1.15)/2.3,$=.13+D*.24,O=.24+D*.27,H=.1+D*.1;F.push($,O,H)}E.setAttribute("color",new Me(F,3)),f(E,M,N,(X,D,$)=>{g.position.set(X[0]-Vn,X[2]*1.9,X[1]-Hn),g.rotation.set(0,c()*6.28,0),g.scale.set(X[2],X[2]*1.25,X[2]),X[3]?$.setColorAt(D,m.setRGB(3.2+c()*.7,1.35+c()*.35,3.9+c()*.9)):$.setColorAt(D,m.setHSL(.19+c()*.11,.2+c()*.25,.66+c()*.3))})}if(!e){let N=[];for(let[E,L]of Object.entries(p.kn))E!=="lhk"&&E!=="ven"&&L.forEach(F=>{let X=F[4]*Math.PI/180,D=Math.cos(X),$=Math.sin(X);[[F[5],1],[F[6],-1]].forEach(([O,H])=>{if(!O)return;let nt=H*(F[3]/2+1.75);for(let j=-F[2]/2+2;j<F[2]/2-2;j+=2.1)c()<.13&&N.push([F[0]+j*D-nt*$,F[1]+j*$+nt*D,X])})});f($i([new Sn(1.55,.42,.72).translate(0,.36,0),new Sn(.85,.32,.64).translate(-.08,.72,0)]),t(e,{roughness:.4}),N,(E,L,F)=>{g.position.set(E[0]-Vn,0,E[1]-Hn),g.rotation.set(0,-E[2],0),g.scale.setScalar(1),F.setColorAt(L,m.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][c()*6|0]))})}let _=t(e,{color:11571046,roughness:.95,flatShading:!0}),w=t(e,{color:14724450,roughness:.7,emissive:16747050,emissiveIntensity:0});n.push([w,"emissiveIntensity",0,.5]);{let[N,E]=p.nui,L=(O,H,nt,j)=>{let tt=new ee(new Ci(nt,e?0:1),_);x(tt,O,j,H,c()*6),tt.scale.set(1,.75+c()*.6,.8+c()*.4)};for(let O=0;O<(e?26:54);O++){let H=c()*6.283,nt=Math.sqrt(c());L(N+Math.cos(H)*nt*11.5,E+Math.sin(H)*nt*11,1.9+(1-nt)*3+c()*1.5,(1-nt)*3.6)}p.suon.forEach(([O,H])=>{let nt=e?4:7;for(let j=0;j<nt;j++){let tt=j/(nt-1);L(O[0]+(H[0]-O[0])*tt,O[1]+(H[1]-O[1])*tt,2.1-tt*1.1+c()*.5,.5-tt*.3)}});let F=(O,H,nt,j,tt,q)=>{for(let ht=0;ht<j;ht++){let ut=ht/j*6.283+.5;x(new ee(new Xe(.48,.62,tt,7),w),O+Math.cos(ut)*nt,q+tt/2,H+Math.sin(ut)*nt)}let K=new ee(new yr(nt,.55,4,j).rotateX(Math.PI/2),w);x(K,O,q+tt,H,-.5)};F(N+2.2,E+1.5,2.9,5,8.2,5.2),F(N-4.6,E+3,2.2,4,5.2,4.4),x(new ee(new Xe(3.4,3.8,1,12),w),N+2.2,5.1,E+1.5);for(let[O,H]of[[-3,-6],[5,-5.4]])x(new ee(new Xe(.5,.65,4.6,7),w),N+O,5.4,E+H),x(new ee(new Xe(1.5,1.1,.6,9),w),N+O,7.9,E+H);let[X,D]=h(64,128);D.fillStyle="#bfe9f2",D.fillRect(0,0,64,128);for(let O=0;O<60;O++)D.fillStyle=`rgba(255,255,255,${.25+c()*.5})`,D.fillRect(c()*64,c()*60,1+c()*2,30+c()*90);let $=new ee(new Rn(6.4,6),t(e,{map:l(X),roughness:.3,side:Je,emissive:6738175,emissiveIntensity:0}));n.push([$.material,"emissiveIntensity",0,.35]),$.position.set(p.thac[0]-Vn,2.9,p.thac[1]-Hn),$.rotation.set(-.25,Math.PI+p.thac[2],0,"YXZ"),i.add($)}{let N=t(e,{color:11102524,roughness:.95}),E=t(e,{color:12883290,roughness:.95}),L=t(e,{color:15324072,emissive:16756810,emissiveIntensity:0});n.push([L,"emissiveIntensity",0,1]),p.la.forEach(([F,X,D,$],O)=>{if(x(new ee(new Xe(D*.8,D*.8,D*.42,14),L),F,D*.21,X),$){let H=x(new ee(new fs(D*1.15,18,8,0,6.3,0,1.571),E),F,D*.34,X);H.scale.y=.78}else x(new ee(new On(D*1.15,D*.95,14),O%3===1?E:N),F,D*.42+D*.47,X)})}let V=["#e2493c","#f08a2c","#f5cf3a","#4fae63","#2f95d3","#6a5bc0"],R=(N,E,L,F,X,D,$,O)=>{let H=E[0]-N[0],nt=E[1]-N[1],j=Math.hypot(H,nt),tt=Math.atan2(nt,H),q=8;for(let ht=0;ht<q;ht++){let ut=(ht+.5)/q,rt=L*Math.sin(Math.PI*ut)+.9;v(N[0]+H*ut,N[1]+nt*ut,tt,j/q+.25,F,rt-.5,rt,X,"#efe9dc")}let K=[];for(let ht=0;ht<D;ht++){let ut=(ht+.5)/D,rt=L*Math.sin(Math.PI*ut)+.7,Ht=$*(.62+.38*Math.abs(Math.sin(ut*Math.PI*2.5))),et=new yr(Ht,.16,e?4:6,e?10:18,Math.PI).rotateY(Math.PI/2-tt).translate(N[0]+H*ut-Vn,rt,N[1]+nt*ut-Hn),W=r(O[ht%O.length]),st=[];for(let _t=0;_t<et.attributes.position.count;_t++)st.push(...W);et.setAttribute("color",new Me(st,3)),K.push(et)}if(K.length){let ht=t(e,{vertexColors:!0,roughness:.45,emissive:16777215,emissiveIntensity:0});ht.emissive.set(16754250),n.push([ht,"emissiveIntensity",0,.28]);let ut=new ee($i(K),ht);ut.castShadow=!0,i.add(ut)}};p.cau.forEach(([N,E],L)=>R(N,E,2.2,3.2,"#d8cfbd",L?9:20,L?2.3:3.6,L===1?["#f4efe2","#e7d7b4"]:L?["#f4f6f6","#9fd6de"]:V)),R(...p.cauDT,4.2,4.6,"#c9b79a",11,3.4,["#e06a9c","#f2b544","#e9e2d4"]),R(...p.cauS,4,3.4,"#d6c7ae",16,3,V),p.cauV.forEach(([N,E])=>R(N,E,1.5,2,"#e8dcc4",0,0,V));{let[N,E,L]=p.cong,F=Math.cos(L),X=Math.sin(L);for(let D of[-3.4,3.4])v(N+F*D,E+X*D,L,1.5,1.5,0,6,"#c9a26a","#a67f4c"),v(N+F*D,E+X*D,L,2.2,2.2,0,1.2,"#a67f4c");v(N,E,L,9,1,5.6,6.6,"#8a5f38","#a9763f")}{let N=t(e,{color:10119999,roughness:.9});p.truot.forEach(([E,L,F,X,D],$)=>{let O=[F-E,X-L],H=[-O[1]*.2,O[0]*.2],nt=[0,.1,.25,.4,.55,.7,.85,1].map(tt=>{let q=Math.sin(tt*6.283*($%2?1:.5))*($%3?1:-1);return new Z(E+O[0]*tt+H[0]*q-Vn,D*(1-tt)**1.2+.6,L+O[1]*tt+H[1]*q-Hn)}),j=new ee(new pa(new gr(nt),e?12:26,.62,5),t(e,{color:["#2f74c9","#e23b34","#f2c32f","#2aa57a","#e8772e","#2f9ccf"][$%6],roughness:.35}));j.castShadow=!0,i.add(j),$%2===0&&(x(new ee(new Sn(2.4,D,2.4),N),E,D/2,L,.4),x(new ee(new On(2.4,2,4),t(e,{color:11102524})),E,D+1.4,L,.4+Math.PI/4))})}{let N=[];p.o.forEach(([E,L,F])=>{for(let X=0;X<(e?7:16);X++)N.push([E+(c()-.5)*F*2,L+(c()-.5)*F*1.4])}),f(new On(1.15,.6,8).translate(0,1.5,0),t(e,{roughness:.8}),N,(E,L,F)=>{g.position.set(E[0]-Vn,0,E[1]-Hn),g.rotation.set(0,c()*6,0),g.scale.setScalar(.9+c()*.4),F.setColorAt(L,m.set(["#e8453c","#ffc42e","#2fa8d8","#ffffff","#f2792b","#3fae6a"][L%6]))})}{let N=t(e,{color:13120812,roughness:.7,emissive:16726560,emissiveIntensity:0}),E=[],L=new On(2,1.3,8);n.push([N,"emissiveIntensity",0,.75]);let F=p.kn.lhk;for(let X=0;X+1<F.length;X+=2){let D=F[X],$=F[X+1],O=(D[4]+$[4])/2*Math.PI/180,H=Math.cos(O),nt=Math.sin(O),j=(D[0]+$[0])/2,tt=(D[1]+$[1])/2,q=Math.hypot(D[0]-$[0],D[1]-$[1])/2-2.6;for(let K of[-.3,.05,.36]){let ht=j+K*D[2]*H,ut=tt+K*D[2]*nt;x(new ee(L,N),ht,3.1,ut),x(new ee(new Xe(1.3,1.4,2.5,8),w),ht,1.25,ut)}for(let K=-D[2]/2+3;K<D[2]/2-2;K+=4)for(let ht=-q;ht<=q;ht+=1.3)E.push([j+K*H-ht*nt,tt+K*nt+ht*H,4.3+Math.abs(ht)/q*.7])}f(new fs(.34,6,5),N,E,(X,D,$)=>{g.position.set(X[0]-Vn,X[2],X[1]-Hn),g.rotation.set(0,0,0),g.scale.set(1,1.2,1),$.setColorAt(D,m.set("#ffffff"))})}{let[N,E]=p.cot,L=t(e,{color:15326400,roughness:.5,emissive:16757575,emissiveIntensity:0}),F=t(e,{color:14066492,roughness:.35,metalness:.5,emissive:16757575,emissiveIntensity:0});n.push([L,"emissiveIntensity",0,.55],[F,"emissiveIntensity",0,1]),x(new ee(new Xe(3.6,4.4,1.6,8),L),N,.8,E),x(new ee(new Xe(.85,1.5,13.4,8),L),N,8.2,E);for(let X of[4,8,12])x(new ee(new Xe(1.75,1.75,.35,8),F),N,X,E);x(new ee(new Xe(1.9,.8,1.5,8),F),N,15.4,E),x(new ee(new On(.5,2.6,6),F),N,17.4,E)}{let[N,E]=p.ktq,L=t(e,{color:9425884,roughness:.15,metalness:.3,emissive:5883864,emissiveIntensity:0}),F=t(e,{color:14707260,roughness:.6,side:Je,emissive:16742970,emissiveIntensity:0});n.push([L,"emissiveIntensity",0,.7],[F,"emissiveIntensity",0,.5]),x(new ee(new Xe(3.4,3.4,2,12),L),N,1,E),x(new ee(new On(4.4,1.6,12,1,!0),F),N,2.9,E);let[X,D]=p.dong,$=t(e,{color:11818298,roughness:.8,emissive:16751178,emissiveIntensity:0}),O=t(e,{color:15918799,roughness:.7,emissive:16760938,emissiveIntensity:0});n.push([$,"emissiveIntensity",0,.28],[O,"emissiveIntensity",0,.6]),x(new ee(new Sn(3.6,17,3.6),$),X,8.5,D,.4),x(new ee(new Sn(4.2,4,4.2),O),X,19,D,.4),x(new ee(new Sn(4.8,.6,4.8),O),X,21.2,D,.4),x(new ee(new On(3,6,4),t(e,{color:4161394,roughness:.7})),X,24.5,D,.4+Math.PI/4)}{let N=p.bl.find(tt=>tt[1]==="mall")[3],E=10,L=N.reduce((tt,q)=>[tt[0]+q[0]/4,tt[1]+q[1]/4],[0,0]);N.forEach((tt,q)=>{let K=N[(q+1)%4],ht=Math.hypot(K[0]-tt[0],K[1]-tt[1]),ut=Math.atan2(K[1]-tt[1],K[0]-tt[0]);for(let rt of[2.3,4.7])v((tt[0]+K[0])/2,(tt[1]+K[1])/2,ut,ht+.5,.7,rt,rt+.28,"#c9b28a");for(let rt=5;rt<ht-3;rt+=5)v(tt[0]+(K[0]-tt[0])*rt/ht,tt[1]+(K[1]-tt[1])*rt/ht,ut,.5,.6,0,7.1,"#e6dccb")});let F=Math.atan2(N[1][1]-N[0][1],N[1][0]-N[0][0]),X=Math.cos(F),D=Math.sin(F),$=(tt,q)=>[L[0]+tt*X-q*D,L[1]+tt*D+q*X];for(let[tt,q,K,ht]of[[-20,21,16,4],[0,21,16,4],[20,21,16,4],[-20,-21,16,4],[20,-21,16,4]]){let ut=$(tt,q);v(ut[0],ut[1],F,K,ht,E,E+.8,"#9fc9d2","#bfe3ea")}for(let tt=0;tt<16;tt++){let q=$(-29+tt%8*8.2,tt<8?-28.5:28.5);v(q[0],q[1],F,3,2.2,E,E+1.2,"#c4c8c9","#d6d9d9")}let O=t(e,{color:8830155,roughness:.12,metalness:.35,emissive:16765578,emissiveIntensity:0});n.push([O,"emissiveIntensity",0,.8]),x(new ee(new Xe(7.5,7.5,11,28),O),N[1][0]-2,5.5,N[1][1]+2),x(new ee(new Xe(8.2,8.2,.5,28),t(e,{color:15986144})),N[1][0]-2,11.2,N[1][1]+2);let[H,nt]=h(512,96);nt.fillStyle="#b3202a",nt.fillRect(0,0,512,96),nt.fillStyle="#fff",nt.font='700 58px "Be Vietnam Pro", Arial, sans-serif',nt.textAlign="center",nt.textBaseline="middle",nt.fillText("VINCOM MEGA MALL",256,51,480);let j=new Tn({map:l(H)});[[2,3],[1,2],[0,1]].forEach(([tt,q])=>{let K=N[tt],ht=N[q],ut=Math.hypot(ht[0]-K[0],ht[1]-K[1]),rt=(K[0]+ht[0])/2,Ht=(K[1]+ht[1])/2,et=rt-L[0],W=Ht-L[1],st=Math.hypot(et,W),_t=new ee(new Rn(17,2.5),j);_t.position.set(rt+et/st*.7-Vn,5.95,Ht+W/st*.7-Hn),_t.rotation.y=Math.atan2(et,W),i.add(_t)})}{let[N,E]=p.kd,L=Math.atan2(E[1]-N[1],E[0]-N[0]);for(let F of[N,E])for(let X of[-6.4,6.4])v(F[0]-Math.sin(L)*X,F[1]+Math.cos(L)*X,L,1.6,1.6,0,6.4,"#eadfc8","#c9a24a")}{let N=[];(p.lang||[]).forEach(L=>{let F=L.map(j=>j[0]),X=L.map(j=>j[1]),D=Math.min(...F),$=Math.max(...F),O=Math.min(...X),H=Math.max(...X),nt=($-D)*(H-O)/(e?90:42);for(let j=0;j<nt;j++){let tt=D+c()*($-D),q=O+c()*(H-O),K=L,ht=!1;for(let ut=0,rt=K.length-1;ut<K.length;rt=ut++)K[ut][1]>q!=K[rt][1]>q&&tt<(K[rt][0]-K[ut][0])*(q-K[ut][1])/(K[rt][1]-K[ut][1])+K[ut][0]&&(ht=!ht);ht&&N.push([tt,q,c()<.6?.25:1.8])}});let E=new An(new Sn(1,1,1).translate(0,.5,0),new cn,N.length);N.forEach((L,F)=>{g.position.set(L[0]-Vn,0,L[1]-Hn),g.rotation.set(0,L[2]+c()*.3,0),g.scale.set(2.6+c()*2.2,2+c()*2.6,2+c()*1.4),g.updateMatrix(),E.setMatrixAt(F,g.matrix),E.setColorAt(F,m.set(["#c6bda9","#b5ab98","#a5695a","#cfc6b6","#98a0a4","#b08a74","#8b5d50"][c()*7|0]))}),E.castShadow=E.receiveShadow=!0,i.add(E)}let k=new ee(S.build(),t(e,{vertexColors:!0,roughness:.8}));k.castShadow=k.receiveShadow=!0,i.add(k)},xq:{tam:[600,660],vanh:[640,470],mep:()=>!1,out:i=>{let t=[[-1448,804],[-696,711],[18,520]],e=[[832,269],[900,218],[975,145],[1093,39],[1192,-46],[1260,-527],[1700,-2600]];return[[16,i(t,2600)],[16,e],[11,[[534,420],[505,350],[452,222],[330,-72],[300,-160]]],[8,[[1156,960],[1320,1010],[1900,1180],[3600,1500]]],[7,[[270,428],[255,392],[215,250],[150,60]]]]},river:[[-4700,-4300],[-3568,-3041],[-2939,-1873],[-2222,-1335],[-1640,-796],[-2313,372],[-2582,998],[-2300,2200],[-2041,3779],[-1900,5200]],canal:[[-3600,-300],[-1844,-448],[-1448,-503],[-1260,-418],[-1072,-362],[-854,-333],[-577,-378],[-340,-380],[-120,-260],[15,-160],[149,-151],[303,-132],[507,-91],[597,-108],[640,-162],[701,-170],[777,-110],[889,8],[1014,152],[1151,310],[1289,454],[1420,760],[1581,1053],[2100,1900],[3e3,3400]],lanes:[[[-775,443],[-696,711],[-563,1053],[-300,1900],[-200,3600]],[[1007,-527],[1185,-345],[1492,-22],[1616,130],[1789,289],[1967,423],[2145,530],[2489,681],[4600,1500]],[[1007,-527],[600,-1100],[-200,-1700],[-1400,-2500]],[[-1260,-418],[-1100,300],[-900,760]],[[1040,742],[1300,700],[1616,560],[1967,423]],[[345,1090],[420,1500],[380,2300],[700,3600]],[[880,1098],[1050,1400],[1600,1900]]],lang:[[-110,640,120],[-60,860,125],[40,1010,120],[-250,760,130],[180,1180,120],[420,1230,120],[700,1230,125],[960,1190,120],[1180,1110,105],[1130,760,110],[1160,560,110],[1080,420,95],[1030,300,90],[1300,880,120],[-130,380,110],[-260,520,110],[1290,640,100],[1180,180,100]],thua:(i,t)=>i>-300&&i<1100&&t>-500&&t<480,ecoCum:[[-250,-170,6],[-120,-250,5],[40,-190,6],[170,-80,6],[250,60,5],[120,110,5],[-40,20,5],[-190,60,5],[60,230,5],[200,240,4],[-120,210,4]],den:[-260,900,90,380],quang:[[Ch[0]-200,Ch[1],1150,160],[-1900,-2200,3e3,460]],cum:Zl().thap,ve({g:i,k:t,X:e,Y:n,P:s,det:r,rnd:a,pick:o}){let l=Zl();s(l.ranh,1),i.fillStyle="#9fa08a",i.fill(),l.cong.forEach(h=>{s(h,1),i.fillStyle="#7f9d58",i.fill()}),l.nuoc.forEach(h=>{s(h,1),i.fillStyle="#4f97a5",i.fill()}),r&&l.day.forEach(([h,c,p,u])=>{i.save(),i.translate(e(h),n(c)),i.rotate(u),i.fillStyle="#c9c2b2",i.fillRect(-(p/2+1.5)*t,-6*t,(p+3)*t,12*t),i.fillStyle="#7b9159",i.fillRect(-p/2*t,-4.6*t,p*t,9.2*t),i.restore()})},veDem({g:i,k:t,X:e,Y:n,rnd:s,pick:r}){Zl().day.forEach(([a,o,l,h])=>{let c=Math.cos(h),p=Math.sin(h);for(let u=-l/2;u<l/2;u+=5)for(let f of[-6,6])s()<.45||(i.globalAlpha=.4+s()*.5,i.fillStyle=r(["#ffca7a","#ffb65c","#ffe2b0"]),i.fillRect(e(a+u*c-f*p),n(o+u*p+f*c),Math.max(1,1.5*t),Math.max(1,1.5*t)))}),i.globalAlpha=1},them({S:i,night:t,low:e,rnd:n,o3:s,cT:r}){let a=Zl().day,o=new Sn(1,1,1).translate(0,.5,0),l=o.attributes.normal,h=[];for(let u=0;u<l.count;u++){let f=l.getY(u)>.5?[.42,.44,.47]:[.95,.92,.86];h.push(...f)}o.setAttribute("color",new Me(h,3));let c=new cn({vertexColors:!0,emissive:16754784,emissiveIntensity:0});t.push([c,"emissiveIntensity",0,.03]);let p=new An(o,c,a.length);a.forEach(([u,f,d,M],g)=>{s.position.set(u-Vn,-.6,f-Hn),s.rotation.set(0,-M,0),s.scale.set(d,5.6+n()*.8,7.4),s.updateMatrix(),p.setMatrixAt(g,s.matrix),p.setColorAt(g,r.set(["#ffffff","#fbf3e6","#f4eadc","#eef0f0"][n()*4|0]))}),p.castShadow=!e,i.add(p)}},TYPES:{a:"m\u1ECDi lo\u1EA1i",0:"Studio",1:"1PN v\xE0 1PN+1",2:"2PN v\xE0 2PN+1",3:"3PN tr\u1EDF l\xEAn",lk:"li\u1EC1n k\u1EC1",sh:"shophouse",bt:"bi\u1EC7t th\u1EF1"},HANG:[["a","M\u1ECDi lo\u1EA1i"],["0","Studio"],["1","1PN, 1PN+1"],["2","2PN, 2PN+1"],["3","3PN tr\u1EDF l\xEAn"]],HANGTT:[["lk","Li\u1EC1n k\u1EC1"],["sh","Shophouse"],["bt","Bi\u1EC7t th\u1EF1"]],gia:"gi\xE1 rao",dv:"n\u01A1i",khu2:!0,chung:()=>"c\u1EA3 d\u1EF1 \xE1n",chuEco:"C\u0103n t\u1EA7ng cao \u1EDF m\u1EB7t t\xE2y v\xE0 t\xE2y b\u1EAFc c\xF3 th\u1EC3 nh\xECn xa sang Ecopark, c\xE1ch kho\u1EA3ng 4\u20135,5 km, \u0111\u1EB9p nh\u1EA5t l\xFAc l\xEAn \u0111\xE8n. Tr\u01B0\u1EDBc m\u1EB7t l\xE0 khu th\u1EA5p t\u1EA7ng v\xE0 cao t\u1ED1c n\xEAn t\u1EA7m nh\xECn tho\xE1ng, \u0111\u1ED5i l\u1EA1i m\u1EB7t t\xE2y h\u1EE9ng n\u1EAFng chi\u1EC1u.",ten:(i,t)=>i.replace("LUMI\xC8RE ","").replace(/^The /,"").replace("Masteri ","").replace(" Square",t?"":" Square"),bong:[640,500],gh:[590,460],toaEco:"TR-N3",nha:(i,t)=>i?[1500,[560,640],[.16,.62,.76]]:[t>1.6?930:990,[610,650],[-.16,.47,.86]],tam:{am:[[590,640],[620,650]],nk:[[600,640],[600,640]]},goc:{song:[[905,800,112],[806,566,6]],ngoc:[[1040,965,105],[890,790,2]],empire:[[552,905,92],[430,690,6]],kinhdo:[[662,842,30],[556,600,6]],venice:[[520,560,88],[660,345,4]]},land:["royal-wave","vincom","ho-ngoc-trai","the-venice","k-town"],nkz:{ep:"tr"},marks:i=>[["Ecopark, c\xE1ch 4\u20135,5 km",i[0],i[1],74,2],["Royal Wave Park",821,600,22,1],["H\u1ED3 Ng\u1ECDc Trai",800,850,3,1],["Empire Park",441,690,3,1],["Silk Park",166,655,3],["The Venice",690,320,9,1],["Vincom Mega Mall",506,478,12,1],["Vinschool",200,545,9],["Vinmec",1055,954,14],["\u0110\u1EA1i l\u1ED9 Kinh \u0110\xF4 \xC1nh S\xE1ng",560,612,3,1],["V\xE0nh \u0111ai 3.5",268,470,3,2],["Cao t\u1ED1c H\xE0 N\u1ED9i \u2013 H\u1EA3i Ph\xF2ng",150,676,3,2],["\u0110\u1EA1i l\u1ED9 San H\xF4",617,610],["\u0110\u01B0\u1EDDng \u0110\u1EA1i D\u01B0\u01A1ng",560,846],["\u0110\u01B0\u1EDDng Bi\u1EC3n Xanh",333,602],["Ocean Park 3",470,170,8,1]],matnha:(i,t)=>Ah(t),khoinha(i,t,e){let n=t.env,s=i.z,[r,a]=Rh(s,[...n.kn[s]||[],...s==="san-ho"?n.kn["pho-bien"]||[]:[]],e,s==="ngoc-trai"?n.nt:null),[o,l]=ed(n.ranh[s]);return[r,a,7.5,[],o,l]}},Ih;function Zl(){if(Ih)return Ih;let i=31,t=()=>(i=i*16807%2147483647)/2147483647,e=(h,c,p)=>{let u=!1;for(let f=0,d=h.length-1;f<h.length;d=f++)h[f][1]>p!=h[d][1]>p&&c<(h[d][0]-h[f][0])*(p-h[f][1])/(h[d][1]-h[f][1])+h[f][0]&&(u=!u);return u},n=[[153,-61],[315,-108],[519,-71],[628,-75],[690,-60],[700,10],[619,27],[811,77],[954,241],[840,285],[812,236],[690,292],[520,362],[449,434],[334,405],[251,160],[162,113]],s=[[[482,146],[572,116],[633,265],[548,314]],[[300,-95],[360,-96],[390,-40],[330,-30]]],r=[[[505,160],[560,142],[606,250],[560,282]],[[312,-84],[345,-86],[366,-52],[336,-46]],[[655,20],[668,-40],[690,-52],[692,4]]],a=[];return((h,c,p,u,f=[])=>{let d=sd,M=Math.cos(d),g=Math.sin(d),m=h.map(A=>A[0]),y=h.map(A=>A[1]),x=(Math.min(...m)+Math.max(...m))/2,S=(Math.min(...y)+Math.max(...y))/2;for(let A=-40;A<=40;A++)for(let v=-16;v<=16;v++){let _=v*(c+7),w=A*p,V=x+_*M-w*g,R=S+_*g+w*M,k=(N,E)=>e(h,N,E)&&!f.some(L=>e(L,N,E));k(V,R)&&k(V-M*c*.45,R-g*c*.45)&&k(V+M*c*.45,R+g*c*.45)&&a.push([V,R,c*(.92+t()*.1),d])}})(n,44,13.5,0,s),Ih={ranh:n,cong:s,nuoc:r,day:a,thap:[[610,190,50,.3],[640,215,50,1.2],[666,178,50,.8],[742,120,52,.4],[772,142,52,1.1],[800,176,52,.5],[560,20,46,.9],[590,42,46,.2]]}}var[Ji,Ki]=_e.O,$x=1.45,yn=_e.xq,ti=_e.eco,Pr=11,pe=()=>(Pr=Pr*16807%2147483647)/2147483647,Ms=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Bs=i=>{let t=new Ri(i);return t.colorSpace=pn,t.anisotropy=8,t},Oi=i=>i[pe()*i.length|0];async function rd(i,t,e,n,s,r,a,o,l){let p=yn.tam,u=(St,U)=>{let Ot=St.length,At=St[0],Nt=St[Math.min(3,Ot-1)],mt=St[Ot-1],Zt=St[Math.max(0,Ot-4)],gt=(Ct,C)=>{let b=Ct[0]-C[0],J=Ct[1]-C[1],Mt=Math.hypot(b,J);return[Ct[0]+b/Mt*U,Ct[1]+J/Mt*U]};return[gt(At,Nt),...St,gt(mt,Zt)]},f=u(s,5200),d=yn.mep,M=yn.out?yn.out(u):r.filter(St=>St[0]>=6&&(d(St[1][0])||d(St[1][St[1].length-1]))).map(([St,U])=>[St,u(U,2600)]),{river:g,canal:m,lanes:y,thua:x=(St,U)=>St>p[0]+200&&U>p[1]}=yn,S=[],A=(St,U,Ot)=>{a(o,St,U)||Math.hypot(St-ti[0],(U-ti[1])*1.3)<430||S.push([St,U,Ot,pe()*3])};yn.lang.forEach(St=>A(...St));for(let St=0;St<260;St++){let U=pe()*6.283,Ot=900+pe()*3500,At=p[0]+Math.cos(U)*Ot,Nt=p[1]+Math.sin(U)*Ot;x(At,Nt)&&pe()<.45||A(At,Nt,90+pe()*190*(At<p[0]?1.35:1))}let v=["#97917f","#8a6354","#7f8280","#a39d8d","#737d82","#956f60","#aaa493"],_=(St,U,Ot)=>{let At=St/(U*2),Nt=p[0]-U,mt=p[1]-U,[Zt,gt]=Ms(St,St),Ct=wt=>(wt-Nt)*At,C=wt=>(wt-mt)*At,b=(wt,ct)=>{gt.beginPath(),wt.forEach((ot,Ft)=>gt[Ft?"lineTo":"moveTo"](Ct(ot[0]),C(ot[1]))),ct&&gt.closePath()},J=(wt,ct,ot)=>wt+ot>Nt&&wt-ot<Nt+2*U&&ct+ot>mt&&ct-ot<mt+2*U;gt.fillStyle="#73834f",gt.fillRect(0,0,St,St),gt.lineCap=gt.lineJoin="round",Pr=23;let Mt=Ot?62:190,yt=["#7f8d56","#8d9560","#6c7f49","#9a9a69","#5f7443","#87935a","#a19c72"];for(let wt=mt-Mt;wt<mt+2*U+Mt;wt+=Mt)for(let ct=Nt-Mt;ct<Nt+2*U+Mt;ct+=Mt*1.25){let ot=ct+pe()*Mt*.4,Ft=wt+pe()*Mt*.4,Xt=Math.sin(ot*.0017+Ft*.0011)*1.2+(pe()-.5)*.25;gt.save(),gt.translate(Ct(ot),C(Ft)),gt.rotate(Xt);let G=Mt*(1+pe()*.5)*At,dt=Mt*(.8+pe()*.4)*At,Rt=2+(pe()*4|0),Ut=Oi(yt);for(let zt=0;zt<Rt;zt++)gt.globalAlpha=.55+pe()*.35,gt.fillStyle=pe()<.55?Ut:Oi(yt),gt.fillRect(-G/2,-dt/2+dt*zt/Rt,G,dt/Rt-(Ot?.8:.4));gt.restore()}gt.globalAlpha=1,[[g,270,"#8f8b72"],[g,225,"#8a7f66"],[m,34,"#71805a"],[m,22,"#5f7a74"]].forEach(([wt,ct,ot])=>{b(wt),gt.strokeStyle=ot,gt.lineWidth=ct*At,gt.stroke()});{let[wt,ct]=ti;gt.save(),gt.translate(Ct(wt),C(ct)),gt.scale(1,.8);let ot=gt.createRadialGradient(0,0,60*At,0,0,420*At);ot.addColorStop(0,"#5a7646"),ot.addColorStop(.75,"rgba(96,122,74,.85)"),ot.addColorStop(1,"rgba(96,122,74,0)"),gt.fillStyle=ot,gt.beginPath(),gt.arc(0,0,420*At,0,7),gt.fill(),gt.restore(),[[-120,30,90,34],[90,-60,70,26],[140,110,100,30]].forEach(([Ft,Xt,G,dt])=>{gt.fillStyle="#50828a",gt.beginPath(),gt.ellipse(Ct(wt+Ft),C(ct+Xt),G*At,dt*At,.3,0,7),gt.fill()})}S.forEach(([wt,ct,ot])=>{if(!J(wt,ct,ot*1.4))return;for(let G=0;G<5;G++)gt.globalAlpha=.5,gt.fillStyle=Oi(["#5b6d43","#66754b","#7c7f60"]),gt.beginPath(),gt.ellipse(Ct(wt+(pe()-.5)*ot),C(ct+(pe()-.5)*ot*.8),ot*(.5+pe()*.3)*At,ot*(.4+pe()*.3)*At,pe()*3,0,7),gt.fill();gt.globalAlpha=1;let Ft=ot*ot/(Ot?40:420),Xt=Ot?1:2.8;for(let G=0;G<Ft;G++){let dt=pe()*6.283,Rt=Math.sqrt(pe())*ot*(.8+.25*Math.sin(dt*3+wt)),Ut=Math.sin(dt)>0?.3:1.2;gt.save(),gt.translate(Ct(wt+Math.cos(dt)*Rt),C(ct+Math.sin(dt)*Rt*.82)),gt.rotate(Ut),gt.fillStyle=Oi(v),gt.fillRect(-2.4*Xt*At,-1.5*Xt*At,4.8*Xt*At,3*Xt*At),gt.restore(),G%3===0&&(gt.fillStyle="#4c613a",gt.beginPath(),gt.arc(Ct(wt+Math.cos(dt+.4)*Rt),C(ct+Math.sin(dt+.4)*Rt*.8),2.2*Xt*At,0,7),gt.fill())}});let Lt=(wt,ct,ot)=>{b(wt),gt.strokeStyle=ot,gt.lineWidth=Math.max(Ot?.8:.9,ct*At),gt.stroke()};return y.forEach(wt=>{Lt(wt,11,"#8f8f7c"),Lt(wt,7,"#85857f")}),M.forEach(([wt,ct])=>{Lt(ct,wt+4,"#a5a290"),Lt(ct,wt,"#75787a")}),yn.ve&&yn.ve({g:gt,k:At,X:Ct,Y:C,P:b,ln:Lt,det:Ot,rnd:pe,pick:Oi}),Lt(f,24,"#8a8f72"),Lt(f,17,"#74787a"),Lt(f,1.6,"#a9ada6"),Zt},w=(St,U)=>{let Ot=St/(U*2),At=p[0]-U,Nt=p[1]-U,[mt,Zt]=Ms(St,St),gt=b=>(b-At)*Ot,Ct=b=>(b-Nt)*Ot;Pr=41,Zt.fillStyle="#000",Zt.fillRect(0,0,St,St),Zt.lineCap="round";let C=(b,J,Mt)=>{Zt.beginPath(),b.forEach((yt,Lt)=>Zt[Lt?"lineTo":"moveTo"](gt(yt[0]),Ct(yt[1]))),Zt.strokeStyle=Mt,Zt.lineWidth=Math.max(1,J*Ot),Zt.shadowColor="#ff9a3c",Zt.shadowBlur=16*Ot,Zt.stroke()};return y.forEach(b=>C(b,5,"#6e4a22")),M.forEach(([b,J])=>C(J,b*.7,"#8f5e28")),C(f,13,"#a96a2c"),Zt.shadowBlur=0,yn.veDem&&yn.veDem({g:Zt,k:Ot,X:gt,Y:Ct,rnd:pe,pick:Oi}),S.forEach(([b,J,Mt])=>{for(let yt=0;yt<Mt*Mt/150;yt++){let Lt=pe()*6.283,wt=Math.sqrt(pe())*Mt;Zt.globalAlpha=.35+pe()*.65,Zt.fillStyle=Oi(["#ffca7a","#ffb65c","#fff0cf","#cfe0ff"]);let ct=Math.max(1,(1+pe()*1.6)*Ot);Zt.fillRect(gt(b+Math.cos(Lt)*wt),Ct(J+Math.sin(Lt)*wt*.82),ct,ct)}}),Zt.globalAlpha=1,mt},V=async(St,U,Ot,At,Nt)=>{let mt=_(St,U,Ot);await l();let Zt=w(Nt,U);await l();let gt=new cn({map:Bs(mt),emissive:16777215,emissiveMap:Bs(Zt),emissiveIntensity:0});n.push([gt,"emissiveIntensity",0,.85]);let Ct=new ee(new Rn(U*2,U*2),gt);return Ct.rotation.x=-Math.PI/2,Ct.position.set(p[0]-Ji,At,p[1]-Ki),Ct.renderOrder=Ot?0:-1,i.add(Ct),gt};await V(e?1024:2048,4600,0,-2.2,e?1024:2048);{let St=await V(e?2048:3072,1350,1,-.7,e?1024:2048),[U,Ot]=Ms(128,128);Ot.fillStyle="#000",Ot.fillRect(0,0,128,128),Ot.filter="blur(7px)",Ot.fillStyle="#fff",Ot.fillRect(16,16,96,96),St.alphaMap=new Ri(U),St.transparent=!0,St.depthWrite=!1}let R=new sn,k=new re,N=(St,U)=>!a(o,St,U),E=(St,U,Ot)=>f.some((At,Nt)=>{let mt=f[Nt+1];if(!mt)return!1;let Zt=mt[0]-At[0],gt=mt[1]-At[1],Ct=Math.max(0,Math.min(1,((St-At[0])*Zt+(U-At[1])*gt)/(Zt*Zt+gt*gt)));return Math.hypot(At[0]+Zt*Ct-St,At[1]+gt*Ct-U)<Ot})||M.some(([At,Nt])=>Nt.some((mt,Zt)=>{let gt=Nt[Zt+1];if(!gt)return!1;let Ct=gt[0]-mt[0],C=gt[1]-mt[1],b=Math.max(0,Math.min(1,((St-mt[0])*Ct+(U-mt[1])*C)/(Ct*Ct+C*C)));return Math.hypot(mt[0]+Ct*b-St,mt[1]+C*b-U)<Ot}));Pr=77;let L=[],F=[];S.slice(0,yn.lang.length).forEach(([St,U,Ot])=>{let At=Ot*Ot/(e?260:95);for(let Nt=0;Nt<At;Nt++){let mt=pe()*6.283,Zt=Math.sqrt(pe())*Ot*(.8+.25*Math.sin(mt*3+St)),gt=St+Math.cos(mt)*Zt,Ct=U+Math.sin(mt)*Zt*.82;N(gt,Ct)&&!E(gt,Ct,19)&&(Nt%3?L:F).push([gt,Ct,Math.sin(mt)>0?.3:1.2])}});for(let St=0;St<(e?420:1700);St++){let U=pe()*6.283,Ot=1+pe()*.5,At=p[0]+Math.cos(U)*yn.vanh[0]*Ot,Nt=p[1]+Math.sin(U)*yn.vanh[1]*Ot;if(N(At,Nt)&&!E(At,Nt,14))for(let mt=0;mt<3;mt++)F.push([At+(pe()-.5)*26,Nt+(pe()-.5)*20,0])}let X=new Sn(1,1,1).translate(0,.5,0),D=new An(X,new cn,L.length);L.forEach(([St,U,Ot],At)=>{R.position.set(St-Ji,-.7,U-Ki),R.rotation.set(0,-Ot,0),R.scale.set(4+pe()*3,2.4+pe()*3.6,3+pe()*1.6),R.updateMatrix(),D.setMatrixAt(At,R.matrix),D.setColorAt(At,k.set(Oi(["#bdb5a5","#aea797","#9c7463","#c6bfb0","#94979a","#ab9a81"])))}),i.add(D);let $=new An(new Ci(1,0),new cn,F.length);F.forEach(([St,U],Ot)=>{let At=1.7+pe()*1.9;R.position.set(St-Ji,At*.35,U-Ki),R.rotation.set(0,pe()*6,0),R.scale.set(At,At*.85,At),R.updateMatrix(),$.setMatrixAt(Ot,R.matrix),$.setColorAt(Ot,k.setHSL(.2+pe()*.08,.24+pe()*.12,.2+pe()*.1))}),i.add($),Pr=5;let O=[];(yn.ecoCum||[[-210,-70,6],[-120,60,5],[-30,-90,6],[40,40,5],[130,-50,5],[200,70,5],[-10,150,4],[-190,160,3]]).forEach(([St,U,Ot])=>{let At=20+pe()*17,Nt=pe()*1.5;for(let mt=0;mt<Ot;mt++)O.push([ti[0]+St+Math.cos(Nt)*(mt-Ot/2)*21+(pe()-.5)*12,ti[1]+U+Math.sin(Nt)*(mt-Ot/2)*21+(pe()-.5)*12,Math.max(16,Math.min(41,At+(pe()-.5)*13))*$x,Nt+(pe()<.4?1.57:0)])}),(yn.cum||[]).forEach(St=>O.push(St));let[nt,j]=Ms(64,128),[tt,q]=Ms(64,128);j.fillStyle="#bdb6aa",j.fillRect(0,0,64,128),q.fillStyle="#3d2a17",q.fillRect(0,0,64,128);for(let St=0;St<32;St++)for(let U=0;U<10;U++)j.fillStyle=U%5===2?"#a39a8c":"#6f7d86",j.fillRect(U*6.4+1,St*4+1,4,2.2),pe()<.5&&(q.fillStyle=Oi(["#ffb14a","#ff9e35","#ffc56e","#d98428","#ffd9a0"]),q.fillRect(U*6.4+1,St*4+1,4,2));let K=new cn({map:Bs(nt),emissive:16777215,emissiveMap:Bs(tt),emissiveIntensity:0}),ht=new An(X,K,O.length);n.push([K,"emissiveIntensity",0,1.1]),n.push([K.color,"r",1,.62],[K.color,"g",1,.6],[K.color,"b",1,.74]),O.forEach(([St,U,Ot,At],Nt)=>{R.position.set(St-Ji,-2,U-Ki),R.rotation.set(0,-At,0),R.scale.set(17,Ot,9.5),R.updateMatrix(),ht.setMatrixAt(Nt,R.matrix)}),i.add(ht);let[ut,rt]=Ms(128,64),Ht=rt.createRadialGradient(64,64,0,64,64,64);[[0,"rgba(255,190,110,.8)"],[.5,"rgba(255,150,80,.25)"],[1,"rgba(255,130,70,0)"]].forEach(St=>Ht.addColorStop(...St)),rt.fillStyle=Ht,rt.fillRect(0,0,128,64);let et=new Tn({map:Bs(ut),transparent:!0,opacity:0,depthWrite:!1,blending:Pi,fog:!1});n.push([et,"opacity",0,.5]),(yn.quang||[[ti[0],ti[1]+260,1e3,150],[-2300,-500,2600,420]]).forEach(([St,U,Ot,At])=>{let Nt=new ee(new Rn(Ot,At),et);Nt.position.set(St-Ji,At/2-12,U-Ki),Nt.lookAt(0,At/2-12,0),Nt.renderOrder=1,i.add(Nt)});let W=[],[st,_t,xt,Gt]=yn.den||[ti[0]-520,1040,1010,560],Wt=(St,U,Ot)=>{let At=0;for(let Nt=1;Nt<St.length;Nt++){let mt=St[Nt-1],Zt=St[Nt],gt=Math.hypot(Zt[0]-mt[0],Zt[1]-mt[1]);for(At+=gt;At>=U;At-=U){let Ct=1-(At-U)/gt,C=mt[0]+(Zt[0]-mt[0])*Ct,b=mt[1]+(Zt[1]-mt[1])*Ct;Math.hypot(C-p[0],b-p[1])<3300&&!a(o,C,b)&&W.push(C-Ji,Ot,b-Ki)}}};Wt(f,e?34:20,4),y.forEach(St=>Wt(St,e?60:34,3)),S.forEach(([St,U,Ot])=>{for(let At=0;At<(e?5:12);At++){let Nt=pe()*6.283,mt=pe()*Ot;W.push(St+Math.cos(Nt)*mt-Ji,3,U+Math.sin(Nt)*mt-Ki)}});for(let St=0;St<170;St++)W.push(ti[0]+(pe()-.5)*640-Ji,2+pe()*3,ti[1]-190+pe()*380-Ki);for(let St=0;St<(e?90:170);St++)W.push(st+pe()*_t-Ji,2.5,xt+pe()*Gt-Ki);let[ne,te]=Ms(32,32),xe=te.createRadialGradient(16,16,0,16,16,16);[[0,"rgba(255,236,196,1)"],[.25,"rgba(255,200,120,.7)"],[1,"rgba(255,150,60,0)"]].forEach(St=>xe.addColorStop(...St)),te.fillStyle=xe,te.fillRect(0,0,32,32);let we=new $e;we.setAttribute("position",new Me(W,3));let ue=new us({map:Bs(ne),size:e?30:24,transparent:!0,opacity:0,depthWrite:!1,blending:Pi,fog:!0});n.push([ue,"opacity",0,.8]);let de=new Rs(we,ue);de.renderOrder=6,de.frustumCulled=!1,i.add(de),yn.them&&yn.them({S:i,night:n,low:e,rnd:pe,o3:R,cT:k,box:X,em:K,tex:Bs,mkc:Ms,pick:Oi})}var[hn,un]=_e.O,ts=1.45,oi=8.2,[ji,Qi,ei,_i]=_e.R,ad=7,fe=()=>(ad=ad*16807%2147483647)/2147483647,ni=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},zn=(i,t,e=!0)=>{let n=new Ri(i);return t&&(n.wrapS=n.wrapT=os),e&&(n.colorSpace=pn),n.anisotropy=8,n},Lr=_e.STYLE,zs=_e.SITE,an=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a,o){let l=this.p.length/3;for(let h of[t,e,n,s])this.p.push(...h);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(...o);this.u.push(...a),this.i.push(l,l+1,l+2,l,l+2,l+3)}ring(t,e,n,s=[1,1,1],r=12.8,a=8*ts,o){let l=0;t.forEach((h,c)=>{let p=t[(c+1)%t.length];l+=h[0]*p[1]-p[0]*h[1]}),l>0&&(t=[...t].reverse()),t.forEach((h,c)=>{let p=t[(c+1)%t.length],u=p[0]-h[0],f=p[1]-h[1],d=Math.hypot(u,f);if(d<.01)return;let M=Math.max(.25,Math.round(d/r*4)/4);if(this.quad([h[0],e,h[1]],[p[0],e,p[1]],[p[0],n,p[1]],[h[0],n,h[1]],[-f/d,0,u/d],[0,e/a,M,e/a,M,n/a,0,n/a],s),o){let g=this.c.length,m=y=>.5+.5*Math.min(1,y/22);[e,e,n,n].forEach((y,x)=>{for(let S=0;S<3;S++)this.c[g-12+x*3+S]*=m(y)})}})}cap(t,e,n=[1,1,1]){let s=0;t.forEach((a,o)=>{let l=t[(o+1)%t.length];s+=a[0]*l[1]-l[0]*a[1]}),s>0&&(t=[...t].reverse());let r=this.p.length/3;t.forEach(a=>{this.p.push(a[0],e,a[1]),this.n.push(0,1,0),this.c.push(...n),this.u.push(0,0)});for(let a=1;a<t.length-1;a++)this.i.push(r,r+a,r+a+1)}build(){let t=new $e;return t.setAttribute("position",new Me(this.p,3)),t.setAttribute("normal",new Me(this.n,3)),t.setAttribute("uv",new Me(this.u,2)),t.setAttribute("color",new Me(this.c,3)),t.setIndex(this.i),t}},ai=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},In=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e),o=n/2,l=s/2;return[[-o,l],[o,l],[o,-l],[-o,-l]].map(([h,c])=>[i+h*r-c*a,t+h*a+c*r])},Ce=i=>{let t=new re(i);return[t.r,t.g,t.b]},Pn=(i,t,e,n,s,r,a,o,l,h,c)=>{let p=In(e,n,s,r,a);i!==t&&l>24?(i.ring(p,o,23.2,h,void 0,void 0,1),i.ring(p,23.2,l,h)):i.ring(p,o,l,h),t.cap(p,l,c||h)},od=()=>{let i=new an,t=[1,1,1],e=[.8,.8,.8];return i.quad([-.5,0,1],[.5,0,1],[.5,.42,1],[-.5,.42,1],[0,0,1],new Array(8).fill(0),t),i.quad([-.5,.42,1],[.5,.42,1],[.5,.42,0],[-.5,.42,0],[0,1,0],new Array(8).fill(0),e),i.quad([-.5,0,0],[-.5,0,1],[-.5,.42,1],[-.5,.42,0],[-1,0,0],new Array(8).fill(0),e),i.quad([.5,0,1],[.5,0,0],[.5,.42,0],[.5,.42,1],[1,0,0],new Array(8).fill(0),e),i.build()};function Dh([i,t,e,n],s,r){let h=S=>{let A=ni(512*S,512*S);return A[1].scale(S,S),A},c=r?1:2,[p,u]=h(2),[f,d]=h(c),[M,g]=h(c),[m,y]=h(c);u.fillStyle=i,u.fillRect(0,0,512,512),d.fillStyle="#00e800",d.fillRect(0,0,512,512),g.fillStyle="#2b1905",g.fillRect(0,0,512,512),y.fillStyle="#05070d",y.fillRect(0,0,512,512);let x=(S,A,v,_)=>{let w=u.createLinearGradient(S,A,S+v,A+_);w.addColorStop(0,e),w.addColorStop(.45,"#86a3b5"),w.addColorStop(.52,e),w.addColorStop(1,"#222d35"),u.fillStyle=w,u.fillRect(S,A,v,_),u.fillStyle="rgba(255,255,255,.65)",u.fillRect(S+v/2-.7,A,1.4,_),d.fillStyle="#002400",d.fillRect(S,A,v,_);let V=fe();g.fillStyle=V<.78?["#ffd98c","#ffc25a","#ffeec4","#ffcf78"][V*40%4|0]:"#2a1a08",g.fillRect(S,A,v,_),fe()<.4&&(y.fillStyle=["#d9a65c","#ffd592","#a87a3c","#c7d3dc"][fe()*4|0],y.fillRect(S,A,v,_))};for(let S=0;S<8;S++)for(let A=0;A<4;A++){let v=A*128,_=S*64;if(A===1&&(u.fillStyle=t,u.fillRect(v,_,60,64)),A===3&&(u.fillStyle=t,u.fillRect(v+116,_,12,64)),s&&A%2?x(v+4,_+6,54,56):x(v+14,_+15,34,36),u.fillStyle="rgba(22,28,34,.72)",u.fillRect(v+60,_+9,56,55),x(v+64,_+13,48,42),u.fillStyle=s?"rgba(190,220,235,.75)":n,u.fillRect(v+57,_+44,62,14),!s){u.fillStyle="rgba(60,70,78,.4)";for(let w=0;w<14;w++)u.fillRect(v+59+w*4.4,_+47,1.3,9)}g.fillStyle="rgba(96,56,14,.75)",g.fillRect(v+57,_+44,62,14),y.fillStyle="rgba(8,10,16,.8)",y.fillRect(v+57,_+44,62,14),A%2===0&&(u.fillStyle=t,u.fillRect(v,_,5,64)),u.fillStyle="rgba(255,255,255,.6)",u.fillRect(v,_,128,3),u.fillStyle="rgba(0,0,0,.26)",u.fillRect(v,_+3,128,3)}return{map:zn(p,1),rough:zn(f,1,!1),lit:zn(M,1),dim:zn(m,1)}}var Ph=_e.FIN;function ld(i){let t=new an,e=new an,n=[],s=i.f*ts,r=Lr[i.z],a=Ce(r[0]),o=Ce(r[1]),l=Ce(i.z==="zen"?"#dcd9d2":r[4]),h=Ce(r[4]),c=Ce("#b9b6ae"),p=Ce("#d8cdba"),u=[1,1,1],f=i.b.length>1;return i.b.forEach((d,M)=>{let g=(d[0]+d[2])/2-hn,m=(d[1]+d[3])/2-un,y=d[2]-d[0],x=d[3]-d[1],S=Math.atan2(x,y),A=Math.hypot(y,x)+(f?oi*.8:0),v=Math.cos(S),_=Math.sin(S),w=s-(M%2?2*ts:0);Pn(t,e,g,m,S,A,oi-1.4,0,w,u,c),Pn(e,e,g,m,S,A+.1,oi-1.3,w,w+.9,l,c);let V=Math.max(2,Math.round(A/8.5)),R=A/V;for(let k=0;k<V;k++){let N=(k+.5)*R-A/2,E=w+((k+M)%2?1.2:3.4),L=g+v*N,F=m+_*N,X=R*.62;Pn(t,e,L,F,S,X,oi+1.5,0,E-1.1,u,c);{let D=Math.max(1,Math.round(X/12.8*4));for(let $ of[-1,1])for(let O=0;O<D;O++){let H=((O+.6875)/D-.5)*X*$,nt=$*(oi+1.5)/2,j=L+v*H-_*nt,tt=F+_*H+v*nt;for(let q=4*ts;q<E-2;q+=ts)n.push(j,q+ts*.2,tt,S,$,X/D*.5)}}if(Pn(e,e,L,F,S,X+.5,oi+2,E-1.1,E,l,c),k%2===0&&Pn(e,e,L,F,S,X*.45,3,E,E+2.6,a,c),Ph[i.z]&&k%2===0)for(let D of[-1,1])Pn(e,e,L+v*D*X/2,F+_*D*X/2,S,.55,oi+2.7,3,E+(Ph[i.z]>1?3:.6),i.z==="zen"&&k%4===0?h:o,c);Ph[i.z]>1&&Pn(e,e,L,F,S,X+.6,oi+2.7,E+3,E+3.6,l,Ce("#8b8680"))}for(let k of[-1,1])Pn(e,e,g+v*k*A/2,m+_*k*A/2,S,.7,2.6,0,w+1.6,i.z==="zen"?h:o,c);Pn(e,e,g,m,S,A+2.4,oi+4,0,2.7,p,Ce("#a9b48f")),Pn(e,e,g,m,S,A+3,oi+4.6,2.7,3.1,l,Ce("#9aa87f"))}),[t.build(),e.build(),s,n]}var Lh={river:1,silk:1},ks=(i,t=!0,e=6)=>{let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let a=u=>t?i[(u+s)%s]:i[Math.max(0,Math.min(s-1,u))],o=a(r-1),l=a(r),h=a(r+1),c=a(r+2),p=.32;for(let u=0;u<e;u++){let f=u/e,d=f*f,M=d*f;n.push([0,1].map(g=>(2*M-3*d+1)*l[g]+(M-2*d+f)*(h[g]-o[g])*p+(-2*M+3*d)*h[g]+(M-d)*(c[g]-l[g])*p))}}return t||n.push(i[s-1]),n},Jx=["roughness","metalness","roughnessMap","normalMap","envMapIntensity"],bn=(i,t)=>{if(!i)return new ma(t);let e={...t};return Jx.forEach(n=>delete e[n]),new cn(e)};function Kx(i){let t=new an,e=new an,n=new an,s=new an,r=Ce("#f4f2ea"),a=1.75,o=5,l=a*o,h=["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"].map(Ce),c=(f,d)=>{let M=d.includes("H\u1EA3i \xC2u"),g=M||d.includes("S1")||d.includes("CCTP"),m=Math.atan2(f[1][1]-f[0][1],f[1][0]-f[0][0]),y=Math.hypot(f[1][0]-f[0][0],f[1][1]-f[0][1]),x=Math.hypot(f[3][0]-f[0][0],f[3][1]-f[0][1]),S=(f[0][0]+f[2][0])/2,A=(f[0][1]+f[2][1])/2,v=Math.cos(m),_=Math.sin(m),w=(O,H)=>[S+O*v-H*_,A+O*_+H*v],V=["#1f5f4c","#2f9a5b","#54b04f","#a4cf3f","#f4b62c"],R=(O,H)=>{let nt=y/2-O,j=x/2-O,tt=[],q=i?3:5;return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([K,ht,ut])=>{for(let rt=0;rt<=q;rt++){let Ht=(ut+rt/q)*Math.PI/2;tt.push(w(K*(nt-H)+Math.cos(Ht)*H,ht*(j-H)+Math.sin(Ht)*H))}}),tt},k=R(0,3),N=R(1.1,2.2),E=(O,H,nt,j,tt,q,K,ht,ut)=>Pn(O,O,w(H,nt)[0],w(H,nt)[1],m,j,tt,q,K,ht,ut||ht),L=(O,H,nt,j,tt,q,K)=>O.cap(In(...w(H,nt),m,j,tt),q,K);for(let O=0;O<o;O++){let H=O*a;O&&t.cap(k,H+.1,r),e.ring(N,H,H+a,[1,1,1]),t.ring(k,H+(O?.05:0),H+.9,Ce(V[O])),t.ring(k,H+.9,H+1.02,r)}let F=(O,H)=>{for(let j=0;j<O;j++){let tt=(j+.5)/O-.5;H(tt*(y-6),x/2,0),H(tt*(y-6),-x/2,0)}let nt=Math.max(2,Math.round(O*x/y));for(let j=0;j<nt;j++){let tt=(j+.5)/nt-.5;H(y/2,tt*(x-6),1),H(-y/2,tt*(x-6),1)}};F(Math.round(y/4.2),(O,H)=>{let nt=(j,tt)=>j-Math.sign(j)*(Math.abs(Math.abs(j)-tt)<.01?.35:0);E(t,nt(O,y/2),nt(H,x/2),.5,.5,0,l,r)});for(let O=1;O<o;O++)F(Math.round(y/(i?4.4:2.3)),(H,nt,j)=>{if(fe()<.3)return;let tt=j?[H-Math.sign(H)*.95,nt]:[H,nt-Math.sign(nt)*.95];E(s,tt[0],tt[1],j?1:1.7,j?1.7:1,O*a+.55,O*a+1.45,h[fe()*6|0])});t.ring(k,l,l+.55,Ce(V[4])),t.cap(R(.25,2.8),l+.3,Ce(g?"#8fcf78":"#d9d5ca"));let X=(O,H,nt)=>Array.from({length:i?14:22},(j,tt)=>w(O+Math.cos(tt/(i?14:22)*6.283)*nt,H+Math.sin(tt/(i?14:22)*6.283)*nt)),D=(O,H)=>{for(let nt=0;nt<o;nt++){let j=X(O,H,4.6),tt=nt*a;t.ring(j,tt,tt+.95,Ce(V[nt])),e.ring(X(O,H,3.9),tt+.95,tt+a,[1,1,1]),t.cap(j,tt+.5,r)}t.ring(X(O,H,4.6),l,l+.7,Ce(V[4])),t.cap(X(O,H,4.6),l+.35,Ce("#cfc9bb")),t.ring(X(O,H,1.5),l+.35,l+.9,r),t.cap(X(O,H,1.5),l+.9,Ce("#8f958f"))};if(g?M&&[-1,1].forEach(O=>D(O*(y/2-1.5),-x/2+1.5)):D(y/2-1.5,-x/2+1.5),g){let O=(nt,j,tt)=>{L(t,-1,nt,tt,3.3,l+.36,Ce("#5fae4b"));for(let q=0;q<=j;q++)L(t,-1-tt/2+q*tt/j,nt,.2,3.1,l+.42,r);for(let q=0;q<j;q++)!M&&fe()<.55&&E(s,-1-tt/2+(q+.5)*tt/j,nt,.95,1.9,l+.42,l+1.2,h[fe()*6|0])},H=Math.round((y-7)/1.5);[-x/2+2.4,-x*.14,x*.14,x/2-2.4].forEach((nt,j)=>O(nt,j%3?H-3:H,(j%3?H-3:H)*1.5)),E(t,y/2-2.2,1,2.6,x*.42,l+.3,l+2.6,r,Ce("#7fa7cf"))}else{let O=y*.62,H=x*.46,nt=-y*.06,j=-x*.1,tt=i?8:14,q=H/2;E(t,nt,j,O,H,l+.3,l+1.9,r),n.cap(In(...w(nt,j),m,O*.86,H*.6),l+1.95,[.35,.85,.95]);for(let K=0;K<tt;K++){let ht=Math.PI*K/tt,ut=Math.PI*(K+1)/tt,rt=(W,st)=>{let _t=w(nt+st*O/2,j+Math.cos(W)*q);return[_t[0],l+1.9+Math.sin(W)*q*.62,_t[1]]},Ht=(ht+ut)/2,et=[-_*Math.cos(Ht),Math.sin(Ht),v*Math.cos(Ht)];n.quad(rt(ht,-1),rt(ht,1),rt(ut,1),rt(ut,-1),et,new Array(8).fill(0),K%2?[.42,.8,.84]:[.33,.7,.76])}for(let K of[-1,1]){let ht=[];for(let rt=0;rt<=tt;rt++){let Ht=Math.PI*rt/tt,et=w(nt+K*O/2,j+Math.cos(Ht)*q);ht.push([et[0],l+1.9+Math.sin(Ht)*q*.62,et[1]])}let ut=w(nt+K*O/2,j);for(let rt=0;rt<tt;rt++)n.quad([ut[0],l+1.9,ut[1]],ht[rt],ht[rt+1],ht[rt+1],[K*v,0,K*_],new Array(8).fill(0),[.5,.8,.84])}for(let K=0;K<=7;K++){let ht=nt+(K/7-.5)*O;for(let ut=0;ut<tt;ut++){let rt=Math.PI*ut/tt,Ht=Math.PI*(ut+1)/tt,et=(W,st)=>{let _t=w(ht+st,j+Math.cos(W)*(q+.12));return[_t[0],l+1.95+Math.sin(W)*(q+.12)*.62,_t[1]]};t.quad(et(rt,-.16),et(rt,.16),et(Ht,.16),et(Ht,-.16),[0,1,0],new Array(8).fill(0),r)}}L(t,nt-1,x*.32,y*.72,x*.24,l+.36,Ce("#62a84a")),[["#e8503a",-.3],["#ffd23f",-.12],["#3fa3d8",.08],["#f58fae",.24]].forEach(([K,ht])=>{E(t,ht*y,x*.32,1.5,1.5,l+.4,l+1.5,Ce(K))}),E(t,y*.36,x*.28,y*.14,x*.26,l+.3,l+2,r)}let $=g?[-y/2+2,x/2-.4]:[-y/2+3.2,x/2-.2];E(t,$[0],$[1],.5,.5,l,l+2,Ce("#d8dbe0")),p.push([...w(...$),l+4.4,m])},p=[],u=[];return{add:c,night:u,build(){let f=bn(i,{vertexColors:!0,roughness:.75,side:Je}),d=bn(i,{color:3095101,roughness:.9,side:Je,emissive:16768926,emissiveIntensity:0}),M=bn(i,{vertexColors:!0,roughness:.12,metalness:.25,side:Je,emissive:3126985,emissiveIntensity:0}),g=bn(i,{vertexColors:!0,roughness:.35}),[m,y]=ni(128,128);y.fillStyle="#1463c8",y.beginPath(),y.roundRect(2,2,124,124,22),y.fill(),y.lineWidth=7,y.strokeStyle="#fff",y.stroke(),y.fillStyle="#fff",y.font="800 92px Arial, sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("P",66,69);let x=new Tn({map:zn(m),transparent:!0,side:Je,toneMapped:!1});u.push([d,"emissiveIntensity",0,.8],[M,"emissiveIntensity",0,.55]);let S=[[t,f],[e,d],[n,M],[s,g]].map(([A,v])=>{let _=new ee(A.build(),v);return _.castShadow=A!==e,_.receiveShadow=!0,_});for(let[A,v,_,w]of p)for(let V of[0,Math.PI]){let R=new ee(new Rn(5,5),x);x.side=0,R.position.set(A,_,v),R.rotation.y=-w+V,S.push(R)}return S}}}async function cd(i,t,e,n,s){let r=e.env,a=r.water.map(([I,z,it])=>[I,ks(z),(it||[]).map(vt=>ks(vt))]),o=r.roads.map(([I,z])=>[I,ks(z,!1)]).sort((I,z)=>I[0]-z[0]),l=ks(r.hw,!1),h=[],c=n?2048:4096,p=c/ei,u=Math.round(_i*p),[f,d]=ni(c,u),M=I=>(I-ji)*p,g=I=>(I-Qi)*p,m=(I,z,it)=>{I.beginPath(),z.forEach((vt,Et)=>I[Et?"lineTo":"moveTo"](M(vt[0]),g(vt[1]))),it&&I.closePath()},y=(I,z,it,vt,Et,Tt)=>{for(let Qt=0;Qt<z;Qt++)I.globalAlpha=vt*(.4+fe()*.6),I.fillStyle=it[fe()*it.length|0],I.beginPath(),I.ellipse(fe()*c,fe()*u,(Et+fe()*(Tt-Et))*p,(Et+fe()*(Tt-Et))*p*.6,fe()*3,0,7),I.fill();I.globalAlpha=1};d.fillStyle="#71864f",d.fillRect(0,0,c,u),y(d,900,["#5f7745","#84925f","#9c9a70","#53703f","#8b9163"],.16,5,26),y(d,7e3,["#4c6638","#8b9a64","#5c7642"],.28,.4,1.6),d.lineJoin=d.lineCap="round";let x=(I,z)=>{m(d,I,1),d.fillStyle=z,d.fill()};r.lots.forEach(I=>{x(I,"#8f9c70"),m(d,I,1),d.strokeStyle="#d6cfbf",d.lineWidth=2.2*p,d.stroke()});let S={g:d,k:p,X:M,Y:g,path:m,fill:x,spline:ks,rect:In,E:r,D:e,rnd:fe,low:n};_e.nen&&_e.nen(S);let A={river:["#8c9a68",5,"#7c8f58"],lagoon:["#f6ead0",24,"#c9c08f"],canal:["#f6ead0",6,"#c9c08f"],pearl:["#d9dcc4",2.4,"#8fa46a"],silk:["#93a873",3,"#7d9460"],wave:["#f3e2bd",3.5,"#e8d6ae"]};a.forEach(([I,z,it])=>[z,...it].forEach((vt,Et)=>{m(d,vt,1);let Tt=A[I]||["#f6ead0",11,"#c9c08f"];Et&&(d.fillStyle=I==="lagoon"?"#efe3c6":"#7d9a58",d.fill()),d.strokeStyle=Tt[2],d.lineWidth=(Tt[1]+3)*p,d.stroke(),d.strokeStyle=Tt[0],d.lineWidth=Tt[1]*p,d.stroke(),d.strokeStyle="rgba(120,150,130,.55)",d.lineWidth=2*p,d.stroke()})),r.house.forEach(I=>{m(d,In(I[0],I[1],I[4]*Math.PI/180,I[2]+2.6,I[3]+3.4),1),d.fillStyle="#c4bdab",d.fill()}),r.house.forEach(I=>{m(d,In(I[0],I[1],I[4]*Math.PI/180,I[2]+1.2,I[3]+1.8),1),d.fillStyle="#7d9460",d.fill()});let v=Object.fromEntries(e.t.map(I=>[I.k,I.c])),_=I=>I.reduce((z,it)=>[z[0]+v[it][0]/I.length,z[1]+v[it][1]/I.length],[0,0]);_e.cl.forEach((I,z)=>{let[it,vt]=_(I),Et=z%2?-.6:.55;m(d,In(it,vt,Et,26,20),1),d.fillStyle="#789c57",d.fill()});let V=r.nk;V.forEach(I=>{m(d,In(I[1],I[2],I[5]*Math.PI/180,I[3]+6,I[4]+6),1),d.strokeStyle=d.fillStyle="#789c57",d.lineWidth=3*p,d.stroke(),d.fill()}),d.strokeStyle="#ece3d0",d.lineWidth=1.5*p,V.forEach((I,z)=>V.map((it,vt)=>[Math.hypot(it[1]-I[1],it[2]-I[2]),vt]).filter(it=>it[1]!==z&&V[it[1]][7]===I[7]&&it[0]<34).sort((it,vt)=>it[0]-vt[0]).slice(0,2).forEach(([it,vt])=>{let Et=V[vt],Tt=z%2?.16:-.16;d.beginPath(),d.moveTo(M(I[1]),g(I[2])),d.quadraticCurveTo(M((I[1]+Et[1])/2+(Et[2]-I[2])*Tt),g((I[2]+Et[2])/2-(Et[1]-I[1])*Tt),M(Et[1]),g(Et[2])),d.stroke()}));let R=(I,z,it,vt)=>{m(d,I),d.strokeStyle=it,d.lineWidth=z*p,d.setLineDash(vt?vt.map(Et=>Et*p):[]),d.lineCap=vt?"butt":"round",d.stroke(),d.setLineDash([])};o.forEach(([I,z])=>R(z,I+3.6,"#d3ccbc")),R(l,21,"#9aa07f"),o.forEach(([I,z])=>R(z,I,"#62676b")),o.forEach(([I,z])=>{I>=7?(R(z,1.5,"#6b8449"),R(z,I*.55,"rgba(0,0,0,0)")):I>=4&&R(z,.35,"#eceae2",[2.4,2.8])}),R(l,17,"#74797c"),R(l,15.6,"#63686c"),R(l,1.4,"#b9bdb8"),[-3.9,3.9,-7,7].forEach(I=>{let z=l.map((it,vt)=>{let Et=l[Math.max(0,vt-1)],Tt=l[Math.min(l.length-1,vt+1)],Qt=Math.hypot(Tt[0]-Et[0],Tt[1]-Et[1]);return[it[0]-(Tt[1]-Et[1])/Qt*I,it[1]+(Tt[0]-Et[0])/Qt*I]});R(z,.35,"#eceae2",Math.abs(I)<5?[4,5]:null)}),_e.nen2&&_e.nen2(S),d.shadowColor="rgba(20,28,24,.75)",d.shadowBlur=5*p,d.fillStyle="#8d8877",e.t.forEach(I=>I.b.forEach(z=>{m(d,In((z[0]+z[2])/2,(z[1]+z[3])/2,Math.atan2(z[3]-z[1],z[2]-z[0]),Math.hypot(z[2]-z[0],z[3]-z[1])+9,oi+5),1),d.fill()})),d.shadowBlur=0,d.shadowColor="transparent";let k=ks(zs,!0,5);d.globalCompositeOperation="destination-in",d.shadowColor="#000",d.shadowBlur=16*p,m(d,k,1),d.fillStyle="#000",d.fill(),d.shadowBlur=0,d.shadowColor="transparent",d.globalCompositeOperation="source-over";let N=1024,E=N/ei,[L,F]=ni(N,Math.round(_i*E)),X=(I,z,it,vt)=>{F.beginPath(),I.forEach((Et,Tt)=>F[Tt?"lineTo":"moveTo"]((Et[0]-ji)*E,(Et[1]-Qi)*E)),F.strokeStyle=it,F.lineWidth=z*E,F.shadowColor="#ff9a3c",F.shadowBlur=vt*E,F.stroke()};F.fillStyle="#000",F.fillRect(0,0,N,L.height),F.lineCap="round",o.forEach(([I,z])=>X(z,I*.7,I>6?"#b8732c":"#6e4218",14)),X(l,12,"#b0702f",18),V.forEach(I=>{let z=/pool|pond|yoga|splash|jap/.test(I[0]);F.fillStyle=F.shadowColor=z?"#1f8fa8":"#7a5a2a",F.shadowBlur=5*E,F.beginPath(),F.arc((I[1]-ji)*E,(I[2]-Qi)*E,Math.min(I[3],I[4])*.5*E,0,7),F.fill()}),_e.dem&&_e.dem({n:F,nk:E,RX:ji,RY:Qi,E:r});let D=bn(n,{map:zn(f),roughness:.95,transparent:!0,emissive:16777215,emissiveMap:zn(L),emissiveIntensity:0});h.push([D,"emissiveIntensity",0,.62]);let $=new ee(new Rn(ei,_i),D);$.rotation.x=-Math.PI/2,$.position.set(ji+ei/2-hn,0,Qi+_i/2-un),$.receiveShadow=!0,i.add($),await s(),await rd(i,e,n,h,l,o,ai,zs,s),await s();let[O,H]=ni(256,256),nt=H.createImageData(256,256),j=(I,z)=>{let it=0;for(let[vt,Et,Tt,Qt]of[[2,3,1,0],[5,-2,.7,1],[-3,7,.5,2],[9,5,.35,3],[-11,8,.25,4],[6,-14,.2,5]])it+=Tt*Math.sin((vt*I+Et*z)/256*Math.PI*2+Qt);return it},tt=new Float64Array(65536),q=(I,z)=>tt[(z&255)*256+(I&255)];for(let I=0;I<65536;I++)tt[I]=j(I&255,I>>8);for(let I=0;I<256;I++)for(let z=0;z<256;z++){let it=q(z-1,I)-q(z+1,I),vt=q(z,I-1)-q(z,I+1),Et=(I*256+z)*4;nt.data[Et]=128+it*150,nt.data[Et+1]=128+vt*150,nt.data[Et+2]=235,nt.data[Et+3]=255}H.putImageData(nt,0,0);let K=zn(O,1,!1);K.repeat.set(1/75,1/75);let[ht,ut]=ni(1024,Math.round(1024*_i/ei)),rt=1024/ei,Ht={lake:["#1d6480","#2f8696","#8fc4bd"],canal:["#246f83","#38909a","#8fc4bd"],sanho:["#25727a","#3b9190","#93c6b8"],river:["#3a6f66","#517f6f","#87a88d"],lagoon:["#1787a3","#2fadba","#a4ddd6"],pearl:["#237e97","#3f9fae","#9ad3cc"],silk:["#33808c","#4f9c9e","#a2cdbd"],wave:["#27b6cf","#5fd0dc","#d5f3f0"]};a.forEach(([I,z])=>{let it=()=>{ut.beginPath(),z.forEach((Et,Tt)=>ut[Tt?"lineTo":"moveTo"]((Et[0]-ji)*rt,(Et[1]-Qi)*rt)),ut.closePath()};ut.save(),ut.lineJoin="round",it(),ut.fillStyle=Ht[I][0],ut.lineWidth=4,ut.strokeStyle=Ht[I][2],ut.stroke(),ut.fill(),ut.clip();let vt=I==="lagoon"?34:18;for(let Et=0;Et<9;Et++)ut.globalAlpha=.16,ut.strokeStyle=Ht[I][Et<5?1:2],ut.lineWidth=vt*(1-Et/9.5)*2*rt,it(),ut.stroke();ut.restore()});let et=zn(ht);et.repeat.set(1/ei,1/_i),et.offset.set((hn-ji)/ei,1-(un-Qi)/_i);let W=I=>{let z=bn(n,{color:I,map:et,roughness:.1,metalness:.1,normalMap:K,envMapIntensity:1});return n||z.normalScale.set(.13,.13),z},st=W(16777215);st.emissive=new re(11561612),h.push(...n?[]:[[st,"envMapIntensity",.9,2.4]],[st,"emissiveIntensity",0,.05]),a.forEach(([,I,z])=>{let it=(Tt,Qt)=>(Qt.forEach((It,he)=>Tt[he?"lineTo":"moveTo"](It[0]-hn,-(It[1]-un))),Tt),vt=it(new _r,I);vt.holes=z.map(Tt=>it(new Cs,Tt));let Et=new ee(new da(vt),st);Et.rotation.x=-Math.PI/2,Et.position.y=.22,Et.receiveShadow=!0,i.add(Et)}),await s();let[_t,xt]=ni(ei,_i);xt.fillStyle="#fff",xt.strokeStyle="#fff";let Gt=(I,z)=>{xt.beginPath(),I.forEach((it,vt)=>xt[vt?"lineTo":"moveTo"](it[0]-ji,it[1]-Qi)),z&&xt.closePath()};xt.fillRect(0,0,ei,_i),xt.globalCompositeOperation="destination-out",Gt(k,1),xt.fill(),xt.globalCompositeOperation="source-over",xt.lineWidth=8,xt.stroke(),a.forEach(([,I,z])=>{Gt(I,1),xt.fill(),z.forEach(it=>{xt.globalCompositeOperation="destination-out",Gt(it,1),xt.fill(),xt.globalCompositeOperation="source-over",xt.lineWidth=3,xt.stroke()}),Gt(I,1),xt.lineWidth=3,xt.stroke()}),o.forEach(([I,z])=>{Gt(z),xt.lineWidth=I+2.2,xt.stroke()}),Gt(l),xt.lineWidth=21,xt.stroke(),e.t.forEach(I=>I.b.forEach(z=>{Gt(In((z[0]+z[2])/2,(z[1]+z[3])/2,Math.atan2(z[3]-z[1],z[2]-z[0]),Math.hypot(z[2]-z[0],z[3]-z[1])+14,oi+8),1),xt.fill()})),r.bl.forEach(I=>{Gt(I[3],1),xt.fill(),xt.lineWidth=4,xt.stroke()}),r.house.forEach(I=>{Gt(In(I[0],I[1],I[4]*Math.PI/180,I[2]+1.6,I[3]+1.6),1),xt.fill()}),V.forEach(I=>{Gt(In(I[1],I[2],I[5]*Math.PI/180,I[3]+4.5,I[4]+4.5),1),xt.fill()}),_e.chiem&&_e.chiem({op:Gt,o:xt,rect:In,E:r});let Wt=xt.getImageData(0,0,ei,_i).data,ne=(I,z)=>{if(!ai(zs,I,z))return!1;let it=Math.round(I-ji),vt=Math.round(z-Qi);return it<0||vt<0||it>=ei||vt>=_i||Wt[(vt*ei+it)*4+3]<60};await s();let te=(I,z,it)=>{let vt=I.attributes.position,Et=new re(z),Tt=new re(it||z),Qt=[];I.computeBoundingBox();let It=I.boundingBox.min.y,he=I.boundingBox.max.y;for(let $t=0;$t<vt.count;$t++){let ae=Et.clone().lerp(Tt,(vt.getY($t)-It)/(he-It||1));Qt.push(ae.r,ae.g,ae.b)}return I.setAttribute("color",new Me(Qt,3)),I.index?I.toNonIndexed():I},xe=n?0:1,we=(I,z,it,vt)=>{let Et=new Ci(I,xe),Tt=Et.attributes.position;for(let Qt=0;Qt<Tt.count;Qt++){let It=Math.sin(Tt.getX(Qt)*9+Tt.getZ(Qt)*7)*.09+1;Tt.setXYZ(Qt,Tt.getX(Qt)*It+z,Tt.getY(Qt)*.85*It+it,Tt.getZ(Qt)*It+vt)}return te(Et,"#1d351c","#6c8a45")},ue=$i(n?[te(new Xe(.12,.2,1.3,3,1,!0).translate(0,.6,0),"#6b5540"),we(1.5,0,2,0)]:[te(new Xe(.12,.2,1.3,5).translate(0,.6,0),"#6b5540"),we(1.15,0,2.2,0),we(.85,.7,1.75,.35),we(.8,-.55,1.8,-.5)]);ue.computeVertexNormals();let de=[];for(let I=0;I<7;I++){let z=I/7*6.283,it=Math.cos(z),vt=Math.sin(z),Et=new $e,Tt=.28;Et.setAttribute("position",new Me([0,3.9,0,it*1.1-vt*Tt,4.15,vt*1.1+it*Tt,it*1.1+vt*Tt,4.15,vt*1.1-it*Tt,it*1.1-vt*Tt,4.15,vt*1.1+it*Tt,it*2,3.3,vt*2,it*1.1+vt*Tt,4.15,vt*1.1-it*Tt],3)),Et.setAttribute("uv",new Me(new Array(12).fill(0),2)),Et.computeVertexNormals(),de.push(te(Et,"#3a6330","#7f9d50"))}let St=$i([te(new Xe(.11,.19,4,5).translate(0,2,0),"#8a745a"),...de]),U=[],Ot=[],At=(I,z,it)=>{ne(I,z)&&U.push([I,z,it])},Nt=(I,z,it,vt)=>{let Et=0;for(let Tt=1;Tt<I.length;Tt++){let Qt=I[Tt-1],It=I[Tt],he=Math.hypot(It[0]-Qt[0],It[1]-Qt[1]);if(he)for(Et+=he;Et>=it;Et-=it){let $t=1-(Et-it)/he,ae=-(It[1]-Qt[1])/he,me=(It[0]-Qt[0])/he;vt(Qt[0]+(It[0]-Qt[0])*$t+ae*z,Qt[1]+(It[1]-Qt[1])*$t+me*z,Math.atan2(It[1]-Qt[1],It[0]-Qt[0]))}}},mt=n?1.7:1;o.forEach(([I,z])=>[-1,1].forEach(it=>Nt(z,it*(I/2+2.7),5.4*mt,(vt,Et)=>At(vt+fe()-.5,Et+fe()-.5,.95+fe()*.55)))),Nt(l,13,6*mt,(I,z)=>At(I,z,1.1+fe()*.5)),Nt(l,-13,6*mt,(I,z)=>At(I,z,1.1+fe()*.5)),a.forEach(([I,z])=>{let it=[...z,z[0]];[-1,1].forEach(vt=>Nt(it,vt*(I==="canal"?5:I==="lagoon"?9:6),8.5*mt,(Et,Tt)=>{ne(Et,Tt)&&(Lh[I]?U:Ot).push([Et,Tt,.95+fe()*.5])}))});let Zt=(I,z)=>{let it=I.map($t=>$t[0]),vt=I.map($t=>$t[1]),Et=Math.min(...it),Tt=Math.max(...it),Qt=Math.min(...vt),It=Math.max(...vt),he=(Tt-Et)*(It-Qt)*z/mt;for(let $t=0;$t<he;$t++){let ae=Et+fe()*(Tt-Et),me=Qt+fe()*(It-Qt);ai(I,ae,me)&&At(ae,me,.8+fe()*.7)}};r.lots.forEach(I=>Zt(I,.017)),r.uni&&Zt(r.uni,.03),r.house.forEach(I=>{fe()<.7/mt&&At(I[0]+(fe()-.5)*7,I[1]+(fe()-.5)*7,.5+fe()*.35)});let gt=[];_e.cay({add:At,scat:Zt,inP:ai,rnd:fe,low:n,tp:U,pp:Ot,free:ne,along:Nt,roads:o,E:r});let Ct=new sn,C=new re,b=(I,z,it,vt)=>{let Et=new An(I,z,it.length);return it.forEach((Tt,Qt)=>{vt(Tt,Qt,Et),Ct.updateMatrix(),Et.setMatrixAt(Qt,Ct.matrix)}),Et.castShadow=!0,Et.receiveShadow=!n,i.add(Et),Et},J=new cn({vertexColors:!0,side:Je}),Mt=new cn({vertexColors:!0}),yt=(I,z,it)=>{Ct.position.set(I[0]-hn,0,I[1]-un),Ct.rotation.set(0,fe()*6.28,0),Ct.scale.setScalar(I[2]*1.25),it.setColorAt(z,C.setHSL(.17+fe()*.13,.16+fe()*.26,.62+fe()*.32))},Lt=jf(V,an,hn,un,n);Lt.meshes.forEach(I=>i.add(I)),h.push(...Lt.night),Lt.palms.forEach(([I,z,it])=>{(!n||fe()<.6)&&Ot.push([I+hn,z+un,it])}),b(ue,Mt,U,yt),b(St,J,Ot,yt),await s();let wt=new an,ct=In(0,0,0,1,1),ot=Ce("#f1e9dc");wt.ring(ct,0,.62,ot);let Ft=In(0,0,0,1.12,1.16),Xt=Ce("#ffffff");[[0,1],[1,2],[2,3],[3,0]].forEach(([I,z])=>{let it=Ft[I],vt=Ft[z],Et=[[-.22,0],[.22,0],[.22,0],[-.22,0]],Tt=Et[z],Qt=Et[I],It=vt[0]-it[0],he=vt[1]-it[1],$t=Math.hypot(It,he),ae=[-he/$t*.6,.8,It/$t*.6];wt.quad([it[0],.6,it[1]],[vt[0],.6,vt[1]],[Tt[0],1,Tt[1]],[Qt[0],1,Qt[1]],ae,[0,0,0,0,0,0,0,0],[.999,.999,.999])});let G=wt.build(),dt=["#9aa3aa","#8b949c","#a9a59d","#b98a72","#7f8a94"],Rt=new an;Rt.ring(ct,0,.62,ot);let Ut=G.clone();Ut.setIndex([...G.index.array].slice(24));let zt=new cn({vertexColors:!0,side:Je}),Yt=(I,z,it)=>{Ct.position.set(I[0]-hn,0,I[1]-un),Ct.rotation.set(0,-I[4]*Math.PI/180,0),Ct.scale.set(I[2],5.4*(I[5]||1),I[3]),it.setColorAt(z,C.set(it.userData.r?I[5]?["#b0674c","#a35a44","#8b949c","#c0b7a8"][fe()*4|0]:dt[(I[0]/90+I[1]/120|0)%5]:"#ffffff").multiplyScalar(.92+fe()*.14))};if(r.house.length){let I=[...r.house,...gt],z=new An(Rt.build(),zt,I.length),it=new An(Ut,zt,I.length);it.userData.r=1;for(let vt of[z,it])I.forEach((Et,Tt)=>{Yt(Et,Tt,vt),Ct.updateMatrix(),vt.setMatrixAt(Tt,Ct.matrix)}),vt.castShadow=!0,vt.receiveShadow=!n,i.add(vt)}await s();let P=Dh(["#f3efe6","#cfc8ba","#4f6473","#f3efe6"]),B=new an,Q=new an,bt=new an,ft=[1,1,1],Bt=I=>I.map(z=>[z[0]-hn,z[1]-un]),be=(I,z)=>{let it=I.reduce((vt,Et)=>[vt[0]+Et[0]/I.length,vt[1]+Et[1]/I.length],[0,0]);return I.map(vt=>{let Et=Math.hypot(vt[0]-it[0],vt[1]-it[1]);return[it[0]+(vt[0]-it[0])*(1-z/Et),it[1]+(vt[1]-it[1])*(1-z/Et)]})},oe=[],Ee=Kx(n);r.bl.forEach(([I,z,it,vt,Et=-.72])=>{let Tt=Bt(vt),Qt=it*ts*1.15;if(z==="school"||z==="uni"){let It=z==="uni"?Ce("#b9bcbb"):[Ce("#e07b3a"),Ce("#4a7fb5"),Ce("#d9d4c8")][I.length%3],he=Tt.reduce(($t,ae)=>[$t[0]+ae[0]/4,$t[1]+ae[1]/4],[0,0]);if(Tt.forEach(($t,ae)=>{if(ae===3&&z==="school")return;let me=Tt[(ae+1)%4],He=me[0]-$t[0],dn=me[1]-$t[1],xi=Math.hypot(He,dn),De=Math.atan2(dn,He),en=($t[0]+me[0])/2,Dn=($t[1]+me[1])/2,Ve=Math.hypot(he[0]-en,he[1]-Dn),nn=Math.min(6.5,xi*.3);Pn(B,Q,en+(he[0]-en)/Ve*3.6,Dn+(he[1]-Dn)/Ve*3.6,De,xi-5,nn,0,Qt,ft,It)}),I==="VinUni"){let $t=Ce("#f7f3ea"),ae=Ce("#cfd0cb");[[17,0,11],[13,11,15],[9.5,15,23],[7,23,29],[4.6,29,34]].forEach(([me,He,dn])=>{Pn(me>9?B:Q,Q,he[0],he[1],.5,me,me,He,dn,me>9?ft:$t,ae),Pn(Q,Q,he[0],he[1],.5,me+.8,me+.8,dn-.5,dn,$t,ae)}),oe.push(["cone",he[0],39,he[1],2.2,10,"#f3ead6"],["cone",he[0],45.5,he[1],.7,5,"#e0b04a"])}}else if(z==="park")Ee.add(Tt,I);else if(z==="office"){let It=(ae,me,He)=>[ae[0]+(me[0]-ae[0])*He,ae[1]+(me[1]-ae[1])*He],he=[Tt[0],It(Tt[0],Tt[1],.5),It(Tt[3],Tt[2],.5),Tt[3]],$t=[It(Tt[0],Tt[1],.56),Tt[1],Tt[2],It(Tt[3],Tt[2],.56)];[[he,Qt],[$t,Qt*.8]].forEach(([ae,me])=>{bt.ring(ae,0,me,ft,12,12),Q.cap(ae,me,Ce("#8fa6b5")),bt.ring(be(ae,1.6),me,me+3.5,ft,12,12),Q.cap(be(ae,1.6),me+3.5,Ce("#b9cbd6"))})}else if(z==="mall")Q.ring(Tt,0,Qt*.72,Ce("#f6f3ec")),bt.ring(be(Tt,2.5),Qt*.72,Qt,ft),Q.cap(Tt,Qt*.72,Ce("#dcd8cd")),Q.cap(be(Tt,2.5),Qt,Ce("#e9ecec")),oe.push(["vault",(Tt[0][0]+Tt[2][0])/2,Qt,(Tt[0][1]+Tt[2][1])/2,50,12,Et]);else{if(z==="shop"||z==="med"){let It=Tt,he=(ae,me)=>[0,1].map(He=>(It[0][He]*(1-ae)+It[1][He]*ae)*(1-me)+(It[3][He]*(1-ae)+It[2][He]*ae)*me),$t=Math.atan2(It[1][1]-It[0][1],It[1][0]-It[0][0]);for(let ae=0;ae<9;ae++){let me=he(.16+ae%3*.34,.18+(ae/3|0)*.32),He=ae%4===1;Pn(Q,Q,me[0],me[1],$t,6+fe()*5,4+fe()*3,Qt,Qt+(He?.5:1.8),Ce(He?"#7fb35a":"#e9e6de"),Ce(He?"#7fb35a":ae%3?"#4f86ad":"#f3f1ea"))}}B.ring(Tt,0,Qt),Q.cap(Tt,Qt,Ce(z==="shop"?"#a9b0b3":"#d9d4c8"))}});let Ye=bn(n,{map:P.map,roughnessMap:P.rough,roughness:1,vertexColors:!0,emissive:16777215,emissiveMap:P.dim,emissiveIntensity:0}),Xn=bn(n,{vertexColors:!0,roughness:.8}),[vn,Mn]=ni(128,128),fn=bn(n,{map:(()=>{for(let I=0;I<8;I++)for(let z=0;z<8;z++)Mn.fillStyle=["#3f78a6","#2f6592","#5590bb","#285a86"][fe()*4|0],Mn.fillRect(I*16,z*16,16,16),Mn.fillStyle="rgba(205,225,238,.5)",Mn.fillRect(I*16,z*16,16,2),Mn.fillRect(I*16,z*16,1.5,16);return zn(vn,1)})(),roughness:.1,metalness:.5,emissive:16777215,emissiveMap:(()=>{let[I,z]=ni(128,128);z.fillStyle="#0b1626",z.fillRect(0,0,128,128);for(let it=0;it<64;it++)fe()<.3&&(z.fillStyle=fe()<.7?"#ffcf86":"#cfe3ff",z.fillRect(it%8*16+2,(it>>3)*16+4,12,8));return zn(I,1)})(),emissiveIntensity:0});h.push([Ye,"emissiveIntensity",0,1.2],[fn,"emissiveIntensity",0,.8]),[[B,Ye],[Q,Xn],[bt,fn]].forEach(([I,z])=>{let it=new ee(I.build(),z);it.castShadow=it.receiveShadow=!0,i.add(it)}),Ee.build().forEach(I=>i.add(I)),h.push(...Ee.night);let Pt=bn(n,{color:6737872,roughness:.12,metalness:.3,side:Je});oe.forEach(I=>{let z;I[0]==="cone"?(z=new ee(new On(I[4],I[5],4),new cn({color:I[6]})),z.position.set(I[1],I[2],I[3]),z.rotation.y=.5+Math.PI/4):(z=new ee(new Xe(1,1,1,18,1,!1,0,Math.PI),Pt),z.scale.set(I[5]*.35,I[4],I[5]/2),z.rotation.set(0,I[6],Math.PI/2,"YXZ"),z.position.set(I[1],I[2],I[3])),z.castShadow=!0,i.add(z)}),await s();let Jt=[];[...o.filter(I=>I[0]>=5),[16,l],[16,l]].forEach(([I,z])=>[-1,1].forEach(it=>Nt(z,it*I*.27,13,(vt,Et,Tt)=>{fe()<.55&&ai(zs,vt,Et)&&Jt.push([vt,Et,Tt])})));let ie=$i([new Xe(.71,.71,.5,4,1).rotateY(Math.PI/4).scale(1.6,1,.75).translate(0,.45,0),new Xe(.5,.66,.42,4,1).rotateY(Math.PI/4).scale(1,1,.75).translate(-.1,.9,0)]);b(ie,bn(n,{roughness:.4}),Jt,(I,z,it)=>{Ct.position.set(I[0]-hn,0,I[1]-un),Ct.rotation.set(0,-I[2],0),Ct.scale.setScalar(1),it.setColorAt(z,C.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][fe()*6|0]))});{let I=_e.thuyen.map((z,it)=>[...z,it*1.7]);b($i([new Xe(.9,.5,.8,6).scale(2.2,1,1),new On(1.5,5,3).scale(1,1,.12).translate(0,3,0)]),bn(n,{roughness:.5}),I,(z,it,vt)=>{Ct.position.set(z[0]-hn,.5,z[1]-un),Ct.rotation.set(0,z[2],0),Ct.scale.setScalar(1.15),vt.setColorAt(it,C.set(["#ffffff","#ffd23f","#ff7f50","#ffffff"][it%4]))})}let Te=[];a.forEach(([I,z])=>{Lh[I]||I==="pearl"||(Nt([...z,z[0]],I==="lagoon"?5.5:3,I==="lagoon"?8:16,(it,vt)=>{!ai(z,it,vt)&&ai(zs,it,vt)&&Te.push([it,vt])}),Nt([...z,z[0]],I==="lagoon"?-5.5:-3,I==="lagoon"?8:16,(it,vt)=>{!ai(z,it,vt)&&ai(zs,it,vt)&&Te.push([it,vt])}))}),b($i([te(new On(1.35,.9,8).translate(0,1.9,0),"#8a6a40","#c79f62"),te(new Xe(.09,.09,1.6,4).translate(0,.8,0),"#7a5f40")]),Mt,Te,(I,z,it)=>{Ct.position.set(I[0]-hn,.15,I[1]-un),Ct.rotation.set(0,fe()*6,0),Ct.scale.setScalar(.9+fe()*.35),it.setColorAt(z,C.set("#ffffff"))}),_e.rieng&&_e.rieng({S:i,water:a,mat:bn,low:n,night:h,Geo:an,col:Ce,box:Pn,rect:In,tex:zn,mkc:ni,rnd:fe,E:r,along:Nt,inst:b,spline:ks,vm:Mt,o3:Ct,cT:C,free:ne,tree:ue});let Ae=[],Pe=(I,z,it)=>ai(zs,I,z)&&Ae.push(I-hn,it,z-un);o.forEach(([I,z])=>Nt(z,I/2+1.4,n?13:8.5,(it,vt)=>Pe(it,vt,3.2))),[-10,10].forEach(I=>Nt(l,I,13,(z,it)=>Pe(z,it,4))),a.forEach(([I,z])=>{Lh[I]||[-7,7].forEach(it=>Nt([...z,z[0]],it,I==="lagoon"?7:10,(vt,Et)=>{ai(z,vt,Et)||Pe(vt,Et,1.6)}))}),Lt.lamps.forEach(([I,z,it])=>Ae.push(I,it,z));let[Ne,Oe]=ni(64,64),Ln=Oe.createRadialGradient(32,32,0,32,32,32);[[0,"rgba(255,244,214,1)"],[.14,"rgba(255,214,140,.9)"],[.4,"rgba(255,160,60,.28)"],[1,"rgba(255,140,40,0)"]].forEach(I=>Ln.addColorStop(...I)),Oe.fillStyle=Ln,Oe.fillRect(0,0,64,64);let es=new $e;es.setAttribute("position",new Me(Ae,3));let Ue=new us({map:zn(Ne),size:n?40:30,transparent:!0,opacity:0,depthWrite:!1,blending:Pi,fog:!1}),qe=new Rs(es,Ue);qe.renderOrder=6,qe.frustumCulled=!1,i.add(qe),h.push([Ue,"opacity",0,.85]),await s();let tn=(I,z)=>{let[it,vt]=ni(2048,1024),Et=vt.createLinearGradient(0,0,0,1024);I.forEach(([It,he])=>Et.addColorStop(It,he)),vt.fillStyle=Et,vt.fillRect(0,0,2048,1024);let Tt=(It,he,$t,ae,me,He)=>{vt.save(),vt.translate(It,he),vt.scale(1,ae);let dn=vt.createRadialGradient(0,0,0,0,0,$t);dn.addColorStop(0,`rgba(${me},${He})`),dn.addColorStop(1,`rgba(${me},0)`),vt.fillStyle=dn,vt.fillRect(-$t,-$t,2*$t,2*$t),vt.restore()};if(((It,he,$t,ae)=>Tt(It,he,$t,.7,z?"255,244,214":"255,170,90",ae))(600,z?380:505,420,z?.5:.45),z)for(let It=0;It<44;It++){let he=fe()*2048,$t=395+fe()*88,ae=.35+(490-$t)/130;for(let me=0;me<16;me++){let He=fe()-.5;Tt(he+He*150*ae,$t-(1-He*He*4)*fe()*26*ae,(9+fe()*17)*ae,.75,"255,255,255",.3)}Tt(he,$t+5*ae,62*ae,.16,"150,172,196",.22)}else for(let It=0;It<70;It++){let he=fe()*2048,$t=300+fe()*190;for(let ae=0;ae<7;ae++)Tt(he+(fe()-.5)*260,$t+(fe()-.5)*16,60+fe()*90,.13,["120,130,175","170,140,160","90,105,155","210,160,140"][fe()*4|0],.1)}return zn(it)},on=new fs(4200,32,24),T=new ee(on,new Tn({map:tn([[0,"#1f66b4"],[.34,"#3f8fd6"],[.43,"#7fbbea"],[.485,"#d6e8f2"],[.5,"#f3ead8"],[1,"#b9c7a6"]],1),side:mn,fog:!1,toneMapped:!1,depthWrite:!1})),Y=new ee(on,new Tn({map:tn([[0,"#0a1230"],[.25,"#14234c"],[.4,"#16254e"],[.455,"#243566"],[.482,"#4d5682"],[.499,"#bd8870"],[.506,"#46506f"],[1,"#141d38"]]),side:mn,fog:!1,toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}));T.renderOrder=-2,Y.renderOrder=-1,i.add(T,Y),h.push([Y.material,"opacity",0,1]);let pt=new ls;pt.add(new ee(on,T.material));let at=new Tr(t),lt=at.fromScene(pt,0,1,9e3).texture,Vt=new ls,se=new Tn({map:Y.material.map,side:mn});Vt.add(new ee(on,se));let qt=at.fromScene(Vt,0,1,9e3).texture;at.dispose(),i.environment=lt;let[Kt,ce]=ni(128,128),ge=ce.createRadialGradient(64,64,0,64,64,64);return[[0,"rgba(255,190,80,.95)"],[.45,"rgba(255,170,60,.5)"],[1,"rgba(255,150,40,0)"]].forEach(I=>ge.addColorStop(...I)),ce.fillStyle=ge,ce.fillRect(0,0,128,128),{night:h,halo:zn(Kt),e1:lt,e2:qt,water:K,trees:U.length+Ot.length}}var le=i=>document.querySelector(i),Jl=i=>[...document.querySelectorAll(i)],ii=(i,t=1)=>i.toFixed(t).replace(".",","),Ke=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Dr=_e.TYPES,jx=Object.keys(Dr).filter(i=>i!=="a"),hd=i=>{let t=i.filter(n=>n.th).length,e=i.length-t;return[e||!t?e+" t\xF2a":"",t?t+" khu th\u1EA5p t\u1EA7ng":""].filter(Boolean).join(" v\xE0 ")},za=()=>new Promise(i=>setTimeout(i)),Bi=matchMedia("(prefers-reduced-motion: reduce)").matches,Dt={type:"a",lo:null,hi:null,view:!1,sel:null,dusk:null},Ge,ke=null;fetch("data.json").then(i=>{if(!i.ok)throw 0;return i.json()}).then(async i=>{Ge=i,Ge.by=Object.fromEntries(Ge.t.map(s=>[s.k,s])),ty(),Gs();try{ke=await ny(),le("#stage").classList.add("ready"),ke.sync()}catch{le("#stage").classList.add("nogl"),le("#stage-msg").textContent="Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 3D. B\u1ED9 l\u1ECDc v\xE0 danh s\xE1ch t\xF2a b\xEAn d\u01B0\u1EDBi v\u1EABn d\xF9ng b\xECnh th\u01B0\u1EDDng."}let t=new URLSearchParams(location.search),e=t.get("toa"),n=t.get("goc");e&&Ge.by[e]&&Kl(e,!0),n&&ke&&ke.view(n)}).catch(()=>{le("#stage-msg").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3. Anh/Ch\u1ECB th\u1EED t\u1EA3i l\u1EA1i trang, ho\u1EB7c xem b\u1EA3ng gi\xE1 theo t\xF2a b\xEAn d\u01B0\u1EDBi."});var Vs=i=>i.p[Dt.type],Wn=()=>Dt.lo!=null||Dt.hi!=null||Dt.view,$l=()=>Dt.dusk??Wn(),fd=i=>(Dt.lo==null||i>=Dt.lo)&&(Dt.hi==null||i<=Dt.hi),dd=i=>i[1]==="k"?(Dt.lo==null||i[4]>=Dt.lo)&&(Dt.hi==null||i[3]<=Dt.hi):fd(i[0]),pd=i=>{let t=Vs(i);return(!!t||Dt.lo==null&&Dt.hi==null&&(!i.th||Dt.type==="a"))&&(!t||dd(t))&&(!Dt.view||i.vr===2)},Qx=i=>i.l.filter(([t,e])=>(Dt.type==="a"||String(e)===Dt.type)&&fd(t)).length,ud=i=>ii(i,i%1?1:0),Hs=i=>i?i[1]==="k"?(i[3]===i[4]?"":ud(i[3])+"\u2013")+ud(i[4])+" t\u1EF7":(i[1]==="o"?"":"\u2248")+ii(i[0])+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1";function Nh(){let i=Dt.lo,t=Dt.hi,e=n=>ii(n,n%1?1:0);return i==null&&t==null?"":i==null?`d\u01B0\u1EDBi ${e(t)} t\u1EF7`:t==null?`t\u1EEB ${e(i)} t\u1EF7`:`${e(i)}\u2013${e(t)} t\u1EF7`}function ty(){let i=le("#amdlg");le("#amx").onclick=()=>i.close(),i.addEventListener("click",s=>{s.target===i&&i.close()}),i.addEventListener("click",s=>{performance.now()-gd<450&&(s.stopPropagation(),s.preventDefault())},!0),le("#amprev").onclick=()=>Ur(Nr-1),le("#amnext").onclick=()=>Ur(Nr+1),le("#amsee").onclick=()=>{i.close(),le("#stage").scrollIntoView({block:"center",behavior:Bi?"auto":"smooth"}),Dt.amk=Nr,ke.mode("am"),ke.see(Nr)},Jl("[data-type]").forEach(s=>s.onclick=()=>{Dt.type=s.dataset.type,Gs()}),Jl("[data-r]").forEach(s=>s.onclick=()=>{let r=s.getAttribute("aria-pressed")==="true",[a,o]=s.dataset.r.split("-");Dt.lo=r||!a?null:+a,Dt.hi=r||!o?null:+o,le("#lo").value=Dt.lo??"",le("#hi").value=Dt.hi??"",Gs()});let t=s=>{let r=parseFloat(String(s).replace(",","."));return r>0?r:null},e=()=>{Dt.lo=t(le("#lo").value),Dt.hi=t(le("#hi").value),Dt.lo!=null&&Dt.hi!=null&&Dt.lo>Dt.hi&&([Dt.lo,Dt.hi]=[Dt.hi,Dt.lo]),Gs()},n;["lo","hi"].forEach(s=>le("#"+s).oninput=()=>{clearTimeout(n),n=setTimeout(e,350)}),le("#fview").onchange=s=>{Dt.view=s.target.checked,Gs()},le("#reset").onclick=()=>{Dt.type="a",Dt.lo=Dt.hi=Dt.dusk=null,Dt.view=!1,le("#lo").value=le("#hi").value="",le("#fview").checked=!1,Gs(),ke&&ke.home()},document.addEventListener("click",s=>{let r=s.target.closest("[data-am]");if(r){Ur(+r.dataset.am);return}let a=s.target.closest("[data-toa]");if(a){le("#amdlg").open&&le("#amdlg").close(),s.preventDefault(),Kl(a.dataset.toa,!0),a.closest(".belowmap")&&le("#ban-do").scrollIntoView({behavior:Bi?"auto":"smooth"});return}let o=s.target.closest("[data-goc]");if(o&&ke){ke.view(o.dataset.goc,o.dataset.tu);let p=le("#stage").getBoundingClientRect();(p.top<0||p.bottom>innerHeight)&&le("#stage").scrollIntoView({block:"center",behavior:Bi?"auto":"smooth"});return}let l=s.target.closest("[data-settype]");if(l){Dt.type=l.dataset.settype,Gs();return}let h=s.target.closest("[data-xe]");if(h){Ur(+h.dataset.xe);return}let c=s.target.closest("[data-ask]");if(c){let p=document.querySelector('[name="ghi-chu"]');p&&(p.value="Quan t\xE2m "+(Ge.by[c.dataset.ask].th?"":"t\xF2a ")+Ge.by[c.dataset.ask].n+(Nh()?", t\u1EA7m ti\u1EC1n "+Nh():"")+(Dt.type!=="a"?", "+Dr[Dt.type]:""))}s.target.closest("#pclose")&&(Dt.sel=null,Uh(),ke&&ke.sync(),matchMedia("(max-width: 1000px)").matches&&le("#stage").scrollIntoView({block:"center",behavior:Bi?"auto":"smooth"}))}),le("#mini").onclick=()=>le("#panel").scrollIntoView({behavior:Bi?"auto":"smooth",block:"start"})}function Gs(){Jl("[data-type]").forEach(a=>a.setAttribute("aria-pressed",a.dataset.type===Dt.type)),Jl("[data-r]").forEach(a=>{let[o,l]=a.dataset.r.split("-");a.setAttribute("aria-pressed",(o?+o:null)===Dt.lo&&(l?+l:null)===Dt.hi)});let i=a=>{let o=Vs(a);return o?o[1]==="k"?o[3]:o[0]:99},t=Ge.t.filter(pd).sort((a,o)=>i(a)-i(o)),e=Wn(),n=Nh();e&&(Dt.nk||Dt.am)&&ke&&ke.mode("apt");let s=Ge.t.filter(a=>a.p[Dt.type]||Dt.type==="a");le("#count").innerHTML=e?`<b>${_e.khu2?hd(t):t.length+"/"+Ge.t.length+" t\xF2a"}</b> ph\xF9 h\u1EE3p: ${[n&&_e.gia+" "+Dr[Dt.type]+" "+n,Dt.view&&"h\u01B0\u1EDBng nh\xECn \u0111\u1EB9p"].filter(Boolean).join(", ")}`:`<b>${hd(_e.khu2?s:Ge.t)}</b>, \u0111ang xem ${_e.gia} ${Dr[Dt.type]}`;let r="";if(n&&t.length<8){let a=jx.filter(o=>o!==Dt.type).map(o=>[o,Ge.t.filter(l=>l.p[o]&&dd(l.p[o])&&(!Dt.view||l.vr===2)).length]).filter(o=>o[1]);a.length?r=(t.length?"Mu\u1ED1n th\xEAm l\u1EF1a ch\u1ECDn? ":`Kh\xF4ng ${_e.dv} n\xE0o c\xF3 ${_e.gia} ${Dr[Dt.type]} ${n}. `)+`V\u1EDBi t\u1EA7m n\xE0y, th\u1EED xem: ${a.map(([o,l])=>`<button type="button" class="lk" data-settype="${o}">${Dr[o]} (${l} ${_e.dv})</button>`).join(" ")}`:t.length||(r="Ch\u01B0a c\xF3 t\xF2a n\xE0o kh\u1EDBp. Anh/Ch\u1ECB n\u1EDBi kho\u1EA3ng gi\xE1 ho\u1EB7c b\u1ECF l\u1ECDc h\u01B0\u1EDBng nh\xECn.")}le("#hint").innerHTML=r,le("#hint").hidden=!r,le("#list").innerHTML=e?t.map(a=>{let o=Vs(a),l=n?Qx(a):0;return`<li><button type="button" data-toa="${a.k}"><b>${Ke(a.n)}</b><span class="lp">${Hs(o)}</span><small>${Ke(Ge.z[a.z].e||Ge.z[a.z].n)}${n?` \xB7 ${a.l.length?l+" tin rao trong t\u1EA7m":"ch\u01B0a c\xF3 tin ri\xEAng"}`:""}</small></button></li>`}).join(""):"",le("#listbox").hidden=!e||!t.length,Uh(),ke&&ke.sync()}function Kl(i,t){Dt.sel=i,Uh(),ke&&(ke.sync(),t&&ke.fly(i))}function Uh(){let i=le("#panel"),t=Ge.by[Dt.sel],e=le("#mini");if(e.hidden=!t,i.parentNode.classList.toggle("co-toa",!!t),!t){i.innerHTML=le("#ptpl").innerHTML;return}let n=Ge.z[t.z],s=Vs(t);e.innerHTML=`<b>${Ke(t.n)}</b> ${Hs(s)} <span>Xem \u01B0u, nh\u01B0\u1EE3c \u0111i\u1EC3m \u2193</span>`;let r=_e.chung(n),a=(f,d)=>{let M=t.p[f];return M?`<tr${f===Dt.type?' class="on"':""}><th>${d}</th><td><b>${Hs(M)}</b></td><td>${ii(M[3])===ii(M[4])?ii(M[3]):ii(M[3])+"\u2013"+ii(M[4])} t\u1EF7<small>${M[1]==="o"?M[2]+" tin c\u1EE7a t\xF2a":M[1]==="z"?M[2]+" tin "+r:"kho\u1EA3ng gi\xE1 ph\xE2n khu"}</small></td></tr>`:`<tr><th>${d}</th><td colspan="2">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</td></tr>`},o=(f,d)=>{let M=t.p[f];return M?`<tr${f===Dt.type?' class="on"':""}><th>${d}</th><td colspan="2"><b>${Hs(M)}</b><small>${Ke(M[5]||"")}</small></td></tr>`:""},l=f=>"<ul>"+f.map(d=>`<li>${Ke(d)}</li>`).join("")+"</ul>",h=f=>Math.max(1,Math.round(f*75/1e3/20*60)),c=Object.entries(t.w).sort((f,d)=>f[1]-d[1]).map(([f,d])=>`<li><span>${f}</span><b>${d<=15?`${d} ph\xFAt \u0111i b\u1ED9`:`${h(d)} ph\xFAt \u0111i xe`}</b></li>`).join(""),p=t.p.a&&t.p.a[1]==="o",u=Ge.am.map((f,d)=>[d,f.xe&&!f.cho?md(t,f):1e9]).sort((f,d)=>f[1]-d[1])[0];i.innerHTML=`<div class="ph1"><div><p class="eyebrow">${Ke(n.e||n.n)}</p><h2>${Ke(t.n)}</h2></div><button type="button" id="pclose" aria-label="\u0110\xF3ng">\xD7</button></div>
  <p class="pmeta">${t.mo?Ke(t.mo):`${t.f} t\u1EA7ng${t.u?` \xB7 ${t.u.toLocaleString("vi-VN")} c\u0103n`:""}`} \xB7 ${Ke(n.h)}</p>
  ${t.ap?`<p class="warn">${Ke(typeof t.ap=="string"?t.ap:"V\u1ECB tr\xED t\xF2a n\xE0y tr\xEAn b\u1EA3n \u0111\u1ED3 l\xE0 g\u1EA7n \u0111\xFAng: t\xE0i li\u1EC7u em c\xF3 ch\u1EC9 r\xF5 l\xF4 \u0111\u1EA5t, ch\u01B0a r\xF5 t\xF2a n\xE0o \u0111\u1EE9ng tr\u01B0\u1EDBc, t\xF2a n\xE0o \u0111\u1EE9ng sau.")}</p>`:""}
  ${t.th?`<table class="ptab ptk"><caption>Kho\u1EA3ng gi\xE1 rao</caption><tbody>${_e.HANGTT.map(f=>o(...f)).join("")}</tbody></table>`:`<table class="ptab"><caption>Gi\xE1 rao trung b\xECnh</caption><tbody>${_e.HANG.map(f=>a(...f)).join("")}</tbody></table>`}
  ${n.gia?`<p class="warn">${Ke(n.gia)}</p>`:p||t.th?"":t.p.a?`<p class="warn">D\u1EA5u \u2248: t\xF2a n\xE0y qu\xE1 \xEDt tin rao n\xEAn d\xF9ng s\u1ED1 c\u1EE7a ${r}.</p>`:'<p class="warn">Ch\u1EE7 \u0111\u1EA7u t\u01B0 ch\u01B0a c\xF4ng b\u1ED1 t\xEAn t\xF2a n\xE0y n\xEAn em ch\u01B0a g\u1EAFn gi\xE1.</p>'}
  <h3>${t.th?"V\u1ECB tr\xED":"H\u01B0\u1EDBng nh\xECn"} ${t.vr===2?'<span class="tag2">H\u01B0\u1EDBng \u0111\u1EB9p</span>':""}</h3><p>${Ke(t.v)}${t.th?"":` <small>${t.vs==="r"?"Theo ghi ch\xFA trong tin rao.":"Suy t\u1EEB v\u1ECB tr\xED tr\xEAn b\u1EA3n \u0111\u1ED3, ch\u01B0a ki\u1EC3m t\u1EA1i c\u0103n."}</small>`}</p>
  ${t.eco?`<p class="eco">${_e.chuEco} <button type="button" class="lk" data-goc="ecopark" data-tu="${t.k}">Xem th\u1EED h\u01B0\u1EDBng n\xE0y v\u1EC1 \u0111\xEAm</button></p>`:""}
  <h3>V\xEC sao c\xF3 gi\xE1 n\xE0y</h3><p>${Ke(n.why)}</p>
  <div class="pc"><div class="pro"><h3>\u01AFu \u0111i\u1EC3m</h3>${l(n.pro)}</div><div class="con"><h3>Nh\u01B0\u1EE3c \u0111i\u1EC3m</h3>${l(n.con)}</div></div>
  <h3>Ch\u1ED7 \u0111\u1EC3 \xF4 t\xF4</h3><p class="oto">${n.xe?Ke(n.xe):`${n.ham?`<b>${n.ham} t\u1EA7ng h\u1EA7m.</b>`:"<b>Em ch\u01B0a c\xF3 t\xE0i li\u1EC7u ghi s\u1ED1 t\u1EA7ng h\u1EA7m.</b>"} Nh\xE0 \u0111\u1EC3 xe nhi\u1EC1u t\u1EA7ng g\u1EA7n nh\u1EA5t: <button type="button" class="lk" data-xe="${u[0]}">${Ke(Ge.am[u[0]].n)}</button>, kho\u1EA3ng ${u[1]} ph\xFAt \u0111i b\u1ED9. ${n.ham===1?"Nh\xE0 c\xF3 \xF4 t\xF4 n\xEAn h\u1ECFi ban qu\u1EA3n l\xFD c\xF2n su\u1EA5t g\u1EEDi th\xE1ng kh\xF4ng, r\u1ED3i m\u1EDBi \u0111\u1EB7t c\u1ECDc.":"Su\u1EA5t g\u1EEDi th\xE1ng v\xE0 m\u1EE9c ph\xED c\u1EA7n h\u1ECFi ban qu\u1EA3n l\xFD t\u1EA1i th\u1EDDi \u0111i\u1EC3m mua."}${n.xeq?" "+Ke(n.xeq):""}`}</p>
  <h3>C\u01B0 d\xE2n \u0111\u01B0\u1EE3c d\xF9ng</h3>${l(n.am)}
  <h3>\u0110i l\u1EA1i trong khu</h3><ul class="walk">${c}</ul><p class="tiny">\u01AF\u1EDBc t\xEDnh t\u1EEB b\u1EA3n \u0111\u1ED3: \u0111i b\u1ED9 4,5 km/gi\u1EDD, xe 20 km/gi\u1EDD, ch\u01B0a t\xEDnh th\u1EDDi gian ch\u1EDD thang m\xE1y v\xE0 g\u1EEDi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">H\u1ECFi c\u0103n ${t.th?"":"t\xF2a "}${Ke(t.n)}</a>${n.u?`<a class="btn btn-ghost" href="${n.u}">Trang ${Ke(n.n)}</a>`:""}</div>`,i.scrollTop=0}var md=(i,t)=>Math.max(1,Math.round(Math.hypot(i.c[0]-t.x,i.c[1]-t.y)*2.95*1.35/75)),ey=i=>Ge.t.map(t=>[t,md(t,i)]).sort((t,e)=>t[1]-e[1]).slice(0,4),Nr=0,gd=-999;function Ur(i){Nr=(i+Ge.am.length)%Ge.am.length;let t=Ge.am[Nr],e=le("#amdlg");le("#amimg").src=`ti/${t.k}.webp`,le("#amimg").alt=t.n,le("#amname").textContent=t.n,le("#amkind").textContent={c:"\u1EA2nh ch\u1EE5p",p:"\u1EA2nh ph\u1ED1i c\u1EA3nh",m:"\u1EA2nh minh h\u1ECDa",b:"H\xECnh d\u1EF1ng tr\xEAn b\u1EA3n \u0111\u1ED3 n\xE0y"}[t.l],le("#amtext").textContent=t.d,le("#amnear").innerHTML=ey(t).map(([n,s])=>`<button type="button" class="fc" data-toa="${n.k}">${Ke(n.s||n.n)} <small>${s} ph\xFAt</small></button>`).join(""),le("#amsee").hidden=!ke,e.open||e.showModal(),e.scrollTop=0}async function ny(){let i=le("#stage"),t=le("#gl"),e=le("#labels"),n=le("#lines"),s=i.clientWidth<700||matchMedia("(pointer: coarse)").matches,r=new Vl({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,s?1.75:2);r.setPixelRatio(a),r.toneMapping=wa,r.toneMappingExposure=1.06,r.shadowMap.enabled=!0,r.shadowMap.type=Ps,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let o=new ls,l=new Nn(34,1,6,9500);o.fog=new jr(14674150,1100,4700);let h=new xa(13624309,9212528,1),c=new Ma(16770751,3.6);c.position.set(-560,470,330),c.castShadow=!0;{let P=c.shadow.camera;[P.right,P.top]=_e.bong,P.left=-P.right,P.bottom=-P.top,P.near=50,P.far=1700,c.shadow.mapSize.setScalar(s?2048:4096),c.shadow.bias=-6e-4,c.shadow.normalBias=.9}o.add(h,c);let p=(P,B,Q=0)=>new Z(P-hn,Q,B-un);await za();let u=await cd(o,r,Ge,s,za),f={},d=[],M=[],g={},m=od(),y=new Rn(1,1).rotateX(-Math.PI/2),x=new sn,S=new Tn({color:14042437,side:2,transparent:!0,opacity:.9});for(let P of Ge.t){(!g[P.z]||P.th)&&await za();let B=g[P.z]||(g[P.z]=P.th?_e.matnha(P,s):Dh(Lr[P.z],P.z==="lop",s)),[Q,bt,ft,Bt,be,oe]=P.th?_e.khoinha(P,Ge,s):ld(P),Ee=bn(s,{map:B.map,roughnessMap:B.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:B.dim,emissiveIntensity:0}),Ye=bn(s,{vertexColors:!0,roughness:.85,emissive:16755002,emissiveIntensity:0});[[Q,Ee],[bt,Ye]].forEach(([Pt,Jt])=>{let ie=new ee(Pt,Jt);ie.castShadow=ie.receiveShadow=!0,ie.userData.k=P.k,o.add(ie),P.th||(d.push(ie),M.push(ie))});let Xn=null;if(P.th){let Pt=new ee(be,S);Pt.visible=!1,Pt.userData.k=P.k,o.add(Pt),d.push(Pt),Xn=new ee(oe,S),Xn.visible=!1,o.add(Xn)}let vn=bn(s,{color:Lr[P.z][3],vertexColors:!0,roughness:.8,emissive:16755002,emissiveIntensity:0});if(!s&&!P.th){let Pt=new An(m,vn,Bt.length/6);for(let Jt=0;Jt<Bt.length;Jt+=6)x.position.set(Bt[Jt],Bt[Jt+1],Bt[Jt+2]),x.rotation.y=-Bt[Jt+3]+(Bt[Jt+4]<0?Math.PI:0),x.scale.set(Bt[Jt+5],ts,.95),x.updateMatrix(),Pt.setMatrixAt(Jt/6,x.matrix);Pt.receiveShadow=!0,o.add(Pt),M.push(Pt)}let Mn=new ee(y,new Tn({map:u.halo,transparent:!0,opacity:0,depthWrite:!1,blending:Pi,fog:!1}));Mn.position.set(P.c[0]-hn,.9,P.c[1]-un),Mn.scale.set(78,1,78),Mn.renderOrder=5,Mn.visible=!1,o.add(Mn);let fn=document.createElement("button");fn.type="button",fn.className="gtag",fn.tabIndex=-1,fn.dataset.toa=P.k,e.appendChild(fn),f[P.k]={t:P,m:Ee,top:Ye,bm:vn,bc:new re(Lr[P.z][3]),halo:Mn,fx:B,e:fn,vien:Xn,a:p(P.c[0],P.c[1],ft+7),hy:ft,cur:0,dim:0,w:0}}await za();let A=new ee(new fa(24,28,48),S);A.rotation.x=-Math.PI/2,A.visible=!1,o.add(A);let v=_e.marks(ti).map(([P,B,Q,bt=3,ft=0])=>{let Bt=document.createElement("span");return Bt.className="mk",Bt.textContent=P,e.appendChild(Bt),{e:Bt,n:P,k:ft,a:p(B,Q,bt)}}),_=Ge.am.map((P,B)=>{let Q=document.createElement("button");return Q.type="button",Q.className="am",Q.tabIndex=-1,Q.innerHTML=`<img src="ti/${P.k}-nho.webp" width="228" height="152" alt="" decoding="async"><span>${Ke(P.n)}</span>`,Q.onclick=()=>Ur(B),e.appendChild(Q),{e:Q,q:P,a:p(P.x,P.y,P.h)}}),w=Ge.env.nk.filter(P=>P[6]).map(P=>{let B=document.createElement("span");return B.className="nk nk-"+({ten:"s",bad:"s",bas:"s",foot:"s",gym:"s",pool:"w",poolr:"w",pond:"w",splash:"w",jap:"g",yoga:"g",play:"k",gard:"g",lawn:"g",gazebo:"g",petal:"g",bbq:"k"}[P[0]]||"p"),B.textContent=P[6],e.appendChild(B),{e:B,z:_e.nkz[P[7]]||P[7],a:p(P[1],P[2],{light:13,clock:15,eiffel:13}[P[0]]||3.5)}}),V=Ge.am.map((P,B)=>({q:P,i:B})).filter(P=>P.q.xe).map(({q:P,i:B})=>{let Q=document.createElement("button");return Q.type="button",Q.className=P.cho?"xe cho":"xe",Q.tabIndex=-1,Q.innerHTML=`<b>P</b><span>${Ke(P.n)}</span>`,Q.setAttribute("aria-label",P.n),Q.title=P.n,Q.onclick=()=>Ur(B),e.appendChild(Q),{e:Q,q:P,a:p(P.x,P.y,P.h)}}),R=new ql(l,t);t.style.touchAction="pan-y",t.addEventListener("touchmove",P=>{P.touches.length>1&&P.cancelable&&P.preventDefault()},{passive:!1}),t.addEventListener("pointercancel",()=>{K=null,R.enableDamping=!1,R.update(),R.enableDamping=!Bi}),R.enableDamping=!Bi,R.dampingFactor=s?.09:.12,s&&(R.rotateSpeed=.75),R.maxPolarAngle=1.5,R.minPolarAngle=.12,R.minDistance=130,R.maxDistance=1900,R.enableZoom=!0,R.zoomSpeed=.9;let k=!1;t.addEventListener("pointerdown",()=>{k=!0}),i.addEventListener("pointerleave",P=>{P.pointerType==="mouse"&&(k=!1)}),t.addEventListener("wheel",P=>{!k&&!P.ctrlKey&&P.stopImmediatePropagation()},{capture:!0});let N=0,E=0,L=0,F=!0,X=0,D=null,$=0,O=()=>{let[P,B,Q]=_e.nha(E<700,E/L),bt=p(...B);return[bt.clone().add(new Z(...Q).multiplyScalar(P)),bt]},H=(P,B)=>{if(Bi){l.position.copy(P),R.target.copy(B),R.update(),F=!0;return}D={t0:performance.now(),a:l.position.clone(),b:P,c:R.target.clone(),d:B},F=!0},nt=()=>{let P=i.getBoundingClientRect();if(!P.width)return;let B=!E;if(E=P.width,L=P.height,r.setSize(E,L,!1),l.aspect=E/L,l.updateProjectionMatrix(),B){let[Q,bt]=O();l.position.copy(Q),R.target.copy(bt),R.update()}F=!0};new ResizeObserver(nt).observe(i),nt(),R.addEventListener("change",()=>{F=!0;let P=R.target,[B,Q]=_e.gh;P.x=Math.max(-B,Math.min(B,P.x)),P.z=Math.max(-Q,Math.min(Q,P.z))}),R.addEventListener("start",()=>{D=null,de=!1}),R.addEventListener("end",()=>{let P=ne[ue];P&&(Math.hypot(R.target.x-P.a.x,R.target.z-P.a.z)>P.r*1.7+20||l.position.distanceTo(R.target)>760)&&(ue=null,F=!0)}),s&&e.classList.add("touch");let j=P=>{if(!s)return null;let B=t.getBoundingClientRect(),Q=P.clientX-B.left,bt=P.clientY-B.top,ft=null;for(let Bt of mt)if(Bt.e.onclick||Bt.e.dataset.toa){let be=Bt.x-5,oe=Bt.y-5;if(Q>=be&&Q<=be+Bt.w+10&&bt>=oe&&bt<=oe+Bt.h+10){let Ee=Math.hypot(Q-Bt.x-Bt.w/2,bt-Bt.y-Bt.h/2);(!ft||Ee<ft.d)&&(ft={e:Bt.e,d:Ee})}}return ft&&ft.e},tt=new Sa,q=new kt,K=null,ht=P=>{let B=t.getBoundingClientRect();q.set((P.clientX-B.left)/B.width*2-1,-(P.clientY-B.top)/B.height*2+1),tt.setFromCamera(q,l);let Q=tt.intersectObjects(d)[0];return Q&&Q.object.userData.k};t.addEventListener("pointerdown",P=>K=[P.clientX,P.clientY]),t.addEventListener("pointerup",P=>{if(K&&Math.hypot(P.clientX-K[0],P.clientY-K[1])<(s?10:6)){let B=j(P);if(B){gd=performance.now(),B.click(),K=null;return}let Q=ht(P);Q&&Kl(Q,!1)}K=null}),t.addEventListener("pointermove",P=>{P.pointerType==="mouse"&&!P.buttons&&(t.style.cursor=ht(P)?"pointer":"grab")});let ut=P=>{let B=l.position.clone().sub(R.target).multiplyScalar(P),Q=B.length();B.setLength(Math.max(R.minDistance,Math.min(R.maxDistance,Q))),H(R.target.clone().add(B),R.target.clone())};le("#zin").onclick=()=>ut(.7),le("#zout").onclick=()=>ut(1.4),le("#rot").onclick=()=>{let P=l.position.clone().sub(R.target).applyAxisAngle(new Z(0,1,0),Math.PI/4);H(R.target.clone().add(P),R.target.clone())},le("#sun").onclick=()=>{let P=!$l();xe=!1,Dt.dusk=P===Wn()?null:P,ke.sync()},le("#apt").onclick=()=>ke.mode("apt"),le("#amb").onclick=()=>{Dt.amk=null,ke.mode("am")},le("#nkb").onclick=()=>ke.mode("nk"),le("#home").onclick=()=>{ue=null,de=!1,we();let[P,B]=O();H(P,B)};let rt=new re(14411240),Ht=new re(1780560),et=new re(16768948),W=new re(10335487),st=new re(14083829),_t=new re(7637172),xt=new re(16777215),Gt=new re(5988224),Wt=new re(16767428),ne={};Object.values(f).forEach(P=>{(ne[P.t.z]||(ne[P.t.z]={z:P.t.z,L:[],a:new Z})).L.push(P)}),Object.values(ne).forEach(P=>{P.L.forEach(Q=>P.a.add(Q.a)),P.a.divideScalar(P.L.length),P.r=Math.max(26,...P.L.map(Q=>Math.hypot(Q.a.x-P.a.x,Q.a.z-P.a.z)+(Q.t.r||12))),P.hy=Math.max(...P.L.map(Q=>Q.hy)),P.a.y=P.hy+7;let B=P.e=document.createElement("button");B.type="button",B.className="gz",B.tabIndex=-1,e.appendChild(B),B.onclick=()=>{if(P.L[0].t.th&&!Dt.nk){ue=P.z,Kl(P.L[0].t.k,!0);return}ue=P.z;let Q=te(Dt.nk||Dt.am?1.15:.8).setLength(Dt.nk?Math.min(E<700?480:340,Math.max(150,P.r*(E<700?5.4:3.9))):E<700?600:500),bt=P.a.clone();bt.y=Dt.nk?0:20,H(bt.clone().add(Q),bt)}});let te=P=>{let B=l.position.clone().sub(R.target),Q=Math.hypot(B.x,B.z)||1;return B.y=Math.max(B.y,Q*P),B},xe=!1,we=()=>{xe&&(xe=!1,Dt.dusk=null,ke.sync())},ue=null,de=!1,St=(P,B)=>P.flatMap(Q=>B.map(bt=>[bt,Q])).sort((Q,bt)=>Math.hypot(Q[0],Q[1]*1.2)-Math.hypot(bt[0],bt[1]*1.2)),U=[[0,6],[0,24],[0,42],[0,60]],Ot=St([-26,-14,-5,4,14,24,34],[0,-14,14,-26,26,-38,38]),At=St([6,28,50,72,94,116],[0,-40,40,-80,80]),Nt=[];for(let P of[6,24,42,60,80,105,130])for(let B of[0,-35,35,-65,65,-95,95])Nt.push([B,P]);for(let P of[-14,-36])for(let B of[-60,60,-95,95])Nt.push([B,P]);Nt.sort((P,B)=>Math.hypot(P[0],P[1])-Math.hypot(B[0],B[1]));for(let P of[-140,140,-185,185])for(let B of[0,30,60,-30])Nt.push([P,B]);for(let P of[-16,-38,-60])for(let B of[0,30,-30,55,-55,80,-80,110,-110])Nt.push([B,P]);let mt=[],Zt=(P,B,Q,bt,ft,Bt,be,oe)=>{P.style.transform=`translate3d(${B.toFixed(1)}px,${Q.toFixed(1)}px,0)`,mt.push({e:P,x:B,y:Q,a:bt,dx:B-ft,dy:Q-Bt,w:be,h:oe})},gt=(P,B)=>{P._v!==B&&(P._v=B,P.style.visibility=B?"visible":"hidden")},Ct=new Z;function C(){for(let P of mt){Ct.copy(P.a).project(l),P.x=(Ct.x+1)/2*E+P.dx,P.y=(1-Ct.y)/2*L+P.dy;let B=Ct.z<1&&P.x>-P.w*.5&&P.x<E-P.w*.5&&P.y>(E<700?58:0)&&P.y<L-8;gt(P.e,B),B&&(P.e.style.transform=`translate3d(${P.x.toFixed(1)}px,${P.y.toFixed(1)}px,0)`)}}let b=_e.land,J=le(".mctl").offsetWidth+22;function Mt(){mt.length=0;let P="",B=new Z,Q=[[0,0,E<=700?E:J,62]],bt=(Pt,Jt,ie,Te)=>Q.some(Ae=>Pt<Ae[2]&&ie>Ae[0]&&Jt<Ae[3]&&Te>Ae[1])?!1:(Q.push([Pt,Jt,ie,Te]),!0),ft=()=>{let Pt=E<700,Jt=Pt?40:58,ie=Pt?26:34,Te=Pt?76:96,Ae=Pt?23:27,Pe=Dt.amk==null?_:[_[Dt.amk],..._.filter((Ue,qe)=>qe!==Dt.amk)],Ne=[];for(let Ue of Pe){if(Ue.on=!1,!Dt.am){gt(Ue.e,!1);continue}B.copy(Ue.a).project(l);let qe=(B.x+1)/2*E,tn=(1-B.y)/2*L;if(B.z>1||qe<14||qe>E-14||tn<60||tn>L-6){gt(Ue.e,!1);continue}Ne.push([Ue,qe,tn])}let Oe=(Ue,qe,tn,on)=>{let T=on===1?Te:on===2?ie:14,Y=on===1?Jt+7:on===2?ie+6:7,pt=on===1?Y+Ae:on===2?Y:14;return on===1&&(qe<T/2||qe>E-T/2||tn+Ae>L)||on<3&&!b.includes(Ue.q.k)&&Ne.some(([at,lt,Vt])=>at!==Ue&&lt>qe-T/2-6&&lt<qe+T/2+6&&Vt>tn-Y-6&&Vt<tn-Y+pt+6)||!bt(qe-T/2-2,tn-Y-2,qe+T/2+2,tn-Y+pt+1)?!1:(Ue.on=!0,Ue.lv=on,Ue.e.dataset.lv=on,Zt(Ue.e,qe-T/2,tn-Y,Ue.a,qe,tn,T,pt),gt(Ue.e,!0),!0)};Ne.filter(([Ue,qe,tn])=>!Oe(Ue,qe,tn,1)).filter(([Ue,qe,tn])=>!Oe(Ue,qe,tn,2)).forEach(([Ue,qe,tn])=>[[0,0],[18,0],[-18,0],[0,18],[0,-18],[30,14],[-30,14]].some(([on,T])=>Oe(Ue,qe+on,tn+T,3))||gt(Ue.e,!1))},Bt=[];for(let Pt of V){if(de||Dt.am){gt(Pt.e,!1);continue}Pt.ws||(Pt.ws=[0,1].map(Pe=>(Pt.e.classList.toggle("gon",!Pe),Pt.e.offsetWidth)),Pt.k=1),B.copy(Pt.a).project(l);let Jt=(B.x+1)/2*E,ie=(1-B.y)/2*L,Te=Pt.ws[0]/2+1,Ae=B.z<1&&Jt>Te&&Jt<E-Te&&ie>84&&ie<L+4?[4,16,30].find(Pe=>bt(Jt-Te,ie-Pe-22,Jt+Te,ie-Pe)):0;Ae?Bt.push([Pt,Jt,ie,Ae,Q[Q.length-1]]):gt(Pt.e,!1)}let be=E>=700||l.position.distanceTo(R.target)<620;for(let[Pt,Jt,ie,Te,Ae]of Bt){let Pe=Pt.ws[1]/2+1,Ne=be&&Jt>Pe&&Jt<E-Pe&&!Q.some(Oe=>Oe!==Ae&&Jt-Pe<Oe[2]&&Jt+Pe>Oe[0]&&ie-Te-22<Oe[3]&&ie-Te>Oe[1])?1:0;Ne&&(Ae[0]=Jt-Pe,Ae[2]=Jt+Pe),Pt.k!==Ne&&(Pt.k=Ne,Pt.e.classList.toggle("gon",!Ne)),Zt(Pt.e,Jt-Pt.ws[Ne]/2,ie-Te-22,Pt.a,Jt,ie,Pt.ws[Ne],22),gt(Pt.e,!0)}Dt.am&&ft();let oe=l.position.distanceTo(R.target)>(E<700?760:660),Ee=Object.values(f).filter(Pt=>Pt.on).length,Ye=Object.values(ne);for(let Pt of Ye)Pt.on=!1;let Xn=()=>{if(oe)for(let Pt of Ye.filter(Jt=>!Wn()||Jt.n).map(Jt=>(B.copy(Jt.a).project(l),Jt.sy=-B.y,Jt)).sort((Jt,ie)=>Jt.sy-ie.sy)){B.copy(Pt.a).project(l);let Jt=(B.x+1)/2*E,ie=(1-B.y)/2*L;if(B.z>1||Jt<0||Jt>E||ie<0||ie>L)continue;let Te=!1;for(let[Ae,Pe]of Nt){if(E<700&&Math.abs(Ae)>130)continue;let Ne=Math.max(Pt.w/2+3,Math.min(E-Pt.w/2-3,Jt+Ae));if(ie-Pe-Pt.h>1&&bt(Ne-Pt.w/2-3,ie-Pe-Pt.h-1,Ne+Pt.w/2+3,ie-Pe+1)&&(Te=!0,Pt.on=!0,Zt(Pt.e,Ne-Pt.w/2,ie-Pe-Pt.h,Pt.a,Jt,ie,Pt.w,Pt.h),Pe>0&&(P+=`M${Ne.toFixed(1)} ${(ie-Pe).toFixed(1)}L${Jt.toFixed(1)} ${(ie+6).toFixed(1)}`)),Te)break}}},vn=()=>{let Pt=w.filter(ie=>{let Te=!ue||ie.z===ue;return Te||gt(ie.e,!1),Te}),Jt=l.position.distanceTo(R.target);for(let ie of Pt){let Te=!1;if(Dt.nk&&Jt<(E<700?560:640)){let Ae=ie.w||(ie.w=ie.e.offsetWidth),Pe=19;B.copy(ie.a).project(l);let Ne=(B.x+1)/2*E,Oe=(1-B.y)/2*L;if(B.z<1&&Ne>Ae/2&&Ne<E-Ae/2&&Oe>60&&Oe<L-4){for(let Ln of[4,16,28])if(bt(Ne-Ae/2-1,Oe-Ln-Pe,Ne+Ae/2+1,Oe-Ln)){Te=!0,Zt(ie.e,Ne-Ae/2,Oe-Ln-Pe,ie.a,Ne,Oe,Ae,Pe);break}}}gt(ie.e,Te)}},Mn=!0;E<700&&Mn&&Xn(),Dt.nk&&vn();let fn=Object.values(f).map(Pt=>(B.copy(Pt.a).project(l),{o:Pt,x:(B.x+1)/2*E,y:(1-B.y)/2*L,z:B.z,pr:(Pt.t.k===Dt.sel?100:0)+(Pt.on&&Wn()?10:0)+(Pt.t.z===ue?5:0)+(Pt.t.vr===2?.3:0)-B.z})).sort((Pt,Jt)=>Jt.pr-Pt.pr);for(let Pt of fn){let{o:Jt}=Pt,ie=Jt.t.k===Dt.sel,Te=(oe||Dt.nk||ue&&Jt.t.z!==ue&&!Wn())&&!ie,Ae=(Te?Jt.wm:Jt.w)||60,Pe=ie?32:Te?16:21,Ne=!1,Oe=0,Ln=0,es=!de&&!(oe&&!ie&&(!Wn()||Ee>12))&&!(Dt.am&&!ie)&&!(Dt.nk&&!ie&&(oe||ue&&Jt.t.z!==ue))&&Pt.z<1&&Pt.x>Ae/2&&Pt.x<E-Ae/2&&Pt.y>40&&Pt.y<L+10;if(Jt.e.classList.toggle("nm",Te),Jt.e.classList.toggle("gt-cur",!oe&&!Dt.nk&&Jt.t.z===ue),es&&!(Wn()&&!Jt.on&&!ie))for([Ln,Oe]of Te?Ot:Jt.t.z===ue?At:U){let Ue=Pt.x+Ln;if(Ue>Ae/2&&Ue<E-Ae/2&&Pt.y-Oe-Pe>1&&bt(Ue-Ae/2-1,Pt.y-Oe-Pe,Ue+Ae/2+1,Pt.y-Oe)){Ne=!0;break}}gt(Jt.e,Ne),Ne&&(Zt(Jt.e,Pt.x+Ln-Ae/2,Pt.y-Oe-Pe,Jt.a,Pt.x,Pt.y,Ae,Pe),Oe>0&&(P+=`M${(Pt.x+Ln).toFixed(1)} ${(Pt.y-Oe-2).toFixed(1)}L${Pt.x.toFixed(1)} ${Pt.y.toFixed(1)}`))}E>=700&&Mn&&Xn(),Dt.nk||vn(),Dt.am||ft();for(let Pt of Ye)gt(Pt.e,Pt.on);n.setAttribute("d",P);for(let Pt of v){if(de?Pt.k!==de:oe&&!Pt.k||_.some(Pe=>Pe.on&&Pe.q.n.includes(Pt.n))){gt(Pt.e,!1);continue}B.copy(Pt.a).project(l);let Jt=(B.x+1)/2*E,ie=(1-B.y)/2*L,Te=Pt.w||(Pt.w=Pt.e.offsetWidth),Ae=B.z<1&&Jt>Te/2&&Jt<E-Te/2&&ie>20&&ie<L-10&&bt(Jt-Te/2,ie-9,Jt+Te/2,ie+9);gt(Pt.e,Ae),Ae&&Zt(Pt.e,Jt-Te/2,ie-9,Pt.a,Jt,ie,Te,18)}}function yt(){let P=X;o.fog.color.copy(rt).lerp(Ht,P),c.color.copy(et).lerp(W,P),c.intensity=4.1-P*3.2,h.color.copy(st).lerp(_t,P),h.intensity=s?1.75-P*.75:.8+P*.05,o.environmentIntensity=.55-P*.3,o.environment=P>.5?u.e2:u.e1;let B=!Wn();u.night.forEach(([Q,bt,ft,Bt])=>{Q[bt]=ft+(Bt-ft)*P});for(let Q of Object.values(f)){let bt=Q.cur>.02,ft=Q.t.k===Dt.sel;Q.m.emissiveMap=bt||B?Q.fx.lit:Q.fx.dim,Q.m.emissiveIntensity=bt?Math.max(P*.8,Q.cur*(.5+P*1.5)):P*(B?.8:.4),Q.top.emissiveIntensity=Q.cur*.3,Q.m.color.copy(xt).lerp(Gt,Q.dim),ft&&!bt&&Q.m.color.copy(Wt),Q.top.color.copy(Q.m.color),Q.bm.color.copy(Q.bc).multiply(Q.m.color),Q.bm.emissiveIntensity=bt?Q.cur*.3:0,Q.halo.visible=bt&&!Q.t.th,Q.halo.material.opacity=Q.cur*.85}}let Lt=!s&&!Bi,wt=0,ct=!0,ot=!1,Ft=0,Xt=0,G=0,dt=0,Rt=0,Ut=null,zt=!1;new IntersectionObserver(P=>{let B=P[P.length-1];ct=B.isIntersecting,document.body.classList.toggle("xem-bd",B.intersectionRatio>.5)},{threshold:[0,.02,.5,.55]}).observe(i);function Yt(P){if(requestAnimationFrame(Yt),!ct)return;let B=Math.min(.05,(P-$)/1e3||.016);if($=P,D){let oe=Math.min(1,(P-D.t0)/700),Ee=1-Math.pow(1-oe,3);l.position.lerpVectors(D.a,D.b,Ee),R.target.lerpVectors(D.c,D.d,Ee),oe>=1&&(D=null),F=!0}R.update();let Q=Wn()?1:0,bt=(oe,Ee)=>Bi||Math.abs(oe-Ee)<.01?Ee:oe+(Ee-oe)*Math.min(1,B*7),ft=bt(X,$l()?1:0);ft!==X&&(X=ft,F=!0);let Bt=bt(N,Dt.nk?1:0);if(Bt!==N){N=Bt;let oe=1-N*.93;M.forEach(Ee=>Ee.scale.y=oe);for(let Ee of Object.values(f))Ee.a.y=Ee.hy*oe+7-N*4;for(let Ee of Object.values(ne))Ee.a.y=Ee.hy*oe+7;(!s||N===0||N===1)&&(r.shadowMap.needsUpdate=!0),F=!0}for(let oe of Object.values(f)){let Ee=bt(oe.cur,Q&&oe.on?1:0),Ye=bt(oe.dim,Q&&!oe.on?1:0);(Ee!==oe.cur||Ye!==oe.dim)&&(oe.cur=Ee,oe.dim=Ye,F=!0)}if(!F&&ot&&P-Ft>140&&(ot=!1,e.classList.remove("mv"),Mt()),!F){Rt=0,dt=0,Lt&&P-wt>50&&(wt=P,u.water.offset.set(P*6e-6,P*4e-6),r.render(o,l));return}F=!1;let be=P-Ft<500;if(Ft=P,yt(),r.render(o,l),be&&(dt++,Rt+=Math.min(120,P-G),dt>=14)){let oe=Rt/dt,Ee=Ye=>{a=Ye,r.setPixelRatio(Ye),r.setSize(E,L,!1),r.render(o,l)};dt=Rt=0,Ut&&oe>Ut[0]*.88?(Ee(Ut[1]),zt=!0):!zt&&oe>23&&a>1?(Ut=[oe,a],Ee(Math.max(1,a-(oe>40?.5:.25)))):Ut=null}G=P,be&&!ot&&(ot=!0,e.classList.add("mv")),ot&&P-Xt<330?C():(Xt=P,Mt())}{let P=new Set;o.traverse(B=>{let Q=B.material;if(Q)for(let bt of["map","emissiveMap"])Q[bt]&&P.add(Q[bt])}),Object.values(g).forEach(B=>P.add(B.lit));for(let B of P)r.initTexture(B),await za()}t.addEventListener("webglcontextrestored",()=>{r.shadowMap.needsUpdate=!0,F=!0});{let P=Object.values(f);P.forEach(B=>B.halo.visible=!B.t.th),A.visible=!0,await Promise.race([r.compileAsync(o,l),new Promise(B=>setTimeout(B,5e3))]),P.forEach(B=>B.halo.visible=!1),A.visible=!1}return requestAnimationFrame(Yt),{sync(){let P=$l(),B=le("#sun");i.classList.toggle("dusk",P),B.setAttribute("aria-pressed",P),B.setAttribute("aria-label",P?"T\u1EAFt \u0111\xE8n, v\u1EC1 c\u1EA3nh ban ng\xE0y":"L\xEAn \u0111\xE8n, xem c\u1EA3nh ban \u0111\xEAm"),B.querySelector("span").textContent=P?"T\u1EAFt \u0111\xE8n":"L\xEAn \u0111\xE8n";for(let ft of Object.values(f)){ft.on=pd(ft.t);let Bt=Vs(ft.t);ft.e.innerHTML=`<b>${Ke(ft.t.s||ft.t.n)}</b><s>${Ke(ft.t.s||ft.t.k)}</s> <i>${Bt?Hs(Bt):"ch\u01B0a c\xF3 gi\xE1"}</i>`,ft.e.className="gtag"+(Wn()&&ft.on?" lit":"")+(ft.t.k===Dt.sel?" sel":""),ft.e.setAttribute("aria-label",`${ft.t.n}, ${Hs(Bt)}`)}let Q=Object.values(f);Q.forEach(ft=>{ft.w=ft.e.offsetWidth}),Q.forEach(ft=>ft.e.classList.add("nm")),Q.forEach(ft=>{ft.wm=ft.e.offsetWidth}),Q.forEach(ft=>ft.e.classList.remove("nm"));for(let ft of Object.values(ne)){let Bt=Wn()?ft.L.filter(vn=>vn.on):ft.L,be=Bt.map(vn=>Vs(vn.t)).filter(Boolean),oe=be.map(vn=>vn[0]),Ee=Math.min(...oe),Ye=Math.max(...oe),Xn=be.length&&be.every(vn=>vn[1]!=="o")?"\u2248":"";ft.n=Bt.length,ft.e.className="gz"+(Wn()?" lit":""),ft.e.innerHTML=`<u style="background:${Lr[ft.z][4]}"></u><i>${Ke(_e.ten(Ge.z[ft.z].n,E<700))}</i><b>${ft.L[0].t.th?Hs(Vs(ft.L[0].t)):be.length?Xn+(ii(Ee)===ii(Ye)?ii(Ee):ii(Ee)+"\u2013"+ii(Ye))+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1"}</b>${Wn()&&!ft.L[0].t.th?`<small>${Bt.length} t\xF2a</small>`:""}`}for(let ft of Object.values(ne))ft.w=ft.e.offsetWidth,ft.h=ft.e.offsetHeight;let bt=f[Dt.sel];A.visible=!!bt&&!bt.t.th,bt&&A.position.set(bt.a.x,2,bt.a.z);for(let ft of Object.values(f))ft.vien&&(ft.vien.visible=ft===bt);F=!0},view(P,B){if((Dt.am||Dt.nk)&&ke.mode("apt"),ue=null,de=!1,P==="ecopark"){let Bt=f[B&&Ge.by[B].eco?B:_e.toaEco],be=p(...ti),oe=be.sub(Bt.a).setY(0).normalize(),Ee=new Z(Bt.a.x,Bt.hy*.86,Bt.a.z).addScaledVector(oe,30),Ye=Ee.clone().addScaledVector(oe,150);Ye.y-=13,$l()||(Dt.dusk=xe=!0,ke.sync()),H(Ee,Ye),de=2;return}we();let Q=_e.goc[P];if(!Q){ke.home();return}let[bt,ft]=Q.map(Bt=>p(...Bt));E<700&&(bt=ft.clone().add(bt.sub(ft).multiplyScalar(1.25))),H(bt,ft),de=1,F=!0},fly(P){de=!1,we();let B=f[P],Q=l.position.clone().sub(R.target).setLength(B.t.r?Math.max(E<700?420:330,B.t.r*(E<700?4.6:3.1)):E<700?420:380);B.t.r&&Q.copy(te(.75).setLength(Q.length()));let bt=B.a.clone();bt.y=Dt.nk?0:B.a.y*.5,H(bt.clone().add(Q),bt)},mode(P){Dt.am=P==="am",Dt.nk=P==="nk",[["#apt",P==="apt"],["#amb",Dt.am],["#nkb",Dt.nk]].forEach(([B,Q])=>le(B).setAttribute("aria-pressed",Q)),e.classList.toggle("noi",Dt.nk),e.classList.toggle("amon",Dt.am);for(let B of Object.values(f).filter(Q=>!Q.t.th))for(let[Q,bt]of[[B.m,.34],[B.top,.5],[B.bm,.12]])Q.transparent=Dt.am,Q.opacity=Dt.am?bt:1,Q.needsUpdate=!0;if(r.shadowMap.needsUpdate=!0,ke.sync(),Dt.am&&!ue&&Dt.amk==null&&l.position.distanceTo(R.target)>700){let B=p(..._e.tam.am[E<700?0:1]);H(B.clone().add(te(1.05).setLength(E<700?1640:1180)),B)}if(Dt.nk){de=!1;let B=l.position.distanceTo(R.target)>700,Q=B?p(..._e.tam.nk[E<700?0:1]):R.target.clone();Q.y=0;let bt=te(1.15);B&&bt.setLength(E<700?900:700),H(Q.clone().add(bt),Q)}},home(){ue=null,de=!1,xe=!1;let[P,B]=O();H(P,B)},see(P){de=!1;let B=_[P],Q=l.position.clone().sub(R.target);Q.y=Math.max(Q.y,Q.length()*.55),Q.setLength(E<700?470:430),H(B.a.clone().add(Q),B.a.clone())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
