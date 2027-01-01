(()=>{var ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Su=0,Fc=1,bu=2;var Ps=1,wu=2,Mr=3,_s=0,_n=1,Qe=2,Ls=0,Sr=1,Ii=2,Oc=3,Bc=4,Eu=5;var Ds=100,Tu=101,Au=102,Ru=103,Cu=104,Iu=200,Pu=201,Lu=202,Du=203,zc=204,kc=205,Nu=206,Uu=207,Fu=208,Ou=209,Bu=210,zu=211,ku=212,Gu=213,Vu=214,xo=0,yo=1,vo=2,sr=3,Mo=4,So=5,bo=6,wo=7,Ko=0,Hu=1,Wu=2,Pi=0,Gc=1,Vc=2,Hc=3,ba=4,Wc=5,Xc=6,qc=7;var Yc=300,Yi=301,xs=302,wa=303,Ea=304,Wi=1e3,Mi=1001,Eo=1002,en=1003,jo=1004;var $c=1005;var Nn=1006,Xu=1007;var Ns=1008;var Vn=1009,Zc=1010,Jc=1011,br=1012,Qo=1013,pi=1014,On=1015,mi=1016,tl=1017,el=1018,Us=1020,Kc=35902,jc=35899,Qc=1021,th=1022,gi=1023,bi=1026,Li=1027,nl=1028,il=1029,ys=1030,sl=1031;var rl=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,al=35840,ol=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37488,pl=37489,Ia=37490,ml=37491,gl=37808,_l=37809,xl=37810,yl=37811,vl=37812,Ml=37813,Sl=37814,bl=37815,wl=37816,El=37817,Tl=37818,Al=37819,Rl=37820,Cl=37821,Il=36492,Pl=36494,Ll=36495,Dl=36283,Nl=36284,Pa=36285,Ul=36286;var qr=2300,To=2301,go=2302,bc=2303,wc=2400,Ec=2401,Tc=2402;var qu=3200;var La=0,Yu=1,$i="",gn="srgb",Yr="srgb-linear",$r="linear",ke="srgb";var _o=7680;var $u=519,Zu=512,Ju=513,Ku=514,eh=515,ju=516,Qu=517,nh=518,ih=519,tf=35044;var sh="300 es",ai=2e3,rr=2001;function xd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var yd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(yd.Float16Array=Float16Array);function vd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=Zr("canvas");return i.style.display="block",i}var Oh={},ar=null;function rh(...i){let t="THREE."+i.shift();ar?ar("log",t,...i):console.log(t,...i)}function nf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ye(...i){i=nf(i);let t="THREE."+i.shift();if(ar)ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function xe(...i){i=nf(i);let t="THREE."+i.shift();if(ar)ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Si(...i){let t=i.join(" ");t in Oh||(Oh[t]=!0,ye(...i))}function sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rf={[xo]:xo,[vo]:bo,[Mo]:Mo,[sr]:So,[yo]:yo,[bo]:vo,[wo]:wo,[So]:sr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=1234567,Vr=Math.PI/180,or=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function ah(i,t){return(i%t+t)%t}function Md(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Sd(i,t,e){return i!==t?(e-i)/(t-i):0}function Hr(i,t,e){return(1-e)*i+e*t}function bd(i,t,e,n){return Hr(i,t,1-Math.exp(-e*n))}function wd(i,t=1){return t-Math.abs(ah(i,t*2)-t)}function Ed(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ad(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Rd(i,t){return i+Math.random()*(t-i)}function Cd(i){return i*(.5-Math.random())}function Id(i){i!==void 0&&(Bh=i);let t=Bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pd(i){return i*Vr}function Ld(i){return i*or}function Dd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Nd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Da(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ud(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),p=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),d=a((n-t)/2);switch(s){case"XYX":i.set(o*c,l*p,l*u,o*h);break;case"YZY":i.set(l*u,o*c,l*p,o*h);break;case"ZXZ":i.set(l*p,l*u,o*c,o*h);break;case"XZX":i.set(o*c,l*d,l*f,o*h);break;case"YXY":i.set(l*f,o*c,l*d,o*h);break;case"ZYZ":i.set(l*d,l*f,o*c,o*h);break;default:ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function of(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Fl={DEG2RAD:Vr,RAD2DEG:or,generateUUID:Fs,clamp:Ce,euclideanModulo:ah,mapLinear:Md,inverseLerp:Sd,lerp:Hr,damp:bd,pingpong:wd,smoothstep:Ed,smootherstep:Td,randInt:Ad,randFloat:Rd,randFloatSpread:Cd,seededRandom:Id,degToRad:Pd,radToDeg:Ld,isPowerOfTwo:Dd,ceilPowerOfTwo:Nd,floorPowerOfTwo:Da,setQuaternionFromProperEuler:Ud,normalize:of,denormalize:af},zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],p=n[s+3],u=r[a+0],f=r[a+1],d=r[a+2],M=r[a+3];if(p!==M||l!==u||h!==f||c!==d){let g=l*u+h*f+c*d+p*M;g<0&&(u=-u,f=-f,d=-d,M=-M,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),x=Math.sin(y);m=Math.sin(m*y)/x,o=Math.sin(o*y)/x,l=l*m+u*o,h=h*m+f*o,c=c*m+d*o,p=p*m+M*o}else{l=l*m+u*o,h=h*m+f*o,c=c*m+d*o,p=p*m+M*o;let y=1/Math.sqrt(l*l+h*h+c*c+p*p);l*=y,h*=y,c*=y,p*=y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],p=r[a],u=r[a+1],f=r[a+2],d=r[a+3];return t[e]=o*d+c*p+l*f-h*u,t[e+1]=l*d+c*u+h*p-o*f,t[e+2]=h*d+c*f+o*u-l*p,t[e+3]=c*d-o*p-l*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),p=o(r/2),u=l(n/2),f=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=u*c*p+h*f*d,this._y=h*f*p-u*c*d,this._z=h*c*d+u*f*p,this._w=h*c*p-u*f*d;break;case"YXZ":this._x=u*c*p+h*f*d,this._y=h*f*p-u*c*d,this._z=h*c*d-u*f*p,this._w=h*c*p+u*f*d;break;case"ZXY":this._x=u*c*p-h*f*d,this._y=h*f*p+u*c*d,this._z=h*c*d+u*f*p,this._w=h*c*p-u*f*d;break;case"ZYX":this._x=u*c*p-h*f*d,this._y=h*f*p+u*c*d,this._z=h*c*d-u*f*p,this._w=h*c*p+u*f*d;break;case"YZX":this._x=u*c*p+h*f*d,this._y=h*f*p+u*c*d,this._z=h*c*d-u*f*p,this._w=h*c*p-u*f*d;break;case"XZY":this._x=u*c*p-h*f*d,this._y=h*f*p-u*c*d,this._z=h*c*d+u*f*p,this._w=h*c*p+u*f*d;break;default:ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],p=e[10],u=n+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*h+a*p-o*c,this.y=n+l*c+o*h-r*p,this.z=s+l*p+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jl.copy(this).projectOnVector(t),this.sub(jl)}reflect(t){return this.sub(jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jl=new Z,zh=new jn,be=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],p=n[7],u=n[2],f=n[5],d=n[8],M=s[0],g=s[3],m=s[6],y=s[1],x=s[4],S=s[7],R=s[2],v=s[5],_=s[8];return r[0]=a*M+o*y+l*R,r[3]=a*g+o*x+l*v,r[6]=a*m+o*S+l*_,r[1]=h*M+c*y+p*R,r[4]=h*g+c*x+p*v,r[7]=h*m+c*S+p*_,r[2]=u*M+f*y+d*R,r[5]=u*g+f*x+d*v,r[8]=u*m+f*S+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=c*a-o*h,u=o*l-c*r,f=h*r-a*l,d=e*p+n*u+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/d;return t[0]=p*M,t[1]=(s*h-c*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(c*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*l-h*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new be,kh=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){let i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:kh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:kh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}var Ne=Fd();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,Ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=Zr("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Od=0,lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tc(s[a].image)):r.push(tc(s[a]))}else r=tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ye("Texture: Unable to serialize Texture."),{})}var Bd=0,ec=new Z,Un=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Nn,a=Ns,o=gi,l=Vn,h=i.DEFAULT_ANISOTROPY,c=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Fs(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ye(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ye(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Yc;Un.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],p=l[8],u=l[1],f=l[5],d=l[9],M=l[2],g=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(p-M)<.01&&Math.abs(d-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(p+M)<.1&&Math.abs(d+g)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(h+1)/2,S=(f+1)/2,R=(m+1)/2,v=(c+u)/4,_=(p+M)/4,w=(d+g)/4;return x>S&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=v/n,r=_/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=v/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-d)*(g-d)+(p-M)*(p-M)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(p-M)/y,this.z=(u-c)/y,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ro=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,h,c,p,u,f,d,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,p,u,f,d,M,g)}set(t,e,n,s,r,a,o,l,h,c,p,u,f,d,M,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=p,m[14]=u,m[3]=f,m[7]=d,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),a=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*c,f=a*p,d=o*c,M=o*p;e[0]=l*c,e[4]=-l*p,e[8]=h,e[1]=f+d*h,e[5]=u-M*h,e[9]=-o*l,e[2]=M-u*h,e[6]=d+f*h,e[10]=a*l}else if(t.order==="YXZ"){let u=l*c,f=l*p,d=h*c,M=h*p;e[0]=u+M*o,e[4]=d*o-f,e[8]=a*h,e[1]=a*p,e[5]=a*c,e[9]=-o,e[2]=f*o-d,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*c,f=l*p,d=h*c,M=h*p;e[0]=u-M*o,e[4]=-a*p,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*c,e[9]=M-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*c,f=a*p,d=o*c,M=o*p;e[0]=l*c,e[4]=d*h-f,e[8]=u*h+M,e[1]=l*p,e[5]=M*h+u,e[9]=f*h-d,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*h,d=o*l,M=o*h;e[0]=l*c,e[4]=M-u*p,e[8]=d*p+f,e[1]=p,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*p+d,e[10]=u-M*p}else if(t.order==="XZY"){let u=a*l,f=a*h,d=o*l,M=o*h;e[0]=l*c,e[4]=-p,e[8]=h*c,e[1]=u*p+M,e[5]=a*c,e[9]=f*p-d,e[2]=d*p-f,e[6]=o*c,e[10]=M*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,kd)}lookAt(t,e,n){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ns.crossVectors(n,$n),ns.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ns.crossVectors(n,$n)),ns.normalize(),za.crossVectors($n,ns),s[0]=ns.x,s[4]=za.x,s[8]=$n.x,s[1]=ns.y,s[5]=za.y,s[9]=$n.y,s[2]=ns.z,s[6]=za.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],p=n[5],u=n[9],f=n[13],d=n[2],M=n[6],g=n[10],m=n[14],y=n[3],x=n[7],S=n[11],R=n[15],v=s[0],_=s[4],w=s[8],k=s[12],C=s[1],G=s[5],D=s[9],T=s[13],L=s[2],B=s[6],V=s[10],U=s[14],$=s[3],O=s[7],W=s[11],Q=s[15];return r[0]=a*v+o*C+l*L+h*$,r[4]=a*_+o*G+l*B+h*O,r[8]=a*w+o*D+l*V+h*W,r[12]=a*k+o*T+l*U+h*Q,r[1]=c*v+p*C+u*L+f*$,r[5]=c*_+p*G+u*B+f*O,r[9]=c*w+p*D+u*V+f*W,r[13]=c*k+p*T+u*U+f*Q,r[2]=d*v+M*C+g*L+m*$,r[6]=d*_+M*G+g*B+m*O,r[10]=d*w+M*D+g*V+m*W,r[14]=d*k+M*T+g*U+m*Q,r[3]=y*v+x*C+S*L+R*$,r[7]=y*_+x*G+S*B+R*O,r[11]=y*w+x*D+S*V+R*W,r[15]=y*k+x*T+S*U+R*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],p=t[6],u=t[10],f=t[14],d=t[3],M=t[7],g=t[11],m=t[15],y=l*f-h*u,x=o*f-h*p,S=o*u-l*p,R=a*f-h*c,v=a*u-l*c,_=a*p-o*c;return e*(M*y-g*x+m*S)-n*(d*y-g*R+m*v)+s*(d*x-M*R+m*_)-r*(d*S-M*v+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=t[9],u=t[10],f=t[11],d=t[12],M=t[13],g=t[14],m=t[15],y=e*o-n*a,x=e*l-s*a,S=e*h-r*a,R=n*l-s*o,v=n*h-r*o,_=s*h-r*l,w=c*M-p*d,k=c*g-u*d,C=c*m-f*d,G=p*g-u*M,D=p*m-f*M,T=u*m-f*g,L=y*T-x*D+S*G+R*C-v*k+_*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return t[0]=(o*T-l*D+h*G)*B,t[1]=(s*D-n*T-r*G)*B,t[2]=(M*_-g*v+m*R)*B,t[3]=(u*v-p*_-f*R)*B,t[4]=(l*C-a*T-h*k)*B,t[5]=(e*T-s*C+r*k)*B,t[6]=(g*S-d*_-m*x)*B,t[7]=(c*_-u*S+f*x)*B,t[8]=(a*D-o*C+h*w)*B,t[9]=(n*C-e*D-r*w)*B,t[10]=(d*v-M*S+m*y)*B,t[11]=(p*S-c*v-f*y)*B,t[12]=(o*k-a*G-l*w)*B,t[13]=(e*G-n*k+s*w)*B,t[14]=(M*x-d*R-g*y)*B,t[15]=(c*R-p*x+u*y)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,p=o+o,u=r*h,f=r*c,d=r*p,M=a*c,g=a*p,m=o*p,y=l*h,x=l*c,S=l*p,R=n.x,v=n.y,_=n.z;return s[0]=(1-(M+m))*R,s[1]=(f+S)*R,s[2]=(d-x)*R,s[3]=0,s[4]=(f-S)*v,s[5]=(1-(u+m))*v,s[6]=(g+y)*v,s[7]=0,s[8]=(d+x)*_,s[9]=(g-y)*_,s[10]=(1-(u+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),l=Ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let h=1/a,c=1/o,p=1/l;return ci.elements[0]*=h,ci.elements[1]*=h,ci.elements[2]*=h,ci.elements[4]*=c,ci.elements[5]*=c,ci.elements[6]*=c,ci.elements[8]*=p,ci.elements[9]*=p,ci.elements[10]*=p,e.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ai,l=!1){let h=this.elements,c=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,M;if(l)d=r/(a-r),M=a*r/(a-r);else if(o===ai)d=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===rr)d=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=p,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ai,l=!1){let h=this.elements,c=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),d,M;if(l)d=1/(a-r),M=a/(a-r);else if(o===ai)d=-2/(a-r),M=-(a+r)/(a-r);else if(o===rr)d=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=p,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=d,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ws=new Z,ci=new Ge,zd=new Z(0,0,0),kd=new Z(1,1,1),ns=new Z,za=new Z,$n=new Z,Vh=new Ge,Hh=new jn,wi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],p=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gd=0,Wh=new Z,Xs=new jn,Bi=new Ge,ka=new Z,Ur=new Z,Vd=new Z,Hd=new jn,Xh=new Z(1,0,0),qh=new Z(0,1,0),Yh=new Z(0,0,1),$h={type:"added"},Wd={type:"removed"},qs={type:"childadded",child:null},nc={type:"childremoved",child:null},ic=!0,sc=!0,on=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new wi,n=new jn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new be}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ka.copy(t):ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Ur,ka,this.up):Bi.lookAt(ka,Ur,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Bi),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),qs.child=t,this.dispatchEvent(qs),qs.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let p=l[h];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),p=a(t.shapes),u=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc=t}};on.DEFAULT_UP=new Z(0,1,0);var As=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xd={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new As,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new As,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new As,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),m=this._getHandJoint(h,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],u=c.position.distanceTo(p.position),f=.02,d=.005;h.inputState.pinching&&u>f+d?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-d&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new As;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=ah(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rc(a,r,t+1/3),this.g=rc(a,r,t),this.b=rc(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function n(r){r!==void 0&&parseFloat(r)<1&&ye("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ye("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ye("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ye("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return Ne.workingToColorSpace(wn.copy(this),t),Math.round(Ce(wn.r*255,0,255))*65536+Math.round(Ce(wn.g*255,0,255))*256+Math.round(Ce(wn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let p=a-o;switch(h=c<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=gn){Ne.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Ss),hi.s===0&&(hi.h=Ss.h),Ss.s===0&&(Ss.h=hi.h);let n=Hr(hi.h,Ss.h,e),s=Hr(hi.s,Ss.s,e),r=Hr(hi.l,Ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new re;re.NAMES=lf;var Kr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},os=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new Z,zi=new Z,ac=new Z,ki=new Z,Ys=new Z,$s=new Z,Zh=new Z,oc=new Z,lc=new Z,cc=new Z,hc=new qe,uc=new qe,fc=new qe,jr=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),zi.subVectors(n,e),ac.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(zi),l=ui.dot(ac),h=zi.dot(zi),c=zi.dot(ac),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,f=(h*l-o*c)*u,d=(a*c-o*l)*u;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return hc.setScalar(0),uc.setScalar(0),fc.setScalar(0),hc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,n),fc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hc,r.x),a.addScaledVector(uc,r.y),a.addScaledVector(fc,r.z),a}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),zi.subVectors(t,e),ui.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ui.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,n),$s.subVectors(r,n),oc.subVectors(t,n);let l=Ys.dot(oc),h=$s.dot(oc);if(l<=0&&h<=0)return e.copy(n);lc.subVectors(t,s);let c=Ys.dot(lc),p=$s.dot(lc);if(c>=0&&p<=c)return e.copy(s);let u=l*p-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(Ys,a);cc.subVectors(t,r);let f=Ys.dot(cc),d=$s.dot(cc);if(d>=0&&f<=d)return e.copy(r);let M=f*h-l*d;if(M<=0&&h>=0&&d<=0)return o=h/(h-d),e.copy(n).addScaledVector($s,o);let g=c*d-f*p;if(g<=0&&p-c>=0&&f-d>=0)return Zh.subVectors(r,s),o=(p-c)/(p-c+(f-d)),e.copy(s).addScaledVector(Zh,o);let m=1/(g+M+u);return a=M*m,o=u*m,e.copy(n).addScaledVector(Ys,a).addScaledVector($s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fr),Va.subVectors(this.max,Fr),Zs.subVectors(t.a,Fr),Js.subVectors(t.b,Fr),Ks.subVectors(t.c,Fr),!dc(qd,Zs,Js,Ks,Va)))return!1;is.subVectors(Js,Zs),ss.subVectors(Ks,Js),bs.subVectors(Zs,Ks);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-bs.z,bs.y,is.z,0,-is.x,ss.z,0,-ss.x,bs.z,0,-bs.x,-is.y,is.x,0,-ss.y,ss.x,0,-bs.y,bs.x,0];return dc(e,Zs,Js,Ks,Va)?(Ha.crossVectors(is,ss),e=[Ha.x,Ha.y,Ha.z],dc(e,Zs,Js,Ks,Va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],fi=new Z,Ga=new Ei,Zs=new Z,Js=new Z,Ks=new Z,is=new Z,ss=new Z,bs=new Z,Fr=new Z,Va=new Z,Ha=new Z,ws=new Z,qd=[1,0,0,0,1,0,0,0,1];function dc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ws.fromArray(i,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),h=e.dot(ws),c=n.dot(ws);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var fn=new Z,Wa=new zt,Yd=0,Kn=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tf,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.array)}};var ur=class extends Kn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fr=class extends Kn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends Kn{constructor(t,e,n){super(new Float32Array(t),e,n)}},$d=new Ei,Or=new Z,pc=new Z,Xi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$d.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(pc)),this.expandByPoint(Or.copy(t.center).sub(pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zd=0,ri=new Ge,mc=new on,js=new Z,Zn=new Ei,Br=new Ei,yi=new Z,Xa=new Z,qa=new Z,je=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?fr:ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,Zn.min),qa.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(Xa.addVectors(Zn.min,Br.min),qa.addVectors(Zn.max,Br.max),Zn.expandByPoint(Xa),Zn.expandByPoint(qa)):(Zn.expandByPoint(Br.min),Zn.expandByPoint(Br.max))}Zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)yi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)yi.fromBufferAttribute(o,h),l&&(js.fromBufferAttribute(t,h),yi.add(js)),s=Math.max(s,n.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new Z,l[k]=new Z;let c=new Z,p=new Z,u=new Z,f=new zt,d=new zt,M=new zt,g=new Z,m=new Z;function y(k,C,G){h[k]=h[C]=h[G]=1,c.fromBufferAttribute(n,k),p.fromBufferAttribute(n,C),u.fromBufferAttribute(n,G),f.fromBufferAttribute(r,k),d.fromBufferAttribute(r,C),M.fromBufferAttribute(r,G),p.sub(c),u.sub(c),d.sub(f),M.sub(f);let D=1/(d.x*M.y-M.x*d.y);isFinite(D)&&(g.copy(p).multiplyScalar(M.y).addScaledVector(u,-d.y).multiplyScalar(D),m.copy(u).multiplyScalar(d.x).addScaledVector(p,-M.x).multiplyScalar(D),o[k].add(g),o[C].add(g),o[G].add(g),l[k].add(m),l[C].add(m),l[G].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let k=0,C=x.length;k<C;++k){let G=x[k],D=G.start,T=G.count;for(let L=D,B=Math.min(t.count,D+T);L<B;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let S=new Z,R=new Z,v=new Z,_=new Z;function w(k){v.fromBufferAttribute(s,k),_.copy(v);let C=o[k];S.copy(C),S.sub(v.multiplyScalar(v.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),R.crossVectors(_,C);let D=R.dot(l[k])<0?-1:1;a.setXYZW(k,S.x,S.y,S.z,D)}for(let k=0,C=n.count;k<C;++k)h[k]&&w(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Kn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,h=new Z,c=new Z,p=new Z;if(t)for(let u=0,f=t.count;u<f;u+=3){let d=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yi.fromBufferAttribute(t,e),yi.normalize(),t.setXYZ(e,yi.x,yi.y,yi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,p=o.normalized,u=new h.constructor(l.length*c),f=0,d=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*c;for(let m=0;m<c;m++)u[d++]=h[f++]}return new Kn(u,c,p)}if(this.index===null)return ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,p=h.length;c<p;c++){let u=h[c],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let p=0,u=h.length;p<u;p++){let f=h[p];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],p=r[h];for(let u=0,f=p.length;u<f;u++)c.push(p[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gc=new Z,Jd=new Z,Kd=new be,Jn=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gc.subVectors(n,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kd.getNormalMatrix(t),s=this.coplanarPoint(gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jd=0,Ti=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Sr,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=kc,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ye(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ye(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new Z,_c=new Z,Ya=new Z,$a=new Z,ls=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_c.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),$a.copy(this.origin).sub(_c);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),o=$a.dot(this.direction),l=-$a.dot(Ya),h=$a.lengthSq(),c=Math.abs(1-a*a),p,u,f,d;if(c>0)if(p=a*l-o,u=a*o-l,d=r*c,p>=0)if(u>=-d)if(u<=d){let M=1/c;p*=M,u*=M,f=p*(p+a*u+2*o)+u*(a*p+u+2*l)+h}else u=r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+h;else u=-r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+h;else u<=-d?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+h):u<=d?(p=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+h);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(_c).addScaledVector(Ya,u),f}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,p=t.x-a.x,u=t.y-a.y,f=t.z-a.z,d=e.x-a.x,M=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,x=n.z-a.z,S=Math.abs(l),R=Math.abs(h),v=Math.abs(c),_,w,k,C,G,D,T,L,B,V,U,$;if(S>=R&&S>=v?(k=l,D=p,B=d,$=m,l>=0?(_=h,w=c,C=u,G=f,T=M,L=g,V=y,U=x):(_=c,w=h,C=f,G=u,T=g,L=M,V=x,U=y)):R>=v?(k=h,D=u,B=M,$=y,h>=0?(_=c,w=l,C=f,G=p,T=g,L=d,V=x,U=m):(_=l,w=c,C=p,G=f,T=d,L=g,V=m,U=x)):(k=c,D=f,B=g,$=x,c>=0?(_=l,w=h,C=p,G=u,T=d,L=M,V=m,U=y):(_=h,w=l,C=u,G=p,T=M,L=d,V=y,U=m)),k===0)return null;let O=_/k,W=w/k,Q=1/k,j=C-O*D,et=G-W*D,X=T-O*B,tt=L-W*B,ht=V-O*$,ft=U-W*$,rt=ht*tt-ft*X,Vt=j*ft-et*ht,nt=X*et-tt*j;if(s){if(rt<0||Vt<0||nt<0)return null}else if((rt<0||Vt<0||nt<0)&&(rt>0||Vt>0||nt>0))return null;let H=rt+Vt+nt;if(H===0)return null;let st=Q*(rt*D+Vt*B+nt*$);return(H>0?st<0:st>0)?null:this.at(st/H,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jh=new Ge,Es=new ls,Za=new Xi,Kh=new Z,Ja=new Z,Ka=new Z,ja=new Z,jh=new Z,Qh=new Z,tu=new Z,Qa=new zt,to=new zt,eo=new zt,xc=new qe,no=new qe,eu=new Z,io=new Z,ie=class extends on{constructor(t=new je,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){no.setScalar(0);for(let h=0,c=a.length;h<c;h++){let p=l[h];p!==0&&(xc.fromBufferAttribute(a[h],e),o?no.addScaledVector(xc,p):no.addScaledVector(xc.sub(n),p))}n.add(no)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(Za.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Za,Kh)===null||Es.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,M=u.length;d<M;d++){let g=u[d],m=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=y,R=x;S<R;S+=3){let v=o.getX(S),_=o.getX(S+1),w=o.getX(S+2);s=so(this,m,t,n,h,c,p,v,_,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let g=d,m=M;g<m;g+=3){let y=o.getX(g),x=o.getX(g+1),S=o.getX(g+2);s=so(this,a,t,n,h,c,p,y,x,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,M=u.length;d<M;d++){let g=u[d],m=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=y,R=x;S<R;S+=3){let v=S,_=S+1,w=S+2;s=so(this,m,t,n,h,c,p,v,_,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let g=d,m=M;g<m;g+=3){let y=g,x=g+1,S=g+2;s=so(this,a,t,n,h,c,p,y,x,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Qd(i,t,e,n,s,r,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===_s,o),l===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(io);return h<e.near||h>e.far?null:{distance:h,point:io.clone(),object:i}}function so(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,Ja),i.getVertexAttribute("position",l,Ka),i.getVertexAttribute("position",h,ja);let c=Qd(i,t,e,n,Ja,Ka,ja,eu);if(c){let p=new Z;jr.getBarycoord(eu,Ja,Ka,ja,p),s&&(i.getVertexAttribute("uv",o,Qa),i.getVertexAttribute("uv",l,to),i.getVertexAttribute("uv",h,eo),c.uv=new zt().addScaledVector(Qa,p.x).addScaledVector(to,p.y).addScaledVector(eo,p.z)),r&&(i.getVertexAttribute("uv1",o,Qa),i.getVertexAttribute("uv1",l,to),i.getVertexAttribute("uv1",h,eo),c.uv1=new zt().addScaledVector(Qa,p.x).addScaledVector(to,p.y).addScaledVector(eo,p.z)),a&&(i.getVertexAttribute("normal",o,jh),i.getVertexAttribute("normal",l,Qh),i.getVertexAttribute("normal",h,tu),c.normal=new Z().addScaledVector(jh,p.x).addScaledVector(Qh,p.y).addScaledVector(tu,p.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new Z,materialIndex:0};jr.getNormal(Ja,Ka,ja,u.normal),c.face=u,c.barycoord=p}return c}var Qr=class extends Un{constructor(t=null,e=1,n=1,s,r,a,o,l,h=en,c=en,p,u){super(null,a,o,l,h,c,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends Kn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new Ge,nu=new Ge,ro=[],iu=new Ei,tp=new Ge,zr=new ie,kr=new Xi,Tn=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),iu.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),kr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),nu.multiplyMatrices(n,Qs),zr.matrixWorld=nu,zr.raycast(t,ro);for(let a=0,o=ro.length;a<o;a++){let l=ro[a];l.instanceId=r,l.object=this,e.push(l)}ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(s*this.count),s,this.count,nl,On));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new Xi,ep=new zt(.5,.5),ao=new Z,cs=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],p=r[5],u=r[6],f=r[7],d=r[8],M=r[9],g=r[10],m=r[11],y=r[12],x=r[13],S=r[14],R=r[15];if(s[0].setComponents(h-a,f-c,m-d,R-y).normalize(),s[1].setComponents(h+a,f+c,m+d,R+y).normalize(),s[2].setComponents(h+o,f+p,m+M,R+x).normalize(),s[3].setComponents(h-o,f-p,m-M,R-x).normalize(),n)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(h-l,f-u,m-g,R-S).normalize();else if(s[4].setComponents(h-l,f-u,m-g,R-S).normalize(),e===ai)s[5].setComponents(h+l,f+u,m+g,R+S).normalize();else if(e===rr)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=ep.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},su=new Ge,Io=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(su,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var hs=class extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ru=new Ge,Ac=new ls,oo=new Xi,lo=new Z,Rs=class extends on{constructor(t=new je,e=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;ru.copy(s).invert(),Ac.copy(t.ray).applyMatrix4(ru);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let d=u,M=f;d<M;d++){let g=h.getX(d);lo.fromBufferAttribute(p,g),au(lo,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let d=u,M=f;d<M;d++)lo.fromBufferAttribute(p,d),au(lo,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function au(i,t,e,n,s,r,a){let o=Ac.distanceSqToPoint(i);if(o<e){let l=new Z;Ac.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ta=class extends Un{constructor(t=[],e=Yi,n,s,r,a,o,l,h,c){super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ai=class extends Un{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends Un{constructor(t,e,n=pi,s,r,a,o=en,l=en,h,c=bi,p=1){if(c!==bi&&c!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ea=class extends qi{constructor(t,e=pi,n=Yi,s,r,a=en,o=en,l,h=bi){let c={width:t,height:t,depth:1},p=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,l,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],p=[],u=0,f=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(p,2));function d(M,g,m,y,x,S,R,v,_,w,k){let C=S/_,G=R/w,D=S/2,T=R/2,L=v/2,B=_+1,V=w+1,U=0,$=0,O=new Z;for(let W=0;W<V;W++){let Q=W*G-T;for(let j=0;j<B;j++){let et=j*C-D;O[M]=et*y,O[g]=Q*x,O[m]=L,h.push(O.x,O.y,O.z),O[M]=0,O[g]=0,O[m]=v>0?1:-1,c.push(O.x,O.y,O.z),p.push(j/_),p.push(1-W/w),U+=1}}for(let W=0;W<w;W++)for(let Q=0;Q<_;Q++){let j=u+Q+B*W,et=u+Q+B*(W+1),X=u+(Q+1)+B*(W+1),tt=u+(Q+1)+B*W;l.push(j,et,tt),l.push(et,X,tt),$+=6}o.addGroup(f,$,k),f+=$,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ye=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],p=[],u=[],f=[],d=0,M=[],g=n/2,m=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2));function y(){let S=new Z,R=new Z,v=0,_=(e-t)/n;for(let w=0;w<=r;w++){let k=[],C=w/r,G=C*(e-t)+t;for(let D=0;D<=s;D++){let T=D/s,L=T*l+o,B=Math.sin(L),V=Math.cos(L);R.x=G*B,R.y=-C*n+g,R.z=G*V,p.push(R.x,R.y,R.z),S.set(B,_,V).normalize(),u.push(S.x,S.y,S.z),f.push(T,1-C),k.push(d++)}M.push(k)}for(let w=0;w<s;w++)for(let k=0;k<r;k++){let C=M[k][w],G=M[k+1][w],D=M[k+1][w+1],T=M[k][w+1];(t>0||k!==0)&&(c.push(C,G,T),v+=3),(e>0||k!==r-1)&&(c.push(G,D,T),v+=3)}h.addGroup(m,v,0),m+=v}function x(S){let R=d,v=new zt,_=new Z,w=0,k=S===!0?t:e,C=S===!0?1:-1;for(let D=1;D<=s;D++)p.push(0,g*C,0),u.push(0,C,0),f.push(.5,.5),d++;let G=d;for(let D=0;D<=s;D++){let L=D/s*l+o,B=Math.cos(L),V=Math.sin(L);_.x=k*V,_.y=g*C,_.z=k*B,p.push(_.x,_.y,_.z),u.push(0,C,0),v.x=B*.5+.5,v.y=V*.5*C+.5,f.push(v.x,v.y),d++}for(let D=0;D<s;D++){let T=R+D,L=G+D;S===!0?c.push(L,L+1,T):c.push(L+1,L,T),w+=3}h.addGroup(m,w,S===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fn=class i extends Ye{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Po=class i extends je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new Z,S=new Z,R=new Z;for(let v=0;v<e.length;v+=3)f(e[v+0],x),f(e[v+1],S),f(e[v+2],R),l(x,S,R,y)}function l(y,x,S,R){let v=R+1,_=[];for(let w=0;w<=v;w++){_[w]=[];let k=y.clone().lerp(S,w/v),C=x.clone().lerp(S,w/v),G=v-w;for(let D=0;D<=G;D++)D===0&&w===v?_[w][D]=k:_[w][D]=k.clone().lerp(C,D/G)}for(let w=0;w<v;w++)for(let k=0;k<2*(v-w)-1;k++){let C=Math.floor(k/2);k%2===0?(u(_[w][C+1]),u(_[w+1][C]),u(_[w][C])):(u(_[w][C+1]),u(_[w+1][C+1]),u(_[w+1][C]))}}function h(y){let x=new Z;for(let S=0;S<r.length;S+=3)x.x=r[S+0],x.y=r[S+1],x.z=r[S+2],x.normalize().multiplyScalar(y),r[S+0]=x.x,r[S+1]=x.y,r[S+2]=x.z}function c(){let y=new Z;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let S=g(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;a.push(S,1-R)}d(),p()}function p(){for(let y=0;y<a.length;y+=6){let x=a[y+0],S=a[y+2],R=a[y+4],v=Math.max(x,S,R),_=Math.min(x,S,R);v>.9&&_<.1&&(x<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,x){let S=y*3;x.x=t[S+0],x.y=t[S+1],x.z=t[S+2]}function d(){let y=new Z,x=new Z,S=new Z,R=new Z,v=new zt,_=new zt,w=new zt;for(let k=0,C=0;k<r.length;k+=9,C+=6){y.set(r[k+0],r[k+1],r[k+2]),x.set(r[k+3],r[k+4],r[k+5]),S.set(r[k+6],r[k+7],r[k+8]),v.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),R.copy(y).add(x).add(S).divideScalar(3);let G=g(R);M(v,C+0,y,G),M(_,C+2,x,G),M(w,C+4,S,G)}}function M(y,x,S,R){R<0&&y.x===1&&(a[x]=y.x-1),S.x===0&&S.z===0&&(a[x]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ye("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],u=n[s+1]-c,f=(a-c)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new zt:new Z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],a=[],o=new Z,l=new Ge;for(let f=0;f<=t;f++){let d=f/t;s[f]=this.getTangentAt(d,new Z)}r[0]=new Z,a[0]=new Z;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),p<=h&&(h=p,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,d))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],f*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,f=h-this.aY;l=u*c-f*p+this.aX,h=u*p+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lo=class extends pr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,p){let u=(a-r)/h-(o-r)/(h+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+p)+(l-o)/p;u*=c,f*=c,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ou=new Z,lu=new Z,yc=new lh,vc=new lh,Mc=new lh,mr=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(lu.subVectors(s[0],s[1]).add(s[0]),h=lu);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=ou),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(h.distanceToSquared(p),f),M=Math.pow(p.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(c),f);M<1e-4&&(M=1),d<1e-4&&(d=M),g<1e-4&&(g=M),yc.initNonuniformCatmullRom(h.x,p.x,u.x,c.x,d,M,g),vc.initNonuniformCatmullRom(h.y,p.y,u.y,c.y,d,M,g),Mc.initNonuniformCatmullRom(h.z,p.z,u.z,c.z,d,M,g)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(h.x,p.x,u.x,c.x,this.tension),vc.initCatmullRom(h.y,p.y,u.y,c.y,this.tension),Mc.initCatmullRom(h.z,p.z,u.z,c.z,this.tension));return n.set(yc.calc(l),vc.calc(l),Mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function np(i,t){let e=1-i;return e*e*t}function ip(i,t){return 2*(1-i)*i*t}function sp(i,t){return i*i*t}function Wr(i,t,e,n){return np(i,t)+ip(i,e)+sp(i,n)}function rp(i,t){let e=1-i;return e*e*e*t}function ap(i,t){let e=1-i;return 3*e*e*i*t}function op(i,t){return 3*(1-i)*i*i*t}function lp(i,t){return i*i*i*t}function Xr(i,t,e,n,s){return rp(i,t)+ap(i,e)+op(i,n)+lp(i,s)}var ia=class extends ti{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends ti{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y),Xr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends ti{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends ti{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends ti{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends ti{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y),Wr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(cu(o,l.x,h.x,c.x,p.x),cu(o,l.y,h.y,c.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},Rc=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:mr,CubicBezierCurve:ia,CubicBezierCurve3:Do,EllipseCurve:pr,LineCurve:sa,LineCurve3:No,QuadraticBezierCurve:ra,QuadraticBezierCurve3:aa,SplineCurve:oa}),Uo=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Rc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Cs=class extends Uo{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ra(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ia(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new pr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gr=class extends Cs{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Cs().fromJSON(s))}return this}};function cp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=pp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let c=o,p=l;for(let u=e;u<s;u+=e){let f=i[u],d=i[u+1];f<o&&(o=f),d<l&&(l=d),f>c&&(c=f),d>p&&(p=d)}h=Math.max(c-o,p-l),h=h!==0?32767/h:0}return la(r,a,e,o,l,h,0),a}function cf(i,t,e,n,s){let r;if(s===Ep(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hu(a/n|0,i[a],i[a+1],r);return r&&_r(r,r.next)&&(ha(r),r=r.next),r}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_r(e,e.next)||tn(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function la(i,t,e,n,s,r,a){if(!i)return;!a&&r&&yp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?up(i,n,s,r):hp(i)){t.push(l.i,i.i,h.i),ha(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=fp(Is(i),t),la(i,t,e,n,s,r,2)):a===2&&dp(i,t,e,n,s,r):la(Is(i),t,e,n,s,r,1);break}}}function hp(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=Math.min(s,r,a),p=Math.min(o,l,h),u=Math.max(s,r,a),f=Math.max(o,l,h),d=n.next;for(;d!==t;){if(d.x>=c&&d.x<=u&&d.y>=p&&d.y<=f&&Gr(s,o,r,l,a,h,d.x,d.y)&&tn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function up(i,t,e,n){let s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,p=r.y,u=a.y,f=Math.min(o,l,h),d=Math.min(c,p,u),M=Math.max(o,l,h),g=Math.max(c,p,u),m=Cc(f,d,t,e,n),y=Cc(M,g,t,e,n),x=i.prevZ,S=i.nextZ;for(;x&&x.z>=m&&S&&S.z<=y;){if(x.x>=f&&x.x<=M&&x.y>=d&&x.y<=g&&x!==s&&x!==a&&Gr(o,c,l,p,h,u,x.x,x.y)&&tn(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=f&&S.x<=M&&S.y>=d&&S.y<=g&&S!==s&&S!==a&&Gr(o,c,l,p,h,u,S.x,S.y)&&tn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=M&&x.y>=d&&x.y<=g&&x!==s&&x!==a&&Gr(o,c,l,p,h,u,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=M&&S.y>=d&&S.y<=g&&S!==s&&S!==a&&Gr(o,c,l,p,h,u,S.x,S.y)&&tn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function fp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_r(n,s)&&uf(n,e,e.next,s)&&ca(n,s)&&ca(s,n)&&(t.push(n.i,e.i,s.i),ha(e),ha(e.next),e=i=s),e=e.next}while(e!==i);return Is(e)}function dp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sp(a,o)){let l=ff(a,o);a=Is(a,a.next),l=Is(l,l.next),la(a,t,e,n,s,r,0),la(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function pp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=cf(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(Mp(h))}s.sort(mp);for(let r=0;r<s.length;r++)e=gp(s[r],e);return e}function mp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gp(i,t){let e=_p(i,t);if(!e)return t;let n=ff(e,i);return Is(n,n.next),Is(e,e.next)}function _p(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(_r(i,e))return e;do{if(_r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hf(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);ca(e,i)&&(p<c||p===c&&(e.x>a.x||e.x===a.x&&xp(a,e)))&&(a=e,c=p)}e=e.next}while(e!==o);return a}function xp(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function yp(i,t,e,n){let s=i;do s.z===0&&(s.z=Cc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vp(s)}function vp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Cc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Mp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Gr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&hf(i,t,e,n,s,r,a,o)}function Sp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bp(i,t)&&(ca(i,t)&&ca(t,i)&&wp(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||_r(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _r(i,t){return i.x===t.x&&i.y===t.y}function uf(i,t,e,n){let s=ho(tn(i,t,e)),r=ho(tn(i,t,n)),a=ho(tn(e,n,i)),o=ho(tn(e,n,t));return!!(s!==r&&a!==o||s===0&&co(i,e,t)||r===0&&co(i,n,t)||a===0&&co(e,i,n)||o===0&&co(e,t,n))}function co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ho(i){return i>0?1:i<0?-1:0}function bp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ca(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function wp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ff(i,t){let e=Ic(i.i,i.x,i.y),n=Ic(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hu(i,t,e,n){let s=Ic(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ic(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ep(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Pc=class{static triangulate(t,e,n=2){return cp(t,e,n)}},as=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];uu(t),fu(n,t);let a=t.length;e.forEach(uu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,fu(n,e[l]);let o=Pc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ri=class i extends Po{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var An=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,p=t/o,u=e/l,f=[],d=[],M=[],g=[];for(let m=0;m<c;m++){let y=m*u-a;for(let x=0;x<h;x++){let S=x*p-r;d.push(S,-y,0),M.push(0,0,1),g.push(x/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let x=y+h*m,S=y+h*(m+1),R=y+1+h*(m+1),v=y+1+h*m;f.push(x,S,v),f.push(S,R,v)}this.setIndex(f),this.setAttribute("position",new Me(d,3)),this.setAttribute("normal",new Me(M,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ua=class i extends je{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],c=[],p=t,u=(e-t)/s,f=new Z,d=new zt;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=p*Math.cos(m),f.y=p*Math.sin(m),l.push(f.x,f.y,f.z),h.push(0,0,1),d.x=(f.x/e+1)/2,d.y=(f.y/e+1)/2,c.push(d.x,d.y)}p+=u}for(let M=0;M<s;M++){let g=M*(n+1);for(let m=0;m<n;m++){let y=m+g,x=y,S=y+n+1,R=y+n+2,v=y+1;o.push(x,S,v),o.push(S,R,v)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},fa=class i extends je{constructor(t=new gr([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(r,3)),this.setAttribute("uv",new Me(a,2));function h(c){let p=s.length/3,u=c.extractPoints(e),f=u.shape,d=u.holes;as.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=d.length;g<m;g++){let y=d[g];as.isClockWise(y)===!0&&(d[g]=y.reverse())}let M=as.triangulateShape(f,d);for(let g=0,m=d.length;g<m;g++){let y=d[g];f=f.concat(y)}for(let g=0,m=f.length;g<m;g++){let y=f[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,m=M.length;g<m;g++){let y=M[g],x=y[0]+p,S=y[1]+p,R=y[2]+p;n.push(x,S,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Tp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Tp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var us=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],p=new Z,u=new Z,f=[],d=[],M=[],g=[];for(let m=0;m<=n;m++){let y=[],x=m/n,S=a+x*o,R=t*Math.cos(S),v=Math.sqrt(t*t-R*R),_=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let k=w/e,C=s+k*r;p.x=-v*Math.cos(C),p.y=R,p.z=v*Math.sin(C),d.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),g.push(k+_,1-x),y.push(h++)}c.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let x=c[m][y+1],S=c[m][y],R=c[m+1][y],v=c[m+1][y+1];(m!==0||a>0)&&f.push(x,S,v),(m!==n-1||l<Math.PI)&&f.push(S,R,v)}this.setIndex(f),this.setAttribute("position",new Me(d,3)),this.setAttribute("normal",new Me(M,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xr=class i extends je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],p=[],u=new Z,f=new Z,d=new Z;for(let M=0;M<=n;M++){let g=a+M/n*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),h.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),p.push(m/s),p.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=s;g++){let m=(s+1)*M+g-1,y=(s+1)*(M-1)+g-1,x=(s+1)*(M-1)+g,S=(s+1)*M+g;l.push(m,y,S),l.push(y,x,S)}this.setIndex(l),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var da=class i extends je{constructor(t=new aa(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Z,l=new Z,h=new zt,c=new Z,p=[],u=[],f=[],d=[];M(),this.setIndex(d),this.setAttribute("position",new Me(p,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2));function M(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),y(),m()}function g(x){c=t.getPointAt(x/e,c);let S=a.normals[x],R=a.binormals[x];for(let v=0;v<=s;v++){let _=v/s*Math.PI*2,w=Math.sin(_),k=-Math.cos(_);l.x=k*S.x+w*R.x,l.y=k*S.y+w*R.y,l.z=k*S.z+w*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,p.push(o.x,o.y,o.z)}}function m(){for(let x=1;x<=e;x++)for(let S=1;S<=s;S++){let R=(s+1)*(x-1)+(S-1),v=(s+1)*x+(S-1),_=(s+1)*x+S,w=(s+1)*(x-1)+S;d.push(R,v,w),d.push(v,_,w)}}function y(){for(let x=0;x<=e;x++)for(let S=0;S<=s;S++)h.x=x/e,h.y=S/s,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Rc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(du(s))s.isRenderTargetTexture?(ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(du(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ap(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ch(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var df={clone:Os,merge:Rn},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fo=class extends Ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pa=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dn=class extends Ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Ko,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oo=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bo=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,o=2*e-n;break;case Tc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:a=t,l=2*n-e;break;case Tc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),M=d*d,g=M*d,m=-u*g+2*u*M-u*d,y=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*d+1,x=(-1-f)*g+(1.5+f)*M+.5*d,S=f*g-f*M;for(let R=0;R!==o;++R)r[R]=m*a[c+R]+y*a[h+R]+x*a[l+R]+S*a[p+R];return r}},ko=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),p=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*p+a[l+u]*c;return r}},Go=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vo=class extends fs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,p=this.outTangents;if(!c||!p){let d=(n-e)/(s-e),M=1-d;for(let g=0;g!==o;++g)r[g]=a[h+g]*M+a[l+g]*d;return r}let u=o*2,f=t-1;for(let d=0;d!==o;++d){let M=a[h+d],g=a[l+d],m=f*u+d*2,y=p[m],x=p[m+1],S=t*u+d*2,R=c[S],v=c[S+1],_=Pp(n,e,y,R,s);r[d]=pf(_,M,x,v,g)}return r}};function pf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ip(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=pf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ip(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),uo(t.settings)&&(n.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case go:e=this.InterpolantFactoryMethodSmooth;break;case bc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ye("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;uo(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;uo(this.settings)&&(mu(this.settings.inTangents,t),mu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){xe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){xe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&vd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){xe("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===go,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,f=p+n;for(let d=0;d!==n;++d){let M=e[p+d];if(M!==e[u+d]||M!==e[f+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[p+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=To;var ds=class extends ei{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=qr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="color";var Wo=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="number";var Xo=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)jn.slerpFlat(r,0,a,h-o,a,h,l);return r}},ma=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends ei{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=qr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};qo.prototype.ValueTypeName="vector";var Yo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return h.push(c,p),this},this.removeHandler=function(c){let p=h.indexOf(c);return p!==-1&&h.splice(p,2),this},this.getHandler=function(c){for(let p=0,u=h.length;p<u;p+=2){let f=h[p],d=h[p+1];if(f.global&&(f.lastIndex=0),f.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new Yo,$o=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},_a=class extends ga{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sc=new Ge,gu=new Z,_u=new Z,Zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(gu),_u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_u),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Sc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fo=new Z,po=new jn,vi=new Z,xa=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fo,po,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fo,po,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new Z,xu=new zt,yu=new zt,Dn=class extends xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,xu,yu),e.subVectors(yu,xu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ya=class extends xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lc=class extends Zo{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Lc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var er=-90,nr=1,yr=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new Dn(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new Dn(er,nr,t,e);a.layers=this.layers,this.add(a);let o=new Dn(er,nr,t,e);o.layers=this.layers,this.add(o);let l=new Dn(er,nr,t,e);l.layers=this.layers,this.add(l);let h=new Dn(er,nr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(p,u,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Jo=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hh="\\[\\]\\.:\\/",Lp=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",Dp="[^"+hh.replace("\\.","")+"]",Np=/((?:WC+[\/:])*)/.source.replace("WC",uh),Up=/(WCOD+)?/.source.replace("WCOD",Dp),Fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),Op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),Bp=new RegExp("^"+Np+Up+Fp+Op+"$"),zp=["material","materials","bones","map"],mo=["__proto__","constructor","prototype"],Dc=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lp,"")}static parseTrackName(t){let e=Bp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(mo.includes(n)||mo.includes(e.objectIndex)||mo.includes(s)||mo.includes(r)){xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;xe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Dc;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ox=new Float32Array(1);var vu=new Ge,Ma=class{constructor(t,e,n=0,s=1/0){this.ray=new ls(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):xe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vu),this}intersectObject(t,e=!0,n=[]){return Nc(t,this,n,e),n.sort(Mu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nc(t[s],this,n,e);return n.sort(Mu),n}};function Mu(i,t){return i.distance-t.distance}function Nc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nc(r[a],t,e,!0)}}var vr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Uc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Sa=class extends di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function fh(i,t,e,n){let s=kp(n);switch(e){case Qc:return i*t;case nl:return i*t/s.components*s.byteLength;case il:return i*t/s.components*s.byteLength;case ys:return i*t*2/s.components*s.byteLength;case sl:return i*t*2/s.components*s.byteLength;case th:return i*t*3/s.components*s.byteLength;case gi:return i*t*4/s.components*s.byteLength;case rl:return i*t*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(t,8)/4;case al:case ll:return Math.max(i,8)*Math.max(t,8)/2;case hl:case ul:case dl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:case Ia:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pa:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kp(i){switch(i){case Vn:case Zc:return{byteLength:1,components:1};case br:case Jc:case mi:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case pi:case Qo:case On:return{byteLength:4,components:1};case Kc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Of(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yp(i){let t=new WeakMap;function e(l,h){let c=l.array,p=l.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,p),l.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,c){let p=h.array,u=h.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,p);else{u.sort(s);let f=0;for(let d=1;d<u.length;d++){let M=u[f],g=u[d];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,M=u.length;d<M;d++){let g=u[d];i.bufferSubData(c,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var $p=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,om=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zm=`#ifdef USE_ANISOTROPY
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
#endif`,km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wm=`PhysicalMaterial material;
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
#endif`,Xm=`uniform sampler2D dfgLUT;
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
}`,qm=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i0=`#if defined( USE_POINTS_UV )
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
#endif`,s0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o0=`#if defined( USE_MORPHCOLORS )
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
#endif`,l0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`#ifdef USE_MORPHTARGETS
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
#endif`,h0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,g0=`#ifdef USE_NORMALMAP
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L0=`float getShadowMask() {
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
}`,D0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,U0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,J0=`uniform float backgroundBlurriness;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`#include <common>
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
}`,tg=`#if DEPTH_PACKING == 3200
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
}`,eg=`#define DISTANCE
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
}`,ng=`#define DISTANCE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`uniform float scale;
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#define LAMBERT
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
}`,hg=`#define LAMBERT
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
}`,ug=`#define MATCAP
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
}`,fg=`#define MATCAP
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
}`,dg=`#define NORMAL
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
}`,pg=`#define NORMAL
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
}`,mg=`#define PHONG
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
}`,gg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,xg=`#define STANDARD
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
}`,yg=`#define TOON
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
}`,vg=`#define TOON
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
}`,Mg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,wg=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:$p,alphahash_pars_fragment:Zp,alphamap_fragment:Jp,alphamap_pars_fragment:Kp,alphatest_fragment:jp,alphatest_pars_fragment:Qp,aomap_fragment:tm,aomap_pars_fragment:em,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:am,iridescence_fragment:om,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:um,clipping_planes_vertex:fm,color_fragment:dm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:_m,defaultnormal_vertex:xm,displacementmap_pars_vertex:ym,displacementmap_vertex:vm,emissivemap_fragment:Mm,emissivemap_pars_fragment:Sm,colorspace_fragment:bm,colorspace_pars_fragment:wm,envmap_fragment:Em,envmap_common_pars_fragment:Tm,envmap_pars_fragment:Am,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:zm,envmap_vertex:Cm,fog_vertex:Im,fog_pars_vertex:Pm,fog_fragment:Lm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Um,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Om,lights_pars_begin:Bm,lights_toon_fragment:km,lights_toon_pars_fragment:Gm,lights_phong_fragment:Vm,lights_phong_pars_fragment:Hm,lights_physical_fragment:Wm,lights_physical_pars_fragment:Xm,lights_fragment_begin:qm,lights_fragment_maps:Ym,lights_fragment_end:$m,lightprobes_pars_fragment:Zm,logdepthbuf_fragment:Jm,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:Qm,map_fragment:t0,map_pars_fragment:e0,map_particle_fragment:n0,map_particle_pars_fragment:i0,metalnessmap_fragment:s0,metalnessmap_pars_fragment:r0,morphinstance_vertex:a0,morphcolor_vertex:o0,morphnormal_vertex:l0,morphtarget_pars_vertex:c0,morphtarget_vertex:h0,normal_fragment_begin:u0,normal_fragment_maps:f0,normal_pars_fragment:d0,normal_pars_vertex:p0,normal_vertex:m0,normalmap_pars_fragment:g0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:x0,clearcoat_pars_fragment:y0,iridescence_pars_fragment:v0,opaque_fragment:M0,packing:S0,premultiplied_alpha_fragment:b0,project_vertex:w0,dithering_fragment:E0,dithering_pars_fragment:T0,roughnessmap_fragment:A0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:C0,shadowmap_pars_vertex:I0,shadowmap_vertex:P0,shadowmask_pars_fragment:L0,skinbase_vertex:D0,skinning_pars_vertex:N0,skinning_vertex:U0,skinnormal_vertex:F0,specularmap_fragment:O0,specularmap_pars_fragment:B0,tonemapping_fragment:z0,tonemapping_pars_fragment:k0,transmission_fragment:G0,transmission_pars_fragment:V0,uv_pars_fragment:H0,uv_pars_vertex:W0,uv_vertex:X0,worldpos_vertex:q0,background_vert:Y0,background_frag:$0,backgroundCube_vert:Z0,backgroundCube_frag:J0,cube_vert:K0,cube_frag:j0,depth_vert:Q0,depth_frag:tg,distance_vert:eg,distance_frag:ng,equirect_vert:ig,equirect_frag:sg,linedashed_vert:rg,linedashed_frag:ag,meshbasic_vert:og,meshbasic_frag:lg,meshlambert_vert:cg,meshlambert_frag:hg,meshmatcap_vert:ug,meshmatcap_frag:fg,meshnormal_vert:dg,meshnormal_frag:pg,meshphong_vert:mg,meshphong_frag:gg,meshphysical_vert:_g,meshphysical_frag:xg,meshtoon_vert:yg,meshtoon_frag:vg,points_vert:Mg,points_frag:Sg,shadow_vert:bg,shadow_frag:wg,sprite_vert:Eg,sprite_frag:Tg},Fa=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Ls});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===Ns&&(e.minFilter=Nn),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new ie(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yi||t.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kl(i,t,e){return new Fa(i,{minFilter:Ns,generateMipmaps:t,type:mi,colorSpace:Yr,depthBuffer:e})}function Tr(i,t,e){return new Ci({name:i,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:e,side:_n,blending:Ls,depthTest:!1,depthWrite:!1})}function gf(i){return Tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(i){return Tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ag=256,xf=256,Rg=512,mh=class{constructor(t){this._cubeMapGenerator=new zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Da(6/r),16),Ag),o=Math.min(2*a,xf),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=kl(a,!1,!1),n.texture.minFilter=Nn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Cg());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yi||t.mapping===xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Da(s),xf),Rg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Cg(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Kt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},Ni={basic:{uniforms:Rn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Rn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Rn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Rn([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Rn([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new re(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Rn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Rn([Kt.points,Kt.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Rn([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Rn([Kt.common,Kt.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Rn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Rn([Kt.sprite,Kt.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:Rn([Kt.common,Kt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:Rn([Kt.lights,Kt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Ni.physical={uniforms:Rn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Ol={r:0,b:0,g:0},Ig=new Ge,Bf=new be;Bf.set(-1,0,0,0,1,0,0,0,1);function Pg(i,t,e,n,s,r){let a=new re(0),o=s===!0?0:1,l,h,c=null,p=0,u=null,f=new WeakMap,d=null;function M(R){let v=R.isScene===!0?R.background:null;if(v&&v.isTexture){let _=v.mapping;(_===Yi||_===xs||_===wa||_===Ea)&&R.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(R):v=t.get(v)}return v}function g(R){let v=R.background,_=f.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(R,_));let w=R.backgroundBlurriness;if(_.texture!==v||_.version!==v.pmremVersion||_.blurriness!==w){let k=v.image;if(!(k&&(v.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;d===null&&(d=new mh(i)),_.renderTarget=d.fromTexture(v,w,_.renderTarget),_.texture!==v&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),v.addEventListener("dispose",_.onTextureDispose),_.texture=v),_.version=v.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function m(R){let v=!1,_=M(R);_===null?x(a,o):_&&_.isColor&&(x(_,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,v){let _=M(v);_&&_.isCubeTexture?(h===void 0&&(h=new ie(new Mn(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:Os(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,k,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Bf),h.material.toneMapped=Ne.getTransfer(_.colorSpace)!==ke,(c!==_||p!==_.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,c=_,p=_.version,u=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ie(new An(2,2),new Ci({name:"BackgroundMaterial",uniforms:Os(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(_.colorSpace)!==ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||p!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=_,p=_.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function x(R,v){R.getRGB(Ol,ch(i)),e.buffers.color.setClear(Ol.r,Ol.g,Ol.b,v,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(R,v=1){a.set(R),o=v,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,x(a,o)},render:m,addToRenderList:y,dispose:S}}function Lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(G,D,T,L,B){let V=!1,U=p(G,L,T,D);r!==U&&(r=U,h(r.object)),V=f(G,L,T,B),V&&d(G,L,T,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(G,D,T,L),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function h(G){return i.bindVertexArray(G)}function c(G){return i.deleteVertexArray(G)}function p(G,D,T,L){let B=L.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let U=G.isInstancedMesh===!0?G.id:0,$=V[U];$===void 0&&($={},V[U]=$);let O=$[T.id];O===void 0&&(O={},$[T.id]=O);let W=O[B];return W===void 0&&(W=u(l()),O[B]=W),W}function u(G){let D=[],T=[],L=[];for(let B=0;B<e;B++)D[B]=0,T[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:T,attributeDivisors:L,object:G,attributes:{},index:null}}function f(G,D,T,L){let B=r.attributes,V=D.attributes,U=0,$=T.getAttributes();for(let O in $)if($[O].location>=0){let Q=B[O],j=V[O];if(j===void 0&&(O==="instanceMatrix"&&G.instanceMatrix&&(j=G.instanceMatrix),O==="instanceColor"&&G.instanceColor&&(j=G.instanceColor)),Q===void 0||Q.attribute!==j||j&&Q.data!==j.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function d(G,D,T,L){let B={},V=D.attributes,U=0,$=T.getAttributes();for(let O in $)if($[O].location>=0){let Q=V[O];Q===void 0&&(O==="instanceMatrix"&&G.instanceMatrix&&(Q=G.instanceMatrix),O==="instanceColor"&&G.instanceColor&&(Q=G.instanceColor));let j={};j.attribute=Q,Q&&Q.data&&(j.data=Q.data),B[O]=j,U++}r.attributes=B,r.attributesNum=U,r.index=L}function M(){let G=r.newAttributes;for(let D=0,T=G.length;D<T;D++)G[D]=0}function g(G){m(G,0)}function m(G,D){let T=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;T[G]=1,L[G]===0&&(i.enableVertexAttribArray(G),L[G]=1),B[G]!==D&&(i.vertexAttribDivisor(G,D),B[G]=D)}function y(){let G=r.newAttributes,D=r.enabledAttributes;for(let T=0,L=D.length;T<L;T++)D[T]!==G[T]&&(i.disableVertexAttribArray(T),D[T]=0)}function x(G,D,T,L,B,V,U){U===!0?i.vertexAttribIPointer(G,D,T,B,V):i.vertexAttribPointer(G,D,T,L,B,V)}function S(G,D,T,L){M();let B=L.attributes,V=T.getAttributes(),U=D.defaultAttributeValues;for(let $ in V){let O=V[$];if(O.location>=0){let W=B[$];if(W===void 0&&($==="instanceMatrix"&&G.instanceMatrix&&(W=G.instanceMatrix),$==="instanceColor"&&G.instanceColor&&(W=G.instanceColor)),W!==void 0){let Q=W.normalized,j=W.itemSize,et=t.get(W);if(et===void 0)continue;let X=et.buffer,tt=et.type,ht=et.bytesPerElement,ft=tt===i.INT||tt===i.UNSIGNED_INT||W.gpuType===Qo;if(W.isInterleavedBufferAttribute){let rt=W.data,Vt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,nt=W.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let H=0;H<O.locationSize;H++)m(O.location+H,rt.meshPerAttribute);G.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let H=0;H<O.locationSize;H++)g(O.location+H);i.bindBuffer(i.ARRAY_BUFFER,X);for(let H=0;H<O.locationSize;H++)x(O.location+H,j/O.locationSize,tt,Q,Vt*ht,(nt+j/O.locationSize*H)*ht,ft)}else{if(W.isInstancedBufferAttribute){for(let rt=0;rt<O.locationSize;rt++)m(O.location+rt,W.meshPerAttribute);G.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let rt=0;rt<O.locationSize;rt++)g(O.location+rt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let rt=0;rt<O.locationSize;rt++)x(O.location+rt,j/O.locationSize,tt,Q,j*ht,j/O.locationSize*rt*ht,ft)}}else if(U!==void 0){let Q=U[$];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(O.location,Q);break;case 3:i.vertexAttrib3fv(O.location,Q);break;case 4:i.vertexAttrib4fv(O.location,Q);break;default:i.vertexAttrib1fv(O.location,Q)}}}}y()}function R(){k();for(let G in n){let D=n[G];for(let T in D){let L=D[T];for(let B in L){let V=L[B];for(let U in V)c(V[U].object),delete V[U];delete L[B]}}delete n[G]}}function v(G){if(n[G.id]===void 0)return;let D=n[G.id];for(let T in D){let L=D[T];for(let B in L){let V=L[B];for(let U in V)c(V[U].object),delete V[U];delete L[B]}}delete n[G.id]}function _(G){for(let D in n){let T=n[D];for(let L in T){let B=T[L];if(B[G.id]===void 0)continue;let V=B[G.id];for(let U in V)c(V[U].object),delete V[U];delete B[G.id]}}}function w(G){for(let D in n){let T=n[D],L=G.isInstancedMesh===!0?G.id:0,B=T[L];if(B!==void 0){for(let V in B){let U=B[V];for(let $ in U)c(U[$].object),delete U[$];delete B[V]}delete T[L],Object.keys(T).length===0&&delete n[D]}}}function k(){C(),a=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function Dg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let u=0;for(let f=0;f<c;f++)u+=h[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==gi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Vn&&_!==On&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(ye("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:d,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:S,maxSamples:R,samples:v}}function Ug(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Jn,o=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||n!==0||s;return s=u,n=p.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=c(p,u,0)},this.setState=function(p,u,f){let d=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,m=i.get(p);if(!s||d===null||d.length===0||r&&!g)r?c(null):h();else{let y=r?0:n,x=y*4,S=m.clippingState||null;l.value=S,S=c(d,u,x,f);for(let R=0;R!==x;++R)S[R]=e[R];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(p,u,f,d){let M=p!==null?p.length:0,g=null;if(M!==0){if(g=l.value,d!==!0||g===null){let m=f+M*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,S=f;x!==M;++x,S+=4)a.copy(p[x]).applyMatrix4(y,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var yf=256,Fg=3,Og=20,zf=256,kf=16,Bg=3,zg=new Z,kg=new re,Er=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=zg}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(kg));let g=new yr(n,s,c);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=d,t.background=M,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yf,Da(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===xs?this._setSize(t.image.length===0?yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kl(t,!1,!1),n=Math.log2(t)-Fg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gg(),this._integrationMaterial=Vg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Bg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Gg(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Vg(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function Hg(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Og}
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
	`)}function Wg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===wa||f===Ea)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let M=new Fa(d.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",h),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,d=f===wa||f===Ea,M=f===Yi||f===xs;if(d||M){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Er(i)),g=d?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return d&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new Er(i)),g=d?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",c),g.texture):null}}}return u}function o(u,f){return f===wa?u.mapping=Yi:f===Ea&&(u.mapping=xs),u}function l(u){let f=0,d=6;for(let M=0;M<d;M++)u[M]!==void 0&&f++;return f===d}function h(u){let f=u.target;f.removeEventListener("dispose",h);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Xg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Si("WebGLRenderer: "+n+" extension not supported."),s}}}function qg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let M=r.get(d);M&&(t.remove(M),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function h(d,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function c(d){let M=d.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function p(d){let M=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let y=M!==null?M.count:g.count-1,x=g.count>=65535?fr:ur,S=new x(Math.ceil(y/3)*6,1),R=S.array;if(M!==null){let _=M.array;m=M.version;for(let w=0,k=0;w<y;w+=3){let C=_[w+0],G=_[w+1],D=_[w+2];R[k++]=C,R[k++]=G,R[k++]=G,R[k++]=D,R[k++]=D,R[k++]=C}}else{m=g.version;for(let _=0,w=0;_<y;_+=3){let k=_+0,C=_+1,G=_+2;R[w++]=k,R[w++]=C,R[w++]=C,R[w++]=G,R[w++]=G,R[w++]=k}}S.version=m;let v=r.get(d);v&&t.remove(v),r.set(d,S)}function u(d){let M=r.get(d);if(M){let g=d.index;g!==null&&M.version<g.version&&p(d)}else p(d);return r.get(d)}function f(){for(let d in s){let M=s[d].deref();M!==void 0&&l(M)}}return{get:h,update:c,getWireframeAttribute:u,dispose:f}}function Yg(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function h(p,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,p*a,f),e.update(u,n,f))}function c(p,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,f);let M=0;for(let g=0;g<f;g++)M+=u[g];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function $g(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zg(i,t,e){let n=new WeakMap,s=new qe;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==p){let k=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;f===!0&&(x=1),d===!0&&(x=2),M===!0&&(x=3);let S=o.attributes.position.count*x,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let v=new Float32Array(S*R*4*p),_=new Jr(v,S,R,p);_.type=On,_.needsUpdate=!0;let w=x*4;for(let C=0;C<p;C++){let G=g[C],D=m[C],T=y[C],L=S*R*4*C;for(let B=0;B<G.count;B++){let V=B*w;f===!0&&(s.fromBufferAttribute(G,B),v[L+V+0]=s.x,v[L+V+1]=s.y,v[L+V+2]=s.z,v[L+V+3]=0),d===!0&&(s.fromBufferAttribute(D,B),v[L+V+4]=s.x,v[L+V+5]=s.y,v[L+V+6]=s.z,v[L+V+7]=0),M===!0&&(s.fromBufferAttribute(T,B),v[L+V+8]=s.x,v[L+V+9]=s.y,v[L+V+10]=s.z,v[L+V+11]=T.itemSize===4?s.w:1)}}u={count:p,texture:_,size:new zt(S,R)},n.set(o,u),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<h.length;M++)f+=h[M];let d=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Jg(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,p=h.geometry,u=t.get(h,p);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var Kg={[Gc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[ba]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function jg(i,t,e,n,s,r){let a=new Qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new je;c.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Me([0,2,0,0,2,0],2));let p=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ie(c,p),f=new ya(-1,1,1,-1,0,1),d=null,M=null,g=!1,m,y=null,x=[],S=!1,R=performance.now();this.setSize=function(v,_){a.setSize(v,_),o!==null&&o.setSize(v,_),l!==null&&l.setSize(v,_);for(let w=0;w<x.length;w++){let k=x[w];k.setSize&&k.setSize(v,_)}},this.setEffects=function(v){x=v,S=x.length>0&&x[0].isRenderPass===!0;let _=a.width,w=a.height;x.length>0&&o===null&&(o=new Qn(_,w,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(_,w,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&x.some(C=>C.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&h===null&&(h=new qi(_,w),r===!0&&(h.format=Li,h.type=Us)),a.dispose(),a.depthTexture=k?h:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let C=0;C<x.length;C++){let G=x[C];G.setSize&&G.setSize(_,w),k&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(h)}},this.begin=function(v,_){if(g||v.toneMapping===Pi&&x.length===0)return!1;if(y=_,_!==null){let w=_.width,k=_.height;(a.width!==w||a.height!==k)&&this.setSize(w,k)}return S===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Pi,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=m,g=!0;let _=performance.now(),w=(_-R)/1e3;R=_;let k=a,C=o;for(let G=0;G<x.length;G++){let D=x[G];D.enabled!==!1&&(D.render(v,C,k,w),D.needsSwap!==!1&&(k=C,C=C===o?l:o))}if(d!==v.outputColorSpace||M!==v.toneMapping){d=v.outputColorSpace,M=v.toneMapping,p.defines={},Ne.getTransfer(d)===ke&&(p.defines.SRGB_TRANSFER="");let G=Kg[M];G&&(p.defines[G]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=k.texture,v.setRenderTarget(y),v.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),p.dispose()}}var Gf=new Un,Vf=new qi(1,1),Hf=new ea(1),Wf=new Jr,Xf=new Co,qf=new ta,vf=[],Mf=[],Sf=new Float32Array(16),bf=new Float32Array(9),wf=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vl(i,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;wf.set(n),i.uniformMatrix2fv(this.addr,!1,wf),yn(e,n)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),yn(e,n)}}function r_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;Sf.set(n),i.uniformMatrix4fv(this.addr,!1,Sf),yn(e,n)}}function a_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function h_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function Hl(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Hl(Vf):r=Gf,e.setTexture2D(t||r,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xf,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Hl(Hf):r=qf,e.setTextureCube(t||r,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wf,s)}function x_(i){switch(i){case 5126:return Qg;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}function y_(i,t){i.uniform1fv(this.addr,t)}function v_(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function M_(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function S_(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function b_(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w_(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function E_(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function T_(i,t){i.uniform1iv(this.addr,t)}function A_(i,t){i.uniform2iv(this.addr,t)}function R_(i,t){i.uniform3iv(this.addr,t)}function C_(i,t){i.uniform4iv(this.addr,t)}function I_(i,t){i.uniform1uiv(this.addr,t)}function P_(i,t){i.uniform2uiv(this.addr,t)}function L_(i,t){i.uniform3uiv(this.addr,t)}function D_(i,t){i.uniform4uiv(this.addr,t)}function N_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Hl(Vf):a=Gf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function U_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xf,r[a])}function F_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Hl(Hf):a=qf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function O_(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wf,r[a])}function B_(i){switch(i){case 5126:return y_;case 35664:return v_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return w_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}var gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x_(e.type)}},_h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B_(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function Ef(i,t){i.seq.push(t),i.map[t.id]=t}function z_(i,t,e){let n=i.name,s=n.length;for(dh.lastIndex=0;;){let r=dh.exec(n),a=dh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Ef(e,h===void 0?new gh(o,i,t):new _h(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new xh(o),Ef(e,p)),e=p}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);z_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var k_=37297,G_=0;function V_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Af=new be;function H_(i){Ne._getMatrix(Af,Ne.workingColorSpace,i);let t=`mat3( ${Af.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return ye("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+V_(i.getShaderSource(t),o)}else return r}function W_(i,t){let e=H_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X_={[Gc]:"Linear",[Vc]:"Reinhard",[Hc]:"Cineon",[ba]:"ACESFilmic",[Xc]:"AgX",[qc]:"Neutral",[Wc]:"Custom"};function q_(i,t){let e=X_[t];return e===void 0?(ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bl=new Z;function Y_(){Ne.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),t=Bl.y.toFixed(4),e=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function Z_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function J_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ua(i){return i!==""}function Cf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function If(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(K_,j_)}function j_(i,t){let e=Le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yh(e)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(i){return i.replace(Q_,t1)}function t1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var e1={[Ps]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function n1(i){return e1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i1={[xs]:"ENVMAP_MODE_REFRACTION"};function s1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r1={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[Hu]:"ENVMAP_BLENDING_MIX",[Wu]:"ENVMAP_BLENDING_ADD"};function a1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r1[i.combine]||"ENVMAP_BLENDING_NONE"}function o1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=n1(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=s1(e),p=a1(e),u=$_(e),f=Z_(r),d=s.createProgram(),M,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ua).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ua).join(`
`),g.length>0&&(g+=`
`)):(M=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),g=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?Le.tonemapping_pars_fragment:"",e.toneMapping!==Pi?q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,W_("linearToOutputTexel",e.outputColorSpace),Y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),a=yh(a),a=Cf(a,e),a=If(a,e),o=yh(o),o=Cf(o,e),o=If(o,e),a=Pf(a),o=Pf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+M+a,x=m+g+o,S=Tf(s,s.VERTEX_SHADER,y),R=Tf(s,s.FRAGMENT_SHADER,x);s.attachShader(d,S),s.attachShader(d,R),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function v(C){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(d)||"",D=s.getShaderInfoLog(S)||"",T=s.getShaderInfoLog(R)||"",L=G.trim(),B=D.trim(),V=T.trim(),U=!0,$=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,S,R);else{let O=Rf(s,S,"vertex"),W=Rf(s,R,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+O+`
`+W)}else L!==""?ye("WebGLProgram: Program Info Log:",L):(B===""||V==="")&&($=!1);$&&(C.diagnostics={runnable:U,programLog:L,vertexShader:{log:B,prefix:M},fragmentShader:{log:V,prefix:g}})}s.deleteShader(S),s.deleteShader(R),_=new wr(s,d),w=J_(s,d)}let _;this.getUniforms=function(){return _===void 0&&v(this),_};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(d,k_)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=R,this}var l1=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mh(t),e.set(t,n)),n}},Mh=class{constructor(t){this.id=l1++,this.code=t,this.usedTimes=0}};function c1(i){return i===ys||i===Ia||i===Pa}function h1(i,t,e,n,s,r){let a=new cr,o=new vh,l=new Set,h=[],c=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,w,k,C,G,D){let T=C.fog,L=G.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||B,V),$=u[_.type],O=n.precision;_.precision!==null&&(O=n.getMaxPrecision(_.precision),O!==_.precision&&ye("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=W!==void 0?W.length:0,j=0;L.morphAttributes.position!==void 0&&(j=1),L.morphAttributes.normal!==void 0&&(j=2),L.morphAttributes.color!==void 0&&(j=3);let et,X,tt,ht;if($){let dt=Ni[$];et=dt.vertexShader,X=dt.fragmentShader}else{et=_.vertexShader,X=_.fragmentShader;let dt=o.getVertexShaderStage(_),Ct=o.getFragmentShaderStage(_);o.update(_,dt,Ct),tt=dt.id,ht=Ct.id}let ft=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),Vt=G.isInstancedMesh===!0,nt=G.isBatchedMesh===!0,H=!!_.map,st=!!_.matcap,_t=!!U,vt=_t&&U.isPMREMTexture===!0,kt=!!_.aoMap,Ht=!!_.lightMap,he=!!_.bumpMap&&_.wireframe===!1,jt=!!_.normalMap,ve=!!_.displacementMap,Se=!!_.emissiveMap,we=!!_.metalnessMap,le=!!_.roughnessMap,gt=_.anisotropy>0,N=_.clearcoat>0,Ot=_.diffuseRoughness>0,At=_.dispersion>0,Ft=_.retroreflectivity>0,pt=_.iridescence>0,$t=_.sheen>0,xt=_.transmission>0,bt=gt&&!!_.anisotropyMap,I=N&&!!_.clearcoatMap,b=N&&!!_.clearcoatNormalMap,K=N&&!!_.clearcoatRoughnessMap,St=Ot&&!!_.diffuseRoughnessMap,yt=pt&&!!_.iridescenceMap,Pt=pt&&!!_.iridescenceThicknessMap,wt=$t&&!!_.sheenColorMap,ot=$t&&!!_.sheenRoughnessMap,lt=!!_.specularMap,Nt=!!_.specularColorMap,Wt=!!_.specularIntensityMap,z=xt&&!!_.transmissionMap,mt=xt&&!!_.thicknessMap,Rt=!!_.gradientMap,Ut=!!_.alphaMap,Bt=_.alphaTest>0,qt=!!_.alphaHash,de=!!_.extensions,A=Pi;_.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(A=i.toneMapping);let q=vt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,J={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:X,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:ht,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:nt,batchingColor:nt&&G._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&G.instanceColor!==null,instancingMorph:Vt&&G.morphTexture!==null,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:H,matcap:st,envMap:_t,envMapMode:_t&&U.mapping,envMapPMREM:vt,envMapMaxLod:vt?q.length-1:null,envMapSize:vt?q[0].width:null,aoMap:kt,lightMap:Ht,bumpMap:he,normalMap:jt,displacementMap:ve,emissiveMap:Se,normalMapObjectSpace:jt&&_.normalMapType===Yu,normalMapTangentSpace:jt&&_.normalMapType===La,packedNormalMap:jt&&_.normalMapType===La&&c1(_.normalMap.format),metalnessMap:we,roughnessMap:le,anisotropy:gt,anisotropyMap:bt,clearcoat:N,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:K,diffuseRoughness:Ot,diffuseRoughnessMap:St,dispersion:At,retroreflection:Ft,iridescence:pt,iridescenceMap:yt,iridescenceThicknessMap:Pt,sheen:$t,sheenColorMap:wt,sheenRoughnessMap:ot,specularMap:lt,specularColorMap:Nt,specularIntensityMap:Wt,transmission:xt,transmissionMap:z,thicknessMap:mt,gradientMap:Rt,opaque:_.transparent===!1&&_.blending===Sr&&_.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Bt,alphaHash:qt,combine:_.combine,mapUv:H&&f(_.map.channel),aoMapUv:kt&&f(_.aoMap.channel),lightMapUv:Ht&&f(_.lightMap.channel),bumpMapUv:he&&f(_.bumpMap.channel),normalMapUv:jt&&f(_.normalMap.channel),displacementMapUv:ve&&f(_.displacementMap.channel),emissiveMapUv:Se&&f(_.emissiveMap.channel),metalnessMapUv:we&&f(_.metalnessMap.channel),roughnessMapUv:le&&f(_.roughnessMap.channel),anisotropyMapUv:bt&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ot&&f(_.sheenRoughnessMap.channel),specularMapUv:lt&&f(_.specularMap.channel),specularColorMapUv:Nt&&f(_.specularColorMap.channel),specularIntensityMapUv:Wt&&f(_.specularIntensityMap.channel),transmissionMapUv:z&&f(_.transmissionMap.channel),thicknessMapUv:mt&&f(_.thicknessMap.channel),alphaMapUv:Ut&&f(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(jt||gt),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!L.attributes.uv&&(H||Ut),fog:!!T,useFog:_.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&jt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:rt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:j,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:A,decodeVideoTexture:H&&_.map.isVideoTexture===!0&&Ne.getTransfer(_.map.colorSpace)===ke,decodeVideoTextureEmissive:Se&&_.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(_.emissiveMap.colorSpace)===ke,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qe,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:de&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&_.extensions.multiDraw===!0||nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return J.vertexUv1s=l.has(1),J.vertexUv2s=l.has(2),J.vertexUv3s=l.has(3),l.clear(),J}function M(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let k in _.defines)w.push(k),w.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(g(w,_),m(w,_)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let w=u[_.type],k;if(w){let C=Ni[w];k=df.clone(C.uniforms)}else k=_.uniforms;return k}function x(_,w){let k=c.get(w);return k!==void 0?++k.usedTimes:(k=new o1(i,w,_,s),h.push(k),c.set(w,k)),k}function S(_){if(--_.usedTimes===0){let w=h.indexOf(_);h[w]=h[h.length-1],h.pop(),c.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function v(){o.dispose()}return{getParameters:d,getProgramCacheKey:M,getUniforms:y,acquireProgram:x,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:v}}function u1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Df(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,d,M,g,m){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:d,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:m},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=d,y.materialVariant=a(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=g,y.group=m),t++,y}function l(u,f,d,M,g,m,y){y.reversedDepth===!0&&(g=-g);let x=o(u,f,d,M,g,m);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):e.push(x)}function h(u,f,d,M,g,m){let y=o(u,f,d,M,g,m);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function c(u,f){e.length>1&&e.sort(u||f1),n.length>1&&n.sort(f||Df),s.length>1&&s.sort(f||Df)}function p(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:p,sort:c}}function d1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Nf,i.set(n,[a])):s>=r.length?(a=new Nf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function p1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new re};break;case"SpotLight":e={position:new Z,direction:new Z,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function m1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var g1=0;function _1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x1(i){let t=new p1,e=m1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new Ge,a=new Ge;function o(h){let c=0,p=0,u=0,f=0,d=0,M=0,g=0,m=0,y=0,x=0,S=0,R=0,v=0,_=0,w=0,k=0;h.sort(_1);for(let G=0,D=h.length;G<D;G++){let T=h[G],L=T.color,B=T.intensity,V=T.distance,U=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===ys?U=T.shadow.map.texture:U=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)c+=L.r*B,p+=L.g*B,u+=L.b*B;else if(T.isSunLight){let $=t.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let O=T.shadow,W=e.get(T);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[d]=W,n.sunShadowMap[d]=U;let Q=O.getViewportCount();for(let j=0;j<Q;j++)n.sunShadowMatrix[M+j]=O.getMatrix(j),n.sunShadowCascade[M+j]=O._cascadeData[j];M+=Q,d++}n.sun[f]=$,f++}else if(T.isDirectionalLight){let $=t.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let O=T.shadow,W=e.get(T);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=T.shadow.matrix,R++}n.directional[g]=$,g++}else if(T.isSpotLight){let $=t.get(T);$.position.setFromMatrixPosition(T.matrixWorld),$.color.copy(L).multiplyScalar(B),$.distance=V,$.coneCos=Math.cos(T.angle),$.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),$.decay=T.decay,n.spot[y]=$;let O=T.shadow;if(T.map&&(n.spotLightMap[w]=T.map,w++,O.updateMatrices(T),T.castShadow&&k++),n.spotLightMatrix[y]=O.matrix,T.castShadow){let W=e.get(T);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=U,_++}y++}else if(T.isRectAreaLight){let $=t.get(T);$.color.copy(L).multiplyScalar(B),$.halfWidth.set(T.width*.5,0,0),$.halfHeight.set(0,T.height*.5,0),n.rectArea[x]=$,x++}else if(T.isPointLight){let $=t.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),$.distance=T.distance,$.decay=T.decay,T.castShadow){let O=T.shadow,W=e.get(T);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,W.shadowCameraNear=O.camera.near,W.shadowCameraFar=O.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=T.shadow.matrix,v++}n.point[m]=$,m++}else if(T.isHemisphereLight){let $=t.get(T);$.skyColor.copy(T.color).multiplyScalar(B),$.groundColor.copy(T.groundColor).multiplyScalar(B),n.hemi[S]=$,S++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=p,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==y||C.rectAreaLength!==x||C.hemiLength!==S||C.numSunShadows!==d||C.numDirectionalShadows!==R||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=x,n.point.length=m,n.hemi.length=S,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-k,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=k,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=y,C.rectAreaLength=x,C.hemiLength=S,C.numSunShadows=d,C.numDirectionalShadows=R,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=w,n.version=g1++)}function l(h,c){let p=0,u=0,f=0,d=0,M=0,g=0,m=c.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let S=h[y];if(S.isSunLight){let R=n.sun[p];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),p++}else if(S.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(S.isSpotLight){let R=n.spot[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Uf(i){let t=new x1(i),e=[],n=[],s=[];function r(p){c.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function h(p){t.setupView(e,p)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function y1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Uf(i),t.set(s,[o])):r>=a.length?(o=new Uf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var v1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`,S1=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],b1=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Ff=new Ge,Na=new Z,ph=new Z;function w1(i,t,e){let n=new cs,s=new zt,r=new zt,a=new qe,o=new Oo,l=new Bo,h={},c=e.maxTextureSize,p={[_s]:_n,[_n]:_s,[Qe]:Qe},u=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:v1,fragmentShader:M1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let d=new je;d.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ie(d,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let m=this.type;this.render=function(v,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===wu&&(ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let k=i.getRenderTarget(),C=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ls),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let T=m!==this.type;T&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=v.length;L<B;L++){let V=v[L],U=V.shadow;if(U===void 0){ye("WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let $=U.getFrameExtents();s.multiply($),r.copy(U.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/$.y),s.y=r.y*$.y,U.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=O,U.map===null||T===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Mr){if(V.isPointLight){ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Qn(s.x,s.y,{format:ys,type:mi,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),U.map.texture.name=V.name+".shadowMap",U.map.depthTexture=new qi(s.x,s.y,On),U.map.depthTexture.name=V.name+".shadowMapDepth",U.map.depthTexture.format=bi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=en,U.map.depthTexture.magFilter=en}else V.isPointLight?(U.map=new Fa(s.x),U.map.depthTexture=new ea(s.x,pi)):(U.map=new Qn(s.x,s.y),U.map.depthTexture=new qi(s.x,s.y,pi)),U.map.depthTexture.name=V.name+".shadowMap",U.map.depthTexture.format=bi,this.type===Ps?(U.map.depthTexture.compareFunction=O?nh:eh,U.map.depthTexture.minFilter=Nn,U.map.depthTexture.magFilter=Nn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=en,U.map.depthTexture.magFilter=en);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let W=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();V.isPointLight!==!0&&U.updateMatrices(V,w);let Q=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let j=0;j<W;j++){let et=U.getCamera(j);if(V.isPointLight){let X=U.camera,tt=U.matrix,ht=V.distance||X.far;ht!==X.far&&(X.far=ht,X.updateProjectionMatrix()),Na.setFromMatrixPosition(V.matrixWorld),X.position.copy(Na),ph.copy(X.position),ph.add(S1[j]),X.up.copy(b1[j]),X.lookAt(ph),X.updateMatrixWorld(),tt.makeTranslation(-Na.x,-Na.y,-Na.z),Ff.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Ff,X.coordinateSystem,X.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,j),i.clear();else{j===0&&(i.setRenderTarget(U.map),i.clear());let X=U.getViewport(j);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),D.viewport(a)}n=U.getFrustum(j),S(_,w,et,V,Q,this.type)}U.isPointLightShadow!==!0&&this.type===Mr&&y(U,w),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(k,C,G)};function y(v,_){let w=t.update(M);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Qn(s.x,s.y,{format:ys,type:mi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(_,null,w,u,M,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(_,null,w,f,M,null)}function x(v,_,w,k){let C=null,G=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(G!==void 0)C=G;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=C.uuid,T=_.uuid,L=h[D];L===void 0&&(L={},h[D]=L);let B=L[T];B===void 0&&(B=C.clone(),L[T]=B,_.addEventListener("dispose",R)),C=B}if(C.visible=_.visible,C.wireframe=_.wireframe,k===Mr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:p[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=i.properties.get(C);D.light=w}return C}function S(v,_,w,k,C,G){if(v.visible===!1)return;if(v.layers.test(C)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&G===Mr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let L=t.update(v),B=v.material;if(Array.isArray(B)){let V=L.groups;for(let U=0,$=V.length;U<$;U++){let O=V[U],W=B[O.materialIndex];if(W&&W.visible){let Q=x(v,W,k,G);v.onBeforeShadow(i,v,_,w,L,Q,O),i.renderBufferDirect(w,null,L,Q,v,O),v.onAfterShadow(i,v,_,w,L,Q,O)}}}else if(B.visible){let V=x(v,B,k,G);v.onBeforeShadow(i,v,_,w,L,V,null),i.renderBufferDirect(w,null,L,V,v,null),v.onAfterShadow(i,v,_,w,L,V,null)}}let T=v.children;for(let L=0,B=T.length;L<B;L++)S(T[L],_,w,k,C,G)}function R(v){v.target.removeEventListener("dispose",R);for(let w in h){let k=h[w],C=v.target.uuid;C in k&&(k[C].dispose(),delete k[C])}}}function E1(i,t){function e(){let z=!1,mt=new qe,Rt=null,Ut=new qe(0,0,0,0);return{setMask:function(Bt){Rt!==Bt&&!z&&(i.colorMask(Bt,Bt,Bt,Bt),Rt=Bt)},setLocked:function(Bt){z=Bt},setClear:function(Bt,qt,de,A,q){q===!0&&(Bt*=A,qt*=A,de*=A),mt.set(Bt,qt,de,A),Ut.equals(mt)===!1&&(i.clearColor(Bt,qt,de,A),Ut.copy(mt))},reset:function(){z=!1,Rt=null,Ut.set(-1,0,0,0)}}}function n(){let z=!1,mt=!1,Rt=null,Ut=null,Bt=null;return{setReversed:function(qt){if(mt!==qt){let de=t.get("EXT_clip_control");qt?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),mt=qt;let A=Bt;Bt=null,this.setClear(A)}},getReversed:function(){return mt},setTest:function(qt){qt?rt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(qt){Rt!==qt&&!z&&(i.depthMask(qt),Rt=qt)},setFunc:function(qt){if(mt&&(qt=rf[qt]),Ut!==qt){switch(qt){case xo:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=qt}},setLocked:function(qt){z=qt},setClear:function(qt){Bt!==qt&&(Bt=qt,mt&&(qt=1-qt),i.clearDepth(qt))},reset:function(){z=!1,Rt=null,Ut=null,Bt=null,mt=!1}}}function s(){let z=!1,mt=null,Rt=null,Ut=null,Bt=null,qt=null,de=null,A=null,q=null;return{setTest:function(J){z||(J?rt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(J){mt!==J&&!z&&(i.stencilMask(J),mt=J)},setFunc:function(J,dt,Ct){(Rt!==J||Ut!==dt||Bt!==Ct)&&(i.stencilFunc(J,dt,Ct),Rt=J,Ut=dt,Bt=Ct)},setOp:function(J,dt,Ct){(qt!==J||de!==dt||A!==Ct)&&(i.stencilOp(J,dt,Ct),qt=J,de=dt,A=Ct)},setLocked:function(J){z=J},setClear:function(J){q!==J&&(i.clearStencil(J),q=J)},reset:function(){z=!1,mt=null,Rt=null,Ut=null,Bt=null,qt=null,de=null,A=null,q=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,c={},p={},u={},f=new WeakMap,d=[],M=null,g=!1,m=null,y=null,x=null,S=null,R=null,v=null,_=null,w=new re(0,0,0),k=0,C=!1,G=null,D=null,T=null,L=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,$=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=$>=1):O.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=$>=2);let W=null,Q={},j=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),X=new qe().fromArray(j),tt=new qe().fromArray(et);function ht(z,mt,Rt,Ut){let Bt=new Uint8Array(4),qt=i.createTexture();i.bindTexture(z,qt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let de=0;de<Rt;de++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(mt+de,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return qt}let ft={};ft[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(sr),jt(!1),ve(Fc),rt(i.CULL_FACE),Ht(Ls);function rt(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function Vt(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function nt(z,mt){return z===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===mt&&u[i.READ_FRAMEBUFFER]===mt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,mt),u[i.DRAW_FRAMEBUFFER]=mt,u[i.READ_FRAMEBUFFER]=mt,!0):u[z]===mt?!1:(i.bindFramebuffer(z,mt),u[z]=mt,!0)}function H(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),u[z]||null}function st(z,mt){let Rt=d,Ut=!1;if(z){Rt=f.get(mt),Rt===void 0&&(Rt=[],f.set(mt,Rt));let Bt=z.textures;if(Rt.length!==Bt.length||Rt[0]!==i.COLOR_ATTACHMENT0){for(let qt=0,de=Bt.length;qt<de;qt++)Rt[qt]=i.COLOR_ATTACHMENT0+qt;Rt.length=Bt.length,Ut=!0}}else Rt[0]!==i.BACK&&(Rt[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(Rt)}function _t(z){return M!==z?(i.useProgram(z),M=z,!0):!1}let vt={[Ds]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[Au]:i.FUNC_REVERSE_SUBTRACT};vt[Ru]=i.MIN,vt[Cu]=i.MAX;let kt={[Iu]:i.ZERO,[Pu]:i.ONE,[Lu]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Fu]:i.DST_COLOR,[Nu]:i.DST_ALPHA,[Du]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[Ou]:i.ONE_MINUS_DST_COLOR,[Uu]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[ku]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[Vu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ht(z,mt,Rt,Ut,Bt,qt,de,A,q,J){if(z===Ls){g===!0&&(Vt(i.BLEND),g=!1);return}if(g===!1&&(rt(i.BLEND),g=!0),z!==Eu){if(z!==m||J!==C){if((y!==Ds||R!==Ds)&&(i.blendEquation(i.FUNC_ADD),y=Ds,R=Ds),J)switch(z){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFunc(i.ONE,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xe("WebGLState: Invalid blending: ",z);break}else switch(z){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oc:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",z);break}x=null,S=null,v=null,_=null,w.set(0,0,0),k=0,m=z,C=J}return}Bt=Bt||mt,qt=qt||Rt,de=de||Ut,(mt!==y||Bt!==R)&&(i.blendEquationSeparate(vt[mt],vt[Bt]),y=mt,R=Bt),(Rt!==x||Ut!==S||qt!==v||de!==_)&&(i.blendFuncSeparate(kt[Rt],kt[Ut],kt[qt],kt[de]),x=Rt,S=Ut,v=qt,_=de),(A.equals(w)===!1||q!==k)&&(i.blendColor(A.r,A.g,A.b,q),w.copy(A),k=q),m=z,C=!1}function he(z,mt){z.side===Qe?Vt(i.CULL_FACE):rt(i.CULL_FACE);let Rt=z.side===_n;mt&&(Rt=!Rt),jt(Rt),z.blending===Sr&&z.transparent===!1?Ht(Ls):Ht(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ut=z.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),we(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(z){G!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),G=z)}function ve(z){z!==Su?(rt(i.CULL_FACE),z!==D&&(z===Fc?i.cullFace(i.BACK):z===bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),D=z}function Se(z){z!==T&&(U&&i.lineWidth(z),T=z)}function we(z,mt,Rt){z?(rt(i.POLYGON_OFFSET_FILL),(L!==mt||B!==Rt)&&(L=mt,B=Rt,a.getReversed()&&(mt=-mt,Rt=-Rt),i.polygonOffset(mt,Rt))):Vt(i.POLYGON_OFFSET_FILL)}function le(z){z?rt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function gt(z){z===void 0&&(z=i.TEXTURE0+V-1),W!==z&&(i.activeTexture(z),W=z)}function N(z,mt,Rt){Rt===void 0&&(W===null?Rt=i.TEXTURE0+V-1:Rt=W);let Ut=Q[Rt];Ut===void 0&&(Ut={type:void 0,texture:void 0},Q[Rt]=Ut),(Ut.type!==z||Ut.texture!==mt)&&(W!==Rt&&(i.activeTexture(Rt),W=Rt),i.bindTexture(z,mt||ft[z]),Ut.type=z,Ut.texture=mt)}function Ot(){let z=Q[W];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(z){xe("WebGLState:",z)}}function Ft(){try{i.compressedTexImage3D(...arguments)}catch(z){xe("WebGLState:",z)}}function pt(){try{i.texSubImage2D(...arguments)}catch(z){xe("WebGLState:",z)}}function $t(){try{i.texSubImage3D(...arguments)}catch(z){xe("WebGLState:",z)}}function xt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){xe("WebGLState:",z)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){xe("WebGLState:",z)}}function I(){try{i.texStorage2D(...arguments)}catch(z){xe("WebGLState:",z)}}function b(){try{i.texStorage3D(...arguments)}catch(z){xe("WebGLState:",z)}}function K(){try{i.texImage2D(...arguments)}catch(z){xe("WebGLState:",z)}}function St(){try{i.texImage3D(...arguments)}catch(z){xe("WebGLState:",z)}}function yt(z){return p[z]!==void 0?p[z]:i.getParameter(z)}function Pt(z,mt){p[z]!==mt&&(i.pixelStorei(z,mt),p[z]=mt)}function wt(z){X.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),X.copy(z))}function ot(z){tt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),tt.copy(z))}function lt(z,mt){let Rt=h.get(mt);Rt===void 0&&(Rt=new WeakMap,h.set(mt,Rt));let Ut=Rt.get(z);Ut===void 0&&(Ut=i.getUniformBlockIndex(mt,z.name),i.uniformBlockBinding(mt,Ut,Ut),Rt.set(z,Ut))}function Nt(z,mt,Rt){let Bt=h.get(mt).get(z);l[Bt]!==Rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,Rt),l[Bt]=Rt)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},p={},W=null,Q={},u={},l={},f=new WeakMap,d=[],M=null,g=!1,m=null,y=null,x=null,S=null,R=null,v=null,_=null,w=new re(0,0,0),k=0,C=!1,G=null,D=null,T=null,L=null,B=null,X.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Vt,bindFramebuffer:nt,getBoundFramebuffer:H,drawBuffers:st,useProgram:_t,setBlending:Ht,setMaterial:he,setFlipSided:jt,setCullFace:ve,setLineWidth:Se,setPolygonOffset:we,setScissorTest:le,activeTexture:gt,bindTexture:N,unbindTexture:Ot,compressedTexImage2D:At,compressedTexImage3D:Ft,texImage2D:K,texImage3D:St,pixelStorei:Pt,getParameter:yt,updateUBOMapping:lt,uniformBlockBinding:Nt,texStorage2D:I,texStorage3D:b,texSubImage2D:pt,texSubImage3D:$t,compressedTexSubImage2D:xt,compressedTexSubImage3D:bt,scissor:wt,viewport:ot,reset:Wt}}function T1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new zt,c=new WeakMap,p=new Set,u,f=new WeakMap,d=new Set,M=new FinalizationRegistry(I=>d.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,b){return g?new OffscreenCanvas(I,b):Zr("canvas")}function y(I,b,K){let St=1,yt=bt(I);if((yt.width>K||yt.height>K)&&(St=K/Math.max(yt.width,yt.height)),St<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Pt=Math.floor(St*yt.width),wt=Math.floor(St*yt.height);u===void 0&&(u=m(Pt,wt));let ot=b?m(Pt,wt):u;return ot.width=Pt,ot.height=wt,ot.getContext("2d").drawImage(I,0,0,Pt,wt),ye("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Pt+"x"+wt+")."),ot}else return"data"in I&&ye("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),I;return I}function x(I){return I.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,b,K,St,yt,Pt=!1){if(I!==null){if(i[I]!==void 0)return i[I];ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let wt;St&&(wt=t.get("EXT_texture_norm16"),wt||ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=b;if(b===i.RED&&(K===i.FLOAT&&(ot=i.R32F),K===i.HALF_FLOAT&&(ot=i.R16F),K===i.UNSIGNED_BYTE&&(ot=i.R8),K===i.UNSIGNED_SHORT&&wt&&(ot=wt.R16_EXT),K===i.SHORT&&wt&&(ot=wt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.R8UI),K===i.UNSIGNED_SHORT&&(ot=i.R16UI),K===i.UNSIGNED_INT&&(ot=i.R32UI),K===i.BYTE&&(ot=i.R8I),K===i.SHORT&&(ot=i.R16I),K===i.INT&&(ot=i.R32I)),b===i.RG&&(K===i.FLOAT&&(ot=i.RG32F),K===i.HALF_FLOAT&&(ot=i.RG16F),K===i.UNSIGNED_BYTE&&(ot=i.RG8),K===i.UNSIGNED_SHORT&&wt&&(ot=wt.RG16_EXT),K===i.SHORT&&wt&&(ot=wt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RG8UI),K===i.UNSIGNED_SHORT&&(ot=i.RG16UI),K===i.UNSIGNED_INT&&(ot=i.RG32UI),K===i.BYTE&&(ot=i.RG8I),K===i.SHORT&&(ot=i.RG16I),K===i.INT&&(ot=i.RG32I)),b===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),K===i.UNSIGNED_INT&&(ot=i.RGB32UI),K===i.BYTE&&(ot=i.RGB8I),K===i.SHORT&&(ot=i.RGB16I),K===i.INT&&(ot=i.RGB32I)),b===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),K===i.UNSIGNED_INT&&(ot=i.RGBA32UI),K===i.BYTE&&(ot=i.RGBA8I),K===i.SHORT&&(ot=i.RGBA16I),K===i.INT&&(ot=i.RGBA32I)),b===i.RGB&&(K===i.UNSIGNED_SHORT&&wt&&(ot=wt.RGB16_EXT),K===i.SHORT&&wt&&(ot=wt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),b===i.RGBA){let lt=Pt?$r:Ne.getTransfer(yt);K===i.FLOAT&&(ot=i.RGBA32F),K===i.HALF_FLOAT&&(ot=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ot=lt===ke?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&wt&&(ot=wt.RGBA16_EXT),K===i.SHORT&&wt&&(ot=wt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function _(I,b){let K;return I?b===null||b===pi||b===Us?K=i.DEPTH24_STENCIL8:b===On?K=i.DEPTH32F_STENCIL8:b===br&&(K=i.DEPTH24_STENCIL8,ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===pi||b===Us?K=i.DEPTH_COMPONENT24:b===On?K=i.DEPTH_COMPONENT32F:b===br&&(K=i.DEPTH_COMPONENT16),K}function w(I,b){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==Nn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function k(I){let b=new WeakRef(I);n.get(I).__ref=b,d.add(b),M.register(I,b,b)}function C(I){let b=n.get(I).__ref;b!==void 0&&(d.delete(b),M.unregister(b))}function G(I){T(I.target)}function D(I){L(I.target)}function T(I){I.removeEventListener("dispose",G),C(I),V(I),I.isVideoTexture&&c.delete(I),I.isHTMLTexture&&p.delete(I)}function L(I){I.removeEventListener("dispose",D),C(I),$(I)}function B(){for(let I of d){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):T(b))}d.clear(),p.clear()}function V(I){let b=n.get(I);if(b.__webglInit===void 0)return;let K=I.source,St=f.get(K);if(St){let yt=St[b.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&U(I),Object.keys(St).length===0&&f.delete(K)}n.remove(I)}function U(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let K=I.source,St=f.get(K);delete St[b.__cacheKey],a.memory.textures--}function $(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let K=I.depthTexture;if(K&&K.renderTarget===I&&T(K),I.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(b.__webglFramebuffer[yt]))for(let Pt=0;Pt<b.__webglFramebuffer[yt].length;Pt++)i.deleteFramebuffer(b.__webglFramebuffer[yt][Pt]);else i.deleteFramebuffer(b.__webglFramebuffer[yt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[yt])}else{if(Array.isArray(b.__webglFramebuffer))for(let yt=0;yt<b.__webglFramebuffer.length;yt++)i.deleteFramebuffer(b.__webglFramebuffer[yt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let yt=0;yt<b.__webglColorRenderbuffer.length;yt++)b.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[yt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let St=I.textures;for(let yt=0,Pt=St.length;yt<Pt;yt++){let wt=n.get(St[yt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(St[yt])}n.remove(I)}let O=0;function W(){O=0}function Q(){return O}function j(I){O=I}function et(){let I=O;return I>=s.maxTextures&&ye("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function X(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function tt(I,b){let K=n.get(I);if(I.isVideoTexture&&$t(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let St=I.image;if(St===null)ye("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(K,I,b);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+b)}function ht(I,b){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){Ht(K,I,b);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+b)}function ft(I,b){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){Ht(K,I,b);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+b)}function rt(I,b){let K=n.get(I);if(I.version>0&&K.__version!==I.version){he(K,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+b)}let Vt={[Wi]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},nt={[en]:i.NEAREST,[jo]:i.NEAREST_MIPMAP_NEAREST,[$c]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[Xu]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},H={[Zu]:i.NEVER,[ih]:i.ALWAYS,[Ju]:i.LESS,[eh]:i.LEQUAL,[Ku]:i.EQUAL,[nh]:i.GEQUAL,[ju]:i.GREATER,[Qu]:i.NOTEQUAL};function st(I,b){let K=b.magFilter,St=b.minFilter;if(b.type===On&&b.format!==bi&&b.format!==Li&&t.has("OES_texture_float_linear")===!1&&((K!==en||St!==en&&St!==jo)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=en,St=St!==en&&St!==Nn&&b.mipmaps.length>0?jo:en),i.texParameteri(I,i.TEXTURE_WRAP_S,Vt[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Vt[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Vt[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,nt[K]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,nt[St]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,H[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===en||b.minFilter!==$c&&b.minFilter!==Ns||b.type===On&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let yt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function _t(I,b){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",G),k(b));let St=b.source,yt=f.get(St);yt===void 0&&(yt={},f.set(St,yt));let Pt=X(b);if(Pt!==I.__cacheKey){yt[Pt]===void 0&&(yt[Pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),yt[Pt].usedTimes++;let wt=yt[I.__cacheKey];wt!==void 0&&(yt[I.__cacheKey].usedTimes--,wt.usedTimes===0&&U(b)),I.__cacheKey=Pt,I.__webglTexture=yt[Pt].texture}return K}function vt(I,b,K){return Math.floor(Math.floor(I/K)/b)}function kt(I,b,K,St){let Pt=I.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,K,St,b.data);else{Pt.sort((Wt,z)=>Wt.start-z.start);let wt=0;for(let Wt=1;Wt<Pt.length;Wt++){let z=Pt[wt],mt=Pt[Wt],Rt=z.start+z.count,Ut=vt(mt.start,b.width,4),Bt=vt(z.start,b.width,4);mt.start<=Rt+1&&Ut===Bt&&vt(mt.start+mt.count-1,b.width,4)===Ut?z.count=Math.max(z.count,mt.start+mt.count-z.start):(++wt,Pt[wt]=mt)}Pt.length=wt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Wt=0,z=Pt.length;Wt<z;Wt++){let mt=Pt[Wt],Rt=Math.floor(mt.start/4),Ut=Math.ceil(mt.count/4),Bt=Rt%b.width,qt=Math.floor(Rt/b.width),de=Ut,A=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,Bt,qt,de,A,K,St,b.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function Ht(I,b,K){let St=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(St=i.TEXTURE_3D);let yt=_t(I,b),Pt=b.source;e.bindTexture(St,I.__webglTexture,i.TEXTURE0+K);let wt=n.get(Pt);if(Pt.version!==wt.__version||yt===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let A=Ne.getPrimaries(Ne.workingColorSpace),q=b.colorSpace===$i?null:Ne.getPrimaries(b.colorSpace),J=b.colorSpace===$i||A===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let lt=y(b.image,!1,s.maxTextureSize);lt=xt(b,lt);let Nt=r.convert(b.format,b.colorSpace),Wt=r.convert(b.type),z=v(b.internalFormat,Nt,Wt,b.normalized,b.colorSpace,b.isVideoTexture);st(St,b);let mt,Rt=b.mipmaps,Ut=b.isVideoTexture!==!0,Bt=wt.__version===void 0||yt===!0,qt=Pt.dataReady,de=w(b,lt);if(b.isDepthTexture)z=_(b.format===Li,b.type),Bt&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,z,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,z,lt.width,lt.height,0,Nt,Wt,null));else if(b.isDataTexture)if(Rt.length>0){Ut&&Bt&&e.texStorage2D(i.TEXTURE_2D,de,z,Rt[0].width,Rt[0].height);for(let A=0,q=Rt.length;A<q;A++)mt=Rt[A],Ut?qt&&e.texSubImage2D(i.TEXTURE_2D,A,0,0,mt.width,mt.height,Nt,Wt,mt.data):e.texImage2D(i.TEXTURE_2D,A,z,mt.width,mt.height,0,Nt,Wt,mt.data);b.generateMipmaps=!1}else Ut?(Bt&&e.texStorage2D(i.TEXTURE_2D,de,z,lt.width,lt.height),qt&&kt(b,lt,Nt,Wt)):e.texImage2D(i.TEXTURE_2D,0,z,lt.width,lt.height,0,Nt,Wt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ut&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,z,Rt[0].width,Rt[0].height,lt.depth);for(let A=0,q=Rt.length;A<q;A++)if(mt=Rt[A],b.format!==gi)if(Nt!==null)if(Ut){if(qt)if(b.layerUpdates.size>0){let J=fh(mt.width,mt.height,b.format,b.type);for(let dt of b.layerUpdates){let Ct=mt.data.subarray(dt*J/mt.data.BYTES_PER_ELEMENT,(dt+1)*J/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,dt,mt.width,mt.height,1,Nt,Ct)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,0,mt.width,mt.height,lt.depth,Nt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,A,z,mt.width,mt.height,lt.depth,0,mt.data,0,0);else ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,0,mt.width,mt.height,lt.depth,Nt,Wt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,A,z,mt.width,mt.height,lt.depth,0,Nt,Wt,mt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ut&&Bt&&e.texStorage2D(i.TEXTURE_2D,de,z,Rt[0].width,Rt[0].height);for(let A=0,q=Rt.length;A<q;A++)mt=Rt[A],b.format!==gi?Nt!==null?Ut?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,A,0,0,mt.width,mt.height,Nt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,A,z,mt.width,mt.height,0,mt.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?qt&&e.texSubImage2D(i.TEXTURE_2D,A,0,0,mt.width,mt.height,Nt,Wt,mt.data):e.texImage2D(i.TEXTURE_2D,A,z,mt.width,mt.height,0,Nt,Wt,mt.data)}else if(b.isDataArrayTexture)if(Ut){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,z,lt.width,lt.height,lt.depth),qt)if(b.layerUpdates.size>0){let A=fh(lt.width,lt.height,b.format,b.type);for(let q of b.layerUpdates){let J=lt.data.subarray(q*A/lt.data.BYTES_PER_ELEMENT,(q+1)*A/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,lt.width,lt.height,1,Nt,Wt,J)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Nt,Wt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,lt.width,lt.height,lt.depth,0,Nt,Wt,lt.data);else if(b.isData3DTexture)Ut?(Bt&&e.texStorage3D(i.TEXTURE_3D,de,z,lt.width,lt.height,lt.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Nt,Wt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,z,lt.width,lt.height,lt.depth,0,Nt,Wt,lt.data);else if(b.isFramebufferTexture){if(Bt)if(Ut)e.texStorage2D(i.TEXTURE_2D,de,z,lt.width,lt.height);else{let A=lt.width,q=lt.height;for(let J=0;J<de;J++)e.texImage2D(i.TEXTURE_2D,J,z,A,q,0,Nt,Wt,null),A>>=1,q>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let A=i.canvas;if(A.getAttribute("content")!=="drawable"&&A.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==A){A.appendChild(lt),p.add(b),A.onpaint=Ct=>{let Yt=Ct.changedElements;for(let Ae of p)Yt.includes(Ae.image)&&(Ae.needsUpdate=!0)},A.requestPaint();return}let q;try{q=A.getElementImageDefaultSize(lt)}catch(Ct){if(Ct.name!=="InvalidStateError")throw Ct;A.requestPaint();return}let J=Math.ceil(q.width),dt=Math.ceil(q.height);if(J===0||dt===0)return;(Bt||I.__width!==J||I.__height!==dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,J,dt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=J,I.__height=dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:J,height:dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Ut&&Bt){let A=bt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,de,z,A.width,A.height)}for(let A=0,q=Rt.length;A<q;A++)mt=Rt[A],Ut?qt&&e.texSubImage2D(i.TEXTURE_2D,A,0,0,Nt,Wt,mt):e.texImage2D(i.TEXTURE_2D,A,z,Nt,Wt,mt);b.generateMipmaps=!1}else if(Ut){if(Bt){let A=bt(lt);e.texStorage2D(i.TEXTURE_2D,de,z,A.width,A.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Wt,lt)}else e.texImage2D(i.TEXTURE_2D,0,z,Nt,Wt,lt);x(b)&&b.mipmapsAutoUpdate===!0&&S(St),wt.__version=Pt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function he(I,b,K){if(b.image.length!==6)return;let St=_t(I,b),yt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+K);let Pt=n.get(yt);if(yt.version!==Pt.__version||St===!0){e.activeTexture(i.TEXTURE0+K);let wt=Ne.getPrimaries(Ne.workingColorSpace),ot=b.colorSpace===$i?null:Ne.getPrimaries(b.colorSpace),lt=b.colorSpace===$i||wt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Nt=b.isCompressedTexture||b.image[0].isCompressedTexture,Wt=b.image[0]&&b.image[0].isDataTexture,z=[];for(let dt=0;dt<6;dt++)!Nt&&!Wt?z[dt]=y(b.image[dt],!0,s.maxCubemapSize):z[dt]=Wt?b.image[dt].image:b.image[dt],z[dt]=xt(b,z[dt]);let mt=z[0],Rt=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type),Bt=v(b.internalFormat,Rt,Ut,b.normalized,b.colorSpace),qt=b.isVideoTexture!==!0,de=Pt.__version===void 0||St===!0,A=yt.dataReady,q=w(b,mt);st(i.TEXTURE_CUBE_MAP,b);let J;if(b.isDepthTexture){if(Bt=_(b.format===Li,b.type),de)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,mt.width,mt.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Bt,mt.width,mt.height,0,Rt,Ut,null)}else if(Nt){qt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,q,Bt,mt.width,mt.height);for(let dt=0;dt<6;dt++){J=z[dt].mipmaps;for(let Ct=0;Ct<J.length;Ct++){let Yt=J[Ct];b.format!==gi?Rt!==null?qt?A&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct,0,0,Yt.width,Yt.height,Rt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct,Bt,Yt.width,Yt.height,0,Yt.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct,0,0,Yt.width,Yt.height,Rt,Ut,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct,Bt,Yt.width,Yt.height,0,Rt,Ut,Yt.data)}}}else{if(J=b.mipmaps,qt&&de){J.length>0&&q++;let dt=bt(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,q,Bt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(Wt){qt?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,z[dt].width,z[dt].height,Rt,Ut,z[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Bt,z[dt].width,z[dt].height,0,Rt,Ut,z[dt].data);for(let Ct=0;Ct<J.length;Ct++){let Ae=J[Ct].image[dt].image;qt?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct+1,0,0,Ae.width,Ae.height,Rt,Ut,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct+1,Bt,Ae.width,Ae.height,0,Rt,Ut,Ae.data)}}else{qt?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Rt,Ut,z[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Bt,Rt,Ut,z[dt]);for(let Ct=0;Ct<J.length;Ct++){let Yt=J[Ct];qt?A&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct+1,0,0,Rt,Ut,Yt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct+1,Bt,Rt,Ut,Yt.image[dt])}}}x(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Pt.__version=yt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function jt(I,b,K,St,yt,Pt){let wt=r.convert(K.format,K.colorSpace),ot=r.convert(K.type),lt=v(K.internalFormat,wt,ot,K.normalized,K.colorSpace),Nt=n.get(b),Wt=n.get(K);if(Wt.__renderTarget=b,!Nt.__hasExternalTextures){let z=Math.max(1,b.width>>Pt),mt=Math.max(1,b.height>>Pt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,Pt,lt,z,mt,b.depth,0,wt,ot,null):e.texImage2D(yt,Pt,lt,z,mt,0,wt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),pt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,yt,Wt.__webglTexture,0,Ft(b)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,yt,Wt.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(I,b,K){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let St=b.depthTexture,yt=St&&St.isDepthTexture?St.type:null,Pt=_(b.stencilBuffer,yt),wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(b),Pt,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(b),Pt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,I)}else{let St=b.textures;for(let yt=0;yt<St.length;yt++){let Pt=St[yt],wt=r.convert(Pt.format,Pt.colorSpace),ot=r.convert(Pt.type),lt=v(Pt.internalFormat,wt,ot,Pt.normalized,Pt.colorSpace);pt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(b),lt,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(b),lt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,lt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(I,b,K){let St=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=n.get(b.depthTexture);yt.__renderTarget=b;let Pt=St?b.depthTexture.image[0]:b.depthTexture.image;(!yt.__webglTexture||Pt.width!==b.width||Pt.height!==b.height)&&(Pt.width=b.width,Pt.height=b.height,b.depthTexture.needsUpdate=!0),St?rt(b.depthTexture,0):tt(b.depthTexture,0);let wt=yt.__webglTexture,ot=Ft(b),lt=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Nt=b.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===bi)pt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,lt,wt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,lt,wt,0);else if(b.depthTexture.format===Li)pt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,lt,wt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,lt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(I){let b=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let St=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),St){let yt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,St.removeEventListener("dispose",yt)};St.addEventListener("dispose",yt),b.__depthDisposeCallback=yt}b.__boundDepthTexture=St}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(K)for(let St=0;St<6;St++)Se(b.__webglFramebuffer[St],I,St);else I.texture.mipmaps.length>0?Se(b.__webglFramebuffer[0],I,0):Se(b.__webglFramebuffer,I,0);else if(K){b.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[St]),b.__webglDepthbuffer[St]===void 0)b.__webglDepthbuffer[St]=i.createRenderbuffer(),ve(b.__webglDepthbuffer[St],I,!1);else{let yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=b.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Pt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ve(b.__webglDepthbuffer,I,!1);else{let yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(I,b,K){let St=n.get(I);b!==void 0&&jt(St.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&we(I)}function gt(I){let b=I.texture,K=n.get(I),St=n.get(b);I.addEventListener("dispose",D),k(I);let yt=I.textures,Pt=I.isWebGLCubeRenderTarget===!0,wt=yt.length>1;if(wt||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=b.version,a.memory.textures++),Pt){K.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(b.mipmaps.length>0){K.__webglFramebuffer[ot]=[];for(let lt=0;lt<b.mipmaps.length;lt++)K.__webglFramebuffer[ot][lt]=i.createFramebuffer()}else K.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(b.mipmaps.length>0){K.__webglFramebuffer=[];for(let ot=0;ot<b.mipmaps.length;ot++)K.__webglFramebuffer[ot]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ot=0,lt=yt.length;ot<lt;ot++){let Nt=n.get(yt[ot]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&pt(I)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ot=0;ot<yt.length;ot++){let lt=yt[ot];K.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ot]);let Nt=r.convert(lt.format,lt.colorSpace),Wt=r.convert(lt.type),z=v(lt.internalFormat,Nt,Wt,lt.normalized,lt.colorSpace,I.isXRRenderTarget===!0),mt=Ft(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,z,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,K.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),st(i.TEXTURE_CUBE_MAP,b);for(let ot=0;ot<6;ot++)if(b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)jt(K.__webglFramebuffer[ot][lt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,lt);else jt(K.__webglFramebuffer[ot],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);x(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let ot=0,lt=yt.length;ot<lt;ot++){let Nt=yt[ot],Wt=n.get(Nt),z=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Wt.__webglTexture),st(z,Nt),jt(K.__webglFramebuffer,I,Nt,i.COLOR_ATTACHMENT0+ot,z,0),x(Nt)&&S(z)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,St.__webglTexture),st(ot,b),b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)jt(K.__webglFramebuffer[lt],I,b,i.COLOR_ATTACHMENT0,ot,lt);else jt(K.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,ot,0);x(b)?S(ot):b.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&we(I)}function N(I){let b=I.textures;for(let K=0,St=b.length;K<St;K++){let yt=b[K];if(x(yt)&&yt.mipmapsAutoUpdate===!0){let Pt=R(I),wt=n.get(yt).__webglTexture;e.bindTexture(Pt,wt),S(Pt),e.unbindTexture()}}}let Ot=[];function At(I){if(I.samples>0){if(pt(I)===!1){let b=I.textures,K=I.width,St=I.height,yt=i.COLOR_BUFFER_BIT,Pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(I),ot=b.length>1;if(ot)for(let Nt=0;Nt<b.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Nt=0;Nt<b.length;Nt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Nt]);let Wt=n.get(b[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,K,St,0,0,K,St,yt,i.NEAREST),l===!0&&(Ot.length=0,Ot.push(i.COLOR_ATTACHMENT0+Nt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ot.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Nt=0;Nt<b.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Nt]);let Wt=n.get(b[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ft(I){return Math.min(s.maxSamples,I.samples)}function pt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function $t(I){let b=a.render.frame;c.get(I)!==b&&(c.set(I,b),I.update())}function xt(I,b){let K=I.colorSpace,St=I.format,yt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==Yr&&K!==$i&&(Ne.getTransfer(K)===ke?(St!==gi||yt!==Vn)&&ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",K)),b}function bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=et,this.resetTextureUnits=W,this.getTextureUnits=Q,this.setTextureUnits=j,this.setTexture2D=tt,this.setTexture2DArray=ht,this.setTexture3D=ft,this.setTextureCube=rt,this.rebindTextures=le,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=pt,this.dispose=B}function A1(i,t){function e(n,s=$i){let r,a=Ne.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return i.BYTE;if(n===Jc)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===th)return i.RGB;if(n===gi)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===nl)return i.RED;if(n===il)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===Ta||n===Aa||n===Ra||n===Ca)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ol||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===Ia||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Pl||n===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Nl||n===Pa||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ci({vertexShader:R1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,p=null,u=null,f=null,d=null,M=typeof XRWebGLBinding<"u",g=new Sh,m={},y=e.getContextAttributes(),x=null,S=null,R=[],v=[],_=new zt,w=null,k=null,C=new Dn;C.viewport=new qe;let G=new Dn;G.viewport=new qe;let D=[C,G],T=new Jo,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=R[X];return tt===void 0&&(tt=new hr,R[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=R[X];return tt===void 0&&(tt=new hr,R[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=R[X];return tt===void 0&&(tt=new hr,R[X]=tt),tt.getHandSpace()};function V(X){let tt=v.indexOf(X.inputSource);if(tt===-1)return;let ht=R[tt];ht!==void 0&&(ht.update(X.inputSource,X.frame,h||a),ht.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",$);for(let X=0;X<R.length;X++){let tt=v[X];tt!==null&&(v[X]=null,R[X].disconnect(tt))}L=null,B=null,g.reset();for(let X in m)delete m[X];if(t.setRenderTarget(x),f=null,u=null,p=null,s=null,S=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),k!==null){let X=k.camera;X.fov=k.fov,X.zoom=k.zoom,X.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",U),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,ft=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?Li:bi,ft=y.stencil?Us:pi);let Vt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Qn(u.textureWidth,u.textureHeight,{format:gi,type:Vn,depthTexture:new qi(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Qn(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(X){for(let tt=0;tt<X.removed.length;tt++){let ht=X.removed[tt],ft=v.indexOf(ht);ft>=0&&(v[ft]=null,R[ft].disconnect(ht))}for(let tt=0;tt<X.added.length;tt++){let ht=X.added[tt],ft=v.indexOf(ht);if(ft===-1){for(let Vt=0;Vt<R.length;Vt++)if(Vt>=v.length){v.push(ht),ft=Vt;break}else if(v[Vt]===null){v[Vt]=ht,ft=Vt;break}if(ft===-1)break}let rt=R[ft];rt&&rt.connect(ht)}}function O(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,ht=X.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),T.near=G.near=C.near=tt,T.far=G.far=C.far=ht,(L!==T.near||B!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),L=T.near,B=T.far),T.layers.mask=X.layers.mask|6,C.layers.mask=T.layers.mask&-5,G.layers.mask=T.layers.mask&-3;let ft=X.parent,rt=T.cameras;O(T,ft);for(let Vt=0;Vt<rt.length;Vt++)O(rt[Vt],ft);T.projectionMatrix.copy(C.projectionMatrix),T.projectionMatrixInverse.copy(C.projectionMatrixInverse),k===null&&X.isPerspectiveCamera&&(k={camera:X,fov:X.fov,zoom:X.zoom}),W(X,T,ft)};function W(X,tt,ht){ht===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(ht.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=or*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(T)},this.getCameraTexture=function(X){return m[X]};let Q=null;function j(X,tt){if(c=tt.getViewerPose(h||a),d=tt,c!==null){let ht=c.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let ft=!1;ht.length!==T.cameras.length&&(T.cameras.length=0,ft=!0);for(let H=0;H<ht.length;H++){let st=ht[H],_t=null;if(f!==null)_t=f.getViewport(st);else{let kt=p.getViewSubImage(u,st);_t=kt.viewport,H===0&&(t.setRenderTargetTextures(S,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(S))}let vt=D[H];vt===void 0&&(vt=new Dn,vt.layers.enable(H),vt.viewport=new qe,D[H]=vt),vt.matrix.fromArray(st.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(st.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(_t.x,_t.y,_t.width,_t.height),H===0&&(T.matrix.copy(vt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ft===!0&&T.cameras.push(vt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=n.getBinding();let H=p.getDepthInformation(ht[0]);H&&H.isValid&&H.texture&&g.init(H,s.renderState)}if(rt&&rt.includes("camera-access")&&M){t.state.unbindTexture(),p=n.getBinding();for(let H=0;H<ht.length;H++){let st=ht[H].camera;if(st){let _t=m[st];_t||(_t=new na,m[st]=_t);let vt=p.getCameraImage(st);_t.sourceTexture=vt}}}}for(let ht=0;ht<R.length;ht++){let ft=v[ht],rt=R[ht];ft!==null&&rt!==void 0&&rt.update(ft,tt,h||a)}Q&&Q(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),d=null}let et=new Of;et.setAnimationLoop(j),this.setAnimationLoop=function(X){Q=X},this.dispose=function(){}}},I1=new Ge,Yf=new be;Yf.set(-1,0,0,0,1,0,0,0,1);function P1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ch(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,x,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),c(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,x):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),x=y.envMap,S=y.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(I1.makeRotationFromEuler(S)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Yf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L1(i,t,e,n){let s={},r={};function a(y,x){let S=x.program;n.uniformBlockBinding(y,S,s[y.id])}function o(y,x){let S=s[y.id];S===void 0&&(d(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",g));let R=x.program;n.updateUBOMapping(y,R);let v=t.render.frame;r[y.id]!==v&&(h(y),r[y.id]=v)}function l(y){let x=i.createBuffer(),S=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function h(y){let x=s[y.id],S=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let v=0,_=S.length;v<_;v++){let w=S[v];if(Array.isArray(w))for(let k=0,C=w.length;k<C;k++)c(w[k],v,k,R);else c(w,v,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(y,x,S,R){if(u(y,x,S,R)===!0){let v=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let k=0;k<_.length;k++){let C=_[k],G=M(C,!0);p(C,y.__data,w),w+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function p(y,x,S){typeof y=="number"||typeof y=="boolean"?x[S]=y:y.isMatrix3?(x[S]=y.elements[0],x[S+1]=y.elements[1],x[S+2]=y.elements[2],x[S+3]=0,x[S+4]=y.elements[3],x[S+5]=y.elements[4],x[S+6]=y.elements[5],x[S+7]=0,x[S+8]=y.elements[6],x[S+9]=y.elements[7],x[S+10]=y.elements[8],x[S+11]=0):ArrayBuffer.isView(y)?x.set(y.subarray(0,x.length-S),S):y.toArray(x,S)}function u(y,x,S,R){let v=y.value,_=x+"_"+S;if(Array.isArray(v)){R[_]===void 0&&(R[_]=[]);let w=R[_],k=!1;for(let C=0;C<v.length;C++)f(v[C],w,C)===!0&&(k=!0);return k}return f(v,R,_)}function f(y,x,S){if(x[S]===void 0)return typeof y=="number"||typeof y=="boolean"?x[S]=y:ArrayBuffer.isView(y)?x[S]=y.slice():x[S]=y.clone(),!0;{let R=x[S];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return x[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function d(y){let x=y.uniforms,S=0,R=16;for(let _=0,w=x.length;_<w;_++){let k=Array.isArray(x[_])?x[_]:[x[_]];for(let C=0,G=k.length;C<G;C++){let D=k[C],T=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(x[_])||Array.isArray(D.value),B=S;for(let U=0,$=T.length;U<$;U++){let O=T[U],W=M(O,L),Q=S%R,j=Q%W.boundary,et=Q+j;S+=j,et!==0&&R-et<W.storage&&(S+=R-et),U===0&&(B=S),S+=W.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((S-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let v=S%R;return v>0&&(S+=R-v),y.__size=S,y.__cache={},this}function M(y,x){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ye("WebGLRenderer: Unsupported uniform value type.",y),x===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){let x=y.target;x.removeEventListener("dispose",g),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var D1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function N1(){return Di===null&&(Di=new Qr(D1,16,16,ys,mi),Di.name="DFG_LUT",Di.minFilter=Nn,Di.magFilter=Nn,Di.wrapS=Mi,Di.wrapT=Mi,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Gl=class{constructor(t={}){let{canvas:e=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Vn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let M=f,g=new Set([rl,sl,il]),m=new Set([Vn,pi,br,Us,tl,el]),y=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,v=null,_=[],w=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,G=!1,D=null,T=null,L=null,B=null;this._outputColorSpace=gn;let V=0,U=0,$=null,O=-1,W=null,Q=new qe,j=new qe,et=null,X=new re(0),tt=0,ht=e.width,ft=e.height,rt=1,Vt=null,nt=null,H=new qe(0,0,ht,ft),st=new qe(0,0,ht,ft),_t=!1,vt=new cs,kt=new Io,Ht=!1,he=!1,jt=new Ge,ve=new Z,Se=new qe,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function gt(){return $===null?rt:1}let N=n;function Ot(E,Y){return e.getContext(E,Y)}let At,Ft,pt,$t,xt,bt,I,b,K,St,yt,Pt,wt,ot,lt,Nt,Wt,z,mt,Rt,Ut,Bt,qt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",q,!1),e.addEventListener("webglcontextrestored",J,!1),e.addEventListener("webglcontextcreationerror",dt,!1),N===null){let Y="webgl2";if(N=Ot(Y,E),N===null)throw Ot(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(E){throw e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),xe("WebGLRenderer: "+E.message),E}function de(){At=new Xg(N),At.init(),Ut=new A1(N,At),Ft=new Ng(N,At,t,Ut),pt=new E1(N,At),Ft.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),T=N.createFramebuffer(),L=N.createFramebuffer(),B=N.createFramebuffer(),$t=new $g(N),xt=new u1,bt=new T1(N,At,pt,xt,Ft,Ut,$t),I=new Wg(C),b=new Yp(N),Bt=new Lg(N,b),K=new qg(N,b,$t,Bt),St=new Jg(N,K,b,Bt,$t),z=new Zg(N,Ft,bt),lt=new Ug(xt),yt=new h1(C,I,At,Ft,Bt,lt),Pt=new P1(C,xt),wt=new d1,ot=new y1(At),Wt=new Pg(C,I,pt,St,d,l),Nt=new w1(C,St,Ft),qt=new L1(N,$t,Ft,pt),mt=new Dg(N,At,$t),Rt=new Yg(N,At,$t),$t.programs=yt.programs,C.capabilities=Ft,C.extensions=At,C.properties=xt,C.renderLists=wt,C.shadowMap=Nt,C.state=pt,C.info=$t}M!==Vn&&(k=new jg(M,e.width,e.height,o,s,r));let A=new bh(C,N);this.xr=A,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=At.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=At.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(E){E===void 0||E===rt||(rt=E,this.setSize(ht,ft,!1))},this.getSize=function(E){return E.set(ht,ft)},this.setSize=function(E,Y,ut=!0){if(A.isPresenting){ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=E,ft=Y,e.width=Math.floor(E*rt),e.height=Math.floor(Y*rt),ut===!0&&(e.style.width=E+"px",e.style.height=Y+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(ht*rt,ft*rt).floor()},this.setDrawingBufferSize=function(E,Y,ut){ht=E,ft=Y,rt=ut,e.width=Math.floor(E*ut),e.height=Math.floor(Y*ut),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,E,Y)},this.setEffects=function(E){if(M===Vn){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Y=0;Y<E.length;Y++)if(E[Y].isOutputPass===!0){ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Q)},this.getViewport=function(E){return E.copy(H)},this.setViewport=function(E,Y,ut,at){E.isVector4?H.set(E.x,E.y,E.z,E.w):H.set(E,Y,ut,at),pt.viewport(Q.copy(H).multiplyScalar(gt()).round())},this.getScissor=function(E){return E.copy(st)},this.setScissor=function(E,Y,ut,at){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,Y,ut,at),pt.scissor(j.copy(st).multiplyScalar(gt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(E){pt.setScissorTest(_t=E)},this.setOpaqueSort=function(E){Vt=E},this.setTransparentSort=function(E){nt=E},this.getClearColor=function(E){return E.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,ut=!0){let at=0;if(E){let ct=!1;if($!==null){let Gt=$.texture.format;ct=g.has(Gt)}if(ct){let Gt=$.texture.type,ne=m.has(Gt),Xt=Wt.getClearColor(),Jt=Wt.getClearAlpha(),ue=Xt.r,_e=Xt.g,P=Xt.b;ne?(y[0]=ue,y[1]=_e,y[2]=P,y[3]=Jt,N.clearBufferuiv(N.COLOR,0,y)):(x[0]=ue,x[1]=_e,x[2]=P,x[3]=Jt,N.clearBufferiv(N.COLOR,0,x))}else at|=N.COLOR_BUFFER_BIT}Y&&(at|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(at|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&N.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),k!==null&&k.dispose(),Wt.dispose(),wt.dispose(),ot.dispose(),bt.dispose(),xt.dispose(),I.dispose(),St.dispose(),K.dispose(),Bt.dispose(),qt.dispose(),yt.dispose(),A.dispose(),A.removeEventListener("sessionstart",zn),A.removeEventListener("sessionend",He),un.stop()};function q(E){E.preventDefault(),rh("WebGLRenderer: Context Lost."),G=!0}function J(){rh("WebGLRenderer: Context Restored."),G=!1;let E=$t.autoReset,Y=Nt.enabled,ut=Nt.autoUpdate,at=Nt.needsUpdate,ct=Nt.type;de(),$t.autoReset=E,Nt.enabled=Y,Nt.autoUpdate=ut,Nt.needsUpdate=at,Nt.type=ct}function dt(E){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ct(E){let Y=E.target;Y.removeEventListener("dispose",Ct),Yt(Y)}function Yt(E){Ae(E),xt.remove(E)}function Ae(E){let Y=xt.get(E).programs;Y!==void 0&&(Y.forEach(function(ut){yt.releaseProgram(ut)}),(E.isShaderMaterial||E.isNodeMaterial)&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,ut,at,ct,Gt){Y===null&&(Y=we);let ne=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,Xt=Ms(E,Y,ut,at,ct);pt.setMaterial(at,ne);let Jt=ut.index,ue=1;if(at.wireframe===!0){if(Jt=K.getWireframeAttribute(ut),Jt===void 0)return;ue=2}let _e=ut.drawRange,P=ut.attributes.position,F=_e.start*ue,it=(_e.start+_e.count)*ue;Gt!==null&&(F=Math.max(F,Gt.start*ue),it=Math.min(it,(Gt.start+Gt.count)*ue)),Jt!==null?(F=Math.max(F,0),it=Math.min(it,Jt.count)):P!=null&&(F=Math.max(F,0),it=Math.min(it,P.count));let Mt=it-F;if(Mt<0||Mt===1/0)return;Bt.setup(ct,at,Xt,ut,Jt);let Et,Tt=mt;if(Jt!==null&&(Et=b.get(Jt),Tt=Rt,Tt.setIndex(Et)),ct.isMesh)at.wireframe===!0?(pt.setLineWidth(at.wireframeLinewidth*gt()),Tt.setMode(N.LINES)):Tt.setMode(N.TRIANGLES);else if(ct.isLine){let Qt=at.linewidth;Qt===void 0&&(Qt=1),pt.setLineWidth(Qt*gt()),ct.isLineSegments?Tt.setMode(N.LINES):ct.isLineLoop?Tt.setMode(N.LINE_LOOP):Tt.setMode(N.LINE_STRIP)}else ct.isPoints?Tt.setMode(N.POINTS):ct.isSprite&&Tt.setMode(N.TRIANGLES);if(ct.isBatchedMesh)if(At.get("WEBGL_multi_draw"))Tt.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let Qt=ct._multiDrawStarts,Dt=ct._multiDrawCounts,ae=ct._multiDrawCount,te=Jt?b.get(Jt).bytesPerElement:1,se=xt.get(at).currentProgram.getUniforms();for(let oe=0;oe<ae;oe++)se.setValue(N,"_gl_DrawID",oe),Tt.render(Qt[oe]/te,Dt[oe])}else if(ct.isInstancedMesh)Tt.renderInstances(F,Mt,ct.count);else if(ut.isInstancedBufferGeometry){let Qt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Dt=Math.min(ut.instanceCount,Qt);Tt.renderInstances(F,Mt,Dt)}else Tt.render(F,Mt)};function ge(E,Y,ut,at){D!==null&&E.isNodeMaterial&&D.setObject(at,E),Ht===!0&&lt.setState(E,ut,!1),E.transparent===!0&&E.side===Qe&&E.forceSinglePass===!1?(E.side=_n,E.needsUpdate=!0,Pe(E,Y,at),E.side=_s,E.needsUpdate=!0,Pe(E,Y,at),E.side=Qe):Pe(E,Y,at)}this.compile=function(E,Y,ut=null){ut===null&&(ut=E),D!==null&&D.renderStart(E,Y,ut),v=ot.get(ut),v.init(Y),w.push(v),ut.traverseVisible(function(ct){ct.isLight&&ct.layers.test(Y.layers)&&(v.pushLight(ct),ct.castShadow&&v.pushShadow(ct))}),E!==ut&&E.traverseVisible(function(ct){ct.isLight&&ct.layers.test(Y.layers)&&(v.pushLight(ct),ct.castShadow&&v.pushShadow(ct))}),v.setupLights(),D!==null&&D.updateLights(v.state.lightsArray),he=this.localClippingEnabled,Ht=lt.init(this.clippingPlanes,he),Ht===!0&&lt.setGlobalState(this.clippingPlanes,Y),D!==null&&Nt.render(v.state.shadowsArray,ut,Y);let at=new Set;return E.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Gt=ct.material;if(Gt)if(Array.isArray(Gt))for(let ne=0;ne<Gt.length;ne++){let Xt=Gt[ne];ge(Xt,ut,Y,ct),at.add(Xt)}else ge(Gt,ut,Y,ct),at.add(Gt)}),v=w.pop(),D!==null&&D.renderEnd(),at},this.compileAsync=function(E,Y,ut=null){let at=this.compile(E,Y,ut);return new Promise(ct=>{function Gt(){if(at.forEach(function(ne){let Jt=xt.get(ne).currentProgram;(Jt===void 0||Jt.isReady())&&at.delete(ne)}),at.size===0){ct(E);return}setTimeout(Gt,10)}At.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let Ee=null;function nn(E){Ee&&Ee(E)}function zn(){un.stop()}function He(){un.start()}let un=new Of;un.setAnimationLoop(nn),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(E){Ee=E,A.setAnimationLoop(E),E===null?un.stop():un.start()},A.addEventListener("sessionstart",zn),A.addEventListener("sessionend",He),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;D!==null&&D.renderStart(E,Y);let ut=A.enabled===!0&&A.isPresenting===!0,at=k!==null&&($===null||ut)&&k.begin(C,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),A.enabled===!0&&A.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(A.cameraAutoUpdate===!0&&A.updateCamera(Y),Y=A.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,Y,$),v=ot.get(E,w.length),v.init(Y),v.state.textureUnits=bt.getTextureUnits(),w.push(v),jt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?kt.setFromArrayCamera(Y):vt.setFromProjectionMatrix(jt,ai,Y.reversedDepth),he=this.localClippingEnabled,Ht=lt.init(this.clippingPlanes,he),R=wt.get(E,_.length),R.init(),_.push(R),this.info.render.frame++,A.enabled===!0&&A.isPresenting===!0){let ne=C.xr.getDepthSensingMesh();ne!==null&&kn(ne,Y,-1/0,C.sortObjects)}kn(E,Y,0,C.sortObjects),R.finish(),D!==null&&D.updateLights(v.state.lightsArray),C.sortObjects===!0&&R.sort(Vt,nt),le=A.enabled===!1||A.isPresenting===!1||A.hasDepthSensing()===!1,le&&Wt.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&lt.beginShadows();let ct=v.state.shadowsArray;if(Nt.render(ct,E,Y),Ht===!0&&lt.endShadows(),(at&&k.hasRenderPass())===!1){let ne=R.opaque,Xt=R.transmissive;if(v.setupLights(),Y.isArrayCamera){let Jt=Y.cameras;if(Xt.length>0)for(let ue=0,_e=Jt.length;ue<_e;ue++){let P=Jt[ue];Zt(ne,Xt,E,P)}le&&Wt.render(E);for(let ue=0,_e=Jt.length;ue<_e;ue++){let P=Jt[ue];It(R,E,P,P.viewport)}}else Xt.length>0&&Zt(ne,Xt,E,Y),le&&Wt.render(E),It(R,E,Y)}$!==null&&U===0&&(bt.updateMultisampleRenderTarget($),bt.updateRenderTargetMipmap($)),at&&k.end(C),E.isScene===!0&&E.onAfterRender(C,E,Y),Bt.resetDefaultState(),O=-1,W=null,w.pop(),w.length>0?(v=w[w.length-1],bt.setTextureUnits(v.state.textureUnits),Ht===!0&&lt.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,D!==null&&D.renderEnd()};function kn(E,Y,ut,at){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)ut=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){let ne=Y.isArrayCamera?kt:vt;if(!E.frustumCulled||E.intersectsFrustum(ne)){at&&Se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(jt);let Xt=St.update(E),Jt=E.material;Jt.visible&&R.push(E,Xt,Jt,ut,Se.z,null,Y)}}else if(E.isMesh||E.isLine||E.isPoints){let ne=Y.isArrayCamera?kt:vt;if(!E.frustumCulled||E.intersectsFrustum(ne)){let Xt=St.update(E),Jt=E.material;if(at&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Se.copy(E.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),Se.copy(Xt.boundingSphere.center)),Se.applyMatrix4(E.matrixWorld).applyMatrix4(jt)),Array.isArray(Jt)){let ue=Xt.groups;for(let _e=0,P=ue.length;_e<P;_e++){let F=ue[_e],it=Jt[F.materialIndex];it&&it.visible&&R.push(E,Xt,it,ut,Se.z,F,Y)}}else Jt.visible&&R.push(E,Xt,Jt,ut,Se.z,null,Y)}}}let Gt=E.children;for(let ne=0,Xt=Gt.length;ne<Xt;ne++)kn(Gt[ne],Y,ut,at)}function It(E,Y,ut,at){let{opaque:ct,transmissive:Gt,transparent:ne}=E;v.setupLightsView(ut),Ht===!0&&lt.setGlobalState(C.clippingPlanes,ut),at&&pt.viewport(Q.copy(at)),ct.length>0&&ee(ct,Y,ut),Gt.length>0&&ee(Gt,Y,ut),ne.length>0&&ee(ne,Y,ut),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Zt(E,Y,ut,at){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[at.id]===void 0){let F=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[at.id]=new Qn(1,1,{generateMipmaps:!0,type:F?mi:Vn,minFilter:Ns,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let Gt=v.state.transmissionRenderTarget[at.id],ne=at.viewport||Q;Gt.setSize(ne.z*C.transmissionResolutionScale,ne.w*C.transmissionResolutionScale);let Xt=C.getRenderTarget(),Jt=C.getActiveCubeFace(),ue=C.getActiveMipmapLevel();C.setRenderTarget(Gt),C.getClearColor(X),tt=C.getClearAlpha(),tt<1&&C.setClearColor(16777215,.5),C.clear(),le&&Wt.render(ut);let _e=C.toneMapping;C.toneMapping=Pi;let P=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),v.setupLightsView(at),Ht===!0&&lt.setGlobalState(C.clippingPlanes,at),ee(E,ut,at),bt.updateMultisampleRenderTarget(Gt),bt.updateRenderTargetMipmap(Gt),At.has("WEBGL_multisampled_render_to_texture")===!1){let F=!1;for(let it=0,Mt=Y.length;it<Mt;it++){let Et=Y[it],{object:Tt,geometry:Qt,material:Dt,group:ae}=Et;if(Dt.side===Qe&&Tt.layers.test(at.layers)){let te=Dt.side;Dt.side=_n,Dt.needsUpdate=!0,Re(Tt,ut,at,Qt,Dt,ae),Dt.side=te,Dt.needsUpdate=!0,F=!0}}F===!0&&(bt.updateMultisampleRenderTarget(Gt),bt.updateRenderTargetMipmap(Gt))}C.setRenderTarget(Xt,Jt,ue),C.setClearColor(X,tt),P!==void 0&&(at.viewport=P),C.toneMapping=_e}function ee(E,Y,ut){let at=Y.isScene===!0?Y.overrideMaterial:null;for(let ct=0,Gt=E.length;ct<Gt;ct++){let ne=E[ct],{object:Xt,geometry:Jt,group:ue}=ne,_e=ne.material;_e.allowOverride===!0&&at!==null&&(_e=at),Xt.layers.test(ut.layers)&&Re(Xt,Y,ut,Jt,_e,ue)}}function Re(E,Y,ut,at,ct,Gt){D!==null&&ct.isNodeMaterial&&D.setObject(E,ct),E.onBeforeRender(C,Y,ut,at,ct,Gt),E.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ct.onBeforeRender(C,Y,ut,at,E,Gt),ct.transparent===!0&&ct.side===Qe&&ct.forceSinglePass===!1?(ct.side=_n,ct.needsUpdate=!0,C.renderBufferDirect(ut,Y,at,ct,E,Gt),ct.side=_s,ct.needsUpdate=!0,C.renderBufferDirect(ut,Y,at,ct,E,Gt),ct.side=Qe):C.renderBufferDirect(ut,Y,at,ct,E,Gt),E.onAfterRender(C,Y,ut,at,ct,Gt)}function Te(E){let Y=0;for(let ut of E)ut.texture!==null&&Y++;return Y}function Pe(E,Y,ut){Y.isScene!==!0&&(Y=we);let at=xt.get(E),ct=v.state.lights,Gt=v.state.shadowsArray,ne=ct.state.version,Xt=yt.getParameters(E,ct.state,Gt,Y,ut,v.state.lightProbeGridArray),Jt=yt.getProgramCacheKey(Xt),ue=at.programs;at.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Y.environment:null,at.fog=Y.fog;let _e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;at.envMap=I.get(E.envMap||at.environment,_e),at.envMapRotation=at.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,ue===void 0&&(E.addEventListener("dispose",Ct),ue=new Map,at.programs=ue,at.programVariants=new Map);let P=ue.get(Jt);if(P!==void 0){if(at.currentProgram===P&&at.lightsStateVersion===ne)return Pn(E,Xt),P}else Xt.uniforms=yt.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,ut,Xt),E.onBeforeCompile(Xt,C),P=yt.acquireProgram(Xt,Jt),ue.set(Jt,P),at.uniforms=Xt.uniforms;let F=at.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(F.clippingPlanes=lt.uniform),Pn(E,Xt),at.needsLights=$e(E),at.lightsStateVersion=ne,at.needsLights&&(F.ambientLightColor.value=ct.state.ambient,F.sunLights.value=ct.state.sun,F.sunLightShadows.value=ct.state.sunShadow,F.directionalLights.value=ct.state.directional,F.directionalLightShadows.value=ct.state.directionalShadow,F.spotLights.value=ct.state.spot,F.spotLightShadows.value=ct.state.spotShadow,F.rectAreaLights.value=ct.state.rectArea,F.ltc_1.value=ct.state.rectAreaLTC1,F.ltc_2.value=ct.state.rectAreaLTC2,F.pointLights.value=ct.state.point,F.pointLightShadows.value=ct.state.pointShadow,F.hemisphereLights.value=ct.state.hemi,F.sunShadowMatrix.value=ct.state.sunShadowMatrix,F.sunShadowCascade.value=ct.state.sunShadowCascade,F.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,F.spotLightMatrix.value=ct.state.spotLightMatrix,F.spotLightMap.value=ct.state.spotLightMap,F.pointShadowMatrix.value=ct.state.pointShadowMatrix),at.numLightProbeGrids=Te(v.state.lightProbeGridArray),at.currentProgram=P,at.uniformsList=null,P}function Fe(E,Y,ut,at,ct){let Gt=xt.get(E),ne=Gt.currentProgram.id+","+at+","+ct,Xt=Gt.programVariants.get(ne);return Xt===void 0?(Xt=Pe(E,Y,ut),Gt.programVariants.set(ne,Xt)):(Gt.currentProgram=Xt,Gt.uniformsList=null,Gt.outputColorSpace=at,Gt.toneMapping=ct),Xt}function ze(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=wr.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function Pn(E,Y){let ut=xt.get(E);ut.outputColorSpace=Y.outputColorSpace,ut.batching=Y.batching,ut.batchingColor=Y.batchingColor,ut.instancing=Y.instancing,ut.instancingColor=Y.instancingColor,ut.instancingMorph=Y.instancingMorph,ut.skinning=Y.skinning,ut.morphTargets=Y.morphTargets,ut.morphNormals=Y.morphNormals,ut.morphColors=Y.morphColors,ut.morphTargetsCount=Y.morphTargetsCount,ut.numClippingPlanes=Y.numClippingPlanes,ut.numIntersection=Y.numClipIntersection,ut.vertexAlphas=Y.vertexAlphas,ut.vertexTangents=Y.vertexTangents,ut.toneMapping=Y.toneMapping}function Ms(E,Y,ut,at,ct){Y.isScene!==!0&&(Y=we),bt.resetTextureUnits();let Gt=Y.fog,ne=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?Y.environment:null,Xt=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ne.workingColorSpace,Jt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,ue=I.get(at.envMap||ne,Jt),_e=at.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,P=!!ut.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),F=!!ut.morphAttributes.position,it=!!ut.morphAttributes.normal,Mt=!!ut.morphAttributes.color,Et=Pi;at.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Et=C.toneMapping);let Tt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Qt=Tt!==void 0?Tt.length:0,Dt=xt.get(at),ae=v.state.lights;if(Ht===!0&&(he===!0||E!==W)){let We=E===W&&at.id===O;lt.setState(at,E,We)}let te=!1,se=!1;at.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==ae.state.version||ct.isBatchedMesh&&Dt.batching===!1||!ct.isBatchedMesh&&Dt.batching===!0||ct.isBatchedMesh&&Dt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&Dt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&Dt.instancing===!1||!ct.isInstancedMesh&&Dt.instancing===!0||ct.isSkinnedMesh&&Dt.skinning===!1||!ct.isSkinnedMesh&&Dt.skinning===!0||ct.isInstancedMesh&&Dt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Dt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Dt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Dt.instancingMorph===!1&&ct.morphTexture!==null||Dt.envMap!==ue||at.fog===!0&&Dt.fog!==Gt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==lt.numPlanes||Dt.numIntersection!==lt.numIntersection)||Dt.vertexAlphas!==_e||Dt.vertexTangents!==P||Dt.morphTargets!==F||Dt.morphNormals!==it||Dt.morphColors!==Mt||Dt.morphTargetsCount!==Qt||Dt.numLightProbeGrids!==Te(v.state.lightProbeGridArray)?te=!0:(Dt.outputColorSpace!==Xt||Dt.toneMapping!==Et)&&(se=!0):(te=!0,Dt.__version=at.version);let oe=Dt.currentProgram;(te===!0||se===!0)&&(oe=se===!0?Fe(at,Y,ct,Xt,Et):Pe(at,Y,ct),D&&at.isNodeMaterial&&D.onUpdateProgram(at,oe,Dt));let Xe=!1,rn=!1,Gn=!1,De=oe.getUniforms(),sn=Dt.uniforms;if(pt.useProgram(oe.program)&&(Xe=!0,rn=!0,Gn=!0),at.id!==O&&(O=at.id,rn=!0),Xe||W!==E){pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),De.setValue(N,"projectionMatrix",E.projectionMatrix),De.setValue(N,"viewMatrix",E.matrixWorldInverse);let an=De.map.cameraPosition;an!==void 0&&an.setValue(N,ve.setFromMatrixPosition(E.matrixWorld)),Ft.logarithmicDepthBuffer&&De.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&De.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,rn=!0,Gn=!0)}if(Dt.needsLights&&(ae.state.sunShadowMap.length>0&&De.setValue(N,"sunShadowMap",ae.state.sunShadowMap,bt),ae.state.directionalShadowMap.length>0&&De.setValue(N,"directionalShadowMap",ae.state.directionalShadowMap,bt),ae.state.spotShadowMap.length>0&&De.setValue(N,"spotShadowMap",ae.state.spotShadowMap,bt),ae.state.pointShadowMap.length>0&&De.setValue(N,"pointShadowMap",ae.state.pointShadowMap,bt)),ct.isSkinnedMesh){De.setOptional(N,ct,"bindMatrix"),De.setOptional(N,ct,"bindMatrixInverse");let We=ct.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),De.setValue(N,"boneTexture",We.boneTexture,bt))}ct.isBatchedMesh&&(De.setOptional(N,ct,"batchingTexture"),De.setValue(N,"batchingTexture",ct._matricesTexture,bt),De.setOptional(N,ct,"batchingIdTexture"),De.setValue(N,"batchingIdTexture",ct._indirectTexture,bt),De.setOptional(N,ct,"batchingColorTexture"),ct._colorsTexture!==null&&De.setValue(N,"batchingColorTexture",ct._colorsTexture,bt));let Ln=ut.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&z.update(ct,ut,oe),(rn||Dt.receiveShadow!==ct.receiveShadow)&&(Dt.receiveShadow=ct.receiveShadow,De.setValue(N,"receiveShadow",ct.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&Y.environment!==null&&(sn.envMapIntensity.value=Y.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=N1()),rn){if(De.setValue(N,"toneMappingExposure",C.toneMappingExposure),Dt.needsLights&&Ue(sn,Gn),Gt&&at.fog===!0&&Pt.refreshFogUniforms(sn,Gt),Pt.refreshMaterialUniforms(sn,at,rt,ft,v.state.transmissionRenderTarget[E.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let We=S,an=0;for(let xi of v.state.lightProbeGridArray)xi.texture!==null&&(We.textures[an]=xi.texture,We.min[an]=xi.boundingBox.min,We.max[an]=xi.boundingBox.max,We.resolution[an]=xi.resolution,We.intensity[an]=xi.intensity,an++);for(let xi in We)We[xi].length=an;sn.probesSH.value=We.textures,sn.probesMin.value=We.min,sn.probesMax.value=We.max,sn.probesResolution.value=We.resolution,sn.probesIntensity.value=We.intensity}wr.upload(N,ze(Dt),sn,bt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(wr.upload(N,ze(Dt),sn,bt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&De.setValue(N,"center",ct.center),De.setValue(N,"modelViewMatrix",ct.modelViewMatrix),De.setValue(N,"normalMatrix",ct.normalMatrix),De.setValue(N,"modelMatrix",ct.matrixWorld),at.uniformsGroups!==void 0){let We=at.uniformsGroups;for(let an=0,xi=We.length;an<xi;an++){let Fh=We[an];qt.update(Fh,oe),qt.bind(Fh,oe)}}return oe}function Ue(E,Y){E.ambientLightColor.needsUpdate=Y,E.sunLights.needsUpdate=Y,E.sunLightShadows.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function $e(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,Y,ut){let at=xt.get(E);at.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),xt.get(E.texture).__webglTexture=Y,xt.get(E.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ut,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let ut=xt.get(E);ut.__webglFramebuffer=Y,ut.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(E,Y=0,ut=0){$=E,V=Y,U=ut;let at=null,ct=!1,Gt=!1;if(E){let Xt=xt.get(E);if(Xt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(N.FRAMEBUFFER,Xt.__webglFramebuffer),Q.copy(E.viewport),j.copy(E.scissor),et=E.scissorTest,pt.viewport(Q),pt.scissor(j),pt.setScissorTest(et),O=-1;return}else if(Xt.__webglFramebuffer===void 0)bt.setupRenderTarget(E);else if(Xt.__hasExternalTextures)bt.rebindTextures(E,xt.get(E.texture).__webglTexture,xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let _e=E.depthTexture;if(Xt.__boundDepthTexture!==_e){if(_e!==null&&xt.has(_e)&&(E.width!==_e.image.width||E.height!==_e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(E)}}let Jt=E.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Gt=!0);let ue=xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ue[Y])?at=ue[Y][ut]:at=ue[Y],ct=!0):E.samples>0&&bt.useMultisampledRTT(E)===!1?at=xt.get(E).__webglMultisampledFramebuffer:Array.isArray(ue)?at=ue[ut]:at=ue,Q.copy(E.viewport),j.copy(E.scissor),et=E.scissorTest}else Q.copy(H).multiplyScalar(rt).round(),j.copy(st).multiplyScalar(rt).round(),et=_t;if(ut!==0&&(at=T),pt.bindFramebuffer(N.FRAMEBUFFER,at)&&pt.drawBuffers(E,at),pt.viewport(Q),pt.scissor(j),pt.setScissorTest(et),ct){let Xt=xt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Xt.__webglTexture,ut)}else if(Gt){let Xt=Y;for(let Jt=0;Jt<E.textures.length;Jt++){let ue=xt.get(E.textures[Jt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Jt,ue.__webglTexture,ut,Xt)}}else if(E!==null&&ut!==0){let Xt=xt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xt.__webglTexture,ut)}O=-1};function Ze(E){let Y=xt.get(E);return(Y.__readFormat!==E.format||Y.__readType!==E.type)&&(Y.__readFormat=E.format,Y.__readType=E.type,Y.__formatReadable=Ft.textureFormatReadable(E.format),Y.__typeReadable=Ft.textureTypeReadable(E.type)),Y}this.readRenderTargetPixels=function(E,Y,ut,at,ct,Gt,ne,Xt=0){if(!(E&&E.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ne!==void 0&&(Jt=Jt[ne]),Array.isArray(Jt)&&(Jt=Jt[0]),Jt){let ue=pt.getBoundFramebuffer(N.READ_FRAMEBUFFER);pt.bindFramebuffer(N.READ_FRAMEBUFFER,Jt);try{let _e=E.textures[Xt],P=_e.format,F=_e.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Xt);let it=Ze(_e);if(it.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-at&&ut>=0&&ut<=E.height-ct&&N.readPixels(Y,ut,at,ct,Ut.convert(P),Ut.convert(F),Gt)}finally{pt.bindFramebuffer(N.READ_FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(E,Y,ut,at,ct,Gt,ne,Xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ne!==void 0&&(Jt=Jt[ne]),Array.isArray(Jt)&&(Jt=Jt[0]),Jt)if(Y>=0&&Y<=E.width-at&&ut>=0&&ut<=E.height-ct){let ue=pt.getBoundFramebuffer(N.READ_FRAMEBUFFER);pt.bindFramebuffer(N.READ_FRAMEBUFFER,Jt);let _e=E.textures[Xt],P=_e.format,F=_e.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Xt);let it=Ze(_e);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Mt),N.bufferData(N.PIXEL_PACK_BUFFER,Gt.byteLength,N.STREAM_READ),N.readPixels(Y,ut,at,ct,Ut.convert(P),Ut.convert(F),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(N.READ_FRAMEBUFFER,ue);let Et=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sf(N,Et,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Mt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Gt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Mt),N.deleteSync(Et),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,ut=0){let at=Math.pow(2,-ut),ct=Math.floor(E.image.width*at),Gt=Math.floor(E.image.height*at),ne=Y!==null?Y.x:0,Xt=Y!==null?Y.y:0;bt.setTexture2D(E,0),pt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,ut,0,0,ne,Xt,ct,Gt),pt.unbindTexture()},this.copyTextureToTexture=function(E,Y,ut=null,at=null,ct=0,Gt=0){let ne,Xt,Jt,ue,_e,P,F,it,Mt,Et=E.isCompressedTexture?E.mipmaps[Gt]:E.image;if(ut!==null)ne=ut.max.x-ut.min.x,Xt=ut.max.y-ut.min.y,Jt=ut.isBox3?ut.max.z-ut.min.z:1,ue=ut.min.x,_e=ut.min.y,P=ut.isBox3?ut.min.z:0;else{let De=Math.pow(2,-ct);ne=Math.floor(E.width*De),Xt=Math.floor(E.height*De),E.isDataArrayTexture?Jt=Et.depth:E.isData3DTexture?Jt=Math.floor(Et.depth*De):Jt=1,ue=0,_e=0,P=0}at!==null?(F=at.x,it=at.y,Mt=at.z):(F=0,it=0,Mt=0);let Tt=Ut.convert(Y.format),Qt=Ut.convert(Y.type),Dt;Y.isData3DTexture?(bt.setTexture3D(Y,0),Dt=N.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(bt.setTexture2DArray(Y,0),Dt=N.TEXTURE_2D_ARRAY):(bt.setTexture2D(Y,0),Dt=N.TEXTURE_2D),pt.activeTexture(N.TEXTURE0),pt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),pt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),pt.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);let ae=pt.getParameter(N.UNPACK_ROW_LENGTH),te=pt.getParameter(N.UNPACK_IMAGE_HEIGHT),se=pt.getParameter(N.UNPACK_SKIP_PIXELS),oe=pt.getParameter(N.UNPACK_SKIP_ROWS),Xe=pt.getParameter(N.UNPACK_SKIP_IMAGES);pt.pixelStorei(N.UNPACK_ROW_LENGTH,Et.width),pt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Et.height),pt.pixelStorei(N.UNPACK_SKIP_PIXELS,ue),pt.pixelStorei(N.UNPACK_SKIP_ROWS,_e),pt.pixelStorei(N.UNPACK_SKIP_IMAGES,P);let rn=E.isDataArrayTexture||E.isData3DTexture,Gn=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let De=xt.get(E),sn=xt.get(Y),Ln=xt.get(De.__renderTarget),We=xt.get(sn.__renderTarget);pt.bindFramebuffer(N.READ_FRAMEBUFFER,Ln.__webglFramebuffer),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let an=0;an<Jt;an++)rn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.get(E).__webglTexture,ct,P+an),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.get(Y).__webglTexture,Gt,Mt+an)),N.blitFramebuffer(ue,_e,ue+ne,_e+Xt,F,it,F+ne,it+Xt,N.DEPTH_BUFFER_BIT,N.NEAREST);pt.bindFramebuffer(N.READ_FRAMEBUFFER,null),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ct!==0||E.isRenderTargetTexture||xt.has(E)){let De=xt.get(E),sn=xt.get(Y);pt.bindFramebuffer(N.READ_FRAMEBUFFER,L),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let Ln=0;Ln<Jt;Ln++)rn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.__webglTexture,ct,P+Ln):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,De.__webglTexture,ct),Gn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,sn.__webglTexture,Gt,Mt+Ln):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,sn.__webglTexture,Gt),ct!==0?N.blitFramebuffer(ue,_e,ue+ne,_e+Xt,F,it,F+ne,it+Xt,N.COLOR_BUFFER_BIT,N.NEAREST):Gn?N.copyTexSubImage3D(Dt,Gt,F,it,Mt+Ln,ue,_e,ne,Xt):N.copyTexSubImage2D(Dt,Gt,F,it,ue,_e,ne,Xt);pt.bindFramebuffer(N.READ_FRAMEBUFFER,null),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Gn?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Dt,Gt,F,it,Mt,ne,Xt,Jt,Tt,Qt,Et.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D(Dt,Gt,F,it,Mt,Et.width,Et.height,Jt,Tt,Et.data):N.texSubImage3D(Dt,Gt,F,it,Mt,ne,Xt,Jt,Tt,Qt,Et):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Gt,F,it,ne,Xt,Tt,Qt,Et.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Gt,F,it,Et.width,Et.height,Tt,Et.data):N.texSubImage2D(N.TEXTURE_2D,Gt,F,it,ne,Xt,Tt,Qt,Et);pt.pixelStorei(N.UNPACK_ROW_LENGTH,ae),pt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,te),pt.pixelStorei(N.UNPACK_SKIP_PIXELS,se),pt.pixelStorei(N.UNPACK_SKIP_ROWS,oe),pt.pixelStorei(N.UNPACK_SKIP_IMAGES,Xe),Gt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&N.generateMipmap(Dt),pt.unbindTexture()},this.initRenderTarget=function(E){xt.get(E).__webglFramebuffer===void 0&&bt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?bt.setTextureCube(E,0):E.isData3DTexture?bt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?bt.setTexture2DArray(E,0):bt.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){V=0,U=0,$=null,pt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var $f={type:"change"},Eh={type:"start"},Jf={type:"end"},Wl=new ls,Zf=new Jn,U1=Math.cos(70*Fl.DEG2RAD),vn=new Z,Hn=2*Math.PI,Oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wh=1e-6,Xl=class extends Sa{constructor(t,e=null){super(t,e),this.state=Oe.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new jn,this._lastTargetPosition=new Z,this._quat=new jn().setFromUnitVectors(t.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vr,this._sphericalDelta=new vr,this._scale=1,this._panOffset=new Z,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new Z,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=O1.bind(this),this._onPointerDown=F1.bind(this),this._onPointerUp=B1.bind(this),this._onContextMenu=X1.bind(this),this._onMouseWheel=G1.bind(this),this._onKeyDown=V1.bind(this),this._onTouchStart=H1.bind(this),this._onTouchMove=W1.bind(this),this._onMouseDown=z1.bind(this),this._onMouseMove=k1.bind(this),this._interceptControlDown=q1.bind(this),this._interceptControlUp=Y1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Oe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent($f),this.update(),this.state=Oe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;vn.copy(e).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===Oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Hn:n>Math.PI&&(n-=Hn),s<-Math.PI?s+=Hn:s>Math.PI&&(s-=Hn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),e.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=vn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new Z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new Z(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Wl.origin.copy(this.object.position),Wl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wl.direction))<U1?this.object.lookAt(this.target):(Zf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wl.intersectPlane(Zf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wh||this._lastTargetPosition.distanceToSquared(this.target)>wh?(this.dispatchEvent($f),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Hn/60*this.autoRotateSpeed*t:Hn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){vn.setFromMatrixColumn(e,0),vn.multiplyScalar(-t),this._panOffset.add(vn)}_panUp(t,e){this.screenSpacePanning===!0?vn.setFromMatrixColumn(e,1):(vn.setFromMatrixColumn(e,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(t),this._panOffset.add(vn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;vn.copy(s).sub(this.target);let r=vn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function F1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function O1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function B1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jf),this.state=Oe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function z1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Oe.DOLLY;break;case ms.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Oe.ROTATE}break;case ms.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Oe.PAN}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(Eh)}function k1(i){switch(this.state){case Oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function G1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Oe.NONE||(i.preventDefault(),this.dispatchEvent(Eh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Jf))}function V1(i){this.enabled!==!1&&this._handleKeyDown(i)}function H1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1){this.state=Oe.NONE;break}this._handleTouchStartRotate(i),this.state=Oe.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1){this.state=Oe.NONE;break}this._handleTouchStartPan(i),this.state=Oe.TOUCH_PAN;break;default:this.state=Oe.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Oe.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Oe.TOUCH_DOLLY_ROTATE;break;default:this.state=Oe.NONE}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(Eh)}function W1(i){switch(this._trackPointer(i),this.state){case Oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Oe.NONE}}function X1(i){this.enabled!==!1&&i.preventDefault()}function q1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Y1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new je;l.morphTargetsRelative=o;let h=0;for(let c=0;c<i.length;++c){let p=i[c],u=0,f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in p.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(p.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in p.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(p.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=p.index.count;else if(p.attributes.position!==void 0)d=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,p=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let d=0;d<f.count;++d)p.push(f.getX(d)+c);c+=i[u].attributes.position.count}l.setIndex(p)}for(let c in r){let p=Kf(r[c]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,p)}for(let c in a){let p=a[c][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<p;++u){let f=[];for(let M=0;M<a[c].length;++M)f.push(a[c][M][u]);let d=Kf(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(d)}}}return l}function Kf(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=c.isInterleavedBufferAttribute?On:c.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new Kn(a,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let p=l/e;for(let u=0,f=c.count;u<f;u++)for(let d=0;d<e;d++){let M=c.getComponent(u,d);o.setComponent(u+p,d,M)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}var $1=new Float64Array(1),lM=new Int32Array($1.buffer);var _i=i=>{let t=new re(i);return[t.r,t.g,t.b]};function jf(i,t,e,n,s){let r=new t,a=new t,o=[],l=[],h=s?10:18,c=Object.fromEntries(Object.entries({wood:"#b9793f",deck:"#d8b98c",white:"#ffffff",stone:"#e9dfcb",green:"#3f9a4e",blue:"#2f74c4",navy:"#1f5aa5",red:"#d2493a",org:"#f08a2c",yel:"#ffc930",pink:"#f58fae",grass:"#6cc04a",grass2:"#58ad3c",pur:"#8d6bd0",sky:"#4fc3ea",hedge:"#3d7a35",gold:"#d9a441",dark:"#5a4a3f",rub:"#f2b25a",mint:"#6fd0b4"}).map(([x,S])=>[x,_i(S)])),p=_i("#29c3e6"),u=_i("#8deaf2"),f=_i("#3fb8c4");i.forEach(([x,S,R,v,_,w,k],C)=>{let G=w*Math.PI/180,D=Math.cos(G),T=Math.sin(G),L=(nt,H)=>[S-e+nt*D-H*T,R-n+nt*T+H*D],B=(nt,H,st,_t)=>{let vt=H.reduce((kt,Ht)=>[kt[0]+Ht[0]/H.length,kt[1]+Ht[1]/H.length],[0,0]);H.forEach((kt,Ht)=>nt.cap([vt,kt,H[(Ht+1)%H.length]],st,_t))},V=(nt,H,st,_t)=>[L(nt-st/2,H-_t/2),L(nt+st/2,H-_t/2),L(nt+st/2,H+_t/2),L(nt-st/2,H+_t/2)],U=(nt,H,st,_t,vt,kt,Ht,he)=>{let jt=V(nt,H,st,_t);r.ring(jt,vt,kt,Ht),r.cap(jt,kt,he||Ht)},$=(nt,H,st,_t,vt,kt)=>r.cap(V(nt,H,st,_t),vt,kt),O=(nt,H,st,_t=st,vt=h)=>Array.from({length:vt},(kt,Ht)=>L(nt+Math.cos(Ht/vt*6.283)*st,H+Math.sin(Ht/vt*6.283)*_t)),W=(nt,H,st,_t,vt,kt,Ht)=>r.cap(O(nt,H,st,kt,Ht),_t,vt),Q=(nt,H,st,_t,vt,kt,Ht,he=6)=>{let jt=O(nt,H,st,st,he);r.ring(jt,_t,vt,kt),r.cap(jt,vt,Ht||kt)},j=(nt,H,st,_t,vt,kt,Ht=6)=>{let he=O(nt,H,st,st,Ht),jt=L(nt,H);he.forEach((ve,Se)=>{let we=he[(Se+1)%Ht],le=r.p.length/3,gt=(ve[0]+we[0])/2-jt[0],N=(ve[1]+we[1])/2-jt[1],Ot=Math.hypot(gt,N),At=Se%2?1:.88;r.p.push(ve[0],_t,ve[1],we[0],_t,we[1],jt[0],vt,jt[1]);for(let Ft=0;Ft<3;Ft++)r.n.push(gt/Ot*.6,.8,N/Ot*.6),r.c.push(...kt.map(pt=>pt*At)),r.u.push(0,0);r.i.push(le,le+2,le+1)})},et=(nt,H,st)=>{j(nt,H,1.05,1.5,2.2,st,6),U(nt,H,.14,.14,.3,1.6,c.white)},X=(nt,H)=>U(nt,H,.6,1.5,.4,.75,c.white),tt=(nt,H,st,_t)=>U(nt,H,.22,.22,0,st,_t),ht=(nt,H,st,_t,vt,kt,Ht=.24)=>{$(nt,H-_t/2,st,Ht,vt,kt),$(nt,H+_t/2,st,Ht,vt,kt),$(nt-st/2,H,Ht,_t,vt,kt),$(nt+st/2,H,Ht,_t,vt,kt)},ft=(nt,H,st)=>{for(let _t of[-1,1])U(0,_t*H/2,nt,.12,.2,.95,st),U(_t*nt/2,0,.12,H,.2,.95,st)},rt=(nt,H,st)=>{let _t=s?16:28;return Array.from({length:_t},(vt,kt)=>{let Ht=kt/_t*6.283,he=1+.16*Math.sin(2*Ht+C)+.09*Math.sin(3*Ht+C*2);return L(Math.cos(Ht)*nt/2*he*st,Math.sin(Ht)*H/2*he*st)})},Vt=(nt,H)=>{let st=nt?_t=>O(0,0,v/2*_t,_/2*_t,s?16:28):_t=>rt(v,_,_t);r.ring(st(1.12),0,.42,H),B(r,st(1.12),.42,H),B(a,st(.94),.5,p),B(a,st(.98),.46,u)};if(x==="pool"||x==="poolr"){Vt(x==="poolr",x==="poolr"?c.wood:c.deck);let nt=Math.max(2,Math.min(s?4:7,Math.round((v+_)/5)));for(let H=0;H<nt;H++){let st=(H+.5)/nt*6.283+C,_t=Math.cos(st)*v*.58,vt=Math.sin(st)*_*.58;et(_t,vt,H%2?c.white:c.org),v>5&&(X(_t+.9,vt),o.push([...L(Math.cos(st+.4)*(v*.58+2),Math.sin(st+.4)*(_*.58+2)),.62]))}l.push([...L(0,0),1.5])}else if(x==="pond"){Vt(0,c.stone),[[.15,.1],[-.2,-.15]].forEach(([nt,H],st)=>st||v>5?Q(nt*v,H*_,.5,.5,.9,c.stone):j(nt*v,H*_,.5,.5,2.4,c.white,5));for(let nt=0;nt<3;nt++)o.push([...L(Math.cos(nt*2.1+C)*(v/2+1.6),Math.sin(nt*2.1+C)*(_/2+1.6)),.55])}else if(x==="ten"||x==="bad"){let nt=v<_,H=Math.max(v,_),st=Math.min(v,_),_t=(Se,we,le,gt,N,Ot)=>nt?$(we,Se,gt,le,N,Ot):$(Se,we,le,gt,N,Ot),vt=x==="ten"?c.green:C%3?c.mint:c.rub,kt=x==="ten"?c.blue:C%3?c.navy:c.red;U(0,0,v,_,0,.3,vt);let Ht=H*.72,he=st*.66;_t(0,0,Ht,he,.36,kt);let jt=(Se,we,le,gt)=>_t(Se,we,le,gt,.42,c.white),ve=Math.min(.26,st*.06);jt(0,he/2,Ht,ve),jt(0,-he/2,Ht,ve),jt(Ht/2,0,ve,he),jt(-Ht/2,0,ve,he),st>3&&(jt(0,he*.37,Ht,ve*.8),jt(0,-he*.37,Ht,ve*.8),jt(Ht*.26,0,ve*.8,he*.74),jt(-Ht*.26,0,ve*.8,he*.74),jt(0,0,Ht*.52,ve*.8)),nt?U(0,0,he*1.08,.12,.3,1.05,c.white):U(0,0,.12,he*1.08,.3,1.05,c.white),x==="ten"&&!s&&ft(v,_,c.hedge)}else if(x==="bas"){let nt=v<_,H=Math.max(v,_),st=Math.min(v,_),_t=(kt,Ht)=>nt?[Ht,kt]:[kt,Ht],vt=(kt,Ht)=>nt?[Ht,kt]:[kt,Ht];U(0,0,v,_,0,.3,c.mint),$(0,0,...vt(H*.9,st*.86),.35,c.org),ht(0,0,...vt(H*.86,st*.8),.42,c.white),$(0,0,...vt(.22,st*.8),.42,c.white),W(0,0,st*.17,.42,c.white,st*.17,12),W(0,0,st*.13,.46,c.red,st*.13,12);for(let kt of[-1,1])$(..._t(kt*H*.35,0),...vt(H*.16,st*.32),.4,c.red),U(..._t(kt*H*.44,0),.2,.2,.3,2.3,c.white),U(..._t(kt*H*.42,0),...vt(.15,1.3),2,2.9,c.white)}else if(x==="foot"){U(0,0,v,_,0,.3,c.grass2);let nt=v<_,H=Math.max(v,_),st=Math.min(v,_);for(let _t=0;_t<6;_t+=2){let vt=-H/2+(_t+.5)*H/6;nt?$(0,vt,v,H/6,.34,c.grass):$(vt,0,H/6,_,.34,c.grass)}ht(0,0,v*.92,_*.9,.4,c.white,.28),nt?$(0,0,v*.92,.28,.4,c.white):$(0,0,.28,_*.9,.4,c.white),W(0,0,st*.17,.4,c.white,st*.17,14),W(0,0,st*.13,.44,c.grass2,st*.13,14);for(let _t of[-1,1])nt?U(0,_t*H*.46,st*.3,.3,.3,1.5,c.white):U(_t*H*.46,0,.3,st*.3,.3,1.5,c.white);s||ft(v,_,c.hedge)}else if(x==="play"){let nt=Math.min(v,_);B(r,rt(v,_,1),.3,c.rub),B(r,rt(v,_,.66),.36,c.sky),W(-v*.24,_*.2,nt*.16,.42,c.pink,nt*.16,8),W(v*.25,-_*.2,nt*.14,.42,c.yel,nt*.14,8);let H=Math.min(1.25,Math.max(.7,nt/7));for(let _t of[-1,1])Q(_t*1.3*H,0,.75*H,.3,2.4*H,_t<0?c.red:c.yel),j(_t*1.3*H,0,1.05*H,2.4*H,3.7*H,_t<0?c.blue:c.red);U(0,0,2.2*H,.5*H,1.5*H,1.9*H,c.wood);let st=[L(1.6*H,.6*H),L(1*H,.6*H),L(1*H,3*H),L(1.6*H,3*H)];r.quad([st[0][0],1.9*H,st[0][1]],[st[1][0],1.9*H,st[1][1]],[st[2][0],.4,st[2][1]],[st[3][0],.4,st[3][1]],[0,1,0],[0,0,0,0,0,0,0,0],c.sky),nt>5&&(Q(-v*.28,-_*.18,.9,.3,.8,c.pur,c.pink),j(v*.28,_*.2,.9,.3,1.7,c.mint,6))}else if(x==="splash")B(r,rt(v,_,1),.3,c.rub),B(a,rt(v,_,.8),.42,u),W(v*.15,0,Math.min(v,_)*.2,.5,c.sky,Math.min(v,_)*.2,8),[c.red,c.yel,c.pur].forEach((nt,H)=>{let st=(H-1)*v*.24,_t=(H%2-.5)*_*.3;tt(st,_t,2,c.white),j(st,_t,1,1.9,2.7,nt,6)});else if(x==="lawn"||x==="gard"){if(B(r,rt(v,_,1),.24,c.stone),B(r,rt(v,_,.88),.3,c.grass),x==="gard")$(0,0,v*.8,.8,.36,c.stone),$(0,0,.8,_*.8,.36,c.stone),W(0,0,Math.min(v,_)*.2,.4,c.stone,void 0,10),[c.pink,c.yel,c.pur,c.red].forEach((nt,H)=>W((H%2?.22:-.22)*v,(H>1?.22:-.22)*_,Math.min(v,_)*.1,.42,nt,void 0,7));else if([c.pink,c.yel].forEach((nt,H)=>W((H?.24:-.24)*v,(H?-.2:.2)*_,Math.min(v,_)*.13,.4,nt,void 0,7)),k.includes("BBQ"))for(let nt=0;nt<6;nt++){let H=(nt%3-1)*v*.24,st=(nt>2?.2:-.2)*_;U(H,st,1.5,.8,.3,1,c.wood),nt%2&&et(H,st,c.white)}}else if(x==="plaza"||x==="clock"||x==="bloom"||x==="gazebo"||x==="light"){let nt=Math.min(v,_)/2;if(W(0,0,nt,.26,c.stone),W(0,0,nt*.8,.32,x==="bloom"?c.pink:x==="clock"?c.sky:c.rub),W(0,0,nt*.62,.38,c.stone),W(0,0,nt*.36,.44,x==="plaza"?u:c.grass),x==="plaza"&&nt>2.4){a.cap(O(0,0,nt*.33,nt*.33,10),.56,p),j(0,0,.45,.5,2.6,c.white,5);for(let H=0;H<6;H++)U(Math.cos(H*1.047)*nt*.72,Math.sin(H*1.047)*nt*.72,.9,.4,.3,.75,c.wood)}if(x==="gazebo"){for(let H=0;H<4;H++)tt((H%2-.5)*2,((H>>1)-.5)*2,2.2,c.wood);j(0,0,2.1,2.1,3.7,c.red,6)}if(x==="clock"){U(0,0,2.2,2.2,.4,9,_i("#f3e6cf")),U(0,0,2.7,2.7,9,11.6,_i("#e8d3ae"));for(let H of[-1,1])U(H*1.4,0,.1,1.7,9.5,11.2,c.white),U(0,H*1.4,1.7,.1,9.5,11.2,c.white);j(0,0,2.2,11.6,15.6,_i("#a5523c"),4),l.push([...L(0,0),11])}if(x==="light"){for(let H=0;H<5;H++)Q(0,0,1.7-H*.16,.4+H*2,2.4+H*2,H%2?c.white:c.red,c.white,10);Q(0,0,1.5,10.4,10.8,c.white,c.white,10),Q(0,0,.8,10.8,12.2,c.yel,c.yel,8),j(0,0,1.25,12.2,13.7,c.red,8),l.push([...L(0,0),11.6])}if(x==="bloom")for(let H=0;H<5;H++){let st=H*1.257,_t=Math.cos(st)*nt*.5,vt=Math.sin(st)*nt*.5;tt(_t,vt,2.6,c.white),j(_t,vt,1.2,3.3,2.4,c.pink,7)}}else if(x==="yoga"){Vt(1,c.deck),U(0,0,v*.4,_*.36,.5,.8,c.wood);for(let nt=0;nt<6;nt++){let H=nt*1.047;tt(Math.cos(H)*v*.15,Math.sin(H)*v*.15,2.7,c.white)}j(0,0,v*.23,2.6,4.6,_i("#f2d9a8"),s?8:12),U(v*.34,0,v*.34,.9,.5,.75,c.wood);for(let nt=0;nt<5;nt++)et(Math.cos(nt*1.26+.6)*v*.58,Math.sin(nt*1.26+.6)*_*.58,nt%2?c.gold:c.white),o.push([...L(Math.cos(nt*1.26)*v*.72,Math.sin(nt*1.26)*_*.72),.62]);l.push([...L(0,0),3])}else if(x==="jap"){Vt(0,_i("#a9b59a"));for(let nt=0;nt<6;nt++){let H=(nt-2.5)*v*.19,st=.7+1.7*Math.sin((nt+.5)/6*3.14);U(H,0,v*.2,1.5,st-.35,st,c.red);for(let _t of[-1,1])U(H,_t*.75,v*.2,.16,st,st+.55,c.red)}U(-v*.1,_*.3,1.9,1.9,.5,1.9,_i("#f5e9d6")),j(-v*.1,_*.3,2,1.9,3.1,c.dark,4);for(let nt=0;nt<7;nt++){let H=nt*.9,st=Math.cos(H)*v*.66,_t=Math.sin(H)*_*.62;tt(st,_t,1.5,c.dark),j(st,_t,1.35,1.2,2.9,c.pink,7),j(st,_t,1,2.1,3.5,_i("#ffb3c8"),7)}l.push([...L(0,0),2])}else if(x==="eiffel"){U(0,0,v,_,0,.3,c.stone),ht(0,0,v*.86,_*.8,.36,c.gold,.35),$(0,0,v*.4,_*.5,.36,c.rub);let nt=c.dark,H=_*.3;for(let st of[-1,1])for(let _t of[-1,1])for(let vt=0;vt<4;vt++)U(st*H*(.5-vt*.1),_t*H*(.5-vt*.1),.55,.55,.3+vt*1.5,1.9+vt*1.5,nt);U(0,0,H,H,3,3.4,nt),U(0,0,H*.6,H*.6,6.1,6.5,nt),j(0,0,H*.32,6.5,13.5,nt,4);for(let st of[-1,1])for(let _t=0;_t<4;_t++)U((_t-1.5)*v*.24,st*_*.46,v*.16,.7,.3,1.1,c.hedge);l.push([...L(0,0),7])}else if(x==="gym"){U(0,0,v,_,0,.28,c.stone),$(0,0,v*.92,_*.82,.33,c.org);let nt=v<_,H=Math.max(v,_),st=Math.max(2,Math.round(H/3));for(let _t=0;_t<st;_t++){let vt=((_t+.5)/st-.5)*H*.9,kt=nt?[0,vt]:[vt,0],Ht=kt[0],he=kt[1];tt(Ht-.6,he,1.9,c.yel),tt(Ht+.6,he,1.9,c.yel),U(Ht,he,1.4,.2,1.8,2,c.red)}}else if(x==="bbq"){B(r,rt(v,_,1),.26,c.stone);for(let nt=0;nt<4;nt++){let H=(nt%2-.5)*v*.5,st=((nt>>1)-.5)*_*.5;U(H,st,1.5,.9,.3,1,c.wood),et(H,st,nt%2?c.white:c.org)}}else if(x==="petal"){B(r,rt(v,_,1.05),.24,c.stone),B(r,rt(v,_,.92),.3,c.grass);for(let nt=0;nt<6;nt++){let H=nt*1.047,st=Math.cos(H)*v*.24,_t=Math.sin(H)*_*.24;tt(st,_t,3.2,c.white),j(st,_t,2.1,4.2,3,c.white,9)}W(0,0,2.4,.4,c.rub)}});let d=(x,S)=>{let R=new ie(x.build(),S);return R.receiveShadow=!s,R},M=new dn({vertexColors:!0,side:Qe,emissive:16767392,emissiveIntensity:0}),g=new dn({vertexColors:!0,side:Qe,emissive:1620188,emissiveIntensity:.12}),m=d(r,M),y=d(a,g);return m.castShadow=!0,{meshes:[m,y],palms:o,lamps:l,night:[[g,"emissiveIntensity",.12,1],[M,"emissiveIntensity",0,.16]]}}var Qf=19,ln=()=>(Qf=Qf*16807%2147483647)/2147483647,td=i=>{let t=new re(i);return[t.r,t.g,t.b]},Rr=1024,Cr=1696,Ui={A:[0,320],M:[320,80],N:[400,80],S:[480,352],X:[832,352],V:[1184,208],E:[1392,144],R:[1536,160]},ql=(i,t)=>1-(Ui[i][0]+Ui[i][1]*(1-t))/Cr,Th=null;function Ah(i){if(Th)return Th;let t=i?.5:1,e=g=>{let m=document.createElement("canvas");m.width=Rr*g,m.height=Cr*g;let y=m.getContext("2d");return y.scale(g,g),[m,y]},[n,s]=e(t),[r,a]=e(t),[o,l]=e(t*.5),[h,c]=e(t*.5);s.fillStyle="#fff",s.fillRect(0,0,Rr,Cr),c.fillStyle="#00e600",c.fillRect(0,0,Rr,Cr),l.fillStyle="#05070c",l.fillRect(0,0,Rr,Cr),a.fillStyle="#05070c",a.fillRect(0,0,Rr,Cr);for(let g of["A","S","X","V","E"]){let[m,y]=Ui[g],x=a.createLinearGradient(0,m+y,0,m);x.addColorStop(0,"#5c3c16"),x.addColorStop(.35,"#2c1d0c"),x.addColorStop(1,"#0c0a0c"),a.fillStyle=x,a.fillRect(0,m,Rr,y)}let p=["#ffd98c","#ffc769","#ffe9bd","#ffbf5c","#f6d9a4"],u=(g,m,y,x,S=.42,R)=>{s.save(),s.beginPath(),R?(s.moveTo(g,m+x),s.lineTo(g,m+y/2),s.arc(g+y/2,m+y/2,y/2,Math.PI,0),s.lineTo(g+y,m+x),s.closePath()):s.rect(g,m,y,x),s.lineWidth=4,s.strokeStyle="#fdfbf6",s.stroke();let v=s.createLinearGradient(g,m,g+y,m+x);if(v.addColorStop(0,"#4a5f6e"),v.addColorStop(.5,"#8fa9b8"),v.addColorStop(.56,"#50677a"),v.addColorStop(1,"#2c3a46"),s.fillStyle=v,s.fill(),s.clip(),s.fillStyle="rgba(255,255,255,.75)",s.fillRect(g+y/2-.8,m,1.6,x),s.fillRect(g,m+x*.34,y,1.4),s.restore(),c.fillStyle="#003000",c.fillRect(g,m,y,x),ln()<S){let _=p[ln()*5|0];a.fillStyle=_,a.fillRect(g,m,y,x),a.fillStyle="rgba(40,24,6,.55)",a.fillRect(g+y/2-1,m,2,x),ln()<.35&&(l.fillStyle="#8c6c3e",l.fillRect(g,m,y,x))}else a.fillStyle="#141a26",a.fillRect(g,m,y,x)},f=(g,m,y,x=5,S=.2)=>{s.fillStyle="#fffdf8",s.fillRect(g,m,y,x),s.fillStyle=`rgba(40,34,26,${S})`,s.fillRect(g,m+x,y,3.5)},d=(g,m,y,x)=>{s.fillStyle="rgba(70,64,56,.28)",s.fillRect(g,m,y,x),s.fillStyle="#fffdf7",s.fillRect(g,m,y,2.5),s.fillRect(g,m+x-2.5,y,2.5);for(let S=2;S<y;S+=6)s.fillRect(g+S,m,2.2,x)};for(let g=0;g<8;g++){let m=g*128,y=g%4;{let x=Ui.A[0];s.fillStyle=["#ffffff","#f7f2e9","#fbf8f2","#f2ede4"][y],s.fillRect(m,x,128,320),s.fillStyle="rgba(70,60,48,.3)",s.fillRect(m,x,2,320),s.fillStyle="rgba(255,255,255,.9)",s.fillRect(m+3,x,7,320),s.fillRect(m+118,x,7,320),f(m,x,128,8,.3);for(let S of[86,168,246])f(m,x+S,128,5);y===1?(u(m+22,x+24,84,54,.5),u(m+22,x+104,84,56,.5),d(m+16,x+150,96,17)):y===3?(u(m+40,x+22,48,58,.5,1),u(m+40,x+102,48,60,.5,1),d(m+30,x+150,68,17)):(u(m+20,x+24,34,54),u(m+74,x+24,34,54),u(m+20,x+104,34,56),u(m+74,x+104,34,56),d(m+14,x+150,46,17),d(m+68,x+150,46,17)),u(m+20,x+184,34,54),u(m+74,x+184,34,54),s.fillStyle="#d9d0c0",s.fillRect(m+2,x+251,124,69),u(m+14,x+262,52,56,.6),s.fillStyle=y%2?"#5a4030":"#3f474d",s.fillRect(m+78,x+264,32,56),a.fillStyle="#ffdf9a",a.fillRect(m+70,x+262,5,9),a.fillRect(m+113,x+262,5,9)}for(let[x,S,R]of[["M","#566069","#434c54"],["N","#8f5f4b","#774c3b"]]){let v=Ui[x][0],_=s.createLinearGradient(0,v,0,v+80);_.addColorStop(0,R),_.addColorStop(1,S),s.fillStyle=_,s.fillRect(m,v,128,80),s.fillStyle="rgba(0,0,0,.14)";for(let w=8;w<80;w+=9)s.fillRect(m,v+w,128,1.6);s.fillStyle="#e9e5dc",s.fillRect(m,v,128,4),s.fillStyle="rgba(20,20,20,.35)",s.fillRect(m,v,2,80);for(let w of y===1?[64]:[37,91])s.fillStyle="#f6f3ec",s.fillRect(m+w-15,v+20,30,54),u(m+w-9,v+30,18,40,.35)}{let x=Ui.S[0],S=["#e9e3d8","#9c7360","#6f7276","#f4f1ea","#b08a72","#dcd6cb","#585c61","#c9a98c"][g];s.fillStyle=S,s.fillRect(m,x,128,352),s.fillStyle="rgba(0,0,0,.35)",s.fillRect(m,x,2,352);for(let v of[0,66,132,198,264])s.fillStyle="rgba(0,0,0,.28)",s.fillRect(m,x+v,128,4);for(let v of[14,80,146,212])if(u(m+14,x+v,y%2?100:60,46,.55),y%2===0){s.fillStyle="rgba(60,40,28,.55)";for(let _=0;_<6;_++)s.fillRect(m+84+_*6,x+v-4,3,54)}s.fillStyle="#2e3236",s.fillRect(m,x+268,128,84),u(m+8,x+296,112,54,.95);let R=["#c23b32","#e0a12c","#2f7d6b","#3b5f93","#b5482f","#7a4a8a","#d06a3a","#2f6f8f"][g];s.fillStyle=R,s.fillRect(m+10,x+276,108,15),a.fillStyle=R,a.fillRect(m+10,x+276,108,15),l.fillStyle=R,l.globalAlpha=.6,l.fillRect(m+10,x+276,108,15),l.globalAlpha=1}{let x=Ui.X[0];s.fillStyle="#ffffff",s.fillRect(m,x,128,352),s.fillStyle="rgba(70,50,30,.35)",s.fillRect(m,x,2,352),f(m,x,128,10,.3);for(let S of[76,146,214])f(m,x+S,128,5);for(let S of[20,88,156])for(let R of y===2?[20,52,84]:[24,74])u(m+R,x+S,y===2?24:30,50,.5,1);d(m+12,x+130,104,15),s.fillStyle="#efe6d6",s.fillRect(m,x+222,128,130);for(let S of[12,70])u(m+S,x+238,46,112,.95,1)}{let x=Ui.R[0];s.fillStyle=["#b9b5ab","#aaa79f","#c4bfb3","#b1aca2"][y],s.fillRect(m,x,128,160),s.strokeStyle="#ece8df",s.lineWidth=7,s.strokeRect(m+2,x+2,124,156),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(m+24,x+74,58,62),s.fillStyle="#e4dfd4",s.fillRect(m+18,x+66,56,60),g%3===0&&(s.fillStyle="#6f9a55",s.fillRect(m+84,x+14,32,50)),s.fillStyle="#d7dde0",s.beginPath(),s.arc(m+100,x+104,11,0,7),s.fill(),s.fillStyle="#8d9296",s.fillRect(m+90,x+132,20,12),s.fillRect(m+24,x+22,22,13)}}for(let g=0;g<4;g++){let m=g*256;{let y=Ui.V[0];s.fillStyle=["#ffffff","#faf6ee","#fdfbf6","#f5f0e6"][g],s.fillRect(m,y,256,208),f(m,y,256,7,.28),f(m,y+74,256),f(m,y+140,256);for(let x of[18,74,148,204])u(m+x,y+20,34,46),u(m+x,y+86,34,48);u(m+18,y+152,78,54,.6),u(m+160,y+152,78,54,.6),s.fillStyle="#4c3a2e",s.fillRect(m+112,y+150,32,58),s.fillStyle="#fff";for(let x of[104,146])s.fillRect(m+x,y+142,6,66);d(m+104,y+124,48,16),a.fillStyle="#ffdf9a",a.fillRect(m+98,y+156,5,9),a.fillRect(m+153,y+156,5,9)}{let y=Ui.E[0];s.fillStyle="#fbf8f1",s.fillRect(m,y,256,144),f(m,y,256,5,.2),f(m,y+50,256,4,.12),f(m,y+98,256,4,.12);for(let x of[40,116,192])for(let S of[14,62,108])ln()<.7&&u(m+x,y+S,24,30,.4)}}let M=(g,m)=>{let y=new Ai(g);return y.wrapS=Wi,m&&(y.colorSpace=gn),y.anisotropy=8,y};return Th={map:M(n,1),rough:M(h),lit:M(r,1),dim:M(o,1)}}var Z1={"san-ho":{w:["#ffffff","#f8f6f2","#f3f4f4"],m:"M",r:["#59646d","#4d5860"]},"ngoc-trai":{w:["#ffffff","#faf7f0"],m:"M",r:["#4b5660","#566069"]},"hai-au":{w:["#f6e3d2","#f3d8c4","#f8ebdd"],m:"N",r:["#8f5f4b","#7f5342"]},"dao-dua":{w:["#f2e2c8","#eed9b8","#f6ead6"],m:"N",r:["#96644c","#85573f"]},"co-xanh":{w:["#f9f2e2","#f4ead4","#fbf7ec"],m:"M",r:["#5d6870","#6b7478"]},"cha-la":{w:["#f7efe0","#fbf6ec","#f0e4cf"],m:"N",r:["#8c6450","#a07058"]},"sao-bien":{w:["#fbf6ea","#f3ecdc","#ffffff"],m:"M",r:["#55616b","#64707a"]},"kinh-do":{w:["#f5ecd8","#efe2c6","#faf4e6"],m:"M",r:["#4a545c","#566068"]},"pho-bien":{w:["#ffffff","#f6f1e6"],m:"M",r:["#59646d"]},kt:{w:["#f6e6d2","#ecd5ba","#fbf1e2","#e2c8aa"],s:"S",h:6.5},lhk:{w:["#fbf1dc","#f6e7ca","#fff8ea"],m:"M",r:["#4d565e","#5a646c"]},ven:{w:["#f3d27a","#e9a06c","#f4e7c8","#a9cfe0","#e7b9a4","#f0c987","#c9dcc4","#f6efe0","#d98f78","#9fc1d9"],s:"X",h:6.4},"vinh-xanh":{w:["#ffffff","#faf7f0","#f4f1ea"],m:"M",r:["#5a656e","#6a747c"]},"dao-ngoc":{lw:3.3,ld:4.6,w:["#fbf6ea","#ffffff","#f3ecdc"],m:"M",r:["#5b6a78","#6d7a86"]},"vinh-tay":{w:["#f5e3b8","#f0d8a4","#f8eccf"],m:"M",r:["#4f5a62"]},"thoi-dai":{w:["#f3dcae","#efe0c0","#f7ead0"],m:"N",r:["#85573f","#96644c"]},"anh-duong":{w:["#ffffff","#f2efe9","#e9e2d6","#dfe3e5"],m:"M",f:1,h:5.5,r:["#454f57","#525c64"]},"thien-duong":{w:["#ffffff","#efe9df","#e6ddcf","#f6f3ee"],m:"M",f:1,h:5.5,r:["#4b555d"]},bien:{w:["#ffffff","#eef1f2","#e4e0d8","#f4efe6"],m:"M",f:1,h:5.3,r:["#4b555d"]},"fullton-edition":{w:["#efe8dc","#e3d8c8","#f7f2ea"],m:"M",r:["#4a4f54","#5a5f64"]},"fullton-regal":{w:["#e9dfce","#f3ecdf","#dccfbb"],m:"M",r:["#4c443e","#5d544c"]}};function Rh(i,t,e,n){let s=new cn,r=new cn,a=Z1[i],o=a.w.map(td),l=(a.r||["#555"]).map(td),h=e?3:1,c=(u,f,d,M,g,m,y,x,S,R,v,_)=>{if(s.quad(u,f,d,M,g,[y,ql(m,S),x,ql(m,S),x,ql(m,R),y,ql(m,R)],v),_){let w=s.c.length;for(let k=w-12;k<w-6;k++)s.c[k]*=_}},p=(u,f,d,M,g)=>{let m=r.p.length/3;for(let y of[u,f,d])r.p.push(...y),r.n.push(...M),r.c.push(...g),r.u.push(0,0);r.i.push(m,m+1,m+2)};return t.forEach(([u,f,d,M,g,m,y])=>{let x=g*Math.PI/180,S=Math.cos(x),R=Math.sin(x),v=-R,_=S,w=u-pn,k=f-mn,C=m&&y,G=(D,T,L)=>[w+S*D+v*T,L,k+R*D+_*T];[[m,1],[y,-1]].forEach(([D,T])=>{if(!D)return;let L=a.s?.55:.75,B=T*(M/2-L),V=C?0:-T*(M/2-.5),U=[v*T,0,_*T],$=[-v*T,0,-_*T],O=D.reduce((et,X)=>et+X[1],0),W=(et,X,tt,ht,ft,rt=tt)=>T>0?[G(et,tt,ht),G(X,tt,ht),G(X,rt,ft),G(et,rt,ft)]:[G(X,tt,ht),G(et,tt,ht),G(et,rt,ft),G(X,rt,ft)],Q=-d/2;D.forEach(([et,X])=>{let tt=X*d/O,ht=Q;if(Q+=tt,et===0||a.s){let ft=a.s==="X"?2.5:a.s?2:i==="kinh-do"?2.3:2.03,rt=Math.max(1,Math.round(tt/ft)),Vt=tt/rt,nt=a.h||(i==="kinh-do"?5.3:4.9);for(let H=0;H<rt;H+=h){let st=Math.min(h,rt-H),_t=ht+H*Vt,vt=_t+st*Vt,kt=nt+(a.s?(ln()*3|0)*.45-.4:(H%7===3||H===0||H+st>=rt?.32:0)+(ln()-.5)*.16),Ht=o[a.s==="X"?(H/2|0)*7%o.length:ln()*o.length|0],he=.93+ln()*.1,jt=Ht.map(gt=>Math.min(1,gt*he)),ve=ln()*8|0,Se=a.s||"A";c(...W(_t,vt,B,.1,kt),U,Se,ve/8,(ve+st)/8,0,1,jt,.7),C||c(...W(vt,_t,V,.1,kt),$,Se,ve/8,(ve+st)/8,0,1,jt,.7);let we=B,le=kt;if(!a.s&&!a.f){we=B-T*.62,le=kt+1.2;let gt=[v*T*.88,.47,_*T*.88];c(...W(_t,vt,B,kt,le,we),gt,a.m,ve/8,(ve+st)/8,0,1,[1,1,1])}if(c(...W(_t,vt,we,le,le,V),[0,1,0],"R",ve/8,(ve+st)/8,0,1,[1,1,1]),!e&&!a.s&&ln()<.3){let gt=(_t+vt)/2,N=V+(we-V)*.35,Ot=le+.75,At=.42,Ft=[[gt-At,N-At],[gt+At,N-At],[gt+At,N+At],[gt-At,N+At]].map(pt=>{let $t=G(pt[0],pt[1],0);return[$t[0],$t[2]]});r.ring(Ft,le,Ot,[.86,.84,.8]),r.cap(Ft,Ot,[.62,.6,.57])}for(let[gt,N]of[[_t,-1],[vt,1]]){if(!(N<0&&H===0)&&!(N>0&&H+st>=rt))continue;let Ot=[S*N,0,R*N],At=G(gt,B,.1),Ft=G(gt,V,.1),pt=G(gt,B,kt),$t=G(gt,V,kt),xt=G(gt,we,le),bt=G(gt,V,le),I=T*N>0;c(...I?[At,Ft,$t,pt]:[Ft,At,pt,$t],Ot,"E",0,.5,0,1,jt,.72),le>kt&&c(...I?[pt,$t,bt,xt]:[$t,pt,xt,bt],Ot,"E",0,.1,.9,1,[.5,.5,.52].map((b,K)=>a.m==="N"?[.56,.4,.33][K]:b))}}}else{let ft=et===2,rt=Math.max(1,Math.round(tt/(ft?4.9:6.2))),Vt=tt/rt,nt=Math.min(ft?3.9:5.3,Vt-.75),H=Math.min(ft?3.6:3.3,Math.abs(B-V)-.6);for(let st=0;st<rt;st++){let _t=ht+(st+.5)*Vt,vt=B-T*.25,kt=vt-T*H,Ht=(ft?4.3:4.15)+ln()*.25;j(_t,vt,kt,nt,Ht,T,ft)}}});function j(et,X,tt,ht,ft,rt,Vt){let nt=o[ln()*o.length|0].map(I=>I*(.95+ln()*.05)),H=l[ln()*l.length|0].map(I=>I*(.9+ln()*.2)),st=et-ht/2,_t=et+ht/2,vt=(ln()*4|0)/4,kt=[S,0,R],Ht=[-S,0,-R];c(...W(st,_t,X,.1,ft),U,"V",vt,vt+.25,0,1,nt,.74),c(...W(_t,st,tt,.1,ft),$,"E",vt,vt+.25,0,1,nt,.7);for(let[I,b,K]of[[st,-1,Ht],[_t,1,kt]])c(...rt*b>0?[G(I,X,.1),G(I,tt,.1),G(I,tt,ft),G(I,X,ft)]:[G(I,tt,.1),G(I,X,.1),G(I,X,ft),G(I,tt,ft)],K,"E",.3,.5,0,1,nt,.7);let he=.22,jt=ft+(Vt?1.7:1.55),ve=Math.abs(X-tt)/2,Se=(X+tt)/2,we=Math.max(.25,ht/2-ve*.8),le=G(st-he,X+rt*he,ft),gt=G(_t+he,X+rt*he,ft),N=G(_t+he,tt-rt*he,ft),Ot=G(st-he,tt-rt*he,ft),At=G(et-we,Se,jt),Ft=G(et+we,Se,jt),pt=ve/Math.hypot(ve,jt-ft),$t=[v*rt*.75,.66,_*rt*.75],xt=[-v*rt*.75,.66,-_*rt*.75],bt=(I,b,K,St,yt)=>r.quad(...rt>0?[I,b,K,St]:[b,I,St,K],yt,[0,0,0,0,0,0,0,0],H);if(bt(le,gt,Ft,At,$t),bt(N,Ot,At,Ft,xt),rt>0?(p(gt,N,Ft,[S*.75,.66,R*.75],H),p(Ot,le,At,[-S*.75,.66,-R*.75],H)):(p(N,gt,Ft,[S*.75,.66,R*.75],H),p(le,Ot,At,[-S*.75,.66,-R*.75],H)),!e){let b=X+rt*.32,K=ft+.25,St=nt.map(Wt=>Math.min(1,Wt*1.03));c(...W(et-.75,et+.75,b,.1,K),U,"V",vt+.0977,vt+.1523,0,1,St,.8);for(let Wt of[-1,1]){let z=et+Wt*.75;c(...rt*Wt>0?[G(z,b,.1),G(z,X,.1),G(z,X,K),G(z,b,K)]:[G(z,X,.1),G(z,b,.1),G(z,b,K),G(z,X,K)],Wt>0?kt:Ht,"E",.02,.08,.5,.8,St)}let yt=G(et-.75-.1,b,K),Pt=G(et+.75+.1,b,K),wt=G(et,b,K+.75),ot=G(et,Se,K+.75),lt=G(et-.75-.1,X-rt*.5,K),Nt=G(et+.75+.1,X-rt*.5,K);rt>0?p(yt,Pt,wt,U,St):p(Pt,yt,wt,U,St),bt(Pt,Nt,ot,wt,[S*.6,.8,R*.6]),bt(lt,yt,wt,ot,[-S*.6,.8,-R*.6])}}})}),(n||[]).forEach(([u,f,d])=>{let M=d*Math.PI/180,g=Math.cos(M),m=Math.sin(M),y=-m,x=g,S=u-pn,R=f-mn,v=a.lw||4.3,_=a.ld||3.7,w=4.2+ln()*.3,k=o[ln()*o.length|0],C=l[ln()*l.length|0].map(j=>j*(.9+ln()*.2)),G=(j,et,X)=>[S+g*j+y*et,X,R+m*j+x*et],D=(ln()*4|0)/4,T=[[-v/2,_/2],[v/2,_/2],[v/2,-_/2],[-v/2,-_/2]],L=[[y,0,x],[g,0,m],[-y,0,-x],[-g,0,-m]];for(let j=0;j<4;j++){let et=T[j],X=T[(j+1)%4];c(G(...et,.1),G(...X,.1),G(...X,w),G(...et,w),L[j],j%2?"E":"V",D,D+.25,0,1,k,.74)}let B=.25,V=w+1.8,U=.5,$=T.map(([j,et])=>G(j+Math.sign(j)*B,et+Math.sign(et)*B,w)),O=G(-U,0,V),W=G(U,0,V),Q=[0,0,0,0,0,0,0,0];if(r.quad($[0],$[1],W,O,[y*.7,.7,x*.7],Q,C),r.quad($[2],$[3],O,W,[-y*.7,.7,-x*.7],Q,C),p($[1],$[2],W,[g*.7,.7,m*.7],C),p($[3],$[0],O,[-g*.7,.7,-m*.7],C),!e&&!a.lw){let j=(X,tt,ht,ft)=>[[X,ft],[tt,ft],[tt,ht],[X,ht]].map(rt=>{let Vt=G(rt[0],rt[1],0);return[Vt[0],Vt[2]]}),et=j(v/2,v/2+1.1,-_/2+.3,_/2-.6);r.ring(et,.1,1.9,k),r.cap(et,1.9,[.8,.78,.73])}}),[s.build(),r.build()]}function ed(i){let t=i.map(r=>[r[0]-pn,r[1]-mn]),e=new cn,n=new cn,s=t.reduce((r,a,o)=>{let l=t[(o+1)%t.length];return r+a[0]*l[1]-l[0]*a[1]},0);e.ring(t,0,5);{let r=e.p.length/3;t.forEach(a=>{e.p.push(a[0],5,a[1]),e.n.push(0,1,0),e.c.push(1,1,1),e.u.push(0,0)}),as.triangulateShape(t.map(a=>new zt(...a)),[]).forEach(a=>{let[o,l,h]=a.map(p=>t[p]),c=(l[1]-o[1])*(h[0]-o[0])-(l[0]-o[0])*(h[1]-o[1])>0;e.i.push(...(c?a:[a[0],a[2],a[1]]).map(p=>r+p))})}return t.forEach((r,a)=>{let o=t[(a+1)%t.length],l=o[0]-r[0],h=o[1]-r[1],c=Math.hypot(l,h),p=-h/c,u=l/c,f=s>0?1.5:-1.5;n.quad([r[0],.55,r[1]],[o[0],.55,o[1]],[o[0]+p*f,.55,o[1]+u*f],[r[0]+p*f,.55,r[1]+u*f],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1]),n.quad([r[0],.1,r[1]],[o[0],.1,o[1]],[o[0],2.2,o[1]],[r[0],2.2,r[1]],[p,0,u],[0,0,0,0,0,0,0,0],[1,1,1])}),[e.build(),n.build()]}var Yl=[[455.6,-38.7,52.4,12.7,156],[511.9,-45.4,42.8,12.3,156],[385.7,-25.5,72.9,12.4,155],[393.6,-10.4,71.4,12.7,155],[541.6,-41.2,93.2,10.8,156],[462.7,-23.3,52.8,12.2,156],[401,4.6,70.3,12.3,156],[469.1,-8.2,53.3,11.8,156],[407.8,19.7,69.5,12.1,156],[383.6,-41.6,57.3,6.2,-25],[432.4,-65.2,34,6.2,-20],[511,-62.4,31.6,6.2,-22],[442.4,15.7,125,8.2,-22],[552,-33,105,8.2,-25],[319.4,-50.2,69.3,8.6,60],[354.8,14.2,59.7,8.6,62],[331.7,-52.2,65,6.4,61],[601.6,-79.2,32.7,8.6,68],[609.4,-87.6,22.4,8,63],[622.4,-96.6,31,7.6,105],[328.3,-4.5,113.4,8.6,61],[178.6,94.8,96.1,7.8,-4],[263.3,87.4,58.8,7.8,-4],[324.4,70.6,58.7,7.8,-23],[281.8,-60.3,27.6,7.8,-25],[332.5,86,56.9,12.5,156],[183.3,110.2,93.4,12.3,175],[269.5,102.2,67.2,12.3,174],[199.2,124.7,64,10.2,175],[200.1,139.2,63.4,10.1,175],[363.2,155,57.2,10.7,156],[368.9,168,57.1,9,156],[374.6,180.7,57.2,10.4,156],[401.2,144.6,52.8,10,66],[277.5,184.1,82.3,10.5,66],[264.9,189.8,82.8,10.7,66],[376.7,90,54,8.8,66],[339.1,100.8,56.9,10.9,156],[356.9,140.9,57.1,11.8,156],[381.1,195.1,57.3,12,156],[387.4,209.1,57.6,11.1,157],[393,221.5,57.5,9.8,157],[399,234.4,57.1,10.5,156],[405.1,248.2,57.1,11.9,156],[411.3,261.7,57.2,9.1,156],[417,274.4,57.2,9.6,156],[422.9,287.4,57.1,11.6,156],[429.1,301,57.1,9.3,156],[459.7,368.6,57,10.7,156],[465.6,381.6,57.1,9.5,156],[431.5,211.8,81.8,10,66],[467.6,291.8,80.9,9.9,66],[494.8,352,38.1,9.8,66],[350.1,344.6,81.2,10.4,66],[435,314.1,57,10.5,156],[453.4,354.8,57,11.4,156],[329.7,352.7,78.7,9,73],[349.5,370.3,32.5,6,70],[319.3,360,83.8,6.2,71],[299.2,301.2,23.8,6.2,70],[363.2,391.1,23.7,5.8,-19],[394.7,376.6,38.4,5.8,-23],[425.2,387.4,40.4,6.2,64],[455.7,401.2,27.2,10,-21],[460.7,415,24.4,7.4,-16],[440,423.6,14,6.4,-13],[498.8,39.1,46.5,9.9,66],[512.1,33.2,46.5,10.4,66],[526.4,30.9,38.9,8.8,66],[539.1,25.5,38.2,10,66],[540.9,-8.1,65.6,11.5,157],[445.3,63.2,46.6,9.9,66],[458.5,57.2,46.5,10.9,66],[471.9,51.2,46.5,9.6,66],[485.5,45.1,46.5,11.4,66],[420.8,74.1,46.6,8.4,66],[432.8,68.8,46.5,9.1,66],[419.8,136.3,53,10.1,66],[432.3,130.7,53,8.4,66],[443.8,125.5,53.1,8.1,66],[455.8,120.1,53,10,66],[547.9,78.7,53,8.6,66],[565.9,46.2,40,10.4,156],[571.8,59.2,40.2,9.5,156],[577.7,72.1,40.4,10.1,156],[584.2,86,40.8,12.1,156],[602.8,54,53.3,9.8,65],[613.9,48.9,53.4,6.9,66],[468.3,114.5,53.2,9.6,65],[481.5,108.6,53,10.9,66],[494.8,102.5,53.2,10.2,66],[508,96.7,53.2,10.6,66],[521.3,90.7,53.1,10.3,66],[535,84.5,53,10.9,66],[397.3,82.4,49.3,7.4,67],[587,-34.2,26.8,7.6,-20],[585.6,-15,12.9,9,68],[606.4,-24.2,58.3,7.4,108],[486,187.3,81.4,10,66],[450.2,203.3,82,9.9,66],[462.5,197.9,81.5,8.1,66],[474.1,192.7,81.5,8.4,66],[486.5,283.1,81.1,9.9,66],[498.7,277.8,80.8,8.1,66],[510.3,272.5,80.8,8.4,66],[522.4,267,80.8,9.2,66],[566.2,303.1,125.2,10.3,156],[572.3,316.3,125,10.4,156],[578.7,330.4,125.1,11.7,156],[597.6,113.1,37.6,10.2,66],[611,107.2,37.6,11,66],[623.9,101.4,37.7,8.6,66],[635.1,96.3,37.4,7.2,66],[608.6,140.3,40.1,10,156],[652.8,136.1,36.8,7.6,66],[614.6,153.6,40.2,10.2,156],[641.7,141.2,36.9,8.6,66],[587.4,165.8,37.1,8.6,66],[620.5,166.7,40.2,10,156],[626.6,180.2,40.3,10.7,156],[659.6,181,37.4,8.3,66],[670.8,175.8,37.3,7.6,66],[605.5,205.4,37.2,8.3,65],[632.6,193.5,40.2,10.2,156],[638.5,206.3,40.2,10.4,156],[644.6,219.7,40,10,156],[650.7,233.4,40,11.1,156],[677.5,220.8,37.2,8.3,66],[688.6,215.8,37.3,7.9,66],[623.6,244.9,37.3,8.4,66],[656.6,246.4,39.9,9.7,156],[662.7,259.7,39.8,11,156],[695.6,261.1,38.2,8.2,66],[707.2,255.9,38.2,8.5,65],[642.2,285.1,38.5,9.3,66],[669,273.1,39.4,10.1,155],[675.3,286.6,39.1,10.9,155],[773.1,209.7,42.5,10.8,155],[728.7,229.6,42.6,10.2,156],[779.3,222.8,42.4,9.8,156],[785.6,237.2,43.1,12.5,156],[740.2,259.3,42.5,6.2,-21],[673.4,-293,76.3,6.4,109],[687.8,-290.8,78.6,12,107],[703.1,-285.1,78.1,8.6,109],[715.4,-361,43.5,12,105],[727.8,-357.4,45,11,106],[636.5,-328.9,90.3,10,143],[646.2,-316.1,86.1,10,144],[581.5,-243.9,68.1,6.4,46],[592.1,-254.5,64.5,9.4,44],[605.2,-265.1,64.8,10,40],[599.6,-287,24,8.4,39],[617.4,-266.8,21.1,9,47],[744.4,-484.5,74.6,11,110],[721.1,-419.2,41.7,11,108],[758.4,-486.4,78.3,11,110],[734.4,-417,46,11,107],[778,-485.1,80.9,11.5,110],[751.1,-411.8,48.1,11.5,112],[796,-478,76.6,11.5,110],[769.4,-408.5,50.9,11.5,115],[809.9,-471.8,74.1,10.6,110],[784.2,-406,45.4,10.6,115],[183.5,-43.1,4.2,3.6,251],[185.4,-38.5,4.2,3.6,245],[187.9,-34,4.2,3.6,238],[190.7,-29.7,4.2,3.6,226],[194.3,-26,4.2,3.6,226],[197.9,-22.6,4.2,3.6,212],[202.3,-19.8,4.2,3.6,212],[206.6,-17.3,4.2,3.6,207],[211.3,-14.9,4.2,3.6,207],[216,-13.2,4.2,3.6,198],[220.8,-11.7,4.2,3.6,192],[172,-39.2,4.2,3.6,71],[173.8,-34.5,4.2,3.6,65],[176.3,-29.5,4.2,3.6,58],[179,-25.1,4.2,3.6,58],[182.2,-20.9,4.2,3.6,46],[185.8,-17.2,4.2,3.6,46],[189.5,-13.5,4.2,3.6,39],[193.8,-10.8,4.2,3.6,32],[198.2,-8,4.2,3.6,32],[202.5,-5.7,4.2,3.6,27],[207.5,-3.2,4.2,3.6,23],[212.2,-1.6,4.2,3.6,18],[217.3,0,4.2,3.6,13],[169.2,-7.5,4.2,3.6,229],[172.6,-3.5,4.2,3.6,229],[176.6,-.2,4.2,3.6,214],[180.9,2.7,4.2,3.6,214],[185.2,5.6,4.2,3.6,214],[189.5,8.5,4.2,3.6,214],[194.2,10.3,4.2,3.6,201],[199,12.1,4.2,3.6,201],[204,12.9,4.2,3.6,188],[209.2,13.7,4.2,3.6,188],[214.3,14.4,4.2,3.6,188],[228.9,13.9,4.2,3.6,168],[234,12.9,4.2,3.6,168],[239,11.6,4.2,3.6,161],[243.6,9.8,4.2,3.6,155],[248.3,7.6,4.2,3.6,155],[253,5.4,4.2,3.6,155],[257.2,2.6,4.2,3.6,142],[261.3,-.6,4.2,3.6,142],[265.4,-3.8,4.2,3.6,142],[268.8,-7.6,4.2,3.6,130],[272.2,-11.6,4.2,3.6,130],[275.1,-15.6,4.2,3.6,121],[277.8,-20.1,4.2,3.6,121],[280,-24.6,4.2,3.6,108],[160,.5,4.2,3.6,49],[163.4,4.5,4.2,3.6,49],[167.1,8.1,4.2,3.6,34],[171.4,11,4.2,3.6,34],[175.7,13.9,4.2,3.6,34],[180,16.8,4.2,3.6,34],[184.2,19.5,4.2,3.6,25],[189.1,21.4,4.2,3.6,21],[193.9,23.2,4.2,3.6,21],[198.7,24.4,4.2,3.6,8],[203.8,25.2,4.2,3.6,8],[209,26,4.2,3.6,8],[214.1,26.7,4.2,3.6,8],[229.4,26.3,4.2,3.6,-12],[234.5,25.2,4.2,3.6,-12],[239.9,24.1,4.2,3.6,-15],[244.8,22.5,4.2,3.6,-19],[249.5,20.5,4.2,3.6,-25],[254.2,18.3,4.2,3.6,-25],[258.9,16.1,4.2,3.6,-25],[263.1,13.5,4.2,3.6,-38],[267.2,10.3,4.2,3.6,-38],[271.3,7.1,4.2,3.6,-38],[275.3,3.6,4.2,3.6,-50],[278.6,-.3,4.2,3.6,-50],[282,-4.3,4.2,3.6,-50],[284.9,-8.3,4.2,3.6,-59],[287.6,-12.8,4.2,3.6,-59],[290.5,-17.7,4.2,3.6,-64],[292.2,-22.6,4.2,3.6,-72],[231,38.5,4.2,3.6,171],[236.2,37.7,4.2,3.6,171],[241.3,36.9,4.2,3.6,171],[246.2,36.2,4.2,3.6,165],[250.9,34.7,4.2,3.6,163],[255.9,33.2,4.2,3.6,163],[260.8,31.6,4.2,3.6,163],[265.8,30.1,4.2,3.6,163],[270.8,28.5,4.2,3.6,163],[275.5,26.1,4.2,3.6,153],[280.1,23.7,4.2,3.6,153],[284.8,21.3,4.2,3.6,153],[289.4,19,4.2,3.6,153],[293.8,16.5,4.2,3.6,144],[298.1,13.5,4.2,3.6,144],[302.3,10.5,4.2,3.6,144],[232.1,50.7,4.2,3.6,-9],[237.2,49.9,4.2,3.6,-9],[242.3,49.1,4.2,3.6,-9],[247.5,48.3,4.2,3.6,-9],[252.6,47,4.2,3.6,-17],[257.6,45.4,4.2,3.6,-17],[262.5,43.9,4.2,3.6,-17],[267.5,42.3,4.2,3.6,-17],[272.5,40.8,4.2,3.6,-17],[277.2,39,4.2,3.6,-27],[281.8,36.6,4.2,3.6,-27],[286.4,34.2,4.2,3.6,-27],[291,31.8,4.2,3.6,-27],[295.7,29.5,4.2,3.6,-27],[300.3,26.9,4.2,3.6,-36],[304.5,23.9,4.2,3.6,-36],[308.8,20.8,4.2,3.6,-36],[221.4,51.3,4.2,3.6,2],[216.2,51.1,4.2,3.6,2],[211,51,4.2,3.6,2],[205.8,50.8,4.2,3.6,2],[200.7,50.1,4.2,3.6,9],[195.6,49.3,4.2,3.6,9],[190.4,48.5,4.2,3.6,9],[185.3,47.7,4.2,3.6,9],[180.3,46.5,4.2,3.6,16],[175.3,45.1,4.2,3.6,16],[170.3,43.7,4.2,3.6,16],[165.3,42.2,4.2,3.6,16],[160.3,40.8,4.2,3.6,16],[220.2,39.1,4.2,3.6,-178],[215,38.9,4.2,3.6,-178],[209.8,38.7,4.2,3.6,-178],[204.6,38.4,4.2,3.6,-171],[199.5,37.6,4.2,3.6,-171],[194.3,36.7,4.2,3.6,-171],[189.2,35.9,4.2,3.6,-171],[184,34.9,4.2,3.6,-164],[179,33.5,4.2,3.6,-164],[174,32,4.2,3.6,-164],[169,30.6,4.2,3.6,-164],[164,29.2,4.2,3.6,-164],[161.1,60.4,4.2,3.6,193],[165.9,61.4,4.2,3.6,190],[171,62.3,4.2,3.6,190],[176.1,63.2,4.2,3.6,190],[181.3,63.9,4.2,3.6,186],[186.5,64.4,4.2,3.6,186],[191.6,65,4.2,3.6,186],[196.7,65.4,4.2,3.6,181],[201.9,65.5,4.2,3.6,181],[207.1,65.6,4.2,3.6,181],[212.3,65.7,4.2,3.6,181],[217.5,65.8,4.2,3.6,181],[222.7,65.6,4.2,3.6,177],[233.7,64.7,4.2,3.6,172],[238.8,64,4.2,3.6,172],[244,63.3,4.2,3.6,172],[249.1,62.6,4.2,3.6,172],[254.2,61.8,4.2,3.6,171],[259.3,61,4.2,3.6,171],[264.5,60.1,4.2,3.6,168],[269.6,59,4.2,3.6,168],[274.6,57.9,4.2,3.6,164],[279.6,56.4,4.2,3.6,164],[284.6,55,4.2,3.6,164],[289.5,53.3,4.2,3.6,160],[294.4,51.5,4.2,3.6,160],[299.3,49.8,4.2,3.6,160],[304.2,48,4.2,3.6,160],[309.1,46.1,4.2,3.6,157],[313.9,44.1,4.2,3.6,157],[318.7,42.1,4.2,3.6,157],[323.5,40,4.2,3.6,157],[158.4,72.3,4.2,3.6,13],[163.4,73.4,4.2,3.6,10],[168.6,74.3,4.2,3.6,10],[173.7,75.1,4.2,3.6,10],[178.8,75.9,4.2,3.6,6],[184,76.4,4.2,3.6,6],[189.2,77,4.2,3.6,6],[194.2,77.5,4.2,3.6,4],[199.2,77.6,4.2,3.6,1],[204.4,77.7,4.2,3.6,1],[209.6,77.9,4.2,3.6,1],[214.8,78,4.2,3.6,1],[220.1,78,4.2,3.6,-3],[235.3,76.7,4.2,3.6,-8],[240.5,76,4.2,3.6,-8],[245.6,75.4,4.2,3.6,-8],[250.9,74.6,4.2,3.6,-8],[256,73.8,4.2,3.6,-9],[261.2,73,4.2,3.6,-9],[266.3,72.2,4.2,3.6,-12],[271.3,71.1,4.2,3.6,-12],[276.6,70,4.2,3.6,-13],[281.5,68.6,4.2,3.6,-16],[286.4,67.1,4.2,3.6,-16],[291.4,65.6,4.2,3.6,-20],[296.3,63.8,4.2,3.6,-20],[301.2,62.1,4.2,3.6,-20],[306.1,60.3,4.2,3.6,-20],[311.1,58.5,4.2,3.6,-22],[315.7,56.6,4.2,3.6,-23],[320.5,54.5,4.2,3.6,-23],[325.3,52.5,4.2,3.6,-23],[168.1,-42.7,4.2,3.6,-289],[168,-48.1,4.2,3.6,-253],[171.1,-52.4,4.2,3.6,-217],[176.1,-54.1,4.2,3.6,-181],[181.2,-52.6,4.2,3.6,-145],[184.4,-48.3,4.2,3.6,-109],[155.1,-1.3,4.2,3.6,-311],[153,-6.2,4.2,3.6,-275],[154.2,-11.4,4.2,3.6,-239],[158.2,-14.9,4.2,3.6,-203],[163.5,-15.3,4.2,3.6,-167],[305,5.7,4.2,3.6,-228],[309.6,3.1,4.2,3.6,-192],[314.9,3.7,4.2,3.6,-156],[318.8,7.2,4.2,3.6,-120],[319.9,12.4,4.2,3.6,-84],[317.7,17.3,4.2,3.6,-48],[154.9,41.5,4.2,3.6,-360],[149.9,39.8,4.2,3.6,-324],[146.8,35.5,4.2,3.6,-288],[146.8,30.2,4.2,3.6,-252],[149.9,25.9,4.2,3.6,-216],[155,24.3,4.2,3.6,-180],[153.4,73.8,4.2,3.6,-347],[148.8,71.1,4.2,3.6,-311],[146.7,66.2,4.2,3.6,-275],[147.9,61,4.2,3.6,-239],[151.9,57.5,4.2,3.6,-203],[157.2,57,4.2,3.6,-167],[327.1,35.8,4.2,3.6,-203],[332.4,35.4,4.2,3.6,-167],[336.9,38.1,4.2,3.6,-131],[339,43,4.2,3.6,-95],[337.8,48.2,4.2,3.6,-59],[333.7,51.7,4.2,3.6,-23],[738.8,-521.7,4.2,3.6,110],[745.6,-519.1,4.2,3.6,290],[735.4,-512.7,4.2,3.6,110],[742.2,-510.1,4.2,3.6,290],[732.1,-503.7,4.2,3.6,110],[738.9,-501.1,4.2,3.6,290],[728.7,-494.7,4.2,3.6,110],[735.5,-492.1,4.2,3.6,290],[725.4,-485.7,4.2,3.6,110],[732.2,-483.1,4.2,3.6,290],[722,-476.7,4.2,3.6,110],[728.8,-474.1,4.2,3.6,290],[718.7,-467.7,4.2,3.6,110],[725.5,-465.1,4.2,3.6,290],[715.3,-458.7,4.2,3.6,110],[722.1,-456.1,4.2,3.6,290]],nd=[[295.7,143.6,41,2.72],[284.9,144.6,41,2.72],[318.6,159.7,41,1.15],[319.7,171.1,41,1.15],[319.9,197,41,2.71],[312.1,204.5,41,2.71],[301.4,232.1,41,2.72],[292.6,240.8,41,2.72],[342.1,217.2,41,1.15],[349.7,225.7,41,1.15],[366.9,263.9,41,1.15],[368.1,275.5,41,1.15],[330.1,296.1,41,2.72],[318.1,297,41,2.72],[368.1,305.3,41,2.72],[356.8,306.3,41,2.72],[390.1,320.9,41,1.14],[391.4,332.9,41,1.14],[391.6,357,41,2.71],[383.4,365,41,2.71],[674.7,111.6,51,-.42],[705.3,95.8,51,-.42],[735.6,100.6,51,1.15],[702,124.6,51,-.42]],id=[[[140.7,68.8],[134.8,94.3],[226.4,87.2],[225.5,82.5],[152.7,78.3],[146,74.7],[142.3,68],[145.1,57],[154,52.2],[179.1,58.8],[223.4,60.4],[222.5,56.2],[203.3,55.4],[151.1,45.5],[142,35.5],[144.7,24.5],[154.9,19.7],[186.7,30.7],[220.3,33.9],[181.6,23.6],[153.2,3.3],[148.9,-3.1],[151.4,-15.3],[164.1,-19.9],[170.9,-16.3],[177.2,-5.6],[191.7,4.1],[219.4,9.8],[219.8,5.5],[205.1,1],[185.5,-10.7],[163.6,-41.7],[166.9,-54.9],[173.7,-58.5],[181.3,-57.7],[187.2,-52.8],[190.8,-38.4],[200.1,-26.9],[227.1,-15.5],[238.1,-29.8],[233.9,-33.7],[210.7,-39.5],[197.2,-57.8],[163.5,-64],[155.7,-52],[139,24.7]],[[229.5,6.2],[229.3,8.9],[235.4,7.7],[252.2,.4],[269.8,-16.1],[279.4,-33.8],[290.3,-36.3],[296.1,-31.7],[297.5,-23.5],[288,-4.2],[278.5,7.3],[262.5,19.7],[229.3,33.4],[268.9,24.1],[290.5,13],[308.8,-1.5],[316.4,-.7],[322.3,4.1],[324.5,11.5],[322.3,18.8],[277.2,44.3],[232.3,55.5],[232.3,59.6],[284.7,50],[327.8,30.8],[338.8,33.5],[343.5,42.5],[341.4,51.1],[335.4,55.9],[278.4,74.5],[235.3,81.6],[235.6,85.9],[290.6,83],[350.7,56.9],[353.1,47],[295.6,-51.8],[262.1,-34],[259.8,-17],[251.5,-6.2],[240.7,3]],[[449.7,-85.5],[462.4,-78.2],[465.4,-67.9],[459.9,-64.6],[474.1,-66.4],[484.2,-62.3],[492.7,-52.7],[493.7,-61.3],[515.9,-71.4],[530.2,-72.4],[542,-58.7],[545.8,-64.4],[581.9,-80],[592.3,-75.3],[600.2,-59.5],[605.5,-62.2],[589.8,-96.5],[550,-82.6],[504,-81.2]],[[534.2,140.5],[512.2,157.8],[519.8,169.7],[536.4,214.4],[546.5,222.7],[556.8,224.1],[562.3,221.5],[571,226.4],[576.3,225.8],[581,220.5],[575.4,205.8],[559,193.6],[553.9,186],[549.8,140.6],[544.3,137.4]]],Ch=[[[292.4,-80],[363.4,48.7],[372.7,44.5],[383.4,48.8],[507.8,-1.2],[607.4,-49.3],[606.8,-57.7],[617.5,-63],[616.6,-72.7],[625.3,-75],[635.7,-113.9],[619.5,-118.2],[615,-106.6],[585.7,-95.4],[592.4,-77.9],[590.4,-72.2],[543,-52.8],[536.2,-55],[526.9,-77.3],[429.3,-39.1],[423.3,-42],[421.4,-51.2],[455.3,-65.3],[450.1,-79.8],[409.6,-65.1],[353,-36.5],[320.7,-88.5],[313.4,-85.3],[307.8,-88.7]],[[157.3,-63.7],[210.7,-64.5],[265.7,-48.7],[297.3,-70.3],[360.7,46.3],[356.5,59.7],[292.3,89.7],[130.7,102.7],[139.8,68],[139,21.3]],[[131.4,103.7],[133.1,125.1],[161.9,125.9],[164.7,151.7],[235.4,148.1],[274.5,235.9],[305.4,221.7],[267.6,138.4],[244.1,148.6],[237.8,146],[235.7,121.9],[239.4,116.4],[306.6,110.8],[348.3,203.2],[422.7,168.9],[371.9,57.5],[291.9,90.3]],[[286.5,288.2],[327.2,406.4],[344.1,400.6],[350.3,403.5],[410.2,379.4],[428.6,412.1],[430.6,433.8],[479.1,418.3],[473.6,389.1],[513.2,369.6],[422.9,169.5],[348.6,203.8],[408.9,336.7],[420.9,351.7],[419.4,358.8],[375.6,374.1],[340.4,299.4],[313.8,310.8],[300.9,283.1]],[[378.4,58.6],[423.8,168.6],[611.2,85.6],[634.1,74.1],[604.2,11.9],[624.5,-53.9],[609.7,-58.5],[603.8,-47],[511.2,-3.7],[500.7,7.8],[399.9,53.1]],[[424.1,169.1],[496.4,328.1],[504.7,330.3],[521.7,367.3],[644.3,312.5],[623.3,266.4],[553.3,298.3],[546.7,297.2],[477.6,145.4]],[[569.9,148.3],[644,310.5],[813.9,236.5],[792.4,189.9],[709.9,227.5],[703.3,226.4],[634.3,74.7],[580.8,99.7],[594.8,133.6]],[[549,-266.2],[602.9,-210.8],[639.8,-249],[619.6,-278],[619.6,-284.2],[665.8,-316.3],[670.7,-309],[651.9,-255.2],[697.1,-241],[745,-380.6],[712,-389.2],[694.7,-336.8],[688.8,-338.6],[670.7,-366.3],[590.9,-307],[587,-297.8]],[[703.5,-398.4],[765.9,-376.9],[771.4,-381.1],[781.4,-377.1],[804.8,-426.3],[833.6,-507.4],[783.3,-531],[777.1,-526.4],[763.6,-531],[757.4,-524.9],[740.5,-531.1],[732.7,-529.1],[705.9,-460.6],[707.4,-453.2],[718.2,-443.3]]];var[Wn,Xn]=[600,700],Ih=[-940,50],sd=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e);return[[-n/2,s/2],[n/2,s/2],[n/2,-s/2],[-n/2,-s/2]].map(([o,l])=>[i+o*r-l*a,t+o*a+l*r])},K1=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},j1=-23*Math.PI/180,Oa=(i,t)=>{let e=i.reduce((n,s)=>[n[0]+s[0]/i.length,n[1]+s[1]/i.length],[0,0]);return i.map(n=>{let s=Math.hypot(n[0]-e[0],n[1]-e[1]);return[e[0]+(n[0]-e[0])*(1+t/s),e[1]+(n[1]-e[1])*(1+t/s)]})},rd=i=>{let[t,e]=i.kd,n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=[(e[0]-t[0])/n*25,(e[1]-t[1])/n*25],r=i.cot;return[[t,[r[0]-s[0],r[1]-s[1]]],[[r[0]+s[0],r[1]+s[1]],e]]},me={O:[Wn,Xn],R:[20,225,1150,870],eco:Ih,STYLE:{sb:["#ece6da","#48544c","#4b5a5f","#f4efe4","#3f5347"],gc:["#b9b0a7","#4f4845","#3c4a55","#d9d1c7","#8a5f45"],tr:["#c0ae9f","#5f4a40","#3f4b55","#dfd3c6","#7a5a48"],oc:["#dcd3c6","#5d4c42","#44525c","#f0e9dd","#6b5244"],pl:["#b3967a","#4b433d","#3b4850","#d2bda5","#b5793f"],"san-ho":["","","","#fff","#3f8f9b"],"ngoc-trai":["","","","#fff","#2f6f9f"],"kinh-do":["","","","#fff","#c39a3c"],"sao-bien":["","","","#fff","#d98a4a"],"co-xanh":["","","","#fff","#6b9a4b"],"hai-au":["","","","#fff","#7c6bb0"],"dao-dua":["","","","#fff","#3f9a72"],"cha-la":["","","","#fff","#a8553f"],kt:["","","","#fff","#c2387a"]},FIN:{sb:2,gc:2,tr:2,oc:2,pl:1},SITE:[[14,500],[140,476],[330,440],[505,415],[528,362],[620,322],[735,268],[822,238],[846,262],[880,352],[918,372],[962,470],[998,620],[1040,742],[1072,872],[1160,964],[1108,1012],[990,1060],[880,1098],[600,1092],[345,1090],[262,1e3],[118,690],[36,540]],cl:[["SB-L1","SB-Z1","SB-Z2","SB-L2"],["GC-L1","GC-Z1","GC-L2"],["GC-Z2","GC-L3","GC-Z3","GC-L4"],["OC-1","OC-2","OC-3","OC-4"],["TR-N1","TR-N2","TR-N3"],["TR-C1","TR-C2","TR-C3"],["TR-S1","TR-S2","TR-S3"],["PL-P1","PL-P2","PL-P3","PL-P5"]],thuyen:[[755,520],[748,545],[768,580],[781,612],[852,560],[842,528],[860,610],[826,778],[888,792],[1002,800],[985,745],[900,884],[955,862],[636,334],[744,296]],nen({g:i,k:t,X:e,Y:n,path:s,fill:r,spline:a,rect:o,E:l,D:h,rnd:c}){let p=(u,f,d)=>{s(i,u),i.strokeStyle=d,i.lineWidth=f*t,i.stroke()};r(l.rw,"#e6dcc2"),s(i,l.rw,1),i.strokeStyle="#cfc4a8",i.lineWidth=2*t,i.stroke(),(l.lang||[]).forEach(u=>r(u,"#8a9168")),l.bl.forEach(([,u,,f])=>{r(Oa(f,u==="med"?19:u==="mall"?7:6),"#cfc9bb"),u==="med"&&(r(Oa(f,15),"#86a866"),r(Oa(f,7),"#d9d3c5")),u==="school"&&r(Oa(f,-8),"#9dba74")}),Object.entries(l.ranh).forEach(([u,f])=>{r(f,{ven:"#d9cdb6",kt:"#b9b2a6",lhk:"#b7a795"}[u]||"#8dac69"),s(i,f,1),i.strokeStyle="#d3ccbc",i.lineWidth=2*t,i.stroke()}),l.dnt.forEach(u=>{p(a(u,!1),6.4,"#d3ccbc"),p(a(u,!1),3.4,"#83878a")});for(let[u,f]of Object.entries(l.kn)){let d=u==="kt"||u==="ven"||u==="lhk";d||(f.forEach(M=>r(o(M[0],M[1],M[4]*Math.PI/180,M[2]+9,M[3]+8.4),"#83878a")),f.forEach(M=>r(o(M[0],M[1],M[4]*Math.PI/180,M[2]+2.6,M[3]+2.4),"#cdc7b9"))),f.forEach(M=>r(o(M[0],M[1],M[4]*Math.PI/180,M[2]+.8,M[3]+.6),d?"#c8bfae":"#86a065"))}l.nt.forEach(([u,f,d])=>r(o(u,f,d*Math.PI/180,6.6,6.6),"#86a86a")),l.cv.forEach(u=>{r(u,"#7fa65a"),s(i,u,1),i.strokeStyle="#e6dfcf",i.lineWidth=1.5*t,i.stroke();let f=(M,g,m)=>[u[M][0]+(u[g][0]-u[M][0])*m,u[M][1]+(u[g][1]-u[M][1])*m],d=[(u[0][0]+u[2][0])/2,(u[0][1]+u[2][1])/2];for(let[M,g]of[[f(0,1,.25),f(3,2,.7)],[f(0,1,.75),f(3,2,.3)],[f(0,3,.5),f(1,2,.5)]])i.beginPath(),i.moveTo(e(M[0]),n(M[1])),i.quadraticCurveTo(e(d[0])+4*t,n(d[1])-3*t,e(g[0]),n(g[1])),i.strokeStyle="#ece5d4",i.lineWidth=1.3*t,i.stroke()}),l.ep.forEach(u=>{r(u,"#84ad5c"),s(i,u,1),i.strokeStyle="#ece5d4",i.lineWidth=2.4*t,i.stroke()}),s(i,a(l.epl,!1,8)),i.strokeStyle="#ece5d4",i.lineWidth=2.6*t,i.stroke(),r(l.qt,"#e6dac4"),s(i,l.qt,1),i.strokeStyle="#cdbf9f",i.lineWidth=1.2*t,i.stroke();{let u=(f,d,M,g,m,y=0)=>{i.beginPath(),i.ellipse(f,d,M,g,y,0,7),i.fillStyle=m,i.fill()};i.save(),i.translate(e(l.cot[0]),n(l.cot[1])),i.rotate(j1),i.scale(t,t);for(let f of[-1,1]){for(let d of[-12,12])u(f*24,d,9.4,9.4,"#7fa658"),u(f*24,d,6.8,6.8,"#efe5d2"),u(f*24,d,5.2,5.2,"#86ad5e"),u(f*24,d,2.2,2.2,"#dc8fb0");u(f*13,19,5,2.6,"#7fa658",f*.5),u(f*13,-19,5,2.6,"#7fa658",-f*.5),u(f*32.4,0,1.9,5,"#dc8fb0")}u(0,0,17,17,"#f0e6d4"),i.lineWidth=.8,i.strokeStyle="#d2a9a4";for(let f of[16.2,12.4])i.beginPath(),i.arc(0,0,f,0,7),i.stroke();for(let f=0;f<24;f++)i.save(),i.rotate(f/24*6.283),i.fillStyle=f%2?"#e2c9b4":"#e8a9b8",i.beginPath(),i.ellipse(0,-14.3,1,1.7,0,0,7),i.fill(),i.restore();u(0,0,9.6,9.6,"#d8c8aa"),u(0,0,8.4,8.4,"#7cc4d2"),u(0,0,6,6,"#efe7d6"),u(0,0,4.2,4.2,"#d2b98a"),i.restore()}p(l.hl,15,"#929a6d")},nen2({g:i,k:t,X:e,Y:n,path:s,E:r,spline:a}){let o=(c,p,u,f)=>{s(i,c),i.strokeStyle=u,i.lineWidth=p*t,i.lineCap="butt",f&&i.setLineDash(f.map(d=>d*t)),i.stroke(),i.setLineDash([]),i.lineCap="round"},l=a(r.sanho,!1);o(l,5.6,"#7ba457"),o(l,1.3,"#e9e1cf"),rd(r).forEach(c=>{o(c,12,"#ddd2bd"),o(c,5,"#86ad5e"),o(c,1.2,"#f0e9da"),[-4.3,4.3].forEach(p=>{let[u,f]=c,d=Math.hypot(f[0]-u[0],f[1]-u[1]),M=[-(f[1]-u[1])/d*p,(f[0]-u[0])/d*p];o([[u[0]+M[0],u[1]+M[1]],[f[0]+M[0],f[1]+M[1]]],.5,"#b59a6a",[2.4,1.6])})});{let[c,p]=r.vx;for(let[u,f]of[[13.4,"#d3ccbc"],[11.8,"#62676b"],[7,"#d3ccbc"],[6.2,"#7ba457"],[2.8,"#d9a441"]])i.beginPath(),i.arc(e(c),n(p),u*t,0,7),i.fillStyle=f,i.fill()}let h=(c,p,u,f,d,M,g)=>{i.save(),i.translate(e(c),n(p)),i.beginPath(),i.arc(0,0,u*t,0,7),i.fillStyle=d,i.fill();for(let m=0;m<f;m++)i.save(),i.rotate(m/f*6.283),i.beginPath(),i.ellipse(0,-u*.55*t,u*.2*t,u*.42*t,0,0,7),i.fillStyle=m%2?M:g,i.fill(),i.restore();i.beginPath(),i.arc(0,0,u*.3*t,0,7),i.fillStyle="#9fd6de",i.fill(),i.restore()};h(...r.ktq,13,10,"#f1e6d6","#e39a5c","#c9d7da"),h(...r.hoa,11,12,"#efe6d2","#b9a27e","#d7c6a4");{let c=r.nk.find(p=>p[0]==="nhan");if(c){i.save(),i.translate(e(c[1]),n(c[2])),i.rotate(c[5]*Math.PI/180);let p=c[3]*t,u=c[4]*t;for(let f=0;f<10;f++)i.fillStyle=f%2?"#8fbb62":"#79a54f",i.fillRect(-p/2+p*f/10,-u/2,p/10+1,u);i.restore()}}},dem({n:i,nk:t,RX:e,RY:n,E:s}){i.shadowBlur=0;let r=(a,o)=>{i.beginPath(),a.forEach((l,h)=>i[h?"lineTo":"moveTo"]((l[0]-e)*t,(l[1]-n)*t)),i.closePath(),i.fillStyle=o,i.fill()};Object.entries(s.ranh).forEach(([a,o])=>r(o,a==="kt"||a==="ven"||a==="lhk"?"#9a5f26":"#1f2410"));for(let[a,o]of Object.entries(s.kn))["kt","ven","lhk"].includes(a)||o.forEach(l=>r(sd(l[0],l[1],l[4]*Math.PI/180,l[2]+7,l[3]+7),"#74461b"));for(let a of Object.values(s.kn))a.forEach(o=>r(sd(o[0],o[1],o[4]*Math.PI/180,o[2],o[3]),"#1c1108"));s.cv.forEach(a=>r(a,"#3c2c12")),s.ep.forEach(a=>r(a,"#2e2610")),r(s.qt,"#8a5a24"),i.lineWidth=12*t,i.strokeStyle="#8f5c26",i.beginPath(),s.kd.forEach((a,o)=>i[o?"lineTo":"moveTo"]((a[0]-e)*t,(a[1]-n)*t)),i.stroke()},chiem({op:i,o:t,rect:e,E:n}){Object.values(n.ranh).forEach(s=>{i(s,1),t.fill()}),n.nt.forEach(([s,r,a])=>{i(e(s,r,a*Math.PI/180,7,7),1),t.fill()}),n.dnt.forEach(s=>{i(s),t.lineWidth=6,t.stroke()}),i(n.qt,1),t.fill(),i(n.kd),t.lineWidth=12,t.stroke(),t.beginPath(),t.arc(n.vx[0]-me.R[0],n.vx[1]-me.R[1],14,0,7),t.fill()},cay({add:i,scat:t,inP:e,rnd:n,low:s,tp:r,pp:a,free:o,along:l,E:h}){let c=s?.55:1,p=(u,f,d=r,M=.7)=>{let g=u.map(_=>_[0]),m=u.map(_=>_[1]),y=Math.min(...g),x=Math.max(...g),S=Math.min(...m),R=Math.max(...m),v=(x-y)*(R-S)*f*c;for(let _=0;_<v;_++){let w=y+n()*(x-y),k=S+n()*(R-S);e(u,w,k)&&d.push([w,k,M+n()*.55])}};h.cv.forEach(u=>p(u,.035)),h.ep.forEach(u=>{p(u,.012),l([...u,u[0]],-2.4,s?9:5,(f,d)=>r.push([f,d,.85+n()*.4]))}),h.bl.forEach(([,u,,f])=>{if(u==="mall")return;let d=Oa(f,u==="med"?11:3);l([...d,d[0]],0,s?10:6,(M,g)=>r.push([M,g,.8+n()*.4]))}),h.xanh.forEach(([u,f])=>t(u,f)),h.lots.forEach(u=>{let f=u.reduce((g,m)=>g+m[0],0)/u.length,d=u.reduce((g,m)=>g+m[1],0)/u.length,M=u.map(g=>{let m=Math.hypot(g[0]-f,g[1]-d),y=Math.max(.2,1-3.4/m);return[f+(g[0]-f)*y,d+(g[1]-d)*y]});l([...M,M[0]],0,s?11:6,(g,m)=>n()<.8&&r.push([g,m,.8+n()*.45]))}),(h.lang||[]).forEach(u=>t(u,.03)),t(h.rw,.004);{let u=[...h.rw,h.rw[0]];l(u,3,s?9:5.5,(f,d)=>o(f,d)&&a.push([f,d,1+n()*.5])),l(u,-3,s?9:5.5,(f,d)=>o(f,d)&&a.push([f,d,1+n()*.5]))}l(h.sanho,0,s?11:6,(u,f)=>a.push([u+n()*2-1,f,1+n()*.35])),rd(h).forEach(u=>{l(u,0,s?12:7,(f,d)=>a.push([f,d,1.05+n()*.25]));for(let f of[-5.4,5.4])l(u,f,s?12:7,(d,M)=>r.push([d,M,.62+n()*.2]))}),h.dnt.forEach(u=>[-2.6,2.6].forEach(f=>l(u,f,s?9:5,(d,M)=>a.push([d,M,.7+n()*.3]))))},rieng({S:i,mat:t,low:e,night:n,Geo:s,col:r,box:a,rect:o,tex:l,mkc:h,rnd:c,E:p,along:u,inst:f,spline:d,vm:M,o3:g,cT:m,tree:y}){let x=(D,T,L,B,V=0)=>(D.position.set(T-Wn,L,B-Xn),D.rotation.y=V,D.castShadow=!0,D.receiveShadow=!0,i.add(D),D),S=new s,R=D=>D.map(T=>[T[0]-Wn,T[1]-Xn]),v=(D,T,L,B,V,U,$,O,W)=>a(S,S,D-Wn,T-Xn,L,B,V,U,$,r(O),r(W||O));for(let D of["ven","lhk"]){let T=Ah(e),[L,B]=Rh(D,p.kn[D],e),V=t(e,{map:T.map,roughnessMap:T.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:T.lit,emissiveIntensity:0});n.push([V,"emissiveIntensity",0,.95]);for(let[U,$]of[[L,V],[B,t(e,{vertexColors:!0,roughness:.85})]]){let O=new ie(U,$);O.castShadow=O.receiveShadow=!0,i.add(O)}}{let D=[];for(let[V,U]of Object.entries(p.kn)){let $=e?13:V==="kt"||V==="ven"?6.4:4.9;U.forEach(O=>{let W=O[4]*Math.PI/180,Q=Math.cos(W),j=Math.sin(W);[[O[5],1],[O[6],-1]].forEach(([et,X])=>{if(!et)return;let tt=X*(O[3]/2+.55);for(let ht=-O[2]/2+1.2+c()*2;ht<O[2]/2-.6;ht+=$*(.8+c()*.4))D.push([O[0]+ht*Q-tt*j,O[1]+ht*j+tt*Q,.55+c()*.35,V==="kt"&&c()<.7])})})}p.qt.forEach((V,U)=>{let $=p.qt[(U+1)%4],O=p.cot,W=Math.hypot($[0]-V[0],$[1]-V[1]);for(let Q of[.93,.84])for(let j=2;j<W;j+=e?9:5){let et=V[0]+($[0]-V[0])*j/W,X=V[1]+($[1]-V[1])*j/W;Math.abs(j-W/2)>5&&D.push([O[0]+(et-O[0])*Q,O[1]+(X-O[1])*Q,.7+c()*.3,U%2===0&&Q<.9])}});let T=new Ri(1.15,0),L=T.attributes.position,B=[];for(let V=0;V<L.count;V++){let U=(L.getY(V)+1.15)/2.3,$=.13+U*.24,O=.24+U*.27,W=.1+U*.1;B.push($,O,W)}T.setAttribute("color",new Me(B,3)),f(T,M,D,(V,U,$)=>{g.position.set(V[0]-Wn,V[2]*1.9,V[1]-Xn),g.rotation.set(0,c()*6.28,0),g.scale.set(V[2],V[2]*1.25,V[2]),V[3]?$.setColorAt(U,m.setRGB(3.2+c()*.7,1.35+c()*.35,3.9+c()*.9)):$.setColorAt(U,m.setHSL(.19+c()*.11,.2+c()*.25,.66+c()*.3))})}if(!e){let D=[];for(let[T,L]of Object.entries(p.kn))T!=="lhk"&&T!=="ven"&&L.forEach(B=>{let V=B[4]*Math.PI/180,U=Math.cos(V),$=Math.sin(V);[[B[5],1],[B[6],-1]].forEach(([O,W])=>{if(!O)return;let Q=W*(B[3]/2+1.75);for(let j=-B[2]/2+2;j<B[2]/2-2;j+=2.1)c()<.13&&D.push([B[0]+j*U-Q*$,B[1]+j*$+Q*U,V])})});f(Zi([new Mn(1.55,.42,.72).translate(0,.36,0),new Mn(.85,.32,.64).translate(-.08,.72,0)]),t(e,{roughness:.4}),D,(T,L,B)=>{g.position.set(T[0]-Wn,0,T[1]-Xn),g.rotation.set(0,-T[2],0),g.scale.setScalar(1),B.setColorAt(L,m.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][c()*6|0]))})}let _=t(e,{color:11571046,roughness:.95,flatShading:!0}),w=t(e,{color:14724450,roughness:.7,emissive:16747050,emissiveIntensity:0});n.push([w,"emissiveIntensity",0,.5]);{let[D,T]=p.nui,L=(O,W,Q,j)=>{let et=new ie(new Ri(Q,e?0:1),_);x(et,O,j,W,c()*6),et.scale.set(1,.75+c()*.6,.8+c()*.4)};for(let O=0;O<(e?26:54);O++){let W=c()*6.283,Q=Math.sqrt(c());L(D+Math.cos(W)*Q*11.5,T+Math.sin(W)*Q*11,1.9+(1-Q)*3+c()*1.5,(1-Q)*3.6)}p.suon.forEach(([O,W])=>{let Q=e?4:7;for(let j=0;j<Q;j++){let et=j/(Q-1);L(O[0]+(W[0]-O[0])*et,O[1]+(W[1]-O[1])*et,2.1-et*1.1+c()*.5,.5-et*.3)}});let B=(O,W,Q,j,et,X)=>{for(let ht=0;ht<j;ht++){let ft=ht/j*6.283+.5;x(new ie(new Ye(.48,.62,et,7),w),O+Math.cos(ft)*Q,X+et/2,W+Math.sin(ft)*Q)}let tt=new ie(new xr(Q,.55,4,j).rotateX(Math.PI/2),w);x(tt,O,X+et,W,-.5)};B(D+2.2,T+1.5,2.9,5,8.2,5.2),B(D-4.6,T+3,2.2,4,5.2,4.4),x(new ie(new Ye(3.4,3.8,1,12),w),D+2.2,5.1,T+1.5);for(let[O,W]of[[-3,-6],[5,-5.4]])x(new ie(new Ye(.5,.65,4.6,7),w),D+O,5.4,T+W),x(new ie(new Ye(1.5,1.1,.6,9),w),D+O,7.9,T+W);let[V,U]=h(64,128);U.fillStyle="#bfe9f2",U.fillRect(0,0,64,128);for(let O=0;O<60;O++)U.fillStyle=`rgba(255,255,255,${.25+c()*.5})`,U.fillRect(c()*64,c()*60,1+c()*2,30+c()*90);let $=new ie(new An(6.4,6),t(e,{map:l(V),roughness:.3,side:Qe,emissive:6738175,emissiveIntensity:0}));n.push([$.material,"emissiveIntensity",0,.35]),$.position.set(p.thac[0]-Wn,2.9,p.thac[1]-Xn),$.rotation.set(-.25,Math.PI+p.thac[2],0,"YXZ"),i.add($)}{let D=t(e,{color:11102524,roughness:.95}),T=t(e,{color:12883290,roughness:.95}),L=t(e,{color:15324072,emissive:16756810,emissiveIntensity:0});n.push([L,"emissiveIntensity",0,1]),p.la.forEach(([B,V,U,$],O)=>{if(x(new ie(new Ye(U*.8,U*.8,U*.42,14),L),B,U*.21,V),$){let W=x(new ie(new us(U*1.15,18,8,0,6.3,0,1.571),T),B,U*.34,V);W.scale.y=.78}else x(new ie(new Fn(U*1.15,U*.95,14),O%3===1?T:D),B,U*.42+U*.47,V)})}let k=["#e2493c","#f08a2c","#f5cf3a","#4fae63","#2f95d3","#6a5bc0"],C=(D,T,L,B,V,U,$,O)=>{let W=T[0]-D[0],Q=T[1]-D[1],j=Math.hypot(W,Q),et=Math.atan2(Q,W),X=8;for(let ht=0;ht<X;ht++){let ft=(ht+.5)/X,rt=L*Math.sin(Math.PI*ft)+.9;v(D[0]+W*ft,D[1]+Q*ft,et,j/X+.25,B,rt-.5,rt,V,"#efe9dc")}let tt=[];for(let ht=0;ht<U;ht++){let ft=(ht+.5)/U,rt=L*Math.sin(Math.PI*ft)+.7,Vt=$*(.62+.38*Math.abs(Math.sin(ft*Math.PI*2.5))),nt=new xr(Vt,.16,e?4:6,e?10:18,Math.PI).rotateY(Math.PI/2-et).translate(D[0]+W*ft-Wn,rt,D[1]+Q*ft-Xn),H=r(O[ht%O.length]),st=[];for(let _t=0;_t<nt.attributes.position.count;_t++)st.push(...H);nt.setAttribute("color",new Me(st,3)),tt.push(nt)}if(tt.length){let ht=t(e,{vertexColors:!0,roughness:.45,emissive:16777215,emissiveIntensity:0});ht.emissive.set(16754250),n.push([ht,"emissiveIntensity",0,.28]);let ft=new ie(Zi(tt),ht);ft.castShadow=!0,i.add(ft)}};p.cau.forEach(([D,T],L)=>C(D,T,2.2,3.2,"#d8cfbd",L?9:20,L?2.3:3.6,L===1?["#f4efe2","#e7d7b4"]:L?["#f4f6f6","#9fd6de"]:k)),C(...p.cauDT,4.2,4.6,"#c9b79a",11,3.4,["#e06a9c","#f2b544","#e9e2d4"]),C(...p.cauS,4,3.4,"#d6c7ae",16,3,k),p.cauV.forEach(([D,T])=>C(D,T,1.5,2,"#e8dcc4",0,0,k));{let[D,T,L]=p.cong,B=Math.cos(L),V=Math.sin(L);for(let U of[-3.4,3.4])v(D+B*U,T+V*U,L,1.5,1.5,0,6,"#c9a26a","#a67f4c"),v(D+B*U,T+V*U,L,2.2,2.2,0,1.2,"#a67f4c");v(D,T,L,9,1,5.6,6.6,"#8a5f38","#a9763f")}{let D=t(e,{color:10119999,roughness:.9});p.truot.forEach(([T,L,B,V,U],$)=>{let O=[B-T,V-L],W=[-O[1]*.2,O[0]*.2],Q=[0,.1,.25,.4,.55,.7,.85,1].map(et=>{let X=Math.sin(et*6.283*($%2?1:.5))*($%3?1:-1);return new Z(T+O[0]*et+W[0]*X-Wn,U*(1-et)**1.2+.6,L+O[1]*et+W[1]*X-Xn)}),j=new ie(new da(new mr(Q),e?12:26,.62,5),t(e,{color:["#2f74c9","#e23b34","#f2c32f","#2aa57a","#e8772e","#2f9ccf"][$%6],roughness:.35}));j.castShadow=!0,i.add(j),$%2===0&&(x(new ie(new Mn(2.4,U,2.4),D),T,U/2,L,.4),x(new ie(new Fn(2.4,2,4),t(e,{color:11102524})),T,U+1.4,L,.4+Math.PI/4))})}{let D=[];p.o.forEach(([T,L,B])=>{for(let V=0;V<(e?7:16);V++)D.push([T+(c()-.5)*B*2,L+(c()-.5)*B*1.4])}),f(new Fn(1.15,.6,8).translate(0,1.5,0),t(e,{roughness:.8}),D,(T,L,B)=>{g.position.set(T[0]-Wn,0,T[1]-Xn),g.rotation.set(0,c()*6,0),g.scale.setScalar(.9+c()*.4),B.setColorAt(L,m.set(["#e8453c","#ffc42e","#2fa8d8","#ffffff","#f2792b","#3fae6a"][L%6]))})}{let D=t(e,{color:13120812,roughness:.7,emissive:16726560,emissiveIntensity:0}),T=[],L=new Fn(2,1.3,8);n.push([D,"emissiveIntensity",0,.75]);let B=p.kn.lhk;for(let V=0;V+1<B.length;V+=2){let U=B[V],$=B[V+1],O=(U[4]+$[4])/2*Math.PI/180,W=Math.cos(O),Q=Math.sin(O),j=(U[0]+$[0])/2,et=(U[1]+$[1])/2,X=Math.hypot(U[0]-$[0],U[1]-$[1])/2-2.6;for(let tt of[-.3,.05,.36]){let ht=j+tt*U[2]*W,ft=et+tt*U[2]*Q;x(new ie(L,D),ht,3.1,ft),x(new ie(new Ye(1.3,1.4,2.5,8),w),ht,1.25,ft)}for(let tt=-U[2]/2+3;tt<U[2]/2-2;tt+=4)for(let ht=-X;ht<=X;ht+=1.3)T.push([j+tt*W-ht*Q,et+tt*Q+ht*W,4.3+Math.abs(ht)/X*.7])}f(new us(.34,6,5),D,T,(V,U,$)=>{g.position.set(V[0]-Wn,V[2],V[1]-Xn),g.rotation.set(0,0,0),g.scale.set(1,1.2,1),$.setColorAt(U,m.set("#ffffff"))})}{let[D,T]=p.cot,L=t(e,{color:15326400,roughness:.5,emissive:16757575,emissiveIntensity:0}),B=t(e,{color:14066492,roughness:.35,metalness:.5,emissive:16757575,emissiveIntensity:0});n.push([L,"emissiveIntensity",0,.55],[B,"emissiveIntensity",0,1]),x(new ie(new Ye(3.6,4.4,1.6,8),L),D,.8,T),x(new ie(new Ye(.85,1.5,13.4,8),L),D,8.2,T);for(let V of[4,8,12])x(new ie(new Ye(1.75,1.75,.35,8),B),D,V,T);x(new ie(new Ye(1.9,.8,1.5,8),B),D,15.4,T),x(new ie(new Fn(.5,2.6,6),B),D,17.4,T)}{let[D,T]=p.ktq,L=t(e,{color:9425884,roughness:.15,metalness:.3,emissive:5883864,emissiveIntensity:0}),B=t(e,{color:14707260,roughness:.6,side:Qe,emissive:16742970,emissiveIntensity:0});n.push([L,"emissiveIntensity",0,.7],[B,"emissiveIntensity",0,.5]),x(new ie(new Ye(3.4,3.4,2,12),L),D,1,T),x(new ie(new Fn(4.4,1.6,12,1,!0),B),D,2.9,T);let[V,U]=p.dong,$=t(e,{color:11818298,roughness:.8,emissive:16751178,emissiveIntensity:0}),O=t(e,{color:15918799,roughness:.7,emissive:16760938,emissiveIntensity:0});n.push([$,"emissiveIntensity",0,.28],[O,"emissiveIntensity",0,.6]),x(new ie(new Mn(3.6,17,3.6),$),V,8.5,U,.4),x(new ie(new Mn(4.2,4,4.2),O),V,19,U,.4),x(new ie(new Mn(4.8,.6,4.8),O),V,21.2,U,.4),x(new ie(new Fn(3,6,4),t(e,{color:4161394,roughness:.7})),V,24.5,U,.4+Math.PI/4)}{let D=p.bl.find(et=>et[1]==="mall")[3],T=10,L=D.reduce((et,X)=>[et[0]+X[0]/4,et[1]+X[1]/4],[0,0]);D.forEach((et,X)=>{let tt=D[(X+1)%4],ht=Math.hypot(tt[0]-et[0],tt[1]-et[1]),ft=Math.atan2(tt[1]-et[1],tt[0]-et[0]);for(let rt of[2.3,4.7])v((et[0]+tt[0])/2,(et[1]+tt[1])/2,ft,ht+.5,.7,rt,rt+.28,"#c9b28a");for(let rt=5;rt<ht-3;rt+=5)v(et[0]+(tt[0]-et[0])*rt/ht,et[1]+(tt[1]-et[1])*rt/ht,ft,.5,.6,0,7.1,"#e6dccb")});let B=Math.atan2(D[1][1]-D[0][1],D[1][0]-D[0][0]),V=Math.cos(B),U=Math.sin(B),$=(et,X)=>[L[0]+et*V-X*U,L[1]+et*U+X*V];for(let[et,X,tt,ht]of[[-20,21,16,4],[0,21,16,4],[20,21,16,4],[-20,-21,16,4],[20,-21,16,4]]){let ft=$(et,X);v(ft[0],ft[1],B,tt,ht,T,T+.8,"#9fc9d2","#bfe3ea")}for(let et=0;et<16;et++){let X=$(-29+et%8*8.2,et<8?-28.5:28.5);v(X[0],X[1],B,3,2.2,T,T+1.2,"#c4c8c9","#d6d9d9")}let O=t(e,{color:8830155,roughness:.12,metalness:.35,emissive:16765578,emissiveIntensity:0});n.push([O,"emissiveIntensity",0,.8]),x(new ie(new Ye(7.5,7.5,11,28),O),D[1][0]-2,5.5,D[1][1]+2),x(new ie(new Ye(8.2,8.2,.5,28),t(e,{color:15986144})),D[1][0]-2,11.2,D[1][1]+2);let[W,Q]=h(512,96);Q.fillStyle="#b3202a",Q.fillRect(0,0,512,96),Q.fillStyle="#fff",Q.font='700 58px "Be Vietnam Pro", Arial, sans-serif',Q.textAlign="center",Q.textBaseline="middle",Q.fillText("VINCOM MEGA MALL",256,51,480);let j=new En({map:l(W)});[[2,3],[1,2],[0,1]].forEach(([et,X])=>{let tt=D[et],ht=D[X],ft=Math.hypot(ht[0]-tt[0],ht[1]-tt[1]),rt=(tt[0]+ht[0])/2,Vt=(tt[1]+ht[1])/2,nt=rt-L[0],H=Vt-L[1],st=Math.hypot(nt,H),_t=new ie(new An(17,2.5),j);_t.position.set(rt+nt/st*.7-Wn,5.95,Vt+H/st*.7-Xn),_t.rotation.y=Math.atan2(nt,H),i.add(_t)})}{let[D,T]=p.kd,L=Math.atan2(T[1]-D[1],T[0]-D[0]);for(let B of[D,T])for(let V of[-6.4,6.4])v(B[0]-Math.sin(L)*V,B[1]+Math.cos(L)*V,L,1.6,1.6,0,6.4,"#eadfc8","#c9a24a")}{let D=[];(p.lang||[]).forEach(L=>{let B=L.map(j=>j[0]),V=L.map(j=>j[1]),U=Math.min(...B),$=Math.max(...B),O=Math.min(...V),W=Math.max(...V),Q=($-U)*(W-O)/(e?90:42);for(let j=0;j<Q;j++){let et=U+c()*($-U),X=O+c()*(W-O),tt=L,ht=!1;for(let ft=0,rt=tt.length-1;ft<tt.length;rt=ft++)tt[ft][1]>X!=tt[rt][1]>X&&et<(tt[rt][0]-tt[ft][0])*(X-tt[ft][1])/(tt[rt][1]-tt[ft][1])+tt[ft][0]&&(ht=!ht);ht&&D.push([et,X,c()<.6?.25:1.8])}});let T=new Tn(new Mn(1,1,1).translate(0,.5,0),new dn,D.length);D.forEach((L,B)=>{g.position.set(L[0]-Wn,0,L[1]-Xn),g.rotation.set(0,L[2]+c()*.3,0),g.scale.set(2.6+c()*2.2,2+c()*2.6,2+c()*1.4),g.updateMatrix(),T.setMatrixAt(B,g.matrix),T.setColorAt(B,m.set(["#c6bda9","#b5ab98","#a5695a","#cfc6b6","#98a0a4","#b08a74","#8b5d50"][c()*7|0]))}),T.castShadow=T.receiveShadow=!0,i.add(T)}let G=new ie(S.build(),t(e,{vertexColors:!0,roughness:.8}));G.castShadow=G.receiveShadow=!0,i.add(G)},xq:{tam:[600,660],vanh:[640,470],mep:()=>!1,out:i=>{let t=[[-1448,804],[-696,711],[18,520]],e=[[832,269],[900,218],[975,145],[1093,39],[1196,-54]];return[[14,[[-3266,-3622],[-1295,-2382],[-752,-2152],[358,-1302],[700,-777],[924,-601],[957,-559],[1017,-428],[1207,-31],[1287,122],[1634,498],[2145,828],[3160,1274],[4634,1978]]],[16,i(t,2600)],[16,e],[11,[[534,420],[505,350],[452,222],[330,-72],[300,-160]]],[8,[[1156,960],[1320,1010],[1900,1180],[3600,1500]]]]},river:[[-4700,-4300],[-3568,-3041],[-2939,-1873],[-2222,-1335],[-1640,-796],[-2313,372],[-2582,998],[-2300,2200],[-2041,3779],[-1900,5200]],canal:[[-1916,-292],[-1420,-295],[-1302,-276],[-1176,-212],[-1053,-155],[-917,-136],[-848,-130],[-715,-151],[-574,-178],[-444,-202],[-320,-242],[-255,-270],[-181,-262],[-159,-194],[-130,-148],[7,-167],[80,-152],[216,-149],[285,-146],[354,-132],[425,-116],[493,-105],[558,-107],[615,-141],[680,-167],[747,-142],[805,-97],[855,-48],[905,-3],[960,47],[1007,98],[1044,157],[1138,258],[1239,354],[1322,470],[1353,606],[1389,735],[1456,851],[1529,962],[1684,1228],[2100,1900],[3e3,3400]],lanes:[[[-775,443],[-696,711],[-563,1053],[-300,1900],[-200,3600]],[[-1260,-418],[-1100,300],[-900,760]],[[1040,742],[1300,700],[1574,508]],[[345,1090],[420,1500],[380,2300],[700,3600]],[[880,1098],[1050,1400],[1600,1900]]],lang:[[-110,640,120],[-60,860,125],[40,1010,120],[-250,760,130],[180,1180,120],[420,1230,120],[700,1230,125],[960,1190,120],[1180,1110,105],[1130,760,110],[1160,560,110],[1080,420,95],[1030,300,90],[1300,880,120],[-130,380,110],[-260,520,110],[1290,640,100],[1180,180,100]],thua:(i,t)=>i>-300&&i<1100&&t>-500&&t<480,ecoCum:[[-250,-170,6],[-120,-250,5],[40,-190,6],[170,-80,6],[250,60,5],[120,110,5],[-40,20,5],[-190,60,5],[60,230,5],[200,240,4],[-120,210,4]],den:[-260,900,90,380],quang:[[Ih[0]-200,Ih[1],1150,160],[-1900,-2200,3e3,460]],cum:nd,tranh:(i,t)=>Ch.some(e=>K1(e,i,t)),ve({g:i,k:t,X:e,Y:n,P:s,det:r}){let a=(o,l)=>{s(o,1),i.fillStyle=l,i.fill()};Ch.forEach(o=>a(o,"#8f9484")),id.forEach(o=>a(o,"#4f97a5")),r&&Yl.forEach(([o,l,h,c,p])=>{i.save(),i.translate(e(o),n(l)),i.rotate(p*Math.PI/180),i.fillStyle="#c9c2b2",i.fillRect(-(h/2+1.2)*t,-(c/2+1.2)*t,(h+2.4)*t,(c+2.4)*t),i.restore()})},veDem({g:i,k:t,X:e,Y:n,rnd:s,pick:r}){Yl.forEach(([a,o,l,h,c])=>{let p=c*Math.PI/180,u=Math.cos(p),f=Math.sin(p);for(let d=-l/2;d<l/2;d+=5)for(let M of[-6,6])s()<.45||(i.globalAlpha=.4+s()*.5,i.fillStyle=r(["#ffca7a","#ffb65c","#ffe2b0"]),i.fillRect(e(a+d*u-M*f),n(o+d*f+M*u),Math.max(1,1.5*t),Math.max(1,1.5*t)))}),i.globalAlpha=1},them({S:i,night:t,low:e,rnd:n,o3:s,cT:r}){let a=Yl,o=new Mn(1,1,1).translate(0,.5,0),l=o.attributes.normal,h=[];for(let u=0;u<l.count;u++){let f=l.getY(u)>.5?[.42,.44,.47]:[.95,.92,.86];h.push(...f)}o.setAttribute("color",new Me(h,3));let c=new dn({vertexColors:!0,emissive:16754784,emissiveIntensity:0});t.push([c,"emissiveIntensity",0,.03]);let p=new Tn(o,c,a.length);a.forEach(([u,f,d,M,g],m)=>{s.position.set(u-Wn,-.6,f-Xn),s.rotation.set(0,-g*Math.PI/180,0),s.scale.set(d,5.6+n()*.8,M),s.updateMatrix(),p.setMatrixAt(m,s.matrix),p.setColorAt(m,r.set(["#ffffff","#fbf3e6","#f4eadc","#eef0f0"][n()*4|0]))}),p.castShadow=!e,i.add(p)}},TYPES:{a:"m\u1ECDi lo\u1EA1i",0:"Studio",1:"1PN v\xE0 1PN+1",2:"2PN v\xE0 2PN+1",3:"3PN tr\u1EDF l\xEAn",lk:"li\u1EC1n k\u1EC1",sh:"shophouse",bt:"bi\u1EC7t th\u1EF1"},HANG:[["a","M\u1ECDi lo\u1EA1i"],["0","Studio"],["1","1PN, 1PN+1"],["2","2PN, 2PN+1"],["3","3PN tr\u1EDF l\xEAn"]],HANGTT:[["lk","Li\u1EC1n k\u1EC1"],["sh","Shophouse"],["bt","Bi\u1EC7t th\u1EF1"]],gia:"gi\xE1 rao",dv:"n\u01A1i",khu2:!0,chung:()=>"c\u1EA3 d\u1EF1 \xE1n",chuEco:"C\u0103n t\u1EA7ng cao \u1EDF m\u1EB7t t\xE2y v\xE0 t\xE2y b\u1EAFc c\xF3 th\u1EC3 nh\xECn xa sang Ecopark, c\xE1ch kho\u1EA3ng 4\u20135,5 km, \u0111\u1EB9p nh\u1EA5t l\xFAc l\xEAn \u0111\xE8n. Tr\u01B0\u1EDBc m\u1EB7t l\xE0 khu th\u1EA5p t\u1EA7ng v\xE0 cao t\u1ED1c n\xEAn t\u1EA7m nh\xECn tho\xE1ng, \u0111\u1ED5i l\u1EA1i m\u1EB7t t\xE2y h\u1EE9ng n\u1EAFng chi\u1EC1u.",ten:(i,t)=>i.replace("LUMI\xC8RE ","").replace(/^The /,"").replace("Masteri ","").replace(" Square",t?"":" Square"),bong:[640,500],gh:[590,460],toaEco:"TR-N3",nha:(i,t)=>i?[1500,[560,640],[.16,.62,.76]]:[t>1.6?930:990,[610,650],[-.16,.47,.86]],tam:{am:[[590,640],[620,650]],nk:[[600,640],[600,640]]},goc:{song:[[905,800,112],[806,566,6]],ngoc:[[1040,965,105],[890,790,2]],empire:[[552,905,92],[430,690,6]],kinhdo:[[662,842,30],[556,600,6]],venice:[[520,560,88],[660,345,4]]},land:["royal-wave","vincom","ho-ngoc-trai","the-venice","k-town"],nkz:{ep:"tr"},marks:i=>[["Ecopark, c\xE1ch 4\u20135,5 km",i[0],i[1],74,2],["Royal Wave Park",821,600,22,1],["H\u1ED3 Ng\u1ECDc Trai",800,850,3,1],["Empire Park",441,690,3,1],["Silk Park",166,655,3],["The Venice",690,320,9,1],["Vincom Mega Mall",506,478,12,1],["Vinschool",200,545,9],["Vinmec",1055,954,14],["\u0110\u1EA1i l\u1ED9 Kinh \u0110\xF4 \xC1nh S\xE1ng",560,612,3,1],["V\xE0nh \u0111ai 3.5",268,470,3,2],["Cao t\u1ED1c H\xE0 N\u1ED9i \u2013 H\u1EA3i Ph\xF2ng",150,676,3,2],["\u0110\u1EA1i l\u1ED9 San H\xF4",617,610],["\u0110\u01B0\u1EDDng \u0110\u1EA1i D\u01B0\u01A1ng",560,846],["\u0110\u01B0\u1EDDng Bi\u1EC3n Xanh",333,602],["Ocean Park 3",470,170,8,1]],matnha:(i,t)=>Ah(t),khoinha(i,t,e){let n=t.env,s=i.z,[r,a]=Rh(s,[...n.kn[s]||[],...s==="san-ho"?n.kn["pho-bien"]||[]:[]],e,s==="ngoc-trai"?n.nt:null),[o,l]=ed(n.ranh[s]);return[r,a,7.5,[],o,l]}};var[Ji,Ki]=me.O,Q1=1.45,hn=me.xq,ni=me.eco,Ir=11,pe=()=>(Ir=Ir*16807%2147483647)/2147483647,vs=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Bs=i=>{let t=new Ai(i);return t.colorSpace=gn,t.anisotropy=8,t},Fi=i=>i[pe()*i.length|0];async function ad(i,t,e,n,s,r,a,o,l){let p=hn.tam,u=(gt,N)=>{let Ot=gt.length,At=gt[0],Ft=gt[Math.min(3,Ot-1)],pt=gt[Ot-1],$t=gt[Math.max(0,Ot-4)],xt=(bt,I)=>{let b=bt[0]-I[0],K=bt[1]-I[1],St=Math.hypot(b,K);return[bt[0]+b/St*N,bt[1]+K/St*N]};return[xt(At,Ft),...gt,xt(pt,$t)]},f=u(s,5200),d=hn.mep,M=hn.out?hn.out(u):r.filter(gt=>gt[0]>=6&&(d(gt[1][0])||d(gt[1][gt[1].length-1]))).map(([gt,N])=>[gt,u(N,2600)]),{river:g,canal:m,lanes:y,thua:x=(gt,N)=>gt>p[0]+200&&N>p[1]}=hn,S=[],R=(gt,N,Ot)=>{a(o,gt,N)||Math.hypot(gt-ni[0],(N-ni[1])*1.3)<430||S.push([gt,N,Ot,pe()*3])};hn.lang.forEach(gt=>R(...gt));for(let gt=0;gt<260;gt++){let N=pe()*6.283,Ot=900+pe()*3500,At=p[0]+Math.cos(N)*Ot,Ft=p[1]+Math.sin(N)*Ot;x(At,Ft)&&pe()<.45||R(At,Ft,90+pe()*190*(At<p[0]?1.35:1))}let v=["#97917f","#8a6354","#7f8280","#a39d8d","#737d82","#956f60","#aaa493"],_=(gt,N,Ot)=>{let At=gt/(N*2),Ft=p[0]-N,pt=p[1]-N,[$t,xt]=vs(gt,gt),bt=wt=>(wt-Ft)*At,I=wt=>(wt-pt)*At,b=(wt,ot)=>{xt.beginPath(),wt.forEach((lt,Nt)=>xt[Nt?"lineTo":"moveTo"](bt(lt[0]),I(lt[1]))),ot&&xt.closePath()},K=(wt,ot,lt)=>wt+lt>Ft&&wt-lt<Ft+2*N&&ot+lt>pt&&ot-lt<pt+2*N;xt.fillStyle="#73834f",xt.fillRect(0,0,gt,gt),xt.lineCap=xt.lineJoin="round",Ir=23;let St=Ot?62:190,yt=["#7f8d56","#8d9560","#6c7f49","#9a9a69","#5f7443","#87935a","#a19c72"];for(let wt=pt-St;wt<pt+2*N+St;wt+=St)for(let ot=Ft-St;ot<Ft+2*N+St;ot+=St*1.25){let lt=ot+pe()*St*.4,Nt=wt+pe()*St*.4,Wt=Math.sin(lt*.0017+Nt*.0011)*1.2+(pe()-.5)*.25;xt.save(),xt.translate(bt(lt),I(Nt)),xt.rotate(Wt);let z=St*(1+pe()*.5)*At,mt=St*(.8+pe()*.4)*At,Rt=2+(pe()*4|0),Ut=Fi(yt);for(let Bt=0;Bt<Rt;Bt++)xt.globalAlpha=.55+pe()*.35,xt.fillStyle=pe()<.55?Ut:Fi(yt),xt.fillRect(-z/2,-mt/2+mt*Bt/Rt,z,mt/Rt-(Ot?.8:.4));xt.restore()}xt.globalAlpha=1,[[g,270,"#8f8b72"],[g,225,"#8a7f66"],[m,34,"#71805a"],[m,22,"#5f7a74"]].forEach(([wt,ot,lt])=>{b(wt),xt.strokeStyle=lt,xt.lineWidth=ot*At,xt.stroke()});{let[wt,ot]=ni;xt.save(),xt.translate(bt(wt),I(ot)),xt.scale(1,.8);let lt=xt.createRadialGradient(0,0,60*At,0,0,420*At);lt.addColorStop(0,"#5a7646"),lt.addColorStop(.75,"rgba(96,122,74,.85)"),lt.addColorStop(1,"rgba(96,122,74,0)"),xt.fillStyle=lt,xt.beginPath(),xt.arc(0,0,420*At,0,7),xt.fill(),xt.restore(),[[-120,30,90,34],[90,-60,70,26],[140,110,100,30]].forEach(([Nt,Wt,z,mt])=>{xt.fillStyle="#50828a",xt.beginPath(),xt.ellipse(bt(wt+Nt),I(ot+Wt),z*At,mt*At,.3,0,7),xt.fill()})}S.forEach(([wt,ot,lt])=>{if(!K(wt,ot,lt*1.4))return;for(let z=0;z<5;z++)xt.globalAlpha=.5,xt.fillStyle=Fi(["#5b6d43","#66754b","#7c7f60"]),xt.beginPath(),xt.ellipse(bt(wt+(pe()-.5)*lt),I(ot+(pe()-.5)*lt*.8),lt*(.5+pe()*.3)*At,lt*(.4+pe()*.3)*At,pe()*3,0,7),xt.fill();xt.globalAlpha=1;let Nt=lt*lt/(Ot?40:420),Wt=Ot?1:2.8;for(let z=0;z<Nt;z++){let mt=pe()*6.283,Rt=Math.sqrt(pe())*lt*(.8+.25*Math.sin(mt*3+wt)),Ut=Math.sin(mt)>0?.3:1.2;xt.save(),xt.translate(bt(wt+Math.cos(mt)*Rt),I(ot+Math.sin(mt)*Rt*.82)),xt.rotate(Ut),xt.fillStyle=Fi(v),xt.fillRect(-2.4*Wt*At,-1.5*Wt*At,4.8*Wt*At,3*Wt*At),xt.restore(),z%3===0&&(xt.fillStyle="#4c613a",xt.beginPath(),xt.arc(bt(wt+Math.cos(mt+.4)*Rt),I(ot+Math.sin(mt+.4)*Rt*.8),2.2*Wt*At,0,7),xt.fill())}});let Pt=(wt,ot,lt)=>{b(wt),xt.strokeStyle=lt,xt.lineWidth=Math.max(Ot?.8:.9,ot*At),xt.stroke()};return y.forEach(wt=>{Pt(wt,11,"#8f8f7c"),Pt(wt,7,"#85857f")}),M.forEach(([wt,ot])=>{Pt(ot,wt+4,"#a5a290"),Pt(ot,wt,"#75787a")}),hn.ve&&hn.ve({g:xt,k:At,X:bt,Y:I,P:b,ln:Pt,det:Ot,rnd:pe,pick:Fi}),Pt(f,24,"#8a8f72"),Pt(f,17,"#74787a"),Pt(f,1.6,"#a9ada6"),$t},w=(gt,N)=>{let Ot=gt/(N*2),At=p[0]-N,Ft=p[1]-N,[pt,$t]=vs(gt,gt),xt=b=>(b-At)*Ot,bt=b=>(b-Ft)*Ot;Ir=41,$t.fillStyle="#000",$t.fillRect(0,0,gt,gt),$t.lineCap="round";let I=(b,K,St)=>{$t.beginPath(),b.forEach((yt,Pt)=>$t[Pt?"lineTo":"moveTo"](xt(yt[0]),bt(yt[1]))),$t.strokeStyle=St,$t.lineWidth=Math.max(1,K*Ot),$t.shadowColor="#ff9a3c",$t.shadowBlur=16*Ot,$t.stroke()};return y.forEach(b=>I(b,5,"#6e4a22")),M.forEach(([b,K])=>I(K,b*.7,"#8f5e28")),I(f,13,"#a96a2c"),$t.shadowBlur=0,hn.veDem&&hn.veDem({g:$t,k:Ot,X:xt,Y:bt,rnd:pe,pick:Fi}),S.forEach(([b,K,St])=>{for(let yt=0;yt<St*St/150;yt++){let Pt=pe()*6.283,wt=Math.sqrt(pe())*St;$t.globalAlpha=.35+pe()*.65,$t.fillStyle=Fi(["#ffca7a","#ffb65c","#fff0cf","#cfe0ff"]);let ot=Math.max(1,(1+pe()*1.6)*Ot);$t.fillRect(xt(b+Math.cos(Pt)*wt),bt(K+Math.sin(Pt)*wt*.82),ot,ot)}}),$t.globalAlpha=1,pt},k=async(gt,N,Ot,At,Ft)=>{let pt=_(gt,N,Ot);await l();let $t=w(Ft,N);await l();let xt=new dn({map:Bs(pt),emissive:16777215,emissiveMap:Bs($t),emissiveIntensity:0});n.push([xt,"emissiveIntensity",0,.85]);let bt=new ie(new An(N*2,N*2),xt);return bt.rotation.x=-Math.PI/2,bt.position.set(p[0]-Ji,At,p[1]-Ki),bt.renderOrder=Ot?-.5:-1,i.add(bt),xt};await k(e?1024:2048,4600,0,-2.2,e?1024:2048);{let gt=await k(e?2048:3072,1350,1,-.7,e?1024:2048),[N,Ot]=vs(128,128);Ot.fillStyle="#000",Ot.fillRect(0,0,128,128),Ot.filter="blur(7px)",Ot.fillStyle="#fff",Ot.fillRect(16,16,96,96),gt.alphaMap=new Ai(N),gt.transparent=!0,gt.depthWrite=!1}let C=new on,G=new re,D=(gt,N)=>!a(o,gt,N)&&!(hn.tranh&&hn.tranh(gt,N)),T=(gt,N,Ot)=>f.some((At,Ft)=>{let pt=f[Ft+1];if(!pt)return!1;let $t=pt[0]-At[0],xt=pt[1]-At[1],bt=Math.max(0,Math.min(1,((gt-At[0])*$t+(N-At[1])*xt)/($t*$t+xt*xt)));return Math.hypot(At[0]+$t*bt-gt,At[1]+xt*bt-N)<Ot})||M.some(([At,Ft])=>Ft.some((pt,$t)=>{let xt=Ft[$t+1];if(!xt)return!1;let bt=xt[0]-pt[0],I=xt[1]-pt[1],b=Math.max(0,Math.min(1,((gt-pt[0])*bt+(N-pt[1])*I)/(bt*bt+I*I)));return Math.hypot(pt[0]+bt*b-gt,pt[1]+I*b-N)<Ot}));Ir=77;let L=[],B=[];S.slice(0,hn.lang.length).forEach(([gt,N,Ot])=>{let At=Ot*Ot/(e?260:95);for(let Ft=0;Ft<At;Ft++){let pt=pe()*6.283,$t=Math.sqrt(pe())*Ot*(.8+.25*Math.sin(pt*3+gt)),xt=gt+Math.cos(pt)*$t,bt=N+Math.sin(pt)*$t*.82;D(xt,bt)&&!T(xt,bt,19)&&(Ft%3?L:B).push([xt,bt,Math.sin(pt)>0?.3:1.2])}});for(let gt=0;gt<(e?420:1700);gt++){let N=pe()*6.283,Ot=1+pe()*.5,At=p[0]+Math.cos(N)*hn.vanh[0]*Ot,Ft=p[1]+Math.sin(N)*hn.vanh[1]*Ot;if(D(At,Ft)&&!T(At,Ft,14))for(let pt=0;pt<3;pt++)B.push([At+(pe()-.5)*26,Ft+(pe()-.5)*20,0])}let V=new Mn(1,1,1).translate(0,.5,0),U=new Tn(V,new dn,L.length);L.forEach(([gt,N,Ot],At)=>{C.position.set(gt-Ji,-.7,N-Ki),C.rotation.set(0,-Ot,0),C.scale.set(4+pe()*3,2.4+pe()*3.6,3+pe()*1.6),C.updateMatrix(),U.setMatrixAt(At,C.matrix),U.setColorAt(At,G.set(Fi(["#bdb5a5","#aea797","#9c7463","#c6bfb0","#94979a","#ab9a81"])))}),i.add(U);let $=new Tn(new Ri(1,0),new dn,B.length);B.forEach(([gt,N],Ot)=>{let At=1.7+pe()*1.9;C.position.set(gt-Ji,At*.35,N-Ki),C.rotation.set(0,pe()*6,0),C.scale.set(At,At*.85,At),C.updateMatrix(),$.setMatrixAt(Ot,C.matrix),$.setColorAt(Ot,G.setHSL(.2+pe()*.08,.24+pe()*.12,.2+pe()*.1))}),i.add($),Ir=5;let O=[];(hn.ecoCum||[[-210,-70,6],[-120,60,5],[-30,-90,6],[40,40,5],[130,-50,5],[200,70,5],[-10,150,4],[-190,160,3]]).forEach(([gt,N,Ot])=>{let At=20+pe()*17,Ft=pe()*1.5;for(let pt=0;pt<Ot;pt++)O.push([ni[0]+gt+Math.cos(Ft)*(pt-Ot/2)*21+(pe()-.5)*12,ni[1]+N+Math.sin(Ft)*(pt-Ot/2)*21+(pe()-.5)*12,Math.max(16,Math.min(41,At+(pe()-.5)*13))*Q1,Ft+(pe()<.4?1.57:0)])}),(hn.cum||[]).forEach(gt=>O.push(gt));let[Q,j]=vs(64,128),[et,X]=vs(64,128);j.fillStyle="#bdb6aa",j.fillRect(0,0,64,128),X.fillStyle="#3d2a17",X.fillRect(0,0,64,128);for(let gt=0;gt<32;gt++)for(let N=0;N<10;N++)j.fillStyle=N%5===2?"#a39a8c":"#6f7d86",j.fillRect(N*6.4+1,gt*4+1,4,2.2),pe()<.5&&(X.fillStyle=Fi(["#ffb14a","#ff9e35","#ffc56e","#d98428","#ffd9a0"]),X.fillRect(N*6.4+1,gt*4+1,4,2));let tt=new dn({map:Bs(Q),emissive:16777215,emissiveMap:Bs(et),emissiveIntensity:0}),ht=new Tn(V,tt,O.length);n.push([tt,"emissiveIntensity",0,1.1]),n.push([tt.color,"r",1,.62],[tt.color,"g",1,.6],[tt.color,"b",1,.74]),O.forEach(([gt,N,Ot,At],Ft)=>{C.position.set(gt-Ji,-2,N-Ki),C.rotation.set(0,-At,0),C.scale.set(17,Ot,9.5),C.updateMatrix(),ht.setMatrixAt(Ft,C.matrix)}),i.add(ht);let[ft,rt]=vs(128,64),Vt=rt.createRadialGradient(64,64,0,64,64,64);[[0,"rgba(255,190,110,.8)"],[.5,"rgba(255,150,80,.25)"],[1,"rgba(255,130,70,0)"]].forEach(gt=>Vt.addColorStop(...gt)),rt.fillStyle=Vt,rt.fillRect(0,0,128,64);let nt=new En({map:Bs(ft),transparent:!0,opacity:0,depthWrite:!1,blending:Ii,fog:!1});n.push([nt,"opacity",0,.5]),(hn.quang||[[ni[0],ni[1]+260,1e3,150],[-2300,-500,2600,420]]).forEach(([gt,N,Ot,At])=>{let Ft=new ie(new An(Ot,At),nt);Ft.position.set(gt-Ji,At/2-12,N-Ki),Ft.lookAt(0,At/2-12,0),Ft.renderOrder=1,i.add(Ft)});let H=[],[st,_t,vt,kt]=hn.den||[ni[0]-520,1040,1010,560],Ht=(gt,N,Ot)=>{let At=0;for(let Ft=1;Ft<gt.length;Ft++){let pt=gt[Ft-1],$t=gt[Ft],xt=Math.hypot($t[0]-pt[0],$t[1]-pt[1]);for(At+=xt;At>=N;At-=N){let bt=1-(At-N)/xt,I=pt[0]+($t[0]-pt[0])*bt,b=pt[1]+($t[1]-pt[1])*bt;Math.hypot(I-p[0],b-p[1])<3300&&!a(o,I,b)&&H.push(I-Ji,Ot,b-Ki)}}};Ht(f,e?34:20,4),y.forEach(gt=>Ht(gt,e?60:34,3)),S.forEach(([gt,N,Ot])=>{for(let At=0;At<(e?5:12);At++){let Ft=pe()*6.283,pt=pe()*Ot;H.push(gt+Math.cos(Ft)*pt-Ji,3,N+Math.sin(Ft)*pt-Ki)}});for(let gt=0;gt<170;gt++)H.push(ni[0]+(pe()-.5)*640-Ji,2+pe()*3,ni[1]-190+pe()*380-Ki);for(let gt=0;gt<(e?90:170);gt++)H.push(st+pe()*_t-Ji,2.5,vt+pe()*kt-Ki);let[he,jt]=vs(32,32),ve=jt.createRadialGradient(16,16,0,16,16,16);[[0,"rgba(255,236,196,1)"],[.25,"rgba(255,200,120,.7)"],[1,"rgba(255,150,60,0)"]].forEach(gt=>ve.addColorStop(...gt)),jt.fillStyle=ve,jt.fillRect(0,0,32,32);let Se=new je;Se.setAttribute("position",new Me(H,3));let we=new hs({map:Bs(he),size:e?30:24,transparent:!0,opacity:0,depthWrite:!1,blending:Ii,fog:!0});n.push([we,"opacity",0,.8]);let le=new Rs(Se,we);le.renderOrder=6,le.frustumCulled=!1,i.add(le),hn.them&&hn.them({S:i,night:n,low:e,rnd:pe,o3:C,cT:G,box:V,em:tt,tex:Bs,mkc:vs,pick:Fi})}var[pn,mn]=me.O,ts=1.45,$l=8.2,[ji,Qi,qn,li]=me.R,od=7,fe=()=>(od=od*16807%2147483647)/2147483647,ii=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Bn=(i,t,e=!0)=>{let n=new Ai(i);return t&&(n.wrapS=n.wrapT=Wi),e&&(n.colorSpace=gn),n.anisotropy=8,n},Pr=me.STYLE,zs=me.SITE,cn=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a,o){let l=this.p.length/3;for(let h of[t,e,n,s])this.p.push(...h);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(...o);this.u.push(...a),this.i.push(l,l+1,l+2,l,l+2,l+3)}ring(t,e,n,s=[1,1,1],r=12.8,a=8*ts,o){let l=0;t.forEach((h,c)=>{let p=t[(c+1)%t.length];l+=h[0]*p[1]-p[0]*h[1]}),l>0&&(t=[...t].reverse()),t.forEach((h,c)=>{let p=t[(c+1)%t.length],u=p[0]-h[0],f=p[1]-h[1],d=Math.hypot(u,f);if(d<.01)return;let M=Math.max(.25,Math.round(d/r*4)/4);if(this.quad([h[0],e,h[1]],[p[0],e,p[1]],[p[0],n,p[1]],[h[0],n,h[1]],[-f/d,0,u/d],[0,e/a,M,e/a,M,n/a,0,n/a],s),o){let g=this.c.length,m=y=>.5+.5*Math.min(1,y/22);[e,e,n,n].forEach((y,x)=>{for(let S=0;S<3;S++)this.c[g-12+x*3+S]*=m(y)})}})}cap(t,e,n=[1,1,1]){let s=0;t.forEach((a,o)=>{let l=t[(o+1)%t.length];s+=a[0]*l[1]-l[0]*a[1]}),s>0&&(t=[...t].reverse());let r=this.p.length/3;t.forEach(a=>{this.p.push(a[0],e,a[1]),this.n.push(0,1,0),this.c.push(...n),this.u.push(0,0)});for(let a=1;a<t.length-1;a++)this.i.push(r,r+a,r+a+1)}build(){let t=new je;return t.setAttribute("position",new Me(this.p,3)),t.setAttribute("normal",new Me(this.n,3)),t.setAttribute("uv",new Me(this.u,2)),t.setAttribute("color",new Me(this.c,3)),t.setIndex(this.i),t}},oi=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Cn=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e),o=n/2,l=s/2;return[[-o,l],[o,l],[o,-l],[-o,-l]].map(([h,c])=>[i+h*r-c*a,t+h*a+c*r])},Ie=i=>{let t=new re(i);return[t.r,t.g,t.b]},In=(i,t,e,n,s,r,a,o,l,h,c)=>{let p=Cn(e,n,s,r,a);i!==t&&l>24?(i.ring(p,o,23.2,h,void 0,void 0,1),i.ring(p,23.2,l,h)):i.ring(p,o,l,h),t.cap(p,l,c||h)},ld=()=>{let i=new cn,t=[1,1,1],e=[.8,.8,.8];return i.quad([-.5,0,1],[.5,0,1],[.5,.42,1],[-.5,.42,1],[0,0,1],new Array(8).fill(0),t),i.quad([-.5,.42,1],[.5,.42,1],[.5,.42,0],[-.5,.42,0],[0,1,0],new Array(8).fill(0),e),i.quad([-.5,0,0],[-.5,0,1],[-.5,.42,1],[-.5,.42,0],[-1,0,0],new Array(8).fill(0),e),i.quad([.5,0,1],[.5,0,0],[.5,.42,0],[.5,.42,1],[1,0,0],new Array(8).fill(0),e),i.build()};function Dh([i,t,e,n],s,r){let h=S=>{let R=ii(512*S,512*S);return R[1].scale(S,S),R},c=r?1:2,[p,u]=h(2),[f,d]=h(c),[M,g]=h(c),[m,y]=h(c);u.fillStyle=i,u.fillRect(0,0,512,512),d.fillStyle="#00e800",d.fillRect(0,0,512,512),g.fillStyle="#2b1905",g.fillRect(0,0,512,512),y.fillStyle="#05070d",y.fillRect(0,0,512,512);let x=(S,R,v,_)=>{let w=u.createLinearGradient(S,R,S+v,R+_);w.addColorStop(0,e),w.addColorStop(.45,"#86a3b5"),w.addColorStop(.52,e),w.addColorStop(1,"#222d35"),u.fillStyle=w,u.fillRect(S,R,v,_),u.fillStyle="rgba(255,255,255,.65)",u.fillRect(S+v/2-.7,R,1.4,_),d.fillStyle="#002400",d.fillRect(S,R,v,_);let k=fe();g.fillStyle=k<.78?["#ffd98c","#ffc25a","#ffeec4","#ffcf78"][k*40%4|0]:"#2a1a08",g.fillRect(S,R,v,_),fe()<.4&&(y.fillStyle=["#d9a65c","#ffd592","#a87a3c","#c7d3dc"][fe()*4|0],y.fillRect(S,R,v,_))};for(let S=0;S<8;S++)for(let R=0;R<4;R++){let v=R*128,_=S*64;if(R===1&&(u.fillStyle=t,u.fillRect(v,_,60,64)),R===3&&(u.fillStyle=t,u.fillRect(v+116,_,12,64)),s&&R%2?x(v+4,_+6,54,56):x(v+14,_+15,34,36),u.fillStyle="rgba(22,28,34,.72)",u.fillRect(v+60,_+9,56,55),x(v+64,_+13,48,42),u.fillStyle=s?"rgba(190,220,235,.75)":n,u.fillRect(v+57,_+44,62,14),!s){u.fillStyle="rgba(60,70,78,.4)";for(let w=0;w<14;w++)u.fillRect(v+59+w*4.4,_+47,1.3,9)}g.fillStyle="rgba(96,56,14,.75)",g.fillRect(v+57,_+44,62,14),y.fillStyle="rgba(8,10,16,.8)",y.fillRect(v+57,_+44,62,14),R%2===0&&(u.fillStyle=t,u.fillRect(v,_,5,64)),u.fillStyle="rgba(255,255,255,.6)",u.fillRect(v,_,128,3),u.fillStyle="rgba(0,0,0,.26)",u.fillRect(v,_+3,128,3)}return{map:Bn(p,1),rough:Bn(f,1,!1),lit:Bn(M,1),dim:Bn(m,1)}}var Ph=me.FIN;function cd(i){let t=new cn,e=new cn,n=[],s=i.f*ts,r=Pr[i.z],a=Ie(r[0]),o=Ie(r[1]),l=Ie(i.z==="zen"?"#dcd9d2":r[4]),h=Ie(r[4]),c=Ie("#b9b6ae"),p=Ie("#d8cdba"),u=[1,1,1],f=i.b.length>1;return i.b.forEach((d,M)=>{let g=(d[0]+d[2])/2-pn,m=(d[1]+d[3])/2-mn,y=d[2]-d[0],x=d[3]-d[1],S=Math.atan2(x,y),R=d[4]||$l+1.5,v=Math.hypot(y,x)+(d[4]?-.1*M:f?$l*.8:0),_=Math.cos(S),w=Math.sin(S),k=s-(M%2?2*ts:0);In(t,e,g,m,S,v,R-2.9*Math.min(1,R/9.7),0,k,u,c),In(e,e,g,m,S,v+.1,R-2.8*Math.min(1,R/9.7),k,k+.9,l,c);let C=Math.max(2,Math.round(v/8.5)),G=v/C;for(let D=0;D<C;D++){let T=(D+.5)*G-v/2,L=k+((D+M)%2?1.2:3.4),B=g+_*T,V=m+w*T,U=G*.62;In(t,e,B,V,S,U,R,0,L-1.1,u,c);{let $=Math.max(1,Math.round(U/12.8*4));for(let O of[-1,1])for(let W=0;W<$;W++){let Q=((W+.6875)/$-.5)*U*O,j=O*R/2,et=B+_*Q-w*j,X=V+w*Q+_*j;for(let tt=4*ts;tt<L-2;tt+=ts)n.push(et,tt+ts*.2,X,S,O,U/$*.5)}}if(In(e,e,B,V,S,U+.5,R+.5,L-1.1,L,l,c),D%2===0&&In(e,e,B,V,S,U*.45,3,L,L+2.6,a,c),Ph[i.z]&&D%2===0)for(let $ of[-1,1])In(e,e,B+_*$*U/2,V+w*$*U/2,S,.55,R+1.2,3,L+(Ph[i.z]>1?3:.6),i.z==="zen"&&D%4===0?h:o,c);Ph[i.z]>1&&In(e,e,B,V,S,U+.6,R+1.2,L+3,L+3.6,l,Ie("#8b8680"))}for(let D of[-1,1])In(e,e,g+_*D*v/2,m+w*D*v/2,S,.7,2.6,0,k+1.6,i.z==="zen"?h:o,c);In(e,e,g,m,S,v+2.4,R+2.5,0,2.7,p,Ie("#a9b48f")),In(e,e,g,m,S,v+3,R+3.1,2.7,3.1,l,Ie("#9aa87f"))}),[t.build(),e.build(),s,n]}var Lh={river:1,silk:1},ks=(i,t=!0,e=6)=>{let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let a=u=>t?i[(u+s)%s]:i[Math.max(0,Math.min(s-1,u))],o=a(r-1),l=a(r),h=a(r+1),c=a(r+2),p=.32;for(let u=0;u<e;u++){let f=u/e,d=f*f,M=d*f;n.push([0,1].map(g=>(2*M-3*d+1)*l[g]+(M-2*d+f)*(h[g]-o[g])*p+(-2*M+3*d)*h[g]+(M-d)*(c[g]-l[g])*p))}}return t||n.push(i[s-1]),n},tx=["roughness","metalness","roughnessMap","normalMap","envMapIntensity"],Sn=(i,t)=>{if(!i)return new pa(t);let e={...t};return tx.forEach(n=>delete e[n]),new dn(e)};function ex(i){let t=new cn,e=new cn,n=new cn,s=new cn,r=Ie("#f4f2ea"),a=1.75,o=5,l=a*o,h=["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"].map(Ie),c=(f,d)=>{let M=d.includes("H\u1EA3i \xC2u"),g=M||d.includes("S1")||d.includes("CCTP"),m=Math.atan2(f[1][1]-f[0][1],f[1][0]-f[0][0]),y=Math.hypot(f[1][0]-f[0][0],f[1][1]-f[0][1]),x=Math.hypot(f[3][0]-f[0][0],f[3][1]-f[0][1]),S=(f[0][0]+f[2][0])/2,R=(f[0][1]+f[2][1])/2,v=Math.cos(m),_=Math.sin(m),w=(O,W)=>[S+O*v-W*_,R+O*_+W*v],k=["#1f5f4c","#2f9a5b","#54b04f","#a4cf3f","#f4b62c"],C=(O,W)=>{let Q=y/2-O,j=x/2-O,et=[],X=i?3:5;return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([tt,ht,ft])=>{for(let rt=0;rt<=X;rt++){let Vt=(ft+rt/X)*Math.PI/2;et.push(w(tt*(Q-W)+Math.cos(Vt)*W,ht*(j-W)+Math.sin(Vt)*W))}}),et},G=C(0,3),D=C(1.1,2.2),T=(O,W,Q,j,et,X,tt,ht,ft)=>In(O,O,w(W,Q)[0],w(W,Q)[1],m,j,et,X,tt,ht,ft||ht),L=(O,W,Q,j,et,X,tt)=>O.cap(Cn(...w(W,Q),m,j,et),X,tt);for(let O=0;O<o;O++){let W=O*a;O&&t.cap(G,W+.1,r),e.ring(D,W,W+a,[1,1,1]),t.ring(G,W+(O?.05:0),W+.9,Ie(k[O])),t.ring(G,W+.9,W+1.02,r)}let B=(O,W)=>{for(let j=0;j<O;j++){let et=(j+.5)/O-.5;W(et*(y-6),x/2,0),W(et*(y-6),-x/2,0)}let Q=Math.max(2,Math.round(O*x/y));for(let j=0;j<Q;j++){let et=(j+.5)/Q-.5;W(y/2,et*(x-6),1),W(-y/2,et*(x-6),1)}};B(Math.round(y/4.2),(O,W)=>{let Q=(j,et)=>j-Math.sign(j)*(Math.abs(Math.abs(j)-et)<.01?.35:0);T(t,Q(O,y/2),Q(W,x/2),.5,.5,0,l,r)});for(let O=1;O<o;O++)B(Math.round(y/(i?4.4:2.3)),(W,Q,j)=>{if(fe()<.3)return;let et=j?[W-Math.sign(W)*.95,Q]:[W,Q-Math.sign(Q)*.95];T(s,et[0],et[1],j?1:1.7,j?1.7:1,O*a+.55,O*a+1.45,h[fe()*6|0])});t.ring(G,l,l+.55,Ie(k[4])),t.cap(C(.25,2.8),l+.3,Ie(g?"#8fcf78":"#d9d5ca"));let V=(O,W,Q)=>Array.from({length:i?14:22},(j,et)=>w(O+Math.cos(et/(i?14:22)*6.283)*Q,W+Math.sin(et/(i?14:22)*6.283)*Q)),U=(O,W)=>{for(let Q=0;Q<o;Q++){let j=V(O,W,4.6),et=Q*a;t.ring(j,et,et+.95,Ie(k[Q])),e.ring(V(O,W,3.9),et+.95,et+a,[1,1,1]),t.cap(j,et+.5,r)}t.ring(V(O,W,4.6),l,l+.7,Ie(k[4])),t.cap(V(O,W,4.6),l+.35,Ie("#cfc9bb")),t.ring(V(O,W,1.5),l+.35,l+.9,r),t.cap(V(O,W,1.5),l+.9,Ie("#8f958f"))};if(g?M&&[-1,1].forEach(O=>U(O*(y/2-1.5),-x/2+1.5)):U(y/2-1.5,-x/2+1.5),g){let O=(Q,j,et)=>{L(t,-1,Q,et,3.3,l+.36,Ie("#5fae4b"));for(let X=0;X<=j;X++)L(t,-1-et/2+X*et/j,Q,.2,3.1,l+.42,r);for(let X=0;X<j;X++)!M&&fe()<.55&&T(s,-1-et/2+(X+.5)*et/j,Q,.95,1.9,l+.42,l+1.2,h[fe()*6|0])},W=Math.round((y-7)/1.5);[-x/2+2.4,-x*.14,x*.14,x/2-2.4].forEach((Q,j)=>O(Q,j%3?W-3:W,(j%3?W-3:W)*1.5)),T(t,y/2-2.2,1,2.6,x*.42,l+.3,l+2.6,r,Ie("#7fa7cf"))}else{let O=y*.62,W=x*.46,Q=-y*.06,j=-x*.1,et=i?8:14,X=W/2;T(t,Q,j,O,W,l+.3,l+1.9,r),n.cap(Cn(...w(Q,j),m,O*.86,W*.6),l+1.95,[.35,.85,.95]);for(let tt=0;tt<et;tt++){let ht=Math.PI*tt/et,ft=Math.PI*(tt+1)/et,rt=(H,st)=>{let _t=w(Q+st*O/2,j+Math.cos(H)*X);return[_t[0],l+1.9+Math.sin(H)*X*.62,_t[1]]},Vt=(ht+ft)/2,nt=[-_*Math.cos(Vt),Math.sin(Vt),v*Math.cos(Vt)];n.quad(rt(ht,-1),rt(ht,1),rt(ft,1),rt(ft,-1),nt,new Array(8).fill(0),tt%2?[.42,.8,.84]:[.33,.7,.76])}for(let tt of[-1,1]){let ht=[];for(let rt=0;rt<=et;rt++){let Vt=Math.PI*rt/et,nt=w(Q+tt*O/2,j+Math.cos(Vt)*X);ht.push([nt[0],l+1.9+Math.sin(Vt)*X*.62,nt[1]])}let ft=w(Q+tt*O/2,j);for(let rt=0;rt<et;rt++)n.quad([ft[0],l+1.9,ft[1]],ht[rt],ht[rt+1],ht[rt+1],[tt*v,0,tt*_],new Array(8).fill(0),[.5,.8,.84])}for(let tt=0;tt<=7;tt++){let ht=Q+(tt/7-.5)*O;for(let ft=0;ft<et;ft++){let rt=Math.PI*ft/et,Vt=Math.PI*(ft+1)/et,nt=(H,st)=>{let _t=w(ht+st,j+Math.cos(H)*(X+.12));return[_t[0],l+1.95+Math.sin(H)*(X+.12)*.62,_t[1]]};t.quad(nt(rt,-.16),nt(rt,.16),nt(Vt,.16),nt(Vt,-.16),[0,1,0],new Array(8).fill(0),r)}}L(t,Q-1,x*.32,y*.72,x*.24,l+.36,Ie("#62a84a")),[["#e8503a",-.3],["#ffd23f",-.12],["#3fa3d8",.08],["#f58fae",.24]].forEach(([tt,ht])=>{T(t,ht*y,x*.32,1.5,1.5,l+.4,l+1.5,Ie(tt))}),T(t,y*.36,x*.28,y*.14,x*.26,l+.3,l+2,r)}let $=g?[-y/2+2,x/2-.4]:[-y/2+3.2,x/2-.2];T(t,$[0],$[1],.5,.5,l,l+2,Ie("#d8dbe0")),p.push([...w(...$),l+4.4,m])},p=[],u=[];return{add:c,night:u,build(){let f=Sn(i,{vertexColors:!0,roughness:.75,side:Qe}),d=Sn(i,{color:3095101,roughness:.9,side:Qe,emissive:16768926,emissiveIntensity:0}),M=Sn(i,{vertexColors:!0,roughness:.12,metalness:.25,side:Qe,emissive:3126985,emissiveIntensity:0}),g=Sn(i,{vertexColors:!0,roughness:.35}),[m,y]=ii(128,128);y.fillStyle="#1463c8",y.beginPath(),y.roundRect(2,2,124,124,22),y.fill(),y.lineWidth=7,y.strokeStyle="#fff",y.stroke(),y.fillStyle="#fff",y.font="800 92px Arial, sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("P",66,69);let x=new En({map:Bn(m),transparent:!0,side:Qe,toneMapped:!1});u.push([d,"emissiveIntensity",0,.8],[M,"emissiveIntensity",0,.55]);let S=[[t,f],[e,d],[n,M],[s,g]].map(([R,v])=>{let _=new ie(R.build(),v);return _.castShadow=R!==e,_.receiveShadow=!0,_});for(let[R,v,_,w]of p)for(let k of[0,Math.PI]){let C=new ie(new An(5,5),x);x.side=0,C.position.set(R,_,v),C.rotation.y=-w+k,S.push(C)}return S}}}async function hd(i,t,e,n,s){let r=e.env,a=r.water.map(([P,F,it])=>[P,ks(F),(it||[]).map(Mt=>ks(Mt))]),o=r.roads.map(([P,F])=>[P,ks(F,!1)]).sort((P,F)=>P[0]-F[0]),l=ks(r.hw,!1),h=[],c=Math.round(Math.min(n?2048:4096,Math.sqrt((n?338e4:135e5)*qn/li))),p=c/qn,u=Math.round(li*p),[f,d]=ii(c,u),M=P=>(P-ji)*p,g=P=>(P-Qi)*p,m=(P,F,it)=>{P.beginPath(),F.forEach((Mt,Et)=>P[Et?"lineTo":"moveTo"](M(Mt[0]),g(Mt[1]))),it&&P.closePath()},y=(P,F,it,Mt,Et,Tt)=>{for(let Qt=0;Qt<F;Qt++)P.globalAlpha=Mt*(.4+fe()*.6),P.fillStyle=it[fe()*it.length|0],P.beginPath(),P.ellipse(fe()*c,fe()*u,(Et+fe()*(Tt-Et))*p,(Et+fe()*(Tt-Et))*p*.6,fe()*3,0,7),P.fill();P.globalAlpha=1};d.fillStyle="#71864f",d.fillRect(0,0,c,u),y(d,900,["#5f7745","#84925f","#9c9a70","#53703f","#8b9163"],.16,5,26),y(d,7e3,["#4c6638","#8b9a64","#5c7642"],.28,.4,1.6),d.lineJoin=d.lineCap="round";let x=(P,F)=>{m(d,P,1),d.fillStyle=F,d.fill()};r.lots.forEach(P=>{x(P,"#8f9c70"),m(d,P,1),d.strokeStyle="#d6cfbf",d.lineWidth=2.2*p,d.stroke()});let S={g:d,k:p,X:M,Y:g,path:m,fill:x,spline:ks,rect:Cn,E:r,D:e,rnd:fe,low:n};me.nen&&me.nen(S);let R={river:["#8c9a68",5,"#7c8f58"],lagoon:["#f6ead0",24,"#c9c08f"],canal:["#f6ead0",6,"#c9c08f"],pearl:["#d9dcc4",2.4,"#8fa46a"],silk:["#93a873",3,"#7d9460"],wave:["#f3e2bd",3.5,"#e8d6ae"]};a.forEach(([P,F,it])=>[F,...it].forEach((Mt,Et)=>{m(d,Mt,1);let Tt=R[P]||["#f6ead0",11,"#c9c08f"];Et&&(d.fillStyle=P==="lagoon"?"#efe3c6":"#7d9a58",d.fill()),d.strokeStyle=Tt[2],d.lineWidth=(Tt[1]+3)*p,d.stroke(),d.strokeStyle=Tt[0],d.lineWidth=Tt[1]*p,d.stroke(),d.strokeStyle="rgba(120,150,130,.55)",d.lineWidth=2*p,d.stroke()})),r.house.forEach(P=>{m(d,Cn(P[0],P[1],P[4]*Math.PI/180,P[2]+2.6,P[3]+3.4),1),d.fillStyle="#c4bdab",d.fill()}),r.house.forEach(P=>{m(d,Cn(P[0],P[1],P[4]*Math.PI/180,P[2]+1.2,P[3]+1.8),1),d.fillStyle="#7d9460",d.fill()});let v=Object.fromEntries(e.t.map(P=>[P.k,P.c])),_=P=>P.reduce((F,it)=>[F[0]+v[it][0]/P.length,F[1]+v[it][1]/P.length],[0,0]);me.cl.forEach((P,F)=>{let[it,Mt]=_(P),Et=F%2?-.6:.55;m(d,Cn(it,Mt,Et,26,20),1),d.fillStyle="#789c57",d.fill()});let k=r.nk;k.forEach(P=>{m(d,Cn(P[1],P[2],P[5]*Math.PI/180,P[3]+6,P[4]+6),1),d.strokeStyle=d.fillStyle="#789c57",d.lineWidth=3*p,d.stroke(),d.fill()}),d.strokeStyle="#ece3d0",d.lineWidth=1.5*p,k.forEach((P,F)=>k.map((it,Mt)=>[Math.hypot(it[1]-P[1],it[2]-P[2]),Mt]).filter(it=>it[1]!==F&&k[it[1]][7]===P[7]&&it[0]<34).sort((it,Mt)=>it[0]-Mt[0]).slice(0,2).forEach(([it,Mt])=>{let Et=k[Mt],Tt=F%2?.16:-.16;d.beginPath(),d.moveTo(M(P[1]),g(P[2])),d.quadraticCurveTo(M((P[1]+Et[1])/2+(Et[2]-P[2])*Tt),g((P[2]+Et[2])/2-(Et[1]-P[1])*Tt),M(Et[1]),g(Et[2])),d.stroke()}));let C=(P,F,it,Mt)=>{m(d,P),d.strokeStyle=it,d.lineWidth=F*p,d.setLineDash(Mt?Mt.map(Et=>Et*p):[]),d.lineCap=Mt?"butt":"round",d.stroke(),d.setLineDash([])};o.forEach(([P,F])=>C(F,P+3.6,"#d3ccbc")),C(l,21,"#9aa07f"),o.forEach(([P,F])=>C(F,P,"#62676b")),o.forEach(([P,F])=>{P>=7?(C(F,1.5,"#6b8449"),C(F,P*.55,"rgba(0,0,0,0)")):P>=4&&C(F,.35,"#eceae2",[2.4,2.8])}),C(l,17,"#74797c"),C(l,15.6,"#63686c"),C(l,1.4,"#b9bdb8"),[-3.9,3.9,-7,7].forEach(P=>{let F=l.map((it,Mt)=>{let Et=l[Math.max(0,Mt-1)],Tt=l[Math.min(l.length-1,Mt+1)],Qt=Math.hypot(Tt[0]-Et[0],Tt[1]-Et[1]);return[it[0]-(Tt[1]-Et[1])/Qt*P,it[1]+(Tt[0]-Et[0])/Qt*P]});C(F,.35,"#eceae2",Math.abs(P)<5?[4,5]:null)}),me.nen2&&me.nen2(S),d.shadowColor="rgba(20,28,24,.75)",d.shadowBlur=5*p,d.fillStyle="#8d8877",e.t.forEach(P=>P.b.forEach(F=>{m(d,Cn((F[0]+F[2])/2,(F[1]+F[3])/2,Math.atan2(F[3]-F[1],F[2]-F[0]),Math.hypot(F[2]-F[0],F[3]-F[1])+(F[4]?4:9),F[4]?F[4]+4:$l+5),1),d.fill()})),d.shadowBlur=0,d.shadowColor="transparent";let G=ks(zs,!0,5);d.globalCompositeOperation="destination-in",d.shadowColor="#000",d.shadowBlur=16*p,m(d,G,1),d.fillStyle="#000",d.fill(),d.shadowBlur=0,d.shadowColor="transparent",d.globalCompositeOperation="source-over";let D=1024,T=D/qn,[L,B]=ii(D,Math.round(li*T)),V=(P,F,it,Mt)=>{B.beginPath(),P.forEach((Et,Tt)=>B[Tt?"lineTo":"moveTo"]((Et[0]-ji)*T,(Et[1]-Qi)*T)),B.strokeStyle=it,B.lineWidth=F*T,B.shadowColor="#ff9a3c",B.shadowBlur=Mt*T,B.stroke()};B.fillStyle="#000",B.fillRect(0,0,D,L.height),B.lineCap="round",o.forEach(([P,F])=>V(F,P*.7,P>6?"#b8732c":"#6e4218",14)),V(l,12,"#b0702f",18),k.forEach(P=>{let F=/pool|pond|yoga|splash|jap/.test(P[0]);B.fillStyle=B.shadowColor=F?"#1f8fa8":"#7a5a2a",B.shadowBlur=5*T,B.beginPath(),B.arc((P[1]-ji)*T,(P[2]-Qi)*T,Math.min(P[3],P[4])*.5*T,0,7),B.fill()}),me.dem&&me.dem({n:B,nk:T,RX:ji,RY:Qi,E:r});let U=Sn(n,{map:Bn(f),roughness:.95,transparent:!0,emissive:16777215,emissiveMap:Bn(L),emissiveIntensity:0});h.push([U,"emissiveIntensity",0,.62]);let $=new ie(new An(qn,li),U);$.rotation.x=-Math.PI/2,$.position.set(ji+qn/2-pn,0,Qi+li/2-mn),$.receiveShadow=!0,i.add($),await s(),await ad(i,e,n,h,l,o,oi,zs,s),await s();let[O,W]=ii(256,256),Q=W.createImageData(256,256),j=(P,F)=>{let it=0;for(let[Mt,Et,Tt,Qt]of[[2,3,1,0],[5,-2,.7,1],[-3,7,.5,2],[9,5,.35,3],[-11,8,.25,4],[6,-14,.2,5]])it+=Tt*Math.sin((Mt*P+Et*F)/256*Math.PI*2+Qt);return it},et=new Float64Array(65536),X=(P,F)=>et[(F&255)*256+(P&255)];for(let P=0;P<65536;P++)et[P]=j(P&255,P>>8);for(let P=0;P<256;P++)for(let F=0;F<256;F++){let it=X(F-1,P)-X(F+1,P),Mt=X(F,P-1)-X(F,P+1),Et=(P*256+F)*4;Q.data[Et]=128+it*150,Q.data[Et+1]=128+Mt*150,Q.data[Et+2]=235,Q.data[Et+3]=255}W.putImageData(Q,0,0);let tt=Bn(O,1,!1);tt.repeat.set(1/75,1/75);let[ht,ft]=ii(1024,Math.round(1024*li/qn)),rt=1024/qn,Vt={lake:["#1d6480","#2f8696","#8fc4bd"],canal:["#246f83","#38909a","#8fc4bd"],sanho:["#25727a","#3b9190","#93c6b8"],river:["#3a6f66","#517f6f","#87a88d"],lagoon:["#1787a3","#2fadba","#a4ddd6"],pearl:["#237e97","#3f9fae","#9ad3cc"],silk:["#33808c","#4f9c9e","#a2cdbd"],wave:["#27b6cf","#5fd0dc","#d5f3f0"]};a.forEach(([P,F])=>{let it=()=>{ft.beginPath(),F.forEach((Et,Tt)=>ft[Tt?"lineTo":"moveTo"]((Et[0]-ji)*rt,(Et[1]-Qi)*rt)),ft.closePath()};ft.save(),ft.lineJoin="round",it(),ft.fillStyle=Vt[P][0],ft.lineWidth=4,ft.strokeStyle=Vt[P][2],ft.stroke(),ft.fill(),ft.clip();let Mt=P==="lagoon"?34:18;for(let Et=0;Et<9;Et++)ft.globalAlpha=.16,ft.strokeStyle=Vt[P][Et<5?1:2],ft.lineWidth=Mt*(1-Et/9.5)*2*rt,it(),ft.stroke();ft.restore()});let nt=Bn(ht);nt.repeat.set(1/qn,1/li),nt.offset.set((pn-ji)/qn,1-(mn-Qi)/li);let H=P=>{let F=Sn(n,{color:P,map:nt,roughness:.1,metalness:.1,normalMap:tt,envMapIntensity:1});return n||F.normalScale.set(.13,.13),F},st=H(16777215);st.emissive=new re(11561612),h.push(...n?[]:[[st,"envMapIntensity",.9,2.4]],[st,"emissiveIntensity",0,.05]),a.forEach(([,P,F])=>{let it=(Tt,Qt)=>(Qt.forEach((Dt,ae)=>Tt[ae?"lineTo":"moveTo"](Dt[0]-pn,-(Dt[1]-mn))),Tt),Mt=it(new gr,P);Mt.holes=F.map(Tt=>it(new Cs,Tt));let Et=new ie(new fa(Mt),st);Et.rotation.x=-Math.PI/2,Et.position.y=.22,Et.receiveShadow=!0,i.add(Et)}),await s();let[_t,vt]=ii(qn,li);vt.fillStyle="#fff",vt.strokeStyle="#fff";let kt=(P,F)=>{vt.beginPath(),P.forEach((it,Mt)=>vt[Mt?"lineTo":"moveTo"](it[0]-ji,it[1]-Qi)),F&&vt.closePath()};vt.fillRect(0,0,qn,li),vt.globalCompositeOperation="destination-out",kt(G,1),vt.fill(),vt.globalCompositeOperation="source-over",vt.lineWidth=8,vt.stroke(),a.forEach(([,P,F])=>{kt(P,1),vt.fill(),F.forEach(it=>{vt.globalCompositeOperation="destination-out",kt(it,1),vt.fill(),vt.globalCompositeOperation="source-over",vt.lineWidth=3,vt.stroke()}),kt(P,1),vt.lineWidth=3,vt.stroke()}),o.forEach(([P,F])=>{kt(F),vt.lineWidth=P+2.2,vt.stroke()}),kt(l),vt.lineWidth=21,vt.stroke(),e.t.forEach(P=>P.b.forEach(F=>{kt(Cn((F[0]+F[2])/2,(F[1]+F[3])/2,Math.atan2(F[3]-F[1],F[2]-F[0]),Math.hypot(F[2]-F[0],F[3]-F[1])+(F[4]?7:14),F[4]?F[4]+7:$l+8),1),vt.fill()})),r.bl.forEach(P=>{kt(P[3],1),vt.fill(),vt.lineWidth=4,vt.stroke()}),r.house.forEach(P=>{kt(Cn(P[0],P[1],P[4]*Math.PI/180,P[2]+1.6,P[3]+1.6),1),vt.fill()}),k.forEach(P=>{kt(Cn(P[1],P[2],P[5]*Math.PI/180,P[3]+4.5,P[4]+4.5),1),vt.fill()}),me.chiem&&me.chiem({op:kt,o:vt,rect:Cn,E:r});let Ht=vt.getImageData(0,0,qn,li).data,he=(P,F)=>{if(!oi(zs,P,F))return!1;let it=Math.round(P-ji),Mt=Math.round(F-Qi);return it<0||Mt<0||it>=qn||Mt>=li||Ht[(Mt*qn+it)*4+3]<60};await s();let jt=(P,F,it)=>{let Mt=P.attributes.position,Et=new re(F),Tt=new re(it||F),Qt=[];P.computeBoundingBox();let Dt=P.boundingBox.min.y,ae=P.boundingBox.max.y;for(let te=0;te<Mt.count;te++){let se=Et.clone().lerp(Tt,(Mt.getY(te)-Dt)/(ae-Dt||1));Qt.push(se.r,se.g,se.b)}return P.setAttribute("color",new Me(Qt,3)),P.index?P.toNonIndexed():P},ve=n?0:1,Se=(P,F,it,Mt)=>{let Et=new Ri(P,ve),Tt=Et.attributes.position;for(let Qt=0;Qt<Tt.count;Qt++){let Dt=Math.sin(Tt.getX(Qt)*9+Tt.getZ(Qt)*7)*.09+1;Tt.setXYZ(Qt,Tt.getX(Qt)*Dt+F,Tt.getY(Qt)*.85*Dt+it,Tt.getZ(Qt)*Dt+Mt)}return jt(Et,"#1d351c","#6c8a45")},we=Zi(n?[jt(new Ye(.12,.2,1.3,3,1,!0).translate(0,.6,0),"#6b5540"),Se(1.5,0,2,0)]:[jt(new Ye(.12,.2,1.3,5).translate(0,.6,0),"#6b5540"),Se(1.15,0,2.2,0),Se(.85,.7,1.75,.35),Se(.8,-.55,1.8,-.5)]);we.computeVertexNormals();let le=[];for(let P=0;P<7;P++){let F=P/7*6.283,it=Math.cos(F),Mt=Math.sin(F),Et=new je,Tt=.28;Et.setAttribute("position",new Me([0,3.9,0,it*1.1-Mt*Tt,4.15,Mt*1.1+it*Tt,it*1.1+Mt*Tt,4.15,Mt*1.1-it*Tt,it*1.1-Mt*Tt,4.15,Mt*1.1+it*Tt,it*2,3.3,Mt*2,it*1.1+Mt*Tt,4.15,Mt*1.1-it*Tt],3)),Et.setAttribute("uv",new Me(new Array(12).fill(0),2)),Et.computeVertexNormals(),le.push(jt(Et,"#3a6330","#7f9d50"))}let gt=Zi([jt(new Ye(.11,.19,4,5).translate(0,2,0),"#8a745a"),...le]),N=[],Ot=[],At=(P,F,it)=>{he(P,F)&&N.push([P,F,it])},Ft=(P,F,it,Mt)=>{let Et=0;for(let Tt=1;Tt<P.length;Tt++){let Qt=P[Tt-1],Dt=P[Tt],ae=Math.hypot(Dt[0]-Qt[0],Dt[1]-Qt[1]);if(ae)for(Et+=ae;Et>=it;Et-=it){let te=1-(Et-it)/ae,se=-(Dt[1]-Qt[1])/ae,oe=(Dt[0]-Qt[0])/ae;Mt(Qt[0]+(Dt[0]-Qt[0])*te+se*F,Qt[1]+(Dt[1]-Qt[1])*te+oe*F,Math.atan2(Dt[1]-Qt[1],Dt[0]-Qt[0]))}}},pt=n?1.7:1;o.forEach(([P,F])=>[-1,1].forEach(it=>Ft(F,it*(P/2+2.7),5.4*pt,(Mt,Et)=>At(Mt+fe()-.5,Et+fe()-.5,.95+fe()*.55)))),Ft(l,13,6*pt,(P,F)=>At(P,F,1.1+fe()*.5)),Ft(l,-13,6*pt,(P,F)=>At(P,F,1.1+fe()*.5)),a.forEach(([P,F])=>{let it=[...F,F[0]];[-1,1].forEach(Mt=>Ft(it,Mt*(P==="canal"?5:P==="lagoon"?9:6),8.5*pt,(Et,Tt)=>{he(Et,Tt)&&(Lh[P]?N:Ot).push([Et,Tt,.95+fe()*.5])}))});let $t=(P,F)=>{let it=P.map(te=>te[0]),Mt=P.map(te=>te[1]),Et=Math.min(...it),Tt=Math.max(...it),Qt=Math.min(...Mt),Dt=Math.max(...Mt),ae=(Tt-Et)*(Dt-Qt)*F/pt;for(let te=0;te<ae;te++){let se=Et+fe()*(Tt-Et),oe=Qt+fe()*(Dt-Qt);oi(P,se,oe)&&At(se,oe,.8+fe()*.7)}};r.lots.forEach(P=>$t(P,.017)),r.uni&&$t(r.uni,.03),r.house.forEach(P=>{fe()<.7/pt&&At(P[0]+(fe()-.5)*7,P[1]+(fe()-.5)*7,.5+fe()*.35)});let xt=[];me.cay({add:At,scat:$t,inP:oi,rnd:fe,low:n,tp:N,pp:Ot,free:he,along:Ft,roads:o,E:r});let bt=new on,I=new re,b=(P,F,it,Mt)=>{let Et=new Tn(P,F,it.length);return it.forEach((Tt,Qt)=>{Mt(Tt,Qt,Et),bt.updateMatrix(),Et.setMatrixAt(Qt,bt.matrix)}),Et.castShadow=!0,Et.receiveShadow=!n,i.add(Et),Et},K=new dn({vertexColors:!0,side:Qe}),St=new dn({vertexColors:!0}),yt=(P,F,it)=>{bt.position.set(P[0]-pn,0,P[1]-mn),bt.rotation.set(0,fe()*6.28,0),bt.scale.setScalar(P[2]*1.25),it.setColorAt(F,I.setHSL(.17+fe()*.13,.16+fe()*.26,.62+fe()*.32))},Pt=jf(k,cn,pn,mn,n);Pt.meshes.forEach(P=>i.add(P)),h.push(...Pt.night),Pt.palms.forEach(([P,F,it])=>{(!n||fe()<.6)&&Ot.push([P+pn,F+mn,it])}),b(we,St,N,yt),b(gt,K,Ot,yt),await s();let wt=new cn,ot=Cn(0,0,0,1,1),lt=Ie("#f1e9dc");wt.ring(ot,0,.62,lt);let Nt=Cn(0,0,0,1.12,1.16),Wt=Ie("#ffffff");[[0,1],[1,2],[2,3],[3,0]].forEach(([P,F])=>{let it=Nt[P],Mt=Nt[F],Et=[[-.22,0],[.22,0],[.22,0],[-.22,0]],Tt=Et[F],Qt=Et[P],Dt=Mt[0]-it[0],ae=Mt[1]-it[1],te=Math.hypot(Dt,ae),se=[-ae/te*.6,.8,Dt/te*.6];wt.quad([it[0],.6,it[1]],[Mt[0],.6,Mt[1]],[Tt[0],1,Tt[1]],[Qt[0],1,Qt[1]],se,[0,0,0,0,0,0,0,0],[.999,.999,.999])});let z=wt.build(),mt=["#9aa3aa","#8b949c","#a9a59d","#b98a72","#7f8a94"],Rt=new cn;Rt.ring(ot,0,.62,lt);let Ut=z.clone();Ut.setIndex([...z.index.array].slice(24));let Bt=new dn({vertexColors:!0,side:Qe}),qt=(P,F,it)=>{bt.position.set(P[0]-pn,0,P[1]-mn),bt.rotation.set(0,-P[4]*Math.PI/180,0),bt.scale.set(P[2],5.4*(P[5]||1),P[3]),it.setColorAt(F,I.set(it.userData.r?P[5]?["#b0674c","#a35a44","#8b949c","#c0b7a8"][fe()*4|0]:mt[(P[0]/90+P[1]/120|0)%5]:"#ffffff").multiplyScalar(.92+fe()*.14))};if(r.house.length){let P=[...r.house,...xt],F=new Tn(Rt.build(),Bt,P.length),it=new Tn(Ut,Bt,P.length);it.userData.r=1;for(let Mt of[F,it])P.forEach((Et,Tt)=>{qt(Et,Tt,Mt),bt.updateMatrix(),Mt.setMatrixAt(Tt,bt.matrix)}),Mt.castShadow=!0,Mt.receiveShadow=!n,i.add(Mt)}await s();let de=Dh(["#f3efe6","#cfc8ba","#4f6473","#f3efe6"]),A=new cn,q=new cn,J=new cn,dt=[1,1,1],Ct=P=>P.map(F=>[F[0]-pn,F[1]-mn]),Yt=(P,F)=>{let it=P.reduce((Mt,Et)=>[Mt[0]+Et[0]/P.length,Mt[1]+Et[1]/P.length],[0,0]);return P.map(Mt=>{let Et=Math.hypot(Mt[0]-it[0],Mt[1]-it[1]);return[it[0]+(Mt[0]-it[0])*(1-F/Et),it[1]+(Mt[1]-it[1])*(1-F/Et)]})},Ae=[],ge=ex(n);r.bl.forEach(([P,F,it,Mt,Et=-.72])=>{let Tt=Ct(Mt),Qt=it*ts*1.15;if(F==="school"||F==="uni"){let Dt=F==="uni"?Ie("#b9bcbb"):[Ie("#e07b3a"),Ie("#4a7fb5"),Ie("#d9d4c8")][P.length%3],ae=Tt.reduce((te,se)=>[te[0]+se[0]/4,te[1]+se[1]/4],[0,0]);if(Tt.forEach((te,se)=>{if(se===3&&F==="school")return;let oe=Tt[(se+1)%4],Xe=oe[0]-te[0],rn=oe[1]-te[1],Gn=Math.hypot(Xe,rn),De=Math.atan2(rn,Xe),sn=(te[0]+oe[0])/2,Ln=(te[1]+oe[1])/2,We=Math.hypot(ae[0]-sn,ae[1]-Ln),an=Math.min(6.5,Gn*.3);In(A,q,sn+(ae[0]-sn)/We*3.6,Ln+(ae[1]-Ln)/We*3.6,De,Gn-5,an,0,Qt,dt,Dt)}),P==="VinUni"){let te=Ie("#f7f3ea"),se=Ie("#cfd0cb");[[17,0,11],[13,11,15],[9.5,15,23],[7,23,29],[4.6,29,34]].forEach(([oe,Xe,rn])=>{In(oe>9?A:q,q,ae[0],ae[1],.5,oe,oe,Xe,rn,oe>9?dt:te,se),In(q,q,ae[0],ae[1],.5,oe+.8,oe+.8,rn-.5,rn,te,se)}),Ae.push(["cone",ae[0],39,ae[1],2.2,10,"#f3ead6"],["cone",ae[0],45.5,ae[1],.7,5,"#e0b04a"])}}else if(F==="park")ge.add(Tt,P);else if(F==="office"){let Dt=(se,oe,Xe)=>[se[0]+(oe[0]-se[0])*Xe,se[1]+(oe[1]-se[1])*Xe],ae=[Tt[0],Dt(Tt[0],Tt[1],.5),Dt(Tt[3],Tt[2],.5),Tt[3]],te=[Dt(Tt[0],Tt[1],.56),Tt[1],Tt[2],Dt(Tt[3],Tt[2],.56)];[[ae,Qt],[te,Qt*.8]].forEach(([se,oe])=>{J.ring(se,0,oe,dt,12,12),q.cap(se,oe,Ie("#8fa6b5")),J.ring(Yt(se,1.6),oe,oe+3.5,dt,12,12),q.cap(Yt(se,1.6),oe+3.5,Ie("#b9cbd6"))})}else if(F==="mall")q.ring(Tt,0,Qt*.72,Ie("#f6f3ec")),J.ring(Yt(Tt,2.5),Qt*.72,Qt,dt),q.cap(Tt,Qt*.72,Ie("#dcd8cd")),q.cap(Yt(Tt,2.5),Qt,Ie("#e9ecec")),Ae.push(["vault",(Tt[0][0]+Tt[2][0])/2,Qt,(Tt[0][1]+Tt[2][1])/2,50,12,Et]);else{if(F==="shop"||F==="med"){let Dt=Tt,ae=(se,oe)=>[0,1].map(Xe=>(Dt[0][Xe]*(1-se)+Dt[1][Xe]*se)*(1-oe)+(Dt[3][Xe]*(1-se)+Dt[2][Xe]*se)*oe),te=Math.atan2(Dt[1][1]-Dt[0][1],Dt[1][0]-Dt[0][0]);for(let se=0;se<9;se++){let oe=ae(.16+se%3*.34,.18+(se/3|0)*.32),Xe=se%4===1;In(q,q,oe[0],oe[1],te,6+fe()*5,4+fe()*3,Qt,Qt+(Xe?.5:1.8),Ie(Xe?"#7fb35a":"#e9e6de"),Ie(Xe?"#7fb35a":se%3?"#4f86ad":"#f3f1ea"))}}A.ring(Tt,0,Qt),q.cap(Tt,Qt,Ie(F==="shop"?"#a9b0b3":"#d9d4c8"))}});let Ee=Sn(n,{map:de.map,roughnessMap:de.rough,roughness:1,vertexColors:!0,emissive:16777215,emissiveMap:de.dim,emissiveIntensity:0}),nn=Sn(n,{vertexColors:!0,roughness:.8}),[zn,He]=ii(128,128),un=Sn(n,{map:(()=>{for(let P=0;P<8;P++)for(let F=0;F<8;F++)He.fillStyle=["#3f78a6","#2f6592","#5590bb","#285a86"][fe()*4|0],He.fillRect(P*16,F*16,16,16),He.fillStyle="rgba(205,225,238,.5)",He.fillRect(P*16,F*16,16,2),He.fillRect(P*16,F*16,1.5,16);return Bn(zn,1)})(),roughness:.1,metalness:.5,emissive:16777215,emissiveMap:(()=>{let[P,F]=ii(128,128);F.fillStyle="#0b1626",F.fillRect(0,0,128,128);for(let it=0;it<64;it++)fe()<.3&&(F.fillStyle=fe()<.7?"#ffcf86":"#cfe3ff",F.fillRect(it%8*16+2,(it>>3)*16+4,12,8));return Bn(P,1)})(),emissiveIntensity:0});h.push([Ee,"emissiveIntensity",0,1.2],[un,"emissiveIntensity",0,.8]),[[A,Ee],[q,nn],[J,un]].forEach(([P,F])=>{let it=new ie(P.build(),F);it.castShadow=it.receiveShadow=!0,i.add(it)}),ge.build().forEach(P=>i.add(P)),h.push(...ge.night);let kn=Sn(n,{color:6737872,roughness:.12,metalness:.3,side:Qe});Ae.forEach(P=>{let F;P[0]==="cone"?(F=new ie(new Fn(P[4],P[5],4),new dn({color:P[6]})),F.position.set(P[1],P[2],P[3]),F.rotation.y=.5+Math.PI/4):(F=new ie(new Ye(1,1,1,18,1,!1,0,Math.PI),kn),F.scale.set(P[5]*.35,P[4],P[5]/2),F.rotation.set(0,P[6],Math.PI/2,"YXZ"),F.position.set(P[1],P[2],P[3])),F.castShadow=!0,i.add(F)}),await s();let It=[];[...o.filter(P=>P[0]>=5),[16,l],[16,l]].forEach(([P,F])=>[-1,1].forEach(it=>Ft(F,it*P*.27,13,(Mt,Et,Tt)=>{fe()<.55&&oi(zs,Mt,Et)&&It.push([Mt,Et,Tt])})));let Zt=Zi([new Ye(.71,.71,.5,4,1).rotateY(Math.PI/4).scale(1.6,1,.75).translate(0,.45,0),new Ye(.5,.66,.42,4,1).rotateY(Math.PI/4).scale(1,1,.75).translate(-.1,.9,0)]);b(Zt,Sn(n,{roughness:.4}),It,(P,F,it)=>{bt.position.set(P[0]-pn,0,P[1]-mn),bt.rotation.set(0,-P[2],0),bt.scale.setScalar(1),it.setColorAt(F,I.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][fe()*6|0]))});{let P=me.thuyen.map((F,it)=>[...F,it*1.7]);b(Zi([new Ye(.9,.5,.8,6).scale(2.2,1,1),new Fn(1.5,5,3).scale(1,1,.12).translate(0,3,0)]),Sn(n,{roughness:.5}),P,(F,it,Mt)=>{bt.position.set(F[0]-pn,.5,F[1]-mn),bt.rotation.set(0,F[2],0),bt.scale.setScalar(1.15),Mt.setColorAt(it,I.set(["#ffffff","#ffd23f","#ff7f50","#ffffff"][it%4]))})}let ee=[];a.forEach(([P,F])=>{Lh[P]||P==="pearl"||(Ft([...F,F[0]],P==="lagoon"?5.5:3,P==="lagoon"?8:16,(it,Mt)=>{!oi(F,it,Mt)&&oi(zs,it,Mt)&&ee.push([it,Mt])}),Ft([...F,F[0]],P==="lagoon"?-5.5:-3,P==="lagoon"?8:16,(it,Mt)=>{!oi(F,it,Mt)&&oi(zs,it,Mt)&&ee.push([it,Mt])}))}),b(Zi([jt(new Fn(1.35,.9,8).translate(0,1.9,0),"#8a6a40","#c79f62"),jt(new Ye(.09,.09,1.6,4).translate(0,.8,0),"#7a5f40")]),St,ee,(P,F,it)=>{bt.position.set(P[0]-pn,.15,P[1]-mn),bt.rotation.set(0,fe()*6,0),bt.scale.setScalar(.9+fe()*.35),it.setColorAt(F,I.set("#ffffff"))}),me.rieng&&me.rieng({S:i,water:a,mat:Sn,low:n,night:h,Geo:cn,col:Ie,box:In,rect:Cn,tex:Bn,mkc:ii,rnd:fe,E:r,along:Ft,inst:b,spline:ks,vm:St,o3:bt,cT:I,free:he,tree:we});let Re=[],Te=(P,F,it)=>oi(zs,P,F)&&Re.push(P-pn,it,F-mn);o.forEach(([P,F])=>Ft(F,P/2+1.4,n?13:8.5,(it,Mt)=>Te(it,Mt,3.2))),[-10,10].forEach(P=>Ft(l,P,13,(F,it)=>Te(F,it,4))),a.forEach(([P,F])=>{Lh[P]||[-7,7].forEach(it=>Ft([...F,F[0]],it,P==="lagoon"?7:10,(Mt,Et)=>{oi(F,Mt,Et)||Te(Mt,Et,1.6)}))}),Pt.lamps.forEach(([P,F,it])=>Re.push(P,it,F));let[Pe,Fe]=ii(64,64),ze=Fe.createRadialGradient(32,32,0,32,32,32);[[0,"rgba(255,244,214,1)"],[.14,"rgba(255,214,140,.9)"],[.4,"rgba(255,160,60,.28)"],[1,"rgba(255,140,40,0)"]].forEach(P=>ze.addColorStop(...P)),Fe.fillStyle=ze,Fe.fillRect(0,0,64,64);let Pn=new je;Pn.setAttribute("position",new Me(Re,3));let Ms=new hs({map:Bn(Pe),size:n?40:30,transparent:!0,opacity:0,depthWrite:!1,blending:Ii,fog:!1}),Ue=new Rs(Pn,Ms);Ue.renderOrder=6,Ue.frustumCulled=!1,i.add(Ue),h.push([Ms,"opacity",0,.85]),await s();let $e=(P,F)=>{let[it,Mt]=ii(2048,1024),Et=Mt.createLinearGradient(0,0,0,1024);P.forEach(([ae,te])=>Et.addColorStop(ae,te)),Mt.fillStyle=Et,Mt.fillRect(0,0,2048,1024);let Tt=(ae,te,se,oe,Xe,rn)=>{for(let Gn of[ae,ae-2048,ae+2048]){if(Gn+se<0||Gn-se>2048)continue;Mt.save(),Mt.translate(Gn,te),Mt.scale(1,oe);let De=Mt.createRadialGradient(0,0,0,0,0,se);De.addColorStop(0,`rgba(${Xe},${rn})`),De.addColorStop(1,`rgba(${Xe},0)`),Mt.fillStyle=De,Mt.fillRect(-se,-se,2*se,2*se),Mt.restore()}};if(((ae,te,se,oe)=>Tt(ae,te,se,.7,F?"255,244,214":"255,170,90",oe))(600,F?380:505,420,F?.5:.45),F)for(let ae=0;ae<44;ae++){let te=fe()*2048,se=395+fe()*88,oe=.35+(490-se)/130;for(let Xe=0;Xe<16;Xe++){let rn=fe()-.5;Tt(te+rn*150*oe,se-(1-rn*rn*4)*fe()*26*oe,(9+fe()*17)*oe,.75,"255,255,255",.3)}Tt(te,se+5*oe,62*oe,.16,"150,172,196",.22)}else for(let ae=0;ae<70;ae++){let te=fe()*2048,se=300+fe()*190;for(let oe=0;oe<7;oe++)Tt(te+(fe()-.5)*260,se+(fe()-.5)*16,60+fe()*90,.13,["120,130,175","170,140,160","90,105,155","210,160,140"][fe()*4|0],.1)}let Dt=Bn(it);return Dt.wrapS=Wi,Dt},Ze=new us(4200,32,24),E=new ie(Ze,new En({map:$e([[0,"#1f66b4"],[.34,"#3f8fd6"],[.43,"#7fbbea"],[.485,"#d6e8f2"],[.5,"#f3ead8"],[1,"#b9c7a6"]],1),side:_n,fog:!1,toneMapped:!1,depthWrite:!1})),Y=new ie(Ze,new En({map:$e([[0,"#0a1230"],[.25,"#14234c"],[.4,"#16254e"],[.455,"#243566"],[.482,"#4d5682"],[.499,"#bd8870"],[.506,"#46506f"],[1,"#141d38"]]),side:_n,fog:!1,toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}));E.renderOrder=-2,Y.renderOrder=-1,i.add(E,Y),h.push([Y.material,"opacity",0,1]);let ut=new os;ut.add(new ie(Ze,E.material));let at=new Er(t),ct=at.fromScene(ut,0,1,9e3).texture,Gt=new os,ne=new En({map:Y.material.map,side:_n});Gt.add(new ie(Ze,ne));let Xt=at.fromScene(Gt,0,1,9e3).texture;at.dispose(),i.environment=ct;let[Jt,ue]=ii(128,128),_e=ue.createRadialGradient(64,64,0,64,64,64);return[[0,"rgba(255,190,80,.95)"],[.45,"rgba(255,170,60,.5)"],[1,"rgba(255,150,40,0)"]].forEach(P=>_e.addColorStop(...P)),ue.fillStyle=_e,ue.fillRect(0,0,128,128),{night:h,halo:Bn(Jt),e1:ct,e2:Xt,water:tt,trees:N.length+Ot.length}}var ce=i=>document.querySelector(i),Jl=i=>[...document.querySelectorAll(i)],si=(i,t=1)=>i.toFixed(t).replace(".",","),Ke=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Lr=me.TYPES,nx=Object.keys(Lr).filter(i=>i!=="a"),ud=i=>{let t=i.filter(n=>n.th).length,e=i.length-t;return[e||!t?e+" t\xF2a":"",t?t+" khu th\u1EA5p t\u1EA7ng":""].filter(Boolean).join(" v\xE0 ")},Ba=()=>new Promise(i=>setTimeout(i)),Oi=matchMedia("(prefers-reduced-motion: reduce)").matches,Lt={type:"a",lo:null,hi:null,view:!1,sel:null,dusk:null},Ve,Be=null;fetch("data.json").then(i=>{if(!i.ok)throw 0;return i.json()}).then(async i=>{Ve=i,Ve.by=Object.fromEntries(Ve.t.map(s=>[s.k,s])),sx(),Gs();try{Be=await ax(),ce("#stage").classList.add("ready"),Be.sync()}catch{ce("#stage").classList.add("nogl"),ce("#stage-msg").textContent="Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 3D. B\u1ED9 l\u1ECDc v\xE0 danh s\xE1ch t\xF2a b\xEAn d\u01B0\u1EDBi v\u1EABn d\xF9ng b\xECnh th\u01B0\u1EDDng."}let t=new URLSearchParams(location.search),e=t.get("toa"),n=t.get("goc");e&&Ve.by[e]&&Kl(e,!0),n&&Be&&Be.view(n)}).catch(()=>{ce("#stage-msg").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3. Anh/Ch\u1ECB th\u1EED t\u1EA3i l\u1EA1i trang, ho\u1EB7c xem b\u1EA3ng gi\xE1 theo t\xF2a b\xEAn d\u01B0\u1EDBi."});var Vs=i=>i.p[Lt.type],Yn=()=>Lt.lo!=null||Lt.hi!=null||Lt.view,Zl=()=>Lt.dusk??Yn(),dd=i=>(Lt.lo==null||i>=Lt.lo)&&(Lt.hi==null||i<=Lt.hi),pd=i=>i[1]==="k"?(Lt.lo==null||i[4]>=Lt.lo)&&(Lt.hi==null||i[3]<=Lt.hi):dd(i[0]),md=i=>{let t=Vs(i);return(!!t||Lt.lo==null&&Lt.hi==null&&(!i.th||Lt.type==="a"))&&(!t||pd(t))&&(!Lt.view||i.vr===2)},ix=i=>i.l.filter(([t,e])=>(Lt.type==="a"||String(e)===Lt.type)&&dd(t)).length,fd=i=>si(i,i%1?1:0),es=i=>i?i[1]==="k"?(i[3]===i[4]?"":fd(i[3])+"\u2013")+fd(i[4])+" t\u1EF7":(i[1]==="o"?"":"\u2248")+si(i[0])+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1";function Nh(){let i=Lt.lo,t=Lt.hi,e=n=>si(n,n%1?1:0);return i==null&&t==null?"":i==null?`d\u01B0\u1EDBi ${e(t)} t\u1EF7`:t==null?`t\u1EEB ${e(i)} t\u1EF7`:`${e(i)}\u2013${e(t)} t\u1EF7`}function sx(){let i=ce("#amdlg");ce("#amx").onclick=()=>i.close(),i.addEventListener("click",s=>{s.target===i&&i.close()}),i.addEventListener("click",s=>{performance.now()-_d<450&&(s.stopPropagation(),s.preventDefault())},!0),ce("#amprev").onclick=()=>Nr(Dr-1),ce("#amnext").onclick=()=>Nr(Dr+1),ce("#amsee").onclick=()=>{i.close(),ce("#stage").scrollIntoView({block:"center",behavior:Oi?"auto":"smooth"}),Lt.amk=Dr,Be.mode("am"),Be.see(Dr)},Jl("[data-type]").forEach(s=>s.onclick=()=>{Lt.type=s.dataset.type,Gs()}),Jl("[data-r]").forEach(s=>s.onclick=()=>{let r=s.getAttribute("aria-pressed")==="true",[a,o]=s.dataset.r.split("-");Lt.lo=r||!a?null:+a,Lt.hi=r||!o?null:+o,ce("#lo").value=Lt.lo??"",ce("#hi").value=Lt.hi??"",Gs()});let t=s=>{let r=parseFloat(String(s).replace(",","."));return r>0?r:null},e=()=>{Lt.lo=t(ce("#lo").value),Lt.hi=t(ce("#hi").value),Lt.lo!=null&&Lt.hi!=null&&Lt.lo>Lt.hi&&([Lt.lo,Lt.hi]=[Lt.hi,Lt.lo]),Gs()},n;["lo","hi"].forEach(s=>ce("#"+s).oninput=()=>{clearTimeout(n),n=setTimeout(e,350)}),ce("#fview").onchange=s=>{Lt.view=s.target.checked,Gs()},ce("#reset").onclick=()=>{Lt.type="a",Lt.lo=Lt.hi=Lt.dusk=null,Lt.view=!1,ce("#lo").value=ce("#hi").value="",ce("#fview").checked=!1,Gs(),Be&&Be.home()},document.addEventListener("click",s=>{let r=s.target.closest("[data-am]");if(r){Nr(+r.dataset.am);return}let a=s.target.closest("[data-toa]");if(a){ce("#amdlg").open&&ce("#amdlg").close(),s.preventDefault(),Kl(a.dataset.toa,!0),a.closest(".belowmap")&&ce("#ban-do").scrollIntoView({behavior:Oi?"auto":"smooth"});return}let o=s.target.closest("[data-goc]");if(o&&Be){Be.view(o.dataset.goc,o.dataset.tu);let p=ce("#stage").getBoundingClientRect();(p.top<0||p.bottom>innerHeight)&&ce("#stage").scrollIntoView({block:"center",behavior:Oi?"auto":"smooth"});return}let l=s.target.closest("[data-settype]");if(l){Lt.type=l.dataset.settype,Gs();return}let h=s.target.closest("[data-xe]");if(h){Nr(+h.dataset.xe);return}let c=s.target.closest("[data-ask]");if(c){let p=document.querySelector('[name="ghi-chu"]');p&&(p.value="Quan t\xE2m "+(Ve.by[c.dataset.ask].th?"":"t\xF2a ")+Ve.by[c.dataset.ask].n+(Nh()?", t\u1EA7m ti\u1EC1n "+Nh():"")+(Lt.type!=="a"?", "+Lr[Lt.type]:""))}s.target.closest("#pclose")&&(Lt.sel=null,Uh(),Be&&Be.sync(),matchMedia("(max-width: 1000px)").matches&&ce("#stage").scrollIntoView({block:"center",behavior:Oi?"auto":"smooth"}))}),ce("#mini").onclick=()=>ce("#panel").scrollIntoView({behavior:Oi?"auto":"smooth",block:"start"})}function Gs(){Jl("[data-type]").forEach(a=>a.setAttribute("aria-pressed",a.dataset.type===Lt.type)),Jl("[data-r]").forEach(a=>{let[o,l]=a.dataset.r.split("-");a.setAttribute("aria-pressed",(o?+o:null)===Lt.lo&&(l?+l:null)===Lt.hi)});let i=a=>{let o=Vs(a);return o?o[1]==="k"?o[3]:o[0]:99},t=Ve.t.filter(md).sort((a,o)=>i(a)-i(o)),e=Yn(),n=Nh();e&&(Lt.nk||Lt.am)&&Be&&Be.mode("apt");let s=Ve.t.filter(a=>a.p[Lt.type]||Lt.type==="a");ce("#count").innerHTML=e?`<b>${me.khu2?ud(t):t.length+"/"+Ve.t.length+" t\xF2a"}</b> ph\xF9 h\u1EE3p: ${[n&&me.gia+" "+Lr[Lt.type]+" "+n,Lt.view&&"h\u01B0\u1EDBng nh\xECn \u0111\u1EB9p"].filter(Boolean).join(", ")}`:`<b>${ud(me.khu2?s:Ve.t)}</b>, \u0111ang xem ${me.gia} ${Lr[Lt.type]}`;let r="";if(n&&t.length<8){let a=nx.filter(o=>o!==Lt.type).map(o=>[o,Ve.t.filter(l=>l.p[o]&&pd(l.p[o])&&(!Lt.view||l.vr===2)).length]).filter(o=>o[1]);a.length?r=(t.length?"Mu\u1ED1n th\xEAm l\u1EF1a ch\u1ECDn? ":`Kh\xF4ng ${me.dv} n\xE0o c\xF3 ${me.gia} ${Lr[Lt.type]} ${n}. `)+`V\u1EDBi t\u1EA7m n\xE0y, th\u1EED xem: ${a.map(([o,l])=>`<button type="button" class="lk" data-settype="${o}">${Lr[o]} (${l} ${me.dv})</button>`).join(" ")}`:t.length||(r="Ch\u01B0a c\xF3 t\xF2a n\xE0o kh\u1EDBp. Anh/Ch\u1ECB n\u1EDBi kho\u1EA3ng gi\xE1 ho\u1EB7c b\u1ECF l\u1ECDc h\u01B0\u1EDBng nh\xECn.")}ce("#hint").innerHTML=r,ce("#hint").hidden=!r,ce("#list").innerHTML=e?t.map(a=>{let o=Vs(a),l=n?ix(a):0;return`<li><button type="button" data-toa="${a.k}"><b>${Ke(a.n)}</b><span class="lp">${es(o)}</span><small>${Ke(Ve.z[a.z].e||Ve.z[a.z].n)}${n?` \xB7 ${a.l.length?l+" tin rao trong t\u1EA7m":o&&o[1]==="k"?"kho\u1EA3ng tham kh\u1EA3o":"ch\u01B0a c\xF3 tin ri\xEAng"}`:""}</small></button></li>`}).join(""):"",ce("#listbox").hidden=!e||!t.length,Uh(),Be&&Be.sync()}function Kl(i,t){Lt.sel=i,Uh(),Be&&(Be.sync(),t&&Be.fly(i))}function Uh(){let i=ce("#panel"),t=Ve.by[Lt.sel],e=ce("#mini");if(e.hidden=!t,i.parentNode.classList.toggle("co-toa",!!t),!t){i.innerHTML=ce("#ptpl").innerHTML;return}let n=Ve.z[t.z],s=Vs(t);e.innerHTML=`<b>${Ke(t.n)}</b> ${es(s)} <span>Xem \u01B0u, nh\u01B0\u1EE3c \u0111i\u1EC3m \u2193</span>`;let r=me.chung(n),a=(f,d)=>{let M=t.p[f];return M?M[1]==="k"?`<tr${f===Lt.type?' class="on"':""}><th>${d}</th><td><b>${es(M)}</b></td><td><small>${Ke(M[5]||"kho\u1EA3ng tham kh\u1EA3o")}</small></td></tr>`:`<tr${f===Lt.type?' class="on"':""}><th>${d}</th><td><b>${es(M)}</b></td><td>${si(M[3])===si(M[4])?si(M[3]):si(M[3])+"\u2013"+si(M[4])} t\u1EF7<small>${M[1]==="o"?M[2]+" tin c\u1EE7a t\xF2a":M[2]+" tin "+r}</small></td></tr>`:`<tr><th>${d}</th><td colspan="2">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</td></tr>`},o=(f,d)=>{let M=t.p[f];return M?`<tr${f===Lt.type?' class="on"':""}><th>${d}</th><td colspan="2"><b>${es(M)}</b><small>${Ke(M[5]||"")}</small></td></tr>`:""},l=f=>"<ul>"+f.map(d=>`<li>${Ke(d)}</li>`).join("")+"</ul>",h=f=>Math.max(1,Math.round(f*75/1e3/20*60)),c=Object.entries(t.w).sort((f,d)=>f[1]-d[1]).map(([f,d])=>`<li><span>${f}</span><b>${d<=15?`${d} ph\xFAt \u0111i b\u1ED9`:`${h(d)} ph\xFAt \u0111i xe`}</b></li>`).join(""),p=t.p.a&&t.p.a[1]==="o",u=Ve.am.map((f,d)=>[d,f.xe&&!f.cho?gd(t,f):1e9]).sort((f,d)=>f[1]-d[1])[0];i.innerHTML=`<div class="ph1"><div><p class="eyebrow">${Ke(n.e||n.n)}</p><h2>${Ke(t.n)}</h2></div><button type="button" id="pclose" aria-label="\u0110\xF3ng">\xD7</button></div>
  <p class="pmeta">${t.mo?Ke(t.mo):`${t.f} t\u1EA7ng${t.u?` \xB7 ${t.u.toLocaleString("vi-VN")} c\u0103n`:""}`} \xB7 ${Ke(n.h)}</p>
  ${t.ap?`<p class="warn">${Ke(typeof t.ap=="string"?t.ap:"V\u1ECB tr\xED t\xF2a n\xE0y tr\xEAn b\u1EA3n \u0111\u1ED3 l\xE0 g\u1EA7n \u0111\xFAng: t\xE0i li\u1EC7u em c\xF3 ch\u1EC9 r\xF5 l\xF4 \u0111\u1EA5t, ch\u01B0a r\xF5 t\xF2a n\xE0o \u0111\u1EE9ng tr\u01B0\u1EDBc, t\xF2a n\xE0o \u0111\u1EE9ng sau.")}</p>`:""}
  ${t.th?`<table class="ptab ptk"><caption>Kho\u1EA3ng ${me.gia}</caption><tbody>${me.HANGTT.map(f=>o(...f)).join("")}</tbody></table>`:`<table class="ptab"><caption>${t.p.a&&t.p.a[1]==="k"?"M\u1EE9c gi\xE1 d\u1EF1 ki\u1EBFn":"Gi\xE1 rao trung b\xECnh"}</caption><tbody>${me.HANG.map(f=>a(...f)).join("")}</tbody></table>`}
  ${n.gia?`<p class="warn">${Ke(n.gia)}</p>`:p||t.th?"":t.p.a?`<p class="warn">D\u1EA5u \u2248: t\xF2a n\xE0y qu\xE1 \xEDt tin rao n\xEAn d\xF9ng s\u1ED1 c\u1EE7a ${r}.</p>`:'<p class="warn">Ch\u1EE7 \u0111\u1EA7u t\u01B0 ch\u01B0a c\xF4ng b\u1ED1 t\xEAn t\xF2a n\xE0y n\xEAn em ch\u01B0a g\u1EAFn gi\xE1.</p>'}
  <h3>${t.th?"V\u1ECB tr\xED":"H\u01B0\u1EDBng nh\xECn"} ${t.vr===2?'<span class="tag2">H\u01B0\u1EDBng \u0111\u1EB9p</span>':""}</h3><p>${Ke(t.v)}${t.th?"":` <small>${t.vs==="r"?"Theo ghi ch\xFA trong tin rao.":"Suy t\u1EEB v\u1ECB tr\xED tr\xEAn b\u1EA3n \u0111\u1ED3, ch\u01B0a ki\u1EC3m t\u1EA1i c\u0103n."}</small>`}</p>
  ${t.eco?`<p class="eco">${me.chuEco} <button type="button" class="lk" data-goc="ecopark" data-tu="${t.k}">Xem th\u1EED h\u01B0\u1EDBng n\xE0y v\u1EC1 \u0111\xEAm</button></p>`:""}
  <h3>V\xEC sao c\xF3 gi\xE1 n\xE0y</h3><p>${Ke(n.why)}</p>
  <div class="pc"><div class="pro"><h3>\u01AFu \u0111i\u1EC3m</h3>${l(n.pro)}</div><div class="con"><h3>Nh\u01B0\u1EE3c \u0111i\u1EC3m</h3>${l(n.con)}</div></div>
  <h3>Ch\u1ED7 \u0111\u1EC3 \xF4 t\xF4</h3><p class="oto">${n.xe?Ke(n.xe):`${n.ham?`<b>${n.ham} t\u1EA7ng h\u1EA7m.</b>`:"<b>Em ch\u01B0a c\xF3 t\xE0i li\u1EC7u ghi s\u1ED1 t\u1EA7ng h\u1EA7m.</b>"} Nh\xE0 \u0111\u1EC3 xe nhi\u1EC1u t\u1EA7ng g\u1EA7n nh\u1EA5t: <button type="button" class="lk" data-xe="${u[0]}">${Ke(Ve.am[u[0]].n)}</button>, kho\u1EA3ng ${u[1]} ph\xFAt \u0111i b\u1ED9. ${n.ham===1?"Nh\xE0 c\xF3 \xF4 t\xF4 n\xEAn h\u1ECFi ban qu\u1EA3n l\xFD c\xF2n su\u1EA5t g\u1EEDi th\xE1ng kh\xF4ng, r\u1ED3i m\u1EDBi \u0111\u1EB7t c\u1ECDc.":"Su\u1EA5t g\u1EEDi th\xE1ng v\xE0 m\u1EE9c ph\xED c\u1EA7n h\u1ECFi ban qu\u1EA3n l\xFD t\u1EA1i th\u1EDDi \u0111i\u1EC3m mua."}${n.xeq?" "+Ke(n.xeq):""}`}</p>
  <h3>C\u01B0 d\xE2n \u0111\u01B0\u1EE3c d\xF9ng</h3>${l(n.am)}
  <h3>\u0110i l\u1EA1i trong khu</h3><ul class="walk">${c}</ul><p class="tiny">\u01AF\u1EDBc t\xEDnh t\u1EEB b\u1EA3n \u0111\u1ED3: \u0111i b\u1ED9 4,5 km/gi\u1EDD, xe 20 km/gi\u1EDD, ch\u01B0a t\xEDnh th\u1EDDi gian ch\u1EDD thang m\xE1y v\xE0 g\u1EEDi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">H\u1ECFi c\u0103n ${t.th?"":"t\xF2a "}${Ke(t.n)}</a>${n.u?`<a class="btn btn-ghost" href="${n.u}">Trang ${Ke(n.n)}</a>`:""}</div>`,i.scrollTop=0}var gd=(i,t)=>Math.max(1,Math.round(Math.hypot(i.c[0]-t.x,i.c[1]-t.y)*2.95*1.35/75)),rx=i=>Ve.t.map(t=>[t,gd(t,i)]).sort((t,e)=>t[1]-e[1]).slice(0,4),Dr=0,_d=-999;function Nr(i){Dr=(i+Ve.am.length)%Ve.am.length;let t=Ve.am[Dr],e=ce("#amdlg");ce("#amimg").src=`ti/${t.k}.webp`,ce("#amimg").alt=t.n,ce("#amname").textContent=t.n,ce("#amkind").textContent={c:"\u1EA2nh ch\u1EE5p",p:"\u1EA2nh ph\u1ED1i c\u1EA3nh",m:"\u1EA2nh minh h\u1ECDa",b:"H\xECnh d\u1EF1ng tr\xEAn b\u1EA3n \u0111\u1ED3 n\xE0y"}[t.l],ce("#amtext").textContent=t.d,ce("#amnear").innerHTML=rx(t).map(([n,s])=>`<button type="button" class="fc" data-toa="${n.k}">${Ke(n.s||n.n)} <small>${s} ph\xFAt</small></button>`).join(""),ce("#amsee").hidden=!Be,e.open||e.showModal(),e.scrollTop=0}async function ax(){let i=ce("#stage"),t=ce("#gl"),e=ce("#labels"),n=ce("#lines"),s=i.clientWidth<700||matchMedia("(pointer: coarse)").matches,r=new Gl({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,s?1.75:2);r.setPixelRatio(a),r.toneMapping=ba,r.toneMappingExposure=1.06,r.shadowMap.enabled=!0,r.shadowMap.type=Ps,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let o=new os,l=new Dn(34,1,6,9500);o.fog=new Kr(14674150,1100,4700);let h=new _a(13624309,9212528,1),c=new va(16770751,3.6);c.position.set(-560,470,330),c.castShadow=!0;{let A=c.shadow.camera;[A.right,A.top]=me.bong,A.left=-A.right,A.bottom=-A.top,A.near=50,A.far=1700,c.shadow.mapSize.setScalar(s?2048:4096),c.shadow.bias=-6e-4,c.shadow.normalBias=.9}o.add(h,c);let p=(A,q,J=0)=>new Z(A-pn,J,q-mn);await Ba();let u=await hd(o,r,Ve,s,Ba),f={},d=[],M=[],g={},m=ld(),y=new An(1,1).rotateX(-Math.PI/2),x=new on,S=new En({color:14042437,side:2,transparent:!0,opacity:.9});for(let A of Ve.t){(!g[A.z]||A.th)&&await Ba();let q=g[A.z]||(g[A.z]=A.th?me.matnha(A,s):Dh(Pr[A.z],A.z==="lop",s)),[J,dt,Ct,Yt,Ae,ge]=A.th?me.khoinha(A,Ve,s):cd(A),Ee=Sn(s,{map:q.map,roughnessMap:q.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:q.dim,emissiveIntensity:0}),nn=Sn(s,{vertexColors:!0,roughness:.85,emissive:16755002,emissiveIntensity:0});[[J,Ee],[dt,nn]].forEach(([It,Zt])=>{let ee=new ie(It,Zt);ee.castShadow=ee.receiveShadow=!0,ee.userData.k=A.k,o.add(ee),A.th||(d.push(ee),M.push(ee))});let zn=null;if(A.th){let It=new ie(Ae,S);It.visible=!1,It.userData.k=A.k,o.add(It),d.push(It),zn=new ie(ge,S),zn.visible=!1,o.add(zn)}let He=Sn(s,{color:Pr[A.z][3],vertexColors:!0,roughness:.8,emissive:16755002,emissiveIntensity:0});if(!s&&!A.th){let It=new Tn(m,He,Yt.length/6);for(let Zt=0;Zt<Yt.length;Zt+=6)x.position.set(Yt[Zt],Yt[Zt+1],Yt[Zt+2]),x.rotation.y=-Yt[Zt+3]+(Yt[Zt+4]<0?Math.PI:0),x.scale.set(Yt[Zt+5],ts,.95),x.updateMatrix(),It.setMatrixAt(Zt/6,x.matrix);It.receiveShadow=!0,o.add(It),M.push(It)}let un=new ie(y,new En({map:u.halo,transparent:!0,opacity:0,depthWrite:!1,blending:Ii,fog:!1}));un.position.set(A.c[0]-pn,.9,A.c[1]-mn),un.scale.set(78,1,78),un.renderOrder=5,un.visible=!1,o.add(un);let kn=document.createElement("button");kn.type="button",kn.className="gtag",kn.tabIndex=-1,kn.dataset.toa=A.k,e.appendChild(kn),f[A.k]={t:A,m:Ee,top:nn,bm:He,bc:new re(Pr[A.z][3]),halo:un,fx:q,e:kn,vien:zn,a:p(A.c[0],A.c[1],Ct+7),hy:Ct,cur:0,dim:0,w:0}}await Ba();let R=new ie(new ua(24,28,48),S);R.rotation.x=-Math.PI/2,R.visible=!1,o.add(R);let v=me.marks(ni).map(([A,q,J,dt=3,Ct=0])=>{let Yt=document.createElement("span");return Yt.className="mk",Yt.textContent=A,e.appendChild(Yt),{e:Yt,n:A,k:Ct,a:p(q,J,dt)}}),_=Ve.am.map((A,q)=>{let J=document.createElement("button");return J.type="button",J.className="am",J.tabIndex=-1,J.innerHTML=`<img src="ti/${A.k}-nho.webp" width="228" height="152" alt="" decoding="async"><span>${Ke(A.n)}</span>`,J.onclick=()=>Nr(q),e.appendChild(J),{e:J,q:A,a:p(A.x,A.y,A.h)}}),w=Ve.env.nk.filter(A=>A[6]).map(A=>{let q=document.createElement("span");return q.className="nk nk-"+({ten:"s",bad:"s",bas:"s",foot:"s",gym:"s",pool:"w",poolr:"w",pond:"w",splash:"w",jap:"g",yoga:"g",play:"k",gard:"g",lawn:"g",gazebo:"g",petal:"g",bbq:"k"}[A[0]]||"p"),q.textContent=A[6],e.appendChild(q),{e:q,z:me.nkz[A[7]]||A[7],a:p(A[1],A[2],{light:13,clock:15,eiffel:13}[A[0]]||3.5)}}),k=Ve.am.map((A,q)=>({q:A,i:q})).filter(A=>A.q.xe).map(({q:A,i:q})=>{let J=document.createElement("button");return J.type="button",J.className=A.cho?"xe cho":"xe",J.tabIndex=-1,J.innerHTML=`<b>P</b><span>${Ke(A.n)}</span>`,J.setAttribute("aria-label",A.n),J.title=A.n,J.onclick=()=>Nr(q),e.appendChild(J),{e:J,q:A,a:p(A.x,A.y,A.h)}}),C=new Xl(l,t);t.style.touchAction="pan-y",t.addEventListener("touchmove",A=>{A.touches.length>1&&A.cancelable&&A.preventDefault()},{passive:!1}),t.addEventListener("pointercancel",()=>{ht=null,C.enableDamping=!1,C.update(),C.enableDamping=!Oi}),C.enableDamping=!Oi,C.dampingFactor=s?.09:.12,s&&(C.rotateSpeed=.75),C.maxPolarAngle=1.5,C.minPolarAngle=.12,C.minDistance=130,C.maxDistance=1900,C.enableZoom=!0,C.zoomSpeed=.9;let G=!1;t.addEventListener("pointerdown",()=>{G=!0}),i.addEventListener("pointerleave",A=>{A.pointerType==="mouse"&&(G=!1)}),t.addEventListener("wheel",A=>{!G&&!A.ctrlKey&&A.stopImmediatePropagation()},{capture:!0});let D=0,T=0,L=0,B=0,V=!0,U=0,$=null,O=0,W=()=>{let[A,q,J]=me.nha(T<700,T/L),dt=p(...q);return[dt.clone().add(new Z(...J).multiplyScalar(A)),dt]},Q=(A,q)=>{if(Oi){l.position.copy(A),C.target.copy(q),C.update(),V=!0;return}$={t0:performance.now(),a:l.position.clone(),b:A,c:C.target.clone(),d:q},V=!0},j=()=>{let A=i.getBoundingClientRect();if(!A.width)return;let q=!T;T=A.width,L=A.height;let J=innerWidth>1e3&&ce(".qc-dock")?.getBoundingClientRect();if(B=J&&J.width?Math.max(0,A.right-J.left+8):0,r.setSize(T,L,!1),l.aspect=T/L,l.updateProjectionMatrix(),q){let[dt,Ct]=W();l.position.copy(dt),C.target.copy(Ct),C.update()}V=!0};new ResizeObserver(j).observe(i),j(),C.addEventListener("change",()=>{V=!0;let A=C.target,[q,J]=me.gh;A.x=Math.max(-q,Math.min(q,A.x)),A.z=Math.max(-J,Math.min(J,A.z))}),C.addEventListener("start",()=>{$=null,gt=!1}),C.addEventListener("end",()=>{let A=jt[le];A&&(Math.hypot(C.target.x-A.a.x,C.target.z-A.a.z)>A.r*1.7+20||l.position.distanceTo(C.target)>760)&&(le=null,V=!0)}),s&&e.classList.add("touch");let et=A=>{if(!s)return null;let q=t.getBoundingClientRect(),J=A.clientX-q.left,dt=A.clientY-q.top,Ct=null;for(let Yt of $t)if(Yt.e.onclick||Yt.e.dataset.toa){let Ae=Yt.x-5,ge=Yt.y-5;if(J>=Ae&&J<=Ae+Yt.w+10&&dt>=ge&&dt<=ge+Yt.h+10){let Ee=Math.hypot(J-Yt.x-Yt.w/2,dt-Yt.y-Yt.h/2);(!Ct||Ee<Ct.d)&&(Ct={e:Yt.e,d:Ee})}}return Ct&&Ct.e},X=new Ma,tt=new zt,ht=null,ft=A=>{let q=t.getBoundingClientRect();tt.set((A.clientX-q.left)/q.width*2-1,-(A.clientY-q.top)/q.height*2+1),X.setFromCamera(tt,l);let J=X.intersectObjects(d)[0];return J&&J.object.userData.k};t.addEventListener("pointerdown",A=>ht=[A.clientX,A.clientY]),t.addEventListener("pointerup",A=>{if(ht&&Math.hypot(A.clientX-ht[0],A.clientY-ht[1])<(s?10:6)){let q=et(A);if(q){_d=performance.now(),q.click(),ht=null;return}let J=ft(A);J&&Kl(J,!1)}ht=null}),t.addEventListener("pointermove",A=>{A.pointerType==="mouse"&&!A.buttons&&(t.style.cursor=ft(A)?"pointer":"grab")});let rt=A=>{let q=l.position.clone().sub(C.target).multiplyScalar(A),J=q.length();q.setLength(Math.max(C.minDistance,Math.min(C.maxDistance,J))),Q(C.target.clone().add(q),C.target.clone())};ce("#zin").onclick=()=>rt(.7),ce("#zout").onclick=()=>rt(1.4),ce("#rot").onclick=()=>{let A=l.position.clone().sub(C.target).applyAxisAngle(new Z(0,1,0),Math.PI/4);Q(C.target.clone().add(A),C.target.clone())},ce("#sun").onclick=()=>{let A=!Zl();Se=!1,Lt.dusk=A===Yn()?null:A,Be&&Be.sync()},ce("#apt").onclick=()=>Be.mode("apt"),ce("#amb").onclick=()=>{Lt.amk=null,Be.mode("am")},ce("#nkb").onclick=()=>Be.mode("nk"),ce("#home").onclick=()=>{le=null,gt=!1,we();let[A,q]=W();Q(A,q)};let Vt=new re(14411240),nt=new re(1780560),H=new re(16768948),st=new re(10335487),_t=new re(14083829),vt=new re(7637172),kt=new re(16777215),Ht=new re(5988224),he=new re(16767428),jt={};Object.values(f).forEach(A=>{(jt[A.t.z]||(jt[A.t.z]={z:A.t.z,L:[],a:new Z})).L.push(A)}),Object.values(jt).forEach(A=>{A.L.forEach(J=>A.a.add(J.a)),A.a.divideScalar(A.L.length),A.r=Math.max(26,...A.L.map(J=>Math.hypot(J.a.x-A.a.x,J.a.z-A.a.z)+(J.t.r||12))),A.hy=Math.max(...A.L.map(J=>J.hy)),A.a.y=A.hy+7;let q=A.e=document.createElement("button");q.type="button",q.className="gz",q.tabIndex=-1,e.appendChild(q),q.onclick=()=>{if(A.L[0].t.th&&!Lt.nk){le=A.z,Kl(A.L[0].t.k,!0);return}le=A.z;let J=ve(Lt.nk||Lt.am?1.15:.8).setLength(Lt.nk?Math.min(T<700?480:340,Math.max(150,A.r*(T<700?5.4:3.9))):T<700?600:500),dt=A.a.clone();dt.y=Lt.nk?0:20,Q(dt.clone().add(J),dt)}});let ve=A=>{let q=l.position.clone().sub(C.target),J=Math.hypot(q.x,q.z)||1;return q.y=Math.max(q.y,J*A),q},Se=!1,we=()=>{Se&&(Se=!1,Lt.dusk=null,Be.sync())},le=null,gt=!1,N=(A,q)=>A.flatMap(J=>q.map(dt=>[dt,J])).sort((J,dt)=>Math.hypot(J[0],J[1]*1.2)-Math.hypot(dt[0],dt[1]*1.2)),Ot=[[0,6],[0,24],[0,42],[0,60]],At=N([-26,-14,-5,4,14,24,34],[0,-14,14,-26,26,-38,38]),Ft=N([6,28,50,72,94,116],[0,-40,40,-80,80]),pt=[];for(let A of[6,24,42,60,80,105,130])for(let q of[0,-35,35,-65,65,-95,95])pt.push([q,A]);for(let A of[-14,-36])for(let q of[-60,60,-95,95])pt.push([q,A]);pt.sort((A,q)=>Math.hypot(A[0],A[1])-Math.hypot(q[0],q[1]));for(let A of[-140,140,-185,185])for(let q of[0,30,60,-30])pt.push([A,q]);for(let A of[-16,-38,-60])for(let q of[0,30,-30,55,-55,80,-80,110,-110])pt.push([q,A]);let $t=[],xt=(A,q,J,dt,Ct,Yt,Ae,ge)=>{A.style.transform=`translate3d(${q.toFixed(1)}px,${J.toFixed(1)}px,0)`,$t.push({e:A,x:q,y:J,a:dt,dx:q-Ct,dy:J-Yt,w:Ae,h:ge})},bt=(A,q)=>{A._v!==q&&(A._v=q,A.style.visibility=q?"visible":"hidden")},I=new Z;function b(){for(let A of $t){I.copy(A.a).project(l),A.x=(I.x+1)/2*T+A.dx,A.y=(1-I.y)/2*L+A.dy;let q=I.z<1&&A.x>-A.w*.5&&A.x<T-A.w*.5&&A.y>(T<700?58:0)&&A.y<L-8;bt(A.e,q),q&&(A.e.style.transform=`translate3d(${A.x.toFixed(1)}px,${A.y.toFixed(1)}px,0)`)}}let K=me.land,St=ce(".mctl").offsetWidth+22;function yt(){$t.length=0;let A="",q=new Z,J=[[0,0,T<=700?T:St,62]],dt=(It,Zt,ee,Re)=>J.some(Te=>It<Te[2]&&ee>Te[0]&&Zt<Te[3]&&Re>Te[1])?!1:(J.push([It,Zt,ee,Re]),!0),Ct=()=>{let It=T<700,Zt=It?40:58,ee=It?26:34,Re=It?76:96,Te=It?23:27,Pe=Lt.amk==null?_:[_[Lt.amk],..._.filter((Ue,$e)=>$e!==Lt.amk)],Fe=[];for(let Ue of Pe){if(Ue.on=!1,!Lt.am){bt(Ue.e,!1);continue}q.copy(Ue.a).project(l);let $e=(q.x+1)/2*T,Ze=(1-q.y)/2*L;if(q.z>1||$e<14||$e>T-14||Ze<60||Ze>L-6){bt(Ue.e,!1);continue}Fe.push([Ue,$e,Ze])}let ze=(Ue,$e,Ze,E)=>{let Y=E===1?Re:E===2?ee:14,ut=E===1?Zt+7:E===2?ee+6:7,at=E===1?ut+Te:E===2?ut:14;return E===1&&($e<Y/2||$e>T-Y/2||Ze+Te>L)||E<3&&!K.includes(Ue.q.k)&&Fe.some(([ct,Gt,ne])=>ct!==Ue&&Gt>$e-Y/2-6&&Gt<$e+Y/2+6&&ne>Ze-ut-6&&ne<Ze-ut+at+6)||!dt($e-Y/2-2,Ze-ut-2,$e+Y/2+2,Ze-ut+at+1)?!1:(Ue.on=!0,Ue.lv=E,Ue.e.dataset.lv=E,xt(Ue.e,$e-Y/2,Ze-ut,Ue.a,$e,Ze,Y,at),bt(Ue.e,!0),!0)};Fe.filter(([Ue,$e,Ze])=>!ze(Ue,$e,Ze,1)).filter(([Ue,$e,Ze])=>!ze(Ue,$e,Ze,2)).forEach(([Ue,$e,Ze])=>[[0,0],[18,0],[-18,0],[0,18],[0,-18],[30,14],[-30,14]].some(([E,Y])=>ze(Ue,$e+E,Ze+Y,3))||bt(Ue.e,!1))},Yt=[];for(let It of k){if(gt||Lt.am){bt(It.e,!1);continue}It.ws||(It.ws=[0,1].map(Pe=>(It.e.classList.toggle("gon",!Pe),It.e.offsetWidth)),It.k=1),q.copy(It.a).project(l);let Zt=(q.x+1)/2*T,ee=(1-q.y)/2*L,Re=It.ws[0]/2+1,Te=q.z<1&&Zt>Re&&Zt<T-Re&&ee>84&&ee<L+4?[4,16,30].find(Pe=>dt(Zt-Re,ee-Pe-22,Zt+Re,ee-Pe)):0;Te?Yt.push([It,Zt,ee,Te,J[J.length-1]]):bt(It.e,!1)}let Ae=T>=700||l.position.distanceTo(C.target)<620;for(let[It,Zt,ee,Re,Te]of Yt){let Pe=It.ws[1]/2+1,Fe=Ae&&Zt>Pe&&Zt<T-Pe&&!J.some(ze=>ze!==Te&&Zt-Pe<ze[2]&&Zt+Pe>ze[0]&&ee-Re-22<ze[3]&&ee-Re>ze[1])?1:0;Fe&&(Te[0]=Zt-Pe,Te[2]=Zt+Pe),It.k!==Fe&&(It.k=Fe,It.e.classList.toggle("gon",!Fe)),xt(It.e,Zt-It.ws[Fe]/2,ee-Re-22,It.a,Zt,ee,It.ws[Fe],22),bt(It.e,!0)}Lt.am&&Ct();let ge=l.position.distanceTo(C.target)>(T<700?760:660),Ee=Object.values(f).filter(It=>It.on).length,nn=Object.values(jt);for(let It of nn)It.on=!1;let zn=()=>{if(ge)for(let It of nn.filter(Zt=>!Yn()||Zt.n).map(Zt=>(q.copy(Zt.a).project(l),Zt.sy=-q.y,Zt)).sort((Zt,ee)=>Zt.sy-ee.sy)){q.copy(It.a).project(l);let Zt=(q.x+1)/2*T,ee=(1-q.y)/2*L;if(q.z>1||Zt<0||Zt>T||ee<0||ee>L)continue;let Re=!1;for(let[Te,Pe]of pt){if(T<700&&Math.abs(Te)>130)continue;let Fe=Math.max(It.w/2+3,Math.min(T-It.w/2-3-B,Zt+Te));if(ee-Pe-It.h>1&&dt(Fe-It.w/2-3,ee-Pe-It.h-1,Fe+It.w/2+3,ee-Pe+1)&&(Re=!0,It.on=!0,xt(It.e,Fe-It.w/2,ee-Pe-It.h,It.a,Zt,ee,It.w,It.h),Pe>0&&(A+=`M${Fe.toFixed(1)} ${(ee-Pe).toFixed(1)}L${Zt.toFixed(1)} ${(ee+6).toFixed(1)}`)),Re)break}}},He=()=>{let It=w.filter(ee=>{let Re=!le||ee.z===le;return Re||bt(ee.e,!1),Re}),Zt=l.position.distanceTo(C.target);for(let ee of It){let Re=!1;if(Lt.nk&&Zt<(T<700?560:640)){let Te=ee.w||(ee.w=ee.e.offsetWidth),Pe=19;q.copy(ee.a).project(l);let Fe=(q.x+1)/2*T,ze=(1-q.y)/2*L;if(q.z<1&&Fe>Te/2&&Fe<T-Te/2&&ze>60&&ze<L-4){for(let Pn of[4,16,28])if(dt(Fe-Te/2-1,ze-Pn-Pe,Fe+Te/2+1,ze-Pn)){Re=!0,xt(ee.e,Fe-Te/2,ze-Pn-Pe,ee.a,Fe,ze,Te,Pe);break}}}bt(ee.e,Re)}},un=!0;T<700&&un&&zn(),Lt.nk&&He();let kn=Object.values(f).map(It=>(q.copy(It.a).project(l),{o:It,x:(q.x+1)/2*T,y:(1-q.y)/2*L,z:q.z,pr:(It.t.k===Lt.sel?100:0)+(It.on&&Yn()?10:0)+(It.t.z===le?5:0)+(It.t.vr===2?.3:0)-q.z})).sort((It,Zt)=>Zt.pr-It.pr);for(let It of kn){let{o:Zt}=It,ee=Zt.t.k===Lt.sel,Re=(ge||Lt.nk||le&&Zt.t.z!==le&&!Yn())&&!ee,Te=(Re?Zt.wm:Zt.w)||60,Pe=ee?32:Re?16:21,Fe=!1,ze=0,Pn=0,Ms=!gt&&!(ge&&!ee&&(!Yn()||Ee>12))&&!(Lt.am&&!ee)&&!(Lt.nk&&!ee&&(ge||le&&Zt.t.z!==le))&&It.z<1&&It.x>Te/2&&It.x<T-Te/2&&It.y>40&&It.y<L+10;if(Zt.e.classList.toggle("nm",Re),Zt.e.classList.toggle("gt-cur",!ge&&!Lt.nk&&Zt.t.z===le),Ms&&!(Yn()&&!Zt.on&&!ee))for([Pn,ze]of Re?At:Zt.t.z===le?Ft:Ot){let Ue=It.x+Pn;if(Ue>Te/2&&Ue<T-Te/2&&It.y-ze-Pe>1&&dt(Ue-Te/2-1,It.y-ze-Pe,Ue+Te/2+1,It.y-ze)){Fe=!0;break}}bt(Zt.e,Fe),Fe&&(xt(Zt.e,It.x+Pn-Te/2,It.y-ze-Pe,Zt.a,It.x,It.y,Te,Pe),ze>0&&(A+=`M${(It.x+Pn).toFixed(1)} ${(It.y-ze-2).toFixed(1)}L${It.x.toFixed(1)} ${It.y.toFixed(1)}`))}T>=700&&un&&zn(),Lt.nk||He(),Lt.am||Ct();for(let It of nn)bt(It.e,It.on);n.setAttribute("d",A);for(let It of v){if(gt?It.k!==gt:ge&&!It.k||_.some(Pe=>Pe.on&&Pe.q.n.includes(It.n))){bt(It.e,!1);continue}q.copy(It.a).project(l);let Zt=(q.x+1)/2*T,ee=(1-q.y)/2*L,Re=It.w||(It.w=It.e.offsetWidth),Te=q.z<1&&Zt>Re/2&&Zt<T-Re/2&&ee>20&&ee<L-10&&dt(Zt-Re/2,ee-9,Zt+Re/2,ee+9);bt(It.e,Te),Te&&xt(It.e,Zt-Re/2,ee-9,It.a,Zt,ee,Re,18)}}function Pt(){let A=U;o.fog.color.copy(Vt).lerp(nt,A),c.color.copy(H).lerp(st,A),c.intensity=4.1-A*3.2,h.color.copy(_t).lerp(vt,A),h.intensity=s?1.75-A*.75:.8+A*.05,o.environmentIntensity=.55-A*.3,o.environment=A>.5?u.e2:u.e1;let q=!Yn();u.night.forEach(([J,dt,Ct,Yt])=>{J[dt]=Ct+(Yt-Ct)*A});for(let J of Object.values(f)){let dt=J.cur>.02,Ct=J.t.k===Lt.sel;J.m.emissiveMap=dt||q?J.fx.lit:J.fx.dim,J.m.emissiveIntensity=dt?Math.max(A*.8,J.cur*(.5+A*1.5)):A*(q?.8:.4),J.top.emissiveIntensity=J.cur*.3,J.m.color.copy(kt).lerp(Ht,J.dim),Ct&&!dt&&J.m.color.copy(he),J.top.color.copy(J.m.color),J.bm.color.copy(J.bc).multiply(J.m.color),J.bm.emissiveIntensity=dt?J.cur*.3:0,J.halo.visible=dt&&!J.t.th,J.halo.material.opacity=J.cur*.85}}let wt=!s&&!Oi,ot=0,lt=!0,Nt=!1,Wt=0,z=0,mt=0,Rt=0,Ut=0,Bt=null,qt=!1;new IntersectionObserver(A=>{let q=A[A.length-1];lt=q.isIntersecting,document.body.classList.toggle("xem-bd",q.intersectionRatio>.5)},{threshold:[0,.02,.5,.55]}).observe(i);function de(A){if(requestAnimationFrame(de),!lt)return;let q=Math.min(.05,(A-O)/1e3||.016);if(O=A,$){let ge=Math.min(1,(A-$.t0)/700),Ee=1-Math.pow(1-ge,3);l.position.lerpVectors($.a,$.b,Ee),C.target.lerpVectors($.c,$.d,Ee),ge>=1&&($=null),V=!0}C.update();let J=Yn()?1:0,dt=(ge,Ee)=>Oi||Math.abs(ge-Ee)<.01?Ee:ge+(Ee-ge)*Math.min(1,q*7),Ct=dt(U,Zl()?1:0);Ct!==U&&(U=Ct,V=!0);let Yt=dt(D,Lt.nk?1:0);if(Yt!==D){D=Yt;let ge=1-D*.93;M.forEach(Ee=>Ee.scale.y=ge);for(let Ee of Object.values(f))Ee.a.y=Ee.hy*ge+7-D*4;for(let Ee of Object.values(jt))Ee.a.y=Ee.hy*ge+7;(!s||D===0||D===1)&&(r.shadowMap.needsUpdate=!0),V=!0}for(let ge of Object.values(f)){let Ee=dt(ge.cur,J&&ge.on?1:0),nn=dt(ge.dim,J&&!ge.on?1:0);(Ee!==ge.cur||nn!==ge.dim)&&(ge.cur=Ee,ge.dim=nn,V=!0)}if(!V&&Nt&&A-Wt>140&&(Nt=!1,e.classList.remove("mv"),yt()),!V){Ut=0,Rt=0,wt&&A-ot>50&&(ot=A,u.water.offset.set(A*6e-6,A*4e-6),r.render(o,l));return}V=!1;let Ae=A-Wt<500;if(Wt=A,Pt(),r.render(o,l),Ae&&(Rt++,Ut+=Math.min(120,A-mt),Rt>=14)){let ge=Ut/Rt,Ee=nn=>{a=nn,r.setPixelRatio(nn),r.setSize(T,L,!1),r.render(o,l)};Rt=Ut=0,Bt&&ge>Bt[0]*.88?(Ee(Bt[1]),qt=!0):!qt&&ge>23&&a>1?(Bt=[ge,a],Ee(Math.max(1,a-(ge>40?.5:.25)))):Bt=null}mt=A,Ae&&!Nt&&(Nt=!0,e.classList.add("mv")),Nt&&A-z<330?b():(z=A,yt())}{let A=new Set;o.traverse(q=>{let J=q.material;if(J)for(let dt of["map","emissiveMap"])J[dt]&&A.add(J[dt])}),Object.values(g).forEach(q=>A.add(q.lit));for(let q of A)r.initTexture(q),await Ba()}t.addEventListener("webglcontextrestored",()=>{r.shadowMap.needsUpdate=!0,V=!0});{let A=Object.values(f);A.forEach(q=>q.halo.visible=!q.t.th),R.visible=!0,await Promise.race([r.compileAsync(o,l),new Promise(q=>setTimeout(q,5e3))]),A.forEach(q=>q.halo.visible=!1),R.visible=!1}return requestAnimationFrame(de),typeof THU<"u"&&THU&&(window.__m={cam(A,q,J,dt,Ct,Yt){Lt.dusk=Yt,Be.sync();let Ae=p(A,q);Q(Ae.clone().add(new Z(Math.sin(Ct)*Math.cos(dt),Math.sin(dt),Math.cos(Ct)*Math.cos(dt)).multiplyScalar(J)),Ae)}}),{sync(){let A=Zl(),q=ce("#sun");i.classList.toggle("dusk",A),q.setAttribute("aria-pressed",A),q.setAttribute("aria-label",A?"T\u1EAFt \u0111\xE8n, v\u1EC1 c\u1EA3nh ban ng\xE0y":"L\xEAn \u0111\xE8n, xem c\u1EA3nh ban \u0111\xEAm"),q.querySelector("span").textContent=A?"T\u1EAFt \u0111\xE8n":"L\xEAn \u0111\xE8n";for(let Ct of Object.values(f)){Ct.on=md(Ct.t);let Yt=Vs(Ct.t);Ct.e.innerHTML=`<b>${Ke(Ct.t.s||Ct.t.n)}</b><s>${Ke(Ct.t.s||Ct.t.k)}</s> <i>${Yt?es(Yt):"ch\u01B0a c\xF3 gi\xE1"}</i>`,Ct.e.className="gtag"+(Yn()&&Ct.on?" lit":"")+(Ct.t.k===Lt.sel?" sel":""),Ct.e.setAttribute("aria-label",`${Ct.t.n}, ${es(Yt)}`)}let J=Object.values(f);J.forEach(Ct=>{Ct.w=Ct.e.offsetWidth}),J.forEach(Ct=>Ct.e.classList.add("nm")),J.forEach(Ct=>{Ct.wm=Ct.e.offsetWidth}),J.forEach(Ct=>Ct.e.classList.remove("nm"));for(let Ct of Object.values(jt)){let Yt=Yn()?Ct.L.filter(He=>He.on):Ct.L,Ae=Yt.map(He=>Vs(He.t)).filter(Boolean),ge=Ae.map(He=>He[0]),Ee=Math.min(...ge),nn=Math.max(...ge),zn=Ae.length&&Ae.every(He=>He[1]!=="o")?"\u2248":"";Ct.n=Yt.length,Ct.e.className="gz"+(Yn()?" lit":""),Ct.e.innerHTML=`<u style="background:${Pr[Ct.z][4]}"></u><i>${Ke(me.ten(Ve.z[Ct.z].n,T<700))}</i><b>${Ct.L[0].t.th?es(Vs(Ct.L[0].t)):Ae.length&&Ae.every(He=>He[1]==="k")?es(["","k",0,Math.min(...Ae.map(He=>He[3])),Math.max(...Ae.map(He=>He[4]))]):Ae.length?zn+(si(Ee)===si(nn)?si(Ee):si(Ee)+"\u2013"+si(nn))+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1"}</b>${Yn()&&!Ct.L[0].t.th?`<small>${Yt.length} t\xF2a</small>`:""}`}for(let Ct of Object.values(jt))Ct.w=Ct.e.offsetWidth,Ct.h=Ct.e.offsetHeight;let dt=f[Lt.sel];R.visible=!!dt&&!dt.t.th,dt&&R.position.set(dt.a.x,2,dt.a.z);for(let Ct of Object.values(f))Ct.vien&&(Ct.vien.visible=Ct===dt);V=!0},view(A,q){if((Lt.am||Lt.nk)&&Be.mode("apt"),le=null,gt=!1,A==="ecopark"){let Yt=f[q&&Ve.by[q].eco?q:me.toaEco],Ae=p(...ni),ge=Ae.sub(Yt.a).setY(0).normalize(),Ee=new Z(Yt.a.x,Yt.hy*.86,Yt.a.z).addScaledVector(ge,30),nn=Ee.clone().addScaledVector(ge,150);nn.y-=13,Zl()||(Lt.dusk=Se=!0,Be.sync()),Q(Ee,nn),gt=2;return}we();let J=me.goc[A];if(!J){Be.home();return}let[dt,Ct]=J.map(Yt=>p(...Yt));T<700&&(dt=Ct.clone().add(dt.sub(Ct).multiplyScalar(1.25))),Q(dt,Ct),gt=1,V=!0},fly(A){gt=!1,we();let q=f[A],J=l.position.clone().sub(C.target).setLength(q.t.r?Math.max(T<700?420:330,q.t.r*(T<700?4.6:3.1)):T<700?420:380);q.t.r&&J.copy(ve(.75).setLength(J.length()));let dt=q.a.clone();dt.y=Lt.nk?0:q.a.y*.5,Q(dt.clone().add(J),dt)},mode(A){Lt.am=A==="am",Lt.nk=A==="nk",[["#apt",A==="apt"],["#amb",Lt.am],["#nkb",Lt.nk]].forEach(([q,J])=>ce(q).setAttribute("aria-pressed",J)),e.classList.toggle("noi",Lt.nk),e.classList.toggle("amon",Lt.am);for(let q of Object.values(f).filter(J=>!J.t.th))for(let[J,dt]of[[q.m,.34],[q.top,.5],[q.bm,.12]])J.transparent=Lt.am,J.opacity=Lt.am?dt:1,J.needsUpdate=!0;if(r.shadowMap.needsUpdate=!0,Be.sync(),Lt.am&&!le&&Lt.amk==null&&l.position.distanceTo(C.target)>700){let q=p(...me.tam.am[T<700?0:1]);Q(q.clone().add(ve(1.05).setLength(T<700?1640:1180)),q)}if(Lt.nk){gt=!1;let q=l.position.distanceTo(C.target)>700,J=q?p(...me.tam.nk[T<700?0:1]):C.target.clone();J.y=0;let dt=ve(1.15);q&&dt.setLength(T<700?900:700),Q(J.clone().add(dt),J)}},home(){le=null,gt=!1,Se=!1;let[A,q]=W();Q(A,q)},see(A){gt=!1;let q=_[A],J=l.position.clone().sub(C.target);J.y=Math.max(J.y,J.length()*.55),J.setLength(T<700?470:430),Q(q.a.clone().add(J),q.a.clone())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
