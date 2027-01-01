(()=>{var ps={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yu=0,Uc=1,vu=2;var Ps=1,Mu=2,vr=3,gs=0,_n=1,an=2,Ls=0,Mr=1,Ri=2,Fc=3,Oc=4,Su=5;var Ds=100,bu=101,wu=102,Eu=103,Tu=104,Au=200,Ru=201,Cu=202,Iu=203,Bc=204,zc=205,Pu=206,Lu=207,Du=208,Nu=209,Uu=210,Fu=211,Ou=212,Bu=213,zu=214,_o=0,xo=1,yo=2,sr=3,vo=4,Mo=5,So=6,bo=7,Jo=0,ku=1,Gu=2,Ci=0,kc=1,Gc=2,Vc=3,ba=4,Hc=5,Wc=6,Xc=7;var qc=300,qi=301,_s=302,wa=303,Ea=304,Vi=1e3,vi=1001,wo=1002,je=1003,Ko=1004;var Yc=1005;var Dn=1006,Vu=1007;var Ns=1008;var Gn=1009,$c=1010,Zc=1011,Sr=1012,jo=1013,di=1014,Un=1015,pi=1016,Qo=1017,tl=1018,Us=1020,Jc=35902,Kc=35899,jc=1021,Qc=1022,mi=1023,Si=1026,Ii=1027,el=1028,nl=1029,xs=1030,il=1031;var sl=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,fl=37488,dl=37489,Ia=37490,pl=37491,ml=37808,gl=37809,_l=37810,xl=37811,yl=37812,vl=37813,Ml=37814,Sl=37815,bl=37816,wl=37817,El=37818,Tl=37819,Al=37820,Rl=37821,Cl=36492,Il=36494,Pl=36495,Ll=36283,Dl=36284,Pa=36285,Nl=36286;var Xr=2300,Eo=2301,mo=2302,Sc=2303,bc=2400,wc=2401,Ec=2402;var Hu=3200;var La=0,Wu=1,Yi="",mn="srgb",qr="srgb-linear",Yr="linear",ke="srgb";var go=7680;var Xu=519,qu=512,Yu=513,$u=514,th=515,Zu=516,Ju=517,eh=518,nh=519,Ku=35044;var ih="300 es",si=2e3,rr=2001;function _d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var xd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xd.Float16Array=Float16Array);function yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=$r("canvas");return i.style.display="block",i}var Nh={},ar=null;function sh(...i){let t="THREE."+i.shift();ar?ar("log",t,...i):console.log(t,...i)}function Qu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xe(...i){i=Qu(i);let t="THREE."+i.shift();if(ar)ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function _e(...i){i=Qu(i);let t="THREE."+i.shift();if(ar)ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Mi(...i){let t=i.join(" ");t in Nh||(Nh[t]=!0,xe(...i))}function tf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ef={[_o]:_o,[yo]:So,[vo]:vo,[sr]:Mo,[xo]:xo,[So]:yo,[bo]:bo,[Mo]:sr},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=1234567,Gr=Math.PI/180,or=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function rh(i,t){return(i%t+t)%t}function vd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Md(i,t,e){return i!==t?(e-i)/(t-i):0}function Vr(i,t,e){return(1-e)*i+e*t}function Sd(i,t,e,n){return Vr(i,t,1-Math.exp(-e*n))}function bd(i,t=1){return t-Math.abs(rh(i,t*2)-t)}function wd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ed(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Td(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ad(i,t){return i+Math.random()*(t-i)}function Rd(i){return i*(.5-Math.random())}function Cd(i){i!==void 0&&(Uh=i);let t=Uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Id(i){return i*Gr}function Pd(i){return i*or}function Ld(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Da(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),g=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*c,l*f,l*u,o*h);break;case"YZY":i.set(l*u,o*c,l*f,o*h);break;case"ZXZ":i.set(l*f,l*u,o*c,o*h);break;case"XZX":i.set(o*c,l*m,l*g,o*h);break;case"YXY":i.set(l*g,o*c,l*m,o*h);break;case"ZYZ":i.set(l*m,l*g,o*c,o*h);break;default:xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function sf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ul={DEG2RAD:Gr,RAD2DEG:or,generateUUID:Fs,clamp:Ce,euclideanModulo:rh,mapLinear:vd,inverseLerp:Md,lerp:Vr,damp:Sd,pingpong:bd,smoothstep:wd,smootherstep:Ed,randInt:Td,randFloat:Ad,randFloatSpread:Rd,seededRandom:Cd,degToRad:Id,radToDeg:Pd,isPowerOfTwo:Ld,ceilPowerOfTwo:Dd,floorPowerOfTwo:Da,setQuaternionFromProperEuler:Nd,normalize:sf,denormalize:nf},zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],f=n[s+3],u=r[a+0],g=r[a+1],m=r[a+2],S=r[a+3];if(f!==S||l!==u||h!==g||c!==m){let _=l*u+h*g+c*m+f*S;_<0&&(u=-u,g=-g,m=-m,S=-S,_=-_);let d=1-o;if(_<.9995){let y=Math.acos(_),x=Math.sin(y);d=Math.sin(d*y)/x,o=Math.sin(o*y)/x,l=l*d+u*o,h=h*d+g*o,c=c*d+m*o,f=f*d+S*o}else{l=l*d+u*o,h=h*d+g*o,c=c*d+m*o,f=f*d+S*o;let y=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=y,h*=y,c*=y,f*=y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],f=r[a],u=r[a+1],g=r[a+2],m=r[a+3];return t[e]=o*m+c*f+l*g-h*u,t[e+1]=l*m+c*u+h*f-o*g,t[e+2]=h*m+c*g+o*u-l*f,t[e+3]=c*m-o*f-l*u-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),f=o(r/2),u=l(n/2),g=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*c*f+h*g*m,this._y=h*g*f-u*c*m,this._z=h*c*m+u*g*f,this._w=h*c*f-u*g*m;break;case"YXZ":this._x=u*c*f+h*g*m,this._y=h*g*f-u*c*m,this._z=h*c*m-u*g*f,this._w=h*c*f+u*g*m;break;case"ZXY":this._x=u*c*f-h*g*m,this._y=h*g*f+u*c*m,this._z=h*c*m+u*g*f,this._w=h*c*f-u*g*m;break;case"ZYX":this._x=u*c*f-h*g*m,this._y=h*g*f+u*c*m,this._z=h*c*m-u*g*f,this._w=h*c*f+u*g*m;break;case"YZX":this._x=u*c*f+h*g*m,this._y=h*g*f+u*c*m,this._z=h*c*m-u*g*f,this._w=h*c*f-u*g*m;break;case"XZY":this._x=u*c*f-h*g*m,this._y=h*g*f-u*c*m,this._z=h*c*m+u*g*f,this._w=h*c*f+u*g*m;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],f=e[10],u=n+o+f;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(c-l)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(c-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+c)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(l+c)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*h+a*f-o*c,this.y=n+l*c+o*h-r*f,this.z=s+l*f+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new W,Fh=new Zn,Se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],f=n[7],u=n[2],g=n[5],m=n[8],S=s[0],_=s[3],d=s[6],y=s[1],x=s[4],M=s[7],E=s[2],v=s[5],p=s[8];return r[0]=a*S+o*y+l*E,r[3]=a*_+o*x+l*v,r[6]=a*d+o*M+l*p,r[1]=h*S+c*y+f*E,r[4]=h*_+c*x+f*v,r[7]=h*d+c*M+f*p,r[2]=u*S+g*y+m*E,r[5]=u*_+g*x+m*v,r[8]=u*d+g*M+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=c*a-o*h,u=o*l-c*r,g=h*r-a*l,m=e*f+n*u+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return t[0]=f*S,t[1]=(s*h-c*n)*S,t[2]=(o*n-s*a)*S,t[3]=u*S,t[4]=(c*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=g*S,t[7]=(n*l-h*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(t,e)),this}rotate(t){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-t)),this}translate(t,e){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jl=new Se,Oh=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){let i={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qr]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var Ne=Ud();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=$r("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fd=0,lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ql(s[a].image)):r.push(Ql(s[a]))}else r=Ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}var Od=0,tc=new W,Nn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=Dn,a=Ns,o=mi,l=Gn,h=i.DEFAULT_ANISOTROPY,c=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Fs(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=qc;Nn.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],f=l[8],u=l[1],g=l[5],m=l[9],S=l[2],_=l[6],d=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-S)<.01&&Math.abs(m-_)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+S)<.1&&Math.abs(m+_)<.1&&Math.abs(h+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(h+1)/2,M=(g+1)/2,E=(d+1)/2,v=(c+u)/4,p=(f+S)/4,w=(m+_)/4;return x>M&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=v/n,r=p/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((_-m)*(_-m)+(f-S)*(f-S)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(_-m)/y,this.y=(f-S)/y,this.z=(u-c)/y,this.w=Math.acos((h+g+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zr=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,h,c,f,u,g,m,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,f,u,g,m,S,_)}set(t,e,n,s,r,a,o,l,h,c,f,u,g,m,S,_){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=h,d[6]=c,d[10]=f,d[14]=u,d[3]=g,d[7]=m,d[11]=S,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),a=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*c,g=a*f,m=o*c,S=o*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=g+m*h,e[5]=u-S*h,e[9]=-o*l,e[2]=S-u*h,e[6]=m+g*h,e[10]=a*l}else if(t.order==="YXZ"){let u=l*c,g=l*f,m=h*c,S=h*f;e[0]=u+S*o,e[4]=m*o-g,e[8]=a*h,e[1]=a*f,e[5]=a*c,e[9]=-o,e[2]=g*o-m,e[6]=S+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*c,g=l*f,m=h*c,S=h*f;e[0]=u-S*o,e[4]=-a*f,e[8]=m+g*o,e[1]=g+m*o,e[5]=a*c,e[9]=S-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*c,g=a*f,m=o*c,S=o*f;e[0]=l*c,e[4]=m*h-g,e[8]=u*h+S,e[1]=l*f,e[5]=S*h+u,e[9]=g*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*h,m=o*l,S=o*h;e[0]=l*c,e[4]=S-u*f,e[8]=m*f+g,e[1]=f,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=g*f+m,e[10]=u-S*f}else if(t.order==="XZY"){let u=a*l,g=a*h,m=o*l,S=o*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=u*f+S,e[5]=a*c,e[9]=g*f-m,e[2]=m*f-g,e[6]=o*c,e[10]=S*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bd,t,zd)}lookAt(t,e,n){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ns.crossVectors(n,Xn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ns.crossVectors(n,Xn)),ns.normalize(),Ba.crossVectors(Xn,ns),s[0]=ns.x,s[4]=Ba.x,s[8]=Xn.x,s[1]=ns.y,s[5]=Ba.y,s[9]=Xn.y,s[2]=ns.z,s[6]=Ba.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],f=n[5],u=n[9],g=n[13],m=n[2],S=n[6],_=n[10],d=n[14],y=n[3],x=n[7],M=n[11],E=n[15],v=s[0],p=s[4],w=s[8],D=s[12],A=s[1],N=s[5],O=s[9],P=s[13],B=s[2],H=s[6],J=s[10],k=s[14],j=s[3],X=s[7],q=s[11],ot=s[15];return r[0]=a*v+o*A+l*B+h*j,r[4]=a*p+o*N+l*H+h*X,r[8]=a*w+o*O+l*J+h*q,r[12]=a*D+o*P+l*k+h*ot,r[1]=c*v+f*A+u*B+g*j,r[5]=c*p+f*N+u*H+g*X,r[9]=c*w+f*O+u*J+g*q,r[13]=c*D+f*P+u*k+g*ot,r[2]=m*v+S*A+_*B+d*j,r[6]=m*p+S*N+_*H+d*X,r[10]=m*w+S*O+_*J+d*q,r[14]=m*D+S*P+_*k+d*ot,r[3]=y*v+x*A+M*B+E*j,r[7]=y*p+x*N+M*H+E*X,r[11]=y*w+x*O+M*J+E*q,r[15]=y*D+x*P+M*k+E*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],f=t[6],u=t[10],g=t[14],m=t[3],S=t[7],_=t[11],d=t[15],y=l*g-h*u,x=o*g-h*f,M=o*u-l*f,E=a*g-h*c,v=a*u-l*c,p=a*f-o*c;return e*(S*y-_*x+d*M)-n*(m*y-_*E+d*v)+s*(m*x-S*E+d*p)-r*(m*M-S*v+_*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=t[9],u=t[10],g=t[11],m=t[12],S=t[13],_=t[14],d=t[15],y=e*o-n*a,x=e*l-s*a,M=e*h-r*a,E=n*l-s*o,v=n*h-r*o,p=s*h-r*l,w=c*S-f*m,D=c*_-u*m,A=c*d-g*m,N=f*_-u*S,O=f*d-g*S,P=u*d-g*_,B=y*P-x*O+M*N+E*A-v*D+p*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(o*P-l*O+h*N)*H,t[1]=(s*O-n*P-r*N)*H,t[2]=(S*p-_*v+d*E)*H,t[3]=(u*v-f*p-g*E)*H,t[4]=(l*A-a*P-h*D)*H,t[5]=(e*P-s*A+r*D)*H,t[6]=(_*M-m*p-d*x)*H,t[7]=(c*p-u*M+g*x)*H,t[8]=(a*O-o*A+h*w)*H,t[9]=(n*A-e*O-r*w)*H,t[10]=(m*v-S*M+d*y)*H,t[11]=(f*M-c*v-g*y)*H,t[12]=(o*D-a*N-l*w)*H,t[13]=(e*N-n*D+s*w)*H,t[14]=(S*x-m*E-_*y)*H,t[15]=(c*E-f*x+u*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,f=o+o,u=r*h,g=r*c,m=r*f,S=a*c,_=a*f,d=o*f,y=l*h,x=l*c,M=l*f,E=n.x,v=n.y,p=n.z;return s[0]=(1-(S+d))*E,s[1]=(g+M)*E,s[2]=(m-x)*E,s[3]=0,s[4]=(g-M)*v,s[5]=(1-(u+d))*v,s[6]=(_+y)*v,s[7]=0,s[8]=(m+x)*p,s[9]=(_-y)*p,s[10]=(1-(u+S))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),l=Ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let h=1/a,c=1/o,f=1/l;return li.elements[0]*=h,li.elements[1]*=h,li.elements[2]*=h,li.elements[4]*=c,li.elements[5]*=c,li.elements[6]*=c,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,e.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=si,l=!1){let h=this.elements,c=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),m,S;if(l)m=r/(a-r),S=a*r/(a-r);else if(o===si)m=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===rr)m=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=f,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=si,l=!1){let h=this.elements,c=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),m,S;if(l)m=1/(a-r),S=a/(a-r);else if(o===si)m=-2/(a-r),S=-(a+r)/(a-r);else if(o===rr)m=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=f,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=m,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ws=new W,li=new Ge,Bd=new W(0,0,0),zd=new W(1,1,1),ns=new W,Ba=new W,Xn=new W,zh=new Ge,kh=new Zn,bi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],f=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,g),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kh.setFromEuler(this),this.setFromQuaternion(kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kd=0,Gh=new W,Xs=new Zn,Fi=new Ge,za=new W,Nr=new W,Gd=new W,Vd=new Zn,Vh=new W(1,0,0),Hh=new W(0,1,0),Wh=new W(0,0,1),Xh={type:"added"},Hd={type:"removed"},qs={type:"childadded",child:null},ec={type:"childremoved",child:null},nc=!0,ic=!0,rn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new bi,n=new Zn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Se}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=nc,this.matrixWorldAutoUpdate=ic,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(Vh,t)}rotateY(t){return this.rotateOnAxis(Hh,t)}rotateZ(t){return this.rotateOnAxis(Wh,t)}translateOnAxis(t,e){return Gh.copy(t).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vh,t)}translateY(t){return this.translateOnAxis(Hh,t)}translateZ(t){return this.translateOnAxis(Wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Nr,za,this.up):Fi.lookAt(za,Nr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Fi),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xh),qs.child=t,this.dispatchEvent(qs),qs.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xh),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),f=a(t.shapes),u=a(t.skeletons),g=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ic=t}};rn.DEFAULT_UP=new W(0,1,0);var As=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wd={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new As,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new As,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new As,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let S of t.hand.values()){let _=e.getJointPose(S,n),d=this._getHandJoint(h,S);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),g=.02,m=.005;h.inputState.pinching&&u>g+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=g-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new As;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=rh(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sc(a,r,t+1/3),this.g=sc(a,r,t),this.b=sc(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return Ne.workingToColorSpace(En.copy(this),t),Math.round(Ce(En.r*255,0,255))*65536+Math.round(Ce(En.g*255,0,255))*256+Math.round(Ce(En.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=c<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=mn){Ne.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Ss),ci.s===0&&(ci.h=Ss.h),Ss.s===0&&(Ss.h=ci.h);let n=Vr(ci.h,Ss.h,e),s=Vr(ci.s,Ss.s,e),r=Vr(ci.l,Ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new se;se.NAMES=rf;var Jr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},os=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new W,Oi=new W,rc=new W,Bi=new W,Ys=new W,$s=new W,qh=new W,ac=new W,oc=new W,lc=new W,cc=new qe,hc=new qe,uc=new qe,Kr=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),Oi.subVectors(n,e),rc.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(Oi),l=hi.dot(rc),h=Oi.dot(Oi),c=Oi.dot(rc),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,g=(h*l-o*c)*u,m=(a*c-o*l)*u;return r.set(1-g-m,m,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(a,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,n),uc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cc,r.x),a.addScaledVector(hc,r.y),a.addScaledVector(uc,r.z),a}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Oi.subVectors(t,e),hi.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),hi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,n),$s.subVectors(r,n),ac.subVectors(t,n);let l=Ys.dot(ac),h=$s.dot(ac);if(l<=0&&h<=0)return e.copy(n);oc.subVectors(t,s);let c=Ys.dot(oc),f=$s.dot(oc);if(c>=0&&f<=c)return e.copy(s);let u=l*f-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(Ys,a);lc.subVectors(t,r);let g=Ys.dot(lc),m=$s.dot(lc);if(m>=0&&g<=m)return e.copy(r);let S=g*h-l*m;if(S<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector($s,o);let _=c*m-g*f;if(_<=0&&f-c>=0&&g-m>=0)return qh.subVectors(r,s),o=(f-c)/(f-c+(g-m)),e.copy(s).addScaledVector(qh,o);let d=1/(_+S+u);return a=S*d,o=u*d,e.copy(n).addScaledVector(Ys,a).addScaledVector($s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ur),Ga.subVectors(this.max,Ur),Zs.subVectors(t.a,Ur),Js.subVectors(t.b,Ur),Ks.subVectors(t.c,Ur),!fc(Xd,Zs,Js,Ks,Ga)))return!1;is.subVectors(Js,Zs),ss.subVectors(Ks,Js),bs.subVectors(Zs,Ks);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-bs.z,bs.y,is.z,0,-is.x,ss.z,0,-ss.x,bs.z,0,-bs.x,-is.y,is.x,0,-ss.y,ss.x,0,-bs.y,bs.x,0];return fc(e,Zs,Js,Ks,Ga)?(Va.crossVectors(is,ss),e=[Va.x,Va.y,Va.z],fc(e,Zs,Js,Ks,Ga)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new W,new W,new W,new W,new W,new W,new W,new W],ui=new W,ka=new wi,Zs=new W,Js=new W,Ks=new W,is=new W,ss=new W,bs=new W,Ur=new W,Ga=new W,Va=new W,ws=new W,Xd=[1,0,0,0,1,0,0,0,1];function fc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ws.fromArray(i,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),h=e.dot(ws),c=n.dot(ws);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var un=new W,Ha=new zt,qd=0,$n=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?ah(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sf(t,this.array)}};var ur=class extends $n{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fr=class extends $n{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends $n{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yd=new wi,Fr=new W,dc=new W,Hi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(dc)),this.expandByPoint(Fr.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$d=0,ii=new Ge,pc=new rn,js=new W,qn=new wi,Or=new wi,xi=new W,Wa=new W,Xa=new W,Qe=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_d(t)?fr:ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wa.addVectors(this.boundingBox.min,qn.min),Xa.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Wa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(Wa.addVectors(qn.min,Or.min),Xa.addVectors(qn.max,Or.max),qn.expandByPoint(Wa),qn.expandByPoint(Xa)):(qn.expandByPoint(Or.min),qn.expandByPoint(Or.max))}qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)xi.fromBufferAttribute(o,h),l&&(js.fromBufferAttribute(t,h),xi.add(js)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $n(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new W,l[D]=new W;let c=new W,f=new W,u=new W,g=new zt,m=new zt,S=new zt,_=new W,d=new W;function y(D,A,N){h[D]=h[A]=h[N]=1,c.fromBufferAttribute(n,D),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,N),g.fromBufferAttribute(r,D),m.fromBufferAttribute(r,A),S.fromBufferAttribute(r,N),f.sub(c),u.sub(c),m.sub(g),S.sub(g);let O=1/(m.x*S.y-S.x*m.y);isFinite(O)&&(_.copy(f).multiplyScalar(S.y).addScaledVector(u,-m.y).multiplyScalar(O),d.copy(u).multiplyScalar(m.x).addScaledVector(f,-S.x).multiplyScalar(O),o[D].add(_),o[A].add(_),o[N].add(_),l[D].add(d),l[A].add(d),l[N].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let D=0,A=x.length;D<A;++D){let N=x[D],O=N.start,P=N.count;for(let B=O,H=Math.min(t.count,O+P);B<H;B+=3)y(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new W,E=new W,v=new W,p=new W;function w(D){v.fromBufferAttribute(s,D),p.copy(v);let A=o[D];M.copy(A),M.sub(v.multiplyScalar(v.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),E.crossVectors(p,A);let O=E.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,O)}for(let D=0,A=n.count;D<A;++D)h[D]&&w(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,h=new W,c=new W,f=new W;if(t)for(let u=0,g=t.count;u<g;u+=3){let m=t.getX(u+0),S=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,_),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),o.add(c),l.add(c),h.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,f=o.normalized,u=new h.constructor(l.length*c),g=0,m=0;for(let S=0,_=l.length;S<_;S++){o.isInterleavedBufferAttribute?g=l[S]*o.data.stride+o.offset:g=l[S]*c;for(let d=0;d<c;d++)u[m++]=h[g++]}return new $n(u,c,f)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,f=h.length;c<f;c++){let u=h[c],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){let g=h[f];c.push(g.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],f=r[h];for(let u=0,g=f.length;u<g;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new W,Zd=new W,Jd=new Se,Yn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=mc.subVectors(n,e).cross(Zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jd.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kd=0,Ei=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Mr,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=zc,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){xe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ki=new W,gc=new W,qa=new W,Ya=new W,ls=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gc.copy(t).add(e).multiplyScalar(.5),qa.copy(e).sub(t).normalize(),Ya.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qa),o=Ya.dot(this.direction),l=-Ya.dot(qa),h=Ya.lengthSq(),c=Math.abs(1-a*a),f,u,g,m;if(c>0)if(f=a*l-o,u=a*o-l,m=r*c,f>=0)if(u>=-m)if(u<=m){let S=1/c;f*=S,u*=S,g=f*(f+a*u+2*o)+u*(a*f+u+2*l)+h}else u=r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+h;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+h):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+h):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+h);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(gc).addScaledVector(qa,u),g}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,f=t.x-a.x,u=t.y-a.y,g=t.z-a.z,m=e.x-a.x,S=e.y-a.y,_=e.z-a.z,d=n.x-a.x,y=n.y-a.y,x=n.z-a.z,M=Math.abs(l),E=Math.abs(h),v=Math.abs(c),p,w,D,A,N,O,P,B,H,J,k,j;if(M>=E&&M>=v?(D=l,O=f,H=m,j=d,l>=0?(p=h,w=c,A=u,N=g,P=S,B=_,J=y,k=x):(p=c,w=h,A=g,N=u,P=_,B=S,J=x,k=y)):E>=v?(D=h,O=u,H=S,j=y,h>=0?(p=c,w=l,A=g,N=f,P=_,B=m,J=x,k=d):(p=l,w=c,A=f,N=g,P=m,B=_,J=d,k=x)):(D=c,O=g,H=_,j=x,c>=0?(p=l,w=h,A=f,N=u,P=m,B=S,J=d,k=y):(p=h,w=l,A=u,N=f,P=S,B=m,J=y,k=d)),D===0)return null;let X=p/D,q=w/D,ot=1/D,rt=A-X*O,xt=N-q*O,Z=P-X*H,ut=B-q*H,Ct=J-X*j,Et=k-q*j,ct=Ct*ut-Et*Z,Xt=rt*Et-xt*Ct,Q=Z*xt-ut*rt;if(s){if(ct<0||Xt<0||Q<0)return null}else if((ct<0||Xt<0||Q<0)&&(ct>0||Xt>0||Q>0))return null;let z=ct+Xt+Q;if(z===0)return null;let et=ot*(ct*O+Xt*H+Q*j);return(z>0?et<0:et>0)?null:this.at(et/z,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yh=new Ge,Es=new ls,$a=new Hi,$h=new W,Za=new W,Ja=new W,Ka=new W,Zh=new W,Jh=new W,Kh=new W,ja=new zt,Qa=new zt,to=new zt,_c=new qe,eo=new qe,jh=new W,no=new W,ye=class extends rn{constructor(t=new Qe,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){eo.setScalar(0);for(let h=0,c=a.length;h<c;h++){let f=l[h];f!==0&&(_c.fromBufferAttribute(a[h],e),o?eo.addScaledVector(_c,f):eo.addScaledVector(_c.sub(n),f))}n.add(eo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!($a.containsPoint(Es.origin)===!1&&(Es.intersectSphere($a,$h)===null||Es.origin.distanceToSquared($h)>(t.far-t.near)**2))&&(Yh.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=u.length;m<S;m++){let _=u[m],d=a[_.materialIndex],y=Math.max(_.start,g.start),x=Math.min(o.count,Math.min(_.start+_.count,g.start+g.count));for(let M=y,E=x;M<E;M+=3){let v=o.getX(M),p=o.getX(M+1),w=o.getX(M+2);s=io(this,d,t,n,h,c,f,v,p,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let m=Math.max(0,g.start),S=Math.min(o.count,g.start+g.count);for(let _=m,d=S;_<d;_+=3){let y=o.getX(_),x=o.getX(_+1),M=o.getX(_+2);s=io(this,a,t,n,h,c,f,y,x,M),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,S=u.length;m<S;m++){let _=u[m],d=a[_.materialIndex],y=Math.max(_.start,g.start),x=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let M=y,E=x;M<E;M+=3){let v=M,p=M+1,w=M+2;s=io(this,d,t,n,h,c,f,v,p,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let m=Math.max(0,g.start),S=Math.min(l.count,g.start+g.count);for(let _=m,d=S;_<d;_+=3){let y=_,x=_+1,M=_+2;s=io(this,a,t,n,h,c,f,y,x,M),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function jd(i,t,e,n,s,r,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===gs,o),l===null)return null;no.copy(o),no.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(no);return h<e.near||h>e.far?null:{distance:h,point:no.clone(),object:i}}function io(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,Za),i.getVertexAttribute("position",l,Ja),i.getVertexAttribute("position",h,Ka);let c=jd(i,t,e,n,Za,Ja,Ka,jh);if(c){let f=new W;Kr.getBarycoord(jh,Za,Ja,Ka,f),s&&(i.getVertexAttribute("uv",o,ja),i.getVertexAttribute("uv",l,Qa),i.getVertexAttribute("uv",h,to),c.uv=new zt().addScaledVector(ja,f.x).addScaledVector(Qa,f.y).addScaledVector(to,f.z)),r&&(i.getVertexAttribute("uv1",o,ja),i.getVertexAttribute("uv1",l,Qa),i.getVertexAttribute("uv1",h,to),c.uv1=new zt().addScaledVector(ja,f.x).addScaledVector(Qa,f.y).addScaledVector(to,f.z)),a&&(i.getVertexAttribute("normal",o,Zh),i.getVertexAttribute("normal",l,Jh),i.getVertexAttribute("normal",h,Kh),c.normal=new W().addScaledVector(Zh,f.x).addScaledVector(Jh,f.y).addScaledVector(Kh,f.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new W,materialIndex:0};Kr.getNormal(Za,Ja,Ka,u.normal),c.face=u,c.barycoord=f}return c}var jr=class extends Nn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=je,c=je,f,u){super(null,a,o,l,h,c,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends $n{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new Ge,Qh=new Ge,so=[],tu=new wi,Qd=new Ge,Br=new ye,zr=new Hi,Tn=class extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),tu.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),zr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Qh.multiplyMatrices(n,Qs),Br.matrixWorld=Qh,Br.raycast(t,so);for(let a=0,o=so.length;a<o;a++){let l=so[a];l.instanceId=r,l.object=this,e.push(l)}so.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jr(new Float32Array(s*this.count),s,this.count,el,Un));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new Hi,tp=new zt(.5,.5),ro=new W,cs=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],f=r[5],u=r[6],g=r[7],m=r[8],S=r[9],_=r[10],d=r[11],y=r[12],x=r[13],M=r[14],E=r[15];if(s[0].setComponents(h-a,g-c,d-m,E-y).normalize(),s[1].setComponents(h+a,g+c,d+m,E+y).normalize(),s[2].setComponents(h+o,g+f,d+S,E+x).normalize(),s[3].setComponents(h-o,g-f,d-S,E-x).normalize(),n)s[4].setComponents(l,u,_,M).normalize(),s[5].setComponents(h-l,g-u,d-_,E-M).normalize();else if(s[4].setComponents(h-l,g-u,d-_,E-M).normalize(),e===si)s[5].setComponents(h+l,g+u,d+_,E+M).normalize();else if(e===rr)s[5].setComponents(l,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=tp.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eu=new Ge,Co=class i{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var hs=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nu=new Ge,Tc=new ls,ao=new Hi,oo=new W,Rs=class extends rn{constructor(t=new Qe,e=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,t.ray.intersectsSphere(ao)===!1)return;nu.copy(s).invert(),Tc.copy(t.ray).applyMatrix4(nu);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let m=u,S=g;m<S;m++){let _=h.getX(m);oo.fromBufferAttribute(f,_),iu(oo,_,l,s,t,e,this)}}else{let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let m=u,S=g;m<S;m++)oo.fromBufferAttribute(f,m),iu(oo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function iu(i,t,e,n,s,r,a){let o=Tc.distanceSqToPoint(i);if(o<e){let l=new W;Tc.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Qr=class extends Nn{constructor(t=[],e=qi,n,s,r,a,o,l,h,c){super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ti=class extends Nn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends Nn{constructor(t,e,n=di,s,r,a,o=je,l=je,h,c=Si,f=1){if(c!==Si&&c!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends Wi{constructor(t,e=di,n=qi,s,r,a=je,o=je,l,h=Si){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],f=[],u=0,g=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(f,2));function m(S,_,d,y,x,M,E,v,p,w,D){let A=M/p,N=E/w,O=M/2,P=E/2,B=v/2,H=p+1,J=w+1,k=0,j=0,X=new W;for(let q=0;q<J;q++){let ot=q*N-P;for(let rt=0;rt<H;rt++){let xt=rt*A-O;X[S]=xt*y,X[_]=ot*x,X[d]=B,h.push(X.x,X.y,X.z),X[S]=0,X[_]=0,X[d]=v>0?1:-1,c.push(X.x,X.y,X.z),f.push(rt/p),f.push(1-q/w),k+=1}}for(let q=0;q<w;q++)for(let ot=0;ot<p;ot++){let rt=u+ot+H*q,xt=u+ot+H*(q+1),Z=u+(ot+1)+H*(q+1),ut=u+(ot+1)+H*q;l.push(rt,xt,ut),l.push(xt,Z,ut),j+=6}o.addGroup(g,j,D),g+=j,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gn=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],u=[],g=[],m=0,S=[],_=n/2,d=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(g,2));function y(){let M=new W,E=new W,v=0,p=(e-t)/n;for(let w=0;w<=r;w++){let D=[],A=w/r,N=A*(e-t)+t;for(let O=0;O<=s;O++){let P=O/s,B=P*l+o,H=Math.sin(B),J=Math.cos(B);E.x=N*H,E.y=-A*n+_,E.z=N*J,f.push(E.x,E.y,E.z),M.set(H,p,J).normalize(),u.push(M.x,M.y,M.z),g.push(P,1-A),D.push(m++)}S.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){let A=S[D][w],N=S[D+1][w],O=S[D+1][w+1],P=S[D][w+1];(t>0||D!==0)&&(c.push(A,N,P),v+=3),(e>0||D!==r-1)&&(c.push(N,O,P),v+=3)}h.addGroup(d,v,0),d+=v}function x(M){let E=m,v=new zt,p=new W,w=0,D=M===!0?t:e,A=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,_*A,0),u.push(0,A,0),g.push(.5,.5),m++;let N=m;for(let O=0;O<=s;O++){let B=O/s*l+o,H=Math.cos(B),J=Math.sin(B);p.x=D*J,p.y=_*A,p.z=D*H,f.push(p.x,p.y,p.z),u.push(0,A,0),v.x=H*.5+.5,v.y=J*.5*A+.5,g.push(v.x,v.y),m++}for(let O=0;O<s;O++){let P=E+O,B=N+O;M===!0?c.push(B,B+1,P):c.push(B+1,B,P),w+=3}h.addGroup(d,w,M===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ri=class i extends gn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Io=class i extends Qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(r.slice(),3)),this.setAttribute("uv",new be(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new W,M=new W,E=new W;for(let v=0;v<e.length;v+=3)g(e[v+0],x),g(e[v+1],M),g(e[v+2],E),l(x,M,E,y)}function l(y,x,M,E){let v=E+1,p=[];for(let w=0;w<=v;w++){p[w]=[];let D=y.clone().lerp(M,w/v),A=x.clone().lerp(M,w/v),N=v-w;for(let O=0;O<=N;O++)O===0&&w===v?p[w][O]=D:p[w][O]=D.clone().lerp(A,O/N)}for(let w=0;w<v;w++)for(let D=0;D<2*(v-w)-1;D++){let A=Math.floor(D/2);D%2===0?(u(p[w][A+1]),u(p[w+1][A]),u(p[w][A])):(u(p[w][A+1]),u(p[w+1][A+1]),u(p[w+1][A]))}}function h(y){let x=new W;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(y),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function c(){let y=new W;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let M=_(y)/2/Math.PI+.5,E=d(y)/Math.PI+.5;a.push(M,1-E)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let x=a[y+0],M=a[y+2],E=a[y+4],v=Math.max(x,M,E),p=Math.min(x,M,E);v>.9&&p<.1&&(x<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function g(y,x){let M=y*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function m(){let y=new W,x=new W,M=new W,E=new W,v=new zt,p=new zt,w=new zt;for(let D=0,A=0;D<r.length;D+=9,A+=6){y.set(r[D+0],r[D+1],r[D+2]),x.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),v.set(a[A+0],a[A+1]),p.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),E.copy(y).add(x).add(M).divideScalar(3);let N=_(E);S(v,A+0,y,N),S(p,A+2,x,N),S(w,A+4,M,N)}}function S(y,x,M,E){E<0&&y.x===1&&(a[x]=y.x-1),M.x===0&&M.z===0&&(a[x]=E/2/Math.PI+.5)}function _(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],u=n[s+1]-c,g=(a-c)/u;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new zt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],o=new W,l=new Ge;for(let g=0;g<=t;g++){let m=g/t;s[g]=this.getTangentAt(m,new W)}r[0]=new W,a[0]=new W;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ce(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,m))}a[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Ce(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(g=-g);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],g*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends Kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,g=h-this.aY;l=u*c-g*f+this.aX,h=u*f+g*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Po=class extends pr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,f){let u=(a-r)/h-(o-r)/(h+c)+(o-a)/c,g=(o-a)/c-(l-a)/(c+f)+(l-o)/f;u*=c,g*=c,s(a,o,u,g)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var su=new W,ru=new W,xc=new oh,yc=new oh,vc=new oh,mr=class extends Kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(ru.subVectors(s[0],s[1]).add(s[0]),h=ru);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(su.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=su),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(f),g),S=Math.pow(f.distanceToSquared(u),g),_=Math.pow(u.distanceToSquared(c),g);S<1e-4&&(S=1),m<1e-4&&(m=S),_<1e-4&&(_=S),xc.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,m,S,_),yc.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,m,S,_),vc.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,m,S,_)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),yc.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),vc.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return n.set(xc.calc(l),yc.calc(l),vc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function au(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function ep(i,t){let e=1-i;return e*e*t}function np(i,t){return 2*(1-i)*i*t}function ip(i,t){return i*i*t}function Hr(i,t,e,n){return ep(i,t)+np(i,e)+ip(i,n)}function sp(i,t){let e=1-i;return e*e*e*t}function rp(i,t){let e=1-i;return 3*e*e*i*t}function ap(i,t){return 3*(1-i)*i*i*t}function op(i,t){return i*i*i*t}function Wr(i,t,e,n,s){return sp(i,t)+rp(i,e)+ap(i,n)+op(i,s)}var na=class extends Kn{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wr(t,s.x,r.x,a.x,o.x),Wr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends Kn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wr(t,s.x,r.x,a.x,o.x),Wr(t,s.y,r.y,a.y,o.y),Wr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends Kn{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Kn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Kn{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Hr(t,s.x,r.x,a.x),Hr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Kn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Hr(t,s.x,r.x,a.x),Hr(t,s.y,r.y,a.y),Hr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(au(o,l.x,h.x,c.x,f.x),au(o,l.y,h.y,c.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:mr,CubicBezierCurve:na,CubicBezierCurve3:Lo,EllipseCurve:pr,LineCurve:ia,LineCurve3:Do,QuadraticBezierCurve:sa,QuadraticBezierCurve3:ra,SplineCurve:aa}),No=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ac[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Cs=class extends No{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ia(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sa(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new na(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new pr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gr=class extends Cs{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Cs().fromJSON(s))}return this}};function lp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=af(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=dp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let c=o,f=l;for(let u=e;u<s;u+=e){let g=i[u],m=i[u+1];g<o&&(o=g),m<l&&(l=m),g>c&&(c=g),m>f&&(f=m)}h=Math.max(c-o,f-l),h=h!==0?32767/h:0}return oa(r,a,e,o,l,h,0),a}function af(i,t,e,n,s){let r;if(s===wp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ou(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ou(a/n|0,i[a],i[a+1],r);return r&&_r(r,r.next)&&(ca(r),r=r.next),r}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_r(e,e.next)||Ke(e.prev,e,e.next)===0)){if(ca(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&xp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?hp(i,n,s,r):cp(i)){t.push(l.i,i.i,h.i),ca(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=up(Is(i),t),oa(i,t,e,n,s,r,2)):a===2&&fp(i,t,e,n,s,r):oa(Is(i),t,e,n,s,r,1);break}}}function cp(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=Math.min(s,r,a),f=Math.min(o,l,h),u=Math.max(s,r,a),g=Math.max(o,l,h),m=n.next;for(;m!==t;){if(m.x>=c&&m.x<=u&&m.y>=f&&m.y<=g&&kr(s,o,r,l,a,h,m.x,m.y)&&Ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,f=r.y,u=a.y,g=Math.min(o,l,h),m=Math.min(c,f,u),S=Math.max(o,l,h),_=Math.max(c,f,u),d=Rc(g,m,t,e,n),y=Rc(S,_,t,e,n),x=i.prevZ,M=i.nextZ;for(;x&&x.z>=d&&M&&M.z<=y;){if(x.x>=g&&x.x<=S&&x.y>=m&&x.y<=_&&x!==s&&x!==a&&kr(o,c,l,f,h,u,x.x,x.y)&&Ke(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=g&&M.x<=S&&M.y>=m&&M.y<=_&&M!==s&&M!==a&&kr(o,c,l,f,h,u,M.x,M.y)&&Ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=d;){if(x.x>=g&&x.x<=S&&x.y>=m&&x.y<=_&&x!==s&&x!==a&&kr(o,c,l,f,h,u,x.x,x.y)&&Ke(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=g&&M.x<=S&&M.y>=m&&M.y<=_&&M!==s&&M!==a&&kr(o,c,l,f,h,u,M.x,M.y)&&Ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function up(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_r(n,s)&&lf(n,e,e.next,s)&&la(n,s)&&la(s,n)&&(t.push(n.i,e.i,s.i),ca(e),ca(e.next),e=i=s),e=e.next}while(e!==i);return Is(e)}function fp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mp(a,o)){let l=cf(a,o);a=Is(a,a.next),l=Is(l,l.next),oa(a,t,e,n,s,r,0),oa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function dp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=af(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(vp(h))}s.sort(pp);for(let r=0;r<s.length;r++)e=mp(s[r],e);return e}function pp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function mp(i,t){let e=gp(i,t);if(!e)return t;let n=cf(e,i);return Is(n,n.next),Is(e,e.next)}function gp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(_r(i,e))return e;do{if(_r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&of(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);la(e,i)&&(f<c||f===c&&(e.x>a.x||e.x===a.x&&_p(a,e)))&&(a=e,c=f)}e=e.next}while(e!==o);return a}function _p(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function xp(i,t,e,n){let s=i;do s.z===0&&(s.z=Rc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yp(s)}function yp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Rc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function of(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function kr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&of(i,t,e,n,s,r,a,o)}function Mp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sp(i,t)&&(la(i,t)&&la(t,i)&&bp(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||_r(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _r(i,t){return i.x===t.x&&i.y===t.y}function lf(i,t,e,n){let s=co(Ke(i,t,e)),r=co(Ke(i,t,n)),a=co(Ke(e,n,i)),o=co(Ke(e,n,t));return!!(s!==r&&a!==o||s===0&&lo(i,e,t)||r===0&&lo(i,n,t)||a===0&&lo(e,i,n)||o===0&&lo(e,t,n))}function lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function co(i){return i>0?1:i<0?-1:0}function Sp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&lf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function la(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function bp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function cf(i,t){let e=Cc(i.i,i.x,i.y),n=Cc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ou(i,t,e,n){let s=Cc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ic=class{static triangulate(t,e,n=2){return lp(t,e,n)}},as=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lu(t),cu(n,t);let a=t.length;e.forEach(lu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,cu(n,e[l]);let o=Ic.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function cu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xi=class i extends Io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var jn=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,f=t/o,u=e/l,g=[],m=[],S=[],_=[];for(let d=0;d<c;d++){let y=d*u-a;for(let x=0;x<h;x++){let M=x*f-r;m.push(M,-y,0),S.push(0,0,1),_.push(x/o),_.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let x=y+h*d,M=y+h*(d+1),E=y+1+h*(d+1),v=y+1+h*d;g.push(x,M,v),g.push(M,E,v)}this.setIndex(g),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(S,3)),this.setAttribute("uv",new be(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ha=class i extends Qe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],c=[],f=t,u=(e-t)/s,g=new W,m=new zt;for(let S=0;S<=s;S++){for(let _=0;_<=n;_++){let d=r+_/n*a;g.x=f*Math.cos(d),g.y=f*Math.sin(d),l.push(g.x,g.y,g.z),h.push(0,0,1),m.x=(g.x/e+1)/2,m.y=(g.y/e+1)/2,c.push(m.x,m.y)}f+=u}for(let S=0;S<s;S++){let _=S*(n+1);for(let d=0;d<n;d++){let y=d+_,x=y,M=y+n+1,E=y+n+2,v=y+1;o.push(x,M,v),o.push(M,E,v)}}this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ua=class i extends Qe{constructor(t=new gr([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(r,3)),this.setAttribute("uv",new be(a,2));function h(c){let f=s.length/3,u=c.extractPoints(e),g=u.shape,m=u.holes;as.isClockWise(g)===!1&&(g=g.reverse());for(let _=0,d=m.length;_<d;_++){let y=m[_];as.isClockWise(y)===!0&&(m[_]=y.reverse())}let S=as.triangulateShape(g,m);for(let _=0,d=m.length;_<d;_++){let y=m[_];g=g.concat(y)}for(let _=0,d=g.length;_<d;_++){let y=g[_];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let _=0,d=S.length;_<d;_++){let y=S[_],x=y[0]+f,M=y[1]+f,E=y[2]+f;n.push(x,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ep(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Ep(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var fa=class i extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],f=new W,u=new W,g=[],m=[],S=[],_=[];for(let d=0;d<=n;d++){let y=[],x=d/n,M=a+x*o,E=t*Math.cos(M),v=Math.sqrt(t*t-E*E),p=0;d===0&&a===0?p=.5/e:d===n&&l===Math.PI&&(p=-.5/e);for(let w=0;w<=e;w++){let D=w/e,A=s+D*r;f.x=-v*Math.cos(A),f.y=E,f.z=v*Math.sin(A),m.push(f.x,f.y,f.z),u.copy(f).normalize(),S.push(u.x,u.y,u.z),_.push(D+p,1-x),y.push(h++)}c.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let x=c[d][y+1],M=c[d][y],E=c[d+1][y],v=c[d+1][y+1];(d!==0||a>0)&&g.push(x,M,v),(d!==n-1||l<Math.PI)&&g.push(M,E,v)}this.setIndex(g),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(S,3)),this.setAttribute("uv",new be(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var da=class i extends Qe{constructor(t=new ra(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,l=new W,h=new zt,c=new W,f=[],u=[],g=[],m=[];S(),this.setIndex(m),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(g,2));function S(){for(let x=0;x<e;x++)_(x);_(r===!1?e:0),y(),d()}function _(x){c=t.getPointAt(x/e,c);let M=a.normals[x],E=a.binormals[x];for(let v=0;v<=s;v++){let p=v/s*Math.PI*2,w=Math.sin(p),D=-Math.cos(p);l.x=D*M.x+w*E.x,l.y=D*M.y+w*E.y,l.z=D*M.z+w*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let x=1;x<=e;x++)for(let M=1;M<=s;M++){let E=(s+1)*(x-1)+(M-1),v=(s+1)*x+(M-1),p=(s+1)*x+M,w=(s+1)*(x-1)+M;m.push(E,v,w),m.push(v,p,w)}}function y(){for(let x=0;x<=e;x++)for(let M=0;M<=s;M++)h.x=x/e,h.y=M/s,g.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ac[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hu(s))s.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var hf={clone:Os,merge:An},Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Uo=class extends Ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pa=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fn=class extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fo=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oo=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ho(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wc:r=t,o=2*e-n;break;case Ec:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wc:a=t,l=2*n-e;break;case Ec:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,g=this._weightNext,m=(n-e)/(s-e),S=m*m,_=S*m,d=-u*_+2*u*S-u*m,y=(1+u)*_+(-1.5-2*u)*S+(-.5+u)*m+1,x=(-1-g)*_+(1.5+g)*S+.5*m,M=g*_-g*S;for(let E=0;E!==o;++E)r[E]=d*a[c+E]+y*a[h+E]+x*a[l+E]+M*a[f+E];return r}},zo=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),f=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*f+a[l+u]*c;return r}},ko=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Go=class extends us{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,f=this.outTangents;if(!c||!f){let m=(n-e)/(s-e),S=1-m;for(let _=0;_!==o;++_)r[_]=a[h+_]*S+a[l+_]*m;return r}let u=o*2,g=t-1;for(let m=0;m!==o;++m){let S=a[h+m],_=a[l+m],d=g*u+m*2,y=f[d],x=f[d+1],M=t*u+m*2,E=c[M],v=c[M+1],p=Ip(n,e,y,E,s);r[m]=uf(p,S,x,v,_)}return r}};function uf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Cp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ip(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=uf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Cp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ho(t.settings)&&(n.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Go(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case Eo:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break;case Sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ho(this.settings)&&(uu(this.settings.inTangents,t),uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ho(this.settings)&&(fu(this.settings.inTangents,t),fu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(_e("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_e("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){_e("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){_e("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&yd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){_e("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,g=f+n;for(let m=0;m!==n;++m){let S=e[f+m];if(S!==e[u+m]||S!==e[g+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Eo;var fs=class extends Qn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Xr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="color";var Ho=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="number";var Wo=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)Zn.slerpFlat(r,0,a,h-o,a,h,l);return r}},ma=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Qn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Xr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="vector";var qo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){let g=h[f],m=h[f+1];if(g.global&&(g.lastIndex=0),g.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new qo,Yo=class{constructor(t){this.manager=t!==void 0?t:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},_a=class extends ga{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mc=new Ge,du=new W,pu=new W,$o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;du.setFromMatrixPosition(t.matrixWorld),e.position.copy(du),pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uo=new W,fo=new Zn,yi=new W,xa=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uo,fo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(uo,fo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new W,mu=new zt,gu=new zt,Ln=class extends xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ya=class extends xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pc=class extends $o{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Pc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var er=-90,nr=1,xr=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new Ln(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new Ln(er,nr,t,e);a.layers=this.layers,this.add(a);let o=new Ln(er,nr,t,e);o.layers=this.layers,this.add(o);let l=new Ln(er,nr,t,e);l.layers=this.layers,this.add(l);let h=new Ln(er,nr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(f,u,g),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Zo=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ch="\\[\\]\\.:\\/",Pp=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",Lp="[^"+ch.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",hh),Np=/(WCOD+)?/.source.replace("WCOD",Lp),Up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),Op=new RegExp("^"+Dp+Np+Up+Fp+"$"),Bp=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],Lc=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pp,"")}static parseTrackName(t){let e=Op.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(n)||po.includes(e.objectIndex)||po.includes(s)||po.includes(r)){_e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){_e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){_e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){_e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){_e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){_e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;_e("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){_e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Lc;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a1=new Float32Array(1);var _u=new Ge,Ma=class{constructor(t,e,n=0,s=1/0){this.ray=new ls(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):_e("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _u.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_u),this}intersectObject(t,e=!0,n=[]){return Dc(t,this,n,e),n.sort(xu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Dc(t[s],this,n,e);return n.sort(xu),n}};function xu(i,t){return i.distance-t.distance}function Dc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Dc(r[a],t,e,!0)}}var yr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Nc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Sa=class extends fi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function uh(i,t,e,n){let s=zp(n);switch(e){case jc:return i*t;case el:return i*t/s.components*s.byteLength;case nl:return i*t/s.components*s.byteLength;case xs:return i*t*2/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case Qc:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case sl:return i*t*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(t,8)/4;case rl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case cl:case hl:case fl:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:case Ia:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Il:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pa:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(i){switch(i){case Gn:case $c:return{byteLength:1,components:1};case Sr:case Zc:case pi:return{byteLength:2,components:1};case Qo:case tl:return{byteLength:2,components:4};case di:case jo:case Un:return{byteLength:4,components:1};case Jc:case Kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qp(i){let t=new WeakMap;function e(l,h){let c=l.array,f=l.usage,u=c.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,c,f),l.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,c){let f=h.array,u=h.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,f);else{u.sort(s);let g=0;for(let m=1;m<u.length;m++){let S=u[g],_=u[m];_.start<=S.start+S.count+1?S.count=Math.max(S.count,_.start+_.count-S.start):(++g,u[g]=_)}u.length=g+1;for(let m=0,S=u.length;m<S;m++){let _=u[m];i.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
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
#endif`,$m=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform float backgroundBlurriness;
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
}`,Le={alphahash_fragment:Yp,alphahash_pars_fragment:$p,alphamap_fragment:Zp,alphamap_pars_fragment:Jp,alphatest_fragment:Kp,alphatest_pars_fragment:jp,aomap_fragment:Qp,aomap_pars_fragment:tm,batching_pars_vertex:em,batching_vertex:nm,begin_vertex:im,beginnormal_vertex:sm,bsdfs:rm,iridescence_fragment:am,bumpmap_pars_fragment:om,clipping_planes_fragment:lm,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:hm,clipping_planes_vertex:um,color_fragment:fm,color_pars_fragment:dm,color_pars_vertex:pm,color_vertex:mm,common:gm,defaultnormal_vertex:_m,displacementmap_pars_vertex:xm,displacementmap_vertex:ym,emissivemap_fragment:vm,emissivemap_pars_fragment:Mm,colorspace_fragment:Sm,colorspace_pars_fragment:bm,envmap_fragment:wm,envmap_common_pars_fragment:Em,envmap_pars_fragment:Tm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Bm,envmap_vertex:Rm,fog_vertex:Cm,fog_pars_vertex:Im,fog_fragment:Pm,fog_pars_fragment:Lm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Fm,lights_pars_begin:Om,lights_toon_fragment:zm,lights_toon_pars_fragment:km,lights_phong_fragment:Gm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:Ym,lightprobes_pars_fragment:$m,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:jm,map_fragment:Qm,map_pars_fragment:t0,map_particle_fragment:e0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:s0,morphinstance_vertex:r0,morphcolor_vertex:a0,morphnormal_vertex:o0,morphtarget_pars_vertex:l0,morphtarget_vertex:c0,normal_fragment_begin:h0,normal_fragment_maps:u0,normal_pars_fragment:f0,normal_pars_vertex:d0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:y0,opaque_fragment:v0,packing:M0,premultiplied_alpha_fragment:S0,project_vertex:b0,dithering_fragment:w0,dithering_pars_fragment:E0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:R0,shadowmap_pars_vertex:C0,shadowmap_vertex:I0,shadowmask_pars_fragment:P0,skinbase_vertex:L0,skinning_pars_vertex:D0,skinning_vertex:N0,skinnormal_vertex:U0,specularmap_fragment:F0,specularmap_pars_fragment:O0,tonemapping_fragment:B0,tonemapping_pars_fragment:z0,transmission_fragment:k0,transmission_pars_fragment:G0,uv_pars_fragment:V0,uv_pars_vertex:H0,uv_vertex:W0,worldpos_vertex:X0,background_vert:q0,background_frag:Y0,backgroundCube_vert:$0,backgroundCube_frag:Z0,cube_vert:J0,cube_frag:K0,depth_vert:j0,depth_frag:Q0,distance_vert:tg,distance_frag:eg,equirect_vert:ng,equirect_frag:ig,linedashed_vert:sg,linedashed_frag:rg,meshbasic_vert:ag,meshbasic_frag:og,meshlambert_vert:lg,meshlambert_frag:cg,meshmatcap_vert:hg,meshmatcap_frag:ug,meshnormal_vert:fg,meshnormal_frag:dg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:_g,meshtoon_vert:xg,meshtoon_frag:yg,points_vert:vg,points_frag:Mg,shadow_vert:Sg,shadow_frag:bg,sprite_vert:wg,sprite_frag:Eg},Fa=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Ls});r.uniforms.tEquirect.value=e;let a=new ye(s,r),o=e.minFilter;return e.minFilter===Ns&&(e.minFilter=Dn),new xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new ye(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===qi||t.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(i,t,e){return new Fa(i,{minFilter:Ns,generateMipmaps:t,type:pi,colorSpace:qr,depthBuffer:e})}function Er(i,t,e){return new Ai({name:i,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:e,side:_n,blending:Ls,depthTest:!1,depthWrite:!1})}function df(i){return Er(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pf(i){return Er(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tg=256,mf=256,Ag=512,ph=class{constructor(t){this._cubeMapGenerator=new Bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Da(6/r),16),Tg),o=Math.min(2*a,mf),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zl(a,!1,!1),n.texture.minFilter=Dn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Rg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===qi||t.mapping===_s?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Da(s),mf),Ag);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Rg(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Kt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Li={basic:{uniforms:An([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:An([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:An([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:An([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:An([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new se(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:An([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:An([Kt.points,Kt.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:An([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:An([Kt.common,Kt.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:An([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:An([Kt.sprite,Kt.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:An([Kt.common,Kt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:An([Kt.lights,Kt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Li.physical={uniforms:An([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Fl={r:0,b:0,g:0},Cg=new Ge,Uf=new Se;Uf.set(-1,0,0,0,1,0,0,0,1);function Ig(i,t,e,n,s,r){let a=new se(0),o=s===!0?0:1,l,h,c=null,f=0,u=null,g=new WeakMap,m=null;function S(E){let v=E.isScene===!0?E.background:null;if(v&&v.isTexture){let p=v.mapping;(p===qi||p===_s||p===wa||p===Ea)&&E.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=_(E):v=t.get(v)}return v}function _(E){let v=E.background,p=g.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(E,p));let w=E.backgroundBlurriness;if(p.texture!==v||p.version!==v.pmremVersion||p.blurriness!==w){let D=v.image;if(!(D&&(v.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new ph(i)),p.renderTarget=m.fromTexture(v,w,p.renderTarget),p.texture!==v&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),v.addEventListener("dispose",p.onTextureDispose),p.texture=v),p.version=v.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function d(E){let v=!1,p=S(E);p===null?x(a,o):p&&p.isColor&&(x(p,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,v){let p=S(v);p&&p.isCubeTexture?(h===void 0&&(h=new ye(new Mn(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Os(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(v.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Uf),h.material.toneMapped=Ne.getTransfer(p.colorSpace)!==ke,(c!==p||f!==p.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,c=p,f=p.version,u=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ye(new jn(2,2),new Ai({name:"BackgroundMaterial",uniforms:Os(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(p.colorSpace)!==ke,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(c!==p||f!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=p,f=p.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function x(E,v){E.getRGB(Fl,lh(i)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,v,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),o=v,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,x(a,o)},render:d,addToRenderList:y,dispose:M}}function Pg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,O,P,B,H){let J=!1,k=f(N,B,P,O);r!==k&&(r=k,h(r.object)),J=g(N,B,P,H),J&&m(N,B,P,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(N,O,P,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function h(N){return i.bindVertexArray(N)}function c(N){return i.deleteVertexArray(N)}function f(N,O,P,B){let H=B.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let k=N.isInstancedMesh===!0?N.id:0,j=J[k];j===void 0&&(j={},J[k]=j);let X=j[P.id];X===void 0&&(X={},j[P.id]=X);let q=X[H];return q===void 0&&(q=u(l()),X[H]=q),q}function u(N){let O=[],P=[],B=[];for(let H=0;H<e;H++)O[H]=0,P[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:B,object:N,attributes:{},index:null}}function g(N,O,P,B){let H=r.attributes,J=O.attributes,k=0,j=P.getAttributes();for(let X in j)if(j[X].location>=0){let ot=H[X],rt=J[X];if(rt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(rt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(rt=N.instanceColor)),ot===void 0||ot.attribute!==rt||rt&&ot.data!==rt.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function m(N,O,P,B){let H={},J=O.attributes,k=0,j=P.getAttributes();for(let X in j)if(j[X].location>=0){let ot=J[X];ot===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor));let rt={};rt.attribute=ot,ot&&ot.data&&(rt.data=ot.data),H[X]=rt,k++}r.attributes=H,r.attributesNum=k,r.index=B}function S(){let N=r.newAttributes;for(let O=0,P=N.length;O<P;O++)N[O]=0}function _(N){d(N,0)}function d(N,O){let P=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;P[N]=1,B[N]===0&&(i.enableVertexAttribArray(N),B[N]=1),H[N]!==O&&(i.vertexAttribDivisor(N,O),H[N]=O)}function y(){let N=r.newAttributes,O=r.enabledAttributes;for(let P=0,B=O.length;P<B;P++)O[P]!==N[P]&&(i.disableVertexAttribArray(P),O[P]=0)}function x(N,O,P,B,H,J,k){k===!0?i.vertexAttribIPointer(N,O,P,H,J):i.vertexAttribPointer(N,O,P,B,H,J)}function M(N,O,P,B){S();let H=B.attributes,J=P.getAttributes(),k=O.defaultAttributeValues;for(let j in J){let X=J[j];if(X.location>=0){let q=H[j];if(q===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let ot=q.normalized,rt=q.itemSize,xt=t.get(q);if(xt===void 0)continue;let Z=xt.buffer,ut=xt.type,Ct=xt.bytesPerElement,Et=ut===i.INT||ut===i.UNSIGNED_INT||q.gpuType===jo;if(q.isInterleavedBufferAttribute){let ct=q.data,Xt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Q=q.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let z=0;z<X.locationSize;z++)d(X.location+z,ct.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let z=0;z<X.locationSize;z++)_(X.location+z);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let z=0;z<X.locationSize;z++)x(X.location+z,rt/X.locationSize,ut,ot,Xt*Ct,(Q+rt/X.locationSize*z)*Ct,Et)}else{if(q.isInstancedBufferAttribute){for(let ct=0;ct<X.locationSize;ct++)d(X.location+ct,q.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ct=0;ct<X.locationSize;ct++)_(X.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ct=0;ct<X.locationSize;ct++)x(X.location+ct,rt/X.locationSize,ut,ot,rt*Ct,rt/X.locationSize*ct*Ct,Et)}}else if(k!==void 0){let ot=k[j];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(X.location,ot);break;case 3:i.vertexAttrib3fv(X.location,ot);break;case 4:i.vertexAttrib4fv(X.location,ot);break;default:i.vertexAttrib1fv(X.location,ot)}}}}y()}function E(){D();for(let N in n){let O=n[N];for(let P in O){let B=O[P];for(let H in B){let J=B[H];for(let k in J)c(J[k].object),delete J[k];delete B[H]}}delete n[N]}}function v(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let P in O){let B=O[P];for(let H in B){let J=B[H];for(let k in J)c(J[k].object),delete J[k];delete B[H]}}delete n[N.id]}function p(N){for(let O in n){let P=n[O];for(let B in P){let H=P[B];if(H[N.id]===void 0)continue;let J=H[N.id];for(let k in J)c(J[k].object),delete J[k];delete H[N.id]}}}function w(N){for(let O in n){let P=n[O],B=N.isInstancedMesh===!0?N.id:0,H=P[B];if(H!==void 0){for(let J in H){let k=H[J];for(let j in k)c(k[j].object),delete k[j];delete H[J]}delete P[B],Object.keys(P).length===0&&delete n[O]}}}function D(){A(),a=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:_,disableUnusedAttributes:y}}function Lg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let u=0;for(let g=0;g<c;g++)u+=h[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==mi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Gn&&p!==Un&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(xe("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:M,maxSamples:E,samples:v}}function Ng(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Yn,o=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||n!==0||s;return s=u,n=f.length,g},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,g){let m=f.clippingPlanes,S=f.clipIntersection,_=f.clipShadows,d=i.get(f);if(!s||m===null||m.length===0||r&&!_)r?c(null):h();else{let y=r?0:n,x=y*4,M=d.clippingState||null;l.value=M,M=c(m,u,x,g);for(let E=0;E!==x;++E)M[E]=e[E];d.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,u,g,m){let S=f!==null?f.length:0,_=null;if(S!==0){if(_=l.value,m!==!0||_===null){let d=g+S*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(_===null||_.length<d)&&(_=new Float32Array(d));for(let x=0,M=g;x!==S;++x,M+=4)a.copy(f[x]).applyMatrix4(y,o),a.normal.toArray(_,M),_[M+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,_}}var gf=256,Ug=3,Fg=20,Ff=256,Of=16,Og=3,Bg=new W,zg=new se,wr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Bg}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,m=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(zg));let _=new xr(n,s,c);return _.position.copy(o),_.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=m,t.background=S,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gf,Da(t))}_fromTexture(t,e){t.mapping===qi||t.mapping===_s?this._setSize(t.image.length===0?gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zl(t,!1,!1),n=Math.log2(t)-Ug;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kg(),this._integrationMaterial=Gg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Of);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Og)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function kg(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ff}u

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
	`)}function Gg(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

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
	`)}function Vg(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Hg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===wa||g===Ea)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let S=new Fa(m.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",h),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,m=g===wa||g===Ea,S=g===qi||g===_s;if(m||S){let _=e.get(u),d=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new wr(i)),_=m?n.fromEquirectangular(u,_):n.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),_.texture;if(_!==void 0)return _.texture;{let y=u.image;return m&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new wr(i)),_=m?n.fromEquirectangular(u):n.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),u.addEventListener("dispose",c),_.texture):null}}}return u}function o(u,g){return g===wa?u.mapping=qi:g===Ea&&(u.mapping=_s),u}function l(u){let g=0,m=6;for(let S=0;S<m;S++)u[S]!==void 0&&g++;return g===m}function h(u){let g=u.target;g.removeEventListener("dispose",h);let m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function c(u){let g=u.target;g.removeEventListener("dispose",c);let m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Wg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mi("WebGLRenderer: "+n+" extension not supported."),s}}}function Xg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let _ in m.attributes)t.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let S=r.get(m);S&&(t.remove(S),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function h(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function c(m){let S=m.attributes;for(let _ in S)t.update(S[_],i.ARRAY_BUFFER)}function f(m){let S=m.index,_=m.attributes.position,d=0;if(_===void 0)return;let y=S!==null?S.count:_.count-1,x=_.count>=65535?fr:ur,M=new x(Math.ceil(y/3)*6,1),E=M.array;if(S!==null){let p=S.array;d=S.version;for(let w=0,D=0;w<y;w+=3){let A=p[w+0],N=p[w+1],O=p[w+2];E[D++]=A,E[D++]=N,E[D++]=N,E[D++]=O,E[D++]=O,E[D++]=A}}else{d=_.version;for(let p=0,w=0;p<y;p+=3){let D=p+0,A=p+1,N=p+2;E[w++]=D,E[w++]=A,E[w++]=A,E[w++]=N,E[w++]=N,E[w++]=D}}M.version=d;let v=r.get(m);v&&t.remove(v),r.set(m,M)}function u(m){let S=r.get(m);if(S){let _=m.index;_!==null&&S.version<_.version&&f(m)}else f(m);return r.get(m)}function g(){for(let m in s){let S=s[m].deref();S!==void 0&&l(S)}}return{get:h,update:c,getWireframeAttribute:u,dispose:g}}function qg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function h(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),e.update(u,n,g))}function c(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let S=0;for(let _=0;_<g;_++)S+=u[_];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:_e("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $g(i,t,e){let n=new WeakMap,s=new qe;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==f){let D=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;g===!0&&(x=1),m===!0&&(x=2),S===!0&&(x=3);let M=o.attributes.position.count*x,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*E*4*f),p=new Zr(v,M,E,f);p.type=Un,p.needsUpdate=!0;let w=x*4;for(let A=0;A<f;A++){let N=_[A],O=d[A],P=y[A],B=M*E*4*A;for(let H=0;H<N.count;H++){let J=H*w;g===!0&&(s.fromBufferAttribute(N,H),v[B+J+0]=s.x,v[B+J+1]=s.y,v[B+J+2]=s.z,v[B+J+3]=0),m===!0&&(s.fromBufferAttribute(O,H),v[B+J+4]=s.x,v[B+J+5]=s.y,v[B+J+6]=s.z,v[B+J+7]=0),S===!0&&(s.fromBufferAttribute(P,H),v[B+J+8]=s.x,v[B+J+9]=s.y,v[B+J+10]=s.z,v[B+J+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:p,size:new zt(M,E)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let S=0;S<h.length;S++)g+=h[S];let m=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Zg(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,f=h.geometry,u=t.get(h,f);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==c&&(g.update(),r.set(g,c))}return u}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var Jg={[kc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[ba]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[Xc]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function Kg(i,t,e,n,s,r){let a=new Jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Qe;c.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new be([0,2,0,0,2,0],2));let f=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ye(c,f),g=new ya(-1,1,1,-1,0,1),m=null,S=null,_=!1,d,y=null,x=[],M=!1,E=performance.now();this.setSize=function(v,p){a.setSize(v,p),o!==null&&o.setSize(v,p),l!==null&&l.setSize(v,p);for(let w=0;w<x.length;w++){let D=x[w];D.setSize&&D.setSize(v,p)}},this.setEffects=function(v){x=v,M=x.length>0&&x[0].isRenderPass===!0;let p=a.width,w=a.height;x.length>0&&o===null&&(o=new Jn(p,w,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(p,w,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&x.some(A=>A.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&h===null&&(h=new Wi(p,w),r===!0&&(h.format=Ii,h.type=Us)),a.dispose(),a.depthTexture=D?h:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let A=0;A<x.length;A++){let N=x[A];N.setSize&&N.setSize(p,w),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(v,p){if(_||v.toneMapping===Ci&&x.length===0)return!1;if(y=p,p!==null){let w=p.width,D=p.height;(a.width!==w||a.height!==D)&&this.setSize(w,D)}return M===!1&&v.setRenderTarget(a),d=v.toneMapping,v.toneMapping=Ci,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=d,_=!0;let p=performance.now(),w=(p-E)/1e3;E=p;let D=a,A=o;for(let N=0;N<x.length;N++){let O=x[N];O.enabled!==!1&&(O.render(v,A,D,w),O.needsSwap!==!1&&(D=A,A=A===o?l:o))}if(m!==v.outputColorSpace||S!==v.toneMapping){m=v.outputColorSpace,S=v.toneMapping,f.defines={},Ne.getTransfer(m)===ke&&(f.defines.SRGB_TRANSFER="");let N=Jg[S];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,v.setRenderTarget(y),v.render(u,g),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),f.dispose()}}var Bf=new Nn,zf=new Wi(1,1),kf=new ta(1),Gf=new Zr,Vf=new Ro,Hf=new Qr,_f=[],xf=[],yf=new Float32Array(16),vf=new Float32Array(9),Mf=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gl(i,t){let e=xf[t];e===void 0&&(e=new Int32Array(t),xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),yn(e,n)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),yn(e,n)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),yn(e,n)}}function r_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function Vl(i){return i.version===0&&(i.compareFunction=nh,i.needsUpdate=!0),i}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vl(zf):r=Bf,e.setTexture2D(t||r,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vf,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vl(kf):r=Hf,e.setTextureCube(t||r,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gf,s)}function __(i){switch(i){case 5126:return jg;case 35664:return Qg;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function x_(i,t){i.uniform1fv(this.addr,t)}function y_(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function v_(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function M_(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function S_(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function b_(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w_(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E_(i,t){i.uniform1iv(this.addr,t)}function T_(i,t){i.uniform2iv(this.addr,t)}function A_(i,t){i.uniform3iv(this.addr,t)}function R_(i,t){i.uniform4iv(this.addr,t)}function C_(i,t){i.uniform1uiv(this.addr,t)}function I_(i,t){i.uniform2uiv(this.addr,t)}function P_(i,t){i.uniform3uiv(this.addr,t)}function L_(i,t){i.uniform4uiv(this.addr,t)}function D_(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vl(zf):a=Bf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function N_(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vf,r[a])}function U_(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vl(kf):a=Hf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function F_(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gf,r[a])}function O_(i){switch(i){case 5126:return x_;case 35664:return y_;case 35665:return v_;case 35666:return M_;case 35674:return S_;case 35675:return b_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return I_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}var mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=__(e.type)}},gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O_(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function Sf(i,t){i.seq.push(t),i.map[t.id]=t}function B_(i,t,e){let n=i.name,s=n.length;for(fh.lastIndex=0;;){let r=fh.exec(n),a=fh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Sf(e,h===void 0?new mh(o,i,t):new gh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new _h(o),Sf(e,f)),e=f}}}var br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);B_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function bf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var z_=37297,k_=0;function G_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var wf=new Se;function V_(i){Ne._getMatrix(wf,Ne.workingColorSpace,i);let t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case Yr:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+G_(i.getShaderSource(t),o)}else return r}function H_(i,t){let e=V_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W_={[kc]:"Linear",[Gc]:"Reinhard",[Vc]:"Cineon",[ba]:"ACESFilmic",[Wc]:"AgX",[Xc]:"Neutral",[Hc]:"Custom"};function X_(i,t){let e=W_[t];return e===void 0?(xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new W;function q_(){Ne.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function $_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ua(i){return i!==""}function Tf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(J_,K_)}function K_(i,t){let e=Le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xh(e)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(j_,Q_)}function Q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var tx={[Ps]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function ex(i){return tx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nx={[_s]:"ENVMAP_MODE_REFRACTION"};function ix(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":nx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sx={[Jo]:"ENVMAP_BLENDING_MULTIPLY",[ku]:"ENVMAP_BLENDING_MIX",[Gu]:"ENVMAP_BLENDING_ADD"};function rx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sx[i.combine]||"ENVMAP_BLENDING_NONE"}function ax(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ex(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=ix(e),f=rx(e),u=Y_(e),g=$_(r),m=s.createProgram(),S,_,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ua).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ua).join(`
`),_.length>0&&(_+=`
`)):(S=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),_=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Le.tonemapping_pars_fragment:"",e.toneMapping!==Ci?X_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,H_("linearToOutputTexel",e.outputColorSpace),q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),a=xh(a),a=Tf(a,e),a=Af(a,e),o=xh(o),o=Tf(o,e),o=Af(o,e),a=Rf(a),o=Rf(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=d+S+a,x=d+_+o,M=bf(s,s.VERTEX_SHADER,y),E=bf(s,s.FRAGMENT_SHADER,x);s.attachShader(m,M),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(E)||"",B=N.trim(),H=O.trim(),J=P.trim(),k=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,E);else{let X=Ef(s,M,"vertex"),q=Ef(s,E,"fragment");_e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+X+`
`+q)}else B!==""?xe("WebGLProgram: Program Info Log:",B):(H===""||J==="")&&(j=!1);j&&(A.diagnostics={runnable:k,programLog:B,vertexShader:{log:H,prefix:S},fragmentShader:{log:J,prefix:_}})}s.deleteShader(M),s.deleteShader(E),p=new br(s,m),w=Z_(s,m)}let p;this.getUniforms=function(){return p===void 0&&v(this),p};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,z_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}var ox=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vh(t),e.set(t,n)),n}},vh=class{constructor(t){this.id=ox++,this.code=t,this.usedTimes=0}};function lx(i){return i===xs||i===Ia||i===Pa}function cx(i,t,e,n,s,r){let a=new cr,o=new yh,l=new Set,h=[],c=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,w,D,A,N,O){let P=A.fog,B=N.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,k=t.get(p.envMap||H,J),j=u[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&xe("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ot=q!==void 0?q.length:0,rt=0;B.morphAttributes.position!==void 0&&(rt=1),B.morphAttributes.normal!==void 0&&(rt=2),B.morphAttributes.color!==void 0&&(rt=3);let xt,Z,ut,Ct;if(j){let lt=Li[j];xt=lt.vertexShader,Z=lt.fragmentShader}else{xt=p.vertexShader,Z=p.fragmentShader;let lt=o.getVertexShaderStage(p),Rt=o.getFragmentShaderStage(p);o.update(p,lt,Rt),ut=lt.id,Ct=Rt.id}let Et=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Xt=N.isInstancedMesh===!0,Q=N.isBatchedMesh===!0,z=!!p.map,et=!!p.matcap,yt=!!k,gt=yt&&k.isPMREMTexture===!0,kt=!!p.aoMap,Vt=!!p.lightMap,ce=!!p.bumpMap&&p.wireframe===!1,jt=!!p.normalMap,ve=!!p.displacementMap,Me=!!p.emissiveMap,we=!!p.metalnessMap,oe=!!p.roughnessMap,dt=p.anisotropy>0,L=p.clearcoat>0,Ot=p.diffuseRoughness>0,Tt=p.dispersion>0,Ft=p.retroreflectivity>0,ht=p.iridescence>0,$t=p.sheen>0,pt=p.transmission>0,Mt=dt&&!!p.anisotropyMap,C=L&&!!p.clearcoatMap,b=L&&!!p.clearcoatNormalMap,$=L&&!!p.clearcoatRoughnessMap,vt=Ot&&!!p.diffuseRoughnessMap,mt=ht&&!!p.iridescenceMap,Pt=ht&&!!p.iridescenceThicknessMap,St=$t&&!!p.sheenColorMap,nt=$t&&!!p.sheenRoughnessMap,it=!!p.specularMap,Nt=!!p.specularColorMap,Ht=!!p.specularIntensityMap,F=pt&&!!p.transmissionMap,ft=pt&&!!p.thicknessMap,At=!!p.gradientMap,Ut=!!p.alphaMap,Bt=p.alphaTest>0,qt=!!p.alphaHash,fe=!!p.extensions,R=Ci;p.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(R=i.toneMapping);let G=gt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Y={shaderID:j,shaderType:p.type,shaderName:p.name,vertexShader:xt,fragmentShader:Z,defines:p.defines,customVertexShaderID:ut,customFragmentShaderID:Ct,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:Q,batchingColor:Q&&N._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&N.instanceColor!==null,instancingMorph:Xt&&N.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:z,matcap:et,envMap:yt,envMapMode:yt&&k.mapping,envMapPMREM:gt,envMapMaxLod:gt?G.length-1:null,envMapSize:gt?G[0].width:null,aoMap:kt,lightMap:Vt,bumpMap:ce,normalMap:jt,displacementMap:ve,emissiveMap:Me,normalMapObjectSpace:jt&&p.normalMapType===Wu,normalMapTangentSpace:jt&&p.normalMapType===La,packedNormalMap:jt&&p.normalMapType===La&&lx(p.normalMap.format),metalnessMap:we,roughnessMap:oe,anisotropy:dt,anisotropyMap:Mt,clearcoat:L,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:$,diffuseRoughness:Ot,diffuseRoughnessMap:vt,dispersion:Tt,retroreflection:Ft,iridescence:ht,iridescenceMap:mt,iridescenceThicknessMap:Pt,sheen:$t,sheenColorMap:St,sheenRoughnessMap:nt,specularMap:it,specularColorMap:Nt,specularIntensityMap:Ht,transmission:pt,transmissionMap:F,thicknessMap:ft,gradientMap:At,opaque:p.transparent===!1&&p.blending===Mr&&p.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Bt,alphaHash:qt,combine:p.combine,mapUv:z&&g(p.map.channel),aoMapUv:kt&&g(p.aoMap.channel),lightMapUv:Vt&&g(p.lightMap.channel),bumpMapUv:ce&&g(p.bumpMap.channel),normalMapUv:jt&&g(p.normalMap.channel),displacementMapUv:ve&&g(p.displacementMap.channel),emissiveMapUv:Me&&g(p.emissiveMap.channel),metalnessMapUv:we&&g(p.metalnessMap.channel),roughnessMapUv:oe&&g(p.roughnessMap.channel),anisotropyMapUv:Mt&&g(p.anisotropyMap.channel),clearcoatMapUv:C&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:St&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:nt&&g(p.sheenRoughnessMap.channel),specularMapUv:it&&g(p.specularMap.channel),specularColorMapUv:Nt&&g(p.specularColorMap.channel),specularIntensityMapUv:Ht&&g(p.specularIntensityMap.channel),transmissionMapUv:F&&g(p.transmissionMap.channel),thicknessMapUv:ft&&g(p.thicknessMap.channel),alphaMapUv:Ut&&g(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(jt||dt),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(z||Ut),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&jt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:rt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(lt=>lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:R,decodeVideoTexture:z&&p.map.isVideoTexture===!0&&Ne.getTransfer(p.map.colorSpace)===ke,decodeVideoTextureEmissive:Me&&p.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(p.emissiveMap.colorSpace)===ke,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===an,flipSided:p.side===_n,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:fe&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&p.extensions.multiDraw===!0||Q)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Y.vertexUv1s=l.has(1),Y.vertexUv2s=l.has(2),Y.vertexUv3s=l.has(3),l.clear(),Y}function S(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)w.push(D),w.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(_(w,p),d(w,p)),w.push(p.customProgramCacheKey),w.join()}function _(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function d(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let w=u[p.type],D;if(w){let A=Li[w];D=hf.clone(A.uniforms)}else D=p.uniforms;return D}function x(p,w){let D=c.get(w);return D!==void 0?++D.usedTimes:(D=new ax(i,w,p,s),h.push(D),c.set(w,D)),D}function M(p){if(--p.usedTimes===0){let w=h.indexOf(p);h[w]=h[h.length-1],h.pop(),c.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function v(){o.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:y,acquireProgram:x,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:v}}function hx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ux(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function If(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,m,S,_,d){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:g,material:m,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:_,group:d},i[t]=y):(y.id=u.id,y.object=u,y.geometry=g,y.material=m,y.materialVariant=a(u),y.groupOrder=S,y.renderOrder=u.renderOrder,y.z=_,y.group=d),t++,y}function l(u,g,m,S,_,d,y){y.reversedDepth===!0&&(_=-_);let x=o(u,g,m,S,_,d);m.transmission>0?n.push(x):m.transparent===!0?s.push(x):e.push(x)}function h(u,g,m,S,_,d){let y=o(u,g,m,S,_,d);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function c(u,g){e.length>1&&e.sort(u||ux),n.length>1&&n.sort(g||If),s.length>1&&s.sort(g||If)}function f(){for(let u=t,g=i.length;u<g;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:f,sort:c}}function fx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pf,i.set(n,[a])):s>=r.length?(a=new Pf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new se};break;case"SpotLight":e={position:new W,direction:new W,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function px(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var mx=0;function gx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _x(i){let t=new dx,e=px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Ge,a=new Ge;function o(h){let c=0,f=0,u=0,g=0,m=0,S=0,_=0,d=0,y=0,x=0,M=0,E=0,v=0,p=0,w=0,D=0;h.sort(gx);for(let N=0,O=h.length;N<O;N++){let P=h[N],B=P.color,H=P.intensity,J=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===xs?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=B.r*H,f+=B.g*H,u+=B.b*H;else if(P.isSunLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,q=e.get(P);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=k;let ot=X.getViewportCount();for(let rt=0;rt<ot;rt++)n.sunShadowMatrix[S+rt]=X.getMatrix(rt),n.sunShadowCascade[S+rt]=X._cascadeData[rt];S+=ot,m++}n.sun[g]=j,g++}else if(P.isDirectionalLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,q=e.get(P);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.directionalShadow[_]=q,n.directionalShadowMap[_]=k,n.directionalShadowMatrix[_]=P.shadow.matrix,E++}n.directional[_]=j,_++}else if(P.isSpotLight){let j=t.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(B).multiplyScalar(H),j.distance=J,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,n.spot[y]=j;let X=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,X.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[y]=X.matrix,P.castShadow){let q=e.get(P);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=k,p++}y++}else if(P.isRectAreaLight){let j=t.get(P);j.color.copy(B).multiplyScalar(H),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=j,x++}else if(P.isPointLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let X=P.shadow,q=e.get(P);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,n.pointShadow[d]=q,n.pointShadowMap[d]=k,n.pointShadowMatrix[d]=P.shadow.matrix,v++}n.point[d]=j,d++}else if(P.isHemisphereLight){let j=t.get(P);j.skyColor.copy(P.color).multiplyScalar(H),j.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[M]=j,M++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==g||A.directionalLength!==_||A.pointLength!==d||A.spotLength!==y||A.rectAreaLength!==x||A.hemiLength!==M||A.numSunShadows!==m||A.numDirectionalShadows!==E||A.numPointShadows!==v||A.numSpotShadows!==p||A.numSpotMaps!==w)&&(n.sun.length=g,n.directional.length=_,n.spot.length=y,n.rectArea.length=x,n.point.length=d,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,A.sunLength=g,A.directionalLength=_,A.pointLength=d,A.spotLength=y,A.rectAreaLength=x,A.hemiLength=M,A.numSunShadows=m,A.numDirectionalShadows=E,A.numPointShadows=v,A.numSpotShadows=p,A.numSpotMaps=w,n.version=mx++)}function l(h,c){let f=0,u=0,g=0,m=0,S=0,_=0,d=c.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let M=h[y];if(M.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),f++}else if(M.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),u++}else if(M.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),m++}else if(M.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(M.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),g++}else if(M.isHemisphereLight){let E=n.hemi[_];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),_++}}}return{setup:o,setupView:l,state:n}}function Lf(i){let t=new _x(i),e=[],n=[],s=[];function r(f){c.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function h(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function xx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Lf(i),t.set(s,[o])):r>=a.length?(o=new Lf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var yx=`void main() {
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
}`,Mx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Sx=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Df=new Ge,Na=new W,dh=new W;function bx(i,t,e){let n=new cs,s=new zt,r=new zt,a=new qe,o=new Fo,l=new Oo,h={},c=e.maxTextureSize,f={[gs]:_n,[_n]:gs,[an]:an},u=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:yx,fragmentShader:vx}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let m=new Qe;m.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ye(m,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let d=this.type;this.render=function(v,p,w){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||v.length===0)return;this.type===Mu&&(xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ls),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=d!==this.type;P&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=v.length;B<H;B++){let J=v[B],k=J.shadow;if(k===void 0){xe("WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();s.multiply(j),r.copy(k.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/j.y),s.y=r.y*j.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===vr){if(J.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Jn(s.x,s.y,{format:xs,type:pi,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),k.map.texture.name=J.name+".shadowMap",k.map.depthTexture=new Wi(s.x,s.y,Un),k.map.depthTexture.name=J.name+".shadowMapDepth",k.map.depthTexture.format=Si,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je}else J.isPointLight?(k.map=new Fa(s.x),k.map.depthTexture=new ta(s.x,di)):(k.map=new Jn(s.x,s.y),k.map.depthTexture=new Wi(s.x,s.y,di)),k.map.depthTexture.name=J.name+".shadowMap",k.map.depthTexture.format=Si,this.type===Ps?(k.map.depthTexture.compareFunction=X?eh:th,k.map.depthTexture.minFilter=Dn,k.map.depthTexture.magFilter=Dn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();J.isPointLight!==!0&&k.updateMatrices(J,w);let ot=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let rt=0;rt<q;rt++){let xt=k.getCamera(rt);if(J.isPointLight){let Z=k.camera,ut=k.matrix,Ct=J.distance||Z.far;Ct!==Z.far&&(Z.far=Ct,Z.updateProjectionMatrix()),Na.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Na),dh.copy(Z.position),dh.add(Mx[rt]),Z.up.copy(Sx[rt]),Z.lookAt(dh),Z.updateMatrixWorld(),ut.makeTranslation(-Na.x,-Na.y,-Na.z),Df.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Df,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,rt),i.clear();else{rt===0&&(i.setRenderTarget(k.map),i.clear());let Z=k.getViewport(rt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}n=k.getFrustum(rt),M(p,w,xt,J,ot,this.type)}k.isPointLightShadow!==!0&&this.type===vr&&y(k,w),k.needsUpdate=!1}d=this.type,_.needsUpdate=!1,i.setRenderTarget(D,A,N)};function y(v,p){let w=t.update(S);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,g.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),v.mapPass===null?v.mapPass=new Jn(s.x,s.y,{format:xs,type:pi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(p,null,w,u,S,null),g.uniforms.shadow_pass.value=v.mapPass.texture,g.uniforms.resolution.value.set(v.map.width,v.map.height),g.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(p,null,w,g,S,null)}function x(v,p,w,D){let A=null,N=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)A=N;else if(A=w.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=A.uuid,P=p.uuid,B=h[O];B===void 0&&(B={},h[O]=B);let H=B[P];H===void 0&&(H=A.clone(),B[P]=H,p.addEventListener("dispose",E)),A=H}if(A.visible=p.visible,A.wireframe=p.wireframe,D===vr?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:f[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=w}return A}function M(v,p,w,D,A,N){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&N===vr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let B=t.update(v),H=v.material;if(Array.isArray(H)){let J=B.groups;for(let k=0,j=J.length;k<j;k++){let X=J[k],q=H[X.materialIndex];if(q&&q.visible){let ot=x(v,q,D,N);v.onBeforeShadow(i,v,p,w,B,ot,X),i.renderBufferDirect(w,null,B,ot,v,X),v.onAfterShadow(i,v,p,w,B,ot,X)}}}else if(H.visible){let J=x(v,H,D,N);v.onBeforeShadow(i,v,p,w,B,J,null),i.renderBufferDirect(w,null,B,J,v,null),v.onAfterShadow(i,v,p,w,B,J,null)}}let P=v.children;for(let B=0,H=P.length;B<H;B++)M(P[B],p,w,D,A,N)}function E(v){v.target.removeEventListener("dispose",E);for(let w in h){let D=h[w],A=v.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function wx(i,t){function e(){let F=!1,ft=new qe,At=null,Ut=new qe(0,0,0,0);return{setMask:function(Bt){At!==Bt&&!F&&(i.colorMask(Bt,Bt,Bt,Bt),At=Bt)},setLocked:function(Bt){F=Bt},setClear:function(Bt,qt,fe,R,G){G===!0&&(Bt*=R,qt*=R,fe*=R),ft.set(Bt,qt,fe,R),Ut.equals(ft)===!1&&(i.clearColor(Bt,qt,fe,R),Ut.copy(ft))},reset:function(){F=!1,At=null,Ut.set(-1,0,0,0)}}}function n(){let F=!1,ft=!1,At=null,Ut=null,Bt=null;return{setReversed:function(qt){if(ft!==qt){let fe=t.get("EXT_clip_control");qt?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),ft=qt;let R=Bt;Bt=null,this.setClear(R)}},getReversed:function(){return ft},setTest:function(qt){qt?ct(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(qt){At!==qt&&!F&&(i.depthMask(qt),At=qt)},setFunc:function(qt){if(ft&&(qt=ef[qt]),Ut!==qt){switch(qt){case _o:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case Mo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=qt}},setLocked:function(qt){F=qt},setClear:function(qt){Bt!==qt&&(Bt=qt,ft&&(qt=1-qt),i.clearDepth(qt))},reset:function(){F=!1,At=null,Ut=null,Bt=null,ft=!1}}}function s(){let F=!1,ft=null,At=null,Ut=null,Bt=null,qt=null,fe=null,R=null,G=null;return{setTest:function(Y){F||(Y?ct(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Y){ft!==Y&&!F&&(i.stencilMask(Y),ft=Y)},setFunc:function(Y,lt,Rt){(At!==Y||Ut!==lt||Bt!==Rt)&&(i.stencilFunc(Y,lt,Rt),At=Y,Ut=lt,Bt=Rt)},setOp:function(Y,lt,Rt){(qt!==Y||fe!==lt||R!==Rt)&&(i.stencilOp(Y,lt,Rt),qt=Y,fe=lt,R=Rt)},setLocked:function(Y){F=Y},setClear:function(Y){G!==Y&&(i.clearStencil(Y),G=Y)},reset:function(){F=!1,ft=null,At=null,Ut=null,Bt=null,qt=null,fe=null,R=null,G=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,c={},f={},u={},g=new WeakMap,m=[],S=null,_=!1,d=null,y=null,x=null,M=null,E=null,v=null,p=null,w=new se(0,0,0),D=0,A=!1,N=null,O=null,P=null,B=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=j>=2);let q=null,ot={},rt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),Z=new qe().fromArray(rt),ut=new qe().fromArray(xt);function Ct(F,ft,At,Ut){let Bt=new Uint8Array(4),qt=i.createTexture();i.bindTexture(F,qt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<At;fe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(ft+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return qt}let Et={};Et[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(sr),jt(!1),ve(Uc),ct(i.CULL_FACE),Vt(Ls);function ct(F){c[F]!==!0&&(i.enable(F),c[F]=!0)}function Xt(F){c[F]!==!1&&(i.disable(F),c[F]=!1)}function Q(F,ft){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ft&&u[i.READ_FRAMEBUFFER]===ft?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ft),u[i.DRAW_FRAMEBUFFER]=ft,u[i.READ_FRAMEBUFFER]=ft,!0):u[F]===ft?!1:(i.bindFramebuffer(F,ft),u[F]=ft,!0)}function z(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function et(F,ft){let At=m,Ut=!1;if(F){At=g.get(ft),At===void 0&&(At=[],g.set(ft,At));let Bt=F.textures;if(At.length!==Bt.length||At[0]!==i.COLOR_ATTACHMENT0){for(let qt=0,fe=Bt.length;qt<fe;qt++)At[qt]=i.COLOR_ATTACHMENT0+qt;At.length=Bt.length,Ut=!0}}else At[0]!==i.BACK&&(At[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(At)}function yt(F){return S!==F?(i.useProgram(F),S=F,!0):!1}let gt={[Ds]:i.FUNC_ADD,[bu]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};gt[Eu]=i.MIN,gt[Tu]=i.MAX;let kt={[Au]:i.ZERO,[Ru]:i.ONE,[Cu]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Du]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[Nu]:i.ONE_MINUS_DST_COLOR,[Lu]:i.ONE_MINUS_DST_ALPHA,[Fu]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[zu]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(F,ft,At,Ut,Bt,qt,fe,R,G,Y){if(F===Ls){_===!0&&(Xt(i.BLEND),_=!1);return}if(_===!1&&(ct(i.BLEND),_=!0),F!==Su){if(F!==d||Y!==A){if((y!==Ds||E!==Ds)&&(i.blendEquation(i.FUNC_ADD),y=Ds,E=Ds),Y)switch(F){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_e("WebGLState: Invalid blending: ",F);break}else switch(F){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fc:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",F);break}x=null,M=null,v=null,p=null,w.set(0,0,0),D=0,d=F,A=Y}return}Bt=Bt||ft,qt=qt||At,fe=fe||Ut,(ft!==y||Bt!==E)&&(i.blendEquationSeparate(gt[ft],gt[Bt]),y=ft,E=Bt),(At!==x||Ut!==M||qt!==v||fe!==p)&&(i.blendFuncSeparate(kt[At],kt[Ut],kt[qt],kt[fe]),x=At,M=Ut,v=qt,p=fe),(R.equals(w)===!1||G!==D)&&(i.blendColor(R.r,R.g,R.b,G),w.copy(R),D=G),d=F,A=!1}function ce(F,ft){F.side===an?Xt(i.CULL_FACE):ct(i.CULL_FACE);let At=F.side===_n;ft&&(At=!At),jt(At),F.blending===Mr&&F.transparent===!1?Vt(Ls):Vt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ut=F.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),we(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(F){N!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),N=F)}function ve(F){F!==yu?(ct(i.CULL_FACE),F!==O&&(F===Uc?i.cullFace(i.BACK):F===vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),O=F}function Me(F){F!==P&&(k&&i.lineWidth(F),P=F)}function we(F,ft,At){F?(ct(i.POLYGON_OFFSET_FILL),(B!==ft||H!==At)&&(B=ft,H=At,a.getReversed()&&(ft=-ft,At=-At),i.polygonOffset(ft,At))):Xt(i.POLYGON_OFFSET_FILL)}function oe(F){F?ct(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function dt(F){F===void 0&&(F=i.TEXTURE0+J-1),q!==F&&(i.activeTexture(F),q=F)}function L(F,ft,At){At===void 0&&(q===null?At=i.TEXTURE0+J-1:At=q);let Ut=ot[At];Ut===void 0&&(Ut={type:void 0,texture:void 0},ot[At]=Ut),(Ut.type!==F||Ut.texture!==ft)&&(q!==At&&(i.activeTexture(At),q=At),i.bindTexture(F,ft||Et[F]),Ut.type=F,Ut.texture=ft)}function Ot(){let F=ot[q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(F){_e("WebGLState:",F)}}function Ft(){try{i.compressedTexImage3D(...arguments)}catch(F){_e("WebGLState:",F)}}function ht(){try{i.texSubImage2D(...arguments)}catch(F){_e("WebGLState:",F)}}function $t(){try{i.texSubImage3D(...arguments)}catch(F){_e("WebGLState:",F)}}function pt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){_e("WebGLState:",F)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){_e("WebGLState:",F)}}function C(){try{i.texStorage2D(...arguments)}catch(F){_e("WebGLState:",F)}}function b(){try{i.texStorage3D(...arguments)}catch(F){_e("WebGLState:",F)}}function $(){try{i.texImage2D(...arguments)}catch(F){_e("WebGLState:",F)}}function vt(){try{i.texImage3D(...arguments)}catch(F){_e("WebGLState:",F)}}function mt(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function Pt(F,ft){f[F]!==ft&&(i.pixelStorei(F,ft),f[F]=ft)}function St(F){Z.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function nt(F){ut.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ut.copy(F))}function it(F,ft){let At=h.get(ft);At===void 0&&(At=new WeakMap,h.set(ft,At));let Ut=At.get(F);Ut===void 0&&(Ut=i.getUniformBlockIndex(ft,F.name),i.uniformBlockBinding(ft,Ut,Ut),At.set(F,Ut))}function Nt(F,ft,At){let Bt=h.get(ft).get(F);l[Bt]!==At&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,At),l[Bt]=At)}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},f={},q=null,ot={},u={},l={},g=new WeakMap,m=[],S=null,_=!1,d=null,y=null,x=null,M=null,E=null,v=null,p=null,w=new se(0,0,0),D=0,A=!1,N=null,O=null,P=null,B=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Xt,bindFramebuffer:Q,getBoundFramebuffer:z,drawBuffers:et,useProgram:yt,setBlending:Vt,setMaterial:ce,setFlipSided:jt,setCullFace:ve,setLineWidth:Me,setPolygonOffset:we,setScissorTest:oe,activeTexture:dt,bindTexture:L,unbindTexture:Ot,compressedTexImage2D:Tt,compressedTexImage3D:Ft,texImage2D:$,texImage3D:vt,pixelStorei:Pt,getParameter:mt,updateUBOMapping:it,uniformBlockBinding:Nt,texStorage2D:C,texStorage3D:b,texSubImage2D:ht,texSubImage3D:$t,compressedTexSubImage2D:pt,compressedTexSubImage3D:Mt,scissor:St,viewport:nt,reset:Ht}}function Ex(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new zt,c=new WeakMap,f=new Set,u,g=new WeakMap,m=new Set,S=new FinalizationRegistry(C=>m.delete(C)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,b){return _?new OffscreenCanvas(C,b):$r("canvas")}function y(C,b,$){let vt=1,mt=Mt(C);if((mt.width>$||mt.height>$)&&(vt=$/Math.max(mt.width,mt.height)),vt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Pt=Math.floor(vt*mt.width),St=Math.floor(vt*mt.height);u===void 0&&(u=d(Pt,St));let nt=b?d(Pt,St):u;return nt.width=Pt,nt.height=St,nt.getContext("2d").drawImage(C,0,0,Pt,St),xe("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Pt+"x"+St+")."),nt}else return"data"in C&&xe("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),C;return C}function x(C){return C.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,b,$,vt,mt,Pt=!1){if(C!==null){if(i[C]!==void 0)return i[C];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;vt&&(St=t.get("EXT_texture_norm16"),St||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=b;if(b===i.RED&&($===i.FLOAT&&(nt=i.R32F),$===i.HALF_FLOAT&&(nt=i.R16F),$===i.UNSIGNED_BYTE&&(nt=i.R8),$===i.UNSIGNED_SHORT&&St&&(nt=St.R16_EXT),$===i.SHORT&&St&&(nt=St.R16_SNORM_EXT)),b===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.R8UI),$===i.UNSIGNED_SHORT&&(nt=i.R16UI),$===i.UNSIGNED_INT&&(nt=i.R32UI),$===i.BYTE&&(nt=i.R8I),$===i.SHORT&&(nt=i.R16I),$===i.INT&&(nt=i.R32I)),b===i.RG&&($===i.FLOAT&&(nt=i.RG32F),$===i.HALF_FLOAT&&(nt=i.RG16F),$===i.UNSIGNED_BYTE&&(nt=i.RG8),$===i.UNSIGNED_SHORT&&St&&(nt=St.RG16_EXT),$===i.SHORT&&St&&(nt=St.RG16_SNORM_EXT)),b===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RG8UI),$===i.UNSIGNED_SHORT&&(nt=i.RG16UI),$===i.UNSIGNED_INT&&(nt=i.RG32UI),$===i.BYTE&&(nt=i.RG8I),$===i.SHORT&&(nt=i.RG16I),$===i.INT&&(nt=i.RG32I)),b===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),$===i.UNSIGNED_INT&&(nt=i.RGB32UI),$===i.BYTE&&(nt=i.RGB8I),$===i.SHORT&&(nt=i.RGB16I),$===i.INT&&(nt=i.RGB32I)),b===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),$===i.UNSIGNED_INT&&(nt=i.RGBA32UI),$===i.BYTE&&(nt=i.RGBA8I),$===i.SHORT&&(nt=i.RGBA16I),$===i.INT&&(nt=i.RGBA32I)),b===i.RGB&&($===i.UNSIGNED_SHORT&&St&&(nt=St.RGB16_EXT),$===i.SHORT&&St&&(nt=St.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),b===i.RGBA){let it=Pt?Yr:Ne.getTransfer(mt);$===i.FLOAT&&(nt=i.RGBA32F),$===i.HALF_FLOAT&&(nt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(nt=it===ke?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&St&&(nt=St.RGBA16_EXT),$===i.SHORT&&St&&(nt=St.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function p(C,b){let $;return C?b===null||b===di||b===Us?$=i.DEPTH24_STENCIL8:b===Un?$=i.DEPTH32F_STENCIL8:b===Sr&&($=i.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===di||b===Us?$=i.DEPTH_COMPONENT24:b===Un?$=i.DEPTH_COMPONENT32F:b===Sr&&($=i.DEPTH_COMPONENT16),$}function w(C,b){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==je&&C.minFilter!==Dn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function D(C){let b=new WeakRef(C);n.get(C).__ref=b,m.add(b),S.register(C,b,b)}function A(C){let b=n.get(C).__ref;b!==void 0&&(m.delete(b),S.unregister(b))}function N(C){P(C.target)}function O(C){B(C.target)}function P(C){C.removeEventListener("dispose",N),A(C),J(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&f.delete(C)}function B(C){C.removeEventListener("dispose",O),A(C),j(C)}function H(){for(let C of m){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):P(b))}m.clear(),f.clear()}function J(C){let b=n.get(C);if(b.__webglInit===void 0)return;let $=C.source,vt=g.get($);if(vt){let mt=vt[b.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&k(C),Object.keys(vt).length===0&&g.delete($)}n.remove(C)}function k(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let $=C.source,vt=g.get($);delete vt[b.__cacheKey],a.memory.textures--}function j(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let $=C.depthTexture;if($&&$.renderTarget===C&&P($),C.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(b.__webglFramebuffer[mt]))for(let Pt=0;Pt<b.__webglFramebuffer[mt].length;Pt++)i.deleteFramebuffer(b.__webglFramebuffer[mt][Pt]);else i.deleteFramebuffer(b.__webglFramebuffer[mt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[mt])}else{if(Array.isArray(b.__webglFramebuffer))for(let mt=0;mt<b.__webglFramebuffer.length;mt++)i.deleteFramebuffer(b.__webglFramebuffer[mt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let mt=0;mt<b.__webglColorRenderbuffer.length;mt++)b.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[mt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let vt=C.textures;for(let mt=0,Pt=vt.length;mt<Pt;mt++){let St=n.get(vt[mt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(vt[mt])}n.remove(C)}let X=0;function q(){X=0}function ot(){return X}function rt(C){X=C}function xt(){let C=X;return C>=s.maxTextures&&xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function Z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function ut(C,b){let $=n.get(C);if(C.isVideoTexture&&$t(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let vt=C.image;if(vt===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt($,C,b);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+b)}function Ct(C,b){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Vt($,C,b);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+b)}function Et(C,b){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Vt($,C,b);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+b)}function ct(C,b){let $=n.get(C);if(C.version>0&&$.__version!==C.version){ce($,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+b)}let Xt={[Vi]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},Q={[je]:i.NEAREST,[Ko]:i.NEAREST_MIPMAP_NEAREST,[Yc]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[Vu]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},z={[qu]:i.NEVER,[nh]:i.ALWAYS,[Yu]:i.LESS,[th]:i.LEQUAL,[$u]:i.EQUAL,[eh]:i.GEQUAL,[Zu]:i.GREATER,[Ju]:i.NOTEQUAL};function et(C,b){let $=b.magFilter,vt=b.minFilter;if(b.type===Un&&b.format!==Si&&b.format!==Ii&&t.has("OES_texture_float_linear")===!1&&(($!==je||vt!==je&&vt!==Ko)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=je,vt=vt!==je&&vt!==Dn&&b.mipmaps.length>0?Ko:je),i.texParameteri(C,i.TEXTURE_WRAP_S,Xt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Xt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Xt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Q[$]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Q[vt]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,z[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===je||b.minFilter!==Yc&&b.minFilter!==Ns||b.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function yt(C,b){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",N),D(b));let vt=b.source,mt=g.get(vt);mt===void 0&&(mt={},g.set(vt,mt));let Pt=Z(b);if(Pt!==C.__cacheKey){mt[Pt]===void 0&&(mt[Pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),mt[Pt].usedTimes++;let St=mt[C.__cacheKey];St!==void 0&&(mt[C.__cacheKey].usedTimes--,St.usedTimes===0&&k(b)),C.__cacheKey=Pt,C.__webglTexture=mt[Pt].texture}return $}function gt(C,b,$){return Math.floor(Math.floor(C/$)/b)}function kt(C,b,$,vt){let Pt=C.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,$,vt,b.data);else{Pt.sort((Ht,F)=>Ht.start-F.start);let St=0;for(let Ht=1;Ht<Pt.length;Ht++){let F=Pt[St],ft=Pt[Ht],At=F.start+F.count,Ut=gt(ft.start,b.width,4),Bt=gt(F.start,b.width,4);ft.start<=At+1&&Ut===Bt&&gt(ft.start+ft.count-1,b.width,4)===Ut?F.count=Math.max(F.count,ft.start+ft.count-F.start):(++St,Pt[St]=ft)}Pt.length=St+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Ht=0,F=Pt.length;Ht<F;Ht++){let ft=Pt[Ht],At=Math.floor(ft.start/4),Ut=Math.ceil(ft.count/4),Bt=At%b.width,qt=Math.floor(At/b.width),fe=Ut,R=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,Bt,qt,fe,R,$,vt,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function Vt(C,b,$){let vt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(vt=i.TEXTURE_3D);let mt=yt(C,b),Pt=b.source;e.bindTexture(vt,C.__webglTexture,i.TEXTURE0+$);let St=n.get(Pt);if(Pt.version!==St.__version||mt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let R=Ne.getPrimaries(Ne.workingColorSpace),G=b.colorSpace===Yi?null:Ne.getPrimaries(b.colorSpace),Y=b.colorSpace===Yi||R===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let it=y(b.image,!1,s.maxTextureSize);it=pt(b,it);let Nt=r.convert(b.format,b.colorSpace),Ht=r.convert(b.type),F=v(b.internalFormat,Nt,Ht,b.normalized,b.colorSpace,b.isVideoTexture);et(vt,b);let ft,At=b.mipmaps,Ut=b.isVideoTexture!==!0,Bt=St.__version===void 0||mt===!0,qt=Pt.dataReady,fe=w(b,it);if(b.isDepthTexture)F=p(b.format===Ii,b.type),Bt&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,F,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,F,it.width,it.height,0,Nt,Ht,null));else if(b.isDataTexture)if(At.length>0){Ut&&Bt&&e.texStorage2D(i.TEXTURE_2D,fe,F,At[0].width,At[0].height);for(let R=0,G=At.length;R<G;R++)ft=At[R],Ut?qt&&e.texSubImage2D(i.TEXTURE_2D,R,0,0,ft.width,ft.height,Nt,Ht,ft.data):e.texImage2D(i.TEXTURE_2D,R,F,ft.width,ft.height,0,Nt,Ht,ft.data);b.generateMipmaps=!1}else Ut?(Bt&&e.texStorage2D(i.TEXTURE_2D,fe,F,it.width,it.height),qt&&kt(b,it,Nt,Ht)):e.texImage2D(i.TEXTURE_2D,0,F,it.width,it.height,0,Nt,Ht,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ut&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,F,At[0].width,At[0].height,it.depth);for(let R=0,G=At.length;R<G;R++)if(ft=At[R],b.format!==mi)if(Nt!==null)if(Ut){if(qt)if(b.layerUpdates.size>0){let Y=uh(ft.width,ft.height,b.format,b.type);for(let lt of b.layerUpdates){let Rt=ft.data.subarray(lt*Y/ft.data.BYTES_PER_ELEMENT,(lt+1)*Y/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,R,0,0,lt,ft.width,ft.height,1,Nt,Rt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,R,0,0,0,ft.width,ft.height,it.depth,Nt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,R,F,ft.width,ft.height,it.depth,0,ft.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,R,0,0,0,ft.width,ft.height,it.depth,Nt,Ht,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,R,F,ft.width,ft.height,it.depth,0,Nt,Ht,ft.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ut&&Bt&&e.texStorage2D(i.TEXTURE_2D,fe,F,At[0].width,At[0].height);for(let R=0,G=At.length;R<G;R++)ft=At[R],b.format!==mi?Nt!==null?Ut?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,R,0,0,ft.width,ft.height,Nt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,R,F,ft.width,ft.height,0,ft.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?qt&&e.texSubImage2D(i.TEXTURE_2D,R,0,0,ft.width,ft.height,Nt,Ht,ft.data):e.texImage2D(i.TEXTURE_2D,R,F,ft.width,ft.height,0,Nt,Ht,ft.data)}else if(b.isDataArrayTexture)if(Ut){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,F,it.width,it.height,it.depth),qt)if(b.layerUpdates.size>0){let R=uh(it.width,it.height,b.format,b.type);for(let G of b.layerUpdates){let Y=it.data.subarray(G*R/it.data.BYTES_PER_ELEMENT,(G+1)*R/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,G,it.width,it.height,1,Nt,Ht,Y)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Nt,Ht,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,it.width,it.height,it.depth,0,Nt,Ht,it.data);else if(b.isData3DTexture)Ut?(Bt&&e.texStorage3D(i.TEXTURE_3D,fe,F,it.width,it.height,it.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Nt,Ht,it.data)):e.texImage3D(i.TEXTURE_3D,0,F,it.width,it.height,it.depth,0,Nt,Ht,it.data);else if(b.isFramebufferTexture){if(Bt)if(Ut)e.texStorage2D(i.TEXTURE_2D,fe,F,it.width,it.height);else{let R=it.width,G=it.height;for(let Y=0;Y<fe;Y++)e.texImage2D(i.TEXTURE_2D,Y,F,R,G,0,Nt,Ht,null),R>>=1,G>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let R=i.canvas;if(R.getAttribute("content")!=="drawable"&&R.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==R){R.appendChild(it),f.add(b),R.onpaint=Rt=>{let Yt=Rt.changedElements;for(let Ae of f)Yt.includes(Ae.image)&&(Ae.needsUpdate=!0)},R.requestPaint();return}let G;try{G=R.getElementImageDefaultSize(it)}catch(Rt){if(Rt.name!=="InvalidStateError")throw Rt;R.requestPaint();return}let Y=Math.ceil(G.width),lt=Math.ceil(G.height);if(Y===0||lt===0)return;(Bt||C.__width!==Y||C.__height!==lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Y,lt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Y,C.__height=lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:Y,height:lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(At.length>0){if(Ut&&Bt){let R=Mt(At[0]);e.texStorage2D(i.TEXTURE_2D,fe,F,R.width,R.height)}for(let R=0,G=At.length;R<G;R++)ft=At[R],Ut?qt&&e.texSubImage2D(i.TEXTURE_2D,R,0,0,Nt,Ht,ft):e.texImage2D(i.TEXTURE_2D,R,F,Nt,Ht,ft);b.generateMipmaps=!1}else if(Ut){if(Bt){let R=Mt(it);e.texStorage2D(i.TEXTURE_2D,fe,F,R.width,R.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Ht,it)}else e.texImage2D(i.TEXTURE_2D,0,F,Nt,Ht,it);x(b)&&b.mipmapsAutoUpdate===!0&&M(vt),St.__version=Pt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ce(C,b,$){if(b.image.length!==6)return;let vt=yt(C,b),mt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);let Pt=n.get(mt);if(mt.version!==Pt.__version||vt===!0){e.activeTexture(i.TEXTURE0+$);let St=Ne.getPrimaries(Ne.workingColorSpace),nt=b.colorSpace===Yi?null:Ne.getPrimaries(b.colorSpace),it=b.colorSpace===Yi||St===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Nt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ht=b.image[0]&&b.image[0].isDataTexture,F=[];for(let lt=0;lt<6;lt++)!Nt&&!Ht?F[lt]=y(b.image[lt],!0,s.maxCubemapSize):F[lt]=Ht?b.image[lt].image:b.image[lt],F[lt]=pt(b,F[lt]);let ft=F[0],At=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type),Bt=v(b.internalFormat,At,Ut,b.normalized,b.colorSpace),qt=b.isVideoTexture!==!0,fe=Pt.__version===void 0||vt===!0,R=mt.dataReady,G=w(b,ft);et(i.TEXTURE_CUBE_MAP,b);let Y;if(b.isDepthTexture){if(Bt=p(b.format===Ii,b.type),fe)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,ft.width,ft.height);else for(let lt=0;lt<6;lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Bt,ft.width,ft.height,0,At,Ut,null)}else if(Nt){qt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,G,Bt,ft.width,ft.height);for(let lt=0;lt<6;lt++){Y=F[lt].mipmaps;for(let Rt=0;Rt<Y.length;Rt++){let Yt=Y[Rt];b.format!==mi?At!==null?qt?R&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Rt,0,0,Yt.width,Yt.height,At,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Rt,Bt,Yt.width,Yt.height,0,Yt.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Rt,0,0,Yt.width,Yt.height,At,Ut,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Rt,Bt,Yt.width,Yt.height,0,At,Ut,Yt.data)}}}else{if(Y=b.mipmaps,qt&&fe){Y.length>0&&G++;let lt=Mt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,G,Bt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(Ht){qt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,F[lt].width,F[lt].height,At,Ut,F[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Bt,F[lt].width,F[lt].height,0,At,Ut,F[lt].data);for(let Rt=0;Rt<Y.length;Rt++){let Ae=Y[Rt].image[lt].image;qt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Rt+1,0,0,Ae.width,Ae.height,At,Ut,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Rt+1,Bt,Ae.width,Ae.height,0,At,Ut,Ae.data)}}else{qt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,At,Ut,F[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Bt,At,Ut,F[lt]);for(let Rt=0;Rt<Y.length;Rt++){let Yt=Y[Rt];qt?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Rt+1,0,0,At,Ut,Yt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Rt+1,Bt,At,Ut,Yt.image[lt])}}}x(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Pt.__version=mt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function jt(C,b,$,vt,mt,Pt){let St=r.convert($.format,$.colorSpace),nt=r.convert($.type),it=v($.internalFormat,St,nt,$.normalized,$.colorSpace),Nt=n.get(b),Ht=n.get($);if(Ht.__renderTarget=b,!Nt.__hasExternalTextures){let F=Math.max(1,b.width>>Pt),ft=Math.max(1,b.height>>Pt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,Pt,it,F,ft,b.depth,0,St,nt,null):e.texImage2D(mt,Pt,it,F,ft,0,St,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,mt,Ht.__webglTexture,0,Ft(b)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,mt,Ht.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(C,b,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let vt=b.depthTexture,mt=vt&&vt.isDepthTexture?vt.type:null,Pt=p(b.stencilBuffer,mt),St=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(b),Pt,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(b),Pt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,C)}else{let vt=b.textures;for(let mt=0;mt<vt.length;mt++){let Pt=vt[mt],St=r.convert(Pt.format,Pt.colorSpace),nt=r.convert(Pt.type),it=v(Pt.internalFormat,St,nt,Pt.normalized,Pt.colorSpace);ht(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(b),it,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(b),it,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,it,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(C,b,$){let vt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=n.get(b.depthTexture);mt.__renderTarget=b;let Pt=vt?b.depthTexture.image[0]:b.depthTexture.image;(!mt.__webglTexture||Pt.width!==b.width||Pt.height!==b.height)&&(Pt.width=b.width,Pt.height=b.height,b.depthTexture.needsUpdate=!0),vt?ct(b.depthTexture,0):ut(b.depthTexture,0);let St=mt.__webglTexture,nt=Ft(b),it=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Nt=b.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Si)ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,it,St,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,it,St,0);else if(b.depthTexture.format===Ii)ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,it,St,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,it,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(C){let b=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let vt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),vt){let mt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,vt.removeEventListener("dispose",mt)};vt.addEventListener("dispose",mt),b.__depthDisposeCallback=mt}b.__boundDepthTexture=vt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if($)for(let vt=0;vt<6;vt++)Me(b.__webglFramebuffer[vt],C,vt);else C.texture.mipmaps.length>0?Me(b.__webglFramebuffer[0],C,0):Me(b.__webglFramebuffer,C,0);else if($){b.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[vt]),b.__webglDepthbuffer[vt]===void 0)b.__webglDepthbuffer[vt]=i.createRenderbuffer(),ve(b.__webglDepthbuffer[vt],C,!1);else{let mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=b.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Pt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ve(b.__webglDepthbuffer,C,!1);else{let mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(C,b,$){let vt=n.get(C);b!==void 0&&jt(vt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&we(C)}function dt(C){let b=C.texture,$=n.get(C),vt=n.get(b);C.addEventListener("dispose",O),D(C);let mt=C.textures,Pt=C.isWebGLCubeRenderTarget===!0,St=mt.length>1;if(St||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=b.version,a.memory.textures++),Pt){$.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(b.mipmaps.length>0){$.__webglFramebuffer[nt]=[];for(let it=0;it<b.mipmaps.length;it++)$.__webglFramebuffer[nt][it]=i.createFramebuffer()}else $.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){$.__webglFramebuffer=[];for(let nt=0;nt<b.mipmaps.length;nt++)$.__webglFramebuffer[nt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(St)for(let nt=0,it=mt.length;nt<it;nt++){let Nt=n.get(mt[nt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ht(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let nt=0;nt<mt.length;nt++){let it=mt[nt];$.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[nt]);let Nt=r.convert(it.format,it.colorSpace),Ht=r.convert(it.type),F=v(it.internalFormat,Nt,Ht,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),ft=Ft(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,F,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,$.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ve($.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),et(i.TEXTURE_CUBE_MAP,b);for(let nt=0;nt<6;nt++)if(b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)jt($.__webglFramebuffer[nt][it],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else jt($.__webglFramebuffer[nt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);x(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(St){for(let nt=0,it=mt.length;nt<it;nt++){let Nt=mt[nt],Ht=n.get(Nt),F=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Ht.__webglTexture),et(F,Nt),jt($.__webglFramebuffer,C,Nt,i.COLOR_ATTACHMENT0+nt,F,0),x(Nt)&&M(F)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,vt.__webglTexture),et(nt,b),b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)jt($.__webglFramebuffer[it],C,b,i.COLOR_ATTACHMENT0,nt,it);else jt($.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,nt,0);x(b)?M(nt):b.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&we(C)}function L(C){let b=C.textures;for(let $=0,vt=b.length;$<vt;$++){let mt=b[$];if(x(mt)&&mt.mipmapsAutoUpdate===!0){let Pt=E(C),St=n.get(mt).__webglTexture;e.bindTexture(Pt,St),M(Pt),e.unbindTexture()}}}let Ot=[];function Tt(C){if(C.samples>0){if(ht(C)===!1){let b=C.textures,$=C.width,vt=C.height,mt=i.COLOR_BUFFER_BIT,Pt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(C),nt=b.length>1;if(nt)for(let Nt=0;Nt<b.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Nt=0;Nt<b.length;Nt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Nt]);let Ht=n.get(b[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,$,vt,0,0,$,vt,mt,i.NEAREST),l===!0&&(Ot.length=0,Ot.push(i.COLOR_ATTACHMENT0+Nt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ot.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Nt=0;Nt<b.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,St.__webglColorRenderbuffer[Nt]);let Ht=n.get(b[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ft(C){return Math.min(s.maxSamples,C.samples)}function ht(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function $t(C){let b=a.render.frame;c.get(C)!==b&&(c.set(C,b),C.update())}function pt(C,b){let $=C.colorSpace,vt=C.format,mt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==qr&&$!==Yi&&(Ne.getTransfer($)===ke?(vt!==mi||mt!==Gn)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",$)),b}function Mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=xt,this.resetTextureUnits=q,this.getTextureUnits=ot,this.setTextureUnits=rt,this.setTexture2D=ut,this.setTexture2DArray=Ct,this.setTexture3D=Et,this.setTextureCube=ct,this.rebindTextures=oe,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=ht,this.dispose=H}function Tx(i,t){function e(n,s=Yi){let r,a=Ne.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$c)return i.BYTE;if(n===Zc)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===Qc)return i.RGB;if(n===mi)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===Ta||n===Aa||n===Ra||n===Ca)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===fl||n===dl||n===Ia||n===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return r.COMPRESSED_R11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Il||n===Pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===Pa||n===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ax=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ai({vertexShader:Ax,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,f=null,u=null,g=null,m=null,S=typeof XRWebGLBinding<"u",_=new Mh,d={},y=e.getContextAttributes(),x=null,M=null,E=[],v=[],p=new zt,w=null,D=null,A=new Ln;A.viewport=new qe;let N=new Ln;N.viewport=new qe;let O=[A,N],P=new Zo,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ut=E[Z];return ut===void 0&&(ut=new hr,E[Z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Z){let ut=E[Z];return ut===void 0&&(ut=new hr,E[Z]=ut),ut.getGripSpace()},this.getHand=function(Z){let ut=E[Z];return ut===void 0&&(ut=new hr,E[Z]=ut),ut.getHandSpace()};function J(Z){let ut=v.indexOf(Z.inputSource);if(ut===-1)return;let Ct=E[ut];Ct!==void 0&&(Ct.update(Z.inputSource,Z.frame,h||a),Ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<E.length;Z++){let ut=v[Z];ut!==null&&(v[Z]=null,E[Z].disconnect(ut))}B=null,H=null,_.reset();for(let Z in d)delete d[Z];if(t.setRenderTarget(x),g=null,u=null,f=null,s=null,M=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(p.width,p.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Et=null,ct=null;y.depth&&(ct=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=y.stencil?Ii:Si,Et=y.stencil?Us:di);let Xt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Jn(u.textureWidth,u.textureHeight,{format:mi,type:Gn,depthTexture:new Wi(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Jn(g.framebufferWidth,g.framebufferHeight,{format:mi,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(Z){for(let ut=0;ut<Z.removed.length;ut++){let Ct=Z.removed[ut],Et=v.indexOf(Ct);Et>=0&&(v[Et]=null,E[Et].disconnect(Ct))}for(let ut=0;ut<Z.added.length;ut++){let Ct=Z.added[ut],Et=v.indexOf(Ct);if(Et===-1){for(let Xt=0;Xt<E.length;Xt++)if(Xt>=v.length){v.push(Ct),Et=Xt;break}else if(v[Xt]===null){v[Xt]=Ct,Et=Xt;break}if(Et===-1)break}let ct=E[Et];ct&&ct.connect(Ct)}}function X(Z,ut){ut===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ut.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ut=Z.near,Ct=Z.far;_.texture!==null&&(_.depthNear>0&&(ut=_.depthNear),_.depthFar>0&&(Ct=_.depthFar)),P.near=N.near=A.near=ut,P.far=N.far=A.far=Ct,(B!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,H=P.far),P.layers.mask=Z.layers.mask|6,A.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let Et=Z.parent,ct=P.cameras;X(P,Et);for(let Xt=0;Xt<ct.length;Xt++)X(ct[Xt],Et);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,P,Et)};function q(Z,ut,Ct){Ct===null?Z.matrix.copy(ut.matrixWorld):(Z.matrix.copy(Ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ut.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=or*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(Z){return d[Z]};let ot=null;function rt(Z,ut){if(c=ut.getViewerPose(h||a),m=ut,c!==null){let Ct=c.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let Et=!1;Ct.length!==P.cameras.length&&(P.cameras.length=0,Et=!0);for(let z=0;z<Ct.length;z++){let et=Ct[z],yt=null;if(g!==null)yt=g.getViewport(et);else{let kt=f.getViewSubImage(u,et);yt=kt.viewport,z===0&&(t.setRenderTargetTextures(M,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(M))}let gt=O[z];gt===void 0&&(gt=new Ln,gt.layers.enable(z),gt.viewport=new qe,O[z]=gt),gt.matrix.fromArray(et.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(et.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(yt.x,yt.y,yt.width,yt.height),z===0&&(P.matrix.copy(gt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Et===!0&&P.cameras.push(gt)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let z=f.getDepthInformation(Ct[0]);z&&z.isValid&&z.texture&&_.init(z,s.renderState)}if(ct&&ct.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let z=0;z<Ct.length;z++){let et=Ct[z].camera;if(et){let yt=d[et];yt||(yt=new ea,d[et]=yt);let gt=f.getCameraImage(et);yt.sourceTexture=gt}}}}for(let Ct=0;Ct<E.length;Ct++){let Et=v[Ct],ct=E[Ct];Et!==null&&ct!==void 0&&ct.update(Et,ut,h||a)}ot&&ot(Z,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),m=null}let xt=new Nf;xt.setAnimationLoop(rt),this.setAnimationLoop=function(Z){ot=Z},this.dispose=function(){}}},Cx=new Ge,Wf=new Se;Wf.set(-1,0,0,0,1,0,0,0,1);function Ix(i,t){function e(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function n(_,d){d.color.getRGB(_.fogColor.value,lh(i)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function s(_,d,y,x,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(_,d):d.isMeshLambertMaterial?(r(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(_,d),f(_,d)):d.isMeshPhongMaterial?(r(_,d),c(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(_,d),u(_,d),d.isMeshPhysicalMaterial&&g(_,d,M)):d.isMeshMatcapMaterial?(r(_,d),m(_,d)):d.isMeshDepthMaterial?r(_,d):d.isMeshDistanceMaterial?(r(_,d),S(_,d)):d.isMeshNormalMaterial?r(_,d):d.isLineBasicMaterial?(a(_,d),d.isLineDashedMaterial&&o(_,d)):d.isPointsMaterial?l(_,d,y,x):d.isSpriteMaterial?h(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,e(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,e(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,e(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===_n&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,e(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===_n&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,e(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,e(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);let y=t.get(d),x=y.envMap,M=y.envMapRotation;x&&(_.envMap.value=x,_.envMapRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Wf),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,_.aoMapTransform))}function a(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,e(d.map,_.mapTransform))}function o(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function l(_,d,y,x){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*y,_.scale.value=x*.5,d.map&&(_.map.value=d.map,e(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,e(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function h(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,e(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,e(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function c(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function f(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function u(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function g(_,d,y){_.ior.value=d.ior,d.diffuseRoughness>0&&(_.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===_n&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=y.texture,_.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,d){d.matcap&&(_.matcap.value=d.matcap)}function S(_,d){let y=t.get(d).light;_.referencePosition.value.setFromMatrixPosition(y.matrixWorld),_.nearDistance.value=y.shadow.camera.near,_.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Px(i,t,e,n){let s={},r={};function a(y,x){let M=x.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,x){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",_));let E=x.program;n.updateUBOMapping(y,E);let v=t.render.frame;r[y.id]!==v&&(h(y),r[y.id]=v)}function l(y){let x=i.createBuffer(),M=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function h(y){let x=s[y.id],M=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let v=0,p=M.length;v<p;v++){let w=M[v];if(Array.isArray(w))for(let D=0,A=w.length;D<A;D++)c(w[D],v,D,E);else c(w,v,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(y,x,M,E){if(u(y,x,M,E)===!0){let v=y.__offset,p=y.value;if(Array.isArray(p)){let w=0;for(let D=0;D<p.length;D++){let A=p[D],N=S(A,!0);f(A,y.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function f(y,x,M){typeof y=="number"||typeof y=="boolean"?x[M]=y:y.isMatrix3?(x[M]=y.elements[0],x[M+1]=y.elements[1],x[M+2]=y.elements[2],x[M+3]=0,x[M+4]=y.elements[3],x[M+5]=y.elements[4],x[M+6]=y.elements[5],x[M+7]=0,x[M+8]=y.elements[6],x[M+9]=y.elements[7],x[M+10]=y.elements[8],x[M+11]=0):ArrayBuffer.isView(y)?x.set(y.subarray(0,x.length-M),M):y.toArray(x,M)}function u(y,x,M,E){let v=y.value,p=x+"_"+M;if(Array.isArray(v)){E[p]===void 0&&(E[p]=[]);let w=E[p],D=!1;for(let A=0;A<v.length;A++)g(v[A],w,A)===!0&&(D=!0);return D}return g(v,E,p)}function g(y,x,M){if(x[M]===void 0)return typeof y=="number"||typeof y=="boolean"?x[M]=y:ArrayBuffer.isView(y)?x[M]=y.slice():x[M]=y.clone(),!0;{let E=x[M];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return x[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function m(y){let x=y.uniforms,M=0,E=16;for(let p=0,w=x.length;p<w;p++){let D=Array.isArray(x[p])?x[p]:[x[p]];for(let A=0,N=D.length;A<N;A++){let O=D[A],P=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(x[p])||Array.isArray(O.value),H=M;for(let k=0,j=P.length;k<j;k++){let X=P[k],q=S(X,B),ot=M%E,rt=ot%q.boundary,xt=ot+rt;M+=rt,xt!==0&&E-xt<q.storage&&(M+=E-xt),k===0&&(H=M),M+=q.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((M-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let v=M%E;return v>0&&(M+=E-v),y.__size=M,y.__cache={},this}function S(y,x){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",y),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(y){let x=y.target;x.removeEventListener("dispose",_),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:d}}var Lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Dx(){return Pi===null&&(Pi=new jr(Lx,16,16,xs,pi),Pi.name="DFG_LUT",Pi.minFilter=Dn,Pi.magFilter=Dn,Pi.wrapS=vi,Pi.wrapT=vi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var kl=class{constructor(t={}){let{canvas:e=ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Gn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let S=g,_=new Set([sl,il,nl]),d=new Set([Gn,di,Sr,Us,Qo,tl]),y=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,v=null,p=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,O=null,P=null,B=null,H=null;this._outputColorSpace=mn;let J=0,k=0,j=null,X=-1,q=null,ot=new qe,rt=new qe,xt=null,Z=new se(0),ut=0,Ct=e.width,Et=e.height,ct=1,Xt=null,Q=null,z=new qe(0,0,Ct,Et),et=new qe(0,0,Ct,Et),yt=!1,gt=new cs,kt=new Co,Vt=!1,ce=!1,jt=new Ge,ve=new W,Me=new qe,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function dt(){return j===null?ct:1}let L=n;function Ot(T,V){return e.getContext(T,V)}let Tt,Ft,ht,$t,pt,Mt,C,b,$,vt,mt,Pt,St,nt,it,Nt,Ht,F,ft,At,Ut,Bt,qt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",G,!1),e.addEventListener("webglcontextrestored",Y,!1),e.addEventListener("webglcontextcreationerror",lt,!1),L===null){let V="webgl2";if(L=Ot(V,T),L===null)throw Ot(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(T){throw e.removeEventListener("webglcontextlost",G,!1),e.removeEventListener("webglcontextrestored",Y,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),_e("WebGLRenderer: "+T.message),T}function fe(){Tt=new Wg(L),Tt.init(),Ut=new Tx(L,Tt),Ft=new Dg(L,Tt,t,Ut),ht=new wx(L,Tt),Ft.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),P=L.createFramebuffer(),B=L.createFramebuffer(),H=L.createFramebuffer(),$t=new Yg(L),pt=new hx,Mt=new Ex(L,Tt,ht,pt,Ft,Ut,$t),C=new Hg(A),b=new qp(L),Bt=new Pg(L,b),$=new Xg(L,b,$t,Bt),vt=new Zg(L,$,b,Bt,$t),F=new $g(L,Ft,Mt),it=new Ng(pt),mt=new cx(A,C,Tt,Ft,Bt,it),Pt=new Ix(A,pt),St=new fx,nt=new xx(Tt),Ht=new Ig(A,C,ht,vt,m,l),Nt=new bx(A,vt,Ft),qt=new Px(L,$t,Ft,ht),ft=new Lg(L,Tt,$t),At=new qg(L,Tt,$t),$t.programs=mt.programs,A.capabilities=Ft,A.extensions=Tt,A.properties=pt,A.renderLists=St,A.shadowMap=Nt,A.state=ht,A.info=$t}S!==Gn&&(D=new Kg(S,e.width,e.height,o,s,r));let R=new Sh(A,L);this.xr=R,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=Tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(T){T===void 0||T===ct||(ct=T,this.setSize(Ct,Et,!1))},this.getSize=function(T){return T.set(Ct,Et)},this.setSize=function(T,V,at=!0){if(R.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=T,Et=V,e.width=Math.floor(T*ct),e.height=Math.floor(V*ct),at===!0&&(e.style.width=T+"px",e.style.height=V+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(Ct*ct,Et*ct).floor()},this.setDrawingBufferSize=function(T,V,at){Ct=T,Et=V,ct=at,e.width=Math.floor(T*at),e.height=Math.floor(V*at),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(S===Gn){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ot)},this.getViewport=function(T){return T.copy(z)},this.setViewport=function(T,V,at,tt){T.isVector4?z.set(T.x,T.y,T.z,T.w):z.set(T,V,at,tt),ht.viewport(ot.copy(z).multiplyScalar(dt()).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,V,at,tt){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,V,at,tt),ht.scissor(rt.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(T){ht.setScissorTest(yt=T)},this.setOpaqueSort=function(T){Xt=T},this.setTransparentSort=function(T){Q=T},this.getClearColor=function(T){return T.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,at=!0){let tt=0;if(T){let st=!1;if(j!==null){let Gt=j.texture.format;st=_.has(Gt)}if(st){let Gt=j.texture.type,ne=d.has(Gt),Wt=Ht.getClearColor(),Jt=Ht.getClearAlpha(),he=Wt.r,ge=Wt.g,I=Wt.b;ne?(y[0]=he,y[1]=ge,y[2]=I,y[3]=Jt,L.clearBufferuiv(L.COLOR,0,y)):(x[0]=he,x[1]=ge,x[2]=I,x[3]=Jt,L.clearBufferiv(L.COLOR,0,x))}else tt|=L.COLOR_BUFFER_BIT}V&&(tt|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(tt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&L.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",G,!1),e.removeEventListener("webglcontextrestored",Y,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),D!==null&&D.dispose(),Ht.dispose(),St.dispose(),nt.dispose(),Mt.dispose(),pt.dispose(),C.dispose(),vt.dispose(),$.dispose(),Bt.dispose(),qt.dispose(),mt.dispose(),R.dispose(),R.removeEventListener("sessionstart",On),R.removeEventListener("sessionend",He),hn.stop()};function G(T){T.preventDefault(),sh("WebGLRenderer: Context Lost."),N=!0}function Y(){sh("WebGLRenderer: Context Restored."),N=!1;let T=$t.autoReset,V=Nt.enabled,at=Nt.autoUpdate,tt=Nt.needsUpdate,st=Nt.type;fe(),$t.autoReset=T,Nt.enabled=V,Nt.autoUpdate=at,Nt.needsUpdate=tt,Nt.type=st}function lt(T){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Rt(T){let V=T.target;V.removeEventListener("dispose",Rt),Yt(V)}function Yt(T){Ae(T),pt.remove(T)}function Ae(T){let V=pt.get(T).programs;V!==void 0&&(V.forEach(function(at){mt.releaseProgram(at)}),(T.isShaderMaterial||T.isNodeMaterial)&&mt.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,at,tt,st,Gt){V===null&&(V=we);let ne=st.isMesh&&st.matrixWorld.determinantAffine()<0,Wt=Ms(T,V,at,tt,st);ht.setMaterial(tt,ne);let Jt=at.index,he=1;if(tt.wireframe===!0){if(Jt=$.getWireframeAttribute(at),Jt===void 0)return;he=2}let ge=at.drawRange,I=at.attributes.position,U=ge.start*he,K=(ge.start+ge.count)*he;Gt!==null&&(U=Math.max(U,Gt.start*he),K=Math.min(K,(Gt.start+Gt.count)*he)),Jt!==null?(U=Math.max(U,0),K=Math.min(K,Jt.count)):I!=null&&(U=Math.max(U,0),K=Math.min(K,I.count));let _t=K-U;if(_t<0||_t===1/0)return;Bt.setup(st,tt,Wt,at,Jt);let bt,wt=ft;if(Jt!==null&&(bt=b.get(Jt),wt=At,wt.setIndex(bt)),st.isMesh)tt.wireframe===!0?(ht.setLineWidth(tt.wireframeLinewidth*dt()),wt.setMode(L.LINES)):wt.setMode(L.TRIANGLES);else if(st.isLine){let Qt=tt.linewidth;Qt===void 0&&(Qt=1),ht.setLineWidth(Qt*dt()),st.isLineSegments?wt.setMode(L.LINES):st.isLineLoop?wt.setMode(L.LINE_LOOP):wt.setMode(L.LINE_STRIP)}else st.isPoints?wt.setMode(L.POINTS):st.isSprite&&wt.setMode(L.TRIANGLES);if(st.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))wt.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let Qt=st._multiDrawStarts,Dt=st._multiDrawCounts,re=st._multiDrawCount,te=Jt?b.get(Jt).bytesPerElement:1,ie=pt.get(tt).currentProgram.getUniforms();for(let ae=0;ae<re;ae++)ie.setValue(L,"_gl_DrawID",ae),wt.render(Qt[ae]/te,Dt[ae])}else if(st.isInstancedMesh)wt.renderInstances(U,_t,st.count);else if(at.isInstancedBufferGeometry){let Qt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Dt=Math.min(at.instanceCount,Qt);wt.renderInstances(U,_t,Dt)}else wt.render(U,_t)};function me(T,V,at,tt){O!==null&&T.isNodeMaterial&&O.setObject(tt,T),Vt===!0&&it.setState(T,at,!1),T.transparent===!0&&T.side===an&&T.forceSinglePass===!1?(T.side=_n,T.needsUpdate=!0,Pe(T,V,tt),T.side=gs,T.needsUpdate=!0,Pe(T,V,tt),T.side=an):Pe(T,V,tt)}this.compile=function(T,V,at=null){at===null&&(at=T),O!==null&&O.renderStart(T,V,at),v=nt.get(at),v.init(V),w.push(v),at.traverseVisible(function(st){st.isLight&&st.layers.test(V.layers)&&(v.pushLight(st),st.castShadow&&v.pushShadow(st))}),T!==at&&T.traverseVisible(function(st){st.isLight&&st.layers.test(V.layers)&&(v.pushLight(st),st.castShadow&&v.pushShadow(st))}),v.setupLights(),O!==null&&O.updateLights(v.state.lightsArray),ce=this.localClippingEnabled,Vt=it.init(this.clippingPlanes,ce),Vt===!0&&it.setGlobalState(this.clippingPlanes,V),O!==null&&Nt.render(v.state.shadowsArray,at,V);let tt=new Set;return T.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Gt=st.material;if(Gt)if(Array.isArray(Gt))for(let ne=0;ne<Gt.length;ne++){let Wt=Gt[ne];me(Wt,at,V,st),tt.add(Wt)}else me(Gt,at,V,st),tt.add(Gt)}),v=w.pop(),O!==null&&O.renderEnd(),tt},this.compileAsync=function(T,V,at=null){let tt=this.compile(T,V,at);return new Promise(st=>{function Gt(){if(tt.forEach(function(ne){let Jt=pt.get(ne).currentProgram;(Jt===void 0||Jt.isReady())&&tt.delete(ne)}),tt.size===0){st(T);return}setTimeout(Gt,10)}Tt.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let Ee=null;function tn(T){Ee&&Ee(T)}function On(){hn.stop()}function He(){hn.start()}let hn=new Nf;hn.setAnimationLoop(tn),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(T){Ee=T,R.setAnimationLoop(T),T===null?hn.stop():hn.start()},R.addEventListener("sessionstart",On),R.addEventListener("sessionend",He),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(T,V);let at=R.enabled===!0&&R.isPresenting===!0,tt=D!==null&&(j===null||at)&&D.begin(A,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),R.enabled===!0&&R.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(R.cameraAutoUpdate===!0&&R.updateCamera(V),V=R.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,V,j),v=nt.get(T,w.length),v.init(V),v.state.textureUnits=Mt.getTextureUnits(),w.push(v),jt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?kt.setFromArrayCamera(V):gt.setFromProjectionMatrix(jt,si,V.reversedDepth),ce=this.localClippingEnabled,Vt=it.init(this.clippingPlanes,ce),E=St.get(T,p.length),E.init(),p.push(E),this.info.render.frame++,R.enabled===!0&&R.isPresenting===!0){let ne=A.xr.getDepthSensingMesh();ne!==null&&Bn(ne,V,-1/0,A.sortObjects)}Bn(T,V,0,A.sortObjects),E.finish(),O!==null&&O.updateLights(v.state.lightsArray),A.sortObjects===!0&&E.sort(Xt,Q),oe=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,oe&&Ht.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&it.beginShadows();let st=v.state.shadowsArray;if(Nt.render(st,T,V),Vt===!0&&it.endShadows(),(tt&&D.hasRenderPass())===!1){let ne=E.opaque,Wt=E.transmissive;if(v.setupLights(),V.isArrayCamera){let Jt=V.cameras;if(Wt.length>0)for(let he=0,ge=Jt.length;he<ge;he++){let I=Jt[he];Zt(ne,Wt,T,I)}oe&&Ht.render(T);for(let he=0,ge=Jt.length;he<ge;he++){let I=Jt[he];It(E,T,I,I.viewport)}}else Wt.length>0&&Zt(ne,Wt,T,V),oe&&Ht.render(T),It(E,T,V)}j!==null&&k===0&&(Mt.updateMultisampleRenderTarget(j),Mt.updateRenderTargetMipmap(j)),tt&&D.end(A),T.isScene===!0&&T.onAfterRender(A,T,V),Bt.resetDefaultState(),X=-1,q=null,w.pop(),w.length>0?(v=w[w.length-1],Mt.setTextureUnits(v.state.textureUnits),Vt===!0&&it.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,O!==null&&O.renderEnd()};function Bn(T,V,at,tt){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)at=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){let ne=V.isArrayCamera?kt:gt;if(!T.frustumCulled||T.intersectsFrustum(ne)){tt&&Me.setFromMatrixPosition(T.matrixWorld).applyMatrix4(jt);let Wt=vt.update(T),Jt=T.material;Jt.visible&&E.push(T,Wt,Jt,at,Me.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let ne=V.isArrayCamera?kt:gt;if(!T.frustumCulled||T.intersectsFrustum(ne)){let Wt=vt.update(T),Jt=T.material;if(tt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Me.copy(T.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Me.copy(Wt.boundingSphere.center)),Me.applyMatrix4(T.matrixWorld).applyMatrix4(jt)),Array.isArray(Jt)){let he=Wt.groups;for(let ge=0,I=he.length;ge<I;ge++){let U=he[ge],K=Jt[U.materialIndex];K&&K.visible&&E.push(T,Wt,K,at,Me.z,U,V)}}else Jt.visible&&E.push(T,Wt,Jt,at,Me.z,null,V)}}}let Gt=T.children;for(let ne=0,Wt=Gt.length;ne<Wt;ne++)Bn(Gt[ne],V,at,tt)}function It(T,V,at,tt){let{opaque:st,transmissive:Gt,transparent:ne}=T;v.setupLightsView(at),Vt===!0&&it.setGlobalState(A.clippingPlanes,at),tt&&ht.viewport(ot.copy(tt)),st.length>0&&ee(st,V,at),Gt.length>0&&ee(Gt,V,at),ne.length>0&&ee(ne,V,at),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Zt(T,V,at,tt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[tt.id]===void 0){let U=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[tt.id]=new Jn(1,1,{generateMipmaps:!0,type:U?pi:Gn,minFilter:Ns,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let Gt=v.state.transmissionRenderTarget[tt.id],ne=tt.viewport||ot;Gt.setSize(ne.z*A.transmissionResolutionScale,ne.w*A.transmissionResolutionScale);let Wt=A.getRenderTarget(),Jt=A.getActiveCubeFace(),he=A.getActiveMipmapLevel();A.setRenderTarget(Gt),A.getClearColor(Z),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),oe&&Ht.render(at);let ge=A.toneMapping;A.toneMapping=Ci;let I=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),v.setupLightsView(tt),Vt===!0&&it.setGlobalState(A.clippingPlanes,tt),ee(T,at,tt),Mt.updateMultisampleRenderTarget(Gt),Mt.updateRenderTargetMipmap(Gt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let U=!1;for(let K=0,_t=V.length;K<_t;K++){let bt=V[K],{object:wt,geometry:Qt,material:Dt,group:re}=bt;if(Dt.side===an&&wt.layers.test(tt.layers)){let te=Dt.side;Dt.side=_n,Dt.needsUpdate=!0,Re(wt,at,tt,Qt,Dt,re),Dt.side=te,Dt.needsUpdate=!0,U=!0}}U===!0&&(Mt.updateMultisampleRenderTarget(Gt),Mt.updateRenderTargetMipmap(Gt))}A.setRenderTarget(Wt,Jt,he),A.setClearColor(Z,ut),I!==void 0&&(tt.viewport=I),A.toneMapping=ge}function ee(T,V,at){let tt=V.isScene===!0?V.overrideMaterial:null;for(let st=0,Gt=T.length;st<Gt;st++){let ne=T[st],{object:Wt,geometry:Jt,group:he}=ne,ge=ne.material;ge.allowOverride===!0&&tt!==null&&(ge=tt),Wt.layers.test(at.layers)&&Re(Wt,V,at,Jt,ge,he)}}function Re(T,V,at,tt,st,Gt){O!==null&&st.isNodeMaterial&&O.setObject(T,st),T.onBeforeRender(A,V,at,tt,st,Gt),T.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),st.onBeforeRender(A,V,at,tt,T,Gt),st.transparent===!0&&st.side===an&&st.forceSinglePass===!1?(st.side=_n,st.needsUpdate=!0,A.renderBufferDirect(at,V,tt,st,T,Gt),st.side=gs,st.needsUpdate=!0,A.renderBufferDirect(at,V,tt,st,T,Gt),st.side=an):A.renderBufferDirect(at,V,tt,st,T,Gt),T.onAfterRender(A,V,at,tt,st,Gt)}function Te(T){let V=0;for(let at of T)at.texture!==null&&V++;return V}function Pe(T,V,at){V.isScene!==!0&&(V=we);let tt=pt.get(T),st=v.state.lights,Gt=v.state.shadowsArray,ne=st.state.version,Wt=mt.getParameters(T,st.state,Gt,V,at,v.state.lightProbeGridArray),Jt=mt.getProgramCacheKey(Wt),he=tt.programs;tt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,tt.fog=V.fog;let ge=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;tt.envMap=C.get(T.envMap||tt.environment,ge),tt.envMapRotation=tt.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,he===void 0&&(T.addEventListener("dispose",Rt),he=new Map,tt.programs=he,tt.programVariants=new Map);let I=he.get(Jt);if(I!==void 0){if(tt.currentProgram===I&&tt.lightsStateVersion===ne)return In(T,Wt),I}else Wt.uniforms=mt.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,at,Wt),T.onBeforeCompile(Wt,A),I=mt.acquireProgram(Wt,Jt),he.set(Jt,I),tt.uniforms=Wt.uniforms;let U=tt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(U.clippingPlanes=it.uniform),In(T,Wt),tt.needsLights=Ye(T),tt.lightsStateVersion=ne,tt.needsLights&&(U.ambientLightColor.value=st.state.ambient,U.sunLights.value=st.state.sun,U.sunLightShadows.value=st.state.sunShadow,U.directionalLights.value=st.state.directional,U.directionalLightShadows.value=st.state.directionalShadow,U.spotLights.value=st.state.spot,U.spotLightShadows.value=st.state.spotShadow,U.rectAreaLights.value=st.state.rectArea,U.ltc_1.value=st.state.rectAreaLTC1,U.ltc_2.value=st.state.rectAreaLTC2,U.pointLights.value=st.state.point,U.pointLightShadows.value=st.state.pointShadow,U.hemisphereLights.value=st.state.hemi,U.sunShadowMatrix.value=st.state.sunShadowMatrix,U.sunShadowCascade.value=st.state.sunShadowCascade,U.directionalShadowMatrix.value=st.state.directionalShadowMatrix,U.spotLightMatrix.value=st.state.spotLightMatrix,U.spotLightMap.value=st.state.spotLightMap,U.pointShadowMatrix.value=st.state.pointShadowMatrix),tt.numLightProbeGrids=Te(v.state.lightProbeGridArray),tt.currentProgram=I,tt.uniformsList=null,I}function Fe(T,V,at,tt,st){let Gt=pt.get(T),ne=Gt.currentProgram.id+","+tt+","+st,Wt=Gt.programVariants.get(ne);return Wt===void 0?(Wt=Pe(T,V,at),Gt.programVariants.set(ne,Wt)):(Gt.currentProgram=Wt,Gt.uniformsList=null,Gt.outputColorSpace=tt,Gt.toneMapping=st),Wt}function ze(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=br.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function In(T,V){let at=pt.get(T);at.outputColorSpace=V.outputColorSpace,at.batching=V.batching,at.batchingColor=V.batchingColor,at.instancing=V.instancing,at.instancingColor=V.instancingColor,at.instancingMorph=V.instancingMorph,at.skinning=V.skinning,at.morphTargets=V.morphTargets,at.morphNormals=V.morphNormals,at.morphColors=V.morphColors,at.morphTargetsCount=V.morphTargetsCount,at.numClippingPlanes=V.numClippingPlanes,at.numIntersection=V.numClipIntersection,at.vertexAlphas=V.vertexAlphas,at.vertexTangents=V.vertexTangents,at.toneMapping=V.toneMapping}function Ms(T,V,at,tt,st){V.isScene!==!0&&(V=we),Mt.resetTextureUnits();let Gt=V.fog,ne=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?V.environment:null,Wt=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ne.workingColorSpace,Jt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,he=C.get(tt.envMap||ne,Jt),ge=tt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,I=!!at.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),U=!!at.morphAttributes.position,K=!!at.morphAttributes.normal,_t=!!at.morphAttributes.color,bt=Ci;tt.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(bt=A.toneMapping);let wt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Qt=wt!==void 0?wt.length:0,Dt=pt.get(tt),re=v.state.lights;if(Vt===!0&&(ce===!0||T!==q)){let We=T===q&&tt.id===X;it.setState(tt,T,We)}let te=!1,ie=!1;tt.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==re.state.version||st.isBatchedMesh&&Dt.batching===!1||!st.isBatchedMesh&&Dt.batching===!0||st.isBatchedMesh&&Dt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Dt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Dt.instancing===!1||!st.isInstancedMesh&&Dt.instancing===!0||st.isSkinnedMesh&&Dt.skinning===!1||!st.isSkinnedMesh&&Dt.skinning===!0||st.isInstancedMesh&&Dt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Dt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Dt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Dt.instancingMorph===!1&&st.morphTexture!==null||Dt.envMap!==he||tt.fog===!0&&Dt.fog!==Gt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==it.numPlanes||Dt.numIntersection!==it.numIntersection)||Dt.vertexAlphas!==ge||Dt.vertexTangents!==I||Dt.morphTargets!==U||Dt.morphNormals!==K||Dt.morphColors!==_t||Dt.morphTargetsCount!==Qt||Dt.numLightProbeGrids!==Te(v.state.lightProbeGridArray)?te=!0:(Dt.outputColorSpace!==Wt||Dt.toneMapping!==bt)&&(ie=!0):(te=!0,Dt.__version=tt.version);let ae=Dt.currentProgram;(te===!0||ie===!0)&&(ae=ie===!0?Fe(tt,V,st,Wt,bt):Pe(tt,V,st),O&&tt.isNodeMaterial&&O.onUpdateProgram(tt,ae,Dt));let Xe=!1,nn=!1,zn=!1,De=ae.getUniforms(),en=Dt.uniforms;if(ht.useProgram(ae.program)&&(Xe=!0,nn=!0,zn=!0),tt.id!==X&&(X=tt.id,nn=!0),Xe||q!==T){ht.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),De.setValue(L,"projectionMatrix",T.projectionMatrix),De.setValue(L,"viewMatrix",T.matrixWorldInverse);let sn=De.map.cameraPosition;sn!==void 0&&sn.setValue(L,ve.setFromMatrixPosition(T.matrixWorld)),Ft.logarithmicDepthBuffer&&De.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&De.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,nn=!0,zn=!0)}if(Dt.needsLights&&(re.state.sunShadowMap.length>0&&De.setValue(L,"sunShadowMap",re.state.sunShadowMap,Mt),re.state.directionalShadowMap.length>0&&De.setValue(L,"directionalShadowMap",re.state.directionalShadowMap,Mt),re.state.spotShadowMap.length>0&&De.setValue(L,"spotShadowMap",re.state.spotShadowMap,Mt),re.state.pointShadowMap.length>0&&De.setValue(L,"pointShadowMap",re.state.pointShadowMap,Mt)),st.isSkinnedMesh){De.setOptional(L,st,"bindMatrix"),De.setOptional(L,st,"bindMatrixInverse");let We=st.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),De.setValue(L,"boneTexture",We.boneTexture,Mt))}st.isBatchedMesh&&(De.setOptional(L,st,"batchingTexture"),De.setValue(L,"batchingTexture",st._matricesTexture,Mt),De.setOptional(L,st,"batchingIdTexture"),De.setValue(L,"batchingIdTexture",st._indirectTexture,Mt),De.setOptional(L,st,"batchingColorTexture"),st._colorsTexture!==null&&De.setValue(L,"batchingColorTexture",st._colorsTexture,Mt));let Pn=at.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&F.update(st,at,ae),(nn||Dt.receiveShadow!==st.receiveShadow)&&(Dt.receiveShadow=st.receiveShadow,De.setValue(L,"receiveShadow",st.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&V.environment!==null&&(en.envMapIntensity.value=V.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Dx()),nn){if(De.setValue(L,"toneMappingExposure",A.toneMappingExposure),Dt.needsLights&&Ue(en,zn),Gt&&tt.fog===!0&&Pt.refreshFogUniforms(en,Gt),Pt.refreshMaterialUniforms(en,tt,ct,Et,v.state.transmissionRenderTarget[T.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let We=M,sn=0;for(let _i of v.state.lightProbeGridArray)_i.texture!==null&&(We.textures[sn]=_i.texture,We.min[sn]=_i.boundingBox.min,We.max[sn]=_i.boundingBox.max,We.resolution[sn]=_i.resolution,We.intensity[sn]=_i.intensity,sn++);for(let _i in We)We[_i].length=sn;en.probesSH.value=We.textures,en.probesMin.value=We.min,en.probesMax.value=We.max,en.probesResolution.value=We.resolution,en.probesIntensity.value=We.intensity}br.upload(L,ze(Dt),en,Mt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(br.upload(L,ze(Dt),en,Mt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&De.setValue(L,"center",st.center),De.setValue(L,"modelViewMatrix",st.modelViewMatrix),De.setValue(L,"normalMatrix",st.normalMatrix),De.setValue(L,"modelMatrix",st.matrixWorld),tt.uniformsGroups!==void 0){let We=tt.uniformsGroups;for(let sn=0,_i=We.length;sn<_i;sn++){let Dh=We[sn];qt.update(Dh,ae),qt.bind(Dh,ae)}}return ae}function Ue(T,V){T.ambientLightColor.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Ye(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,V,at){let tt=pt.get(T);tt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),pt.get(T.texture).__webglTexture=V,pt.get(T.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:at,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let at=pt.get(T);at.__webglFramebuffer=V,at.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,at=0){j=T,J=V,k=at;let tt=null,st=!1,Gt=!1;if(T){let Wt=pt.get(T);if(Wt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(L.FRAMEBUFFER,Wt.__webglFramebuffer),ot.copy(T.viewport),rt.copy(T.scissor),xt=T.scissorTest,ht.viewport(ot),ht.scissor(rt),ht.setScissorTest(xt),X=-1;return}else if(Wt.__webglFramebuffer===void 0)Mt.setupRenderTarget(T);else if(Wt.__hasExternalTextures)Mt.rebindTextures(T,pt.get(T.texture).__webglTexture,pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ge=T.depthTexture;if(Wt.__boundDepthTexture!==ge){if(ge!==null&&pt.has(ge)&&(T.width!==ge.image.width||T.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(T)}}let Jt=T.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Gt=!0);let he=pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(he[V])?tt=he[V][at]:tt=he[V],st=!0):T.samples>0&&Mt.useMultisampledRTT(T)===!1?tt=pt.get(T).__webglMultisampledFramebuffer:Array.isArray(he)?tt=he[at]:tt=he,ot.copy(T.viewport),rt.copy(T.scissor),xt=T.scissorTest}else ot.copy(z).multiplyScalar(ct).round(),rt.copy(et).multiplyScalar(ct).round(),xt=yt;if(at!==0&&(tt=P),ht.bindFramebuffer(L.FRAMEBUFFER,tt)&&ht.drawBuffers(T,tt),ht.viewport(ot),ht.scissor(rt),ht.setScissorTest(xt),st){let Wt=pt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Wt.__webglTexture,at)}else if(Gt){let Wt=V;for(let Jt=0;Jt<T.textures.length;Jt++){let he=pt.get(T.textures[Jt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Jt,he.__webglTexture,at,Wt)}}else if(T!==null&&at!==0){let Wt=pt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wt.__webglTexture,at)}X=-1};function $e(T){let V=pt.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=Ft.textureFormatReadable(T.format),V.__typeReadable=Ft.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,at,tt,st,Gt,ne,Wt=0){if(!(T&&T.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ne!==void 0&&(Jt=Jt[ne]),Array.isArray(Jt)&&(Jt=Jt[0]),Jt){let he=ht.getBoundFramebuffer(L.READ_FRAMEBUFFER);ht.bindFramebuffer(L.READ_FRAMEBUFFER,Jt);try{let ge=T.textures[Wt],I=ge.format,U=ge.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Wt);let K=$e(ge);if(K.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(K.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-tt&&at>=0&&at<=T.height-st&&L.readPixels(V,at,tt,st,Ut.convert(I),Ut.convert(U),Gt)}finally{ht.bindFramebuffer(L.READ_FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(T,V,at,tt,st,Gt,ne,Wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ne!==void 0&&(Jt=Jt[ne]),Array.isArray(Jt)&&(Jt=Jt[0]),Jt)if(V>=0&&V<=T.width-tt&&at>=0&&at<=T.height-st){let he=ht.getBoundFramebuffer(L.READ_FRAMEBUFFER);ht.bindFramebuffer(L.READ_FRAMEBUFFER,Jt);let ge=T.textures[Wt],I=ge.format,U=ge.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Wt);let K=$e(ge);if(K.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(K.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,_t),L.bufferData(L.PIXEL_PACK_BUFFER,Gt.byteLength,L.STREAM_READ),L.readPixels(V,at,tt,st,Ut.convert(I),Ut.convert(U),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(L.READ_FRAMEBUFFER,he);let bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await tf(L,bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,_t),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Gt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(_t),L.deleteSync(bt),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,at=0){let tt=Math.pow(2,-at),st=Math.floor(T.image.width*tt),Gt=Math.floor(T.image.height*tt),ne=V!==null?V.x:0,Wt=V!==null?V.y:0;Mt.setTexture2D(T,0),ht.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,at,0,0,ne,Wt,st,Gt),ht.unbindTexture()},this.copyTextureToTexture=function(T,V,at=null,tt=null,st=0,Gt=0){let ne,Wt,Jt,he,ge,I,U,K,_t,bt=T.isCompressedTexture?T.mipmaps[Gt]:T.image;if(at!==null)ne=at.max.x-at.min.x,Wt=at.max.y-at.min.y,Jt=at.isBox3?at.max.z-at.min.z:1,he=at.min.x,ge=at.min.y,I=at.isBox3?at.min.z:0;else{let De=Math.pow(2,-st);ne=Math.floor(T.width*De),Wt=Math.floor(T.height*De),T.isDataArrayTexture?Jt=bt.depth:T.isData3DTexture?Jt=Math.floor(bt.depth*De):Jt=1,he=0,ge=0,I=0}tt!==null?(U=tt.x,K=tt.y,_t=tt.z):(U=0,K=0,_t=0);let wt=Ut.convert(V.format),Qt=Ut.convert(V.type),Dt;V.isData3DTexture?(Mt.setTexture3D(V,0),Dt=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Mt.setTexture2DArray(V,0),Dt=L.TEXTURE_2D_ARRAY):(Mt.setTexture2D(V,0),Dt=L.TEXTURE_2D),ht.activeTexture(L.TEXTURE0),ht.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),ht.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ht.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let re=ht.getParameter(L.UNPACK_ROW_LENGTH),te=ht.getParameter(L.UNPACK_IMAGE_HEIGHT),ie=ht.getParameter(L.UNPACK_SKIP_PIXELS),ae=ht.getParameter(L.UNPACK_SKIP_ROWS),Xe=ht.getParameter(L.UNPACK_SKIP_IMAGES);ht.pixelStorei(L.UNPACK_ROW_LENGTH,bt.width),ht.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt.height),ht.pixelStorei(L.UNPACK_SKIP_PIXELS,he),ht.pixelStorei(L.UNPACK_SKIP_ROWS,ge),ht.pixelStorei(L.UNPACK_SKIP_IMAGES,I);let nn=T.isDataArrayTexture||T.isData3DTexture,zn=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let De=pt.get(T),en=pt.get(V),Pn=pt.get(De.__renderTarget),We=pt.get(en.__renderTarget);ht.bindFramebuffer(L.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let sn=0;sn<Jt;sn++)nn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(T).__webglTexture,st,I+sn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(V).__webglTexture,Gt,_t+sn)),L.blitFramebuffer(he,ge,he+ne,ge+Wt,U,K,U+ne,K+Wt,L.DEPTH_BUFFER_BIT,L.NEAREST);ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(st!==0||T.isRenderTargetTexture||pt.has(T)){let De=pt.get(T),en=pt.get(V);ht.bindFramebuffer(L.READ_FRAMEBUFFER,B),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let Pn=0;Pn<Jt;Pn++)nn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.__webglTexture,st,I+Pn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,De.__webglTexture,st),zn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,en.__webglTexture,Gt,_t+Pn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,en.__webglTexture,Gt),st!==0?L.blitFramebuffer(he,ge,he+ne,ge+Wt,U,K,U+ne,K+Wt,L.COLOR_BUFFER_BIT,L.NEAREST):zn?L.copyTexSubImage3D(Dt,Gt,U,K,_t+Pn,he,ge,ne,Wt):L.copyTexSubImage2D(Dt,Gt,U,K,he,ge,ne,Wt);ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else zn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Dt,Gt,U,K,_t,ne,Wt,Jt,wt,Qt,bt.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(Dt,Gt,U,K,_t,bt.width,bt.height,Jt,wt,bt.data):L.texSubImage3D(Dt,Gt,U,K,_t,ne,Wt,Jt,wt,Qt,bt):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Gt,U,K,ne,Wt,wt,Qt,bt.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Gt,U,K,bt.width,bt.height,wt,bt.data):L.texSubImage2D(L.TEXTURE_2D,Gt,U,K,ne,Wt,wt,Qt,bt);ht.pixelStorei(L.UNPACK_ROW_LENGTH,re),ht.pixelStorei(L.UNPACK_IMAGE_HEIGHT,te),ht.pixelStorei(L.UNPACK_SKIP_PIXELS,ie),ht.pixelStorei(L.UNPACK_SKIP_ROWS,ae),ht.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe),Gt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&L.generateMipmap(Dt),ht.unbindTexture()},this.initRenderTarget=function(T){pt.get(T).__webglFramebuffer===void 0&&Mt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Mt.setTextureCube(T,0):T.isData3DTexture?Mt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Mt.setTexture2DArray(T,0):Mt.setTexture2D(T,0),ht.unbindTexture()},this.resetState=function(){J=0,k=0,j=null,ht.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var Xf={type:"change"},wh={type:"start"},Yf={type:"end"},Hl=new ls,qf=new Yn,Nx=Math.cos(70*Ul.DEG2RAD),vn=new W,Vn=2*Math.PI,Oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bh=1e-6,Wl=class extends Sa{constructor(t,e=null){super(t,e),this.state=Oe.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ps.ROTATE,MIDDLE:ps.DOLLY,RIGHT:ps.PAN},this.touches={ONE:ms.ROTATE,TWO:ms.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Zn,this._lastTargetPosition=new W,this._quat=new Zn().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yr,this._sphericalDelta=new yr,this._scale=1,this._panOffset=new W,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new W,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fx.bind(this),this._onPointerDown=Ux.bind(this),this._onPointerUp=Ox.bind(this),this._onContextMenu=Wx.bind(this),this._onMouseWheel=kx.bind(this),this._onKeyDown=Gx.bind(this),this._onTouchStart=Vx.bind(this),this._onTouchMove=Hx.bind(this),this._onMouseDown=Bx.bind(this),this._onMouseMove=zx.bind(this),this._interceptControlDown=Xx.bind(this),this._interceptControlUp=qx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Oe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Xf),this.update(),this.state=Oe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;vn.copy(e).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===Oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Vn:n>Math.PI&&(n-=Vn),s<-Math.PI?s+=Vn:s>Math.PI&&(s-=Vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),e.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=vn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new W(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new W(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Hl.origin.copy(this.object.position),Hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hl.direction))<Nx?this.object.lookAt(this.target):(qf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hl.intersectPlane(qf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bh||this._lastTargetPosition.distanceToSquared(this.target)>bh?(this.dispatchEvent(Xf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Vn/60*this.autoRotateSpeed*t:Vn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){vn.setFromMatrixColumn(e,0),vn.multiplyScalar(-t),this._panOffset.add(vn)}_panUp(t,e){this.screenSpacePanning===!0?vn.setFromMatrixColumn(e,1):(vn.setFromMatrixColumn(e,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(t),this._panOffset.add(vn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;vn.copy(s).sub(this.target);let r=vn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ux(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Fx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ox(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yf),this.state=Oe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Bx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ps.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Oe.DOLLY;break;case ps.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Oe.ROTATE}break;case ps.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Oe.PAN}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(wh)}function zx(i){switch(this.state){case Oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function kx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Oe.NONE||(i.preventDefault(),this.dispatchEvent(wh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yf))}function Gx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Vx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ms.ROTATE:if(this.enableRotate===!1){this.state=Oe.NONE;break}this._handleTouchStartRotate(i),this.state=Oe.TOUCH_ROTATE;break;case ms.PAN:if(this.enablePan===!1){this.state=Oe.NONE;break}this._handleTouchStartPan(i),this.state=Oe.TOUCH_PAN;break;default:this.state=Oe.NONE}break;case 2:switch(this.touches.TWO){case ms.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Oe.TOUCH_DOLLY_PAN;break;case ms.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Oe.TOUCH_DOLLY_ROTATE;break;default:this.state=Oe.NONE}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(wh)}function Hx(i){switch(this._trackPointer(i),this.state){case Oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Oe.NONE}}function Wx(i){this.enabled!==!1&&i.preventDefault()}function Xx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ys(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Qe;l.morphTargetsRelative=o;let h=0;for(let c=0;c<i.length;++c){let f=i[c],u=0,g=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,m,c),h+=m}}if(e){let c=0,f=[];for(let u=0;u<i.length;++u){let g=i[u].index;for(let m=0;m<g.count;++m)f.push(g.getX(m)+c);c+=i[u].attributes.position.count}l.setIndex(f)}for(let c in r){let f=$f(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(let c in a){let f=a[c][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<f;++u){let g=[];for(let S=0;S<a[c].length;++S)g.push(a[c][S][u]);let m=$f(g);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function $f(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=c.isInterleavedBufferAttribute?Un:c.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new $n(a,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let f=l/e;for(let u=0,g=c.count;u<g;u++)for(let m=0;m<e;m++){let S=c.getComponent(u,m);o.setComponent(u+f,m,S)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}var Yx=new Float64Array(1),lM=new Int32Array(Yx.buffer);var gi=i=>{let t=new se(i);return[t.r,t.g,t.b]};function Zf(i,t,e,n,s){let r=new t,a=new t,o=[],l=[],h=s?10:18,c=Object.fromEntries(Object.entries({wood:"#b9793f",deck:"#d8b98c",white:"#ffffff",stone:"#e9dfcb",green:"#3f9a4e",blue:"#2f74c4",navy:"#1f5aa5",red:"#d2493a",org:"#f08a2c",yel:"#ffc930",pink:"#f58fae",grass:"#6cc04a",grass2:"#58ad3c",pur:"#8d6bd0",sky:"#4fc3ea",hedge:"#3d7a35",gold:"#d9a441",dark:"#5a4a3f",rub:"#f2b25a",mint:"#6fd0b4"}).map(([x,M])=>[x,gi(M)])),f=gi("#29c3e6"),u=gi("#8deaf2"),g=gi("#3fb8c4");i.forEach(([x,M,E,v,p,w,D],A)=>{let N=w*Math.PI/180,O=Math.cos(N),P=Math.sin(N),B=(Q,z)=>[M-e+Q*O-z*P,E-n+Q*P+z*O],H=(Q,z,et,yt)=>{let gt=z.reduce((kt,Vt)=>[kt[0]+Vt[0]/z.length,kt[1]+Vt[1]/z.length],[0,0]);z.forEach((kt,Vt)=>Q.cap([gt,kt,z[(Vt+1)%z.length]],et,yt))},J=(Q,z,et,yt)=>[B(Q-et/2,z-yt/2),B(Q+et/2,z-yt/2),B(Q+et/2,z+yt/2),B(Q-et/2,z+yt/2)],k=(Q,z,et,yt,gt,kt,Vt,ce)=>{let jt=J(Q,z,et,yt);r.ring(jt,gt,kt,Vt),r.cap(jt,kt,ce||Vt)},j=(Q,z,et,yt,gt,kt)=>r.cap(J(Q,z,et,yt),gt,kt),X=(Q,z,et,yt=et,gt=h)=>Array.from({length:gt},(kt,Vt)=>B(Q+Math.cos(Vt/gt*6.283)*et,z+Math.sin(Vt/gt*6.283)*yt)),q=(Q,z,et,yt,gt,kt,Vt)=>r.cap(X(Q,z,et,kt,Vt),yt,gt),ot=(Q,z,et,yt,gt,kt,Vt,ce=6)=>{let jt=X(Q,z,et,et,ce);r.ring(jt,yt,gt,kt),r.cap(jt,gt,Vt||kt)},rt=(Q,z,et,yt,gt,kt,Vt=6)=>{let ce=X(Q,z,et,et,Vt),jt=B(Q,z);ce.forEach((ve,Me)=>{let we=ce[(Me+1)%Vt],oe=r.p.length/3,dt=(ve[0]+we[0])/2-jt[0],L=(ve[1]+we[1])/2-jt[1],Ot=Math.hypot(dt,L),Tt=Me%2?1:.88;r.p.push(ve[0],yt,ve[1],we[0],yt,we[1],jt[0],gt,jt[1]);for(let Ft=0;Ft<3;Ft++)r.n.push(dt/Ot*.6,.8,L/Ot*.6),r.c.push(...kt.map(ht=>ht*Tt)),r.u.push(0,0);r.i.push(oe,oe+2,oe+1)})},xt=(Q,z,et)=>{rt(Q,z,1.05,1.5,2.2,et,6),k(Q,z,.14,.14,.3,1.6,c.white)},Z=(Q,z)=>k(Q,z,.6,1.5,.4,.75,c.white),ut=(Q,z,et,yt)=>k(Q,z,.22,.22,0,et,yt),Ct=(Q,z,et,yt,gt,kt,Vt=.24)=>{j(Q,z-yt/2,et,Vt,gt,kt),j(Q,z+yt/2,et,Vt,gt,kt),j(Q-et/2,z,Vt,yt,gt,kt),j(Q+et/2,z,Vt,yt,gt,kt)},Et=(Q,z,et)=>{for(let yt of[-1,1])k(0,yt*z/2,Q,.12,.2,.95,et),k(yt*Q/2,0,.12,z,.2,.95,et)},ct=(Q,z,et)=>{let yt=s?16:28;return Array.from({length:yt},(gt,kt)=>{let Vt=kt/yt*6.283,ce=1+.16*Math.sin(2*Vt+A)+.09*Math.sin(3*Vt+A*2);return B(Math.cos(Vt)*Q/2*ce*et,Math.sin(Vt)*z/2*ce*et)})},Xt=(Q,z)=>{let et=Q?yt=>X(0,0,v/2*yt,p/2*yt,s?16:28):yt=>ct(v,p,yt);r.ring(et(1.12),0,.42,z),H(r,et(1.12),.42,z),H(a,et(.94),.5,f),H(a,et(.98),.46,u)};if(x==="pool"||x==="poolr"){Xt(x==="poolr",x==="poolr"?c.wood:c.deck);let Q=Math.max(2,Math.min(s?4:7,Math.round((v+p)/5)));for(let z=0;z<Q;z++){let et=(z+.5)/Q*6.283+A,yt=Math.cos(et)*v*.58,gt=Math.sin(et)*p*.58;xt(yt,gt,z%2?c.white:c.org),v>5&&(Z(yt+.9,gt),o.push([...B(Math.cos(et+.4)*(v*.58+2),Math.sin(et+.4)*(p*.58+2)),.62]))}l.push([...B(0,0),1.5])}else if(x==="pond"){Xt(0,c.stone),[[.15,.1],[-.2,-.15]].forEach(([Q,z],et)=>et||v>5?ot(Q*v,z*p,.5,.5,.9,c.stone):rt(Q*v,z*p,.5,.5,2.4,c.white,5));for(let Q=0;Q<3;Q++)o.push([...B(Math.cos(Q*2.1+A)*(v/2+1.6),Math.sin(Q*2.1+A)*(p/2+1.6)),.55])}else if(x==="ten"||x==="bad"){let Q=v<p,z=Math.max(v,p),et=Math.min(v,p),yt=(Me,we,oe,dt,L,Ot)=>Q?j(we,Me,dt,oe,L,Ot):j(Me,we,oe,dt,L,Ot),gt=x==="ten"?c.green:A%3?c.mint:c.rub,kt=x==="ten"?c.blue:A%3?c.navy:c.red;k(0,0,v,p,0,.3,gt);let Vt=z*.72,ce=et*.66;yt(0,0,Vt,ce,.36,kt);let jt=(Me,we,oe,dt)=>yt(Me,we,oe,dt,.42,c.white),ve=Math.min(.26,et*.06);jt(0,ce/2,Vt,ve),jt(0,-ce/2,Vt,ve),jt(Vt/2,0,ve,ce),jt(-Vt/2,0,ve,ce),et>3&&(jt(0,ce*.37,Vt,ve*.8),jt(0,-ce*.37,Vt,ve*.8),jt(Vt*.26,0,ve*.8,ce*.74),jt(-Vt*.26,0,ve*.8,ce*.74),jt(0,0,Vt*.52,ve*.8)),Q?k(0,0,ce*1.08,.12,.3,1.05,c.white):k(0,0,.12,ce*1.08,.3,1.05,c.white),x==="ten"&&!s&&Et(v,p,c.hedge)}else if(x==="bas"){let Q=v<p,z=Math.max(v,p),et=Math.min(v,p),yt=(kt,Vt)=>Q?[Vt,kt]:[kt,Vt],gt=(kt,Vt)=>Q?[Vt,kt]:[kt,Vt];k(0,0,v,p,0,.3,c.mint),j(0,0,...gt(z*.9,et*.86),.35,c.org),Ct(0,0,...gt(z*.86,et*.8),.42,c.white),j(0,0,...gt(.22,et*.8),.42,c.white),q(0,0,et*.17,.42,c.white,et*.17,12),q(0,0,et*.13,.46,c.red,et*.13,12);for(let kt of[-1,1])j(...yt(kt*z*.35,0),...gt(z*.16,et*.32),.4,c.red),k(...yt(kt*z*.44,0),.2,.2,.3,2.3,c.white),k(...yt(kt*z*.42,0),...gt(.15,1.3),2,2.9,c.white)}else if(x==="foot"){k(0,0,v,p,0,.3,c.grass2);let Q=v<p,z=Math.max(v,p),et=Math.min(v,p);for(let yt=0;yt<6;yt+=2){let gt=-z/2+(yt+.5)*z/6;Q?j(0,gt,v,z/6,.34,c.grass):j(gt,0,z/6,p,.34,c.grass)}Ct(0,0,v*.92,p*.9,.4,c.white,.28),Q?j(0,0,v*.92,.28,.4,c.white):j(0,0,.28,p*.9,.4,c.white),q(0,0,et*.17,.4,c.white,et*.17,14),q(0,0,et*.13,.44,c.grass2,et*.13,14);for(let yt of[-1,1])Q?k(0,yt*z*.46,et*.3,.3,.3,1.5,c.white):k(yt*z*.46,0,.3,et*.3,.3,1.5,c.white);s||Et(v,p,c.hedge)}else if(x==="play"){let Q=Math.min(v,p);H(r,ct(v,p,1),.3,c.rub),H(r,ct(v,p,.66),.36,c.sky),q(-v*.24,p*.2,Q*.16,.42,c.pink,Q*.16,8),q(v*.25,-p*.2,Q*.14,.42,c.yel,Q*.14,8);let z=Math.min(1.25,Math.max(.7,Q/7));for(let yt of[-1,1])ot(yt*1.3*z,0,.75*z,.3,2.4*z,yt<0?c.red:c.yel),rt(yt*1.3*z,0,1.05*z,2.4*z,3.7*z,yt<0?c.blue:c.red);k(0,0,2.2*z,.5*z,1.5*z,1.9*z,c.wood);let et=[B(1.6*z,.6*z),B(1*z,.6*z),B(1*z,3*z),B(1.6*z,3*z)];r.quad([et[0][0],1.9*z,et[0][1]],[et[1][0],1.9*z,et[1][1]],[et[2][0],.4,et[2][1]],[et[3][0],.4,et[3][1]],[0,1,0],[0,0,0,0,0,0,0,0],c.sky),Q>5&&(ot(-v*.28,-p*.18,.9,.3,.8,c.pur,c.pink),rt(v*.28,p*.2,.9,.3,1.7,c.mint,6))}else if(x==="splash")H(r,ct(v,p,1),.3,c.rub),H(a,ct(v,p,.8),.42,u),q(v*.15,0,Math.min(v,p)*.2,.5,c.sky,Math.min(v,p)*.2,8),[c.red,c.yel,c.pur].forEach((Q,z)=>{let et=(z-1)*v*.24,yt=(z%2-.5)*p*.3;ut(et,yt,2,c.white),rt(et,yt,1,1.9,2.7,Q,6)});else if(x==="lawn"||x==="gard"){if(H(r,ct(v,p,1),.24,c.stone),H(r,ct(v,p,.88),.3,c.grass),x==="gard")j(0,0,v*.8,.8,.36,c.stone),j(0,0,.8,p*.8,.36,c.stone),q(0,0,Math.min(v,p)*.2,.4,c.stone,void 0,10),[c.pink,c.yel,c.pur,c.red].forEach((Q,z)=>q((z%2?.22:-.22)*v,(z>1?.22:-.22)*p,Math.min(v,p)*.1,.42,Q,void 0,7));else if([c.pink,c.yel].forEach((Q,z)=>q((z?.24:-.24)*v,(z?-.2:.2)*p,Math.min(v,p)*.13,.4,Q,void 0,7)),D.includes("BBQ"))for(let Q=0;Q<6;Q++){let z=(Q%3-1)*v*.24,et=(Q>2?.2:-.2)*p;k(z,et,1.5,.8,.3,1,c.wood),Q%2&&xt(z,et,c.white)}}else if(x==="plaza"||x==="clock"||x==="bloom"||x==="gazebo"||x==="light"){let Q=Math.min(v,p)/2;if(q(0,0,Q,.26,c.stone),q(0,0,Q*.8,.32,x==="bloom"?c.pink:x==="clock"?c.sky:c.rub),q(0,0,Q*.62,.38,c.stone),q(0,0,Q*.36,.44,x==="plaza"?u:c.grass),x==="plaza"&&Q>2.4){a.cap(X(0,0,Q*.33,Q*.33,10),.56,f),rt(0,0,.45,.5,2.6,c.white,5);for(let z=0;z<6;z++)k(Math.cos(z*1.047)*Q*.72,Math.sin(z*1.047)*Q*.72,.9,.4,.3,.75,c.wood)}if(x==="gazebo"){for(let z=0;z<4;z++)ut((z%2-.5)*2,((z>>1)-.5)*2,2.2,c.wood);rt(0,0,2.1,2.1,3.7,c.red,6)}if(x==="clock"){k(0,0,2.2,2.2,.4,9,gi("#f3e6cf")),k(0,0,2.7,2.7,9,11.6,gi("#e8d3ae"));for(let z of[-1,1])k(z*1.4,0,.1,1.7,9.5,11.2,c.white),k(0,z*1.4,1.7,.1,9.5,11.2,c.white);rt(0,0,2.2,11.6,15.6,gi("#a5523c"),4),l.push([...B(0,0),11])}if(x==="light"){for(let z=0;z<5;z++)ot(0,0,1.7-z*.16,.4+z*2,2.4+z*2,z%2?c.white:c.red,c.white,10);ot(0,0,1.5,10.4,10.8,c.white,c.white,10),ot(0,0,.8,10.8,12.2,c.yel,c.yel,8),rt(0,0,1.25,12.2,13.7,c.red,8),l.push([...B(0,0),11.6])}if(x==="bloom")for(let z=0;z<5;z++){let et=z*1.257,yt=Math.cos(et)*Q*.5,gt=Math.sin(et)*Q*.5;ut(yt,gt,2.6,c.white),rt(yt,gt,1.2,3.3,2.4,c.pink,7)}}else if(x==="yoga"){Xt(1,c.deck),k(0,0,v*.4,p*.36,.5,.8,c.wood);for(let Q=0;Q<6;Q++){let z=Q*1.047;ut(Math.cos(z)*v*.15,Math.sin(z)*v*.15,2.7,c.white)}rt(0,0,v*.23,2.6,4.6,gi("#f2d9a8"),s?8:12),k(v*.34,0,v*.34,.9,.5,.75,c.wood);for(let Q=0;Q<5;Q++)xt(Math.cos(Q*1.26+.6)*v*.58,Math.sin(Q*1.26+.6)*p*.58,Q%2?c.gold:c.white),o.push([...B(Math.cos(Q*1.26)*v*.72,Math.sin(Q*1.26)*p*.72),.62]);l.push([...B(0,0),3])}else if(x==="jap"){Xt(0,gi("#a9b59a"));for(let Q=0;Q<6;Q++){let z=(Q-2.5)*v*.19,et=.7+1.7*Math.sin((Q+.5)/6*3.14);k(z,0,v*.2,1.5,et-.35,et,c.red);for(let yt of[-1,1])k(z,yt*.75,v*.2,.16,et,et+.55,c.red)}k(-v*.1,p*.3,1.9,1.9,.5,1.9,gi("#f5e9d6")),rt(-v*.1,p*.3,2,1.9,3.1,c.dark,4);for(let Q=0;Q<7;Q++){let z=Q*.9,et=Math.cos(z)*v*.66,yt=Math.sin(z)*p*.62;ut(et,yt,1.5,c.dark),rt(et,yt,1.35,1.2,2.9,c.pink,7),rt(et,yt,1,2.1,3.5,gi("#ffb3c8"),7)}l.push([...B(0,0),2])}else if(x==="eiffel"){k(0,0,v,p,0,.3,c.stone),Ct(0,0,v*.86,p*.8,.36,c.gold,.35),j(0,0,v*.4,p*.5,.36,c.rub);let Q=c.dark,z=p*.3;for(let et of[-1,1])for(let yt of[-1,1])for(let gt=0;gt<4;gt++)k(et*z*(.5-gt*.1),yt*z*(.5-gt*.1),.55,.55,.3+gt*1.5,1.9+gt*1.5,Q);k(0,0,z,z,3,3.4,Q),k(0,0,z*.6,z*.6,6.1,6.5,Q),rt(0,0,z*.32,6.5,13.5,Q,4);for(let et of[-1,1])for(let yt=0;yt<4;yt++)k((yt-1.5)*v*.24,et*p*.46,v*.16,.7,.3,1.1,c.hedge);l.push([...B(0,0),7])}else if(x==="gym"){k(0,0,v,p,0,.28,c.stone),j(0,0,v*.92,p*.82,.33,c.org);let Q=v<p,z=Math.max(v,p),et=Math.max(2,Math.round(z/3));for(let yt=0;yt<et;yt++){let gt=((yt+.5)/et-.5)*z*.9,kt=Q?[0,gt]:[gt,0],Vt=kt[0],ce=kt[1];ut(Vt-.6,ce,1.9,c.yel),ut(Vt+.6,ce,1.9,c.yel),k(Vt,ce,1.4,.2,1.8,2,c.red)}}else if(x==="bbq"){H(r,ct(v,p,1),.26,c.stone);for(let Q=0;Q<4;Q++){let z=(Q%2-.5)*v*.5,et=((Q>>1)-.5)*p*.5;k(z,et,1.5,.9,.3,1,c.wood),xt(z,et,Q%2?c.white:c.org)}}else if(x==="petal"){H(r,ct(v,p,1.05),.24,c.stone),H(r,ct(v,p,.92),.3,c.grass);for(let Q=0;Q<6;Q++){let z=Q*1.047,et=Math.cos(z)*v*.24,yt=Math.sin(z)*p*.24;ut(et,yt,3.2,c.white),rt(et,yt,2.1,4.2,3,c.white,9)}q(0,0,2.4,.4,c.rub)}});let m=(x,M)=>{let E=new ye(x.build(),M);return E.receiveShadow=!s,E},S=new fn({vertexColors:!0,side:an,emissive:16767392,emissiveIntensity:0}),_=new fn({vertexColors:!0,side:an,emissive:1620188,emissiveIntensity:.12}),d=m(r,S),y=m(a,_);return d.castShadow=!0,{meshes:[d,y],palms:o,lamps:l,night:[[_,"emissiveIntensity",.12,1],[S,"emissiveIntensity",0,.16]]}}var Jf=19,on=()=>(Jf=Jf*16807%2147483647)/2147483647,Kf=i=>{let t=new se(i);return[t.r,t.g,t.b]},Ar=1024,Rr=1696,Di={A:[0,320],M:[320,80],N:[400,80],S:[480,352],X:[832,352],V:[1184,208],E:[1392,144],R:[1536,160]},Xl=(i,t)=>1-(Di[i][0]+Di[i][1]*(1-t))/Rr,Eh=null;function jf(i){if(Eh)return Eh;let t=i?.5:1,e=_=>{let d=document.createElement("canvas");d.width=Ar*_,d.height=Rr*_;let y=d.getContext("2d");return y.scale(_,_),[d,y]},[n,s]=e(t),[r,a]=e(t),[o,l]=e(t*.5),[h,c]=e(t*.5);s.fillStyle="#fff",s.fillRect(0,0,Ar,Rr),c.fillStyle="#00e600",c.fillRect(0,0,Ar,Rr),l.fillStyle="#05070c",l.fillRect(0,0,Ar,Rr),a.fillStyle="#05070c",a.fillRect(0,0,Ar,Rr);for(let _ of["A","S","X","V","E"]){let[d,y]=Di[_],x=a.createLinearGradient(0,d+y,0,d);x.addColorStop(0,"#5c3c16"),x.addColorStop(.35,"#2c1d0c"),x.addColorStop(1,"#0c0a0c"),a.fillStyle=x,a.fillRect(0,d,Ar,y)}let f=["#ffd98c","#ffc769","#ffe9bd","#ffbf5c","#f6d9a4"],u=(_,d,y,x,M=.42,E)=>{s.save(),s.beginPath(),E?(s.moveTo(_,d+x),s.lineTo(_,d+y/2),s.arc(_+y/2,d+y/2,y/2,Math.PI,0),s.lineTo(_+y,d+x),s.closePath()):s.rect(_,d,y,x),s.lineWidth=4,s.strokeStyle="#fdfbf6",s.stroke();let v=s.createLinearGradient(_,d,_+y,d+x);if(v.addColorStop(0,"#4a5f6e"),v.addColorStop(.5,"#8fa9b8"),v.addColorStop(.56,"#50677a"),v.addColorStop(1,"#2c3a46"),s.fillStyle=v,s.fill(),s.clip(),s.fillStyle="rgba(255,255,255,.75)",s.fillRect(_+y/2-.8,d,1.6,x),s.fillRect(_,d+x*.34,y,1.4),s.restore(),c.fillStyle="#003000",c.fillRect(_,d,y,x),on()<M){let p=f[on()*5|0];a.fillStyle=p,a.fillRect(_,d,y,x),a.fillStyle="rgba(40,24,6,.55)",a.fillRect(_+y/2-1,d,2,x),on()<.35&&(l.fillStyle="#8c6c3e",l.fillRect(_,d,y,x))}else a.fillStyle="#141a26",a.fillRect(_,d,y,x)},g=(_,d,y,x=5,M=.2)=>{s.fillStyle="#fffdf8",s.fillRect(_,d,y,x),s.fillStyle=`rgba(40,34,26,${M})`,s.fillRect(_,d+x,y,3.5)},m=(_,d,y,x)=>{s.fillStyle="rgba(70,64,56,.28)",s.fillRect(_,d,y,x),s.fillStyle="#fffdf7",s.fillRect(_,d,y,2.5),s.fillRect(_,d+x-2.5,y,2.5);for(let M=2;M<y;M+=6)s.fillRect(_+M,d,2.2,x)};for(let _=0;_<8;_++){let d=_*128,y=_%4;{let x=Di.A[0];s.fillStyle=["#ffffff","#f7f2e9","#fbf8f2","#f2ede4"][y],s.fillRect(d,x,128,320),s.fillStyle="rgba(70,60,48,.3)",s.fillRect(d,x,2,320),s.fillStyle="rgba(255,255,255,.9)",s.fillRect(d+3,x,7,320),s.fillRect(d+118,x,7,320),g(d,x,128,8,.3);for(let M of[86,168,246])g(d,x+M,128,5);y===1?(u(d+22,x+24,84,54,.5),u(d+22,x+104,84,56,.5),m(d+16,x+150,96,17)):y===3?(u(d+40,x+22,48,58,.5,1),u(d+40,x+102,48,60,.5,1),m(d+30,x+150,68,17)):(u(d+20,x+24,34,54),u(d+74,x+24,34,54),u(d+20,x+104,34,56),u(d+74,x+104,34,56),m(d+14,x+150,46,17),m(d+68,x+150,46,17)),u(d+20,x+184,34,54),u(d+74,x+184,34,54),s.fillStyle="#d9d0c0",s.fillRect(d+2,x+251,124,69),u(d+14,x+262,52,56,.6),s.fillStyle=y%2?"#5a4030":"#3f474d",s.fillRect(d+78,x+264,32,56),a.fillStyle="#ffdf9a",a.fillRect(d+70,x+262,5,9),a.fillRect(d+113,x+262,5,9)}for(let[x,M,E]of[["M","#566069","#434c54"],["N","#8f5f4b","#774c3b"]]){let v=Di[x][0],p=s.createLinearGradient(0,v,0,v+80);p.addColorStop(0,E),p.addColorStop(1,M),s.fillStyle=p,s.fillRect(d,v,128,80),s.fillStyle="rgba(0,0,0,.14)";for(let w=8;w<80;w+=9)s.fillRect(d,v+w,128,1.6);s.fillStyle="#e9e5dc",s.fillRect(d,v,128,4),s.fillStyle="rgba(20,20,20,.35)",s.fillRect(d,v,2,80);for(let w of y===1?[64]:[37,91])s.fillStyle="#f6f3ec",s.fillRect(d+w-15,v+20,30,54),u(d+w-9,v+30,18,40,.35)}{let x=Di.S[0],M=["#e9e3d8","#9c7360","#6f7276","#f4f1ea","#b08a72","#dcd6cb","#585c61","#c9a98c"][_];s.fillStyle=M,s.fillRect(d,x,128,352),s.fillStyle="rgba(0,0,0,.35)",s.fillRect(d,x,2,352);for(let v of[0,66,132,198,264])s.fillStyle="rgba(0,0,0,.28)",s.fillRect(d,x+v,128,4);for(let v of[14,80,146,212])if(u(d+14,x+v,y%2?100:60,46,.55),y%2===0){s.fillStyle="rgba(60,40,28,.55)";for(let p=0;p<6;p++)s.fillRect(d+84+p*6,x+v-4,3,54)}s.fillStyle="#2e3236",s.fillRect(d,x+268,128,84),u(d+8,x+296,112,54,.95);let E=["#c23b32","#e0a12c","#2f7d6b","#3b5f93","#b5482f","#7a4a8a","#d06a3a","#2f6f8f"][_];s.fillStyle=E,s.fillRect(d+10,x+276,108,15),a.fillStyle=E,a.fillRect(d+10,x+276,108,15),l.fillStyle=E,l.globalAlpha=.6,l.fillRect(d+10,x+276,108,15),l.globalAlpha=1}{let x=Di.X[0];s.fillStyle="#ffffff",s.fillRect(d,x,128,352),s.fillStyle="rgba(70,50,30,.35)",s.fillRect(d,x,2,352),g(d,x,128,10,.3);for(let M of[76,146,214])g(d,x+M,128,5);for(let M of[20,88,156])for(let E of y===2?[20,52,84]:[24,74])u(d+E,x+M,y===2?24:30,50,.5,1);m(d+12,x+130,104,15),s.fillStyle="#efe6d6",s.fillRect(d,x+222,128,130);for(let M of[12,70])u(d+M,x+238,46,112,.95,1)}{let x=Di.R[0];s.fillStyle=["#b9b5ab","#aaa79f","#c4bfb3","#b1aca2"][y],s.fillRect(d,x,128,160),s.strokeStyle="#ece8df",s.lineWidth=7,s.strokeRect(d+2,x+2,124,156),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(d+24,x+74,58,62),s.fillStyle="#e4dfd4",s.fillRect(d+18,x+66,56,60),_%3===0&&(s.fillStyle="#6f9a55",s.fillRect(d+84,x+14,32,50)),s.fillStyle="#d7dde0",s.beginPath(),s.arc(d+100,x+104,11,0,7),s.fill(),s.fillStyle="#8d9296",s.fillRect(d+90,x+132,20,12),s.fillRect(d+24,x+22,22,13)}}for(let _=0;_<4;_++){let d=_*256;{let y=Di.V[0];s.fillStyle=["#ffffff","#faf6ee","#fdfbf6","#f5f0e6"][_],s.fillRect(d,y,256,208),g(d,y,256,7,.28),g(d,y+74,256),g(d,y+140,256);for(let x of[18,74,148,204])u(d+x,y+20,34,46),u(d+x,y+86,34,48);u(d+18,y+152,78,54,.6),u(d+160,y+152,78,54,.6),s.fillStyle="#4c3a2e",s.fillRect(d+112,y+150,32,58),s.fillStyle="#fff";for(let x of[104,146])s.fillRect(d+x,y+142,6,66);m(d+104,y+124,48,16),a.fillStyle="#ffdf9a",a.fillRect(d+98,y+156,5,9),a.fillRect(d+153,y+156,5,9)}{let y=Di.E[0];s.fillStyle="#fbf8f1",s.fillRect(d,y,256,144),g(d,y,256,5,.2),g(d,y+50,256,4,.12),g(d,y+98,256,4,.12);for(let x of[40,116,192])for(let M of[14,62,108])on()<.7&&u(d+x,y+M,24,30,.4)}}let S=(_,d)=>{let y=new Ti(_);return y.wrapS=Vi,d&&(y.colorSpace=mn),y.anisotropy=8,y};return Eh={map:S(n,1),rough:S(h),lit:S(r,1),dim:S(o,1)}}var $x={"san-ho":{w:["#ffffff","#f8f6f2","#f3f4f4"],m:"M",r:["#59646d","#4d5860"]},"ngoc-trai":{w:["#ffffff","#faf7f0"],m:"M",r:["#4b5660","#566069"]},"hai-au":{w:["#f6e3d2","#f3d8c4","#f8ebdd"],m:"N",r:["#8f5f4b","#7f5342"]},"dao-dua":{w:["#f2e2c8","#eed9b8","#f6ead6"],m:"N",r:["#96644c","#85573f"]},"co-xanh":{w:["#f9f2e2","#f4ead4","#fbf7ec"],m:"M",r:["#5d6870","#6b7478"]},"cha-la":{w:["#f7efe0","#fbf6ec","#f0e4cf"],m:"N",r:["#8c6450","#a07058"]},"sao-bien":{w:["#fbf6ea","#f3ecdc","#ffffff"],m:"M",r:["#55616b","#64707a"]},"kinh-do":{w:["#f5ecd8","#efe2c6","#faf4e6"],m:"M",r:["#4a545c","#566068"]},"pho-bien":{w:["#ffffff","#f6f1e6"],m:"M",r:["#59646d"]},kt:{w:["#f6e6d2","#ecd5ba","#fbf1e2","#e2c8aa"],s:"S",h:6.5},lhk:{w:["#fbf1dc","#f6e7ca","#fff8ea"],m:"M",r:["#4d565e","#5a646c"]},ven:{w:["#f3d27a","#e9a06c","#f4e7c8","#a9cfe0","#e7b9a4","#f0c987","#c9dcc4","#f6efe0","#d98f78","#9fc1d9"],s:"X",h:6.4},"vinh-xanh":{w:["#ffffff","#faf7f0","#f4f1ea"],m:"M",r:["#5a656e","#6a747c"]},"dao-ngoc":{lw:3.3,ld:4.6,w:["#fbf6ea","#ffffff","#f3ecdc"],m:"M",r:["#5b6a78","#6d7a86"]},"vinh-tay":{w:["#f5e3b8","#f0d8a4","#f8eccf"],m:"M",r:["#4f5a62"]},"thoi-dai":{w:["#f3dcae","#efe0c0","#f7ead0"],m:"N",r:["#85573f","#96644c"]},"anh-duong":{w:["#ffffff","#f2efe9","#e9e2d6","#dfe3e5"],m:"M",f:1,h:5.5,r:["#454f57","#525c64"]},"thien-duong":{w:["#ffffff","#efe9df","#e6ddcf","#f6f3ee"],m:"M",f:1,h:5.5,r:["#4b555d"]},bien:{w:["#ffffff","#eef1f2","#e4e0d8","#f4efe6"],m:"M",f:1,h:5.3,r:["#4b555d"]},"fullton-edition":{w:["#efe8dc","#e3d8c8","#f7f2ea"],m:"M",r:["#4a4f54","#5a5f64"]},"fullton-regal":{w:["#e9dfce","#f3ecdf","#dccfbb"],m:"M",r:["#4c443e","#5d544c"]}};function Qf(i,t,e,n){let s=new ln,r=new ln,a=$x[i],o=a.w.map(Kf),l=(a.r||["#555"]).map(Kf),h=e?3:1,c=(u,g,m,S,_,d,y,x,M,E,v,p)=>{if(s.quad(u,g,m,S,_,[y,Xl(d,M),x,Xl(d,M),x,Xl(d,E),y,Xl(d,E)],v),p){let w=s.c.length;for(let D=w-12;D<w-6;D++)s.c[D]*=p}},f=(u,g,m,S,_)=>{let d=r.p.length/3;for(let y of[u,g,m])r.p.push(...y),r.n.push(...S),r.c.push(..._),r.u.push(0,0);r.i.push(d,d+1,d+2)};return t.forEach(([u,g,m,S,_,d,y])=>{let x=_*Math.PI/180,M=Math.cos(x),E=Math.sin(x),v=-E,p=M,w=u-dn,D=g-pn,A=d&&y,N=(O,P,B)=>[w+M*O+v*P,B,D+E*O+p*P];[[d,1],[y,-1]].forEach(([O,P])=>{if(!O)return;let B=a.s?.55:.75,H=P*(S/2-B),J=A?0:-P*(S/2-.5),k=[v*P,0,p*P],j=[-v*P,0,-p*P],X=O.reduce((xt,Z)=>xt+Z[1],0),q=(xt,Z,ut,Ct,Et,ct=ut)=>P>0?[N(xt,ut,Ct),N(Z,ut,Ct),N(Z,ct,Et),N(xt,ct,Et)]:[N(Z,ut,Ct),N(xt,ut,Ct),N(xt,ct,Et),N(Z,ct,Et)],ot=-m/2;O.forEach(([xt,Z])=>{let ut=Z*m/X,Ct=ot;if(ot+=ut,xt===0||a.s){let Et=a.s==="X"?2.5:a.s?2:i==="kinh-do"?2.3:2.03,ct=Math.max(1,Math.round(ut/Et)),Xt=ut/ct,Q=a.h||(i==="kinh-do"?5.3:4.9);for(let z=0;z<ct;z+=h){let et=Math.min(h,ct-z),yt=Ct+z*Xt,gt=yt+et*Xt,kt=Q+(a.s?(on()*3|0)*.45-.4:(z%7===3||z===0||z+et>=ct?.32:0)+(on()-.5)*.16),Vt=o[a.s==="X"?(z/2|0)*7%o.length:on()*o.length|0],ce=.93+on()*.1,jt=Vt.map(dt=>Math.min(1,dt*ce)),ve=on()*8|0,Me=a.s||"A";c(...q(yt,gt,H,.1,kt),k,Me,ve/8,(ve+et)/8,0,1,jt,.7),A||c(...q(gt,yt,J,.1,kt),j,Me,ve/8,(ve+et)/8,0,1,jt,.7);let we=H,oe=kt;if(!a.s&&!a.f){we=H-P*.62,oe=kt+1.2;let dt=[v*P*.88,.47,p*P*.88];c(...q(yt,gt,H,kt,oe,we),dt,a.m,ve/8,(ve+et)/8,0,1,[1,1,1])}if(c(...q(yt,gt,we,oe,oe,J),[0,1,0],"R",ve/8,(ve+et)/8,0,1,[1,1,1]),!e&&!a.s&&on()<.3){let dt=(yt+gt)/2,L=J+(we-J)*.35,Ot=oe+.75,Tt=.42,Ft=[[dt-Tt,L-Tt],[dt+Tt,L-Tt],[dt+Tt,L+Tt],[dt-Tt,L+Tt]].map(ht=>{let $t=N(ht[0],ht[1],0);return[$t[0],$t[2]]});r.ring(Ft,oe,Ot,[.86,.84,.8]),r.cap(Ft,Ot,[.62,.6,.57])}for(let[dt,L]of[[yt,-1],[gt,1]]){if(!(L<0&&z===0)&&!(L>0&&z+et>=ct))continue;let Ot=[M*L,0,E*L],Tt=N(dt,H,.1),Ft=N(dt,J,.1),ht=N(dt,H,kt),$t=N(dt,J,kt),pt=N(dt,we,oe),Mt=N(dt,J,oe),C=P*L>0;c(...C?[Tt,Ft,$t,ht]:[Ft,Tt,ht,$t],Ot,"E",0,.5,0,1,jt,.72),oe>kt&&c(...C?[ht,$t,Mt,pt]:[$t,ht,pt,Mt],Ot,"E",0,.1,.9,1,[.5,.5,.52].map((b,$)=>a.m==="N"?[.56,.4,.33][$]:b))}}}else{let Et=xt===2,ct=Math.max(1,Math.round(ut/(Et?4.9:6.2))),Xt=ut/ct,Q=Math.min(Et?3.9:5.3,Xt-.75),z=Math.min(Et?3.6:3.3,Math.abs(H-J)-.6);for(let et=0;et<ct;et++){let yt=Ct+(et+.5)*Xt,gt=H-P*.25,kt=gt-P*z,Vt=(Et?4.3:4.15)+on()*.25;rt(yt,gt,kt,Q,Vt,P,Et)}}});function rt(xt,Z,ut,Ct,Et,ct,Xt){let Q=o[on()*o.length|0].map(C=>C*(.95+on()*.05)),z=l[on()*l.length|0].map(C=>C*(.9+on()*.2)),et=xt-Ct/2,yt=xt+Ct/2,gt=(on()*4|0)/4,kt=[M,0,E],Vt=[-M,0,-E];c(...q(et,yt,Z,.1,Et),k,"V",gt,gt+.25,0,1,Q,.74),c(...q(yt,et,ut,.1,Et),j,"E",gt,gt+.25,0,1,Q,.7);for(let[C,b,$]of[[et,-1,Vt],[yt,1,kt]])c(...ct*b>0?[N(C,Z,.1),N(C,ut,.1),N(C,ut,Et),N(C,Z,Et)]:[N(C,ut,.1),N(C,Z,.1),N(C,Z,Et),N(C,ut,Et)],$,"E",.3,.5,0,1,Q,.7);let ce=.22,jt=Et+(Xt?1.7:1.55),ve=Math.abs(Z-ut)/2,Me=(Z+ut)/2,we=Math.max(.25,Ct/2-ve*.8),oe=N(et-ce,Z+ct*ce,Et),dt=N(yt+ce,Z+ct*ce,Et),L=N(yt+ce,ut-ct*ce,Et),Ot=N(et-ce,ut-ct*ce,Et),Tt=N(xt-we,Me,jt),Ft=N(xt+we,Me,jt),ht=ve/Math.hypot(ve,jt-Et),$t=[v*ct*.75,.66,p*ct*.75],pt=[-v*ct*.75,.66,-p*ct*.75],Mt=(C,b,$,vt,mt)=>r.quad(...ct>0?[C,b,$,vt]:[b,C,vt,$],mt,[0,0,0,0,0,0,0,0],z);if(Mt(oe,dt,Ft,Tt,$t),Mt(L,Ot,Tt,Ft,pt),ct>0?(f(dt,L,Ft,[M*.75,.66,E*.75],z),f(Ot,oe,Tt,[-M*.75,.66,-E*.75],z)):(f(L,dt,Ft,[M*.75,.66,E*.75],z),f(oe,Ot,Tt,[-M*.75,.66,-E*.75],z)),!e){let b=Z+ct*.32,$=Et+.25,vt=Q.map(Ht=>Math.min(1,Ht*1.03));c(...q(xt-.75,xt+.75,b,.1,$),k,"V",gt+.0977,gt+.1523,0,1,vt,.8);for(let Ht of[-1,1]){let F=xt+Ht*.75;c(...ct*Ht>0?[N(F,b,.1),N(F,Z,.1),N(F,Z,$),N(F,b,$)]:[N(F,Z,.1),N(F,b,.1),N(F,b,$),N(F,Z,$)],Ht>0?kt:Vt,"E",.02,.08,.5,.8,vt)}let mt=N(xt-.75-.1,b,$),Pt=N(xt+.75+.1,b,$),St=N(xt,b,$+.75),nt=N(xt,Me,$+.75),it=N(xt-.75-.1,Z-ct*.5,$),Nt=N(xt+.75+.1,Z-ct*.5,$);ct>0?f(mt,Pt,St,k,vt):f(Pt,mt,St,k,vt),Mt(Pt,Nt,nt,St,[M*.6,.8,E*.6]),Mt(it,mt,St,nt,[-M*.6,.8,-E*.6])}}})}),(n||[]).forEach(([u,g,m])=>{let S=m*Math.PI/180,_=Math.cos(S),d=Math.sin(S),y=-d,x=_,M=u-dn,E=g-pn,v=a.lw||4.3,p=a.ld||3.7,w=4.2+on()*.3,D=o[on()*o.length|0],A=l[on()*l.length|0].map(rt=>rt*(.9+on()*.2)),N=(rt,xt,Z)=>[M+_*rt+y*xt,Z,E+d*rt+x*xt],O=(on()*4|0)/4,P=[[-v/2,p/2],[v/2,p/2],[v/2,-p/2],[-v/2,-p/2]],B=[[y,0,x],[_,0,d],[-y,0,-x],[-_,0,-d]];for(let rt=0;rt<4;rt++){let xt=P[rt],Z=P[(rt+1)%4];c(N(...xt,.1),N(...Z,.1),N(...Z,w),N(...xt,w),B[rt],rt%2?"E":"V",O,O+.25,0,1,D,.74)}let H=.25,J=w+1.8,k=.5,j=P.map(([rt,xt])=>N(rt+Math.sign(rt)*H,xt+Math.sign(xt)*H,w)),X=N(-k,0,J),q=N(k,0,J),ot=[0,0,0,0,0,0,0,0];if(r.quad(j[0],j[1],q,X,[y*.7,.7,x*.7],ot,A),r.quad(j[2],j[3],X,q,[-y*.7,.7,-x*.7],ot,A),f(j[1],j[2],q,[_*.7,.7,d*.7],A),f(j[3],j[0],X,[-_*.7,.7,-d*.7],A),!e&&!a.lw){let rt=(Z,ut,Ct,Et)=>[[Z,Et],[ut,Et],[ut,Ct],[Z,Ct]].map(ct=>{let Xt=N(ct[0],ct[1],0);return[Xt[0],Xt[2]]}),xt=rt(v/2,v/2+1.1,-p/2+.3,p/2-.6);r.ring(xt,.1,1.9,D),r.cap(xt,1.9,[.8,.78,.73])}}),[s.build(),r.build()]}function td(i){let t=i.map(r=>[r[0]-dn,r[1]-pn]),e=new ln,n=new ln,s=t.reduce((r,a,o)=>{let l=t[(o+1)%t.length];return r+a[0]*l[1]-l[0]*a[1]},0);e.ring(t,0,5);{let r=e.p.length/3;t.forEach(a=>{e.p.push(a[0],5,a[1]),e.n.push(0,1,0),e.c.push(1,1,1),e.u.push(0,0)}),as.triangulateShape(t.map(a=>new zt(...a)),[]).forEach(a=>{let[o,l,h]=a.map(f=>t[f]),c=(l[1]-o[1])*(h[0]-o[0])-(l[0]-o[0])*(h[1]-o[1])>0;e.i.push(...(c?a:[a[0],a[2],a[1]]).map(f=>r+f))})}return t.forEach((r,a)=>{let o=t[(a+1)%t.length],l=o[0]-r[0],h=o[1]-r[1],c=Math.hypot(l,h),f=-h/c,u=l/c,g=s>0?1.5:-1.5;n.quad([r[0],.55,r[1]],[o[0],.55,o[1]],[o[0]+f*g,.55,o[1]+u*g],[r[0]+f*g,.55,r[1]+u*g],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1]),n.quad([r[0],.1,r[1]],[o[0],.1,o[1]],[o[0],2.2,o[1]],[r[0],2.2,r[1]],[f,0,u],[0,0,0,0,0,0,0,0],[1,1,1])}),[e.build(),n.build()]}var ql=[[486.2,1247.9,85.1,10.2,157],[491.8,1261.2,85.2,9.7,157],[508.8,1300.9,84.8,9.6,157],[480.9,1235.5,85,8.5,157],[560.5,1216.1,62.4,10.3,158],[424.9,1305.1,63.7,9.7,157],[419.4,1291.8,63.6,9.7,157],[413.9,1278.6,63.3,9.7,157],[431.6,1318,61.5,9.9,157],[564.4,1230.4,58.3,9.7,157],[567.9,1244.8,54.4,10.1,157],[408.6,1266.2,63.8,8.3,157],[571.7,1258.7,49.8,9.9,157],[575.3,1272.8,45.8,9.7,157],[578.9,1286.9,41.6,9.9,156],[441.2,1329.2,50.3,9.1,159],[463.4,1337.1,22.9,9.7,155],[513.3,1315.8,85.7,9.7,157],[523.1,1327.4,77.5,9.7,158],[583,1301.2,34.9,9.7,158],[441.8,1342,19.1,4.9,158],[473.8,1343.5,26,4.9,159],[533.4,1333.8,65.8,4.9,158],[586.7,1311.9,36.3,4.9,157],[489,1295.2,52.4,4.9,158],[602.5,1241.3,119.5,9.7,83],[595.4,972.7,86.2,8.9,66],[444.1,854.5,74.6,9.9,67],[416.9,864.4,73,9.8,67],[570.7,981.1,81.7,8.6,67],[430.2,858.9,73.2,9.5,67],[558.5,986.2,81.8,8.5,67],[403.4,869.7,72.3,9.5,67],[546.5,991.3,81.7,8.4,67],[582.6,976,81.8,8.3,67],[580.4,1071.2,77.7,8.5,67],[625.9,1043,65.6,9.8,67],[616.5,1055.9,77.6,8.3,67],[390.4,873.8,72.2,7.9,67],[630.9,1123.2,43.2,8.5,67],[606.7,1133.4,43,8.5,67],[642.9,1118.4,43.6,8.3,67],[618.7,1128.3,43,8.3,67],[658.1,1118.1,32.9,10.3,67],[536.5,1000.3,40.2,7.7,67],[595.8,1140.1,38.1,8,67],[566.1,1070.3,38.1,7.7,67],[524.9,972.7,20.2,8,67],[577.2,1096.5,19.2,7.5,67],[650.1,1099.4,10.3,8.3,157],[640.7,1076.7,9.5,8.3,157],[557,1048.5,9.7,7.7,67],[545.8,1022.3,9.7,7.7,67],[457,847.8,71.6,9.1,64],[471,849,49.8,5.5,65],[537.1,826.5,55.2,6.1,68],[503.6,921.2,65.9,5.5,66],[513.6,915.7,67.3,8.5,66],[549.8,897.7,73.7,8.5,68],[561.1,893.8,72.4,6.7,69],[483.2,844.9,56.7,9.1,68],[495.3,840.4,56.3,9.1,68],[509.9,834.9,56.2,9.1,68],[522.7,830,56.1,9.1,68],[490.5,923.6,69.7,5.5,69],[523.4,1000.9,79.4,5.5,68],[557.4,1081.8,74.5,5.5,67],[394.3,1048.1,71.1,9.7,157],[405.8,1074.4,71.6,9.5,157],[400,1061.2,71.6,9.4,157],[376.8,1006.1,71.5,9.1,157],[323.6,881.4,71.8,9,157],[351.4,946.8,71.7,9,157],[329,894,71.4,9,157],[333.8,1089.2,64,9.7,157],[339.3,1102.7,63.5,9.7,157],[316.8,1049.5,63.7,9.6,157],[328,1076.1,63.5,9.6,157],[334.6,906.7,71,8.5,157],[322.3,1062.8,63.2,9.6,157],[410.8,1086.9,71.9,7.9,157],[371.3,994.1,71.5,7.9,157],[310.5,1034.5,63.5,8.9,157],[356.6,959,71.1,7.9,157],[361.4,970.6,71.4,7.8,157],[366.6,982.4,71.3,7.7,157],[286.3,974.4,60.7,8.9,157],[275.1,946.6,59.5,9,157],[280.2,959.4,60.1,8.8,157],[265.1,921.2,58.7,9,157],[260,908.4,57.9,9.1,157],[344.6,1115.1,63.7,8.3,157],[270.1,934.1,59.1,8.6,157],[305.3,1022.2,63.2,8,157],[300.6,1010.4,62.7,8,157],[296.4,998.3,61,8.1,157],[291.5,986.5,60.6,8,157],[337.3,937.2,52.3,5.4,157],[410.3,976.9,36.9,5,67],[396.1,943,36.9,4.9,67],[392.9,1035.2,26.4,5.2,157],[445.6,1060,30.4,4.5,67],[374.9,1042.9,13.3,5.2,157],[369.4,878,37.9,5.5,66],[433.2,1139.7,71.4,8.9,157],[450.6,1181,71.8,8.9,157],[461.5,1206.3,71.4,8.8,157],[456.1,1193.7,71.2,8.7,157],[417.9,1103.1,71.5,8.5,157],[372.5,1180.7,63.2,9.6,157],[377.8,1194.1,63.7,9.4,157],[466.5,1218.7,71.9,8.3,157],[384.7,1209,63.5,9.4,158],[395.3,1234.4,63.5,9.2,157],[422.9,1115.2,71.3,8.1,157],[427.9,1127.3,71.3,8.1,157],[366.7,1167.8,63.6,9.1,157],[389.8,1221.8,63.4,9.1,157],[361.5,1155.4,64,8.6,157],[356.8,1143.5,63.2,8.6,157],[400.2,1246.7,64.3,8.3,157],[351.7,1131.4,63.4,8.4,157],[436.6,1171.4,52.2,5.3,157],[463.1,1095.5,27.6,4.9,68],[497.8,1182.9,46.2,5.5,69],[713.2,881.6,60.9,10.4,157],[718.7,894.9,61,10.3,157],[780.8,1041.4,61,10.3,157],[730,921.3,61.1,10.3,157],[724.5,908.1,61,10.3,157],[735.6,934.7,61,10.2,157],[741.1,947.8,60.9,9.9,157],[747.9,963.4,60.3,9.7,157],[753.2,976.1,60.8,9.3,157],[758.4,988.4,60.7,9.2,157],[706.8,866.6,61,9.1,157],[837.2,1017.8,53.4,10.2,156],[763.6,1000.8,60.4,8.8,157],[786.1,1054.2,60.9,8.7,157],[830.6,1002.1,53.3,9.9,157],[791.3,1066.2,61,8.6,157],[804.3,939.4,53.1,9.8,157],[797.8,924,53,9.6,157],[825.2,989.4,53.1,9.4,158],[814.7,964.7,52.9,9.2,157],[809.4,952.3,52.9,9.1,157],[819.9,977,52.8,9.1,157],[842.6,1030.2,53.6,8.8,157],[847.7,1042.3,53.2,8.7,157],[795.9,1077.5,61.5,7.2,157],[852.7,1053.5,53.6,7.7,157],[693.6,928.8,81.7,3.5,67],[785.4,1023.2,37.7,6.1,157],[722.1,996,49.6,3.5,67],[752.3,1067.5,12.2,3.5,68],[757,1078.4,12.3,3.4,67],[738.5,783,48.4,8.5,159],[743.4,795.8,52.7,9.7,158],[748.5,808.9,50.3,5.5,159],[753.4,820.4,50.7,5.5,157],[757.7,831.1,50.5,9.7,158],[762.8,843.3,51.1,9.7,158],[770.5,855.7,52.6,9.1,160],[687.4,833.5,70.7,5.5,158],[697.4,843.6,60,4.9,157],[701.7,853.6,60.9,9.7,158],[668.2,874.9,34.7,5.5,68],[691.9,800.1,37.4,4.9,158],[892.4,1336.1,64.1,9.4,111],[879.9,1331.4,64,9.4,111],[867,1326.6,64.1,9.3,111],[918.3,1346.1,64,9.2,111],[828.4,1311.6,64.5,9.1,111],[931.1,1350.8,64.1,9.1,111],[905.6,1341.2,64,9.1,111],[877.3,1260.9,56.8,9.5,111],[902.8,1270.8,56.9,9.4,111],[890.1,1266.1,56.8,9.4,111],[941.7,1285.8,56.4,9.4,111],[864.5,1256.1,56.8,9.3,111],[954.3,1290.7,57.1,9.2,111],[851.7,1251.2,56.5,9.3,111],[961.8,1233.3,46.9,9.6,111],[943,1355.5,63.7,6.9,111],[884.7,1203.6,47.1,9.3,111],[974.5,1238.2,46.9,9.3,111],[910.2,1213.5,47,9.3,111],[948.8,1228.3,46.7,9.3,111],[936.1,1223.5,46.9,9.2,111],[897.5,1208.8,46.7,9.2,111],[923.2,1218.2,46.9,9.1,111],[817.2,1307.5,64.3,6.1,111],[971.2,1203.7,61.1,6.4,21],[965.9,1295.2,56.5,6.6,111],[985.9,1242.5,46.9,6.3,111],[915,1182.3,50.8,5.8,21],[856,1202.5,28.4,3.7,111],[872.9,1167.4,10.1,7.2,21],[882.3,1170.4,10.2,6.3,22],[863.6,1182.7,14.3,3.9,110],[681.2,1101.6,45.2,8.9,67],[716.9,1086.2,44.6,8.7,67],[728.8,1081.4,45.1,8.1,67],[648.4,924.5,38,8.9,67],[665.3,964.6,38,8.8,66],[612.8,939.5,37.9,8.8,68],[629.8,979.8,38.1,8.7,67],[669.6,1106.1,44.7,7.4,67],[660.5,919.3,38.2,8.5,67],[631.4,884.4,34.5,8.7,67],[595.7,899.4,34.6,8.6,67],[643.3,879.4,34.6,8.3,67],[617.9,984.7,37.9,7.5,67],[584.3,904.4,34.5,7.4,67],[701.9,1050.2,24.6,8.9,67],[582.4,867.9,24.8,8.6,67],[666.1,1065.3,24.3,8.7,67],[618.1,853,24.6,8.6,67],[713.6,1045.1,24.3,8.3,68],[630,848,24.7,8,68],[570.8,873,24.9,7.4,68],[673.6,950.7,19.2,8.5,69],[680.8,968.2,19.4,8.5,65],[604.7,953.2,19.1,7.5,68],[597.5,935.9,19.2,7.4,65],[656.8,1075.8,12.4,7,68],[602,859.4,26.7,4.9,65],[588.2,865.8,26.7,4.9,65],[616.5,890.5,36.1,4.9,65],[602.8,896.9,36.1,4.9,65],[635,929.9,39.4,4.9,65],[621.2,936.4,39.4,4.9,65],[653.5,969.4,39.3,4.9,65],[639.7,975.8,39.3,4.9,65],[692.9,1053.6,25.9,4.9,65],[679.2,1060.1,25.9,4.9,65],[709.4,1088.9,46.1,4.9,65],[695.7,1095.3,46.1,4.9,65],[956.4,808,116,5.5,65],[988,881.3,38.2,5.5,68],[624.9,760.9,13.6,5,67],[646,753.4,36.6,5.7,-16],[642.4,760.7,23.3,4.6,-22],[661.2,755.6,11.4,5.5,-22],[668.7,748.1,13.6,6.4,67],[638.4,792.4,34.3,5.2,67],[642.3,790.7,34.3,3.9,67],[650.4,787.3,34.3,3.6,67],[655.6,785.1,34.3,3.6,67],[664.8,783.6,29.8,4.1,67],[670,781.4,29.8,4.1,67],[676.8,769.2,13.4,7.5,67],[688.1,779.6,20.4,6.1,-23],[691,786.3,20.4,4.8,-23],[707.3,736.7,13.1,6.1,67],[714.3,753.4,12.8,6.1,67],[725.4,726.8,31.1,5.2,-18],[728,732.9,30.9,4.6,-23],[731.8,741.8,30.9,5.5,-23],[734.7,748.7,30.9,5.2,-23],[714.8,768.3,20.4,6.1,-23],[718,774.8,19.6,4.8,-23],[741,756.9,27,5.7,-23],[743.9,763.7,27,5,-23],[762,734.8,43.2,4.6,67],[650.3,828.1,20.2,5.7,67],[659.7,824.1,20.2,3.9,67],[665.2,821.8,20.2,3.9,67],[672.5,818.7,20.2,5.7,67],[774.7,870.5,46.8,5,-21],[778.4,878.6,47.7,5,-22],[782,886.3,48.6,5,-22],[785.7,894.3,49.6,5,-22],[789.3,902,50.5,5,-22],[793,910,51.5,5,-22]],ed=[[784.8,772,39,2.11],[784.2,783.6,39,1.21],[798.8,759,39,-.42],[809.1,752.9,39,-.46],[828.3,745.3,39,-.35],[839.2,739.8,39,-.17],[857.8,741.3,39,.09],[867.5,749.5,39,1.19],[915.6,760.5,39,.22],[925,769.6,39,1.22],[913.8,797.6,39,-.65],[920.8,792.1,39,-.43],[941.5,811.6,39,1.16],[941.5,823.5,39,2.03],[939.6,857,39,-.74],[946,850.9,39,-.55],[965.8,880.1,39,.27],[975,888.6,39,1.18],[962.8,911.8,39,-.74],[969.8,905.6,39,-.47],[988,919.3,39,1.23],[987.1,932.1,39,2.09],[959.8,973.2,39,1.26],[958.8,985.4,39,2.08],[943.3,1016.8,39,-.37],[951.5,1007.6,39,-1.39],[878.8,1006.7,39,1.14],[887.9,1015.2,39,.2],[909.8,1025.8,39,.48],[922.3,1025.2,39,-.57],[424.1,922.7,39,-1.26],[433.3,913.5,39,-.34],[444.9,971.3,39,.53],[455.8,972.6,39,-.3],[424.8,951.2,39,1.22],[447,1005.2,39,.98],[479.2,1019.5,39,1.06],[467.9,1053.8,39,1.22],[489.6,1078.8,39,-1.48],[496.3,1069.7,39,-.42],[512.4,1130.5,39,.52],[525.5,1131.2,39,-.36],[491.1,1107.4,39,1.23],[735,1247,51,-.09],[752.8,1262.9,51,1.45],[725.1,1271.1,51,1.45],[740.2,1290,51,-.26],[699.6,1319.8,51,-.22],[704.6,1342.9,51,-.22],[780.7,1312.8,51,.77],[760.8,1329.4,51,-.2],[733.1,1321.2,51,1.35]],nd=[[[801.2,810.7],[811.5,800.4],[843.2,786.4],[861.4,782.7],[868.7,786.4],[900.4,837.5],[934.5,910.5],[940.6,942.8],[931.4,956.8],[887.6,975],[868.1,973.8],[861.4,967.1],[834.7,908.1],[824.9,864.9],[802.4,821.1]],[[849.9,871],[859,863.7],[882.7,858.8],[886.4,867.9],[883.3,888],[891.9,900.2],[875.4,904.4],[873.6,897.1],[855.4,886.2]],[[869.4,900.2],[881.5,920.3],[873.6,931.8],[868.7,908.1]],[[873.6,934.9],[893.7,924.5],[912,920.3],[904,934.9],[893.7,940.9],[875.4,939.7]],[[893.7,895.3],[898.6,895.9],[904.7,915.4],[893.7,902]],[[1079.6,1141.9],[1057.9,1103],[1044.3,1093.9],[1037.3,1102.8],[1011.6,1111.2],[978,1112.3],[975.6,1116.5],[1010.5,1121.2],[1047.1,1108.6],[1055.9,1116.7],[1050.7,1131],[1013.4,1142.2],[969.6,1137.8],[967.3,1142.5],[1016.6,1155.3],[1061.7,1139],[1073.2,1147.4],[1070,1161.7],[1016.2,1176.3],[960.8,1163.2],[955.5,1171.5],[1027.9,1197.8],[1037,1183.2],[1076.1,1162.9]],[[1023.6,1003.5],[859.2,1068.6],[862,1101.9],[879.4,1131.9],[879.1,1144.7],[947.7,1167.6],[949.1,1159.3],[897.5,1131.9],[866.8,1085.2],[872.4,1073],[885.9,1072.9],[910.3,1115.9],[959,1139.5],[959.3,1134.6],[925.6,1111.2],[913.2,1096.9],[900.1,1067.1],[906.2,1057.9],[916.7,1057.8],[934.8,1091.9],[966.4,1114.2],[967.8,1108.5],[941.9,1083.4],[928.1,1060.7],[928.7,1054],[933.1,1046.4],[949.1,1048.2],[959.4,1073],[976.3,1087.3],[978.4,1080.3],[964.4,1052.3],[970.4,1035.7],[982.6,1026.3],[1009.9,1027.7],[1020.4,1054.3],[1018,1070.3],[1008.3,1078],[987.6,1083.7],[985.4,1091.4],[1007,1090.8],[1030.6,1078.6],[1041.4,1084]],[[179.2,872.8],[394.6,1369.4],[592.4,1357.8],[616.8,1397.4],[629,1397.4],[617.4,1381],[615,1353],[596.7,1334.7],[529.8,1357.2],[461.6,1361.5],[423.9,1357.2],[395.3,1343.8],[375.8,1322.5],[187.7,872.8]],[[703.4,1363.9],[712.2,1360.8],[723.8,1366.5],[723.7,1384.8],[733.7,1395.9],[735.4,1405.2],[726.4,1415.8],[699.7,1403.5],[699,1397.2],[715.6,1390],[717,1384.3]]],Th=[[[523.7,772.4],[593.7,758.4],[618.6,818],[552.9,845.4],6],[[207.2,846.6],[302.1,826.5],[319.2,868.5],[226.7,907.5],4],[[1100.6,1253.2],[1155.4,1274.5],[1142,1299.4],[1086,1277.5],7]];var[$i,Zi]=[600,480],Ah=[-874,372],Jx=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e);return[[-n/2,s/2],[n/2,s/2],[n/2,-s/2],[-n/2,-s/2]].map(([o,l])=>[i+o*r-l*a,t+o*a+l*r])},id=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Kx=(i,t)=>{let e=i.reduce((n,s)=>[n[0]+s[0]/i.length,n[1]+s[1]/i.length],[0,0]);return i.map(n=>{let s=Math.hypot(n[0]-e[0],n[1]-e[1]);return[e[0]+(n[0]-e[0])*(1+t/s),e[1]+(n[1]-e[1])*(1+t/s)]})},Sn=Math.PI/180,sd=(i,t)=>t>745&&i>40&&i<1240&&t<1440,pe={O:[$i,Zi],R:[150,-290,900,1086],eco:Ah,STYLE:{mel:["#d9cfc2","#5b4b41","#41505b","#f0e8dc","#8a5f45"],cty:["#e6e4de","#56626a","#4a6472","#f6f4ee","#3a7ca5"],"vinh-xanh":["","","","#fff","#2f9a72"],"dao-ngoc":["","","","#fff","#2f8fa8"],"vinh-tay":["","","","#fff","#c98a3a"],"thoi-dai":["","","","#fff","#b0603c"],"anh-duong":["","","","#fff","#dba12c"],"thien-duong":["","","","#fff","#3f7fc0"],bien:["","","","#fff","#4a9ab5"],ven:["","","","#fff","#c2547a"],"fullton-edition":["","","","#fff","#7a5c8f"],"fullton-regal":["","","","#fff","#5c4a78"]},FIN:{mel:2,cty:2},SITE:[[172,420],[172,212],[176,140],[420,128],[545,96],[604,-44],[640,-150],[716,-262],[930,-262],[958,-70],[990,140],[1022,300],[1024,520],[960,630],[800,722],[700,760],[600,772],[400,774],[262,650],[200,520]],cl:[],thuyen:[[250,375],[226,408],[322,350],[400,345],[600,480],[622,520],[690,674],[760,648],[835,600],[560,250],[640,236]],nen({g:i,k:t,X:e,Y:n,path:s,fill:r,spline:a,rect:o,E:l}){let h=(c,f,u)=>{s(i,c),i.strokeStyle=u,i.lineWidth=f*t,i.stroke()};l.dx.forEach(c=>{h(c,3.4,"#a8a795"),h(c,2,"#8d8f8a")}),l.bl.forEach(([,,,c])=>r(Kx(c,7),"#cfc9bb")),r([[367,447],[402,531],[352,553],[316,470]].map(c=>c),"#8aa86a"),r([[443,614],[477,695],[430,715],[394,634]],"#8aa86a"),r([[403,534],[438,612],[366,642],[331,563]],"#8aa86a"),r(l.ttdat,"#a7a884"),s(i,l.ttdat,1),i.strokeStyle="#d6cfbf",i.lineWidth=2*t,i.stroke(),r([[719,436],[795,402],[812,440],[736,474]],"#8fae70"),Object.entries(l.ranh).forEach(([c,f])=>{r(f,{ven:"#d9cdb6","dao-ngoc":"#8fa873"}[c]||"#b9b5a4"),s(i,f,1),i.strokeStyle="#d3ccbc",i.lineWidth=2*t,i.stroke()}),l.dno.forEach(([c,f])=>h(f,c+2.2,"#d3ccbc")),l.dno.forEach(([c,f])=>h(f,c,"#7f8386"));for(let[c,f]of Object.entries(l.kn)){let u=c==="ven";u||f.forEach(g=>r(o(g[0],g[1],g[4]*Sn,g[2]+2.6,g[3]+2.6),"#d0cabb")),f.forEach(g=>r(o(g[0],g[1],g[4]*Sn,g[2]+.8,g[3]+.6),u?"#c8bfae":"#86a065"))}Object.values(l.nt).forEach(c=>c.forEach(([f,u,g])=>r(o(f,u,g*Sn,5.2,7),"#86a86a"))),l.cv.forEach(c=>{r(c,"#7fa65a"),s(i,c,1),i.strokeStyle="#e6dfcf",i.lineWidth=1.4*t,i.stroke();let f=c.reduce((u,g)=>[u[0]+g[0]/c.length,u[1]+g[1]/c.length],[0,0]);s(i,a(c.map(u=>[f[0]+(u[0]-f[0])*.62,f[1]+(u[1]-f[1])*.62])),1),i.strokeStyle="#ece5d4",i.lineWidth=1.2*t,i.stroke()}),r(l.pb,"#6f9a52");{let c=l.water.find(u=>u[0]==="lake")[1],f=a(c);s(i,f,1),i.strokeStyle="#eadfc4",i.lineWidth=26*t,i.stroke(),i.strokeStyle="#f4ead0",i.lineWidth=20*t,i.stroke()}r(o(634,592,-23*Sn,62,54),"#dcd0b6"),[[655,575,14],[610,575,9],[650,545,8]].forEach(([c,f,u])=>{i.beginPath(),i.arc(e(c),n(f),u*t,0,7),i.fillStyle="#6f9a52",i.fill()}),i.beginPath(),i.arc(e(l.vom[0]),n(l.vom[1]),17*t,0,7),i.fillStyle="#e9dfc9",i.fill(),r(l.qtv,"#e6dac4"),r(l.baixe,"#8b8f90");{let[c,f,u,g]=l.baixe;for(let m=1;m<9;m++){let S=m/9,_=(d,y)=>[d[0]+(y[0]-d[0])*S,d[1]+(y[1]-d[1])*S];h([_(c,f),_(g,u)],.4,"#dfe2e0")}}},nen2({g:i,k:t,X:e,Y:n,E:s}){{let[r,a]=s.vx;for(let[o,l]of[[14,"#d3ccbc"],[12.4,"#62676b"],[7.6,"#d3ccbc"],[6.8,"#6f9d4d"],[2.6,"#d9a441"]])i.beginPath(),i.arc(e(r),n(a),o*t,0,7),i.fillStyle=l,i.fill()}{let[r,a]=s.hoa,o=8;i.save(),i.translate(e(r),n(a)),i.beginPath(),i.arc(0,0,o*t,0,7),i.fillStyle="#efe6d2",i.fill();for(let l=0;l<12;l++)i.save(),i.rotate(l/12*6.283),i.beginPath(),i.ellipse(0,-o*.55*t,o*.2*t,o*.42*t,0,0,7),i.fillStyle=l%2?"#b9a27e":"#d7c6a4",i.fill(),i.restore();i.restore()}},dem({n:i,nk:t,RX:e,RY:n,E:s}){i.shadowBlur=0;let r=(o,l)=>{i.beginPath(),o.forEach((h,c)=>i[c?"lineTo":"moveTo"]((h[0]-e)*t,(h[1]-n)*t)),i.closePath(),i.fillStyle=l,i.fill()},a=(o,l,h)=>{i.beginPath(),o.forEach((c,f)=>i[f?"lineTo":"moveTo"]((c[0]-e)*t,(c[1]-n)*t)),i.strokeStyle=h,i.lineWidth=l*t,i.stroke()};Object.entries(s.ranh).forEach(([o,l])=>r(l,o==="ven"?"#9a5f26":o==="dao-ngoc"?"#17200f":"#2a210f")),s.dno.forEach(([o,l])=>a(l,o+2,"#7d4d1e"));for(let o of Object.values(s.kn))o.forEach(l=>r(Jx(l[0],l[1],l[4]*Sn,l[2],l[3]),"#1c1108"));s.cv.forEach(o=>r(o,"#3c2c12")),r(s.pb,"#3a2c14"),r(s.qtv,"#8a5a24")},chiem({op:i,o:t,rect:e,E:n}){Object.entries(n.ranh).forEach(([s,r])=>{s!=="dao-ngoc"&&(i(r,1),t.fill())}),Object.values(n.nt).forEach(s=>s.forEach(([r,a,o])=>{i(e(r,a,o*Sn,6.4,7),1),t.fill()})),n.kn["dao-ngoc"].forEach(s=>{i(e(s[0],s[1],s[4]*Sn,s[2]+2,s[3]+2),1),t.fill()}),n.dno.forEach(([s,r])=>{i(r),t.lineWidth=s+1.6,t.stroke()}),n.dx.forEach(s=>{i(s),t.lineWidth=4,t.stroke()}),i(n.pb,1),t.fill(),i(n.baixe,1),t.fill(),i(n.qtv,1),t.fill(),n.xuong.forEach(s=>{i(s,1),t.fill()}),i(e(...n.sanh.slice(0,2),n.sanh[4]*Sn,n.sanh[2]+8,n.sanh[3]+8),1),t.fill(),t.beginPath(),t.arc(n.vx[0]-pe.R[0],n.vx[1]-pe.R[1],14,0,7),t.fill()},cay({add:i,scat:t,inP:e,rnd:n,low:s,tp:r,pp:a,free:o,along:l,E:h}){let c=s?.55:1,f=(S,_,d=r,y=.7,x=()=>!0)=>{let M=S.map(N=>N[0]),E=S.map(N=>N[1]),v=Math.min(...M),p=Math.max(...M),w=Math.min(...E),D=Math.max(...E),A=(p-v)*(D-w)*_*c;for(let N=0;N<A;N++){let O=v+n()*(p-v),P=w+n()*(D-w);e(S,O,P)&&x(O,P)&&d.push([O,P,y+n()*.55])}},u=(S,_)=>!h.nk.some(d=>Math.hypot(d[1]-S,d[2]-_)<Math.max(d[3],d[4])*.62+1.5),g=h.water.find(S=>S[0]==="lake")[1],m=(S,_)=>u(S,_)&&!e(g,S,_)&&!g.some(d=>Math.hypot(d[0]-S,d[1]-_)<11)&&Math.hypot(S-h.vom[0],_-h.vom[1])>17;h.cv.forEach(S=>f(S,.05,r,.65,u)),f(h.pb,.034,r,.8,m),f(h.pb,.016,a,.95,(S,_)=>u(S,_)&&!e(g,S,_)&&Math.hypot(S-h.vom[0],_-h.vom[1])>17),h.xanh.forEach(([S,_])=>_&&t(S,_)),h.lang.forEach(S=>t(S,.03)),h.lots.forEach(S=>t(S,.012)),l(h.roads[0][1],0,s?9:5,(S,_)=>Math.hypot(S-h.vx[0],_-h.vx[1])>15&&r.push([S,_,.75+n()*.3])),l([[462,375],[500,359],[541,341],[568,329]],1.6,s?7:3.4,(S,_)=>r.push([S,_+n()*2,.9+n()*.4]));for(let S=0;S<10;S++){let _=S*.628;a.push([h.vx[0]+Math.cos(_)*4.6,h.vx[1]+Math.sin(_)*4.6,.9])}},rieng({S:i,mat:t,low:e,night:n,Geo:s,col:r,box:a,rnd:o,E:l,inst:h,vm:c,o3:f,cT:u}){let g=(y,x,M,E,v=0)=>(y.position.set(x-$i,M,E-Zi),y.rotation.y=v,y.castShadow=!0,y.receiveShadow=!0,i.add(y),y),m=new s,S=(y,x,M,E,v,p,w,D,A)=>a(m,m,y-$i,x-Zi,M,E,v,p,w,r(D),r(A||D));{let y=[];for(let[v,p]of Object.entries(l.kn)){let w=e?15:v==="ven"?6.4:5.6;p.forEach(D=>{let A=D[4]*Sn,N=Math.cos(A),O=Math.sin(A);[[D[5],1],[D[6],-1]].forEach(([P,B])=>{if(!P)return;let H=B*(D[3]/2+.75);for(let J=-D[2]/2+1.2+o()*2;J<D[2]/2-.6;J+=w*(.8+o()*.4))y.push([D[0]+J*N-H*O,D[1]+J*O+H*N,.55+o()*.35])})})}let x=new Xi(1.15,0),M=x.attributes.position,E=[];for(let v=0;v<M.count;v++){let p=(M.getY(v)+1.15)/2.3;E.push(.13+p*.24,.24+p*.27,.1+p*.1)}x.setAttribute("color",new be(E,3)),h(x,c,y,(v,p,w)=>{f.position.set(v[0]-$i,v[2]*1.9,v[1]-Zi),f.rotation.set(0,o()*6.28,0),f.scale.set(v[2],v[2]*1.25,v[2]),w.setColorAt(p,u.setHSL(.19+o()*.11,.2+o()*.25,.66+o()*.3))})}if(!e){let y=[];for(let[x,M]of Object.entries(l.kn))x!=="ven"&&x!=="fullton-regal"&&x!=="dao-ngoc"&&M.forEach(E=>{let v=E[4]*Sn,p=Math.cos(v),w=Math.sin(v);[[E[5],1],[E[6],-1]].forEach(([D,A])=>{if(!D)return;let N=A*(E[3]/2+1.9);for(let O=-E[2]/2+2;O<E[2]/2-2;O+=2.1)o()<.09&&y.push([E[0]+O*p-N*w,E[1]+O*w+N*p,v])})});{let[x,M,,E]=l.baixe;for(let v=0;v<60;v++){let p=(v%12+.5)/12,w=(Math.floor(v/12)+.5)/5;o()<.6&&y.push([x[0]+(M[0]-x[0])*p+(E[0]-x[0])*w,x[1]+(M[1]-x[1])*p+(E[1]-x[1])*w,2.2])}}h(ys([new Mn(1.55,.42,.72).translate(0,.36,0),new Mn(.85,.32,.64).translate(-.08,.72,0)]),t(e,{roughness:.4}),y,(x,M,E)=>{f.position.set(x[0]-$i,0,x[1]-Zi),f.rotation.set(0,-x[2],0),f.scale.setScalar(1),E.setColorAt(M,u.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][o()*6|0]))})}{let[y,x,M]=l.vom,E=t(e,{color:16184298,roughness:.55,emissive:16769192,emissiveIntensity:0}),v=t(e,{color:14275266,roughness:.7});n.push([E,"emissiveIntensity",0,.35]),g(new ye(new gn(M*.96,M*.96,2.4,28,1,!0),v),y,1.2,x);let p=g(new ye(new ri(M+1.2,4.6,32),E),y,4.6,x);p.scale.y=1,g(new ye(new gn(1.6,2,1.4,12),E),y,7.2,x);let w=t(e,{color:10119999,roughness:.9}),D=t(e,{color:15182140,roughness:.7});[[612,583,618,592,6],[617,579,606,590,7.5],[661,556,652,560,6],[664,584,655,579,7],[652,585,648,578,5]].forEach(([O,P,B,H,J],k)=>{let j=[B-O,H-P],X=[-j[1]*.45,j[0]*.45],q=[0,.12,.28,.44,.6,.78,1].map(rt=>{let xt=Math.sin(rt*9)*(k%2?1:-1);return new W(O+j[0]*rt+X[0]*xt-$i,J*(1-rt)**1.15+.6,P+j[1]*rt+X[1]*xt-Zi)}),ot=new ye(new da(new mr(q),e?14:30,.6,5),t(e,{color:["#f2c32f","#2f74c9","#e23b34","#2aa57a","#e8772e"][k],roughness:.35}));ot.castShadow=!0,i.add(ot),g(new ye(new Mn(2.2,J,2.2),w),O,J/2,P,.4),g(new ye(new ri(2.2,1.8,4),D),O,J+1.1,P,.4+Math.PI/4)});let A=l.water.find(O=>O[0]==="lake")[1],N=[];A.forEach((O,P)=>{let B=A[(P+1)%A.length],H=Math.hypot(B[0]-O[0],B[1]-O[1]);for(let J=0;J<H;J+=e?7:3.4){let k=-(B[1]-O[1])/H,j=(B[0]-O[0])/H,X=O[0]+(B[0]-O[0])*J/H,q=O[1]+(B[1]-O[1])*J/H;for(let ot of[-7.5,7.5]){let rt=X+k*ot,xt=q+j*ot;!id(A,rt,xt)&&o()<.8&&N.push([rt+o()*2-1,xt+o()*2-1])}}}),h(new ri(1.15,.6,8).translate(0,1.5,0),t(e,{roughness:.8}),N,(O,P,B)=>{f.position.set(O[0]-$i,0,O[1]-Zi),f.rotation.set(0,o()*6,0),f.scale.setScalar(.9+o()*.4),B.setColorAt(P,u.set(["#c98f4e","#b87d3f","#ffffff","#d8a765"][P%4]))})}let _=(y,x,M,E,v,p)=>{let w=x[0]-y[0],D=x[1]-y[1],A=Math.hypot(w,D),N=Math.atan2(D,w),O=p?14:8;for(let P=0;P<O;P++){let B=(P+.5)/O,H=M*(p?Math.min(1,Math.sin(Math.PI*B)*1.9):Math.sin(Math.PI*B))+.9,J=y[0]+w*B,k=y[1]+D*B;S(J,k,N,A/O+.25,E,H-.6,H,v,p===2?"#6a6f72":"#efe9dc");for(let j of[-1,1])S(J-Math.sin(N)*j*(E/2-.15),k+Math.cos(N)*j*(E/2-.15),N,A/O+.25,.25,H,H+.8,"#f3eddf");p&&P%3===1&&S(J,k,N,.9,E*.7,0,H-.6,"#cfc8b8")}};l.cauV.forEach(([y,x])=>_(y,x,1.5,2.2,"#e8dcc4")),_(...l.cauDT,4.6,4.6,"#c9b79a",1),_(...l.cauS,2.2,8,"#b9b5aa",2);{let[y,x]=l.dong,M=t(e,{color:11818298,roughness:.8,emissive:16751178,emissiveIntensity:0}),E=t(e,{color:15918799,roughness:.7,emissive:16760938,emissiveIntensity:0});n.push([M,"emissiveIntensity",0,.28],[E,"emissiveIntensity",0,.6]),g(new ye(new Mn(3.6,17,3.6),M),y,8.5,x,.4),g(new ye(new Mn(4.2,4,4.2),E),y,19,x,.4),g(new ye(new Mn(4.8,.6,4.8),E),y,21.2,x,.4),g(new ye(new ri(3,6,4),t(e,{color:4161394,roughness:.7})),y,24.5,x,.4+Math.PI/4)}for(let[y,x,M]of[[787,380,8.5],[803,380,10]]){let E=t(e,{color:15722973,roughness:.7,emissive:16763514,emissiveIntensity:0});n.push([E,"emissiveIntensity",0,.25]),g(new ye(new gn(M,M,4.6,26),E),y,2.3,x),g(new ye(new gn(M-.5,M-.5,.3,26),t(e,{color:13219517})),y,4.75,x),g(new ye(new gn(M*.34,M*.34,.4,16),t(e,{color:7314002})),y,4.95,x)}l.xuong.forEach(()=>{[[309,478,66,30,13],[303,497,66,24,12],[318,528,66,34,16],[303,538,66,24,10]].forEach(([y,x,M,E,v])=>S(y,x,M*Sn,E,v,0,3.4,"#b9bec4","#5f6fa0"))});{let[y,x,M,E,v]=l.sanh;S(y,x,v*Sn,M-3,E-3,0,3.6,"#dfe3e4"),S(y,x,v*Sn,M,E,3.6,4.4,"#f6f6f2","#ffffff")}{let y=[];l.lang.forEach(M=>{let E=M.map(O=>O[0]),v=M.map(O=>O[1]),p=Math.min(...E),w=Math.max(...E),D=Math.min(...v),A=Math.max(...v),N=(w-p)*(A-D)/(e?90:40);for(let O=0;O<N;O++){let P=p+o()*(w-p),B=D+o()*(A-D);id(M,P,B)&&y.push([P,B,o()<.6?.25:1.8])}});let x=new Tn(new Mn(1,1,1).translate(0,.5,0),new fn,y.length);y.forEach((M,E)=>{f.position.set(M[0]-$i,0,M[1]-Zi),f.rotation.set(0,M[2]+o()*.3,0),f.scale.set(2.6+o()*2.2,2+o()*2.6,2+o()*1.4),f.updateMatrix(),x.setMatrixAt(E,f.matrix),x.setColorAt(E,u.set(["#c6bda9","#b5ab98","#a5695a","#cfc6b6","#98a0a4","#b08a74","#8b5d50"][o()*7|0]))}),x.castShadow=x.receiveShadow=!0,i.add(x)}let d=new ye(m.build(),t(e,{vertexColors:!0,roughness:.8}));d.castShadow=d.receiveShadow=!0,i.add(d)},xq:{tam:[600,480],vanh:[560,640],mep:()=>!1,tranh:(i,t)=>sd(i,t),out:i=>[[14,i([[-1382,1126],[-630,1033],[60,842],[162,833],[215,828]],2600).slice(0,-1)],[14,[[985,500],[1060,430],[1159,361],[1262,268]]],[13,[[600,742],[625,799],[700,980],[755,1106]]],[7,[[884,-252],[893,-262]]],[14,[[-3200,-3300],[-1229,-2060],[-686,-1830],[424,-980],[766,-455],[990,-279],[1023,-237],[1083,-106],[1273,291],[1353,444],[1700,820],[2211,1150],[3226,1596],[4700,2300]]]],river:[[-4634,-3978],[-3502,-2719],[-2873,-1551],[-2156,-1013],[-1574,-474],[-2247,694],[-2516,1320],[-2234,2522],[-1975,4101],[-1834,5522]],canal:[[-1850,30],[-1354,27],[-1236,46],[-1110,110],[-987,167],[-851,186],[-782,192],[-649,171],[-508,144],[-378,120],[-254,80],[-189,52],[-115,60],[-93,128],[-64,174],[73,155],[146,170],[282,173],[351,176],[420,190],[491,206],[559,217],[624,215],[681,181],[746,155],[813,180],[871,225],[921,274],[971,319],[1026,369],[1073,420],[1110,479],[1204,580],[1305,676],[1388,792],[1419,928],[1455,1057],[1522,1173],[1595,1284],[1750,1550],[2166,2222],[3066,3722]],lanes:[[[-709,765],[-630,1033],[-497,1375],[-234,2222],[-134,3922]],[[-1194,-96],[-1034,622],[-834,1082]],[[1106,1064],[1366,1022],[1640,830]],[[655,-544],[702,-458],[851,-287],[952,-222],[1046,-177],[1619,-129],[2400,-140]]],lang:[[-60,320,110],[30,30,105],[-150,440,120],[140,20,110],[300,-60,120],[440,10,110],[420,-180,120],[520,-330,80],[610,-370,70],[1070,60,75],[1110,260,100],[1195,400,80],[1240,700,75],[1e3,-420,90],[-40,960,120],[-180,1080,125],[1246,1432,105],[1196,1082,90]],thua:sd,ecoCum:[[-250,-170,6],[-120,-250,5],[40,-190,6],[170,-80,6],[250,60,5],[120,110,5],[-40,20,5],[-190,60,5],[60,230,5],[200,240,4],[-120,210,4]],den:[60,1100,780,620],quang:[[Ah[0]-200,Ah[1],1150,160],[-1834,-1878,3e3,460]],cum:ed,ve({g:i,k:t,X:e,Y:n,P:s,ln:r,det:a}){{let l=[[-3200,-3250],[-1229,-2032],[-686,-1792],[424,-942],[715,-432],[864,-272],[1030,-177],[1638,-121],[2840,-487],[3904,-476],[4673,-101]];r(l,7,"#9a9482"),r(l,2,"#5d5851")}let o=(l,h)=>{s(l,1),i.fillStyle=h,i.fill()};o([[80,822],[330,772],[600,752],[760,700],[900,610],[950,690],[985,694],[1028,792],[1064,942],[1106,1064],[1138,1194],[1226,1286],[1056,1382],[946,1420],[411,1412],[328,1322],[184,1012]],"#8f9484"),nd.forEach(l=>o(l,"#4f97a5")),Th.forEach(l=>o(l.slice(0,4),"#d8d2c4")),a&&ql.forEach(([l,h,c,f,u])=>{i.save(),i.translate(e(l),n(h)),i.rotate(u*Sn),i.fillStyle="#c9c2b2",i.fillRect(-(c/2+1.2)*t,-(f/2+1.2)*t,(c+2.4)*t,(f+2.4)*t),i.restore()})},veDem({g:i,k:t,X:e,Y:n,rnd:s,pick:r}){ql.forEach(([a,o,l,h,c])=>{let f=c*Sn,u=Math.cos(f),g=Math.sin(f);for(let m=-l/2;m<l/2;m+=5)for(let S of[-6,6])s()<.45||(i.globalAlpha=.4+s()*.5,i.fillStyle=r(["#ffca7a","#ffb65c","#ffe2b0"]),i.fillRect(e(a+m*u-S*g),n(o+m*g+S*u),Math.max(1,1.5*t),Math.max(1,1.5*t)))}),i.globalAlpha=1},them({S:i,night:t,low:e,rnd:n,o3:s,cT:r}){let a=[...ql.map(u=>[...u,0]),...Th.map(u=>{let[g,m,S,_,d]=u;return[(g[0]+S[0])/2,(g[1]+S[1])/2,Math.hypot(m[0]-g[0],m[1]-g[1]),Math.hypot(_[0]-g[0],_[1]-g[1]),Math.atan2(m[1]-g[1],m[0]-g[0])/Sn,d]})],o=new Mn(1,1,1).translate(0,.5,0),l=o.attributes.normal,h=[];for(let u=0;u<l.count;u++)h.push(...l.getY(u)>.5?[.42,.44,.47]:[.95,.92,.86]);o.setAttribute("color",new be(h,3));let c=new fn({vertexColors:!0,emissive:16754784,emissiveIntensity:0});t.push([c,"emissiveIntensity",0,.03]);let f=new Tn(o,c,a.length);a.forEach(([u,g,m,S,_,d],y)=>{s.position.set(u-$i,-.6,g-Zi),s.rotation.set(0,-_*Sn,0),s.scale.set(m,d?d*1.6:5.6+n()*.8,S),s.updateMatrix(),f.setMatrixAt(y,s.matrix),f.setColorAt(y,r.set(["#ffffff","#fbf3e6","#f4eadc","#eef0f0"][n()*4|0]))}),f.castShadow=!e,i.add(f)}},TYPES:{a:"m\u1ECDi lo\u1EA1i",0:"Studio",1:"1PN+",2:"2PN v\xE0 2PN+",3:"3PN tr\u1EDF l\xEAn",lk:"li\u1EC1n k\u1EC1",sh:"shophouse",bt:"bi\u1EC7t th\u1EF1"},HANG:[["a","M\u1ECDi lo\u1EA1i"],["0","Studio"],["1","1PN+"],["2","2PN, 2PN+"],["3","3PN tr\u1EDF l\xEAn"]],HANGTT:[["lk","Li\u1EC1n k\u1EC1"],["sh","Shophouse"],["bt","Bi\u1EC7t th\u1EF1"]],gia:"gi\xE1 tham kh\u1EA3o",dv:"n\u01A1i",khu2:!0,chung:()=>"c\u1EA3 d\u1EF1 \xE1n",chuEco:"C\u0103n t\u1EA7ng cao \u1EDF m\u1EB7t t\xE2y c\xF3 th\u1EC3 nh\xECn xa sang Ecopark, c\xE1ch kho\u1EA3ng 4 km, \u0111\u1EB9p nh\u1EA5t l\xFAc l\xEAn \u0111\xE8n. Tr\u01B0\u1EDBc m\u1EB7t l\xE0 nh\xE0 th\u1EA5p t\u1EA7ng v\xE0 ru\u1ED9ng n\xEAn t\u1EA7m nh\xECn tho\xE1ng, \u0111\u1ED5i l\u1EA1i m\u1EB7t t\xE2y h\u1EE9ng n\u1EAFng chi\u1EC1u.",ten:(i,t)=>i.replace(/^The /,"").replace("Masteri ",""),bong:[560,560],gh:[430,640],toaEco:"ME-V1",nha:(i,t)=>i?[1480,[600,440],[.12,.66,.74]]:[t>1.6?860:930,[590,480],[-.12,.52,.84]],tam:{am:[[590,470],[600,470]],nk:[[560,500],[540,520]]},goc:{song:[[612,760,105],[610,520,4]],dao:[[300,560,120],[300,340,2]],masteri:[[235,640,110],[410,570,24]],venice:[[610,800,78],[730,655,4]],fullton:[[905,70,130],[800,-80,4]]},land:["paradise-bay","the-venice","ho-dao-ngoc","vinschool","k-town"],nkz:{},marks:i=>[["Ecopark, c\xE1ch kho\u1EA3ng 4 km",i[0],i[1],74,2],["Paradise Bay",612,512,14,1],["H\u1ED3 \u0110\u1EA3o Ng\u1ECDc",262,352,3],["The Venice",735,655,9,1],["Vinschool",778,394,10],["Ocean Park 2",800,900,30,1],["V\xE0nh \u0111ai 3.5",860,618,3,1],["\u0110\u1EA1i l\u1ED9 B\u1ED1n M\xF9a",515,548,3,1],["\u0110\u1EA1i l\u1ED9 H\u1EEBng \u0110\xF4ng",520,344,3],["S\xF4ng B\u1EAFc H\u01B0ng H\u1EA3i",480,212,3,1],["The CityOn, c\xE1c giai \u0111o\u1EA1n sau",830,500,3],["C\u1EA7u H\u1EEBng \u0110\xF4ng",731,152,6],["Qu\u1ED1c l\u1ED9 5",1e3,-265,3,1],["\u0110\u01B0\u1EDDng s\u1EAFt H\xE0 N\u1ED9i \u2013 H\u1EA3i Ph\xF2ng",905,-249,3]],matnha:(i,t)=>jf(t),khoinha(i,t,e){let n=t.env,s=i.z,[r,a]=Qf(s,n.kn[s]||[],e,n.nt[s]),[o,l]=td(n.ranh[s]);return[r,a,7.5,[],o,l]}};var[Ji,Ki]=pe.O,jx=1.45,cn=pe.xq,ti=pe.eco,Cr=11,de=()=>(Cr=Cr*16807%2147483647)/2147483647,vs=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Bs=i=>{let t=new Ti(i);return t.colorSpace=mn,t.anisotropy=8,t},Ni=i=>i[de()*i.length|0];async function rd(i,t,e,n,s,r,a,o,l){let f=cn.tam,u=(dt,L)=>{let Ot=dt.length,Tt=dt[0],Ft=dt[Math.min(3,Ot-1)],ht=dt[Ot-1],$t=dt[Math.max(0,Ot-4)],pt=(Mt,C)=>{let b=Mt[0]-C[0],$=Mt[1]-C[1],vt=Math.hypot(b,$);return[Mt[0]+b/vt*L,Mt[1]+$/vt*L]};return[pt(Tt,Ft),...dt,pt(ht,$t)]},g=u(s,5200),m=cn.mep,S=cn.out?cn.out(u):r.filter(dt=>dt[0]>=6&&(m(dt[1][0])||m(dt[1][dt[1].length-1]))).map(([dt,L])=>[dt,u(L,2600)]),{river:_,canal:d,lanes:y,thua:x=(dt,L)=>dt>f[0]+200&&L>f[1]}=cn,M=[],E=(dt,L,Ot)=>{a(o,dt,L)||Math.hypot(dt-ti[0],(L-ti[1])*1.3)<430||M.push([dt,L,Ot,de()*3])};cn.lang.forEach(dt=>E(...dt));for(let dt=0;dt<260;dt++){let L=de()*6.283,Ot=900+de()*3500,Tt=f[0]+Math.cos(L)*Ot,Ft=f[1]+Math.sin(L)*Ot;x(Tt,Ft)&&de()<.45||E(Tt,Ft,90+de()*190*(Tt<f[0]?1.35:1))}let v=["#97917f","#8a6354","#7f8280","#a39d8d","#737d82","#956f60","#aaa493"],p=(dt,L,Ot)=>{let Tt=dt/(L*2),Ft=f[0]-L,ht=f[1]-L,[$t,pt]=vs(dt,dt),Mt=St=>(St-Ft)*Tt,C=St=>(St-ht)*Tt,b=(St,nt)=>{pt.beginPath(),St.forEach((it,Nt)=>pt[Nt?"lineTo":"moveTo"](Mt(it[0]),C(it[1]))),nt&&pt.closePath()},$=(St,nt,it)=>St+it>Ft&&St-it<Ft+2*L&&nt+it>ht&&nt-it<ht+2*L;pt.fillStyle="#73834f",pt.fillRect(0,0,dt,dt),pt.lineCap=pt.lineJoin="round",Cr=23;let vt=Ot?62:190,mt=["#7f8d56","#8d9560","#6c7f49","#9a9a69","#5f7443","#87935a","#a19c72"];for(let St=ht-vt;St<ht+2*L+vt;St+=vt)for(let nt=Ft-vt;nt<Ft+2*L+vt;nt+=vt*1.25){let it=nt+de()*vt*.4,Nt=St+de()*vt*.4,Ht=Math.sin(it*.0017+Nt*.0011)*1.2+(de()-.5)*.25;pt.save(),pt.translate(Mt(it),C(Nt)),pt.rotate(Ht);let F=vt*(1+de()*.5)*Tt,ft=vt*(.8+de()*.4)*Tt,At=2+(de()*4|0),Ut=Ni(mt);for(let Bt=0;Bt<At;Bt++)pt.globalAlpha=.55+de()*.35,pt.fillStyle=de()<.55?Ut:Ni(mt),pt.fillRect(-F/2,-ft/2+ft*Bt/At,F,ft/At-(Ot?.8:.4));pt.restore()}pt.globalAlpha=1,[[_,270,"#8f8b72"],[_,225,"#8a7f66"],[d,34,"#71805a"],[d,22,"#5f7a74"]].forEach(([St,nt,it])=>{b(St),pt.strokeStyle=it,pt.lineWidth=nt*Tt,pt.stroke()});{let[St,nt]=ti;pt.save(),pt.translate(Mt(St),C(nt)),pt.scale(1,.8);let it=pt.createRadialGradient(0,0,60*Tt,0,0,420*Tt);it.addColorStop(0,"#5a7646"),it.addColorStop(.75,"rgba(96,122,74,.85)"),it.addColorStop(1,"rgba(96,122,74,0)"),pt.fillStyle=it,pt.beginPath(),pt.arc(0,0,420*Tt,0,7),pt.fill(),pt.restore(),[[-120,30,90,34],[90,-60,70,26],[140,110,100,30]].forEach(([Nt,Ht,F,ft])=>{pt.fillStyle="#50828a",pt.beginPath(),pt.ellipse(Mt(St+Nt),C(nt+Ht),F*Tt,ft*Tt,.3,0,7),pt.fill()})}M.forEach(([St,nt,it])=>{if(!$(St,nt,it*1.4))return;for(let F=0;F<5;F++)pt.globalAlpha=.5,pt.fillStyle=Ni(["#5b6d43","#66754b","#7c7f60"]),pt.beginPath(),pt.ellipse(Mt(St+(de()-.5)*it),C(nt+(de()-.5)*it*.8),it*(.5+de()*.3)*Tt,it*(.4+de()*.3)*Tt,de()*3,0,7),pt.fill();pt.globalAlpha=1;let Nt=it*it/(Ot?40:420),Ht=Ot?1:2.8;for(let F=0;F<Nt;F++){let ft=de()*6.283,At=Math.sqrt(de())*it*(.8+.25*Math.sin(ft*3+St)),Ut=Math.sin(ft)>0?.3:1.2;pt.save(),pt.translate(Mt(St+Math.cos(ft)*At),C(nt+Math.sin(ft)*At*.82)),pt.rotate(Ut),pt.fillStyle=Ni(v),pt.fillRect(-2.4*Ht*Tt,-1.5*Ht*Tt,4.8*Ht*Tt,3*Ht*Tt),pt.restore(),F%3===0&&(pt.fillStyle="#4c613a",pt.beginPath(),pt.arc(Mt(St+Math.cos(ft+.4)*At),C(nt+Math.sin(ft+.4)*At*.8),2.2*Ht*Tt,0,7),pt.fill())}});let Pt=(St,nt,it)=>{b(St),pt.strokeStyle=it,pt.lineWidth=Math.max(Ot?.8:.9,nt*Tt),pt.stroke()};return y.forEach(St=>{Pt(St,11,"#8f8f7c"),Pt(St,7,"#85857f")}),S.forEach(([St,nt])=>{Pt(nt,St+4,"#a5a290"),Pt(nt,St,"#75787a")}),cn.ve&&cn.ve({g:pt,k:Tt,X:Mt,Y:C,P:b,ln:Pt,det:Ot,rnd:de,pick:Ni}),Pt(g,24,"#8a8f72"),Pt(g,17,"#74787a"),Pt(g,1.6,"#a9ada6"),$t},w=(dt,L)=>{let Ot=dt/(L*2),Tt=f[0]-L,Ft=f[1]-L,[ht,$t]=vs(dt,dt),pt=b=>(b-Tt)*Ot,Mt=b=>(b-Ft)*Ot;Cr=41,$t.fillStyle="#000",$t.fillRect(0,0,dt,dt),$t.lineCap="round";let C=(b,$,vt)=>{$t.beginPath(),b.forEach((mt,Pt)=>$t[Pt?"lineTo":"moveTo"](pt(mt[0]),Mt(mt[1]))),$t.strokeStyle=vt,$t.lineWidth=Math.max(1,$*Ot),$t.shadowColor="#ff9a3c",$t.shadowBlur=16*Ot,$t.stroke()};return y.forEach(b=>C(b,5,"#6e4a22")),S.forEach(([b,$])=>C($,b*.7,"#8f5e28")),C(g,13,"#a96a2c"),$t.shadowBlur=0,cn.veDem&&cn.veDem({g:$t,k:Ot,X:pt,Y:Mt,rnd:de,pick:Ni}),M.forEach(([b,$,vt])=>{for(let mt=0;mt<vt*vt/150;mt++){let Pt=de()*6.283,St=Math.sqrt(de())*vt;$t.globalAlpha=.35+de()*.65,$t.fillStyle=Ni(["#ffca7a","#ffb65c","#fff0cf","#cfe0ff"]);let nt=Math.max(1,(1+de()*1.6)*Ot);$t.fillRect(pt(b+Math.cos(Pt)*St),Mt($+Math.sin(Pt)*St*.82),nt,nt)}}),$t.globalAlpha=1,ht},D=async(dt,L,Ot,Tt,Ft)=>{let ht=p(dt,L,Ot);await l();let $t=w(Ft,L);await l();let pt=new fn({map:Bs(ht),emissive:16777215,emissiveMap:Bs($t),emissiveIntensity:0});n.push([pt,"emissiveIntensity",0,.85]);let Mt=new ye(new jn(L*2,L*2),pt);return Mt.rotation.x=-Math.PI/2,Mt.position.set(f[0]-Ji,Tt,f[1]-Ki),Mt.renderOrder=Ot?-.5:-1,i.add(Mt),pt};await D(e?1024:2048,4600,0,-2.2,e?1024:2048);{let dt=await D(e?2048:3072,1350,1,-.7,e?1024:2048),[L,Ot]=vs(128,128);Ot.fillStyle="#000",Ot.fillRect(0,0,128,128),Ot.filter="blur(7px)",Ot.fillStyle="#fff",Ot.fillRect(16,16,96,96),dt.alphaMap=new Ti(L),dt.transparent=!0,dt.depthWrite=!1}let A=new rn,N=new se,O=(dt,L)=>!a(o,dt,L)&&!(cn.tranh&&cn.tranh(dt,L)),P=(dt,L,Ot)=>g.some((Tt,Ft)=>{let ht=g[Ft+1];if(!ht)return!1;let $t=ht[0]-Tt[0],pt=ht[1]-Tt[1],Mt=Math.max(0,Math.min(1,((dt-Tt[0])*$t+(L-Tt[1])*pt)/($t*$t+pt*pt)));return Math.hypot(Tt[0]+$t*Mt-dt,Tt[1]+pt*Mt-L)<Ot})||S.some(([Tt,Ft])=>Ft.some((ht,$t)=>{let pt=Ft[$t+1];if(!pt)return!1;let Mt=pt[0]-ht[0],C=pt[1]-ht[1],b=Math.max(0,Math.min(1,((dt-ht[0])*Mt+(L-ht[1])*C)/(Mt*Mt+C*C)));return Math.hypot(ht[0]+Mt*b-dt,ht[1]+C*b-L)<Ot}));Cr=77;let B=[],H=[];M.slice(0,cn.lang.length).forEach(([dt,L,Ot])=>{let Tt=Ot*Ot/(e?260:95);for(let Ft=0;Ft<Tt;Ft++){let ht=de()*6.283,$t=Math.sqrt(de())*Ot*(.8+.25*Math.sin(ht*3+dt)),pt=dt+Math.cos(ht)*$t,Mt=L+Math.sin(ht)*$t*.82;O(pt,Mt)&&!P(pt,Mt,19)&&(Ft%3?B:H).push([pt,Mt,Math.sin(ht)>0?.3:1.2])}});for(let dt=0;dt<(e?420:1700);dt++){let L=de()*6.283,Ot=1+de()*.5,Tt=f[0]+Math.cos(L)*cn.vanh[0]*Ot,Ft=f[1]+Math.sin(L)*cn.vanh[1]*Ot;if(O(Tt,Ft)&&!P(Tt,Ft,14))for(let ht=0;ht<3;ht++)H.push([Tt+(de()-.5)*26,Ft+(de()-.5)*20,0])}let J=new Mn(1,1,1).translate(0,.5,0),k=new Tn(J,new fn,B.length);B.forEach(([dt,L,Ot],Tt)=>{A.position.set(dt-Ji,-.7,L-Ki),A.rotation.set(0,-Ot,0),A.scale.set(4+de()*3,2.4+de()*3.6,3+de()*1.6),A.updateMatrix(),k.setMatrixAt(Tt,A.matrix),k.setColorAt(Tt,N.set(Ni(["#bdb5a5","#aea797","#9c7463","#c6bfb0","#94979a","#ab9a81"])))}),i.add(k);let j=new Tn(new Xi(1,0),new fn,H.length);H.forEach(([dt,L],Ot)=>{let Tt=1.7+de()*1.9;A.position.set(dt-Ji,Tt*.35,L-Ki),A.rotation.set(0,de()*6,0),A.scale.set(Tt,Tt*.85,Tt),A.updateMatrix(),j.setMatrixAt(Ot,A.matrix),j.setColorAt(Ot,N.setHSL(.2+de()*.08,.24+de()*.12,.2+de()*.1))}),i.add(j),Cr=5;let X=[];(cn.ecoCum||[[-210,-70,6],[-120,60,5],[-30,-90,6],[40,40,5],[130,-50,5],[200,70,5],[-10,150,4],[-190,160,3]]).forEach(([dt,L,Ot])=>{let Tt=20+de()*17,Ft=de()*1.5;for(let ht=0;ht<Ot;ht++)X.push([ti[0]+dt+Math.cos(Ft)*(ht-Ot/2)*21+(de()-.5)*12,ti[1]+L+Math.sin(Ft)*(ht-Ot/2)*21+(de()-.5)*12,Math.max(16,Math.min(41,Tt+(de()-.5)*13))*jx,Ft+(de()<.4?1.57:0)])}),(cn.cum||[]).forEach(dt=>X.push(dt));let[ot,rt]=vs(64,128),[xt,Z]=vs(64,128);rt.fillStyle="#bdb6aa",rt.fillRect(0,0,64,128),Z.fillStyle="#3d2a17",Z.fillRect(0,0,64,128);for(let dt=0;dt<32;dt++)for(let L=0;L<10;L++)rt.fillStyle=L%5===2?"#a39a8c":"#6f7d86",rt.fillRect(L*6.4+1,dt*4+1,4,2.2),de()<.5&&(Z.fillStyle=Ni(["#ffb14a","#ff9e35","#ffc56e","#d98428","#ffd9a0"]),Z.fillRect(L*6.4+1,dt*4+1,4,2));let ut=new fn({map:Bs(ot),emissive:16777215,emissiveMap:Bs(xt),emissiveIntensity:0}),Ct=new Tn(J,ut,X.length);n.push([ut,"emissiveIntensity",0,1.1]),n.push([ut.color,"r",1,.62],[ut.color,"g",1,.6],[ut.color,"b",1,.74]),X.forEach(([dt,L,Ot,Tt],Ft)=>{A.position.set(dt-Ji,-2,L-Ki),A.rotation.set(0,-Tt,0),A.scale.set(17,Ot,9.5),A.updateMatrix(),Ct.setMatrixAt(Ft,A.matrix)}),i.add(Ct);let[Et,ct]=vs(128,64),Xt=ct.createRadialGradient(64,64,0,64,64,64);[[0,"rgba(255,190,110,.8)"],[.5,"rgba(255,150,80,.25)"],[1,"rgba(255,130,70,0)"]].forEach(dt=>Xt.addColorStop(...dt)),ct.fillStyle=Xt,ct.fillRect(0,0,128,64);let Q=new kn({map:Bs(Et),transparent:!0,opacity:0,depthWrite:!1,blending:Ri,fog:!1});n.push([Q,"opacity",0,.5]),(cn.quang||[[ti[0],ti[1]+260,1e3,150],[-2300,-500,2600,420]]).forEach(([dt,L,Ot,Tt])=>{let Ft=new ye(new jn(Ot,Tt),Q);Ft.position.set(dt-Ji,Tt/2-12,L-Ki),Ft.lookAt(0,Tt/2-12,0),Ft.renderOrder=1,i.add(Ft)});let z=[],[et,yt,gt,kt]=cn.den||[ti[0]-520,1040,1010,560],Vt=(dt,L,Ot)=>{let Tt=0;for(let Ft=1;Ft<dt.length;Ft++){let ht=dt[Ft-1],$t=dt[Ft],pt=Math.hypot($t[0]-ht[0],$t[1]-ht[1]);for(Tt+=pt;Tt>=L;Tt-=L){let Mt=1-(Tt-L)/pt,C=ht[0]+($t[0]-ht[0])*Mt,b=ht[1]+($t[1]-ht[1])*Mt;Math.hypot(C-f[0],b-f[1])<3300&&!a(o,C,b)&&z.push(C-Ji,Ot,b-Ki)}}};Vt(g,e?34:20,4),y.forEach(dt=>Vt(dt,e?60:34,3)),M.forEach(([dt,L,Ot])=>{for(let Tt=0;Tt<(e?5:12);Tt++){let Ft=de()*6.283,ht=de()*Ot;z.push(dt+Math.cos(Ft)*ht-Ji,3,L+Math.sin(Ft)*ht-Ki)}});for(let dt=0;dt<170;dt++)z.push(ti[0]+(de()-.5)*640-Ji,2+de()*3,ti[1]-190+de()*380-Ki);for(let dt=0;dt<(e?90:170);dt++)z.push(et+de()*yt-Ji,2.5,gt+de()*kt-Ki);let[ce,jt]=vs(32,32),ve=jt.createRadialGradient(16,16,0,16,16,16);[[0,"rgba(255,236,196,1)"],[.25,"rgba(255,200,120,.7)"],[1,"rgba(255,150,60,0)"]].forEach(dt=>ve.addColorStop(...dt)),jt.fillStyle=ve,jt.fillRect(0,0,32,32);let Me=new Qe;Me.setAttribute("position",new be(z,3));let we=new hs({map:Bs(ce),size:e?30:24,transparent:!0,opacity:0,depthWrite:!1,blending:Ri,fog:!0});n.push([we,"opacity",0,.8]);let oe=new Rs(Me,we);oe.renderOrder=6,oe.frustumCulled=!1,i.add(oe),cn.them&&cn.them({S:i,night:n,low:e,rnd:de,o3:A,cT:N,box:J,em:ut,tex:Bs,mkc:vs,pick:Ni})}var[dn,pn]=pe.O,ts=1.45,Yl=8.2,[ji,Qi,Hn,oi]=pe.R,ad=7,ue=()=>(ad=ad*16807%2147483647)/2147483647,ei=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Fn=(i,t,e=!0)=>{let n=new Ti(i);return t&&(n.wrapS=n.wrapT=Vi),e&&(n.colorSpace=mn),n.anisotropy=8,n},Ir=pe.STYLE,zs=pe.SITE,ln=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a,o){let l=this.p.length/3;for(let h of[t,e,n,s])this.p.push(...h);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(...o);this.u.push(...a),this.i.push(l,l+1,l+2,l,l+2,l+3)}ring(t,e,n,s=[1,1,1],r=12.8,a=8*ts,o){let l=0;t.forEach((h,c)=>{let f=t[(c+1)%t.length];l+=h[0]*f[1]-f[0]*h[1]}),l>0&&(t=[...t].reverse()),t.forEach((h,c)=>{let f=t[(c+1)%t.length],u=f[0]-h[0],g=f[1]-h[1],m=Math.hypot(u,g);if(m<.01)return;let S=Math.max(.25,Math.round(m/r*4)/4);if(this.quad([h[0],e,h[1]],[f[0],e,f[1]],[f[0],n,f[1]],[h[0],n,h[1]],[-g/m,0,u/m],[0,e/a,S,e/a,S,n/a,0,n/a],s),o){let _=this.c.length,d=y=>.5+.5*Math.min(1,y/22);[e,e,n,n].forEach((y,x)=>{for(let M=0;M<3;M++)this.c[_-12+x*3+M]*=d(y)})}})}cap(t,e,n=[1,1,1]){let s=0;t.forEach((a,o)=>{let l=t[(o+1)%t.length];s+=a[0]*l[1]-l[0]*a[1]}),s>0&&(t=[...t].reverse());let r=this.p.length/3;t.forEach(a=>{this.p.push(a[0],e,a[1]),this.n.push(0,1,0),this.c.push(...n),this.u.push(0,0)});for(let a=1;a<t.length-1;a++)this.i.push(r,r+a,r+a+1)}build(){let t=new Qe;return t.setAttribute("position",new be(this.p,3)),t.setAttribute("normal",new be(this.n,3)),t.setAttribute("uv",new be(this.u,2)),t.setAttribute("color",new be(this.c,3)),t.setIndex(this.i),t}},ai=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Rn=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e),o=n/2,l=s/2;return[[-o,l],[o,l],[o,-l],[-o,-l]].map(([h,c])=>[i+h*r-c*a,t+h*a+c*r])},Ie=i=>{let t=new se(i);return[t.r,t.g,t.b]},Cn=(i,t,e,n,s,r,a,o,l,h,c)=>{let f=Rn(e,n,s,r,a);i!==t&&l>24?(i.ring(f,o,23.2,h,void 0,void 0,1),i.ring(f,23.2,l,h)):i.ring(f,o,l,h),t.cap(f,l,c||h)},od=()=>{let i=new ln,t=[1,1,1],e=[.8,.8,.8];return i.quad([-.5,0,1],[.5,0,1],[.5,.42,1],[-.5,.42,1],[0,0,1],new Array(8).fill(0),t),i.quad([-.5,.42,1],[.5,.42,1],[.5,.42,0],[-.5,.42,0],[0,1,0],new Array(8).fill(0),e),i.quad([-.5,0,0],[-.5,0,1],[-.5,.42,1],[-.5,.42,0],[-1,0,0],new Array(8).fill(0),e),i.quad([.5,0,1],[.5,0,0],[.5,.42,0],[.5,.42,1],[1,0,0],new Array(8).fill(0),e),i.build()};function Ih([i,t,e,n],s,r){let h=M=>{let E=ei(512*M,512*M);return E[1].scale(M,M),E},c=r?1:2,[f,u]=h(2),[g,m]=h(c),[S,_]=h(c),[d,y]=h(c);u.fillStyle=i,u.fillRect(0,0,512,512),m.fillStyle="#00e800",m.fillRect(0,0,512,512),_.fillStyle="#2b1905",_.fillRect(0,0,512,512),y.fillStyle="#05070d",y.fillRect(0,0,512,512);let x=(M,E,v,p)=>{let w=u.createLinearGradient(M,E,M+v,E+p);w.addColorStop(0,e),w.addColorStop(.45,"#86a3b5"),w.addColorStop(.52,e),w.addColorStop(1,"#222d35"),u.fillStyle=w,u.fillRect(M,E,v,p),u.fillStyle="rgba(255,255,255,.65)",u.fillRect(M+v/2-.7,E,1.4,p),m.fillStyle="#002400",m.fillRect(M,E,v,p);let D=ue();_.fillStyle=D<.78?["#ffd98c","#ffc25a","#ffeec4","#ffcf78"][D*40%4|0]:"#2a1a08",_.fillRect(M,E,v,p),ue()<.4&&(y.fillStyle=["#d9a65c","#ffd592","#a87a3c","#c7d3dc"][ue()*4|0],y.fillRect(M,E,v,p))};for(let M=0;M<8;M++)for(let E=0;E<4;E++){let v=E*128,p=M*64;if(E===1&&(u.fillStyle=t,u.fillRect(v,p,60,64)),E===3&&(u.fillStyle=t,u.fillRect(v+116,p,12,64)),s&&E%2?x(v+4,p+6,54,56):x(v+14,p+15,34,36),u.fillStyle="rgba(22,28,34,.72)",u.fillRect(v+60,p+9,56,55),x(v+64,p+13,48,42),u.fillStyle=s?"rgba(190,220,235,.75)":n,u.fillRect(v+57,p+44,62,14),!s){u.fillStyle="rgba(60,70,78,.4)";for(let w=0;w<14;w++)u.fillRect(v+59+w*4.4,p+47,1.3,9)}_.fillStyle="rgba(96,56,14,.75)",_.fillRect(v+57,p+44,62,14),y.fillStyle="rgba(8,10,16,.8)",y.fillRect(v+57,p+44,62,14),E%2===0&&(u.fillStyle=t,u.fillRect(v,p,5,64)),u.fillStyle="rgba(255,255,255,.6)",u.fillRect(v,p,128,3),u.fillStyle="rgba(0,0,0,.26)",u.fillRect(v,p+3,128,3)}return{map:Fn(f,1),rough:Fn(g,1,!1),lit:Fn(S,1),dim:Fn(d,1)}}var Rh=pe.FIN;function ld(i){let t=new ln,e=new ln,n=[],s=i.f*ts,r=Ir[i.z],a=Ie(r[0]),o=Ie(r[1]),l=Ie(i.z==="zen"?"#dcd9d2":r[4]),h=Ie(r[4]),c=Ie("#b9b6ae"),f=Ie("#d8cdba"),u=[1,1,1],g=i.b.length>1;return i.b.forEach((m,S)=>{let _=(m[0]+m[2])/2-dn,d=(m[1]+m[3])/2-pn,y=m[2]-m[0],x=m[3]-m[1],M=Math.atan2(x,y),E=m[4]||Yl+1.5,v=Math.hypot(y,x)+(m[4]?-.1*S:g?Yl*.8:0),p=Math.cos(M),w=Math.sin(M),D=s-(S%2?2*ts:0);Cn(t,e,_,d,M,v,E-2.9*Math.min(1,E/9.7),0,D,u,c),Cn(e,e,_,d,M,v+.1,E-2.8*Math.min(1,E/9.7),D,D+.9,l,c);let A=Math.max(2,Math.round(v/8.5)),N=v/A;for(let O=0;O<A;O++){let P=(O+.5)*N-v/2,B=D+((O+S)%2?1.2:3.4),H=_+p*P,J=d+w*P,k=N*.62;Cn(t,e,H,J,M,k,E,0,B-1.1,u,c);{let j=Math.max(1,Math.round(k/12.8*4));for(let X of[-1,1])for(let q=0;q<j;q++){let ot=((q+.6875)/j-.5)*k*X,rt=X*E/2,xt=H+p*ot-w*rt,Z=J+w*ot+p*rt;for(let ut=4*ts;ut<B-2;ut+=ts)n.push(xt,ut+ts*.2,Z,M,X,k/j*.5)}}if(Cn(e,e,H,J,M,k+.5,E+.5,B-1.1,B,l,c),O%2===0&&Cn(e,e,H,J,M,k*.45,3,B,B+2.6,a,c),Rh[i.z]&&O%2===0)for(let j of[-1,1])Cn(e,e,H+p*j*k/2,J+w*j*k/2,M,.55,E+1.2,3,B+(Rh[i.z]>1?3:.6),i.z==="zen"&&O%4===0?h:o,c);Rh[i.z]>1&&Cn(e,e,H,J,M,k+.6,E+1.2,B+3,B+3.6,l,Ie("#8b8680"))}for(let O of[-1,1])Cn(e,e,_+p*O*v/2,d+w*O*v/2,M,.7,2.6,0,D+1.6,i.z==="zen"?h:o,c);Cn(e,e,_,d,M,v+2.4,E+2.5,0,2.7,f,Ie("#a9b48f")),Cn(e,e,_,d,M,v+3,E+3.1,2.7,3.1,l,Ie("#9aa87f"))}),[t.build(),e.build(),s,n]}var Ch={river:1,silk:1},ks=(i,t=!0,e=6)=>{let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let a=u=>t?i[(u+s)%s]:i[Math.max(0,Math.min(s-1,u))],o=a(r-1),l=a(r),h=a(r+1),c=a(r+2),f=.32;for(let u=0;u<e;u++){let g=u/e,m=g*g,S=m*g;n.push([0,1].map(_=>(2*S-3*m+1)*l[_]+(S-2*m+g)*(h[_]-o[_])*f+(-2*S+3*m)*h[_]+(S-m)*(c[_]-l[_])*f))}}return t||n.push(i[s-1]),n},Qx=["roughness","metalness","roughnessMap","normalMap","envMapIntensity"],bn=(i,t)=>{if(!i)return new pa(t);let e={...t};return Qx.forEach(n=>delete e[n]),new fn(e)};function t1(i){let t=new ln,e=new ln,n=new ln,s=new ln,r=Ie("#f4f2ea"),a=1.75,o=5,l=a*o,h=["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"].map(Ie),c=(g,m)=>{let S=m.includes("H\u1EA3i \xC2u"),_=S||m.includes("S1")||m.includes("CCTP"),d=Math.atan2(g[1][1]-g[0][1],g[1][0]-g[0][0]),y=Math.hypot(g[1][0]-g[0][0],g[1][1]-g[0][1]),x=Math.hypot(g[3][0]-g[0][0],g[3][1]-g[0][1]),M=(g[0][0]+g[2][0])/2,E=(g[0][1]+g[2][1])/2,v=Math.cos(d),p=Math.sin(d),w=(X,q)=>[M+X*v-q*p,E+X*p+q*v],D=["#1f5f4c","#2f9a5b","#54b04f","#a4cf3f","#f4b62c"],A=(X,q)=>{let ot=y/2-X,rt=x/2-X,xt=[],Z=i?3:5;return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([ut,Ct,Et])=>{for(let ct=0;ct<=Z;ct++){let Xt=(Et+ct/Z)*Math.PI/2;xt.push(w(ut*(ot-q)+Math.cos(Xt)*q,Ct*(rt-q)+Math.sin(Xt)*q))}}),xt},N=A(0,3),O=A(1.1,2.2),P=(X,q,ot,rt,xt,Z,ut,Ct,Et)=>Cn(X,X,w(q,ot)[0],w(q,ot)[1],d,rt,xt,Z,ut,Ct,Et||Ct),B=(X,q,ot,rt,xt,Z,ut)=>X.cap(Rn(...w(q,ot),d,rt,xt),Z,ut);for(let X=0;X<o;X++){let q=X*a;X&&t.cap(N,q+.1,r),e.ring(O,q,q+a,[1,1,1]),t.ring(N,q+(X?.05:0),q+.9,Ie(D[X])),t.ring(N,q+.9,q+1.02,r)}let H=(X,q)=>{for(let rt=0;rt<X;rt++){let xt=(rt+.5)/X-.5;q(xt*(y-6),x/2,0),q(xt*(y-6),-x/2,0)}let ot=Math.max(2,Math.round(X*x/y));for(let rt=0;rt<ot;rt++){let xt=(rt+.5)/ot-.5;q(y/2,xt*(x-6),1),q(-y/2,xt*(x-6),1)}};H(Math.round(y/4.2),(X,q)=>{let ot=(rt,xt)=>rt-Math.sign(rt)*(Math.abs(Math.abs(rt)-xt)<.01?.35:0);P(t,ot(X,y/2),ot(q,x/2),.5,.5,0,l,r)});for(let X=1;X<o;X++)H(Math.round(y/(i?4.4:2.3)),(q,ot,rt)=>{if(ue()<.3)return;let xt=rt?[q-Math.sign(q)*.95,ot]:[q,ot-Math.sign(ot)*.95];P(s,xt[0],xt[1],rt?1:1.7,rt?1.7:1,X*a+.55,X*a+1.45,h[ue()*6|0])});t.ring(N,l,l+.55,Ie(D[4])),t.cap(A(.25,2.8),l+.3,Ie(_?"#8fcf78":"#d9d5ca"));let J=(X,q,ot)=>Array.from({length:i?14:22},(rt,xt)=>w(X+Math.cos(xt/(i?14:22)*6.283)*ot,q+Math.sin(xt/(i?14:22)*6.283)*ot)),k=(X,q)=>{for(let ot=0;ot<o;ot++){let rt=J(X,q,4.6),xt=ot*a;t.ring(rt,xt,xt+.95,Ie(D[ot])),e.ring(J(X,q,3.9),xt+.95,xt+a,[1,1,1]),t.cap(rt,xt+.5,r)}t.ring(J(X,q,4.6),l,l+.7,Ie(D[4])),t.cap(J(X,q,4.6),l+.35,Ie("#cfc9bb")),t.ring(J(X,q,1.5),l+.35,l+.9,r),t.cap(J(X,q,1.5),l+.9,Ie("#8f958f"))};if(_?S&&[-1,1].forEach(X=>k(X*(y/2-1.5),-x/2+1.5)):k(y/2-1.5,-x/2+1.5),_){let X=(ot,rt,xt)=>{B(t,-1,ot,xt,3.3,l+.36,Ie("#5fae4b"));for(let Z=0;Z<=rt;Z++)B(t,-1-xt/2+Z*xt/rt,ot,.2,3.1,l+.42,r);for(let Z=0;Z<rt;Z++)!S&&ue()<.55&&P(s,-1-xt/2+(Z+.5)*xt/rt,ot,.95,1.9,l+.42,l+1.2,h[ue()*6|0])},q=Math.round((y-7)/1.5);[-x/2+2.4,-x*.14,x*.14,x/2-2.4].forEach((ot,rt)=>X(ot,rt%3?q-3:q,(rt%3?q-3:q)*1.5)),P(t,y/2-2.2,1,2.6,x*.42,l+.3,l+2.6,r,Ie("#7fa7cf"))}else{let X=y*.62,q=x*.46,ot=-y*.06,rt=-x*.1,xt=i?8:14,Z=q/2;P(t,ot,rt,X,q,l+.3,l+1.9,r),n.cap(Rn(...w(ot,rt),d,X*.86,q*.6),l+1.95,[.35,.85,.95]);for(let ut=0;ut<xt;ut++){let Ct=Math.PI*ut/xt,Et=Math.PI*(ut+1)/xt,ct=(z,et)=>{let yt=w(ot+et*X/2,rt+Math.cos(z)*Z);return[yt[0],l+1.9+Math.sin(z)*Z*.62,yt[1]]},Xt=(Ct+Et)/2,Q=[-p*Math.cos(Xt),Math.sin(Xt),v*Math.cos(Xt)];n.quad(ct(Ct,-1),ct(Ct,1),ct(Et,1),ct(Et,-1),Q,new Array(8).fill(0),ut%2?[.42,.8,.84]:[.33,.7,.76])}for(let ut of[-1,1]){let Ct=[];for(let ct=0;ct<=xt;ct++){let Xt=Math.PI*ct/xt,Q=w(ot+ut*X/2,rt+Math.cos(Xt)*Z);Ct.push([Q[0],l+1.9+Math.sin(Xt)*Z*.62,Q[1]])}let Et=w(ot+ut*X/2,rt);for(let ct=0;ct<xt;ct++)n.quad([Et[0],l+1.9,Et[1]],Ct[ct],Ct[ct+1],Ct[ct+1],[ut*v,0,ut*p],new Array(8).fill(0),[.5,.8,.84])}for(let ut=0;ut<=7;ut++){let Ct=ot+(ut/7-.5)*X;for(let Et=0;Et<xt;Et++){let ct=Math.PI*Et/xt,Xt=Math.PI*(Et+1)/xt,Q=(z,et)=>{let yt=w(Ct+et,rt+Math.cos(z)*(Z+.12));return[yt[0],l+1.95+Math.sin(z)*(Z+.12)*.62,yt[1]]};t.quad(Q(ct,-.16),Q(ct,.16),Q(Xt,.16),Q(Xt,-.16),[0,1,0],new Array(8).fill(0),r)}}B(t,ot-1,x*.32,y*.72,x*.24,l+.36,Ie("#62a84a")),[["#e8503a",-.3],["#ffd23f",-.12],["#3fa3d8",.08],["#f58fae",.24]].forEach(([ut,Ct])=>{P(t,Ct*y,x*.32,1.5,1.5,l+.4,l+1.5,Ie(ut))}),P(t,y*.36,x*.28,y*.14,x*.26,l+.3,l+2,r)}let j=_?[-y/2+2,x/2-.4]:[-y/2+3.2,x/2-.2];P(t,j[0],j[1],.5,.5,l,l+2,Ie("#d8dbe0")),f.push([...w(...j),l+4.4,d])},f=[],u=[];return{add:c,night:u,build(){let g=bn(i,{vertexColors:!0,roughness:.75,side:an}),m=bn(i,{color:3095101,roughness:.9,side:an,emissive:16768926,emissiveIntensity:0}),S=bn(i,{vertexColors:!0,roughness:.12,metalness:.25,side:an,emissive:3126985,emissiveIntensity:0}),_=bn(i,{vertexColors:!0,roughness:.35}),[d,y]=ei(128,128);y.fillStyle="#1463c8",y.beginPath(),y.roundRect(2,2,124,124,22),y.fill(),y.lineWidth=7,y.strokeStyle="#fff",y.stroke(),y.fillStyle="#fff",y.font="800 92px Arial, sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("P",66,69);let x=new kn({map:Fn(d),transparent:!0,side:an,toneMapped:!1});u.push([m,"emissiveIntensity",0,.8],[S,"emissiveIntensity",0,.55]);let M=[[t,g],[e,m],[n,S],[s,_]].map(([E,v])=>{let p=new ye(E.build(),v);return p.castShadow=E!==e,p.receiveShadow=!0,p});for(let[E,v,p,w]of f)for(let D of[0,Math.PI]){let A=new ye(new jn(5,5),x);x.side=0,A.position.set(E,p,v),A.rotation.y=-w+D,M.push(A)}return M}}}async function cd(i,t,e,n,s){let r=e.env,a=r.water.map(([I,U,K])=>[I,ks(U),(K||[]).map(_t=>ks(_t))]),o=r.roads.map(([I,U])=>[I,ks(U,!1)]).sort((I,U)=>I[0]-U[0]),l=ks(r.hw,!1),h=[],c=Math.round(Math.min(n?2048:4096,Math.sqrt((n?338e4:135e5)*Hn/oi))),f=c/Hn,u=Math.round(oi*f),[g,m]=ei(c,u),S=I=>(I-ji)*f,_=I=>(I-Qi)*f,d=(I,U,K)=>{I.beginPath(),U.forEach((_t,bt)=>I[bt?"lineTo":"moveTo"](S(_t[0]),_(_t[1]))),K&&I.closePath()},y=(I,U,K,_t,bt,wt)=>{for(let Qt=0;Qt<U;Qt++)I.globalAlpha=_t*(.4+ue()*.6),I.fillStyle=K[ue()*K.length|0],I.beginPath(),I.ellipse(ue()*c,ue()*u,(bt+ue()*(wt-bt))*f,(bt+ue()*(wt-bt))*f*.6,ue()*3,0,7),I.fill();I.globalAlpha=1};m.fillStyle="#71864f",m.fillRect(0,0,c,u),y(m,900,["#5f7745","#84925f","#9c9a70","#53703f","#8b9163"],.16,5,26),y(m,7e3,["#4c6638","#8b9a64","#5c7642"],.28,.4,1.6),m.lineJoin=m.lineCap="round";let x=(I,U)=>{d(m,I,1),m.fillStyle=U,m.fill()};r.lots.forEach(I=>{x(I,"#8f9c70"),d(m,I,1),m.strokeStyle="#d6cfbf",m.lineWidth=2.2*f,m.stroke()});let M={g:m,k:f,X:S,Y:_,path:d,fill:x,spline:ks,rect:Rn,E:r,D:e,rnd:ue,low:n};pe.nen&&pe.nen(M);let E={river:["#8c9a68",5,"#7c8f58"],lagoon:["#f6ead0",24,"#c9c08f"],canal:["#f6ead0",6,"#c9c08f"],pearl:["#d9dcc4",2.4,"#8fa46a"],silk:["#93a873",3,"#7d9460"],wave:["#f3e2bd",3.5,"#e8d6ae"]};a.forEach(([I,U,K])=>[U,...K].forEach((_t,bt)=>{d(m,_t,1);let wt=E[I]||["#f6ead0",11,"#c9c08f"];bt&&(m.fillStyle=I==="lagoon"?"#efe3c6":"#7d9a58",m.fill()),m.strokeStyle=wt[2],m.lineWidth=(wt[1]+3)*f,m.stroke(),m.strokeStyle=wt[0],m.lineWidth=wt[1]*f,m.stroke(),m.strokeStyle="rgba(120,150,130,.55)",m.lineWidth=2*f,m.stroke()})),r.house.forEach(I=>{d(m,Rn(I[0],I[1],I[4]*Math.PI/180,I[2]+2.6,I[3]+3.4),1),m.fillStyle="#c4bdab",m.fill()}),r.house.forEach(I=>{d(m,Rn(I[0],I[1],I[4]*Math.PI/180,I[2]+1.2,I[3]+1.8),1),m.fillStyle="#7d9460",m.fill()});let v=Object.fromEntries(e.t.map(I=>[I.k,I.c])),p=I=>I.reduce((U,K)=>[U[0]+v[K][0]/I.length,U[1]+v[K][1]/I.length],[0,0]);pe.cl.forEach((I,U)=>{let[K,_t]=p(I),bt=U%2?-.6:.55;d(m,Rn(K,_t,bt,26,20),1),m.fillStyle="#789c57",m.fill()});let D=r.nk;D.forEach(I=>{d(m,Rn(I[1],I[2],I[5]*Math.PI/180,I[3]+6,I[4]+6),1),m.strokeStyle=m.fillStyle="#789c57",m.lineWidth=3*f,m.stroke(),m.fill()}),m.strokeStyle="#ece3d0",m.lineWidth=1.5*f,D.forEach((I,U)=>D.map((K,_t)=>[Math.hypot(K[1]-I[1],K[2]-I[2]),_t]).filter(K=>K[1]!==U&&D[K[1]][7]===I[7]&&K[0]<34).sort((K,_t)=>K[0]-_t[0]).slice(0,2).forEach(([K,_t])=>{let bt=D[_t],wt=U%2?.16:-.16;m.beginPath(),m.moveTo(S(I[1]),_(I[2])),m.quadraticCurveTo(S((I[1]+bt[1])/2+(bt[2]-I[2])*wt),_((I[2]+bt[2])/2-(bt[1]-I[1])*wt),S(bt[1]),_(bt[2])),m.stroke()}));let A=(I,U,K,_t)=>{d(m,I),m.strokeStyle=K,m.lineWidth=U*f,m.setLineDash(_t?_t.map(bt=>bt*f):[]),m.lineCap=_t?"butt":"round",m.stroke(),m.setLineDash([])};o.forEach(([I,U])=>A(U,I+3.6,"#d3ccbc")),A(l,21,"#9aa07f"),o.forEach(([I,U])=>A(U,I,"#62676b")),o.forEach(([I,U])=>{I>=7?(A(U,1.5,"#6b8449"),A(U,I*.55,"rgba(0,0,0,0)")):I>=4&&A(U,.35,"#eceae2",[2.4,2.8])}),A(l,17,"#74797c"),A(l,15.6,"#63686c"),A(l,1.4,"#b9bdb8"),[-3.9,3.9,-7,7].forEach(I=>{let U=l.map((K,_t)=>{let bt=l[Math.max(0,_t-1)],wt=l[Math.min(l.length-1,_t+1)],Qt=Math.hypot(wt[0]-bt[0],wt[1]-bt[1]);return[K[0]-(wt[1]-bt[1])/Qt*I,K[1]+(wt[0]-bt[0])/Qt*I]});A(U,.35,"#eceae2",Math.abs(I)<5?[4,5]:null)}),pe.nen2&&pe.nen2(M),m.shadowColor="rgba(20,28,24,.75)",m.shadowBlur=5*f,m.fillStyle="#8d8877",e.t.forEach(I=>I.b.forEach(U=>{d(m,Rn((U[0]+U[2])/2,(U[1]+U[3])/2,Math.atan2(U[3]-U[1],U[2]-U[0]),Math.hypot(U[2]-U[0],U[3]-U[1])+(U[4]?4:9),U[4]?U[4]+4:Yl+5),1),m.fill()})),m.shadowBlur=0,m.shadowColor="transparent";let N=ks(zs,!0,5);m.globalCompositeOperation="destination-in",m.shadowColor="#000",m.shadowBlur=16*f,d(m,N,1),m.fillStyle="#000",m.fill(),m.shadowBlur=0,m.shadowColor="transparent",m.globalCompositeOperation="source-over";let O=1024,P=O/Hn,[B,H]=ei(O,Math.round(oi*P)),J=(I,U,K,_t)=>{H.beginPath(),I.forEach((bt,wt)=>H[wt?"lineTo":"moveTo"]((bt[0]-ji)*P,(bt[1]-Qi)*P)),H.strokeStyle=K,H.lineWidth=U*P,H.shadowColor="#ff9a3c",H.shadowBlur=_t*P,H.stroke()};H.fillStyle="#000",H.fillRect(0,0,O,B.height),H.lineCap="round",o.forEach(([I,U])=>J(U,I*.7,I>6?"#b8732c":"#6e4218",14)),J(l,12,"#b0702f",18),D.forEach(I=>{let U=/pool|pond|yoga|splash|jap/.test(I[0]);H.fillStyle=H.shadowColor=U?"#1f8fa8":"#7a5a2a",H.shadowBlur=5*P,H.beginPath(),H.arc((I[1]-ji)*P,(I[2]-Qi)*P,Math.min(I[3],I[4])*.5*P,0,7),H.fill()}),pe.dem&&pe.dem({n:H,nk:P,RX:ji,RY:Qi,E:r});let k=bn(n,{map:Fn(g),roughness:.95,transparent:!0,emissive:16777215,emissiveMap:Fn(B),emissiveIntensity:0});h.push([k,"emissiveIntensity",0,.62]);let j=new ye(new jn(Hn,oi),k);j.rotation.x=-Math.PI/2,j.position.set(ji+Hn/2-dn,0,Qi+oi/2-pn),j.receiveShadow=!0,i.add(j),await s(),await rd(i,e,n,h,l,o,ai,zs,s),await s();let[X,q]=ei(256,256),ot=q.createImageData(256,256),rt=(I,U)=>{let K=0;for(let[_t,bt,wt,Qt]of[[2,3,1,0],[5,-2,.7,1],[-3,7,.5,2],[9,5,.35,3],[-11,8,.25,4],[6,-14,.2,5]])K+=wt*Math.sin((_t*I+bt*U)/256*Math.PI*2+Qt);return K},xt=new Float64Array(65536),Z=(I,U)=>xt[(U&255)*256+(I&255)];for(let I=0;I<65536;I++)xt[I]=rt(I&255,I>>8);for(let I=0;I<256;I++)for(let U=0;U<256;U++){let K=Z(U-1,I)-Z(U+1,I),_t=Z(U,I-1)-Z(U,I+1),bt=(I*256+U)*4;ot.data[bt]=128+K*150,ot.data[bt+1]=128+_t*150,ot.data[bt+2]=235,ot.data[bt+3]=255}q.putImageData(ot,0,0);let ut=Fn(X,1,!1);ut.repeat.set(1/75,1/75);let[Ct,Et]=ei(1024,Math.round(1024*oi/Hn)),ct=1024/Hn,Xt={lake:["#1d6480","#2f8696","#8fc4bd"],canal:["#246f83","#38909a","#8fc4bd"],sanho:["#25727a","#3b9190","#93c6b8"],river:["#3a6f66","#517f6f","#87a88d"],lagoon:["#1787a3","#2fadba","#a4ddd6"],pearl:["#237e97","#3f9fae","#9ad3cc"],silk:["#33808c","#4f9c9e","#a2cdbd"],wave:["#27b6cf","#5fd0dc","#d5f3f0"]};a.forEach(([I,U])=>{let K=()=>{Et.beginPath(),U.forEach((bt,wt)=>Et[wt?"lineTo":"moveTo"]((bt[0]-ji)*ct,(bt[1]-Qi)*ct)),Et.closePath()};Et.save(),Et.lineJoin="round",K(),Et.fillStyle=Xt[I][0],Et.lineWidth=4,Et.strokeStyle=Xt[I][2],Et.stroke(),Et.fill(),Et.clip();let _t=I==="lagoon"?34:18;for(let bt=0;bt<9;bt++)Et.globalAlpha=.16,Et.strokeStyle=Xt[I][bt<5?1:2],Et.lineWidth=_t*(1-bt/9.5)*2*ct,K(),Et.stroke();Et.restore()});let Q=Fn(Ct);Q.repeat.set(1/Hn,1/oi),Q.offset.set((dn-ji)/Hn,1-(pn-Qi)/oi);let z=I=>{let U=bn(n,{color:I,map:Q,roughness:.1,metalness:.1,normalMap:ut,envMapIntensity:1});return n||U.normalScale.set(.13,.13),U},et=z(16777215);et.emissive=new se(11561612),h.push(...n?[]:[[et,"envMapIntensity",.9,2.4]],[et,"emissiveIntensity",0,.05]),a.forEach(([,I,U])=>{let K=(wt,Qt)=>(Qt.forEach((Dt,re)=>wt[re?"lineTo":"moveTo"](Dt[0]-dn,-(Dt[1]-pn))),wt),_t=K(new gr,I);_t.holes=U.map(wt=>K(new Cs,wt));let bt=new ye(new ua(_t),et);bt.rotation.x=-Math.PI/2,bt.position.y=.22,bt.receiveShadow=!0,i.add(bt)}),await s();let[yt,gt]=ei(Hn,oi);gt.fillStyle="#fff",gt.strokeStyle="#fff";let kt=(I,U)=>{gt.beginPath(),I.forEach((K,_t)=>gt[_t?"lineTo":"moveTo"](K[0]-ji,K[1]-Qi)),U&&gt.closePath()};gt.fillRect(0,0,Hn,oi),gt.globalCompositeOperation="destination-out",kt(N,1),gt.fill(),gt.globalCompositeOperation="source-over",gt.lineWidth=8,gt.stroke(),a.forEach(([,I,U])=>{kt(I,1),gt.fill(),U.forEach(K=>{gt.globalCompositeOperation="destination-out",kt(K,1),gt.fill(),gt.globalCompositeOperation="source-over",gt.lineWidth=3,gt.stroke()}),kt(I,1),gt.lineWidth=3,gt.stroke()}),o.forEach(([I,U])=>{kt(U),gt.lineWidth=I+2.2,gt.stroke()}),kt(l),gt.lineWidth=21,gt.stroke(),e.t.forEach(I=>I.b.forEach(U=>{kt(Rn((U[0]+U[2])/2,(U[1]+U[3])/2,Math.atan2(U[3]-U[1],U[2]-U[0]),Math.hypot(U[2]-U[0],U[3]-U[1])+(U[4]?7:14),U[4]?U[4]+7:Yl+8),1),gt.fill()})),r.bl.forEach(I=>{kt(I[3],1),gt.fill(),gt.lineWidth=4,gt.stroke()}),r.house.forEach(I=>{kt(Rn(I[0],I[1],I[4]*Math.PI/180,I[2]+1.6,I[3]+1.6),1),gt.fill()}),D.forEach(I=>{kt(Rn(I[1],I[2],I[5]*Math.PI/180,I[3]+4.5,I[4]+4.5),1),gt.fill()}),pe.chiem&&pe.chiem({op:kt,o:gt,rect:Rn,E:r});let Vt=gt.getImageData(0,0,Hn,oi).data,ce=(I,U)=>{if(!ai(zs,I,U))return!1;let K=Math.round(I-ji),_t=Math.round(U-Qi);return K<0||_t<0||K>=Hn||_t>=oi||Vt[(_t*Hn+K)*4+3]<60};await s();let jt=(I,U,K)=>{let _t=I.attributes.position,bt=new se(U),wt=new se(K||U),Qt=[];I.computeBoundingBox();let Dt=I.boundingBox.min.y,re=I.boundingBox.max.y;for(let te=0;te<_t.count;te++){let ie=bt.clone().lerp(wt,(_t.getY(te)-Dt)/(re-Dt||1));Qt.push(ie.r,ie.g,ie.b)}return I.setAttribute("color",new be(Qt,3)),I.index?I.toNonIndexed():I},ve=n?0:1,Me=(I,U,K,_t)=>{let bt=new Xi(I,ve),wt=bt.attributes.position;for(let Qt=0;Qt<wt.count;Qt++){let Dt=Math.sin(wt.getX(Qt)*9+wt.getZ(Qt)*7)*.09+1;wt.setXYZ(Qt,wt.getX(Qt)*Dt+U,wt.getY(Qt)*.85*Dt+K,wt.getZ(Qt)*Dt+_t)}return jt(bt,"#1d351c","#6c8a45")},we=ys(n?[jt(new gn(.12,.2,1.3,3,1,!0).translate(0,.6,0),"#6b5540"),Me(1.5,0,2,0)]:[jt(new gn(.12,.2,1.3,5).translate(0,.6,0),"#6b5540"),Me(1.15,0,2.2,0),Me(.85,.7,1.75,.35),Me(.8,-.55,1.8,-.5)]);we.computeVertexNormals();let oe=[];for(let I=0;I<7;I++){let U=I/7*6.283,K=Math.cos(U),_t=Math.sin(U),bt=new Qe,wt=.28;bt.setAttribute("position",new be([0,3.9,0,K*1.1-_t*wt,4.15,_t*1.1+K*wt,K*1.1+_t*wt,4.15,_t*1.1-K*wt,K*1.1-_t*wt,4.15,_t*1.1+K*wt,K*2,3.3,_t*2,K*1.1+_t*wt,4.15,_t*1.1-K*wt],3)),bt.setAttribute("uv",new be(new Array(12).fill(0),2)),bt.computeVertexNormals(),oe.push(jt(bt,"#3a6330","#7f9d50"))}let dt=ys([jt(new gn(.11,.19,4,5).translate(0,2,0),"#8a745a"),...oe]),L=[],Ot=[],Tt=(I,U,K)=>{ce(I,U)&&L.push([I,U,K])},Ft=(I,U,K,_t)=>{let bt=0;for(let wt=1;wt<I.length;wt++){let Qt=I[wt-1],Dt=I[wt],re=Math.hypot(Dt[0]-Qt[0],Dt[1]-Qt[1]);if(re)for(bt+=re;bt>=K;bt-=K){let te=1-(bt-K)/re,ie=-(Dt[1]-Qt[1])/re,ae=(Dt[0]-Qt[0])/re;_t(Qt[0]+(Dt[0]-Qt[0])*te+ie*U,Qt[1]+(Dt[1]-Qt[1])*te+ae*U,Math.atan2(Dt[1]-Qt[1],Dt[0]-Qt[0]))}}},ht=n?1.7:1;o.forEach(([I,U])=>[-1,1].forEach(K=>Ft(U,K*(I/2+2.7),5.4*ht,(_t,bt)=>Tt(_t+ue()-.5,bt+ue()-.5,.95+ue()*.55)))),Ft(l,13,6*ht,(I,U)=>Tt(I,U,1.1+ue()*.5)),Ft(l,-13,6*ht,(I,U)=>Tt(I,U,1.1+ue()*.5)),a.forEach(([I,U])=>{let K=[...U,U[0]];[-1,1].forEach(_t=>Ft(K,_t*(I==="canal"?5:I==="lagoon"?9:6),8.5*ht,(bt,wt)=>{ce(bt,wt)&&(Ch[I]?L:Ot).push([bt,wt,.95+ue()*.5])}))});let $t=(I,U)=>{let K=I.map(te=>te[0]),_t=I.map(te=>te[1]),bt=Math.min(...K),wt=Math.max(...K),Qt=Math.min(..._t),Dt=Math.max(..._t),re=(wt-bt)*(Dt-Qt)*U/ht;for(let te=0;te<re;te++){let ie=bt+ue()*(wt-bt),ae=Qt+ue()*(Dt-Qt);ai(I,ie,ae)&&Tt(ie,ae,.8+ue()*.7)}};r.lots.forEach(I=>$t(I,.017)),r.uni&&$t(r.uni,.03),r.house.forEach(I=>{ue()<.7/ht&&Tt(I[0]+(ue()-.5)*7,I[1]+(ue()-.5)*7,.5+ue()*.35)});let pt=[];pe.cay({add:Tt,scat:$t,inP:ai,rnd:ue,low:n,tp:L,pp:Ot,free:ce,along:Ft,roads:o,E:r});let Mt=new rn,C=new se,b=(I,U,K,_t)=>{let bt=new Tn(I,U,K.length);return K.forEach((wt,Qt)=>{_t(wt,Qt,bt),Mt.updateMatrix(),bt.setMatrixAt(Qt,Mt.matrix)}),bt.castShadow=!0,bt.receiveShadow=!n,i.add(bt),bt},$=new fn({vertexColors:!0,side:an}),vt=new fn({vertexColors:!0}),mt=(I,U,K)=>{Mt.position.set(I[0]-dn,0,I[1]-pn),Mt.rotation.set(0,ue()*6.28,0),Mt.scale.setScalar(I[2]*1.25),K.setColorAt(U,C.setHSL(.17+ue()*.13,.16+ue()*.26,.62+ue()*.32))},Pt=Zf(D,ln,dn,pn,n);Pt.meshes.forEach(I=>i.add(I)),h.push(...Pt.night),Pt.palms.forEach(([I,U,K])=>{(!n||ue()<.6)&&Ot.push([I+dn,U+pn,K])}),b(we,vt,L,mt),b(dt,$,Ot,mt),await s();let St=new ln,nt=Rn(0,0,0,1,1),it=Ie("#f1e9dc");St.ring(nt,0,.62,it);let Nt=Rn(0,0,0,1.12,1.16),Ht=Ie("#ffffff");[[0,1],[1,2],[2,3],[3,0]].forEach(([I,U])=>{let K=Nt[I],_t=Nt[U],bt=[[-.22,0],[.22,0],[.22,0],[-.22,0]],wt=bt[U],Qt=bt[I],Dt=_t[0]-K[0],re=_t[1]-K[1],te=Math.hypot(Dt,re),ie=[-re/te*.6,.8,Dt/te*.6];St.quad([K[0],.6,K[1]],[_t[0],.6,_t[1]],[wt[0],1,wt[1]],[Qt[0],1,Qt[1]],ie,[0,0,0,0,0,0,0,0],[.999,.999,.999])});let F=St.build(),ft=["#9aa3aa","#8b949c","#a9a59d","#b98a72","#7f8a94"],At=new ln;At.ring(nt,0,.62,it);let Ut=F.clone();Ut.setIndex([...F.index.array].slice(24));let Bt=new fn({vertexColors:!0,side:an}),qt=(I,U,K)=>{Mt.position.set(I[0]-dn,0,I[1]-pn),Mt.rotation.set(0,-I[4]*Math.PI/180,0),Mt.scale.set(I[2],5.4*(I[5]||1),I[3]),K.setColorAt(U,C.set(K.userData.r?I[5]?["#b0674c","#a35a44","#8b949c","#c0b7a8"][ue()*4|0]:ft[(I[0]/90+I[1]/120|0)%5]:"#ffffff").multiplyScalar(.92+ue()*.14))};if(r.house.length){let I=[...r.house,...pt],U=new Tn(At.build(),Bt,I.length),K=new Tn(Ut,Bt,I.length);K.userData.r=1;for(let _t of[U,K])I.forEach((bt,wt)=>{qt(bt,wt,_t),Mt.updateMatrix(),_t.setMatrixAt(wt,Mt.matrix)}),_t.castShadow=!0,_t.receiveShadow=!n,i.add(_t)}await s();let fe=Ih(["#f3efe6","#cfc8ba","#4f6473","#f3efe6"]),R=new ln,G=new ln,Y=new ln,lt=[1,1,1],Rt=I=>I.map(U=>[U[0]-dn,U[1]-pn]),Yt=(I,U)=>{let K=I.reduce((_t,bt)=>[_t[0]+bt[0]/I.length,_t[1]+bt[1]/I.length],[0,0]);return I.map(_t=>{let bt=Math.hypot(_t[0]-K[0],_t[1]-K[1]);return[K[0]+(_t[0]-K[0])*(1-U/bt),K[1]+(_t[1]-K[1])*(1-U/bt)]})},Ae=[],me=t1(n);r.bl.forEach(([I,U,K,_t,bt=-.72])=>{let wt=Rt(_t),Qt=K*ts*1.15;if(U==="school"||U==="uni"){let Dt=U==="uni"?Ie("#b9bcbb"):[Ie("#e07b3a"),Ie("#4a7fb5"),Ie("#d9d4c8")][I.length%3],re=wt.reduce((te,ie)=>[te[0]+ie[0]/4,te[1]+ie[1]/4],[0,0]);if(wt.forEach((te,ie)=>{if(ie===3&&U==="school")return;let ae=wt[(ie+1)%4],Xe=ae[0]-te[0],nn=ae[1]-te[1],zn=Math.hypot(Xe,nn),De=Math.atan2(nn,Xe),en=(te[0]+ae[0])/2,Pn=(te[1]+ae[1])/2,We=Math.hypot(re[0]-en,re[1]-Pn),sn=Math.min(6.5,zn*.3);Cn(R,G,en+(re[0]-en)/We*3.6,Pn+(re[1]-Pn)/We*3.6,De,zn-5,sn,0,Qt,lt,Dt)}),I==="VinUni"){let te=Ie("#f7f3ea"),ie=Ie("#cfd0cb");[[17,0,11],[13,11,15],[9.5,15,23],[7,23,29],[4.6,29,34]].forEach(([ae,Xe,nn])=>{Cn(ae>9?R:G,G,re[0],re[1],.5,ae,ae,Xe,nn,ae>9?lt:te,ie),Cn(G,G,re[0],re[1],.5,ae+.8,ae+.8,nn-.5,nn,te,ie)}),Ae.push(["cone",re[0],39,re[1],2.2,10,"#f3ead6"],["cone",re[0],45.5,re[1],.7,5,"#e0b04a"])}}else if(U==="park")me.add(wt,I);else if(U==="office"){let Dt=(ie,ae,Xe)=>[ie[0]+(ae[0]-ie[0])*Xe,ie[1]+(ae[1]-ie[1])*Xe],re=[wt[0],Dt(wt[0],wt[1],.5),Dt(wt[3],wt[2],.5),wt[3]],te=[Dt(wt[0],wt[1],.56),wt[1],wt[2],Dt(wt[3],wt[2],.56)];[[re,Qt],[te,Qt*.8]].forEach(([ie,ae])=>{Y.ring(ie,0,ae,lt,12,12),G.cap(ie,ae,Ie("#8fa6b5")),Y.ring(Yt(ie,1.6),ae,ae+3.5,lt,12,12),G.cap(Yt(ie,1.6),ae+3.5,Ie("#b9cbd6"))})}else if(U==="mall")G.ring(wt,0,Qt*.72,Ie("#f6f3ec")),Y.ring(Yt(wt,2.5),Qt*.72,Qt,lt),G.cap(wt,Qt*.72,Ie("#dcd8cd")),G.cap(Yt(wt,2.5),Qt,Ie("#e9ecec")),Ae.push(["vault",(wt[0][0]+wt[2][0])/2,Qt,(wt[0][1]+wt[2][1])/2,50,12,bt]);else{if(U==="shop"||U==="med"){let Dt=wt,re=(ie,ae)=>[0,1].map(Xe=>(Dt[0][Xe]*(1-ie)+Dt[1][Xe]*ie)*(1-ae)+(Dt[3][Xe]*(1-ie)+Dt[2][Xe]*ie)*ae),te=Math.atan2(Dt[1][1]-Dt[0][1],Dt[1][0]-Dt[0][0]);for(let ie=0;ie<9;ie++){let ae=re(.16+ie%3*.34,.18+(ie/3|0)*.32),Xe=ie%4===1;Cn(G,G,ae[0],ae[1],te,6+ue()*5,4+ue()*3,Qt,Qt+(Xe?.5:1.8),Ie(Xe?"#7fb35a":"#e9e6de"),Ie(Xe?"#7fb35a":ie%3?"#4f86ad":"#f3f1ea"))}}R.ring(wt,0,Qt),G.cap(wt,Qt,Ie(U==="shop"?"#a9b0b3":"#d9d4c8"))}});let Ee=bn(n,{map:fe.map,roughnessMap:fe.rough,roughness:1,vertexColors:!0,emissive:16777215,emissiveMap:fe.dim,emissiveIntensity:0}),tn=bn(n,{vertexColors:!0,roughness:.8}),[On,He]=ei(128,128),hn=bn(n,{map:(()=>{for(let I=0;I<8;I++)for(let U=0;U<8;U++)He.fillStyle=["#3f78a6","#2f6592","#5590bb","#285a86"][ue()*4|0],He.fillRect(I*16,U*16,16,16),He.fillStyle="rgba(205,225,238,.5)",He.fillRect(I*16,U*16,16,2),He.fillRect(I*16,U*16,1.5,16);return Fn(On,1)})(),roughness:.1,metalness:.5,emissive:16777215,emissiveMap:(()=>{let[I,U]=ei(128,128);U.fillStyle="#0b1626",U.fillRect(0,0,128,128);for(let K=0;K<64;K++)ue()<.3&&(U.fillStyle=ue()<.7?"#ffcf86":"#cfe3ff",U.fillRect(K%8*16+2,(K>>3)*16+4,12,8));return Fn(I,1)})(),emissiveIntensity:0});h.push([Ee,"emissiveIntensity",0,1.2],[hn,"emissiveIntensity",0,.8]),[[R,Ee],[G,tn],[Y,hn]].forEach(([I,U])=>{let K=new ye(I.build(),U);K.castShadow=K.receiveShadow=!0,i.add(K)}),me.build().forEach(I=>i.add(I)),h.push(...me.night);let Bn=bn(n,{color:6737872,roughness:.12,metalness:.3,side:an});Ae.forEach(I=>{let U;I[0]==="cone"?(U=new ye(new ri(I[4],I[5],4),new fn({color:I[6]})),U.position.set(I[1],I[2],I[3]),U.rotation.y=.5+Math.PI/4):(U=new ye(new gn(1,1,1,18,1,!1,0,Math.PI),Bn),U.scale.set(I[5]*.35,I[4],I[5]/2),U.rotation.set(0,I[6],Math.PI/2,"YXZ"),U.position.set(I[1],I[2],I[3])),U.castShadow=!0,i.add(U)}),await s();let It=[];[...o.filter(I=>I[0]>=5),[16,l],[16,l]].forEach(([I,U])=>[-1,1].forEach(K=>Ft(U,K*I*.27,13,(_t,bt,wt)=>{ue()<.55&&ai(zs,_t,bt)&&It.push([_t,bt,wt])})));let Zt=ys([new gn(.71,.71,.5,4,1).rotateY(Math.PI/4).scale(1.6,1,.75).translate(0,.45,0),new gn(.5,.66,.42,4,1).rotateY(Math.PI/4).scale(1,1,.75).translate(-.1,.9,0)]);b(Zt,bn(n,{roughness:.4}),It,(I,U,K)=>{Mt.position.set(I[0]-dn,0,I[1]-pn),Mt.rotation.set(0,-I[2],0),Mt.scale.setScalar(1),K.setColorAt(U,C.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][ue()*6|0]))});{let I=pe.thuyen.map((U,K)=>[...U,K*1.7]);b(ys([new gn(.9,.5,.8,6).scale(2.2,1,1),new ri(1.5,5,3).scale(1,1,.12).translate(0,3,0)]),bn(n,{roughness:.5}),I,(U,K,_t)=>{Mt.position.set(U[0]-dn,.5,U[1]-pn),Mt.rotation.set(0,U[2],0),Mt.scale.setScalar(1.15),_t.setColorAt(K,C.set(["#ffffff","#ffd23f","#ff7f50","#ffffff"][K%4]))})}let ee=[];a.forEach(([I,U])=>{Ch[I]||I==="pearl"||(Ft([...U,U[0]],I==="lagoon"?5.5:3,I==="lagoon"?8:16,(K,_t)=>{!ai(U,K,_t)&&ai(zs,K,_t)&&ee.push([K,_t])}),Ft([...U,U[0]],I==="lagoon"?-5.5:-3,I==="lagoon"?8:16,(K,_t)=>{!ai(U,K,_t)&&ai(zs,K,_t)&&ee.push([K,_t])}))}),b(ys([jt(new ri(1.35,.9,8).translate(0,1.9,0),"#8a6a40","#c79f62"),jt(new gn(.09,.09,1.6,4).translate(0,.8,0),"#7a5f40")]),vt,ee,(I,U,K)=>{Mt.position.set(I[0]-dn,.15,I[1]-pn),Mt.rotation.set(0,ue()*6,0),Mt.scale.setScalar(.9+ue()*.35),K.setColorAt(U,C.set("#ffffff"))}),pe.rieng&&pe.rieng({S:i,water:a,mat:bn,low:n,night:h,Geo:ln,col:Ie,box:Cn,rect:Rn,tex:Fn,mkc:ei,rnd:ue,E:r,along:Ft,inst:b,spline:ks,vm:vt,o3:Mt,cT:C,free:ce,tree:we});let Re=[],Te=(I,U,K)=>ai(zs,I,U)&&Re.push(I-dn,K,U-pn);o.forEach(([I,U])=>Ft(U,I/2+1.4,n?13:8.5,(K,_t)=>Te(K,_t,3.2))),[-10,10].forEach(I=>Ft(l,I,13,(U,K)=>Te(U,K,4))),a.forEach(([I,U])=>{Ch[I]||[-7,7].forEach(K=>Ft([...U,U[0]],K,I==="lagoon"?7:10,(_t,bt)=>{ai(U,_t,bt)||Te(_t,bt,1.6)}))}),Pt.lamps.forEach(([I,U,K])=>Re.push(I,K,U));let[Pe,Fe]=ei(64,64),ze=Fe.createRadialGradient(32,32,0,32,32,32);[[0,"rgba(255,244,214,1)"],[.14,"rgba(255,214,140,.9)"],[.4,"rgba(255,160,60,.28)"],[1,"rgba(255,140,40,0)"]].forEach(I=>ze.addColorStop(...I)),Fe.fillStyle=ze,Fe.fillRect(0,0,64,64);let In=new Qe;In.setAttribute("position",new be(Re,3));let Ms=new hs({map:Fn(Pe),size:n?40:30,transparent:!0,opacity:0,depthWrite:!1,blending:Ri,fog:!1}),Ue=new Rs(In,Ms);Ue.renderOrder=6,Ue.frustumCulled=!1,i.add(Ue),h.push([Ms,"opacity",0,.85]),await s();let Ye=(I,U)=>{let[K,_t]=ei(2048,1024),bt=_t.createLinearGradient(0,0,0,1024);I.forEach(([re,te])=>bt.addColorStop(re,te)),_t.fillStyle=bt,_t.fillRect(0,0,2048,1024);let wt=(re,te,ie,ae,Xe,nn)=>{for(let zn of[re,re-2048,re+2048]){if(zn+ie<0||zn-ie>2048)continue;_t.save(),_t.translate(zn,te),_t.scale(1,ae);let De=_t.createRadialGradient(0,0,0,0,0,ie);De.addColorStop(0,`rgba(${Xe},${nn})`),De.addColorStop(1,`rgba(${Xe},0)`),_t.fillStyle=De,_t.fillRect(-ie,-ie,2*ie,2*ie),_t.restore()}};if(((re,te,ie,ae)=>wt(re,te,ie,.7,U?"255,244,214":"255,170,90",ae))(600,U?380:505,420,U?.5:.45),U)for(let re=0;re<44;re++){let te=ue()*2048,ie=395+ue()*88,ae=.35+(490-ie)/130;for(let Xe=0;Xe<16;Xe++){let nn=ue()-.5;wt(te+nn*150*ae,ie-(1-nn*nn*4)*ue()*26*ae,(9+ue()*17)*ae,.75,"255,255,255",.3)}wt(te,ie+5*ae,62*ae,.16,"150,172,196",.22)}else for(let re=0;re<70;re++){let te=ue()*2048,ie=300+ue()*190;for(let ae=0;ae<7;ae++)wt(te+(ue()-.5)*260,ie+(ue()-.5)*16,60+ue()*90,.13,["120,130,175","170,140,160","90,105,155","210,160,140"][ue()*4|0],.1)}let Dt=Fn(K);return Dt.wrapS=Vi,Dt},$e=new fa(4200,32,24),T=new ye($e,new kn({map:Ye([[0,"#1f66b4"],[.34,"#3f8fd6"],[.43,"#7fbbea"],[.485,"#d6e8f2"],[.5,"#f3ead8"],[1,"#b9c7a6"]],1),side:_n,fog:!1,toneMapped:!1,depthWrite:!1})),V=new ye($e,new kn({map:Ye([[0,"#0a1230"],[.25,"#14234c"],[.4,"#16254e"],[.455,"#243566"],[.482,"#4d5682"],[.499,"#bd8870"],[.506,"#46506f"],[1,"#141d38"]]),side:_n,fog:!1,toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}));T.renderOrder=-2,V.renderOrder=-1,i.add(T,V),h.push([V.material,"opacity",0,1]);let at=new os;at.add(new ye($e,T.material));let tt=new wr(t),st=tt.fromScene(at,0,1,9e3).texture,Gt=new os,ne=new kn({map:V.material.map,side:_n});Gt.add(new ye($e,ne));let Wt=tt.fromScene(Gt,0,1,9e3).texture;tt.dispose(),i.environment=st;let[Jt,he]=ei(128,128),ge=he.createRadialGradient(64,64,0,64,64,64);return[[0,"rgba(255,190,80,.95)"],[.45,"rgba(255,170,60,.5)"],[1,"rgba(255,150,40,0)"]].forEach(I=>ge.addColorStop(...I)),he.fillStyle=ge,he.fillRect(0,0,128,128),{night:h,halo:Fn(Jt),e1:st,e2:Wt,water:ut,trees:L.length+Ot.length}}var le=i=>document.querySelector(i),Zl=i=>[...document.querySelectorAll(i)],ni=(i,t=1)=>i.toFixed(t).replace(".",","),Je=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Pr=pe.TYPES,e1=Object.keys(Pr).filter(i=>i!=="a"),hd=i=>{let t=i.filter(n=>n.th).length,e=i.length-t;return[e||!t?e+" t\xF2a":"",t?t+" khu th\u1EA5p t\u1EA7ng":""].filter(Boolean).join(" v\xE0 ")},Oa=()=>new Promise(i=>setTimeout(i)),Ui=matchMedia("(prefers-reduced-motion: reduce)").matches,Lt={type:"a",lo:null,hi:null,view:!1,sel:null,dusk:null},Ve,Be=null;fetch("data.json").then(i=>{if(!i.ok)throw 0;return i.json()}).then(async i=>{Ve=i,Ve.by=Object.fromEntries(Ve.t.map(s=>[s.k,s])),i1(),Gs();try{Be=await r1(),le("#stage").classList.add("ready"),Be.sync()}catch{le("#stage").classList.add("nogl"),le("#stage-msg").textContent="Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 3D. B\u1ED9 l\u1ECDc v\xE0 danh s\xE1ch t\xF2a b\xEAn d\u01B0\u1EDBi v\u1EABn d\xF9ng b\xECnh th\u01B0\u1EDDng."}let t=new URLSearchParams(location.search),e=t.get("toa"),n=t.get("goc");e&&Ve.by[e]&&Jl(e,!0),n&&Be&&Be.view(n)}).catch(()=>{le("#stage-msg").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3. Anh/Ch\u1ECB th\u1EED t\u1EA3i l\u1EA1i trang, ho\u1EB7c xem b\u1EA3ng gi\xE1 theo t\xF2a b\xEAn d\u01B0\u1EDBi."});var Vs=i=>i.p[Lt.type],Wn=()=>Lt.lo!=null||Lt.hi!=null||Lt.view,$l=()=>Lt.dusk??Wn(),fd=i=>(Lt.lo==null||i>=Lt.lo)&&(Lt.hi==null||i<=Lt.hi),dd=i=>i[1]==="k"?(Lt.lo==null||i[4]>=Lt.lo)&&(Lt.hi==null||i[3]<=Lt.hi):fd(i[0]),pd=i=>{let t=Vs(i);return(!!t||Lt.lo==null&&Lt.hi==null&&(!i.th||Lt.type==="a"))&&(!t||dd(t))&&(!Lt.view||i.vr===2)},n1=i=>i.l.filter(([t,e])=>(Lt.type==="a"||String(e)===Lt.type)&&fd(t)).length,ud=i=>ni(i,i%1?1:0),es=i=>i?i[1]==="k"?(i[3]===i[4]?"":ud(i[3])+"\u2013")+ud(i[4])+" t\u1EF7":(i[1]==="o"?"":"\u2248")+ni(i[0])+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1";function Ph(){let i=Lt.lo,t=Lt.hi,e=n=>ni(n,n%1?1:0);return i==null&&t==null?"":i==null?`d\u01B0\u1EDBi ${e(t)} t\u1EF7`:t==null?`t\u1EEB ${e(i)} t\u1EF7`:`${e(i)}\u2013${e(t)} t\u1EF7`}function i1(){let i=le("#amdlg");le("#amx").onclick=()=>i.close(),i.addEventListener("click",s=>{s.target===i&&i.close()}),i.addEventListener("click",s=>{performance.now()-gd<450&&(s.stopPropagation(),s.preventDefault())},!0),le("#amprev").onclick=()=>Dr(Lr-1),le("#amnext").onclick=()=>Dr(Lr+1),le("#amsee").onclick=()=>{i.close(),le("#stage").scrollIntoView({block:"center",behavior:Ui?"auto":"smooth"}),Lt.amk=Lr,Be.mode("am"),Be.see(Lr)},Zl("[data-type]").forEach(s=>s.onclick=()=>{Lt.type=s.dataset.type,Gs()}),Zl("[data-r]").forEach(s=>s.onclick=()=>{let r=s.getAttribute("aria-pressed")==="true",[a,o]=s.dataset.r.split("-");Lt.lo=r||!a?null:+a,Lt.hi=r||!o?null:+o,le("#lo").value=Lt.lo??"",le("#hi").value=Lt.hi??"",Gs()});let t=s=>{let r=parseFloat(String(s).replace(",","."));return r>0?r:null},e=()=>{Lt.lo=t(le("#lo").value),Lt.hi=t(le("#hi").value),Lt.lo!=null&&Lt.hi!=null&&Lt.lo>Lt.hi&&([Lt.lo,Lt.hi]=[Lt.hi,Lt.lo]),Gs()},n;["lo","hi"].forEach(s=>le("#"+s).oninput=()=>{clearTimeout(n),n=setTimeout(e,350)}),le("#fview").onchange=s=>{Lt.view=s.target.checked,Gs()},le("#reset").onclick=()=>{Lt.type="a",Lt.lo=Lt.hi=Lt.dusk=null,Lt.view=!1,le("#lo").value=le("#hi").value="",le("#fview").checked=!1,Gs(),Be&&Be.home()},document.addEventListener("click",s=>{let r=s.target.closest("[data-am]");if(r){Dr(+r.dataset.am);return}let a=s.target.closest("[data-toa]");if(a){le("#amdlg").open&&le("#amdlg").close(),s.preventDefault(),Jl(a.dataset.toa,!0),a.closest(".belowmap")&&le("#ban-do").scrollIntoView({behavior:Ui?"auto":"smooth"});return}let o=s.target.closest("[data-goc]");if(o&&Be){Be.view(o.dataset.goc,o.dataset.tu);let f=le("#stage").getBoundingClientRect();(f.top<0||f.bottom>innerHeight)&&le("#stage").scrollIntoView({block:"center",behavior:Ui?"auto":"smooth"});return}let l=s.target.closest("[data-settype]");if(l){Lt.type=l.dataset.settype,Gs();return}let h=s.target.closest("[data-xe]");if(h){Dr(+h.dataset.xe);return}let c=s.target.closest("[data-ask]");if(c){let f=document.querySelector('[name="ghi-chu"]');f&&(f.value="Quan t\xE2m "+(Ve.by[c.dataset.ask].th?"":"t\xF2a ")+Ve.by[c.dataset.ask].n+(Ph()?", t\u1EA7m ti\u1EC1n "+Ph():"")+(Lt.type!=="a"?", "+Pr[Lt.type]:""))}s.target.closest("#pclose")&&(Lt.sel=null,Lh(),Be&&Be.sync(),matchMedia("(max-width: 1000px)").matches&&le("#stage").scrollIntoView({block:"center",behavior:Ui?"auto":"smooth"}))}),le("#mini").onclick=()=>le("#panel").scrollIntoView({behavior:Ui?"auto":"smooth",block:"start"})}function Gs(){Zl("[data-type]").forEach(a=>a.setAttribute("aria-pressed",a.dataset.type===Lt.type)),Zl("[data-r]").forEach(a=>{let[o,l]=a.dataset.r.split("-");a.setAttribute("aria-pressed",(o?+o:null)===Lt.lo&&(l?+l:null)===Lt.hi)});let i=a=>{let o=Vs(a);return o?o[1]==="k"?o[3]:o[0]:99},t=Ve.t.filter(pd).sort((a,o)=>i(a)-i(o)),e=Wn(),n=Ph();e&&(Lt.nk||Lt.am)&&Be&&Be.mode("apt");let s=Ve.t.filter(a=>a.p[Lt.type]||Lt.type==="a");le("#count").innerHTML=e?`<b>${pe.khu2?hd(t):t.length+"/"+Ve.t.length+" t\xF2a"}</b> ph\xF9 h\u1EE3p: ${[n&&pe.gia+" "+Pr[Lt.type]+" "+n,Lt.view&&"h\u01B0\u1EDBng nh\xECn \u0111\u1EB9p"].filter(Boolean).join(", ")}`:`<b>${hd(pe.khu2?s:Ve.t)}</b>, \u0111ang xem ${pe.gia} ${Pr[Lt.type]}`;let r="";if(n&&t.length<8){let a=e1.filter(o=>o!==Lt.type).map(o=>[o,Ve.t.filter(l=>l.p[o]&&dd(l.p[o])&&(!Lt.view||l.vr===2)).length]).filter(o=>o[1]);a.length?r=(t.length?"Mu\u1ED1n th\xEAm l\u1EF1a ch\u1ECDn? ":`Kh\xF4ng ${pe.dv} n\xE0o c\xF3 ${pe.gia} ${Pr[Lt.type]} ${n}. `)+`V\u1EDBi t\u1EA7m n\xE0y, th\u1EED xem: ${a.map(([o,l])=>`<button type="button" class="lk" data-settype="${o}">${Pr[o]} (${l} ${pe.dv})</button>`).join(" ")}`:t.length||(r="Ch\u01B0a c\xF3 t\xF2a n\xE0o kh\u1EDBp. Anh/Ch\u1ECB n\u1EDBi kho\u1EA3ng gi\xE1 ho\u1EB7c b\u1ECF l\u1ECDc h\u01B0\u1EDBng nh\xECn.")}le("#hint").innerHTML=r,le("#hint").hidden=!r,le("#list").innerHTML=e?t.map(a=>{let o=Vs(a),l=n?n1(a):0;return`<li><button type="button" data-toa="${a.k}"><b>${Je(a.n)}</b><span class="lp">${es(o)}</span><small>${Je(Ve.z[a.z].e||Ve.z[a.z].n)}${n?` \xB7 ${a.l.length?l+" tin rao trong t\u1EA7m":o&&o[1]==="k"?"kho\u1EA3ng tham kh\u1EA3o":"ch\u01B0a c\xF3 tin ri\xEAng"}`:""}</small></button></li>`}).join(""):"",le("#listbox").hidden=!e||!t.length,Lh(),Be&&Be.sync()}function Jl(i,t){Lt.sel=i,Lh(),Be&&(Be.sync(),t&&Be.fly(i))}function Lh(){let i=le("#panel"),t=Ve.by[Lt.sel],e=le("#mini");if(e.hidden=!t,i.parentNode.classList.toggle("co-toa",!!t),!t){i.innerHTML=le("#ptpl").innerHTML;return}let n=Ve.z[t.z],s=Vs(t);e.innerHTML=`<b>${Je(t.n)}</b> ${es(s)} <span>Xem \u01B0u, nh\u01B0\u1EE3c \u0111i\u1EC3m \u2193</span>`;let r=pe.chung(n),a=(g,m)=>{let S=t.p[g];return S?S[1]==="k"?`<tr${g===Lt.type?' class="on"':""}><th>${m}</th><td><b>${es(S)}</b></td><td><small>${Je(S[5]||"kho\u1EA3ng tham kh\u1EA3o")}</small></td></tr>`:`<tr${g===Lt.type?' class="on"':""}><th>${m}</th><td><b>${es(S)}</b></td><td>${ni(S[3])===ni(S[4])?ni(S[3]):ni(S[3])+"\u2013"+ni(S[4])} t\u1EF7<small>${S[1]==="o"?S[2]+" tin c\u1EE7a t\xF2a":S[2]+" tin "+r}</small></td></tr>`:`<tr><th>${m}</th><td colspan="2">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</td></tr>`},o=(g,m)=>{let S=t.p[g];return S?`<tr${g===Lt.type?' class="on"':""}><th>${m}</th><td colspan="2"><b>${es(S)}</b><small>${Je(S[5]||"")}</small></td></tr>`:""},l=g=>"<ul>"+g.map(m=>`<li>${Je(m)}</li>`).join("")+"</ul>",h=g=>Math.max(1,Math.round(g*75/1e3/20*60)),c=Object.entries(t.w).sort((g,m)=>g[1]-m[1]).map(([g,m])=>`<li><span>${g}</span><b>${m<=15?`${m} ph\xFAt \u0111i b\u1ED9`:`${h(m)} ph\xFAt \u0111i xe`}</b></li>`).join(""),f=t.p.a&&t.p.a[1]==="o",u=Ve.am.map((g,m)=>[m,g.xe&&!g.cho?md(t,g):1e9]).sort((g,m)=>g[1]-m[1])[0];i.innerHTML=`<div class="ph1"><div><p class="eyebrow">${Je(n.e||n.n)}</p><h2>${Je(t.n)}</h2></div><button type="button" id="pclose" aria-label="\u0110\xF3ng">\xD7</button></div>
  <p class="pmeta">${t.mo?Je(t.mo):`${t.f} t\u1EA7ng${t.u?` \xB7 ${t.u.toLocaleString("vi-VN")} c\u0103n`:""}`} \xB7 ${Je(n.h)}</p>
  ${t.ap?`<p class="warn">${Je(typeof t.ap=="string"?t.ap:"V\u1ECB tr\xED t\xF2a n\xE0y tr\xEAn b\u1EA3n \u0111\u1ED3 l\xE0 g\u1EA7n \u0111\xFAng: t\xE0i li\u1EC7u em c\xF3 ch\u1EC9 r\xF5 l\xF4 \u0111\u1EA5t, ch\u01B0a r\xF5 t\xF2a n\xE0o \u0111\u1EE9ng tr\u01B0\u1EDBc, t\xF2a n\xE0o \u0111\u1EE9ng sau.")}</p>`:""}
  ${t.th?`<table class="ptab ptk"><caption>Kho\u1EA3ng ${pe.gia}</caption><tbody>${pe.HANGTT.map(g=>o(...g)).join("")}</tbody></table>`:`<table class="ptab"><caption>${t.p.a&&t.p.a[1]==="k"?"M\u1EE9c gi\xE1 d\u1EF1 ki\u1EBFn":"Gi\xE1 rao trung b\xECnh"}</caption><tbody>${pe.HANG.map(g=>a(...g)).join("")}</tbody></table>`}
  ${n.gia?`<p class="warn">${Je(n.gia)}</p>`:f||t.th?"":t.p.a?`<p class="warn">D\u1EA5u \u2248: t\xF2a n\xE0y qu\xE1 \xEDt tin rao n\xEAn d\xF9ng s\u1ED1 c\u1EE7a ${r}.</p>`:'<p class="warn">Ch\u1EE7 \u0111\u1EA7u t\u01B0 ch\u01B0a c\xF4ng b\u1ED1 t\xEAn t\xF2a n\xE0y n\xEAn em ch\u01B0a g\u1EAFn gi\xE1.</p>'}
  <h3>${t.th?"V\u1ECB tr\xED":"H\u01B0\u1EDBng nh\xECn"} ${t.vr===2?'<span class="tag2">H\u01B0\u1EDBng \u0111\u1EB9p</span>':""}</h3><p>${Je(t.v)}${t.th?"":` <small>${t.vs==="r"?"Theo ghi ch\xFA trong tin rao.":"Suy t\u1EEB v\u1ECB tr\xED tr\xEAn b\u1EA3n \u0111\u1ED3, ch\u01B0a ki\u1EC3m t\u1EA1i c\u0103n."}</small>`}</p>
  ${t.eco?`<p class="eco">${pe.chuEco} <button type="button" class="lk" data-goc="ecopark" data-tu="${t.k}">Xem th\u1EED h\u01B0\u1EDBng n\xE0y v\u1EC1 \u0111\xEAm</button></p>`:""}
  <h3>V\xEC sao c\xF3 gi\xE1 n\xE0y</h3><p>${Je(n.why)}</p>
  <div class="pc"><div class="pro"><h3>\u01AFu \u0111i\u1EC3m</h3>${l(n.pro)}</div><div class="con"><h3>Nh\u01B0\u1EE3c \u0111i\u1EC3m</h3>${l(n.con)}</div></div>
  <h3>Ch\u1ED7 \u0111\u1EC3 \xF4 t\xF4</h3><p class="oto">${n.xe?Je(n.xe):`${n.ham?`<b>${n.ham} t\u1EA7ng h\u1EA7m.</b>`:"<b>Em ch\u01B0a c\xF3 t\xE0i li\u1EC7u ghi s\u1ED1 t\u1EA7ng h\u1EA7m.</b>"} Nh\xE0 \u0111\u1EC3 xe nhi\u1EC1u t\u1EA7ng g\u1EA7n nh\u1EA5t: <button type="button" class="lk" data-xe="${u[0]}">${Je(Ve.am[u[0]].n)}</button>, kho\u1EA3ng ${u[1]} ph\xFAt \u0111i b\u1ED9. ${n.ham===1?"Nh\xE0 c\xF3 \xF4 t\xF4 n\xEAn h\u1ECFi ban qu\u1EA3n l\xFD c\xF2n su\u1EA5t g\u1EEDi th\xE1ng kh\xF4ng, r\u1ED3i m\u1EDBi \u0111\u1EB7t c\u1ECDc.":"Su\u1EA5t g\u1EEDi th\xE1ng v\xE0 m\u1EE9c ph\xED c\u1EA7n h\u1ECFi ban qu\u1EA3n l\xFD t\u1EA1i th\u1EDDi \u0111i\u1EC3m mua."}${n.xeq?" "+Je(n.xeq):""}`}</p>
  <h3>C\u01B0 d\xE2n \u0111\u01B0\u1EE3c d\xF9ng</h3>${l(n.am)}
  <h3>\u0110i l\u1EA1i trong khu</h3><ul class="walk">${c}</ul><p class="tiny">\u01AF\u1EDBc t\xEDnh t\u1EEB b\u1EA3n \u0111\u1ED3: \u0111i b\u1ED9 4,5 km/gi\u1EDD, xe 20 km/gi\u1EDD, ch\u01B0a t\xEDnh th\u1EDDi gian ch\u1EDD thang m\xE1y v\xE0 g\u1EEDi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">H\u1ECFi c\u0103n ${t.th?"":"t\xF2a "}${Je(t.n)}</a>${n.u?`<a class="btn btn-ghost" href="${n.u}">Trang ${Je(n.n)}</a>`:""}</div>`,i.scrollTop=0}var md=(i,t)=>Math.max(1,Math.round(Math.hypot(i.c[0]-t.x,i.c[1]-t.y)*2.95*1.35/75)),s1=i=>Ve.t.map(t=>[t,md(t,i)]).sort((t,e)=>t[1]-e[1]).slice(0,4),Lr=0,gd=-999;function Dr(i){Lr=(i+Ve.am.length)%Ve.am.length;let t=Ve.am[Lr],e=le("#amdlg");le("#amimg").src=`ti/${t.k}.webp`,le("#amimg").alt=t.n,le("#amname").textContent=t.n,le("#amkind").textContent={c:"\u1EA2nh ch\u1EE5p",p:"\u1EA2nh ph\u1ED1i c\u1EA3nh",m:"\u1EA2nh minh h\u1ECDa",b:"H\xECnh d\u1EF1ng tr\xEAn b\u1EA3n \u0111\u1ED3 n\xE0y"}[t.l],le("#amtext").textContent=t.d,le("#amnear").innerHTML=s1(t).map(([n,s])=>`<button type="button" class="fc" data-toa="${n.k}">${Je(n.s||n.n)} <small>${s} ph\xFAt</small></button>`).join(""),le("#amsee").hidden=!Be,e.open||e.showModal(),e.scrollTop=0}async function r1(){let i=le("#stage"),t=le("#gl"),e=le("#labels"),n=le("#lines"),s=i.clientWidth<700||matchMedia("(pointer: coarse)").matches,r=new kl({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,s?1.75:2);r.setPixelRatio(a),r.toneMapping=ba,r.toneMappingExposure=1.06,r.shadowMap.enabled=!0,r.shadowMap.type=Ps,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let o=new os,l=new Ln(34,1,6,9500);o.fog=new Jr(14674150,1100,4700);let h=new _a(13624309,9212528,1),c=new va(16770751,3.6);c.position.set(-560,470,330),c.castShadow=!0;{let R=c.shadow.camera;[R.right,R.top]=pe.bong,R.left=-R.right,R.bottom=-R.top,R.near=50,R.far=1700,c.shadow.mapSize.setScalar(s?2048:4096),c.shadow.bias=-6e-4,c.shadow.normalBias=.9}o.add(h,c);let f=(R,G,Y=0)=>new W(R-dn,Y,G-pn);await Oa();let u=await cd(o,r,Ve,s,Oa),g={},m=[],S=[],_={},d=od(),y=new jn(1,1).rotateX(-Math.PI/2),x=new rn,M=new kn({color:14042437,side:2,transparent:!0,opacity:.9});for(let R of Ve.t){(!_[R.z]||R.th)&&await Oa();let G=_[R.z]||(_[R.z]=R.th?pe.matnha(R,s):Ih(Ir[R.z],R.z==="lop",s)),[Y,lt,Rt,Yt,Ae,me]=R.th?pe.khoinha(R,Ve,s):ld(R),Ee=bn(s,{map:G.map,roughnessMap:G.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:G.dim,emissiveIntensity:0}),tn=bn(s,{vertexColors:!0,roughness:.85,emissive:16755002,emissiveIntensity:0});[[Y,Ee],[lt,tn]].forEach(([It,Zt])=>{let ee=new ye(It,Zt);ee.castShadow=ee.receiveShadow=!0,ee.userData.k=R.k,o.add(ee),R.th||(m.push(ee),S.push(ee))});let On=null;if(R.th){let It=new ye(Ae,M);It.visible=!1,It.userData.k=R.k,o.add(It),m.push(It),On=new ye(me,M),On.visible=!1,o.add(On)}let He=bn(s,{color:Ir[R.z][3],vertexColors:!0,roughness:.8,emissive:16755002,emissiveIntensity:0});if(!s&&!R.th){let It=new Tn(d,He,Yt.length/6);for(let Zt=0;Zt<Yt.length;Zt+=6)x.position.set(Yt[Zt],Yt[Zt+1],Yt[Zt+2]),x.rotation.y=-Yt[Zt+3]+(Yt[Zt+4]<0?Math.PI:0),x.scale.set(Yt[Zt+5],ts,.95),x.updateMatrix(),It.setMatrixAt(Zt/6,x.matrix);It.receiveShadow=!0,o.add(It),S.push(It)}let hn=new ye(y,new kn({map:u.halo,transparent:!0,opacity:0,depthWrite:!1,blending:Ri,fog:!1}));hn.position.set(R.c[0]-dn,.9,R.c[1]-pn),hn.scale.set(78,1,78),hn.renderOrder=5,hn.visible=!1,o.add(hn);let Bn=document.createElement("button");Bn.type="button",Bn.className="gtag",Bn.tabIndex=-1,Bn.dataset.toa=R.k,e.appendChild(Bn),g[R.k]={t:R,m:Ee,top:tn,bm:He,bc:new se(Ir[R.z][3]),halo:hn,fx:G,e:Bn,vien:On,a:f(R.c[0],R.c[1],Rt+7),hy:Rt,cur:0,dim:0,w:0}}await Oa();let E=new ye(new ha(24,28,48),M);E.rotation.x=-Math.PI/2,E.visible=!1,o.add(E);let v=pe.marks(ti).map(([R,G,Y,lt=3,Rt=0])=>{let Yt=document.createElement("span");return Yt.className="mk",Yt.textContent=R,e.appendChild(Yt),{e:Yt,n:R,k:Rt,a:f(G,Y,lt)}}),p=Ve.am.map((R,G)=>{let Y=document.createElement("button");return Y.type="button",Y.className="am",Y.tabIndex=-1,Y.innerHTML=`<img src="ti/${R.k}-nho.webp" width="228" height="152" alt="" decoding="async"><span>${Je(R.n)}</span>`,Y.onclick=()=>Dr(G),e.appendChild(Y),{e:Y,q:R,a:f(R.x,R.y,R.h)}}),w=Ve.env.nk.filter(R=>R[6]).map(R=>{let G=document.createElement("span");return G.className="nk nk-"+({ten:"s",bad:"s",bas:"s",foot:"s",gym:"s",pool:"w",poolr:"w",pond:"w",splash:"w",jap:"g",yoga:"g",play:"k",gard:"g",lawn:"g",gazebo:"g",petal:"g",bbq:"k"}[R[0]]||"p"),G.textContent=R[6],e.appendChild(G),{e:G,z:pe.nkz[R[7]]||R[7],a:f(R[1],R[2],{light:13,clock:15,eiffel:13}[R[0]]||3.5)}}),D=Ve.am.map((R,G)=>({q:R,i:G})).filter(R=>R.q.xe).map(({q:R,i:G})=>{let Y=document.createElement("button");return Y.type="button",Y.className=R.cho?"xe cho":"xe",Y.tabIndex=-1,Y.innerHTML=`<b>P</b><span>${Je(R.n)}</span>`,Y.setAttribute("aria-label",R.n),Y.title=R.n,Y.onclick=()=>Dr(G),e.appendChild(Y),{e:Y,q:R,a:f(R.x,R.y,R.h)}}),A=new Wl(l,t);t.style.touchAction="pan-y",t.addEventListener("touchmove",R=>{R.touches.length>1&&R.cancelable&&R.preventDefault()},{passive:!1}),t.addEventListener("pointercancel",()=>{Ct=null,A.enableDamping=!1,A.update(),A.enableDamping=!Ui}),A.enableDamping=!Ui,A.dampingFactor=s?.09:.12,s&&(A.rotateSpeed=.75),A.maxPolarAngle=1.5,A.minPolarAngle=.12,A.minDistance=130,A.maxDistance=1900,A.enableZoom=!0,A.zoomSpeed=.9;let N=!1;t.addEventListener("pointerdown",()=>{N=!0}),i.addEventListener("pointerleave",R=>{R.pointerType==="mouse"&&(N=!1)}),t.addEventListener("wheel",R=>{!N&&!R.ctrlKey&&R.stopImmediatePropagation()},{capture:!0});let O=0,P=0,B=0,H=0,J=!0,k=0,j=null,X=0,q=()=>{let[R,G,Y]=pe.nha(P<700,P/B),lt=f(...G);return[lt.clone().add(new W(...Y).multiplyScalar(R)),lt]},ot=(R,G)=>{if(Ui){l.position.copy(R),A.target.copy(G),A.update(),J=!0;return}j={t0:performance.now(),a:l.position.clone(),b:R,c:A.target.clone(),d:G},J=!0},rt=()=>{let R=i.getBoundingClientRect();if(!R.width)return;let G=!P;P=R.width,B=R.height;let Y=innerWidth>1e3&&le(".qc-dock")?.getBoundingClientRect();if(H=Y&&Y.width?Math.max(0,R.right-Y.left+8):0,r.setSize(P,B,!1),l.aspect=P/B,l.updateProjectionMatrix(),G){let[lt,Rt]=q();l.position.copy(lt),A.target.copy(Rt),A.update()}J=!0};new ResizeObserver(rt).observe(i),rt(),A.addEventListener("change",()=>{J=!0;let R=A.target,[G,Y]=pe.gh;R.x=Math.max(-G,Math.min(G,R.x)),R.z=Math.max(-Y,Math.min(Y,R.z))}),A.addEventListener("start",()=>{j=null,dt=!1}),A.addEventListener("end",()=>{let R=jt[oe];R&&(Math.hypot(A.target.x-R.a.x,A.target.z-R.a.z)>R.r*1.7+20||l.position.distanceTo(A.target)>760)&&(oe=null,J=!0)}),s&&e.classList.add("touch");let xt=R=>{if(!s)return null;let G=t.getBoundingClientRect(),Y=R.clientX-G.left,lt=R.clientY-G.top,Rt=null;for(let Yt of $t)if(Yt.e.onclick||Yt.e.dataset.toa){let Ae=Yt.x-5,me=Yt.y-5;if(Y>=Ae&&Y<=Ae+Yt.w+10&&lt>=me&&lt<=me+Yt.h+10){let Ee=Math.hypot(Y-Yt.x-Yt.w/2,lt-Yt.y-Yt.h/2);(!Rt||Ee<Rt.d)&&(Rt={e:Yt.e,d:Ee})}}return Rt&&Rt.e},Z=new Ma,ut=new zt,Ct=null,Et=R=>{let G=t.getBoundingClientRect();ut.set((R.clientX-G.left)/G.width*2-1,-(R.clientY-G.top)/G.height*2+1),Z.setFromCamera(ut,l);let Y=Z.intersectObjects(m)[0];return Y&&Y.object.userData.k};t.addEventListener("pointerdown",R=>Ct=[R.clientX,R.clientY]),t.addEventListener("pointerup",R=>{if(Ct&&Math.hypot(R.clientX-Ct[0],R.clientY-Ct[1])<(s?10:6)){let G=xt(R);if(G){gd=performance.now(),G.click(),Ct=null;return}let Y=Et(R);Y&&Jl(Y,!1)}Ct=null}),t.addEventListener("pointermove",R=>{R.pointerType==="mouse"&&!R.buttons&&(t.style.cursor=Et(R)?"pointer":"grab")});let ct=R=>{let G=l.position.clone().sub(A.target).multiplyScalar(R),Y=G.length();G.setLength(Math.max(A.minDistance,Math.min(A.maxDistance,Y))),ot(A.target.clone().add(G),A.target.clone())};le("#zin").onclick=()=>ct(.7),le("#zout").onclick=()=>ct(1.4),le("#rot").onclick=()=>{let R=l.position.clone().sub(A.target).applyAxisAngle(new W(0,1,0),Math.PI/4);ot(A.target.clone().add(R),A.target.clone())},le("#sun").onclick=()=>{let R=!$l();Me=!1,Lt.dusk=R===Wn()?null:R,Be&&Be.sync()},le("#apt").onclick=()=>Be.mode("apt"),le("#amb").onclick=()=>{Lt.amk=null,Be.mode("am")},le("#nkb").onclick=()=>Be.mode("nk"),le("#home").onclick=()=>{oe=null,dt=!1,we();let[R,G]=q();ot(R,G)};let Xt=new se(14411240),Q=new se(1780560),z=new se(16768948),et=new se(10335487),yt=new se(14083829),gt=new se(7637172),kt=new se(16777215),Vt=new se(5988224),ce=new se(16767428),jt={};Object.values(g).forEach(R=>{(jt[R.t.z]||(jt[R.t.z]={z:R.t.z,L:[],a:new W})).L.push(R)}),Object.values(jt).forEach(R=>{R.L.forEach(Y=>R.a.add(Y.a)),R.a.divideScalar(R.L.length),R.r=Math.max(26,...R.L.map(Y=>Math.hypot(Y.a.x-R.a.x,Y.a.z-R.a.z)+(Y.t.r||12))),R.hy=Math.max(...R.L.map(Y=>Y.hy)),R.a.y=R.hy+7;let G=R.e=document.createElement("button");G.type="button",G.className="gz",G.tabIndex=-1,e.appendChild(G),G.onclick=()=>{if(R.L[0].t.th&&!Lt.nk){oe=R.z,Jl(R.L[0].t.k,!0);return}oe=R.z;let Y=ve(Lt.nk||Lt.am?1.15:.8).setLength(Lt.nk?Math.min(P<700?480:340,Math.max(150,R.r*(P<700?5.4:3.9))):P<700?600:500),lt=R.a.clone();lt.y=Lt.nk?0:20,ot(lt.clone().add(Y),lt)}});let ve=R=>{let G=l.position.clone().sub(A.target),Y=Math.hypot(G.x,G.z)||1;return G.y=Math.max(G.y,Y*R),G},Me=!1,we=()=>{Me&&(Me=!1,Lt.dusk=null,Be.sync())},oe=null,dt=!1,L=(R,G)=>R.flatMap(Y=>G.map(lt=>[lt,Y])).sort((Y,lt)=>Math.hypot(Y[0],Y[1]*1.2)-Math.hypot(lt[0],lt[1]*1.2)),Ot=[[0,6],[0,24],[0,42],[0,60]],Tt=L([-26,-14,-5,4,14,24,34],[0,-14,14,-26,26,-38,38]),Ft=L([6,28,50,72,94,116],[0,-40,40,-80,80]),ht=[];for(let R of[6,24,42,60,80,105,130])for(let G of[0,-35,35,-65,65,-95,95])ht.push([G,R]);for(let R of[-14,-36])for(let G of[-60,60,-95,95])ht.push([G,R]);ht.sort((R,G)=>Math.hypot(R[0],R[1])-Math.hypot(G[0],G[1]));for(let R of[-140,140,-185,185])for(let G of[0,30,60,-30])ht.push([R,G]);for(let R of[-16,-38,-60])for(let G of[0,30,-30,55,-55,80,-80,110,-110])ht.push([G,R]);let $t=[],pt=(R,G,Y,lt,Rt,Yt,Ae,me)=>{R.style.transform=`translate3d(${G.toFixed(1)}px,${Y.toFixed(1)}px,0)`,$t.push({e:R,x:G,y:Y,a:lt,dx:G-Rt,dy:Y-Yt,w:Ae,h:me})},Mt=(R,G)=>{R._v!==G&&(R._v=G,R.style.visibility=G?"visible":"hidden")},C=new W;function b(){for(let R of $t){C.copy(R.a).project(l),R.x=(C.x+1)/2*P+R.dx,R.y=(1-C.y)/2*B+R.dy;let G=C.z<1&&R.x>-R.w*.5&&R.x<P-R.w*.5&&R.y>(P<700?58:0)&&R.y<B-8;Mt(R.e,G),G&&(R.e.style.transform=`translate3d(${R.x.toFixed(1)}px,${R.y.toFixed(1)}px,0)`)}}let $=pe.land,vt=le(".mctl").offsetWidth+22;function mt(){$t.length=0;let R="",G=new W,Y=[[0,0,P<=700?P:vt,62]],lt=(It,Zt,ee,Re)=>Y.some(Te=>It<Te[2]&&ee>Te[0]&&Zt<Te[3]&&Re>Te[1])?!1:(Y.push([It,Zt,ee,Re]),!0),Rt=()=>{let It=P<700,Zt=It?40:58,ee=It?26:34,Re=It?76:96,Te=It?23:27,Pe=Lt.amk==null?p:[p[Lt.amk],...p.filter((Ue,Ye)=>Ye!==Lt.amk)],Fe=[];for(let Ue of Pe){if(Ue.on=!1,!Lt.am){Mt(Ue.e,!1);continue}G.copy(Ue.a).project(l);let Ye=(G.x+1)/2*P,$e=(1-G.y)/2*B;if(G.z>1||Ye<14||Ye>P-14||$e<60||$e>B-6){Mt(Ue.e,!1);continue}Fe.push([Ue,Ye,$e])}let ze=(Ue,Ye,$e,T)=>{let V=T===1?Re:T===2?ee:14,at=T===1?Zt+7:T===2?ee+6:7,tt=T===1?at+Te:T===2?at:14;return T===1&&(Ye<V/2||Ye>P-V/2||$e+Te>B)||T<3&&!$.includes(Ue.q.k)&&Fe.some(([st,Gt,ne])=>st!==Ue&&Gt>Ye-V/2-6&&Gt<Ye+V/2+6&&ne>$e-at-6&&ne<$e-at+tt+6)||!lt(Ye-V/2-2,$e-at-2,Ye+V/2+2,$e-at+tt+1)?!1:(Ue.on=!0,Ue.lv=T,Ue.e.dataset.lv=T,pt(Ue.e,Ye-V/2,$e-at,Ue.a,Ye,$e,V,tt),Mt(Ue.e,!0),!0)};Fe.filter(([Ue,Ye,$e])=>!ze(Ue,Ye,$e,1)).filter(([Ue,Ye,$e])=>!ze(Ue,Ye,$e,2)).forEach(([Ue,Ye,$e])=>[[0,0],[18,0],[-18,0],[0,18],[0,-18],[30,14],[-30,14]].some(([T,V])=>ze(Ue,Ye+T,$e+V,3))||Mt(Ue.e,!1))},Yt=[];for(let It of D){if(dt||Lt.am){Mt(It.e,!1);continue}It.ws||(It.ws=[0,1].map(Pe=>(It.e.classList.toggle("gon",!Pe),It.e.offsetWidth)),It.k=1),G.copy(It.a).project(l);let Zt=(G.x+1)/2*P,ee=(1-G.y)/2*B,Re=It.ws[0]/2+1,Te=G.z<1&&Zt>Re&&Zt<P-Re&&ee>84&&ee<B+4?[4,16,30].find(Pe=>lt(Zt-Re,ee-Pe-22,Zt+Re,ee-Pe)):0;Te?Yt.push([It,Zt,ee,Te,Y[Y.length-1]]):Mt(It.e,!1)}let Ae=P>=700||l.position.distanceTo(A.target)<620;for(let[It,Zt,ee,Re,Te]of Yt){let Pe=It.ws[1]/2+1,Fe=Ae&&Zt>Pe&&Zt<P-Pe&&!Y.some(ze=>ze!==Te&&Zt-Pe<ze[2]&&Zt+Pe>ze[0]&&ee-Re-22<ze[3]&&ee-Re>ze[1])?1:0;Fe&&(Te[0]=Zt-Pe,Te[2]=Zt+Pe),It.k!==Fe&&(It.k=Fe,It.e.classList.toggle("gon",!Fe)),pt(It.e,Zt-It.ws[Fe]/2,ee-Re-22,It.a,Zt,ee,It.ws[Fe],22),Mt(It.e,!0)}Lt.am&&Rt();let me=l.position.distanceTo(A.target)>(P<700?760:660),Ee=Object.values(g).filter(It=>It.on).length,tn=Object.values(jt);for(let It of tn)It.on=!1;let On=()=>{if(me)for(let It of tn.filter(Zt=>!Wn()||Zt.n).map(Zt=>(G.copy(Zt.a).project(l),Zt.sy=-G.y,Zt)).sort((Zt,ee)=>Zt.sy-ee.sy)){G.copy(It.a).project(l);let Zt=(G.x+1)/2*P,ee=(1-G.y)/2*B;if(G.z>1||Zt<0||Zt>P||ee<0||ee>B)continue;let Re=!1;for(let[Te,Pe]of ht){if(P<700&&Math.abs(Te)>130)continue;let Fe=Math.max(It.w/2+3,Math.min(P-It.w/2-3-H,Zt+Te));if(ee-Pe-It.h>1&&lt(Fe-It.w/2-3,ee-Pe-It.h-1,Fe+It.w/2+3,ee-Pe+1)&&(Re=!0,It.on=!0,pt(It.e,Fe-It.w/2,ee-Pe-It.h,It.a,Zt,ee,It.w,It.h),Pe>0&&(R+=`M${Fe.toFixed(1)} ${(ee-Pe).toFixed(1)}L${Zt.toFixed(1)} ${(ee+6).toFixed(1)}`)),Re)break}}},He=()=>{let It=w.filter(ee=>{let Re=!oe||ee.z===oe;return Re||Mt(ee.e,!1),Re}),Zt=l.position.distanceTo(A.target);for(let ee of It){let Re=!1;if(Lt.nk&&Zt<(P<700?560:640)){let Te=ee.w||(ee.w=ee.e.offsetWidth),Pe=19;G.copy(ee.a).project(l);let Fe=(G.x+1)/2*P,ze=(1-G.y)/2*B;if(G.z<1&&Fe>Te/2&&Fe<P-Te/2&&ze>60&&ze<B-4){for(let In of[4,16,28])if(lt(Fe-Te/2-1,ze-In-Pe,Fe+Te/2+1,ze-In)){Re=!0,pt(ee.e,Fe-Te/2,ze-In-Pe,ee.a,Fe,ze,Te,Pe);break}}}Mt(ee.e,Re)}},hn=!0;P<700&&hn&&On(),Lt.nk&&He();let Bn=Object.values(g).map(It=>(G.copy(It.a).project(l),{o:It,x:(G.x+1)/2*P,y:(1-G.y)/2*B,z:G.z,pr:(It.t.k===Lt.sel?100:0)+(It.on&&Wn()?10:0)+(It.t.z===oe?5:0)+(It.t.vr===2?.3:0)-G.z})).sort((It,Zt)=>Zt.pr-It.pr);for(let It of Bn){let{o:Zt}=It,ee=Zt.t.k===Lt.sel,Re=(me||Lt.nk||oe&&Zt.t.z!==oe&&!Wn())&&!ee,Te=(Re?Zt.wm:Zt.w)||60,Pe=ee?32:Re?16:21,Fe=!1,ze=0,In=0,Ms=!dt&&!(me&&!ee&&(!Wn()||Ee>12))&&!(Lt.am&&!ee)&&!(Lt.nk&&!ee&&(me||oe&&Zt.t.z!==oe))&&It.z<1&&It.x>Te/2&&It.x<P-Te/2&&It.y>40&&It.y<B+10;if(Zt.e.classList.toggle("nm",Re),Zt.e.classList.toggle("gt-cur",!me&&!Lt.nk&&Zt.t.z===oe),Ms&&!(Wn()&&!Zt.on&&!ee))for([In,ze]of Re?Tt:Zt.t.z===oe?Ft:Ot){let Ue=It.x+In;if(Ue>Te/2&&Ue<P-Te/2&&It.y-ze-Pe>1&&lt(Ue-Te/2-1,It.y-ze-Pe,Ue+Te/2+1,It.y-ze)){Fe=!0;break}}Mt(Zt.e,Fe),Fe&&(pt(Zt.e,It.x+In-Te/2,It.y-ze-Pe,Zt.a,It.x,It.y,Te,Pe),ze>0&&(R+=`M${(It.x+In).toFixed(1)} ${(It.y-ze-2).toFixed(1)}L${It.x.toFixed(1)} ${It.y.toFixed(1)}`))}P>=700&&hn&&On(),Lt.nk||He(),Lt.am||Rt();for(let It of tn)Mt(It.e,It.on);n.setAttribute("d",R);for(let It of v){if(dt?It.k!==dt:me&&!It.k||p.some(Pe=>Pe.on&&Pe.q.n.includes(It.n))){Mt(It.e,!1);continue}G.copy(It.a).project(l);let Zt=(G.x+1)/2*P,ee=(1-G.y)/2*B,Re=It.w||(It.w=It.e.offsetWidth),Te=G.z<1&&Zt>Re/2&&Zt<P-Re/2&&ee>20&&ee<B-10&&lt(Zt-Re/2,ee-9,Zt+Re/2,ee+9);Mt(It.e,Te),Te&&pt(It.e,Zt-Re/2,ee-9,It.a,Zt,ee,Re,18)}}function Pt(){let R=k;o.fog.color.copy(Xt).lerp(Q,R),c.color.copy(z).lerp(et,R),c.intensity=4.1-R*3.2,h.color.copy(yt).lerp(gt,R),h.intensity=s?1.75-R*.75:.8+R*.05,o.environmentIntensity=.55-R*.3,o.environment=R>.5?u.e2:u.e1;let G=!Wn();u.night.forEach(([Y,lt,Rt,Yt])=>{Y[lt]=Rt+(Yt-Rt)*R});for(let Y of Object.values(g)){let lt=Y.cur>.02,Rt=Y.t.k===Lt.sel;Y.m.emissiveMap=lt||G?Y.fx.lit:Y.fx.dim,Y.m.emissiveIntensity=lt?Math.max(R*.8,Y.cur*(.5+R*1.5)):R*(G?.8:.4),Y.top.emissiveIntensity=Y.cur*.3,Y.m.color.copy(kt).lerp(Vt,Y.dim),Rt&&!lt&&Y.m.color.copy(ce),Y.top.color.copy(Y.m.color),Y.bm.color.copy(Y.bc).multiply(Y.m.color),Y.bm.emissiveIntensity=lt?Y.cur*.3:0,Y.halo.visible=lt&&!Y.t.th,Y.halo.material.opacity=Y.cur*.85}}let St=!s&&!Ui,nt=0,it=!0,Nt=!1,Ht=0,F=0,ft=0,At=0,Ut=0,Bt=null,qt=!1;new IntersectionObserver(R=>{let G=R[R.length-1];it=G.isIntersecting,document.body.classList.toggle("xem-bd",G.intersectionRatio>.5)},{threshold:[0,.02,.5,.55]}).observe(i);function fe(R){if(requestAnimationFrame(fe),!it)return;let G=Math.min(.05,(R-X)/1e3||.016);if(X=R,j){let me=Math.min(1,(R-j.t0)/700),Ee=1-Math.pow(1-me,3);l.position.lerpVectors(j.a,j.b,Ee),A.target.lerpVectors(j.c,j.d,Ee),me>=1&&(j=null),J=!0}A.update();let Y=Wn()?1:0,lt=(me,Ee)=>Ui||Math.abs(me-Ee)<.01?Ee:me+(Ee-me)*Math.min(1,G*7),Rt=lt(k,$l()?1:0);Rt!==k&&(k=Rt,J=!0);let Yt=lt(O,Lt.nk?1:0);if(Yt!==O){O=Yt;let me=1-O*.93;S.forEach(Ee=>Ee.scale.y=me);for(let Ee of Object.values(g))Ee.a.y=Ee.hy*me+7-O*4;for(let Ee of Object.values(jt))Ee.a.y=Ee.hy*me+7;(!s||O===0||O===1)&&(r.shadowMap.needsUpdate=!0),J=!0}for(let me of Object.values(g)){let Ee=lt(me.cur,Y&&me.on?1:0),tn=lt(me.dim,Y&&!me.on?1:0);(Ee!==me.cur||tn!==me.dim)&&(me.cur=Ee,me.dim=tn,J=!0)}if(!J&&Nt&&R-Ht>140&&(Nt=!1,e.classList.remove("mv"),mt()),!J){Ut=0,At=0,St&&R-nt>50&&(nt=R,u.water.offset.set(R*6e-6,R*4e-6),r.render(o,l));return}J=!1;let Ae=R-Ht<500;if(Ht=R,Pt(),r.render(o,l),Ae&&(At++,Ut+=Math.min(120,R-ft),At>=14)){let me=Ut/At,Ee=tn=>{a=tn,r.setPixelRatio(tn),r.setSize(P,B,!1),r.render(o,l)};At=Ut=0,Bt&&me>Bt[0]*.88?(Ee(Bt[1]),qt=!0):!qt&&me>23&&a>1?(Bt=[me,a],Ee(Math.max(1,a-(me>40?.5:.25)))):Bt=null}ft=R,Ae&&!Nt&&(Nt=!0,e.classList.add("mv")),Nt&&R-F<330?b():(F=R,mt())}{let R=new Set;o.traverse(G=>{let Y=G.material;if(Y)for(let lt of["map","emissiveMap"])Y[lt]&&R.add(Y[lt])}),Object.values(_).forEach(G=>R.add(G.lit));for(let G of R)r.initTexture(G),await Oa()}t.addEventListener("webglcontextrestored",()=>{r.shadowMap.needsUpdate=!0,J=!0});{let R=Object.values(g);R.forEach(G=>G.halo.visible=!G.t.th),E.visible=!0,await Promise.race([r.compileAsync(o,l),new Promise(G=>setTimeout(G,5e3))]),R.forEach(G=>G.halo.visible=!1),E.visible=!1}return requestAnimationFrame(fe),typeof THU<"u"&&THU&&(window.__m={cam(R,G,Y,lt,Rt,Yt){Lt.dusk=Yt,Be.sync();let Ae=f(R,G);ot(Ae.clone().add(new W(Math.sin(Rt)*Math.cos(lt),Math.sin(lt),Math.cos(Rt)*Math.cos(lt)).multiplyScalar(Y)),Ae)}}),{sync(){let R=$l(),G=le("#sun");i.classList.toggle("dusk",R),G.setAttribute("aria-pressed",R),G.setAttribute("aria-label",R?"T\u1EAFt \u0111\xE8n, v\u1EC1 c\u1EA3nh ban ng\xE0y":"L\xEAn \u0111\xE8n, xem c\u1EA3nh ban \u0111\xEAm"),G.querySelector("span").textContent=R?"T\u1EAFt \u0111\xE8n":"L\xEAn \u0111\xE8n";for(let Rt of Object.values(g)){Rt.on=pd(Rt.t);let Yt=Vs(Rt.t);Rt.e.innerHTML=`<b>${Je(Rt.t.s||Rt.t.n)}</b><s>${Je(Rt.t.s||Rt.t.k)}</s> <i>${Yt?es(Yt):"ch\u01B0a c\xF3 gi\xE1"}</i>`,Rt.e.className="gtag"+(Wn()&&Rt.on?" lit":"")+(Rt.t.k===Lt.sel?" sel":""),Rt.e.setAttribute("aria-label",`${Rt.t.n}, ${es(Yt)}`)}let Y=Object.values(g);Y.forEach(Rt=>{Rt.w=Rt.e.offsetWidth}),Y.forEach(Rt=>Rt.e.classList.add("nm")),Y.forEach(Rt=>{Rt.wm=Rt.e.offsetWidth}),Y.forEach(Rt=>Rt.e.classList.remove("nm"));for(let Rt of Object.values(jt)){let Yt=Wn()?Rt.L.filter(He=>He.on):Rt.L,Ae=Yt.map(He=>Vs(He.t)).filter(Boolean),me=Ae.map(He=>He[0]),Ee=Math.min(...me),tn=Math.max(...me),On=Ae.length&&Ae.every(He=>He[1]!=="o")?"\u2248":"";Rt.n=Yt.length,Rt.e.className="gz"+(Wn()?" lit":""),Rt.e.innerHTML=`<u style="background:${Ir[Rt.z][4]}"></u><i>${Je(pe.ten(Ve.z[Rt.z].n,P<700))}</i><b>${Rt.L[0].t.th?es(Vs(Rt.L[0].t)):Ae.length&&Ae.every(He=>He[1]==="k")?es(["","k",0,Math.min(...Ae.map(He=>He[3])),Math.max(...Ae.map(He=>He[4]))]):Ae.length?On+(ni(Ee)===ni(tn)?ni(Ee):ni(Ee)+"\u2013"+ni(tn))+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1"}</b>${Wn()&&!Rt.L[0].t.th?`<small>${Yt.length} t\xF2a</small>`:""}`}for(let Rt of Object.values(jt))Rt.w=Rt.e.offsetWidth,Rt.h=Rt.e.offsetHeight;let lt=g[Lt.sel];E.visible=!!lt&&!lt.t.th,lt&&E.position.set(lt.a.x,2,lt.a.z);for(let Rt of Object.values(g))Rt.vien&&(Rt.vien.visible=Rt===lt);J=!0},view(R,G){if((Lt.am||Lt.nk)&&Be.mode("apt"),oe=null,dt=!1,R==="ecopark"){let Yt=g[G&&Ve.by[G].eco?G:pe.toaEco],Ae=f(...ti),me=Ae.sub(Yt.a).setY(0).normalize(),Ee=new W(Yt.a.x,Yt.hy*.86,Yt.a.z).addScaledVector(me,30),tn=Ee.clone().addScaledVector(me,150);tn.y-=13,$l()||(Lt.dusk=Me=!0,Be.sync()),ot(Ee,tn),dt=2;return}we();let Y=pe.goc[R];if(!Y){Be.home();return}let[lt,Rt]=Y.map(Yt=>f(...Yt));P<700&&(lt=Rt.clone().add(lt.sub(Rt).multiplyScalar(1.25))),ot(lt,Rt),dt=1,J=!0},fly(R){dt=!1,we();let G=g[R],Y=l.position.clone().sub(A.target).setLength(G.t.r?Math.max(P<700?420:330,G.t.r*(P<700?4.6:3.1)):P<700?420:380);G.t.r&&Y.copy(ve(.75).setLength(Y.length()));let lt=G.a.clone();lt.y=Lt.nk?0:G.a.y*.5,ot(lt.clone().add(Y),lt)},mode(R){Lt.am=R==="am",Lt.nk=R==="nk",[["#apt",R==="apt"],["#amb",Lt.am],["#nkb",Lt.nk]].forEach(([G,Y])=>le(G).setAttribute("aria-pressed",Y)),e.classList.toggle("noi",Lt.nk),e.classList.toggle("amon",Lt.am);for(let G of Object.values(g).filter(Y=>!Y.t.th))for(let[Y,lt]of[[G.m,.34],[G.top,.5],[G.bm,.12]])Y.transparent=Lt.am,Y.opacity=Lt.am?lt:1,Y.needsUpdate=!0;if(r.shadowMap.needsUpdate=!0,Be.sync(),Lt.am&&!oe&&Lt.amk==null&&l.position.distanceTo(A.target)>700){let G=f(...pe.tam.am[P<700?0:1]);ot(G.clone().add(ve(1.05).setLength(P<700?1640:1180)),G)}if(Lt.nk){dt=!1;let G=l.position.distanceTo(A.target)>700,Y=G?f(...pe.tam.nk[P<700?0:1]):A.target.clone();Y.y=0;let lt=ve(1.15);G&&lt.setLength(P<700?900:700),ot(Y.clone().add(lt),Y)}},home(){oe=null,dt=!1,Me=!1;let[R,G]=q();ot(R,G)},see(R){dt=!1;let G=p[R],Y=l.position.clone().sub(A.target);Y.y=Math.max(Y.y,Y.length()*.55),Y.setLength(P<700?470:430),ot(G.a.clone().add(Y),G.a.clone())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
