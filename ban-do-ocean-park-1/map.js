(()=>{var as={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fu=0,Rc=1,pu=2;var Es=1,mu=2,mr=3,ls=0,Qe=1,Je=2,ws=0,gr=1,ei=2,Cc=3,Pc=4,gu=5;var Ts=100,_u=101,xu=102,yu=103,vu=104,Mu=200,Su=201,bu=202,Eu=203,Ic=204,Lc=205,wu=206,Tu=207,Au=208,Ru=209,Cu=210,Pu=211,Iu=212,Lu=213,Du=214,fo=0,po=1,mo=2,Qs=3,go=4,_o=5,xo=6,yo=7,$o=0,Nu=1,Uu=2,vi=0,Dc=1,Nc=2,Uc=3,_a=4,Fc=5,Oc=6,Bc=7;var zc=300,Ui=301,cs=302,xa=303,ya=304,ys=1e3,di=1001,vo=1002,qe=1003,Zo=1004;var kc=1005;var yn=1006,Fu=1007;var As=1008;var An=1009,Gc=1010,Vc=1011,_r=1012,Jo=1013,ni=1014,Sn=1015,ii=1016,Ko=1017,jo=1018,Rs=1020,Hc=35902,Wc=35899,Xc=1021,qc=1022,si=1023,pi=1026,Mi=1027,Qo=1028,tl=1029,hs=1030,el=1031;var nl=1033,va=33776,Ma=33777,Sa=33778,ba=33779,il=35840,sl=35841,rl=35842,al=35843,ol=36196,ll=37492,cl=37496,hl=37488,ul=37489,Ea=37490,dl=37491,fl=37808,pl=37809,ml=37810,gl=37811,_l=37812,xl=37813,yl=37814,vl=37815,Ml=37816,Sl=37817,bl=37818,El=37819,wl=37820,Tl=37821,Al=36492,Rl=36494,Cl=36495,Pl=36283,Il=36284,wa=36285,Ll=36286;var Vr=2300,Mo=2301,ho=2302,gc=2303,_c=2400,xc=2401,yc=2402;var Ou=3200;var Ta=0,Bu=1,Fi="",an="srgb",Hr="srgb-linear",Wr="linear",Oe="srgb";var uo=7680;var zu=519,ku=512,Gu=513,Vu=514,Yc=515,Hu=516,Wu=517,$c=518,Zc=519,Xu=35044;var Jc="300 es",Yn=2e3,tr=2001;function ff(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var pf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pf.Float16Array=Float16Array);function mf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qu(){let i=Xr("canvas");return i.style.display="block",i}var Ah={},er=null;function Kc(...i){let t="THREE."+i.shift();er?er("log",t,...i):console.log(t,...i)}function Yu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ge(...i){i=Yu(i);let t="THREE."+i.shift();if(er)er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function me(...i){i=Yu(i);let t="THREE."+i.shift();if(er)er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fi(...i){let t=i.join(" ");t in Ah||(Ah[t]=!0,ge(...i))}function $u(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zu={[fo]:fo,[mo]:xo,[go]:go,[Qs]:_o,[po]:po,[xo]:mo,[yo]:yo,[_o]:Qs},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rh=1234567,Br=Math.PI/180,nr=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function jc(i,t){return(i%t+t)%t}function gf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _f(i,t,e){return i!==t?(e-i)/(t-i):0}function zr(i,t,e){return(1-e)*i+e*t}function xf(i,t,e,n){return zr(i,t,1-Math.exp(-e*n))}function yf(i,t=1){return t-Math.abs(jc(i,t*2)-t)}function vf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Mf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Sf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function bf(i,t){return i+Math.random()*(t-i)}function Ef(i){return i*(.5-Math.random())}function wf(i){i!==void 0&&(Rh=i);let t=Rh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tf(i){return i*Br}function Af(i){return i*nr}function Rf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Aa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Pf(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),m=r((n-t)/2),f=a((n-t)/2);switch(s){case"XYX":i.set(l*h,o*u,o*d,l*c);break;case"YZY":i.set(o*d,l*h,o*u,l*c);break;case"ZXZ":i.set(o*u,o*d,l*h,l*c);break;case"XZX":i.set(l*h,o*f,o*m,l*c);break;case"YXY":i.set(o*m,l*h,o*f,l*c);break;case"ZYZ":i.set(o*f,o*m,l*h,l*c);break;default:ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ku(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dl={DEG2RAD:Br,RAD2DEG:nr,generateUUID:Cs,clamp:Ee,euclideanModulo:jc,mapLinear:gf,inverseLerp:_f,lerp:zr,damp:xf,pingpong:yf,smoothstep:vf,smootherstep:Mf,randInt:Sf,randFloat:bf,randFloatSpread:Ef,seededRandom:wf,degToRad:Tf,radToDeg:Af,isPowerOfTwo:Rf,ceilPowerOfTwo:Cf,floorPowerOfTwo:Aa,setQuaternionFromProperEuler:Pf,normalize:Ku,denormalize:Ju},$t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],m=r[a+1],f=r[a+2],S=r[a+3];if(u!==S||o!==d||c!==m||h!==f){let g=o*d+c*m+h*f+u*S;g<0&&(d=-d,m=-m,f=-f,S=-S,g=-g);let _=1-l;if(g<.9995){let M=Math.acos(g),E=Math.sin(M);_=Math.sin(_*M)/E,l=Math.sin(l*M)/E,o=o*_+d*l,c=c*_+m*l,h=h*_+f*l,u=u*_+S*l}else{o=o*_+d*l,c=c*_+m*l,h=h*_+f*l,u=u*_+S*l;let M=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=M,c*=M,h*=M,u*=M}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],f=r[a+3];return t[e]=l*f+h*u+o*m-c*d,t[e+1]=o*f+h*d+c*u-l*m,t[e+2]=c*f+h*m+l*d-o*u,t[e+3]=h*f-l*u-o*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),d=o(n/2),m=o(s/2),f=o(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*f,this._y=c*m*u-d*h*f,this._z=c*h*f+d*m*u,this._w=c*h*u-d*m*f;break;case"YXZ":this._x=d*h*u+c*m*f,this._y=c*m*u-d*h*f,this._z=c*h*f-d*m*u,this._w=c*h*u+d*m*f;break;case"ZXY":this._x=d*h*u-c*m*f,this._y=c*m*u+d*h*f,this._z=c*h*f+d*m*u,this._w=c*h*u-d*m*f;break;case"ZYX":this._x=d*h*u-c*m*f,this._y=c*m*u+d*h*f,this._z=c*h*f-d*m*u,this._w=c*h*u+d*m*f;break;case"YZX":this._x=d*h*u+c*m*f,this._y=c*m*u+d*h*f,this._z=c*h*f-d*m*u,this._w=c*h*u-d*m*f;break;case"XZY":this._x=d*h*u-c*m*f,this._y=c*m*u-d*h*f,this._z=c*h*f+d*m*u,this._w=c*h*u+d*m*f;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],u=e[10],d=n+l+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-o)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>l&&n>u){let m=2*Math.sqrt(1+n-l-u);this._w=(h-o)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(l>u){let m=2*Math.sqrt(1+l-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(o+h)/m}else{let m=2*Math.sqrt(1+u-n-l);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(o+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),u=2*(r*n-a*e);return this.x=e+o*c+a*u-l*h,this.y=n+o*h+l*c-r*u,this.z=s+o*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new k,Ch=new On,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],f=n[8],S=s[0],g=s[3],_=s[6],M=s[1],E=s[4],b=s[7],C=s[2],x=s[5],p=s[8];return r[0]=a*S+l*M+o*C,r[3]=a*g+l*E+o*x,r[6]=a*_+l*b+o*p,r[1]=c*S+h*M+u*C,r[4]=c*g+h*E+u*x,r[7]=c*_+h*b+u*p,r[2]=d*S+m*M+f*C,r[5]=d*g+m*E+f*x,r[8]=d*_+m*b+f*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=h*a-l*c,d=l*o-h*r,m=c*r-a*o,f=e*u+n*d+s*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/f;return t[0]=u*S,t[1]=(s*c-h*n)*S,t[2]=(l*n-s*a)*S,t[3]=d*S,t[4]=(h*e-s*o)*S,t[5]=(s*r-l*e)*S,t[6]=m*S,t[7]=(n*o-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ql=new xe,Ph=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ih=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){let i={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Oe&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hr]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var Pe=If();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,So=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=Xr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lf=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Yl(s[a].image)):r.push(Yl(s[a]))}else r=Yl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?So.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}var Df=0,$l=new k,vn=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=yn,a=As,l=si,o=An,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Cs(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($l).x}get height(){return this.source.getSize($l).y}get depth(){return this.source.getSize($l).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ys:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ys:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=zc;vn.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],u=o[8],d=o[1],m=o[5],f=o[9],S=o[2],g=o[6],_=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-S)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+S)<.1&&Math.abs(f+g)<.1&&Math.abs(c+m+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(m+1)/2,C=(_+1)/2,x=(h+d)/4,p=(u+S)/4,T=(f+g)/4;return E>b&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=x/n,r=p/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=x/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=p/r,s=T/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-f)*(g-f)+(u-S)*(u-S)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-f)/M,this.y=(u-S)/M,this.z=(d-h)/M,this.w=Math.acos((c+m+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bo=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends bo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qr=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,c,h,u,d,m,f,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,u,d,m,f,S,g)}set(t,e,n,s,r,a,l,o,c,h,u,d,m,f,S,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=l,_[13]=o,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=m,_[7]=f,_[11]=S,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*u,f=l*h,S=l*u;e[0]=o*h,e[4]=-o*u,e[8]=c,e[1]=m+f*c,e[5]=d-S*c,e[9]=-l*o,e[2]=S-d*c,e[6]=f+m*c,e[10]=a*o}else if(t.order==="YXZ"){let d=o*h,m=o*u,f=c*h,S=c*u;e[0]=d+S*l,e[4]=f*l-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=m*l-f,e[6]=S+d*l,e[10]=a*o}else if(t.order==="ZXY"){let d=o*h,m=o*u,f=c*h,S=c*u;e[0]=d-S*l,e[4]=-a*u,e[8]=f+m*l,e[1]=m+f*l,e[5]=a*h,e[9]=S-d*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let d=a*h,m=a*u,f=l*h,S=l*u;e[0]=o*h,e[4]=f*c-m,e[8]=d*c+S,e[1]=o*u,e[5]=S*c+d,e[9]=m*c-f,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,m=a*c,f=l*o,S=l*c;e[0]=o*h,e[4]=S-d*u,e[8]=f*u+m,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=m*u+f,e[10]=d-S*u}else if(t.order==="XZY"){let d=a*o,m=a*c,f=l*o,S=l*c;e[0]=o*h,e[4]=-u,e[8]=c*h,e[1]=d*u+S,e[5]=a*h,e[9]=m*u-f,e[2]=f*u-m,e[6]=l*h,e[10]=S*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nf,t,Uf)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),$i.crossVectors(n,Dn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),$i.crossVectors(n,Dn)),$i.normalize(),Na.crossVectors(Dn,$i),s[0]=$i.x,s[4]=Na.x,s[8]=Dn.x,s[1]=$i.y,s[5]=Na.y,s[9]=Dn.y,s[2]=$i.z,s[6]=Na.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],f=n[2],S=n[6],g=n[10],_=n[14],M=n[3],E=n[7],b=n[11],C=n[15],x=s[0],p=s[4],T=s[8],U=s[12],P=s[1],X=s[5],Y=s[9],F=s[13],V=s[2],J=s[6],B=s[10],G=s[14],ht=s[3],H=s[7],$=s[11],j=s[15];return r[0]=a*x+l*P+o*V+c*ht,r[4]=a*p+l*X+o*J+c*H,r[8]=a*T+l*Y+o*B+c*$,r[12]=a*U+l*F+o*G+c*j,r[1]=h*x+u*P+d*V+m*ht,r[5]=h*p+u*X+d*J+m*H,r[9]=h*T+u*Y+d*B+m*$,r[13]=h*U+u*F+d*G+m*j,r[2]=f*x+S*P+g*V+_*ht,r[6]=f*p+S*X+g*J+_*H,r[10]=f*T+S*Y+g*B+_*$,r[14]=f*U+S*F+g*G+_*j,r[3]=M*x+E*P+b*V+C*ht,r[7]=M*p+E*X+b*J+C*H,r[11]=M*T+E*Y+b*B+C*$,r[15]=M*U+E*F+b*G+C*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],f=t[3],S=t[7],g=t[11],_=t[15],M=o*m-c*d,E=l*m-c*u,b=l*d-o*u,C=a*m-c*h,x=a*d-o*h,p=a*u-l*h;return e*(S*M-g*E+_*b)-n*(f*M-g*C+_*x)+s*(f*E-S*C+_*p)-r*(f*b-S*x+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],f=t[12],S=t[13],g=t[14],_=t[15],M=e*l-n*a,E=e*o-s*a,b=e*c-r*a,C=n*o-s*l,x=n*c-r*l,p=s*c-r*o,T=h*S-u*f,U=h*g-d*f,P=h*_-m*f,X=u*g-d*S,Y=u*_-m*S,F=d*_-m*g,V=M*F-E*Y+b*X+C*P-x*U+p*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/V;return t[0]=(l*F-o*Y+c*X)*J,t[1]=(s*Y-n*F-r*X)*J,t[2]=(S*p-g*x+_*C)*J,t[3]=(d*x-u*p-m*C)*J,t[4]=(o*P-a*F-c*U)*J,t[5]=(e*F-s*P+r*U)*J,t[6]=(g*b-f*p-_*E)*J,t[7]=(h*p-d*b+m*E)*J,t[8]=(a*Y-l*P+c*T)*J,t[9]=(n*P-e*Y-r*T)*J,t[10]=(f*x-S*b+_*M)*J,t[11]=(u*b-h*x-m*M)*J,t[12]=(l*U-a*X-o*T)*J,t[13]=(e*X-n*U+s*T)*J,t[14]=(S*E-f*C-g*M)*J,t[15]=(h*C-u*E+d*M)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,u=l+l,d=r*c,m=r*h,f=r*u,S=a*h,g=a*u,_=l*u,M=o*c,E=o*h,b=o*u,C=n.x,x=n.y,p=n.z;return s[0]=(1-(S+_))*C,s[1]=(m+b)*C,s[2]=(f-E)*C,s[3]=0,s[4]=(m-b)*x,s[5]=(1-(d+_))*x,s[6]=(g+M)*x,s[7]=0,s[8]=(f+E)*p,s[9]=(g-M)*p,s[10]=(1-(d+S))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),l=Bs.set(s[4],s[5],s[6]).length(),o=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/l,u=1/o;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=Yn,o=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),f,S;if(o)f=r/(a-r),S=a*r/(a-r);else if(l===Yn)f=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(l===tr)f=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Yn,o=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),f,S;if(o)f=1/(a-r),S=a/(a-r);else if(l===Yn)f=-2/(a-r),S=-(a+r)/(a-r);else if(l===tr)f=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=f,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new k,Jn=new Be,Nf=new k(0,0,0),Uf=new k(1,1,1),$i=new k,Na=new k,Dn=new k,Lh=new Be,Dh=new On,mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ff=0,Nh=new k,zs=new On,Ti=new Be,Ua=new k,Ir=new k,Of=new k,Bf=new On,Uh=new k(1,0,0),Fh=new k(0,1,0),Oh=new k(0,0,1),Bh={type:"added"},zf={type:"removed"},ks={type:"childadded",child:null},Zl={type:"childremoved",child:null},Jl=!0,Kl=!0,Ze=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new mi,n=new On,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new xe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Jl,this.matrixWorldAutoUpdate=Kl,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Uh,t)}rotateY(t){return this.rotateOnAxis(Fh,t)}rotateZ(t){return this.rotateOnAxis(Oh,t)}translateOnAxis(t,e){return Nh.copy(t).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uh,t)}translateY(t){return this.translateOnAxis(Fh,t)}translateZ(t){return this.translateOnAxis(Oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ua.copy(t):Ua.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Ir,Ua,this.up):Ti.lookAt(Ua,Ir,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Ti),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),ks.child=t,this.dispatchEvent(ks),ks.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zf),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(t.shapes,u)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),f=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kl=t}};Ze.DEFAULT_UP=new k(0,1,0);var xs=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},kf={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),_=this._getHandJoint(c,S);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,f=.005;c.inputState.pinching&&d>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(kf)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=jc(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jl(a,r,t+1/3),this.g=jl(a,r,t),this.b=jl(a,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Pe.workingToColorSpace(hn.copy(this),t),Math.round(Ee(hn.r*255,0,255))*65536+Math.round(Ee(hn.g*255,0,255))*256+Math.round(Ee(hn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case n:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-n)/u+2;break;case r:o=(n-s)/u+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=an){Pe.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(fs),Kn.s===0&&(Kn.h=fs.h),fs.s===0&&(fs.h=Kn.h);let n=zr(Kn.h,fs.h,e),s=zr(Kn.s,fs.s,e),r=zr(Kn.l,fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ce;ce.NAMES=ju;var Yr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ce(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ji=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new k,Ai=new k,Ql=new k,Ri=new k,Gs=new k,Vs=new k,zh=new k,tc=new k,ec=new k,nc=new k,ic=new Ge,sc=new Ge,rc=new Ge,$r=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ai.subVectors(n,e),Ql.subVectors(t,e);let a=jn.dot(jn),l=jn.dot(Ai),o=jn.dot(Ql),c=Ai.dot(Ai),h=Ai.dot(Ql),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*o-l*h)*d,f=(a*h-l*o)*d;return r.set(1-m-f,f,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Ri)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Ri.x),o.addScaledVector(a,Ri.y),o.addScaledVector(l,Ri.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ic,r.x),a.addScaledVector(sc,r.y),a.addScaledVector(rc,r.z),a}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ai.subVectors(t,e),jn.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),jn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Gs.subVectors(s,n),Vs.subVectors(r,n),tc.subVectors(t,n);let o=Gs.dot(tc),c=Vs.dot(tc);if(o<=0&&c<=0)return e.copy(n);ec.subVectors(t,s);let h=Gs.dot(ec),u=Vs.dot(ec);if(h>=0&&u<=h)return e.copy(s);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(Gs,a);nc.subVectors(t,r);let m=Gs.dot(nc),f=Vs.dot(nc);if(f>=0&&m<=f)return e.copy(r);let S=m*c-o*f;if(S<=0&&c>=0&&f<=0)return l=c/(c-f),e.copy(n).addScaledVector(Vs,l);let g=h*f-m*u;if(g<=0&&u-h>=0&&m-f>=0)return zh.subVectors(r,s),l=(u-h)/(u-h+(m-f)),e.copy(s).addScaledVector(zh,l);let _=1/(g+S+d);return a=S*_,l=d*_,e.copy(n).addScaledVector(Gs,a).addScaledVector(Vs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Lr),Oa.subVectors(this.max,Lr),Hs.subVectors(t.a,Lr),Ws.subVectors(t.b,Lr),Xs.subVectors(t.c,Lr),!ac(Gf,Hs,Ws,Xs,Oa)))return!1;Zi.subVectors(Ws,Hs),Ji.subVectors(Xs,Ws),ps.subVectors(Hs,Xs);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-ps.z,ps.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,ps.z,0,-ps.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-ps.y,ps.x,0];return ac(e,Hs,Ws,Xs,Oa)?(Ba.crossVectors(Zi,Ji),e=[Ba.x,Ba.y,Ba.z],ac(e,Hs,Ws,Xs,Oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new k,new k,new k,new k,new k,new k,new k,new k],Qn=new k,Fa=new gi,Hs=new k,Ws=new k,Xs=new k,Zi=new k,Ji=new k,ps=new k,Lr=new k,Oa=new k,Ba=new k,ms=new k,Gf=[1,0,0,0,1,0,0,0,1];function ac(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let l=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),o=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var je=new k,za=new $t,Vf=0,Fn=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xu,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?Qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ku(t,this.array)}};var ar=class extends Fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var or=class extends Fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends Fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hf=new gi,Dr=new k,oc=new k,Li=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(oc)),this.expandByPoint(Dr.copy(t.center).sub(oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wf=0,qn=new Be,lc=new Ze,qs=new k,Nn=new gi,Nr=new gi,hi=new k,ka=new k,Ga=new k,He=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ff(t)?or:ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(ka.addVectors(this.boundingBox.min,Nn.min),Ga.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(ka),this.boundingBox.expandByPoint(Ga)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Nr.setFromBufferAttribute(l),this.morphTargetsRelative?(ka.addVectors(Nn.min,Nr.min),Ga.addVectors(Nn.max,Nr.max),Nn.expandByPoint(ka),Nn.expandByPoint(Ga)):(Nn.expandByPoint(Nr.min),Nn.expandByPoint(Nr.max))}Nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)hi.fromBufferAttribute(l,c),o&&(qs.fromBufferAttribute(t,c),hi.add(qs)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)l[U]=new k,o[U]=new k;let h=new k,u=new k,d=new k,m=new $t,f=new $t,S=new $t,g=new k,_=new k;function M(U,P,X){c[U]=c[P]=c[X]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,X),m.fromBufferAttribute(r,U),f.fromBufferAttribute(r,P),S.fromBufferAttribute(r,X),u.sub(h),d.sub(h),f.sub(m),S.sub(m);let Y=1/(f.x*S.y-S.x*f.y);isFinite(Y)&&(g.copy(u).multiplyScalar(S.y).addScaledVector(d,-f.y).multiplyScalar(Y),_.copy(d).multiplyScalar(f.x).addScaledVector(u,-S.x).multiplyScalar(Y),l[U].add(g),l[P].add(g),l[X].add(g),o[U].add(_),o[P].add(_),o[X].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let U=0,P=E.length;U<P;++U){let X=E[U],Y=X.start,F=X.count;for(let V=Y,J=Math.min(t.count,Y+F);V<J;V+=3)M(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let b=new k,C=new k,x=new k,p=new k;function T(U){x.fromBufferAttribute(s,U),p.copy(x);let P=l[U];b.copy(P),b.sub(x.multiplyScalar(x.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),C.crossVectors(p,P);let Y=C.dot(o[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,Y)}for(let U=0,P=n.count;U<P;++U)c[U]&&T(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,l=new k,o=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,m=t.count;d<m;d+=3){let f=t.getX(d+0),S=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,f),o.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),l.add(h),o.add(h),c.add(h),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),m=0,f=0;for(let S=0,g=o.length;S<g;S++){l.isInterleavedBufferAttribute?m=o[S]*l.data.stride+l.offset:m=o[S]*h;for(let _=0;_<h;_++)d[f++]=c[m++]}return new Fn(d,h,u)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=t(d,n);o.push(m)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=new k,Xf=new k,qf=new xe,Un=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(Xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qf.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yf=0,_i=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=gr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Lc,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pi=new k,hc=new k,Va=new k,Ha=new k,Qi=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hc.copy(t).add(e).multiplyScalar(.5),Va.copy(e).sub(t).normalize(),Ha.copy(this.origin).sub(hc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Va),l=Ha.dot(this.direction),o=-Ha.dot(Va),c=Ha.lengthSq(),h=Math.abs(1-a*a),u,d,m,f;if(h>0)if(u=a*o-l,d=a*l-o,f=r*h,u>=0)if(d>=-f)if(d<=f){let S=1/h;u*=S,d*=S,m=u*(u+a*d+2*l)+d*(a*u+d+2*o)+c}else d=r,u=Math.max(0,-(a*d+l)),m=-u*u+d*(d+2*o)+c;else d=-r,u=Math.max(0,-(a*d+l)),m=-u*u+d*(d+2*o)+c;else d<=-f?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-o),r),m=-u*u+d*(d+2*o)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-o),r),m=d*(d+2*o)+c):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-o),r),m=-u*u+d*(d+2*o)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),m=-u*u+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hc).addScaledVector(Va,d),m}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(t.min.z-d.z)*u,o=(t.max.z-d.z)*u):(l=(t.max.z-d.z)*u,o=(t.min.z-d.z)*u),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=t.x-a.x,d=t.y-a.y,m=t.z-a.z,f=e.x-a.x,S=e.y-a.y,g=e.z-a.z,_=n.x-a.x,M=n.y-a.y,E=n.z-a.z,b=Math.abs(o),C=Math.abs(c),x=Math.abs(h),p,T,U,P,X,Y,F,V,J,B,G,ht;if(b>=C&&b>=x?(U=o,Y=u,J=f,ht=_,o>=0?(p=c,T=h,P=d,X=m,F=S,V=g,B=M,G=E):(p=h,T=c,P=m,X=d,F=g,V=S,B=E,G=M)):C>=x?(U=c,Y=d,J=S,ht=M,c>=0?(p=h,T=o,P=m,X=u,F=g,V=f,B=E,G=_):(p=o,T=h,P=u,X=m,F=f,V=g,B=_,G=E)):(U=h,Y=m,J=g,ht=E,h>=0?(p=o,T=c,P=u,X=d,F=f,V=S,B=_,G=M):(p=c,T=o,P=d,X=u,F=S,V=f,B=M,G=_)),U===0)return null;let H=p/U,$=T/U,j=1/U,lt=P-H*Y,zt=X-$*Y,et=F-H*J,St=V-$*J,Ct=B-H*ht,Vt=G-$*ht,wt=Ct*St-Vt*et,ie=lt*Vt-zt*Ct,nt=et*zt-St*lt;if(s){if(wt<0||ie<0||nt<0)return null}else if((wt<0||ie<0||nt<0)&&(wt>0||ie>0||nt>0))return null;let O=wt+ie+nt;if(O===0)return null;let ct=j*(wt*Y+ie*J+nt*ht);return(O>0?ct<0:ct>0)?null:this.at(ct/O,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kh=new Be,gs=new Qi,Wa=new Li,Gh=new k,Xa=new k,qa=new k,Ya=new k,Vh=new k,Hh=new k,Wh=new k,$a=new $t,Za=new $t,Ja=new $t,uc=new Ge,Ka=new Ge,Xh=new k,ja=new k,Ce=class extends Ze{constructor(t=new He,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Ka.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=o[c];u!==0&&(uc.fromBufferAttribute(a[c],e),l?Ka.addScaledVector(uc,u):Ka.addScaledVector(uc.sub(n),u))}n.add(Ka)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(Wa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Wa,Gh)===null||gs.origin.distanceToSquared(Gh)>(t.far-t.near)**2))&&(kh.copy(r).invert(),gs.copy(t.ray).applyMatrix4(kh),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let f=0,S=d.length;f<S;f++){let g=d[f],_=a[g.materialIndex],M=Math.max(g.start,m.start),E=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let b=M,C=E;b<C;b+=3){let x=l.getX(b),p=l.getX(b+1),T=l.getX(b+2);s=Qa(this,_,t,n,c,h,u,x,p,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let g=f,_=S;g<_;g+=3){let M=l.getX(g),E=l.getX(g+1),b=l.getX(g+2);s=Qa(this,a,t,n,c,h,u,M,E,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let f=0,S=d.length;f<S;f++){let g=d[f],_=a[g.materialIndex],M=Math.max(g.start,m.start),E=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let b=M,C=E;b<C;b+=3){let x=b,p=b+1,T=b+2;s=Qa(this,_,t,n,c,h,u,x,p,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let g=f,_=S;g<_;g+=3){let M=g,E=g+1,b=g+2;s=Qa(this,a,t,n,c,h,u,M,E,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function $f(i,t,e,n,s,r,a,l){let o;if(t.side===Qe?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===ls,l),o===null)return null;ja.copy(l),ja.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ja);return c<e.near||c>e.far?null:{distance:c,point:ja.clone(),object:i}}function Qa(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Xa),i.getVertexAttribute("position",o,qa),i.getVertexAttribute("position",c,Ya);let h=$f(i,t,e,n,Xa,qa,Ya,Xh);if(h){let u=new k;$r.getBarycoord(Xh,Xa,qa,Ya,u),s&&(i.getVertexAttribute("uv",l,$a),i.getVertexAttribute("uv",o,Za),i.getVertexAttribute("uv",c,Ja),h.uv=new $t().addScaledVector($a,u.x).addScaledVector(Za,u.y).addScaledVector(Ja,u.z)),r&&(i.getVertexAttribute("uv1",l,$a),i.getVertexAttribute("uv1",o,Za),i.getVertexAttribute("uv1",c,Ja),h.uv1=new $t().addScaledVector($a,u.x).addScaledVector(Za,u.y).addScaledVector(Ja,u.z)),a&&(i.getVertexAttribute("normal",l,Vh),i.getVertexAttribute("normal",o,Hh),i.getVertexAttribute("normal",c,Wh),h.normal=new k().addScaledVector(Vh,u.x).addScaledVector(Hh,u.y).addScaledVector(Wh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new k,materialIndex:0};$r.getNormal(Xa,qa,Ya,d.normal),h.face=d,h.barycoord=u}return h}var Zr=class extends vn{constructor(t=null,e=1,n=1,s,r,a,l,o,c=qe,h=qe,u,d){super(null,a,l,o,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends Fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new Be,qh=new Be,to=[],Yh=new gi,Zf=new Be,Ur=new Ce,Fr=new Li,zn=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Yh.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Yh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Fr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),qh.multiplyMatrices(n,Ys),Ur.matrixWorld=qh,Ur.raycast(t,to);for(let a=0,l=to.length;a<l;a++){let o=to[a];o.instanceId=r,o.object=this,e.push(o)}to.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,Qo,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Li,Jf=new $t(.5,.5),eo=new k,ts=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],u=r[5],d=r[6],m=r[7],f=r[8],S=r[9],g=r[10],_=r[11],M=r[12],E=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-a,m-h,_-f,C-M).normalize(),s[1].setComponents(c+a,m+h,_+f,C+M).normalize(),s[2].setComponents(c+l,m+u,_+S,C+E).normalize(),s[3].setComponents(c-l,m-u,_-S,C-E).normalize(),n)s[4].setComponents(o,d,g,b).normalize(),s[5].setComponents(c-o,m-d,_-g,C-b).normalize();else if(s[4].setComponents(c-o,m-d,_-g,C-b).normalize(),e===Yn)s[5].setComponents(c+o,m+d,_+g,C+b).normalize();else if(e===tr)s[5].setComponents(o,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=Jf.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$h=new Be,wo=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix($h,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xi=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zh=new Be,vc=new Qi,no=new Li,io=new k,Di=class extends Ze{constructor(t=new He,e=new xi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,t.ray.intersectsSphere(no)===!1)return;Zh.copy(s).invert(),vc.copy(t.ray).applyMatrix4(Zh);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let f=d,S=m;f<S;f++){let g=c.getX(f);io.fromBufferAttribute(u,g),Jh(io,g,o,s,t,e,this)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let f=d,S=m;f<S;f++)io.fromBufferAttribute(u,f),Jh(io,f,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Jh(i,t,e,n,s,r,a){let l=vc.distanceSqToPoint(i);if(l<e){let o=new k;vc.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Jr=class extends vn{constructor(t=[],e=Ui,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},es=class extends vn{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends vn{constructor(t,e,n=ni,s,r,a,l=qe,o=qe,c,h=pi,u=1){if(h!==pi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Kr=class extends Ni{constructor(t,e=ni,n=Ui,s,r,a=qe,l=qe,o,c=pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ns=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],d=0,m=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,s,a,2),f("x","z","y",1,-1,t,n,-e,s,a,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2));function f(S,g,_,M,E,b,C,x,p,T,U){let P=b/p,X=C/T,Y=b/2,F=C/2,V=x/2,J=p+1,B=T+1,G=0,ht=0,H=new k;for(let $=0;$<B;$++){let j=$*X-F;for(let lt=0;lt<J;lt++){let zt=lt*P-Y;H[S]=zt*M,H[g]=j*E,H[_]=V,c.push(H.x,H.y,H.z),H[S]=0,H[g]=0,H[_]=x>0?1:-1,h.push(H.x,H.y,H.z),u.push(lt/p),u.push(1-$/T),G+=1}}for(let $=0;$<T;$++)for(let j=0;j<p;j++){let lt=d+j+J*$,zt=d+j+J*($+1),et=d+(j+1)+J*($+1),St=d+(j+1)+J*$;o.push(lt,zt,St),o.push(zt,et,St),ht+=6}l.addGroup(m,ht,U),m+=ht,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mn=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],f=0,S=[],g=n/2,_=0;M(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(m,2));function M(){let b=new k,C=new k,x=0,p=(e-t)/n;for(let T=0;T<=r;T++){let U=[],P=T/r,X=P*(e-t)+t;for(let Y=0;Y<=s;Y++){let F=Y/s,V=F*o+l,J=Math.sin(V),B=Math.cos(V);C.x=X*J,C.y=-P*n+g,C.z=X*B,u.push(C.x,C.y,C.z),b.set(J,p,B).normalize(),d.push(b.x,b.y,b.z),m.push(F,1-P),U.push(f++)}S.push(U)}for(let T=0;T<s;T++)for(let U=0;U<r;U++){let P=S[U][T],X=S[U+1][T],Y=S[U+1][T+1],F=S[U][T+1];(t>0||U!==0)&&(h.push(P,X,F),x+=3),(e>0||U!==r-1)&&(h.push(X,Y,F),x+=3)}c.addGroup(_,x,0),_+=x}function E(b){let C=f,x=new $t,p=new k,T=0,U=b===!0?t:e,P=b===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,g*P,0),d.push(0,P,0),m.push(.5,.5),f++;let X=f;for(let Y=0;Y<=s;Y++){let V=Y/s*o+l,J=Math.cos(V),B=Math.sin(V);p.x=U*B,p.y=g*P,p.z=U*J,u.push(p.x,p.y,p.z),d.push(0,P,0),x.x=J*.5+.5,x.y=B*.5*P+.5,m.push(x.x,x.y),f++}for(let Y=0;Y<s;Y++){let F=C+Y,V=X+Y;b===!0?h.push(V,V+1,F):h.push(V+1,V,F),T+=3}c.addGroup(_,T,b===!0?1:2),_+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vs=class i extends Mn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},To=class i extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let E=new k,b=new k,C=new k;for(let x=0;x<e.length;x+=3)m(e[x+0],E),m(e[x+1],b),m(e[x+2],C),o(E,b,C,M)}function o(M,E,b,C){let x=C+1,p=[];for(let T=0;T<=x;T++){p[T]=[];let U=M.clone().lerp(b,T/x),P=E.clone().lerp(b,T/x),X=x-T;for(let Y=0;Y<=X;Y++)Y===0&&T===x?p[T][Y]=U:p[T][Y]=U.clone().lerp(P,Y/X)}for(let T=0;T<x;T++)for(let U=0;U<2*(x-T)-1;U++){let P=Math.floor(U/2);U%2===0?(d(p[T][P+1]),d(p[T+1][P]),d(p[T][P])):(d(p[T][P+1]),d(p[T+1][P+1]),d(p[T+1][P]))}}function c(M){let E=new k;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(M),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function h(){let M=new k;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let b=g(M)/2/Math.PI+.5,C=_(M)/Math.PI+.5;a.push(b,1-C)}f(),u()}function u(){for(let M=0;M<a.length;M+=6){let E=a[M+0],b=a[M+2],C=a[M+4],x=Math.max(E,b,C),p=Math.min(E,b,C);x>.9&&p<.1&&(E<.2&&(a[M+0]+=1),b<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function m(M,E){let b=M*3;E.x=t[b+0],E.y=t[b+1],E.z=t[b+2]}function f(){let M=new k,E=new k,b=new k,C=new k,x=new $t,p=new $t,T=new $t;for(let U=0,P=0;U<r.length;U+=9,P+=6){M.set(r[U+0],r[U+1],r[U+2]),E.set(r[U+3],r[U+4],r[U+5]),b.set(r[U+6],r[U+7],r[U+8]),x.set(a[P+0],a[P+1]),p.set(a[P+2],a[P+3]),T.set(a[P+4],a[P+5]),C.copy(M).add(E).add(b).divideScalar(3);let X=g(C);S(x,P+0,M,X),S(p,P+2,E,X),S(T,P+4,b,X)}}function S(M,E,b,C){C<0&&M.x===1&&(a[E]=M.x-1),b.x===0&&b.z===0&&(a[E]=C/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ge("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(a-h)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new $t:new k);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],l=new k,o=new Be;for(let m=0;m<=t;m++){let f=m/t;s[m]=this.getTangentAt(f,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let f=Math.acos(Ee(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(o.makeRotationAxis(l,f))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ee(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(m=-m);for(let f=1;f<=t;f++)r[f].applyMatrix4(o.makeRotationAxis(s[f],m*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},cr=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new $t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,m=c-this.aY;o=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ao=class extends cr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,u){let d=(a-r)/c-(l-r)/(c+h)+(l-a)/h,m=(l-a)/h-(o-a)/(h+u)+(o-l)/u;d*=h,m*=h,s(a,l,d,m)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Kh=new k,jh=new k,dc=new th,fc=new th,pc=new th,Ro=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(jh.subVectors(s[0],s[1]).add(s[0]),c=jh);let u=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Kh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),m),S=Math.pow(u.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(h),m);S<1e-4&&(S=1),f<1e-4&&(f=S),g<1e-4&&(g=S),dc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,S,g),fc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,S,g),pc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,S,g)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),pc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(dc.calc(o),fc.calc(o),pc.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function Kf(i,t){let e=1-i;return e*e*t}function jf(i,t){return 2*(1-i)*i*t}function Qf(i,t){return i*i*t}function kr(i,t,e,n){return Kf(i,t)+jf(i,e)+Qf(i,n)}function tp(i,t){let e=1-i;return e*e*e*t}function ep(i,t){let e=1-i;return 3*e*e*i*t}function np(i,t){return 3*(1-i)*i*i*t}function ip(i,t){return i*i*i*t}function Gr(i,t,e,n,s){return tp(i,t)+ep(i,e)+np(i,n)+ip(i,s)}var Qr=class extends kn{constructor(t=new $t,e=new $t,n=new $t,s=new $t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $t){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Gr(t,s.x,r.x,a.x,l.x),Gr(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends kn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Gr(t,s.x,r.x,a.x,l.x),Gr(t,s.y,r.y,a.y,l.y),Gr(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends kn{constructor(t=new $t,e=new $t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends kn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends kn{constructor(t=new $t,e=new $t,n=new $t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $t){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(t,s.x,r.x,a.x),kr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends kn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(t,s.x,r.x,a.x),kr(t,s.y,r.y,a.y),kr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $t){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Qh(l,o.x,c.x,h.x,u.x),Qh(l,o.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $t().fromArray(s))}return this}},tu=Object.freeze({__proto__:null,ArcCurve:Ao,CatmullRomCurve3:Ro,CubicBezierCurve:Qr,CubicBezierCurve3:Co,EllipseCurve:cr,LineCurve:ta,LineCurve3:Po,QuadraticBezierCurve:ea,QuadraticBezierCurve3:Io,SplineCurve:na}),Lo=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new tu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ms=class extends Lo{constructor(t){super(),this.type="Path",this.currentPoint=new $t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ta(this.currentPoint.clone(),new $t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ea(this.currentPoint.clone(),new $t(t,e),new $t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new Qr(this.currentPoint.clone(),new $t(t,e),new $t(n,s),new $t(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new na(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){let c=new cr(t,e,n,s,r,a,l,o);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hr=class extends Ms{constructor(t){super(t),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ms().fromJSON(s))}return this}};function sp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Qu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=cp(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let h=l,u=o;for(let d=e;d<s;d+=e){let m=i[d],f=i[d+1];m<l&&(l=m),f<o&&(o=f),m>h&&(h=m),f>u&&(u=f)}c=Math.max(h-l,u-o),c=c!==0?32767/c:0}return ia(r,a,e,l,o,c,0),a}function Qu(i,t,e,n,s){let r;if(s===vp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=eu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=eu(a/n|0,i[a],i[a+1],r);return r&&ur(r,r.next)&&(ra(r),r=r.next),r}function Ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ur(e,e.next)||Xe(e.prev,e,e.next)===0)){if(ra(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ia(i,t,e,n,s,r,a){if(!i)return;!a&&r&&pp(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?ap(i,n,s,r):rp(i)){t.push(o.i,i.i,c.i),ra(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=op(Ss(i),t),ia(i,t,e,n,s,r,2)):a===2&&lp(i,t,e,n,s,r):ia(Ss(i),t,e,n,s,r,1);break}}}function rp(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(l,o,c),d=Math.max(s,r,a),m=Math.max(l,o,c),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=m&&Or(s,l,r,o,a,c,f.x,f.y)&&Xe(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function ap(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,u=r.y,d=a.y,m=Math.min(l,o,c),f=Math.min(h,u,d),S=Math.max(l,o,c),g=Math.max(h,u,d),_=Mc(m,f,t,e,n),M=Mc(S,g,t,e,n),E=i.prevZ,b=i.nextZ;for(;E&&E.z>=_&&b&&b.z<=M;){if(E.x>=m&&E.x<=S&&E.y>=f&&E.y<=g&&E!==s&&E!==a&&Or(l,h,o,u,c,d,E.x,E.y)&&Xe(E.prev,E,E.next)>=0||(E=E.prevZ,b.x>=m&&b.x<=S&&b.y>=f&&b.y<=g&&b!==s&&b!==a&&Or(l,h,o,u,c,d,b.x,b.y)&&Xe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;E&&E.z>=_;){if(E.x>=m&&E.x<=S&&E.y>=f&&E.y<=g&&E!==s&&E!==a&&Or(l,h,o,u,c,d,E.x,E.y)&&Xe(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;b&&b.z<=M;){if(b.x>=m&&b.x<=S&&b.y>=f&&b.y<=g&&b!==s&&b!==a&&Or(l,h,o,u,c,d,b.x,b.y)&&Xe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function op(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ur(n,s)&&ed(n,e,e.next,s)&&sa(n,s)&&sa(s,n)&&(t.push(n.i,e.i,s.i),ra(e),ra(e.next),e=i=s),e=e.next}while(e!==i);return Ss(e)}function lp(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&_p(a,l)){let o=nd(a,l);a=Ss(a,a.next),o=Ss(o,o.next),ia(a,t,e,n,s,r,0),ia(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function cp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,c=Qu(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(gp(c))}s.sort(hp);for(let r=0;r<s.length;r++)e=up(s[r],e);return e}function hp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function up(i,t){let e=dp(i,t);if(!e)return t;let n=nd(e,i);return Ss(n,n.next),Ss(e,e.next)}function dp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ur(i,e))return e;do{if(ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&td(s<c?n:r,s,o,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);sa(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&fp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==l);return a}function fp(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function pp(i,t,e,n){let s=i;do s.z===0&&(s.z=Mc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mp(s)}function mp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let c=0;c<e&&(l++,a=a.nextZ,!!a);c++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Mc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function gp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function td(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Or(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&td(i,t,e,n,s,r,a,l)}function _p(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xp(i,t)&&(sa(i,t)&&sa(t,i)&&yp(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||ur(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ur(i,t){return i.x===t.x&&i.y===t.y}function ed(i,t,e,n){let s=ro(Xe(i,t,e)),r=ro(Xe(i,t,n)),a=ro(Xe(e,n,i)),l=ro(Xe(e,n,t));return!!(s!==r&&a!==l||s===0&&so(i,e,t)||r===0&&so(i,n,t)||a===0&&so(e,i,n)||l===0&&so(e,t,n))}function so(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ro(i){return i>0?1:i<0?-1:0}function xp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ed(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sa(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function yp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function nd(i,t){let e=Sc(i.i,i.x,i.y),n=Sc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function eu(i,t,e,n){let s=Sc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bc=class{static triangulate(t,e,n=2){return sp(t,e,n)}},js=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];nu(t),iu(n,t);let a=t.length;e.forEach(nu);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,iu(n,e[o]);let l=bc.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function nu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function iu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var bs=class i extends To{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Gn=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,u=t/l,d=e/o,m=[],f=[],S=[],g=[];for(let _=0;_<h;_++){let M=_*d-a;for(let E=0;E<c;E++){let b=E*u-r;f.push(b,-M,0),S.push(0,0,1),g.push(E/l),g.push(1-_/o)}}for(let _=0;_<o;_++)for(let M=0;M<l;M++){let E=M+c*_,b=M+c*(_+1),C=M+1+c*(_+1),x=M+1+c*_;m.push(E,b,x),m.push(b,C,x)}this.setIndex(m),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(S,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},aa=class i extends He{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],o=[],c=[],h=[],u=t,d=(e-t)/s,m=new k,f=new $t;for(let S=0;S<=s;S++){for(let g=0;g<=n;g++){let _=r+g/n*a;m.x=u*Math.cos(_),m.y=u*Math.sin(_),o.push(m.x,m.y,m.z),c.push(0,0,1),f.x=(m.x/e+1)/2,f.y=(m.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let S=0;S<s;S++){let g=S*(n+1);for(let _=0;_<n;_++){let M=_+g,E=M,b=M+n+1,C=M+n+2,x=M+1;l.push(E,b,x),l.push(b,C,x)}}this.setIndex(l),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},oa=class i extends He{constructor(t=new hr([new $t(0,.5),new $t(-.5,-.5),new $t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],l=0,o=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,o,h),l+=o,o=0;this.setIndex(n),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),m=d.shape,f=d.holes;js.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,_=f.length;g<_;g++){let M=f[g];js.isClockWise(M)===!0&&(f[g]=M.reverse())}let S=js.triangulateShape(m,f);for(let g=0,_=f.length;g<_;g++){let M=f[g];m=m.concat(M)}for(let g=0,_=m.length;g<_;g++){let M=m[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,_=S.length;g<_;g++){let M=S[g],E=M[0]+u,b=M[1]+u,C=M[2]+u;n.push(E,b,C),o+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Mp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Mp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var la=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],u=new k,d=new k,m=[],f=[],S=[],g=[];for(let _=0;_<=n;_++){let M=[],E=_/n,b=a+E*l,C=t*Math.cos(b),x=Math.sqrt(t*t-C*C),p=0;_===0&&a===0?p=.5/e:_===n&&o===Math.PI&&(p=-.5/e);for(let T=0;T<=e;T++){let U=T/e,P=s+U*r;u.x=-x*Math.cos(P),u.y=C,u.z=x*Math.sin(P),f.push(u.x,u.y,u.z),d.copy(u).normalize(),S.push(d.x,d.y,d.z),g.push(U+p,1-E),M.push(c++)}h.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let E=h[_][M+1],b=h[_][M],C=h[_+1][M],x=h[_+1][M+1];(_!==0||a>0)&&m.push(E,b,x),(_!==n-1||o<Math.PI)&&m.push(b,C,x)}this.setIndex(m),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(S,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(su(s))s.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(su(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=Ps(i[e]);for(let s in n)t[s]=n[s]}return t}function su(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var id={clone:Ps,merge:un},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yi=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends yi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ca=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var on=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},No=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case xc:r=t,l=2*e-n;break;case yc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case xc:a=t,o=2*n-e;break;case yc:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,f=(n-e)/(s-e),S=f*f,g=S*f,_=-d*g+2*d*S-d*f,M=(1+d)*g+(-1.5-2*d)*S+(-.5+d)*f+1,E=(-1-m)*g+(1.5+m)*S+.5*f,b=m*g-m*S;for(let C=0;C!==l;++C)r[C]=_*a[h+C]+M*a[c+C]+E*a[o+C]+b*a[u+C];return r}},Oo=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==l;++d)r[d]=a[c+d]*u+a[o+d]*h;return r}},Bo=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zo=class extends is{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-e)/(s-e),S=1-f;for(let g=0;g!==l;++g)r[g]=a[c+g]*S+a[o+g]*f;return r}let d=l*2,m=t-1;for(let f=0;f!==l;++f){let S=a[c+f],g=a[o+f],_=m*d+f*2,M=u[_],E=u[_+1],b=t*d+f*2,C=h[b],x=h[b+1],p=Tp(n,e,M,C,s);r[f]=sd(p,S,E,x,g)}return r}};function sd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Tp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=sd(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=wp(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ao(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Mo:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ge("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ao(this.settings)&&(ru(this.settings.inTangents,t),ru(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ao(this.settings)&&(au(this.settings.inTangents,t),au(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){me("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){me("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&mf(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){me("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let u=l*n,d=u-n,m=u+n;for(let f=0;f!==n;++f){let S=e[u+f];if(S!==e[d+f]||S!==e[m+f]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let u=l*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Mo;var ss=class extends Vn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Vr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="color";var Go=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="number";var Vo=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)On.slerpFlat(r,0,a,c-l,a,c,o);return r}},ha=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Vn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Vr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],f=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},da=class extends ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mc=new Be,ou=new k,lu=new k,qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(ou),lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(mc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oo=new k,lo=new On,ui=new k,fa=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oo,lo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(oo,lo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new k,cu=new $t,hu=new $t,xn=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,cu,hu),e.subVectors(hu,cu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Br*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pa=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ec=class extends qo{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Ec}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zs=-90,Js=1,dr=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new xn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let a=new xn(Zs,Js,t,e);a.layers=this.layers,this.add(a);let l=new xn(Zs,Js,t,e);l.layers=this.layers,this.add(l);let o=new xn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let c=new xn(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Yo=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",Ap=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",Rp="[^"+nh.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",ih),Pp=/(WCOD+)?/.source.replace("WCOD",Rp),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),Dp=new RegExp("^"+Cp+Pp+Ip+Lp+"$"),Np=["material","materials","bones","map"],co=["__proto__","constructor","prototype"],wc=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(t){let e=Dp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Np.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(co.includes(n)||co.includes(e.objectIndex)||co.includes(s)||co.includes(r)){me("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;me("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){me("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=wc;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sy=new Float32Array(1);var uu=new Be,fr=class{constructor(t,e,n=0,s=1/0){this.ray=new Qi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uu),this}intersectObject(t,e=!0,n=[]){return Tc(t,this,n,e),n.sort(du),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Tc(t[s],this,n,e);return n.sort(du),n}};function du(i,t){return i.distance-t.distance}function Tc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Tc(r[a],t,e,!0)}}var pr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ac=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ga=class extends ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function sh(i,t,e,n){let s=Up(n);switch(e){case Xc:return i*t;case Qo:return i*t/s.components*s.byteLength;case tl:return i*t/s.components*s.byteLength;case hs:return i*t*2/s.components*s.byteLength;case el:return i*t*2/s.components*s.byteLength;case qc:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case nl:return i*t*4/s.components*s.byteLength;case va:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:case al:return Math.max(i,16)*Math.max(t,8)/4;case il:case rl:return Math.max(i,8)*Math.max(t,8)/2;case ol:case ll:case hl:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cl:case Ea:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(i){switch(i){case An:case Gc:return{byteLength:1,components:1};case _r:case Vc:case ii:return{byteLength:2,components:1};case Ko:case jo:return{byteLength:2,components:4};case ni:case Jo:case Sn:return{byteLength:4,components:1};case Hc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ad(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vp(i){let t=new WeakMap;function e(o,c){let h=o.array,u=o.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,u),o.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let f=1;f<d.length;f++){let S=d[m],g=d[f];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++m,d[m]=g)}d.length=m+1;for(let f=0,S=d.length;f<S;f++){let g=d[f];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kp=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nm=`#ifdef USE_ANISOTROPY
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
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
#endif`,km=`uniform sampler2D dfgLUT;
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
}`,Gm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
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
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ug=`#ifdef USE_NORMALMAP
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
#endif`,dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform float backgroundBlurriness;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,Kg=`#define DISTANCE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,o0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,c0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,f0=`#define STANDARD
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
}`,p0=`#define TOON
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
}`,m0=`#define TOON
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
}`,g0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Hp,alphahash_pars_fragment:Wp,alphamap_fragment:Xp,alphamap_pars_fragment:qp,alphatest_fragment:Yp,alphatest_pars_fragment:$p,aomap_fragment:Zp,aomap_pars_fragment:Jp,batching_pars_vertex:Kp,batching_vertex:jp,begin_vertex:Qp,beginnormal_vertex:tm,bsdfs:em,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:sm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:am,clipping_planes_vertex:om,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:hm,color_vertex:um,common:dm,defaultnormal_vertex:fm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:_m,colorspace_fragment:xm,colorspace_pars_fragment:ym,envmap_fragment:vm,envmap_common_pars_fragment:Mm,envmap_pars_fragment:Sm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Nm,envmap_vertex:Em,fog_vertex:wm,fog_pars_vertex:Tm,fog_fragment:Am,fog_pars_fragment:Rm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Lm,lights_pars_begin:Dm,lights_toon_fragment:Um,lights_toon_pars_fragment:Fm,lights_phong_fragment:Om,lights_phong_pars_fragment:Bm,lights_physical_fragment:zm,lights_physical_pars_fragment:km,lights_fragment_begin:Gm,lights_fragment_maps:Vm,lights_fragment_end:Hm,lightprobes_pars_fragment:Wm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:$m,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:Km,map_particle_pars_fragment:jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:tg,morphinstance_vertex:eg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:ag,normal_fragment_maps:og,normal_pars_fragment:lg,normal_pars_vertex:cg,normal_vertex:hg,normalmap_pars_fragment:ug,clearcoat_normal_fragment_begin:dg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:_g,premultiplied_alpha_fragment:xg,project_vertex:yg,dithering_fragment:vg,dithering_pars_fragment:Mg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:wg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Ag,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Pg,skinnormal_vertex:Ig,specularmap_fragment:Lg,specularmap_pars_fragment:Dg,tonemapping_fragment:Ng,tonemapping_pars_fragment:Ug,transmission_fragment:Fg,transmission_pars_fragment:Og,uv_pars_fragment:Bg,uv_pars_vertex:zg,uv_vertex:kg,worldpos_vertex:Gg,background_vert:Vg,background_frag:Hg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:Yg,depth_vert:$g,depth_frag:Zg,distance_vert:Jg,distance_frag:Kg,equirect_vert:jg,equirect_frag:Qg,linedashed_vert:t0,linedashed_frag:e0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:s0,meshlambert_frag:r0,meshmatcap_vert:a0,meshmatcap_frag:o0,meshnormal_vert:l0,meshnormal_frag:c0,meshphong_vert:h0,meshphong_frag:u0,meshphysical_vert:d0,meshphysical_frag:f0,meshtoon_vert:p0,meshtoon_frag:m0,points_vert:g0,points_frag:_0,shadow_vert:x0,shadow_frag:y0,sprite_vert:v0,sprite_frag:M0},Pa=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new yi({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:ws});r.uniforms.tEquirect.value=e;let a=new Ce(s,r),l=e.minFilter;return e.minFilter===As&&(e.minFilter=yn),new dr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new Ce(new ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=od(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ad(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ol(i,t,e){return new Pa(i,{minFilter:As,generateMipmaps:t,type:ii,colorSpace:Hr,depthBuffer:e})}function vr(i,t,e){return new yi({name:i,uniforms:t,vertexShader:Te.cube_vert,fragmentShader:e,side:Qe,blending:ws,depthTest:!1,depthWrite:!1})}function ad(i){return vr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function od(i){return vr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var S0=256,ld=256,b0=512,oh=class{constructor(t){this._cubeMapGenerator=new Fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Aa(6/r),16),S0),l=Math.min(2*a,ld),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ol(a,!1,!1),n.texture.minFilter=yn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=E0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Aa(s),ld),b0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function E0(){return vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ee={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},bi={basic:{uniforms:un([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:un([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:un([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:un([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:un([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new ce(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:un([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:un([ee.points,ee.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:un([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:un([ee.common,ee.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:un([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:un([ee.sprite,ee.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:un([ee.common,ee.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:un([ee.lights,ee.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};bi.physical={uniforms:un([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var Nl={r:0,b:0,g:0},w0=new Be,Rd=new xe;Rd.set(-1,0,0,0,1,0,0,0,1);function T0(i,t,e,n,s,r){let a=new ce(0),l=s===!0?0:1,o,c,h=null,u=0,d=null,m=new WeakMap,f=null;function S(C){let x=C.isScene===!0?C.background:null;if(x&&x.isTexture){let p=x.mapping;(p===Ui||p===cs||p===xa||p===ya)&&C.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=g(C):x=t.get(x)}return x}function g(C){let x=C.background,p=m.get(C);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(C,p));let T=C.backgroundBlurriness;if(p.texture!==x||p.version!==x.pmremVersion||p.blurriness!==T){let U=x.image;if(!(U&&(x.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;f===null&&(f=new oh(i)),p.renderTarget=f.fromTexture(x,T,p.renderTarget),p.texture!==x&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),x.addEventListener("dispose",p.onTextureDispose),p.texture=x),p.version=x.pmremVersion,p.blurriness=T}return p.renderTarget.texture}function _(C){let x=!1,p=S(C);p===null?E(a,l):p&&p.isColor&&(E(p,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,x){let p=S(x);p&&p.isCubeTexture?(c===void 0&&(c=new Ce(new ns(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Ps(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,U,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(w0.makeRotationFromEuler(x.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rd),c.material.toneMapped=Pe.getTransfer(p.colorSpace)!==Oe,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(o===void 0&&(o=new Ce(new Gn(2,2),new yi({name:"BackgroundMaterial",uniforms:Ps(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=p,o.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,o.material.toneMapped=Pe.getTransfer(p.colorSpace)!==Oe,p.matrixAutoUpdate===!0&&p.updateMatrix(),o.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),o.layers.enableAll(),C.unshift(o,o.geometry,o.material,0,0,null))}function E(C,x){C.getRGB(Nl,eh(i)),e.buffers.color.setClear(Nl.r,Nl.g,Nl.b,x,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(C,x=1){a.set(C),l=x,E(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,E(a,l)},render:_,addToRenderList:M,dispose:b}}function A0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(X,Y,F,V,J){let B=!1,G=u(X,V,F,Y);r!==G&&(r=G,c(r.object)),B=m(X,V,F,J),B&&f(X,V,F,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(X,Y,F,V),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function o(){return i.createVertexArray()}function c(X){return i.bindVertexArray(X)}function h(X){return i.deleteVertexArray(X)}function u(X,Y,F,V){let J=V.wireframe===!0,B=n[Y.id];B===void 0&&(B={},n[Y.id]=B);let G=X.isInstancedMesh===!0?X.id:0,ht=B[G];ht===void 0&&(ht={},B[G]=ht);let H=ht[F.id];H===void 0&&(H={},ht[F.id]=H);let $=H[J];return $===void 0&&($=d(o()),H[J]=$),$}function d(X){let Y=[],F=[],V=[];for(let J=0;J<e;J++)Y[J]=0,F[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:F,attributeDivisors:V,object:X,attributes:{},index:null}}function m(X,Y,F,V){let J=r.attributes,B=Y.attributes,G=0,ht=F.getAttributes();for(let H in ht)if(ht[H].location>=0){let j=J[H],lt=B[H];if(lt===void 0&&(H==="instanceMatrix"&&X.instanceMatrix&&(lt=X.instanceMatrix),H==="instanceColor"&&X.instanceColor&&(lt=X.instanceColor)),j===void 0||j.attribute!==lt||lt&&j.data!==lt.data)return!0;G++}return r.attributesNum!==G||r.index!==V}function f(X,Y,F,V){let J={},B=Y.attributes,G=0,ht=F.getAttributes();for(let H in ht)if(ht[H].location>=0){let j=B[H];j===void 0&&(H==="instanceMatrix"&&X.instanceMatrix&&(j=X.instanceMatrix),H==="instanceColor"&&X.instanceColor&&(j=X.instanceColor));let lt={};lt.attribute=j,j&&j.data&&(lt.data=j.data),J[H]=lt,G++}r.attributes=J,r.attributesNum=G,r.index=V}function S(){let X=r.newAttributes;for(let Y=0,F=X.length;Y<F;Y++)X[Y]=0}function g(X){_(X,0)}function _(X,Y){let F=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;F[X]=1,V[X]===0&&(i.enableVertexAttribArray(X),V[X]=1),J[X]!==Y&&(i.vertexAttribDivisor(X,Y),J[X]=Y)}function M(){let X=r.newAttributes,Y=r.enabledAttributes;for(let F=0,V=Y.length;F<V;F++)Y[F]!==X[F]&&(i.disableVertexAttribArray(F),Y[F]=0)}function E(X,Y,F,V,J,B,G){G===!0?i.vertexAttribIPointer(X,Y,F,J,B):i.vertexAttribPointer(X,Y,F,V,J,B)}function b(X,Y,F,V){S();let J=V.attributes,B=F.getAttributes(),G=Y.defaultAttributeValues;for(let ht in B){let H=B[ht];if(H.location>=0){let $=J[ht];if($===void 0&&(ht==="instanceMatrix"&&X.instanceMatrix&&($=X.instanceMatrix),ht==="instanceColor"&&X.instanceColor&&($=X.instanceColor)),$!==void 0){let j=$.normalized,lt=$.itemSize,zt=t.get($);if(zt===void 0)continue;let et=zt.buffer,St=zt.type,Ct=zt.bytesPerElement,Vt=St===i.INT||St===i.UNSIGNED_INT||$.gpuType===Jo;if($.isInterleavedBufferAttribute){let wt=$.data,ie=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,nt=$.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let O=0;O<H.locationSize;O++)_(H.location+O,wt.meshPerAttribute);X.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let O=0;O<H.locationSize;O++)g(H.location+O);i.bindBuffer(i.ARRAY_BUFFER,et);for(let O=0;O<H.locationSize;O++)E(H.location+O,lt/H.locationSize,St,j,ie*Ct,(nt+lt/H.locationSize*O)*Ct,Vt)}else{if($.isInstancedBufferAttribute){for(let wt=0;wt<H.locationSize;wt++)_(H.location+wt,$.meshPerAttribute);X.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let wt=0;wt<H.locationSize;wt++)g(H.location+wt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let wt=0;wt<H.locationSize;wt++)E(H.location+wt,lt/H.locationSize,St,j,lt*Ct,lt/H.locationSize*wt*Ct,Vt)}}else if(G!==void 0){let j=G[ht];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(H.location,j);break;case 3:i.vertexAttrib3fv(H.location,j);break;case 4:i.vertexAttrib4fv(H.location,j);break;default:i.vertexAttrib1fv(H.location,j)}}}}M()}function C(){U();for(let X in n){let Y=n[X];for(let F in Y){let V=Y[F];for(let J in V){let B=V[J];for(let G in B)h(B[G].object),delete B[G];delete V[J]}}delete n[X]}}function x(X){if(n[X.id]===void 0)return;let Y=n[X.id];for(let F in Y){let V=Y[F];for(let J in V){let B=V[J];for(let G in B)h(B[G].object),delete B[G];delete V[J]}}delete n[X.id]}function p(X){for(let Y in n){let F=n[Y];for(let V in F){let J=F[V];if(J[X.id]===void 0)continue;let B=J[X.id];for(let G in B)h(B[G].object),delete B[G];delete J[X.id]}}}function T(X){for(let Y in n){let F=n[Y],V=X.isInstancedMesh===!0?X.id:0,J=F[V];if(J!==void 0){for(let B in J){let G=J[B];for(let ht in G)h(G[ht].object),delete G[ht];delete J[B]}delete F[V],Object.keys(F).length===0&&delete n[Y]}}}function U(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:U,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:x,releaseStatesOfObject:T,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:g,disableUnusedAttributes:M}}function R0(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function C0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==si&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let T=p===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==An&&p!==Sn&&!T&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:f,maxTextureSize:S,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:b,maxSamples:C,samples:x}}function P0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Un,l=new xe,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let f=u.clippingPlanes,S=u.clipIntersection,g=u.clipShadows,_=i.get(u);if(!s||f===null||f.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,E=M*4,b=_.clippingState||null;o.value=b,b=h(f,d,E,m);for(let C=0;C!==E;++C)b[C]=e[C];_.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,f){let S=u!==null?u.length:0,g=null;if(S!==0){if(g=o.value,f!==!0||g===null){let _=m+S*4,M=d.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<_)&&(g=new Float32Array(_));for(let E=0,b=m;E!==S;++E,b+=4)a.copy(u[E]).applyMatrix4(M,l),a.normal.toArray(g,b),g[b+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var cd=256,I0=3,L0=20,Cd=256,Pd=16,D0=3,N0=new k,U0=new ce,yr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=N0}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,m=o.autoClearDepth,f=o.autoClearStencil,S=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,S===null&&(t.background=o.getClearColor(U0));let g=new dr(n,s,h);return g.position.copy(l),g.update(o,t),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=m,o.autoClearStencil=f,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cd,Aa(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===cs?this._setSize(t.image.length===0?cd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ol(t,!1,!1),n=Math.log2(t)-I0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ol(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=F0(),this._integrationMaterial=O0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Pd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-D0)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Cd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=B0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function F0(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cd}u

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
	`)}function O0(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pd}},`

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
	`)}function B0(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L0}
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
	`)}function z0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===xa||m===ya)if(t.has(d)){let f=t.get(d).texture;return l(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let S=new Pa(f.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",c),l(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,f=m===xa||m===ya,S=m===Ui||m===cs;if(f||S){let g=e.get(d),_=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new yr(i)),g=f?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let M=d.image;return f&&M&&M.height>0||S&&M&&o(M)?(n===null&&(n=new yr(i)),g=f?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function l(d,m){return m===xa?d.mapping=Ui:m===ya&&(d.mapping=cs),d}function o(d){let m=0,f=6;for(let S=0;S<f;S++)d[S]!==void 0&&m++;return m===f}function c(d){let m=d.target;m.removeEventListener("dispose",c);let f=t.get(m);f!==void 0&&(t.delete(m),f.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let f=e.get(m);f!==void 0&&(e.delete(m),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function k0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function G0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function l(f){o(f.target)}function o(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",l),delete s[f.id],a.unregister(f);let S=r.get(f);S&&(t.remove(S),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(f){let S=f.attributes;for(let g in S)t.update(S[g],i.ARRAY_BUFFER)}function u(f){let S=f.index,g=f.attributes.position,_=0;if(g===void 0)return;let M=S!==null?S.count:g.count-1,E=g.count>=65535?or:ar,b=new E(Math.ceil(M/3)*6,1),C=b.array;if(S!==null){let p=S.array;_=S.version;for(let T=0,U=0;T<M;T+=3){let P=p[T+0],X=p[T+1],Y=p[T+2];C[U++]=P,C[U++]=X,C[U++]=X,C[U++]=Y,C[U++]=Y,C[U++]=P}}else{_=g.version;for(let p=0,T=0;p<M;p+=3){let U=p+0,P=p+1,X=p+2;C[T++]=U,C[T++]=P,C[T++]=P,C[T++]=X,C[T++]=X,C[T++]=U}}b.version=_;let x=r.get(f);x&&t.remove(x),r.set(f,b)}function d(f){let S=r.get(f);if(S){let g=f.index;g!==null&&S.version<g.version&&u(f)}else u(f);return r.get(f)}function m(){for(let f in s){let S=s[f].deref();S!==void 0&&o(S)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function V0(i,t,e){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let S=0;for(let g=0;g<m;g++)S+=d[g];e.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function H0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function W0(i,t,e){let n=new WeakMap,s=new Ge;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let U=function(){p.dispose(),n.delete(l),l.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let m=l.morphAttributes.position!==void 0,f=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],E=0;m===!0&&(E=1),f===!0&&(E=2),S===!0&&(E=3);let b=l.attributes.position.count*E,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let x=new Float32Array(b*C*4*u),p=new qr(x,b,C,u);p.type=Sn,p.needsUpdate=!0;let T=E*4;for(let P=0;P<u;P++){let X=g[P],Y=_[P],F=M[P],V=b*C*4*P;for(let J=0;J<X.count;J++){let B=J*T;m===!0&&(s.fromBufferAttribute(X,J),x[V+B+0]=s.x,x[V+B+1]=s.y,x[V+B+2]=s.z,x[V+B+3]=0),f===!0&&(s.fromBufferAttribute(Y,J),x[V+B+4]=s.x,x[V+B+5]=s.y,x[V+B+6]=s.z,x[V+B+7]=0),S===!0&&(s.fromBufferAttribute(F,J),x[V+B+8]=s.x,x[V+B+9]=s.y,x[V+B+10]=s.z,x[V+B+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new $t(b,C)},n.set(l,d),l.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let f=l.morphTargetsRelative?1:1-m;o.getUniforms().setValue(i,"morphTargetBaseInfluence",f),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function X0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var q0={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[_a]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function Y0(i,t,e,n,s,r){let a=new Bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new He;h.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Se([0,2,0,0,2,0],2));let u=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ce(h,u),m=new pa(-1,1,1,-1,0,1),f=null,S=null,g=!1,_,M=null,E=[],b=!1,C=performance.now();this.setSize=function(x,p){a.setSize(x,p),l!==null&&l.setSize(x,p),o!==null&&o.setSize(x,p);for(let T=0;T<E.length;T++){let U=E[T];U.setSize&&U.setSize(x,p)}},this.setEffects=function(x){E=x,b=E.length>0&&E[0].isRenderPass===!0;let p=a.width,T=a.height;E.length>0&&l===null&&(l=new Bn(p,T,{type:ii,depthBuffer:!1,stencilBuffer:!1}),o=new Bn(p,T,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&E.some(P=>P.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Ni(p,T),r===!0&&(c.format=Mi,c.type=Rs)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let P=0;P<E.length;P++){let X=E[P];X.setSize&&X.setSize(p,T),U&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(x,p){if(g||x.toneMapping===vi&&E.length===0)return!1;if(M=p,p!==null){let T=p.width,U=p.height;(a.width!==T||a.height!==U)&&this.setSize(T,U)}return b===!1&&x.setRenderTarget(a),_=x.toneMapping,x.toneMapping=vi,!0},this.hasRenderPass=function(){return b},this.end=function(x){x.toneMapping=_,g=!0;let p=performance.now(),T=(p-C)/1e3;C=p;let U=a,P=l;for(let X=0;X<E.length;X++){let Y=E[X];Y.enabled!==!1&&(Y.render(x,P,U,T),Y.needsSwap!==!1&&(U=P,P=P===l?o:l))}if(f!==x.outputColorSpace||S!==x.toneMapping){f=x.outputColorSpace,S=x.toneMapping,u.defines={},Pe.getTransfer(f)===Oe&&(u.defines.SRGB_TRANSFER="");let X=q0[S];X&&(u.defines[X]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=U.texture,x.setRenderTarget(M),x.render(d,m),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Id=new vn,Ld=new Ni(1,1),Dd=new Kr(1),Nd=new qr,Ud=new Eo,Fd=new Jr,hd=[],ud=[],dd=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hd[s];if(r===void 0&&(r=new Float32Array(s),hd[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zl(i,t){let e=ud[t];e===void 0&&(e=new Int32Array(t),ud[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function j0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),en(e,n)}}function Q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;fd.set(n),i.uniformMatrix3fv(this.addr,!1,fd),en(e,n)}}function t_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;dd.set(n),i.uniformMatrix4fv(this.addr,!1,dd),en(e,n)}}function e_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function kl(i){return i.version===0&&(i.compareFunction=Zc,i.needsUpdate=!0),i}function c_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kl(Ld):r=Id,e.setTexture2D(t||r,s)}function h_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ud,s)}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kl(Dd):r=Fd,e.setTextureCube(t||r,s)}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nd,s)}function f_(i){switch(i){case 5126:return $0;case 35664:return Z0;case 35665:return J0;case 35666:return K0;case 35674:return j0;case 35675:return Q0;case 35676:return t_;case 5124:case 35670:return e_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return a_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}function p_(i,t){i.uniform1fv(this.addr,t)}function m_(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function g_(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function __(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function x_(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y_(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function v_(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function M_(i,t){i.uniform1iv(this.addr,t)}function S_(i,t){i.uniform2iv(this.addr,t)}function b_(i,t){i.uniform3iv(this.addr,t)}function E_(i,t){i.uniform4iv(this.addr,t)}function w_(i,t){i.uniform1uiv(this.addr,t)}function T_(i,t){i.uniform2uiv(this.addr,t)}function A_(i,t){i.uniform3uiv(this.addr,t)}function R_(i,t){i.uniform4uiv(this.addr,t)}function C_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kl(Ld):a=Id;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function P_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ud,r[a])}function I_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=kl(Dd):a=Fd;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function L_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nd,r[a])}function D_(i){switch(i){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return __;case 35674:return x_;case 35675:return y_;case 35676:return v_;case 5124:case 35670:return M_;case 35667:case 35671:return S_;case 35668:case 35672:return b_;case 35669:case 35673:return E_;case 5125:return w_;case 36294:return T_;case 36295:return A_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return L_}}var lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=f_(e.type)}},ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D_(e.type)}},hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},rh=/(\w+)(\])?(\[|\.)?/g;function md(i,t){i.seq.push(t),i.map[t.id]=t}function N_(i,t,e){let n=i.name,s=n.length;for(rh.lastIndex=0;;){let r=rh.exec(n),a=rh.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){md(e,c===void 0?new lh(l,i,t):new ch(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new hh(l),md(e,u)),e=u}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);N_(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function gd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var U_=37297,F_=0;function O_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var _d=new xe;function B_(i){Pe._getMatrix(_d,Pe.workingColorSpace,i);let t=`mat3( ${_d.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+O_(i.getShaderSource(t),l)}else return r}function z_(i,t){let e=B_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k_={[Dc]:"Linear",[Nc]:"Reinhard",[Uc]:"Cineon",[_a]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};function G_(i,t){let e=k_[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new k;function V_(){Pe.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function W_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Ca(i){return i!==""}function yd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(i){return i.replace(q_,Y_)}function Y_(i,t){let e=Te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uh(e)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(i){return i.replace($_,Z_)}function Z_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var J_={[Es]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function K_(i){return J_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var j_={[cs]:"ENVMAP_MODE_REFRACTION"};function Q_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":j_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tx={[$o]:"ENVMAP_BLENDING_MULTIPLY",[Nu]:"ENVMAP_BLENDING_MIX",[Uu]:"ENVMAP_BLENDING_ADD"};function ex(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tx[i.combine]||"ENVMAP_BLENDING_NONE"}function nx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=K_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q_(e),u=ex(e),d=H_(e),m=W_(r),f=s.createProgram(),S,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ca).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ca).join(`
`),g.length>0&&(g+=`
`)):(S=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),g=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Te.tonemapping_pars_fragment:"",e.toneMapping!==vi?G_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,z_("linearToOutputTexel",e.outputColorSpace),V_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ca).join(`
`)),a=uh(a),a=yd(a,e),a=vd(a,e),l=uh(l),l=yd(l,e),l=vd(l,e),a=Md(a),l=Md(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=_+S+a,E=_+g+l,b=gd(s,s.VERTEX_SHADER,M),C=gd(s,s.FRAGMENT_SHADER,E);s.attachShader(f,b),s.attachShader(f,C),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function x(P){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(f)||"",Y=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(C)||"",V=X.trim(),J=Y.trim(),B=F.trim(),G=!0,ht=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,b,C);else{let H=xd(s,b,"vertex"),$=xd(s,C,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+H+`
`+$)}else V!==""?ge("WebGLProgram: Program Info Log:",V):(J===""||B==="")&&(ht=!1);ht&&(P.diagnostics={runnable:G,programLog:V,vertexShader:{log:J,prefix:S},fragmentShader:{log:B,prefix:g}})}s.deleteShader(b),s.deleteShader(C),p=new xr(s,f),T=X_(s,f)}let p;this.getUniforms=function(){return p===void 0&&x(this),p};let T;this.getAttributes=function(){return T===void 0&&x(this),T};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(f,U_)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F_++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=C,this}var ix=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fh(t),e.set(t,n)),n}},fh=class{constructor(t){this.id=ix++,this.code=t,this.usedTimes=0}};function sx(i){return i===hs||i===Ea||i===wa}function rx(i,t,e,n,s,r){let a=new sr,l=new dh,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return o.add(p),p===0?"uv":`uv${p}`}function f(p,T,U,P,X,Y){let F=P.fog,V=X.geometry,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?P.environment:null,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,G=t.get(p.envMap||J,B),ht=d[p.type],H=n.precision;p.precision!==null&&(H=n.getMaxPrecision(p.precision),H!==p.precision&&ge("WebGLProgram.getParameters:",p.precision,"not supported, using",H,"instead."));let $=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,j=$!==void 0?$.length:0,lt=0;V.morphAttributes.position!==void 0&&(lt=1),V.morphAttributes.normal!==void 0&&(lt=2),V.morphAttributes.color!==void 0&&(lt=3);let zt,et,St,Ct;if(ht){let Zt=bi[ht];zt=Zt.vertexShader,et=Zt.fragmentShader}else{zt=p.vertexShader,et=p.fragmentShader;let Zt=l.getVertexShaderStage(p),ve=l.getFragmentShaderStage(p);l.update(p,Zt,ve),St=Zt.id,Ct=ve.id}let Vt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),ie=X.isInstancedMesh===!0,nt=X.isBatchedMesh===!0,O=!!p.map,ct=!!p.matcap,bt=!!G,Et=bt&&G.isPMREMTexture===!0,te=!!p.aoMap,Kt=!!p.lightMap,_e=!!p.bumpMap&&p.wireframe===!1,he=!!p.normalMap,Ie=!!p.displacementMap,Re=!!p.emissiveMap,ye=!!p.metalnessMap,De=!!p.roughnessMap,Tt=p.anisotropy>0,L=p.clearcoat>0,qt=p.diffuseRoughness>0,Pt=p.dispersion>0,Ht=p.retroreflectivity>0,pt=p.iridescence>0,le=p.sheen>0,_t=p.transmission>0,It=Tt&&!!p.anisotropyMap,A=L&&!!p.clearcoatMap,v=L&&!!p.clearcoatNormalMap,Q=L&&!!p.clearcoatRoughnessMap,yt=qt&&!!p.diffuseRoughnessMap,gt=pt&&!!p.iridescenceMap,Lt=pt&&!!p.iridescenceThicknessMap,xt=le&&!!p.sheenColorMap,rt=le&&!!p.sheenRoughnessMap,st=!!p.specularMap,Ut=!!p.specularColorMap,Gt=!!p.specularIntensityMap,D=_t&&!!p.transmissionMap,ut=_t&&!!p.thicknessMap,At=!!p.gradientMap,Ft=!!p.alphaMap,Wt=p.alphaTest>0,Yt=!!p.alphaHash,ue=!!p.extensions,Rt=vi;p.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let ne=Et?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,se={shaderID:ht,shaderType:p.type,shaderName:p.name,vertexShader:zt,fragmentShader:et,defines:p.defines,customVertexShaderID:St,customFragmentShaderID:Ct,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:H,batching:nt,batchingColor:nt&&X._colorsTexture!==null,instancing:ie,instancingColor:ie&&X.instanceColor!==null,instancingMorph:ie&&X.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:O,matcap:ct,envMap:bt,envMapMode:bt&&G.mapping,envMapPMREM:Et,envMapMaxLod:Et?ne.length-1:null,envMapSize:Et?ne[0].width:null,aoMap:te,lightMap:Kt,bumpMap:_e,normalMap:he,displacementMap:Ie,emissiveMap:Re,normalMapObjectSpace:he&&p.normalMapType===Bu,normalMapTangentSpace:he&&p.normalMapType===Ta,packedNormalMap:he&&p.normalMapType===Ta&&sx(p.normalMap.format),metalnessMap:ye,roughnessMap:De,anisotropy:Tt,anisotropyMap:It,clearcoat:L,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:Q,diffuseRoughness:qt,diffuseRoughnessMap:yt,dispersion:Pt,retroreflection:Ht,iridescence:pt,iridescenceMap:gt,iridescenceThicknessMap:Lt,sheen:le,sheenColorMap:xt,sheenRoughnessMap:rt,specularMap:st,specularColorMap:Ut,specularIntensityMap:Gt,transmission:_t,transmissionMap:D,thicknessMap:ut,gradientMap:At,opaque:p.transparent===!1&&p.blending===gr&&p.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Wt,alphaHash:Yt,combine:p.combine,mapUv:O&&m(p.map.channel),aoMapUv:te&&m(p.aoMap.channel),lightMapUv:Kt&&m(p.lightMap.channel),bumpMapUv:_e&&m(p.bumpMap.channel),normalMapUv:he&&m(p.normalMap.channel),displacementMapUv:Ie&&m(p.displacementMap.channel),emissiveMapUv:Re&&m(p.emissiveMap.channel),metalnessMapUv:ye&&m(p.metalnessMap.channel),roughnessMapUv:De&&m(p.roughnessMap.channel),anisotropyMapUv:It&&m(p.anisotropyMap.channel),clearcoatMapUv:A&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:rt&&m(p.sheenRoughnessMap.channel),specularMapUv:st&&m(p.specularMap.channel),specularColorMapUv:Ut&&m(p.specularColorMap.channel),specularIntensityMapUv:Gt&&m(p.specularIntensityMap.channel),transmissionMapUv:D&&m(p.transmissionMap.channel),thicknessMapUv:ut&&m(p.thicknessMap.channel),alphaMapUv:Ft&&m(p.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(he||Tt),vertexNormals:!!V.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!V.attributes.uv&&(O||Ft),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||V.attributes.normal===void 0&&he===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:lt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:O&&p.map.isVideoTexture===!0&&Pe.getTransfer(p.map.colorSpace)===Oe,decodeVideoTextureEmissive:Re&&p.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(p.emissiveMap.colorSpace)===Oe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Je,flipSided:p.side===Qe,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ue&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&p.extensions.multiDraw===!0||nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return se.vertexUv1s=o.has(1),se.vertexUv2s=o.has(2),se.vertexUv3s=o.has(3),o.clear(),se}function S(p){let T=[];if(p.shaderID?T.push(p.shaderID):(T.push(p.customVertexShaderID),T.push(p.customFragmentShaderID)),p.defines!==void 0)for(let U in p.defines)T.push(U),T.push(p.defines[U]);return p.isRawShaderMaterial===!1&&(g(T,p),_(T,p)),T.push(p.customProgramCacheKey),T.join()}function g(p,T){p.push(T.precision),p.push(T.outputColorSpace),p.push(T.envMapMode),p.push(T.envMapPMREM),p.push(T.envMapMaxLod),p.push(T.envMapSize),p.push(T.mapUv),p.push(T.alphaMapUv),p.push(T.lightMapUv),p.push(T.aoMapUv),p.push(T.bumpMapUv),p.push(T.normalMapUv),p.push(T.displacementMapUv),p.push(T.emissiveMapUv),p.push(T.metalnessMapUv),p.push(T.roughnessMapUv),p.push(T.anisotropyMapUv),p.push(T.clearcoatMapUv),p.push(T.clearcoatNormalMapUv),p.push(T.clearcoatRoughnessMapUv),p.push(T.diffuseRoughnessMapUv),p.push(T.iridescenceMapUv),p.push(T.iridescenceThicknessMapUv),p.push(T.sheenColorMapUv),p.push(T.sheenRoughnessMapUv),p.push(T.specularMapUv),p.push(T.specularColorMapUv),p.push(T.specularIntensityMapUv),p.push(T.transmissionMapUv),p.push(T.thicknessMapUv),p.push(T.combine),p.push(T.fogExp2),p.push(T.sizeAttenuation),p.push(T.morphTargetsCount),p.push(T.numSunLights),p.push(T.numDirLights),p.push(T.numPointLights),p.push(T.numSpotLights),p.push(T.numSpotLightMaps),p.push(T.numHemiLights),p.push(T.numRectAreaLights),p.push(T.numSunLightShadows),p.push(T.numDirLightShadows),p.push(T.numPointLightShadows),p.push(T.numSpotLightShadows),p.push(T.numSpotLightShadowsWithMaps),p.push(T.numLightProbeGrids),p.push(T.shadowMapType),p.push(T.toneMapping),p.push(T.numClippingPlanes),p.push(T.numClipIntersection),p.push(T.depthPacking)}function _(p,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){let T=d[p.type],U;if(T){let P=bi[T];U=id.clone(P.uniforms)}else U=p.uniforms;return U}function E(p,T){let U=h.get(T);return U!==void 0?++U.usedTimes:(U=new nx(i,T,p,s),c.push(U),h.set(T,U)),U}function b(p){if(--p.usedTimes===0){let T=c.indexOf(p);c[T]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function C(p){l.remove(p)}function x(){l.dispose()}return{getParameters:f,getProgramCacheKey:S,getUniforms:M,acquireProgram:E,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:x}}function ax(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ox(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ed(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function l(d,m,f,S,g,_){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:m,material:f,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:g,group:_},i[t]=M):(M.id=d.id,M.object=d,M.geometry=m,M.material=f,M.materialVariant=a(d),M.groupOrder=S,M.renderOrder=d.renderOrder,M.z=g,M.group=_),t++,M}function o(d,m,f,S,g,_,M){M.reversedDepth===!0&&(g=-g);let E=l(d,m,f,S,g,_);f.transmission>0?n.push(E):f.transparent===!0?s.push(E):e.push(E)}function c(d,m,f,S,g,_){let M=l(d,m,f,S,g,_);f.transmission>0?n.unshift(M):f.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,m){e.length>1&&e.sort(d||ox),n.length>1&&n.sort(m||bd),s.length>1&&s.sort(m||bd)}function u(){for(let d=t,m=i.length;d<m;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function lx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ed,i.set(n,[a])):s>=r.length?(a=new Ed,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ce};break;case"SpotLight":e={position:new k,direction:new k,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function hx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ux=0;function dx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fx(i){let t=new cx,e=hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Be,a=new Be;function l(c){let h=0,u=0,d=0,m=0,f=0,S=0,g=0,_=0,M=0,E=0,b=0,C=0,x=0,p=0,T=0,U=0;c.sort(dx);for(let X=0,Y=c.length;X<Y;X++){let F=c[X],V=F.color,J=F.intensity,B=F.distance,G=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===hs?G=F.shadow.map.texture:G=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=V.r*J,u+=V.g*J,d+=V.b*J;else if(F.isSunLight){let ht=t.get(F);if(ht.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,$=e.get(F);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[f]=$,n.sunShadowMap[f]=G;let j=H.getViewportCount();for(let lt=0;lt<j;lt++)n.sunShadowMatrix[S+lt]=H.getMatrix(lt),n.sunShadowCascade[S+lt]=H._cascadeData[lt];S+=j,f++}n.sun[m]=ht,m++}else if(F.isDirectionalLight){let ht=t.get(F);if(ht.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,$=e.get(F);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=F.shadow.matrix,C++}n.directional[g]=ht,g++}else if(F.isSpotLight){let ht=t.get(F);ht.position.setFromMatrixPosition(F.matrixWorld),ht.color.copy(V).multiplyScalar(J),ht.distance=B,ht.coneCos=Math.cos(F.angle),ht.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ht.decay=F.decay,n.spot[M]=ht;let H=F.shadow;if(F.map&&(n.spotLightMap[T]=F.map,T++,H.updateMatrices(F),F.castShadow&&U++),n.spotLightMatrix[M]=H.matrix,F.castShadow){let $=e.get(F);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=G,p++}M++}else if(F.isRectAreaLight){let ht=t.get(F);ht.color.copy(V).multiplyScalar(J),ht.halfWidth.set(F.width*.5,0,0),ht.halfHeight.set(0,F.height*.5,0),n.rectArea[E]=ht,E++}else if(F.isPointLight){let ht=t.get(F);if(ht.color.copy(F.color).multiplyScalar(F.intensity),ht.distance=F.distance,ht.decay=F.decay,F.castShadow){let H=F.shadow,$=e.get(F);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,n.pointShadow[_]=$,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=F.shadow.matrix,x++}n.point[_]=ht,_++}else if(F.isHemisphereLight){let ht=t.get(F);ht.skyColor.copy(F.color).multiplyScalar(J),ht.groundColor.copy(F.groundColor).multiplyScalar(J),n.hemi[b]=ht,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ee.LTC_FLOAT_1,n.rectAreaLTC2=ee.LTC_FLOAT_2):(n.rectAreaLTC1=ee.LTC_HALF_1,n.rectAreaLTC2=ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==m||P.directionalLength!==g||P.pointLength!==_||P.spotLength!==M||P.rectAreaLength!==E||P.hemiLength!==b||P.numSunShadows!==f||P.numDirectionalShadows!==C||P.numPointShadows!==x||P.numSpotShadows!==p||P.numSpotMaps!==T)&&(n.sun.length=m,n.directional.length=g,n.spot.length=M,n.rectArea.length=E,n.point.length=_,n.hemi.length=b,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+T-U,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=U,P.sunLength=m,P.directionalLength=g,P.pointLength=_,P.spotLength=M,P.rectAreaLength=E,P.hemiLength=b,P.numSunShadows=f,P.numDirectionalShadows=C,P.numPointShadows=x,P.numSpotShadows=p,P.numSpotMaps=T,n.version=ux++)}function o(c,h){let u=0,d=0,m=0,f=0,S=0,g=0,_=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let b=c[M];if(b.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(_),u++}else if(b.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),d++}else if(b.isSpotLight){let C=n.spot[f];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),f++}else if(b.isRectAreaLight){let C=n.rectArea[S];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(b.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(_),m++}else if(b.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(_),g++}}}return{setup:l,setupView:o,state:n}}function wd(i){let t=new fx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function o(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function px(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new wd(i),t.set(s,[l])):r>=a.length?(l=new wd(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gx=`uniform sampler2D shadow_pass;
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
}`,_x=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],xx=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Td=new Be,Ra=new k,ah=new k;function yx(i,t,e){let n=new ts,s=new $t,r=new $t,a=new Ge,l=new No,o=new Uo,c={},h=e.maxTextureSize,u={[ls]:Qe,[Qe]:ls,[Je]:Je},d=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:mx,fragmentShader:gx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let f=new He;f.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ce(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let _=this.type;this.render=function(x,p,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;this.type===mu&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let U=i.getRenderTarget(),P=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(ws),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let F=_!==this.type;F&&p.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(J=>J.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,J=x.length;V<J;V++){let B=x[V],G=B.shadow;if(G===void 0){ge("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ht=G.getFrameExtents();s.multiply(ht),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,G.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||F===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===mr){if(B.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Bn(s.x,s.y,{format:hs,type:ii,minFilter:yn,magFilter:yn,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new Ni(s.x,s.y,Sn),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=pi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=qe,G.map.depthTexture.magFilter=qe}else B.isPointLight?(G.map=new Pa(s.x),G.map.depthTexture=new Kr(s.x,ni)):(G.map=new Bn(s.x,s.y),G.map.depthTexture=new Ni(s.x,s.y,ni)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=pi,this.type===Es?(G.map.depthTexture.compareFunction=H?$c:Yc,G.map.depthTexture.minFilter=yn,G.map.depthTexture.magFilter=yn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=qe,G.map.depthTexture.magFilter=qe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,T);let j=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let lt=0;lt<$;lt++){let zt=G.getCamera(lt);if(B.isPointLight){let et=G.camera,St=G.matrix,Ct=B.distance||et.far;Ct!==et.far&&(et.far=Ct,et.updateProjectionMatrix()),Ra.setFromMatrixPosition(B.matrixWorld),et.position.copy(Ra),ah.copy(et.position),ah.add(_x[lt]),et.up.copy(xx[lt]),et.lookAt(ah),et.updateMatrixWorld(),St.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Td.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Td,et.coordinateSystem,et.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(G.map),i.clear());let et=G.getViewport(lt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),Y.viewport(a)}n=G.getFrustum(lt),b(p,T,zt,B,j,this.type)}G.isPointLightShadow!==!0&&this.type===mr&&M(G,T),G.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(U,P,X)};function M(x,p){let T=t.update(S);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,m.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),x.mapPass===null?x.mapPass=new Bn(s.x,s.y,{format:hs,type:ii}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),d.uniforms.shadow_pass.value=x.map.depthTexture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(p,null,T,d,S,null),m.uniforms.shadow_pass.value=x.mapPass.texture,m.uniforms.resolution.value.set(x.map.width,x.map.height),m.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(p,null,T,m,S,null)}function E(x,p,T,U){let P=null,X=T.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(X!==void 0)P=X;else if(P=T.isPointLight===!0?o:l,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let Y=P.uuid,F=p.uuid,V=c[Y];V===void 0&&(V={},c[Y]=V);let J=V[F];J===void 0&&(J=P.clone(),V[F]=J,p.addEventListener("dispose",C)),P=J}if(P.visible=p.visible,P.wireframe=p.wireframe,U===mr?P.side=p.shadowSide!==null?p.shadowSide:p.side:P.side=p.shadowSide!==null?p.shadowSide:u[p.side],P.alphaMap=p.alphaMap,P.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,P.map=p.map,P.clipShadows=p.clipShadows,P.clippingPlanes=p.clippingPlanes,P.clipIntersection=p.clipIntersection,P.displacementMap=p.displacementMap,P.displacementScale=p.displacementScale,P.displacementBias=p.displacementBias,P.wireframeLinewidth=p.wireframeLinewidth,P.linewidth=p.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let Y=i.properties.get(P);Y.light=T}return P}function b(x,p,T,U,P,X){if(x.visible===!1)return;if(x.layers.test(P)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&X===mr)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,x.matrixWorld);let V=t.update(x),J=x.material;if(Array.isArray(J)){let B=V.groups;for(let G=0,ht=B.length;G<ht;G++){let H=B[G],$=J[H.materialIndex];if($&&$.visible){let j=E(x,$,U,X);x.onBeforeShadow(i,x,p,T,V,j,H),i.renderBufferDirect(T,null,V,j,x,H),x.onAfterShadow(i,x,p,T,V,j,H)}}}else if(J.visible){let B=E(x,J,U,X);x.onBeforeShadow(i,x,p,T,V,B,null),i.renderBufferDirect(T,null,V,B,x,null),x.onAfterShadow(i,x,p,T,V,B,null)}}let F=x.children;for(let V=0,J=F.length;V<J;V++)b(F[V],p,T,U,P,X)}function C(x){x.target.removeEventListener("dispose",C);for(let T in c){let U=c[T],P=x.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function vx(i,t){function e(){let D=!1,ut=new Ge,At=null,Ft=new Ge(0,0,0,0);return{setMask:function(Wt){At!==Wt&&!D&&(i.colorMask(Wt,Wt,Wt,Wt),At=Wt)},setLocked:function(Wt){D=Wt},setClear:function(Wt,Yt,ue,Rt,ne){ne===!0&&(Wt*=Rt,Yt*=Rt,ue*=Rt),ut.set(Wt,Yt,ue,Rt),Ft.equals(ut)===!1&&(i.clearColor(Wt,Yt,ue,Rt),Ft.copy(ut))},reset:function(){D=!1,At=null,Ft.set(-1,0,0,0)}}}function n(){let D=!1,ut=!1,At=null,Ft=null,Wt=null;return{setReversed:function(Yt){if(ut!==Yt){let ue=t.get("EXT_clip_control");Yt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),ut=Yt;let Rt=Wt;Wt=null,this.setClear(Rt)}},getReversed:function(){return ut},setTest:function(Yt){Yt?wt(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(Yt){At!==Yt&&!D&&(i.depthMask(Yt),At=Yt)},setFunc:function(Yt){if(ut&&(Yt=Zu[Yt]),Ft!==Yt){switch(Yt){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=Yt}},setLocked:function(Yt){D=Yt},setClear:function(Yt){Wt!==Yt&&(Wt=Yt,ut&&(Yt=1-Yt),i.clearDepth(Yt))},reset:function(){D=!1,At=null,Ft=null,Wt=null,ut=!1}}}function s(){let D=!1,ut=null,At=null,Ft=null,Wt=null,Yt=null,ue=null,Rt=null,ne=null;return{setTest:function(se){D||(se?wt(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(se){ut!==se&&!D&&(i.stencilMask(se),ut=se)},setFunc:function(se,Zt,ve){(At!==se||Ft!==Zt||Wt!==ve)&&(i.stencilFunc(se,Zt,ve),At=se,Ft=Zt,Wt=ve)},setOp:function(se,Zt,ve){(Yt!==se||ue!==Zt||Rt!==ve)&&(i.stencilOp(se,Zt,ve),Yt=se,ue=Zt,Rt=ve)},setLocked:function(se){D=se},setClear:function(se){ne!==se&&(i.clearStencil(se),ne=se)},reset:function(){D=!1,ut=null,At=null,Ft=null,Wt=null,Yt=null,ue=null,Rt=null,ne=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,h={},u={},d={},m=new WeakMap,f=[],S=null,g=!1,_=null,M=null,E=null,b=null,C=null,x=null,p=null,T=new ce(0,0,0),U=0,P=!1,X=null,Y=null,F=null,V=null,J=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ht=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=ht>=1):H.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=ht>=2);let $=null,j={},lt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),et=new Ge().fromArray(lt),St=new Ge().fromArray(zt);function Ct(D,ut,At,Ft){let Wt=new Uint8Array(4),Yt=i.createTexture();i.bindTexture(D,Yt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<At;ue++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,Wt):i.texImage2D(ut+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Wt);return Yt}let Vt={};Vt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),wt(i.DEPTH_TEST),a.setFunc(Qs),he(!1),Ie(Rc),wt(i.CULL_FACE),Kt(ws);function wt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function ie(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function nt(D,ut){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ut&&d[i.READ_FRAMEBUFFER]===ut?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ut),d[i.DRAW_FRAMEBUFFER]=ut,d[i.READ_FRAMEBUFFER]=ut,!0):d[D]===ut?!1:(i.bindFramebuffer(D,ut),d[D]=ut,!0)}function O(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function ct(D,ut){let At=f,Ft=!1;if(D){At=m.get(ut),At===void 0&&(At=[],m.set(ut,At));let Wt=D.textures;if(At.length!==Wt.length||At[0]!==i.COLOR_ATTACHMENT0){for(let Yt=0,ue=Wt.length;Yt<ue;Yt++)At[Yt]=i.COLOR_ATTACHMENT0+Yt;At.length=Wt.length,Ft=!0}}else At[0]!==i.BACK&&(At[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(At)}function bt(D){return S!==D?(i.useProgram(D),S=D,!0):!1}let Et={[Ts]:i.FUNC_ADD,[_u]:i.FUNC_SUBTRACT,[xu]:i.FUNC_REVERSE_SUBTRACT};Et[yu]=i.MIN,Et[vu]=i.MAX;let te={[Mu]:i.ZERO,[Su]:i.ONE,[bu]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[Cu]:i.SRC_ALPHA_SATURATE,[Au]:i.DST_COLOR,[wu]:i.DST_ALPHA,[Eu]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[Ru]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Pu]:i.CONSTANT_COLOR,[Iu]:i.ONE_MINUS_CONSTANT_COLOR,[Lu]:i.CONSTANT_ALPHA,[Du]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(D,ut,At,Ft,Wt,Yt,ue,Rt,ne,se){if(D===ws){g===!0&&(ie(i.BLEND),g=!1);return}if(g===!1&&(wt(i.BLEND),g=!0),D!==gu){if(D!==_||se!==P){if((M!==Ts||C!==Ts)&&(i.blendEquation(i.FUNC_ADD),M=Ts,C=Ts),se)switch(D){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:me("WebGLState: Invalid blending: ",D);break}else switch(D){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cc:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",D);break}E=null,b=null,x=null,p=null,T.set(0,0,0),U=0,_=D,P=se}return}Wt=Wt||ut,Yt=Yt||At,ue=ue||Ft,(ut!==M||Wt!==C)&&(i.blendEquationSeparate(Et[ut],Et[Wt]),M=ut,C=Wt),(At!==E||Ft!==b||Yt!==x||ue!==p)&&(i.blendFuncSeparate(te[At],te[Ft],te[Yt],te[ue]),E=At,b=Ft,x=Yt,p=ue),(Rt.equals(T)===!1||ne!==U)&&(i.blendColor(Rt.r,Rt.g,Rt.b,ne),T.copy(Rt),U=ne),_=D,P=!1}function _e(D,ut){D.side===Je?ie(i.CULL_FACE):wt(i.CULL_FACE);let At=D.side===Qe;ut&&(At=!At),he(At),D.blending===gr&&D.transparent===!1?Kt(ws):Kt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Ft=D.stencilWrite;l.setTest(Ft),Ft&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ye(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(D){X!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),X=D)}function Ie(D){D!==fu?(wt(i.CULL_FACE),D!==Y&&(D===Rc?i.cullFace(i.BACK):D===pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),Y=D}function Re(D){D!==F&&(G&&i.lineWidth(D),F=D)}function ye(D,ut,At){D?(wt(i.POLYGON_OFFSET_FILL),(V!==ut||J!==At)&&(V=ut,J=At,a.getReversed()&&(ut=-ut,At=-At),i.polygonOffset(ut,At))):ie(i.POLYGON_OFFSET_FILL)}function De(D){D?wt(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function Tt(D){D===void 0&&(D=i.TEXTURE0+B-1),$!==D&&(i.activeTexture(D),$=D)}function L(D,ut,At){At===void 0&&($===null?At=i.TEXTURE0+B-1:At=$);let Ft=j[At];Ft===void 0&&(Ft={type:void 0,texture:void 0},j[At]=Ft),(Ft.type!==D||Ft.texture!==ut)&&($!==At&&(i.activeTexture(At),$=At),i.bindTexture(D,ut||Vt[D]),Ft.type=D,Ft.texture=ut)}function qt(){let D=j[$];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(D){me("WebGLState:",D)}}function Ht(){try{i.compressedTexImage3D(...arguments)}catch(D){me("WebGLState:",D)}}function pt(){try{i.texSubImage2D(...arguments)}catch(D){me("WebGLState:",D)}}function le(){try{i.texSubImage3D(...arguments)}catch(D){me("WebGLState:",D)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(D){me("WebGLState:",D)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(D){me("WebGLState:",D)}}function A(){try{i.texStorage2D(...arguments)}catch(D){me("WebGLState:",D)}}function v(){try{i.texStorage3D(...arguments)}catch(D){me("WebGLState:",D)}}function Q(){try{i.texImage2D(...arguments)}catch(D){me("WebGLState:",D)}}function yt(){try{i.texImage3D(...arguments)}catch(D){me("WebGLState:",D)}}function gt(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function Lt(D,ut){u[D]!==ut&&(i.pixelStorei(D,ut),u[D]=ut)}function xt(D){et.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),et.copy(D))}function rt(D){St.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),St.copy(D))}function st(D,ut){let At=c.get(ut);At===void 0&&(At=new WeakMap,c.set(ut,At));let Ft=At.get(D);Ft===void 0&&(Ft=i.getUniformBlockIndex(ut,D.name),i.uniformBlockBinding(ut,Ft,Ft),At.set(D,Ft))}function Ut(D,ut,At){let Wt=c.get(ut).get(D);o[Wt]!==At&&(i.bindBufferBase(i.UNIFORM_BUFFER,Wt,At),o[Wt]=At)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,j={},d={},o={},m=new WeakMap,f=[],S=null,g=!1,_=null,M=null,E=null,b=null,C=null,x=null,p=null,T=new ce(0,0,0),U=0,P=!1,X=null,Y=null,F=null,V=null,J=null,et.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:wt,disable:ie,bindFramebuffer:nt,getBoundFramebuffer:O,drawBuffers:ct,useProgram:bt,setBlending:Kt,setMaterial:_e,setFlipSided:he,setCullFace:Ie,setLineWidth:Re,setPolygonOffset:ye,setScissorTest:De,activeTexture:Tt,bindTexture:L,unbindTexture:qt,compressedTexImage2D:Pt,compressedTexImage3D:Ht,texImage2D:Q,texImage3D:yt,pixelStorei:Lt,getParameter:gt,updateUBOMapping:st,uniformBlockBinding:Ut,texStorage2D:A,texStorage3D:v,texSubImage2D:pt,texSubImage3D:le,compressedTexSubImage2D:_t,compressedTexSubImage3D:It,scissor:xt,viewport:rt,reset:Gt}}function Mx(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,u=new Set,d,m=new WeakMap,f=new Set,S=new FinalizationRegistry(A=>f.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,v){return g?new OffscreenCanvas(A,v):Xr("canvas")}function M(A,v,Q){let yt=1,gt=It(A);if((gt.width>Q||gt.height>Q)&&(yt=Q/Math.max(gt.width,gt.height)),yt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Lt=Math.floor(yt*gt.width),xt=Math.floor(yt*gt.height);d===void 0&&(d=_(Lt,xt));let rt=v?_(Lt,xt):d;return rt.width=Lt,rt.height=xt,rt.getContext("2d").drawImage(A,0,0,Lt,xt),ge("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Lt+"x"+xt+")."),rt}else return"data"in A&&ge("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),A;return A}function E(A){return A.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){i.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,v,Q,yt,gt,Lt=!1){if(A!==null){if(i[A]!==void 0)return i[A];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xt;yt&&(xt=t.get("EXT_texture_norm16"),xt||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=v;if(v===i.RED&&(Q===i.FLOAT&&(rt=i.R32F),Q===i.HALF_FLOAT&&(rt=i.R16F),Q===i.UNSIGNED_BYTE&&(rt=i.R8),Q===i.UNSIGNED_SHORT&&xt&&(rt=xt.R16_EXT),Q===i.SHORT&&xt&&(rt=xt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(rt=i.R8UI),Q===i.UNSIGNED_SHORT&&(rt=i.R16UI),Q===i.UNSIGNED_INT&&(rt=i.R32UI),Q===i.BYTE&&(rt=i.R8I),Q===i.SHORT&&(rt=i.R16I),Q===i.INT&&(rt=i.R32I)),v===i.RG&&(Q===i.FLOAT&&(rt=i.RG32F),Q===i.HALF_FLOAT&&(rt=i.RG16F),Q===i.UNSIGNED_BYTE&&(rt=i.RG8),Q===i.UNSIGNED_SHORT&&xt&&(rt=xt.RG16_EXT),Q===i.SHORT&&xt&&(rt=xt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Q===i.UNSIGNED_INT&&(rt=i.RG32UI),Q===i.BYTE&&(rt=i.RG8I),Q===i.SHORT&&(rt=i.RG16I),Q===i.INT&&(rt=i.RG32I)),v===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Q===i.UNSIGNED_INT&&(rt=i.RGB32UI),Q===i.BYTE&&(rt=i.RGB8I),Q===i.SHORT&&(rt=i.RGB16I),Q===i.INT&&(rt=i.RGB32I)),v===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Q===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Q===i.BYTE&&(rt=i.RGBA8I),Q===i.SHORT&&(rt=i.RGBA16I),Q===i.INT&&(rt=i.RGBA32I)),v===i.RGB&&(Q===i.UNSIGNED_SHORT&&xt&&(rt=xt.RGB16_EXT),Q===i.SHORT&&xt&&(rt=xt.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),v===i.RGBA){let st=Lt?Wr:Pe.getTransfer(gt);Q===i.FLOAT&&(rt=i.RGBA32F),Q===i.HALF_FLOAT&&(rt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(rt=st===Oe?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&xt&&(rt=xt.RGBA16_EXT),Q===i.SHORT&&xt&&(rt=xt.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function p(A,v){let Q;return A?v===null||v===ni||v===Rs?Q=i.DEPTH24_STENCIL8:v===Sn?Q=i.DEPTH32F_STENCIL8:v===_r&&(Q=i.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ni||v===Rs?Q=i.DEPTH_COMPONENT24:v===Sn?Q=i.DEPTH_COMPONENT32F:v===_r&&(Q=i.DEPTH_COMPONENT16),Q}function T(A,v){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==qe&&A.minFilter!==yn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function U(A){let v=new WeakRef(A);n.get(A).__ref=v,f.add(v),S.register(A,v,v)}function P(A){let v=n.get(A).__ref;v!==void 0&&(f.delete(v),S.unregister(v))}function X(A){F(A.target)}function Y(A){V(A.target)}function F(A){A.removeEventListener("dispose",X),P(A),B(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function V(A){A.removeEventListener("dispose",Y),P(A),ht(A)}function J(){for(let A of f){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?V(v):F(v))}f.clear(),u.clear()}function B(A){let v=n.get(A);if(v.__webglInit===void 0)return;let Q=A.source,yt=m.get(Q);if(yt){let gt=yt[v.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&G(A),Object.keys(yt).length===0&&m.delete(Q)}n.remove(A)}function G(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let Q=A.source,yt=m.get(Q);delete yt[v.__cacheKey],a.memory.textures--}function ht(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let Q=A.depthTexture;if(Q&&Q.renderTarget===A&&F(Q),A.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(v.__webglFramebuffer[gt]))for(let Lt=0;Lt<v.__webglFramebuffer[gt].length;Lt++)i.deleteFramebuffer(v.__webglFramebuffer[gt][Lt]);else i.deleteFramebuffer(v.__webglFramebuffer[gt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[gt])}else{if(Array.isArray(v.__webglFramebuffer))for(let gt=0;gt<v.__webglFramebuffer.length;gt++)i.deleteFramebuffer(v.__webglFramebuffer[gt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let gt=0;gt<v.__webglColorRenderbuffer.length;gt++)v.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[gt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let yt=A.textures;for(let gt=0,Lt=yt.length;gt<Lt;gt++){let xt=n.get(yt[gt]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(yt[gt])}n.remove(A)}let H=0;function $(){H=0}function j(){return H}function lt(A){H=A}function zt(){let A=H;return A>=s.maxTextures&&ge("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,A}function et(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function St(A,v){let Q=n.get(A);if(A.isVideoTexture&&le(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&Q.__version!==A.version){let yt=A.image;if(yt===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(Q,A,v);return}}else A.isExternalTexture&&(Q.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+v)}function Ct(A,v){let Q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Q.__version!==A.version){Kt(Q,A,v);return}else A.isExternalTexture&&(Q.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+v)}function Vt(A,v){let Q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Q.__version!==A.version){Kt(Q,A,v);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+v)}function wt(A,v){let Q=n.get(A);if(A.version>0&&Q.__version!==A.version){_e(Q,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+v)}let ie={[ys]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},nt={[qe]:i.NEAREST,[Zo]:i.NEAREST_MIPMAP_NEAREST,[kc]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Fu]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},O={[ku]:i.NEVER,[Zc]:i.ALWAYS,[Gu]:i.LESS,[Yc]:i.LEQUAL,[Vu]:i.EQUAL,[$c]:i.GEQUAL,[Hu]:i.GREATER,[Wu]:i.NOTEQUAL};function ct(A,v){let Q=v.magFilter,yt=v.minFilter;if(v.type===Sn&&v.format!==pi&&v.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((Q!==qe||yt!==qe&&yt!==Zo)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=qe,yt=yt!==qe&&yt!==yn&&v.mipmaps.length>0?Zo:qe),i.texParameteri(A,i.TEXTURE_WRAP_S,ie[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ie[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ie[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,nt[Q]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,nt[yt]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,O[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===qe||v.minFilter!==kc&&v.minFilter!==As||v.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function bt(A,v){let Q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",X),U(v));let yt=v.source,gt=m.get(yt);gt===void 0&&(gt={},m.set(yt,gt));let Lt=et(v);if(Lt!==A.__cacheKey){gt[Lt]===void 0&&(gt[Lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),gt[Lt].usedTimes++;let xt=gt[A.__cacheKey];xt!==void 0&&(gt[A.__cacheKey].usedTimes--,xt.usedTimes===0&&G(v)),A.__cacheKey=Lt,A.__webglTexture=gt[Lt].texture}return Q}function Et(A,v,Q){return Math.floor(Math.floor(A/Q)/v)}function te(A,v,Q,yt){let Lt=A.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,Q,yt,v.data);else{Lt.sort((Gt,D)=>Gt.start-D.start);let xt=0;for(let Gt=1;Gt<Lt.length;Gt++){let D=Lt[xt],ut=Lt[Gt],At=D.start+D.count,Ft=Et(ut.start,v.width,4),Wt=Et(D.start,v.width,4);ut.start<=At+1&&Ft===Wt&&Et(ut.start+ut.count-1,v.width,4)===Ft?D.count=Math.max(D.count,ut.start+ut.count-D.start):(++xt,Lt[xt]=ut)}Lt.length=xt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Gt=0,D=Lt.length;Gt<D;Gt++){let ut=Lt[Gt],At=Math.floor(ut.start/4),Ft=Math.ceil(ut.count/4),Wt=At%v.width,Yt=Math.floor(At/v.width),ue=Ft,Rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(i.TEXTURE_2D,0,Wt,Yt,ue,Rt,Q,yt,v.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut)}}function Kt(A,v,Q){let yt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(yt=i.TEXTURE_3D);let gt=bt(A,v),Lt=v.source;e.bindTexture(yt,A.__webglTexture,i.TEXTURE0+Q);let xt=n.get(Lt);if(Lt.version!==xt.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Rt=Pe.getPrimaries(Pe.workingColorSpace),ne=v.colorSpace===Fi?null:Pe.getPrimaries(v.colorSpace),se=v.colorSpace===Fi||Rt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let st=M(v.image,!1,s.maxTextureSize);st=_t(v,st);let Ut=r.convert(v.format,v.colorSpace),Gt=r.convert(v.type),D=x(v.internalFormat,Ut,Gt,v.normalized,v.colorSpace,v.isVideoTexture);ct(yt,v);let ut,At=v.mipmaps,Ft=v.isVideoTexture!==!0,Wt=xt.__version===void 0||gt===!0,Yt=Lt.dataReady,ue=T(v,st);if(v.isDepthTexture)D=p(v.format===Mi,v.type),Wt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,D,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,D,st.width,st.height,0,Ut,Gt,null));else if(v.isDataTexture)if(At.length>0){Ft&&Wt&&e.texStorage2D(i.TEXTURE_2D,ue,D,At[0].width,At[0].height);for(let Rt=0,ne=At.length;Rt<ne;Rt++)ut=At[Rt],Ft?Yt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,ut.width,ut.height,Ut,Gt,ut.data):e.texImage2D(i.TEXTURE_2D,Rt,D,ut.width,ut.height,0,Ut,Gt,ut.data);v.generateMipmaps=!1}else Ft?(Wt&&e.texStorage2D(i.TEXTURE_2D,ue,D,st.width,st.height),Yt&&te(v,st,Ut,Gt)):e.texImage2D(i.TEXTURE_2D,0,D,st.width,st.height,0,Ut,Gt,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ft&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,D,At[0].width,At[0].height,st.depth);for(let Rt=0,ne=At.length;Rt<ne;Rt++)if(ut=At[Rt],v.format!==si)if(Ut!==null)if(Ft){if(Yt)if(v.layerUpdates.size>0){let se=sh(ut.width,ut.height,v.format,v.type);for(let Zt of v.layerUpdates){let ve=ut.data.subarray(Zt*se/ut.data.BYTES_PER_ELEMENT,(Zt+1)*se/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,Zt,ut.width,ut.height,1,Ut,ve)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,ut.width,ut.height,st.depth,Ut,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,D,ut.width,ut.height,st.depth,0,ut.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?Yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,ut.width,ut.height,st.depth,Ut,Gt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,D,ut.width,ut.height,st.depth,0,Ut,Gt,ut.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Ft&&Wt&&e.texStorage2D(i.TEXTURE_2D,ue,D,At[0].width,At[0].height);for(let Rt=0,ne=At.length;Rt<ne;Rt++)ut=At[Rt],v.format!==si?Ut!==null?Ft?Yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,ut.width,ut.height,Ut,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,D,ut.width,ut.height,0,ut.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?Yt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,ut.width,ut.height,Ut,Gt,ut.data):e.texImage2D(i.TEXTURE_2D,Rt,D,ut.width,ut.height,0,Ut,Gt,ut.data)}else if(v.isDataArrayTexture)if(Ft){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,D,st.width,st.height,st.depth),Yt)if(v.layerUpdates.size>0){let Rt=sh(st.width,st.height,v.format,v.type);for(let ne of v.layerUpdates){let se=st.data.subarray(ne*Rt/st.data.BYTES_PER_ELEMENT,(ne+1)*Rt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,st.width,st.height,1,Ut,Gt,se)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Ut,Gt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,st.width,st.height,st.depth,0,Ut,Gt,st.data);else if(v.isData3DTexture)Ft?(Wt&&e.texStorage3D(i.TEXTURE_3D,ue,D,st.width,st.height,st.depth),Yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Ut,Gt,st.data)):e.texImage3D(i.TEXTURE_3D,0,D,st.width,st.height,st.depth,0,Ut,Gt,st.data);else if(v.isFramebufferTexture){if(Wt)if(Ft)e.texStorage2D(i.TEXTURE_2D,ue,D,st.width,st.height);else{let Rt=st.width,ne=st.height;for(let se=0;se<ue;se++)e.texImage2D(i.TEXTURE_2D,se,D,Rt,ne,0,Ut,Gt,null),Rt>>=1,ne>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Rt=i.canvas;if(Rt.getAttribute("content")!=="drawable"&&Rt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==Rt){Rt.appendChild(st),u.add(v),Rt.onpaint=ve=>{let ke=ve.changedElements;for(let sn of u)ke.includes(sn.image)&&(sn.needsUpdate=!0)},Rt.requestPaint();return}let ne;try{ne=Rt.getElementImageDefaultSize(st)}catch(ve){if(ve.name!=="InvalidStateError")throw ve;Rt.requestPaint();return}let se=Math.ceil(ne.width),Zt=Math.ceil(ne.height);if(se===0||Zt===0)return;(Wt||A.__width!==se||A.__height!==Zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,se,Zt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=se,A.__height=Zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:se,height:Zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(At.length>0){if(Ft&&Wt){let Rt=It(At[0]);e.texStorage2D(i.TEXTURE_2D,ue,D,Rt.width,Rt.height)}for(let Rt=0,ne=At.length;Rt<ne;Rt++)ut=At[Rt],Ft?Yt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Ut,Gt,ut):e.texImage2D(i.TEXTURE_2D,Rt,D,Ut,Gt,ut);v.generateMipmaps=!1}else if(Ft){if(Wt){let Rt=It(st);e.texStorage2D(i.TEXTURE_2D,ue,D,Rt.width,Rt.height)}Yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,Gt,st)}else e.texImage2D(i.TEXTURE_2D,0,D,Ut,Gt,st);E(v)&&v.mipmapsAutoUpdate===!0&&b(yt),xt.__version=Lt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function _e(A,v,Q){if(v.image.length!==6)return;let yt=bt(A,v),gt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Q);let Lt=n.get(gt);if(gt.version!==Lt.__version||yt===!0){e.activeTexture(i.TEXTURE0+Q);let xt=Pe.getPrimaries(Pe.workingColorSpace),rt=v.colorSpace===Fi?null:Pe.getPrimaries(v.colorSpace),st=v.colorSpace===Fi||xt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Ut=v.isCompressedTexture||v.image[0].isCompressedTexture,Gt=v.image[0]&&v.image[0].isDataTexture,D=[];for(let Zt=0;Zt<6;Zt++)!Ut&&!Gt?D[Zt]=M(v.image[Zt],!0,s.maxCubemapSize):D[Zt]=Gt?v.image[Zt].image:v.image[Zt],D[Zt]=_t(v,D[Zt]);let ut=D[0],At=r.convert(v.format,v.colorSpace),Ft=r.convert(v.type),Wt=x(v.internalFormat,At,Ft,v.normalized,v.colorSpace),Yt=v.isVideoTexture!==!0,ue=Lt.__version===void 0||yt===!0,Rt=gt.dataReady,ne=T(v,ut);ct(i.TEXTURE_CUBE_MAP,v);let se;if(v.isDepthTexture){if(Wt=p(v.format===Mi,v.type),ue)if(Yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Wt,ut.width,ut.height);else for(let Zt=0;Zt<6;Zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Wt,ut.width,ut.height,0,At,Ft,null)}else if(Ut){Yt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Wt,ut.width,ut.height);for(let Zt=0;Zt<6;Zt++){se=D[Zt].mipmaps;for(let ve=0;ve<se.length;ve++){let ke=se[ve];v.format!==si?At!==null?Yt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ve,0,0,ke.width,ke.height,At,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ve,Wt,ke.width,ke.height,0,ke.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ve,0,0,ke.width,ke.height,At,Ft,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ve,Wt,ke.width,ke.height,0,At,Ft,ke.data)}}}else{if(se=v.mipmaps,Yt&&ue){se.length>0&&ne++;let Zt=It(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Wt,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(Gt){Yt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,D[Zt].width,D[Zt].height,At,Ft,D[Zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Wt,D[Zt].width,D[Zt].height,0,At,Ft,D[Zt].data);for(let ve=0;ve<se.length;ve++){let sn=se[ve].image[Zt].image;Yt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ve+1,0,0,sn.width,sn.height,At,Ft,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ve+1,Wt,sn.width,sn.height,0,At,Ft,sn.data)}}else{Yt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,At,Ft,D[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Wt,At,Ft,D[Zt]);for(let ve=0;ve<se.length;ve++){let ke=se[ve];Yt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ve+1,0,0,At,Ft,ke.image[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,ve+1,Wt,At,Ft,ke.image[Zt])}}}E(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Lt.__version=gt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function he(A,v,Q,yt,gt,Lt){let xt=r.convert(Q.format,Q.colorSpace),rt=r.convert(Q.type),st=x(Q.internalFormat,xt,rt,Q.normalized,Q.colorSpace),Ut=n.get(v),Gt=n.get(Q);if(Gt.__renderTarget=v,!Ut.__hasExternalTextures){let D=Math.max(1,v.width>>Lt),ut=Math.max(1,v.height>>Lt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Lt,st,D,ut,v.depth,0,xt,rt,null):e.texImage2D(gt,Lt,st,D,ut,0,xt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),pt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,gt,Gt.__webglTexture,0,Ht(v)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,gt,Gt.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(A,v,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let yt=v.depthTexture,gt=yt&&yt.isDepthTexture?yt.type:null,Lt=p(v.stencilBuffer,gt),xt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(v),Lt,v.width,v.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(v),Lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,A)}else{let yt=v.textures;for(let gt=0;gt<yt.length;gt++){let Lt=yt[gt],xt=r.convert(Lt.format,Lt.colorSpace),rt=r.convert(Lt.type),st=x(Lt.internalFormat,xt,rt,Lt.normalized,Lt.colorSpace);pt(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(v),st,v.width,v.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(v),st,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,st,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(A,v,Q){let yt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(v.depthTexture);gt.__renderTarget=v;let Lt=yt?v.depthTexture.image[0]:v.depthTexture.image;(!gt.__webglTexture||Lt.width!==v.width||Lt.height!==v.height)&&(Lt.width=v.width,Lt.height=v.height,v.depthTexture.needsUpdate=!0),yt?wt(v.depthTexture,0):St(v.depthTexture,0);let xt=gt.__webglTexture,rt=Ht(v),st=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Ut=v.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===pi)pt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ut,st,xt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Ut,st,xt,0);else if(v.depthTexture.format===Mi)pt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ut,st,xt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Ut,st,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(A){let v=n.get(A),Q=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let yt=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),yt){let gt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,yt.removeEventListener("dispose",gt)};yt.addEventListener("dispose",gt),v.__depthDisposeCallback=gt}v.__boundDepthTexture=yt}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(Q)for(let yt=0;yt<6;yt++)Re(v.__webglFramebuffer[yt],A,yt);else A.texture.mipmaps.length>0?Re(v.__webglFramebuffer[0],A,0):Re(v.__webglFramebuffer,A,0);else if(Q){v.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[yt]),v.__webglDepthbuffer[yt]===void 0)v.__webglDepthbuffer[yt]=i.createRenderbuffer(),Ie(v.__webglDepthbuffer[yt],A,!1);else{let gt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=v.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ie(v.__webglDepthbuffer,A,!1);else{let gt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function De(A,v,Q){let yt=n.get(A);v!==void 0&&he(yt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&ye(A)}function Tt(A){let v=A.texture,Q=n.get(A),yt=n.get(v);A.addEventListener("dispose",Y),U(A);let gt=A.textures,Lt=A.isWebGLCubeRenderTarget===!0,xt=gt.length>1;if(xt||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=v.version,a.memory.textures++),Lt){Q.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(v.mipmaps.length>0){Q.__webglFramebuffer[rt]=[];for(let st=0;st<v.mipmaps.length;st++)Q.__webglFramebuffer[rt][st]=i.createFramebuffer()}else Q.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(v.mipmaps.length>0){Q.__webglFramebuffer=[];for(let rt=0;rt<v.mipmaps.length;rt++)Q.__webglFramebuffer[rt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(xt)for(let rt=0,st=gt.length;rt<st;rt++){let Ut=n.get(gt[rt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&pt(A)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let rt=0;rt<gt.length;rt++){let st=gt[rt];Q.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[rt]);let Ut=r.convert(st.format,st.colorSpace),Gt=r.convert(st.type),D=x(st.internalFormat,Ut,Gt,st.normalized,st.colorSpace,A.isXRRenderTarget===!0),ut=Ht(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,D,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(Q.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),ct(i.TEXTURE_CUBE_MAP,v);for(let rt=0;rt<6;rt++)if(v.mipmaps.length>0)for(let st=0;st<v.mipmaps.length;st++)he(Q.__webglFramebuffer[rt][st],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,st);else he(Q.__webglFramebuffer[rt],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);E(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let rt=0,st=gt.length;rt<st;rt++){let Ut=gt[rt],Gt=n.get(Ut),D=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Gt.__webglTexture),ct(D,Ut),he(Q.__webglFramebuffer,A,Ut,i.COLOR_ATTACHMENT0+rt,D,0),E(Ut)&&b(D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(rt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,yt.__webglTexture),ct(rt,v),v.mipmaps.length>0)for(let st=0;st<v.mipmaps.length;st++)he(Q.__webglFramebuffer[st],A,v,i.COLOR_ATTACHMENT0,rt,st);else he(Q.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,rt,0);E(v)?b(rt):v.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ye(A)}function L(A){let v=A.textures;for(let Q=0,yt=v.length;Q<yt;Q++){let gt=v[Q];if(E(gt)&&gt.mipmapsAutoUpdate===!0){let Lt=C(A),xt=n.get(gt).__webglTexture;e.bindTexture(Lt,xt),b(Lt),e.unbindTexture()}}}let qt=[];function Pt(A){if(A.samples>0){if(pt(A)===!1){let v=A.textures,Q=A.width,yt=A.height,gt=i.COLOR_BUFFER_BIT,Lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(A),rt=v.length>1;if(rt)for(let Ut=0;Ut<v.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Ut=0;Ut<v.length;Ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[Ut]);let Gt=n.get(v[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,Q,yt,0,0,Q,yt,gt,i.NEAREST),o===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+Ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&qt.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Ut=0;Ut<v.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,xt.__webglColorRenderbuffer[Ut]);let Gt=n.get(v[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&o){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ht(A){return Math.min(s.maxSamples,A.samples)}function pt(A){let v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function le(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function _t(A,v){let Q=A.colorSpace,yt=A.format,gt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Q!==Hr&&Q!==Fi&&(Pe.getTransfer(Q)===Oe?(yt!==si||gt!==An)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",Q)),v}function It(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=$,this.getTextureUnits=j,this.setTextureUnits=lt,this.setTexture2D=St,this.setTexture2DArray=Ct,this.setTexture3D=Vt,this.setTextureCube=wt,this.rebindTextures=De,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=he,this.useMultisampledRTT=pt,this.dispose=J}function Sx(i,t){function e(n,s=Fi){let r,a=Pe.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===Jo)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===si)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===el)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===va||n===Ma||n===Sa||n===ba)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===Ea||n===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===ll)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hl)return r.COMPRESSED_R11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return r.COMPRESSED_RG11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===El||n===wl||n===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Rl||n===Cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Il||n===wa||n===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ex=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yi({vertexShader:bx,fragmentShader:Ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,m=null,f=null,S=typeof XRWebGLBinding<"u",g=new ph,_={},M=e.getContextAttributes(),E=null,b=null,C=[],x=[],p=new $t,T=null,U=null,P=new xn;P.viewport=new Ge;let X=new xn;X.viewport=new Ge;let Y=[P,X],F=new Yo,V=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let St=C[et];return St===void 0&&(St=new rr,C[et]=St),St.getTargetRaySpace()},this.getControllerGrip=function(et){let St=C[et];return St===void 0&&(St=new rr,C[et]=St),St.getGripSpace()},this.getHand=function(et){let St=C[et];return St===void 0&&(St=new rr,C[et]=St),St.getHandSpace()};function B(et){let St=x.indexOf(et.inputSource);if(St===-1)return;let Ct=C[St];Ct!==void 0&&(Ct.update(et.inputSource,et.frame,c||a),Ct.dispatchEvent({type:et.type,data:et.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ht);for(let et=0;et<C.length;et++){let St=x[et];St!==null&&(x[et]=null,C[et].disconnect(St))}V=null,J=null,g.reset();for(let et in _)delete _[et];if(t.setRenderTarget(E),m=null,d=null,u=null,s=null,b=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(p.width,p.height,!1),U!==null){let et=U.camera;et.fov=U.fov,et.zoom=U.zoom,et.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){l=et,n.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ht),M.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Vt=null,wt=null;M.depth&&(wt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=M.stencil?Mi:pi,Vt=M.stencil?Rs:ni);let ie={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ie),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Bn(d.textureWidth,d.textureHeight,{format:si,type:An,depthTexture:new Ni(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Bn(m.framebufferWidth,m.framebufferHeight,{format:si,type:An,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ht(et){for(let St=0;St<et.removed.length;St++){let Ct=et.removed[St],Vt=x.indexOf(Ct);Vt>=0&&(x[Vt]=null,C[Vt].disconnect(Ct))}for(let St=0;St<et.added.length;St++){let Ct=et.added[St],Vt=x.indexOf(Ct);if(Vt===-1){for(let ie=0;ie<C.length;ie++)if(ie>=x.length){x.push(Ct),Vt=ie;break}else if(x[ie]===null){x[ie]=Ct,Vt=ie;break}if(Vt===-1)break}let wt=C[Vt];wt&&wt.connect(Ct)}}function H(et,St){St===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(St.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let St=et.near,Ct=et.far;g.texture!==null&&(g.depthNear>0&&(St=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),F.near=X.near=P.near=St,F.far=X.far=P.far=Ct,(V!==F.near||J!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,J=F.far),F.layers.mask=et.layers.mask|6,P.layers.mask=F.layers.mask&-5,X.layers.mask=F.layers.mask&-3;let Vt=et.parent,wt=F.cameras;H(F,Vt);for(let ie=0;ie<wt.length;ie++)H(wt[ie],Vt);F.projectionMatrix.copy(P.projectionMatrix),F.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&et.isPerspectiveCamera&&(U={camera:et,fov:et.fov,zoom:et.zoom}),$(et,F,Vt)};function $(et,St,Ct){Ct===null?et.matrix.copy(St.matrixWorld):(et.matrix.copy(Ct.matrixWorld),et.matrix.invert(),et.matrix.multiply(St.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(St.projectionMatrix),et.projectionMatrixInverse.copy(St.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=nr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&m===null))return o},this.setFoveation=function(et){o=et,d!==null&&(d.fixedFoveation=et),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=et)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(et){return _[et]};let j=null;function lt(et,St){if(h=St.getViewerPose(c||a),f=St,h!==null){let Ct=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Vt=!1;Ct.length!==F.cameras.length&&(F.cameras.length=0,Vt=!0);for(let O=0;O<Ct.length;O++){let ct=Ct[O],bt=null;if(m!==null)bt=m.getViewport(ct);else{let te=u.getViewSubImage(d,ct);bt=te.viewport,O===0&&(t.setRenderTargetTextures(b,te.colorTexture,te.depthStencilTexture),t.setRenderTarget(b))}let Et=Y[O];Et===void 0&&(Et=new xn,Et.layers.enable(O),Et.viewport=new Ge,Y[O]=Et),Et.matrix.fromArray(ct.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(ct.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(bt.x,bt.y,bt.width,bt.height),O===0&&(F.matrix.copy(Et.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Vt===!0&&F.cameras.push(Et)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let O=u.getDepthInformation(Ct[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(wt&&wt.includes("camera-access")&&S){t.state.unbindTexture(),u=n.getBinding();for(let O=0;O<Ct.length;O++){let ct=Ct[O].camera;if(ct){let bt=_[ct];bt||(bt=new jr,_[ct]=bt);let Et=u.getCameraImage(ct);bt.sourceTexture=Et}}}}for(let Ct=0;Ct<C.length;Ct++){let Vt=x[Ct],wt=C[Ct];Vt!==null&&wt!==void 0&&wt.update(Vt,St,c||a)}j&&j(et,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),f=null}let zt=new Ad;zt.setAnimationLoop(lt),this.setAnimationLoop=function(et){j=et},this.dispose=function(){}}},wx=new Be,Od=new xe;Od.set(-1,0,0,0,1,0,0,0,1);function Tx(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,eh(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,M,E,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),u(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),d(g,_),_.isMeshPhysicalMaterial&&m(g,_,b)):_.isMeshMatcapMaterial?(r(g,_),f(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),S(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&l(g,_)):_.isPointsMaterial?o(g,_,M,E):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Qe&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Qe&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let M=t.get(_),E=M.envMap,b=M.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(wx.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Od),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function l(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function o(g,_,M,E){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*M,g.scale.value=E*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function u(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function d(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function m(g,_,M){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Qe&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,_){_.matcap&&(g.matcap.value=_.matcap)}function S(g,_){let M=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ax(i,t,e,n){let s={},r={};function a(M,E){let b=E.program;n.uniformBlockBinding(M,b,s[M.id])}function l(M,E){let b=s[M.id];b===void 0&&(f(M),b=o(M),s[M.id]=b,M.addEventListener("dispose",g));let C=E.program;n.updateUBOMapping(M,C);let x=t.render.frame;r[M.id]!==x&&(c(M),r[M.id]=x)}function o(M){let E=i.createBuffer(),b=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],b=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let x=0,p=b.length;x<p;x++){let T=b[x];if(Array.isArray(T))for(let U=0,P=T.length;U<P;U++)h(T[U],x,U,C);else h(T,x,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,b,C){if(d(M,E,b,C)===!0){let x=M.__offset,p=M.value;if(Array.isArray(p)){let T=0;for(let U=0;U<p.length;U++){let P=p[U],X=S(P,!0);u(P,M.__data,T),T+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,M.__data)}}function u(M,E,b){typeof M=="number"||typeof M=="boolean"?E[b]=M:M.isMatrix3?(E[b]=M.elements[0],E[b+1]=M.elements[1],E[b+2]=M.elements[2],E[b+3]=0,E[b+4]=M.elements[3],E[b+5]=M.elements[4],E[b+6]=M.elements[5],E[b+7]=0,E[b+8]=M.elements[6],E[b+9]=M.elements[7],E[b+10]=M.elements[8],E[b+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-b),b):M.toArray(E,b)}function d(M,E,b,C){let x=M.value,p=E+"_"+b;if(Array.isArray(x)){C[p]===void 0&&(C[p]=[]);let T=C[p],U=!1;for(let P=0;P<x.length;P++)m(x[P],T,P)===!0&&(U=!0);return U}return m(x,C,p)}function m(M,E,b){if(E[b]===void 0)return typeof M=="number"||typeof M=="boolean"?E[b]=M:ArrayBuffer.isView(M)?E[b]=M.slice():E[b]=M.clone(),!0;{let C=E[b];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return E[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function f(M){let E=M.uniforms,b=0,C=16;for(let p=0,T=E.length;p<T;p++){let U=Array.isArray(E[p])?E[p]:[E[p]];for(let P=0,X=U.length;P<X;P++){let Y=U[P],F=Array.isArray(Y.value)?Y.value:[Y.value],V=Array.isArray(E[p])||Array.isArray(Y.value),J=b;for(let G=0,ht=F.length;G<ht;G++){let H=F[G],$=S(H,V),j=b%C,lt=j%$.boundary,zt=j+lt;b+=lt,zt!==0&&C-zt<$.storage&&(b+=C-zt),G===0&&(J=b),b+=$.storage}let B=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new B((b-J)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=J}}let x=b%C;return x>0&&(b+=C-x),M.__size=b,M.__cache={},this}function S(M,E){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(M){let E=M.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function _(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:_}}var Rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function Cx(){return Si===null&&(Si=new Zr(Rx,16,16,hs,ii),Si.name="DFG_LUT",Si.minFilter=yn,Si.magFilter=yn,Si.wrapS=di,Si.wrapT=di,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var Bl=class{constructor(t={}){let{canvas:e=qu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=An}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let S=m,g=new Set([nl,el,tl]),_=new Set([An,ni,_r,Rs,Ko,jo]),M=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,x=null,p=[],T=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,X=!1,Y=null,F=null,V=null,J=null;this._outputColorSpace=an;let B=0,G=0,ht=null,H=-1,$=null,j=new Ge,lt=new Ge,zt=null,et=new ce(0),St=0,Ct=e.width,Vt=e.height,wt=1,ie=null,nt=null,O=new Ge(0,0,Ct,Vt),ct=new Ge(0,0,Ct,Vt),bt=!1,Et=new ts,te=new wo,Kt=!1,_e=!1,he=new Be,Ie=new k,Re=new Ge,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Tt(){return ht===null?wt:1}let L=n;function qt(y,N){return e.getContext(y,N)}let Pt,Ht,pt,le,_t,It,A,v,Q,yt,gt,Lt,xt,rt,st,Ut,Gt,D,ut,At,Ft,Wt,Yt;try{let y={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),L===null){let N="webgl2";if(L=qt(N,y),L===null)throw qt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(y){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),me("WebGLRenderer: "+y.message),y}function ue(){Pt=new k0(L),Pt.init(),Ft=new Sx(L,Pt),Ht=new C0(L,Pt,t,Ft),pt=new vx(L,Pt),Ht.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),F=L.createFramebuffer(),V=L.createFramebuffer(),J=L.createFramebuffer(),le=new H0(L),_t=new ax,It=new Mx(L,Pt,pt,_t,Ht,Ft,le),A=new z0(P),v=new Vp(L),Wt=new A0(L,v),Q=new G0(L,v,le,Wt),yt=new X0(L,Q,v,Wt,le),D=new W0(L,Ht,It),st=new P0(_t),gt=new rx(P,A,Pt,Ht,Wt,st),Lt=new Tx(P,_t),xt=new lx,rt=new px(Pt),Gt=new T0(P,A,pt,yt,f,o),Ut=new yx(P,yt,Ht),Yt=new Ax(L,le,Ht,pt),ut=new R0(L,Pt,le),At=new V0(L,Pt,le),le.programs=gt.programs,P.capabilities=Ht,P.extensions=Pt,P.properties=_t,P.renderLists=xt,P.shadowMap=Ut,P.state=pt,P.info=le}S!==An&&(U=new Y0(S,e.width,e.height,l,s,r));let Rt=new mh(P,L);this.xr=Rt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let y=Pt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Pt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(y){y===void 0||y===wt||(wt=y,this.setSize(Ct,Vt,!1))},this.getSize=function(y){return y.set(Ct,Vt)},this.setSize=function(y,N,it=!0){if(Rt.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=y,Vt=N,e.width=Math.floor(y*wt),e.height=Math.floor(N*wt),it===!0&&(e.style.width=y+"px",e.style.height=N+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(Ct*wt,Vt*wt).floor()},this.setDrawingBufferSize=function(y,N,it){Ct=y,Vt=N,wt=it,e.width=Math.floor(y*it),e.height=Math.floor(N*it),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(S===An){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(j)},this.getViewport=function(y){return y.copy(O)},this.setViewport=function(y,N,it,K){y.isVector4?O.set(y.x,y.y,y.z,y.w):O.set(y,N,it,K),pt.viewport(j.copy(O).multiplyScalar(Tt()).round())},this.getScissor=function(y){return y.copy(ct)},this.setScissor=function(y,N,it,K){y.isVector4?ct.set(y.x,y.y,y.z,y.w):ct.set(y,N,it,K),pt.scissor(lt.copy(ct).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(y){pt.setScissorTest(bt=y)},this.setOpaqueSort=function(y){ie=y},this.setTransparentSort=function(y){nt=y},this.getClearColor=function(y){return y.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,it=!0){let K=0;if(y){let Z=!1;if(ht!==null){let Nt=ht.texture.format;Z=g.has(Nt)}if(Z){let Nt=ht.texture.type,Jt=_.has(Nt),W=Gt.getClearColor(),ot=Gt.getClearAlpha(),vt=W.r,Bt=W.g,w=W.b;Jt?(M[0]=vt,M[1]=Bt,M[2]=w,M[3]=ot,L.clearBufferuiv(L.COLOR,0,M)):(E[0]=vt,E[1]=Bt,E[2]=w,E[3]=ot,L.clearBufferiv(L.COLOR,0,E))}else K|=L.COLOR_BUFFER_BIT}N&&(K|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(K|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&L.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),Y=y},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),U!==null&&U.dispose(),Gt.dispose(),xt.dispose(),rt.dispose(),It.dispose(),_t.dispose(),A.dispose(),yt.dispose(),Q.dispose(),Wt.dispose(),Yt.dispose(),gt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",ds),Rt.removeEventListener("sessionend",En),wn.stop()};function ne(y){y.preventDefault(),Kc("WebGLRenderer: Context Lost."),X=!0}function se(){Kc("WebGLRenderer: Context Restored."),X=!1;let y=le.autoReset,N=Ut.enabled,it=Ut.autoUpdate,K=Ut.needsUpdate,Z=Ut.type;ue(),le.autoReset=y,Ut.enabled=N,Ut.autoUpdate=it,Ut.needsUpdate=K,Ut.type=Z}function Zt(y){me("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ve(y){let N=y.target;N.removeEventListener("dispose",ve),ke(N)}function ke(y){sn(y),_t.remove(y)}function sn(y){let N=_t.get(y).programs;N!==void 0&&(N.forEach(function(it){gt.releaseProgram(it)}),(y.isShaderMaterial||y.isNodeMaterial)&&gt.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,it,K,Z,Nt){N===null&&(N=ye);let Jt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,W=Ot(y,N,it,K,Z);pt.setMaterial(K,Jt);let ot=it.index,vt=1;if(K.wireframe===!0){if(ot=Q.getWireframeAttribute(it),ot===void 0)return;vt=2}let Bt=it.drawRange,w=it.attributes.position,R=Bt.start*vt,z=(Bt.start+Bt.count)*vt;Nt!==null&&(R=Math.max(R,Nt.start*vt),z=Math.min(z,(Nt.start+Nt.count)*vt)),ot!==null?(R=Math.max(R,0),z=Math.min(z,ot.count)):w!=null&&(R=Math.max(R,0),z=Math.min(z,w.count));let tt=z-R;if(tt<0||tt===1/0)return;Wt.setup(Z,K,W,it,ot);let ft,mt=ut;if(ot!==null&&(ft=v.get(ot),mt=At,mt.setIndex(ft)),Z.isMesh)K.wireframe===!0?(pt.setLineWidth(K.wireframeLinewidth*Tt()),mt.setMode(L.LINES)):mt.setMode(L.TRIANGLES);else if(Z.isLine){let Dt=K.linewidth;Dt===void 0&&(Dt=1),pt.setLineWidth(Dt*Tt()),Z.isLineSegments?mt.setMode(L.LINES):Z.isLineLoop?mt.setMode(L.LINE_LOOP):mt.setMode(L.LINE_STRIP)}else Z.isPoints?mt.setMode(L.POINTS):Z.isSprite&&mt.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))mt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Dt=Z._multiDrawStarts,Mt=Z._multiDrawCounts,jt=Z._multiDrawCount,Xt=ot?v.get(ot).bytesPerElement:1,Qt=_t.get(K).currentProgram.getUniforms();for(let re=0;re<jt;re++)Qt.setValue(L,"_gl_DrawID",re),mt.render(Dt[re]/Xt,Mt[re])}else if(Z.isInstancedMesh)mt.renderInstances(R,tt,Z.count);else if(it.isInstancedBufferGeometry){let Dt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Mt=Math.min(it.instanceCount,Dt);mt.renderInstances(R,tt,Mt)}else mt.render(R,tt)};function Wi(y,N,it,K){Y!==null&&y.isNodeMaterial&&Y.setObject(K,y),Kt===!0&&st.setState(y,it,!1),y.transparent===!0&&y.side===Je&&y.forceSinglePass===!1?(y.side=Qe,y.needsUpdate=!0,li(y,N,K),y.side=ls,y.needsUpdate=!0,li(y,N,K),y.side=Je):li(y,N,K)}this.compile=function(y,N,it=null){it===null&&(it=y),Y!==null&&Y.renderStart(y,N,it),x=rt.get(it),x.init(N),T.push(x),it.traverseVisible(function(Z){Z.isLight&&Z.layers.test(N.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),y!==it&&y.traverseVisible(function(Z){Z.isLight&&Z.layers.test(N.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),x.setupLights(),Y!==null&&Y.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,Kt=st.init(this.clippingPlanes,_e),Kt===!0&&st.setGlobalState(this.clippingPlanes,N),Y!==null&&Ut.render(x.state.shadowsArray,it,N);let K=new Set;return y.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Nt=Z.material;if(Nt)if(Array.isArray(Nt))for(let Jt=0;Jt<Nt.length;Jt++){let W=Nt[Jt];Wi(W,it,N,Z),K.add(W)}else Wi(Nt,it,N,Z),K.add(Nt)}),x=T.pop(),Y!==null&&Y.renderEnd(),K},this.compileAsync=function(y,N,it=null){let K=this.compile(y,N,it);return new Promise(Z=>{function Nt(){if(K.forEach(function(Jt){let ot=_t.get(Jt).currentProgram;(ot===void 0||ot.isReady())&&K.delete(Jt)}),K.size===0){Z(y);return}setTimeout(Nt,10)}Pt.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Xi=null;function Fs(y){Xi&&Xi(y)}function ds(){wn.stop()}function En(){wn.start()}let wn=new Ad;wn.setAnimationLoop(Fs),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(y){Xi=y,Rt.setAnimationLoop(y),y===null?wn.stop():wn.start()},Rt.addEventListener("sessionstart",ds),Rt.addEventListener("sessionend",En),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;Y!==null&&Y.renderStart(y,N);let it=Rt.enabled===!0&&Rt.isPresenting===!0,K=U!==null&&(ht===null||it)&&U.begin(P,ht);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(N),N=Rt.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,N,ht),x=rt.get(y,T.length),x.init(N),x.state.textureUnits=It.getTextureUnits(),T.push(x),he.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?te.setFromArrayCamera(N):Et.setFromProjectionMatrix(he,Yn,N.reversedDepth),_e=this.localClippingEnabled,Kt=st.init(this.clippingPlanes,_e),C=xt.get(y,p.length),C.init(),p.push(C),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Jt=P.xr.getDepthSensingMesh();Jt!==null&&qi(Jt,N,-1/0,P.sortObjects)}qi(y,N,0,P.sortObjects),C.finish(),Y!==null&&Y.updateLights(x.state.lightsArray),P.sortObjects===!0&&C.sort(ie,nt),De=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,De&&Gt.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&st.beginShadows();let Z=x.state.shadowsArray;if(Ut.render(Z,y,N),Kt===!0&&st.endShadows(),(K&&U.hasRenderPass())===!1){let Jt=C.opaque,W=C.transmissive;if(x.setupLights(),N.isArrayCamera){let ot=N.cameras;if(W.length>0)for(let vt=0,Bt=ot.length;vt<Bt;vt++){let w=ot[vt];oi(Jt,W,y,w)}De&&Gt.render(y);for(let vt=0,Bt=ot.length;vt<Bt;vt++){let w=ot[vt];Yi(C,y,w,w.viewport)}}else W.length>0&&oi(Jt,W,y,N),De&&Gt.render(y),Yi(C,y,N)}ht!==null&&G===0&&(It.updateMultisampleRenderTarget(ht),It.updateRenderTargetMipmap(ht)),K&&U.end(P),y.isScene===!0&&y.onAfterRender(P,y,N),Wt.resetDefaultState(),H=-1,$=null,T.pop(),T.length>0?(x=T[T.length-1],It.setTextureUnits(x.state.textureUnits),Kt===!0&&st.setGlobalState(P.clippingPlanes,x.state.camera)):x=null,p.pop(),p.length>0?C=p[p.length-1]:C=null,Y!==null&&Y.renderEnd()};function qi(y,N,it,K){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)it=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)x.pushLight(y),y.castShadow&&x.pushShadow(y);else if(y.isSprite){let Jt=N.isArrayCamera?te:Et;if(!y.frustumCulled||y.intersectsFrustum(Jt)){K&&Re.setFromMatrixPosition(y.matrixWorld).applyMatrix4(he);let W=yt.update(y),ot=y.material;ot.visible&&C.push(y,W,ot,it,Re.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let Jt=N.isArrayCamera?te:Et;if(!y.frustumCulled||y.intersectsFrustum(Jt)){let W=yt.update(y),ot=y.material;if(K&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Re.copy(y.boundingSphere.center)):(W.boundingSphere===null&&W.computeBoundingSphere(),Re.copy(W.boundingSphere.center)),Re.applyMatrix4(y.matrixWorld).applyMatrix4(he)),Array.isArray(ot)){let vt=W.groups;for(let Bt=0,w=vt.length;Bt<w;Bt++){let R=vt[Bt],z=ot[R.materialIndex];z&&z.visible&&C.push(y,W,z,it,Re.z,R,N)}}else ot.visible&&C.push(y,W,ot,it,Re.z,null,N)}}}let Nt=y.children;for(let Jt=0,W=Nt.length;Jt<W;Jt++)qi(Nt[Jt],N,it,K)}function Yi(y,N,it,K){let{opaque:Z,transmissive:Nt,transparent:Jt}=y;x.setupLightsView(it),Kt===!0&&st.setGlobalState(P.clippingPlanes,it),K&&pt.viewport(j.copy(K)),Z.length>0&&Ln(Z,N,it),Nt.length>0&&Ln(Nt,N,it),Jt.length>0&&Ln(Jt,N,it),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function oi(y,N,it,K){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[K.id]===void 0){let R=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[K.id]=new Bn(1,1,{generateMipmaps:!0,type:R?ii:An,minFilter:As,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let Nt=x.state.transmissionRenderTarget[K.id],Jt=K.viewport||j;Nt.setSize(Jt.z*P.transmissionResolutionScale,Jt.w*P.transmissionResolutionScale);let W=P.getRenderTarget(),ot=P.getActiveCubeFace(),vt=P.getActiveMipmapLevel();P.setRenderTarget(Nt),P.getClearColor(et),St=P.getClearAlpha(),St<1&&P.setClearColor(16777215,.5),P.clear(),De&&Gt.render(it);let Bt=P.toneMapping;P.toneMapping=vi;let w=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),x.setupLightsView(K),Kt===!0&&st.setGlobalState(P.clippingPlanes,K),Ln(y,it,K),It.updateMultisampleRenderTarget(Nt),It.updateRenderTargetMipmap(Nt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let R=!1;for(let z=0,tt=N.length;z<tt;z++){let ft=N[z],{object:mt,geometry:Dt,material:Mt,group:jt}=ft;if(Mt.side===Je&&mt.layers.test(K.layers)){let Xt=Mt.side;Mt.side=Qe,Mt.needsUpdate=!0,Xn(mt,it,K,Dt,Mt,jt),Mt.side=Xt,Mt.needsUpdate=!0,R=!0}}R===!0&&(It.updateMultisampleRenderTarget(Nt),It.updateRenderTargetMipmap(Nt))}P.setRenderTarget(W,ot,vt),P.setClearColor(et,St),w!==void 0&&(K.viewport=w),P.toneMapping=Bt}function Ln(y,N,it){let K=N.isScene===!0?N.overrideMaterial:null;for(let Z=0,Nt=y.length;Z<Nt;Z++){let Jt=y[Z],{object:W,geometry:ot,group:vt}=Jt,Bt=Jt.material;Bt.allowOverride===!0&&K!==null&&(Bt=K),W.layers.test(it.layers)&&Xn(W,N,it,ot,Bt,vt)}}function Xn(y,N,it,K,Z,Nt){Y!==null&&Z.isNodeMaterial&&Y.setObject(y,Z),y.onBeforeRender(P,N,it,K,Z,Nt),y.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Z.onBeforeRender(P,N,it,K,y,Nt),Z.transparent===!0&&Z.side===Je&&Z.forceSinglePass===!1?(Z.side=Qe,Z.needsUpdate=!0,P.renderBufferDirect(it,N,K,Z,y,Nt),Z.side=ls,Z.needsUpdate=!0,P.renderBufferDirect(it,N,K,Z,y,Nt),Z.side=Je):P.renderBufferDirect(it,N,K,Z,y,Nt),y.onAfterRender(P,N,it,K,Z,Nt)}function wi(y){let N=0;for(let it of y)it.texture!==null&&N++;return N}function li(y,N,it){N.isScene!==!0&&(N=ye);let K=_t.get(y),Z=x.state.lights,Nt=x.state.shadowsArray,Jt=Z.state.version,W=gt.getParameters(y,Z.state,Nt,N,it,x.state.lightProbeGridArray),ot=gt.getProgramCacheKey(W),vt=K.programs;K.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,K.fog=N.fog;let Bt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;K.envMap=A.get(y.envMap||K.environment,Bt),K.envMapRotation=K.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,vt===void 0&&(y.addEventListener("dispose",ve),vt=new Map,K.programs=vt,K.programVariants=new Map);let w=vt.get(ot);if(w!==void 0){if(K.currentProgram===w&&K.lightsStateVersion===Jt)return at(y,W),w}else W.uniforms=gt.getUniforms(y),Y!==null&&y.isNodeMaterial&&Y.build(y,it,W),y.onBeforeCompile(W,P),w=gt.acquireProgram(W,ot),vt.set(ot,w),K.uniforms=W.uniforms;let R=K.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(R.clippingPlanes=st.uniform),at(y,W),K.needsLights=oe(y),K.lightsStateVersion=Jt,K.needsLights&&(R.ambientLightColor.value=Z.state.ambient,R.sunLights.value=Z.state.sun,R.sunLightShadows.value=Z.state.sunShadow,R.directionalLights.value=Z.state.directional,R.directionalLightShadows.value=Z.state.directionalShadow,R.spotLights.value=Z.state.spot,R.spotLightShadows.value=Z.state.spotShadow,R.rectAreaLights.value=Z.state.rectArea,R.ltc_1.value=Z.state.rectAreaLTC1,R.ltc_2.value=Z.state.rectAreaLTC2,R.pointLights.value=Z.state.point,R.pointLightShadows.value=Z.state.pointShadow,R.hemisphereLights.value=Z.state.hemi,R.sunShadowMatrix.value=Z.state.sunShadowMatrix,R.sunShadowCascade.value=Z.state.sunShadowCascade,R.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,R.spotLightMatrix.value=Z.state.spotLightMatrix,R.spotLightMap.value=Z.state.spotLightMap,R.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.numLightProbeGrids=wi(x.state.lightProbeGridArray),K.currentProgram=w,K.uniformsList=null,w}function I(y,N,it,K,Z){let Nt=_t.get(y),Jt=Nt.currentProgram.id+","+K+","+Z,W=Nt.programVariants.get(Jt);return W===void 0?(W=li(y,N,it),Nt.programVariants.set(Jt,W)):(Nt.currentProgram=W,Nt.uniformsList=null,Nt.outputColorSpace=K,Nt.toneMapping=Z),W}function q(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=xr.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function at(y,N){let it=_t.get(y);it.outputColorSpace=N.outputColorSpace,it.batching=N.batching,it.batchingColor=N.batchingColor,it.instancing=N.instancing,it.instancingColor=N.instancingColor,it.instancingMorph=N.instancingMorph,it.skinning=N.skinning,it.morphTargets=N.morphTargets,it.morphNormals=N.morphNormals,it.morphColors=N.morphColors,it.morphTargetsCount=N.morphTargetsCount,it.numClippingPlanes=N.numClippingPlanes,it.numIntersection=N.numClipIntersection,it.vertexAlphas=N.vertexAlphas,it.vertexTangents=N.vertexTangents,it.toneMapping=N.toneMapping}function Ot(y,N,it,K,Z){N.isScene!==!0&&(N=ye),It.resetTextureUnits();let Nt=N.fog,Jt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?N.environment:null,W=ht===null?P.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Pe.workingColorSpace,ot=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,vt=A.get(K.envMap||Jt,ot),Bt=K.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,w=!!it.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),R=!!it.morphAttributes.position,z=!!it.morphAttributes.normal,tt=!!it.morphAttributes.color,ft=vi;K.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ft=P.toneMapping);let mt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Dt=mt!==void 0?mt.length:0,Mt=_t.get(K),jt=x.state.lights;if(Kt===!0&&(_e===!0||y!==$)){let ze=y===$&&K.id===H;st.setState(K,y,ze)}let Xt=!1,Qt=!1;K.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==jt.state.version||Z.isBatchedMesh&&Mt.batching===!1||!Z.isBatchedMesh&&Mt.batching===!0||Z.isBatchedMesh&&Mt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Mt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Mt.instancing===!1||!Z.isInstancedMesh&&Mt.instancing===!0||Z.isSkinnedMesh&&Mt.skinning===!1||!Z.isSkinnedMesh&&Mt.skinning===!0||Z.isInstancedMesh&&Mt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Mt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Mt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Mt.instancingMorph===!1&&Z.morphTexture!==null||Mt.envMap!==vt||K.fog===!0&&Mt.fog!==Nt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==st.numPlanes||Mt.numIntersection!==st.numIntersection)||Mt.vertexAlphas!==Bt||Mt.vertexTangents!==w||Mt.morphTargets!==R||Mt.morphNormals!==z||Mt.morphColors!==tt||Mt.morphTargetsCount!==Dt||Mt.numLightProbeGrids!==wi(x.state.lightProbeGridArray)?Xt=!0:(Mt.outputColorSpace!==W||Mt.toneMapping!==ft)&&(Qt=!0):(Xt=!0,Mt.__version=K.version);let re=Mt.currentProgram;(Xt===!0||Qt===!0)&&(re=Qt===!0?I(K,N,Z,W,ft):li(K,N,Z),Y&&K.isNodeMaterial&&Y.onUpdateProgram(K,re,Mt));let Ne=!1,We=!1,rn=!1,Me=re.getUniforms(),Ye=Mt.uniforms;if(pt.useProgram(re.program)&&(Ne=!0,We=!0,rn=!0),K.id!==H&&(H=K.id,We=!0),Ne||$!==y){pt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Me.setValue(L,"projectionMatrix",y.projectionMatrix),Me.setValue(L,"viewMatrix",y.matrixWorldInverse);let $e=Me.map.cameraPosition;$e!==void 0&&$e.setValue(L,Ie.setFromMatrixPosition(y.matrixWorld)),Ht.logarithmicDepthBuffer&&Me.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Me.setValue(L,"isOrthographic",y.isOrthographicCamera===!0),$!==y&&($=y,We=!0,rn=!0)}if(Mt.needsLights&&(jt.state.sunShadowMap.length>0&&Me.setValue(L,"sunShadowMap",jt.state.sunShadowMap,It),jt.state.directionalShadowMap.length>0&&Me.setValue(L,"directionalShadowMap",jt.state.directionalShadowMap,It),jt.state.spotShadowMap.length>0&&Me.setValue(L,"spotShadowMap",jt.state.spotShadowMap,It),jt.state.pointShadowMap.length>0&&Me.setValue(L,"pointShadowMap",jt.state.pointShadowMap,It)),Z.isSkinnedMesh){Me.setOptional(L,Z,"bindMatrix"),Me.setOptional(L,Z,"bindMatrixInverse");let ze=Z.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Me.setValue(L,"boneTexture",ze.boneTexture,It))}Z.isBatchedMesh&&(Me.setOptional(L,Z,"batchingTexture"),Me.setValue(L,"batchingTexture",Z._matricesTexture,It),Me.setOptional(L,Z,"batchingIdTexture"),Me.setValue(L,"batchingIdTexture",Z._indirectTexture,It),Me.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Me.setValue(L,"batchingColorTexture",Z._colorsTexture,It));let _n=it.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&D.update(Z,it,re),(We||Mt.receiveShadow!==Z.receiveShadow)&&(Mt.receiveShadow=Z.receiveShadow,Me.setValue(L,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&N.environment!==null&&(Ye.envMapIntensity.value=N.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=Cx()),We){if(Me.setValue(L,"toneMappingExposure",P.toneMappingExposure),Mt.needsLights&&kt(Ye,rn),Nt&&K.fog===!0&&Lt.refreshFogUniforms(Ye,Nt),Lt.refreshMaterialUniforms(Ye,K,wt,Vt,x.state.transmissionRenderTarget[y.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let ze=b,$e=0;for(let ci of x.state.lightProbeGridArray)ci.texture!==null&&(ze.textures[$e]=ci.texture,ze.min[$e]=ci.boundingBox.min,ze.max[$e]=ci.boundingBox.max,ze.resolution[$e]=ci.resolution,ze.intensity[$e]=ci.intensity,$e++);for(let ci in ze)ze[ci].length=$e;Ye.probesSH.value=ze.textures,Ye.probesMin.value=ze.min,Ye.probesMax.value=ze.max,Ye.probesResolution.value=ze.resolution,Ye.probesIntensity.value=ze.intensity}xr.upload(L,q(Mt),Ye,It)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(xr.upload(L,q(Mt),Ye,It),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Me.setValue(L,"center",Z.center),Me.setValue(L,"modelViewMatrix",Z.modelViewMatrix),Me.setValue(L,"normalMatrix",Z.normalMatrix),Me.setValue(L,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){let ze=K.uniformsGroups;for(let $e=0,ci=ze.length;$e<ci;$e++){let Th=ze[$e];Yt.update(Th,re),Yt.bind(Th,re)}}return re}function kt(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function oe(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(y,N,it){let K=_t.get(y);K.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),_t.get(y.texture).__webglTexture=N,_t.get(y.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:it,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let it=_t.get(y);it.__webglFramebuffer=N,it.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,it=0){ht=y,B=N,G=it;let K=null,Z=!1,Nt=!1;if(y){let W=_t.get(y);if(W.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(L.FRAMEBUFFER,W.__webglFramebuffer),j.copy(y.viewport),lt.copy(y.scissor),zt=y.scissorTest,pt.viewport(j),pt.scissor(lt),pt.setScissorTest(zt),H=-1;return}else if(W.__webglFramebuffer===void 0)It.setupRenderTarget(y);else if(W.__hasExternalTextures)It.rebindTextures(y,_t.get(y.texture).__webglTexture,_t.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Bt=y.depthTexture;if(W.__boundDepthTexture!==Bt){if(Bt!==null&&_t.has(Bt)&&(y.width!==Bt.image.width||y.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(y)}}let ot=y.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Nt=!0);let vt=_t.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(vt[N])?K=vt[N][it]:K=vt[N],Z=!0):y.samples>0&&It.useMultisampledRTT(y)===!1?K=_t.get(y).__webglMultisampledFramebuffer:Array.isArray(vt)?K=vt[it]:K=vt,j.copy(y.viewport),lt.copy(y.scissor),zt=y.scissorTest}else j.copy(O).multiplyScalar(wt).round(),lt.copy(ct).multiplyScalar(wt).round(),zt=bt;if(it!==0&&(K=F),pt.bindFramebuffer(L.FRAMEBUFFER,K)&&pt.drawBuffers(y,K),pt.viewport(j),pt.scissor(lt),pt.setScissorTest(zt),Z){let W=_t.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,W.__webglTexture,it)}else if(Nt){let W=N;for(let ot=0;ot<y.textures.length;ot++){let vt=_t.get(y.textures[ot]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ot,vt.__webglTexture,it,W)}}else if(y!==null&&it!==0){let W=_t.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,W.__webglTexture,it)}H=-1};function be(y){let N=_t.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=Ht.textureFormatReadable(y.format),N.__typeReadable=Ht.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,it,K,Z,Nt,Jt,W=0){if(!(y&&y.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=_t.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Jt!==void 0&&(ot=ot[Jt]),Array.isArray(ot)&&(ot=ot[0]),ot){let vt=pt.getBoundFramebuffer(L.READ_FRAMEBUFFER);pt.bindFramebuffer(L.READ_FRAMEBUFFER,ot);try{let Bt=y.textures[W],w=Bt.format,R=Bt.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+W);let z=be(Bt);if(z.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(z.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-K&&it>=0&&it<=y.height-Z&&L.readPixels(N,it,K,Z,Ft.convert(w),Ft.convert(R),Nt)}finally{pt.bindFramebuffer(L.READ_FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(y,N,it,K,Z,Nt,Jt,W=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ot=_t.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Jt!==void 0&&(ot=ot[Jt]),Array.isArray(ot)&&(ot=ot[0]),ot)if(N>=0&&N<=y.width-K&&it>=0&&it<=y.height-Z){let vt=pt.getBoundFramebuffer(L.READ_FRAMEBUFFER);pt.bindFramebuffer(L.READ_FRAMEBUFFER,ot);let Bt=y.textures[W],w=Bt.format,R=Bt.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+W);let z=be(Bt);if(z.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(z.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,tt),L.bufferData(L.PIXEL_PACK_BUFFER,Nt.byteLength,L.STREAM_READ),L.readPixels(N,it,K,Z,Ft.convert(w),Ft.convert(R),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(L.READ_FRAMEBUFFER,vt);let ft=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await $u(L,ft,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,tt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Nt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(tt),L.deleteSync(ft),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,it=0){let K=Math.pow(2,-it),Z=Math.floor(y.image.width*K),Nt=Math.floor(y.image.height*K),Jt=N!==null?N.x:0,W=N!==null?N.y:0;It.setTexture2D(y,0),pt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,it,0,0,Jt,W,Z,Nt),pt.unbindTexture()},this.copyTextureToTexture=function(y,N,it=null,K=null,Z=0,Nt=0){let Jt,W,ot,vt,Bt,w,R,z,tt,ft=y.isCompressedTexture?y.mipmaps[Nt]:y.image;if(it!==null)Jt=it.max.x-it.min.x,W=it.max.y-it.min.y,ot=it.isBox3?it.max.z-it.min.z:1,vt=it.min.x,Bt=it.min.y,w=it.isBox3?it.min.z:0;else{let Me=Math.pow(2,-Z);Jt=Math.floor(y.width*Me),W=Math.floor(y.height*Me),y.isDataArrayTexture?ot=ft.depth:y.isData3DTexture?ot=Math.floor(ft.depth*Me):ot=1,vt=0,Bt=0,w=0}K!==null?(R=K.x,z=K.y,tt=K.z):(R=0,z=0,tt=0);let mt=Ft.convert(N.format),Dt=Ft.convert(N.type),Mt;N.isData3DTexture?(It.setTexture3D(N,0),Mt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(It.setTexture2DArray(N,0),Mt=L.TEXTURE_2D_ARRAY):(It.setTexture2D(N,0),Mt=L.TEXTURE_2D),pt.activeTexture(L.TEXTURE0),pt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),pt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pt.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let jt=pt.getParameter(L.UNPACK_ROW_LENGTH),Xt=pt.getParameter(L.UNPACK_IMAGE_HEIGHT),Qt=pt.getParameter(L.UNPACK_SKIP_PIXELS),re=pt.getParameter(L.UNPACK_SKIP_ROWS),Ne=pt.getParameter(L.UNPACK_SKIP_IMAGES);pt.pixelStorei(L.UNPACK_ROW_LENGTH,ft.width),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft.height),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,vt),pt.pixelStorei(L.UNPACK_SKIP_ROWS,Bt),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,w);let We=y.isDataArrayTexture||y.isData3DTexture,rn=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let Me=_t.get(y),Ye=_t.get(N),_n=_t.get(Me.__renderTarget),ze=_t.get(Ye.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,_n.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let $e=0;$e<ot;$e++)We&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(y).__webglTexture,Z,w+$e),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(N).__webglTexture,Nt,tt+$e)),L.blitFramebuffer(vt,Bt,vt+Jt,Bt+W,R,z,R+Jt,z+W,L.DEPTH_BUFFER_BIT,L.NEAREST);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Z!==0||y.isRenderTargetTexture||_t.has(y)){let Me=_t.get(y),Ye=_t.get(N);pt.bindFramebuffer(L.READ_FRAMEBUFFER,V),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,J);for(let _n=0;_n<ot;_n++)We?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.__webglTexture,Z,w+_n):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Me.__webglTexture,Z),rn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ye.__webglTexture,Nt,tt+_n):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ye.__webglTexture,Nt),Z!==0?L.blitFramebuffer(vt,Bt,vt+Jt,Bt+W,R,z,R+Jt,z+W,L.COLOR_BUFFER_BIT,L.NEAREST):rn?L.copyTexSubImage3D(Mt,Nt,R,z,tt+_n,vt,Bt,Jt,W):L.copyTexSubImage2D(Mt,Nt,R,z,vt,Bt,Jt,W);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else rn?y.isDataTexture||y.isData3DTexture?L.texSubImage3D(Mt,Nt,R,z,tt,Jt,W,ot,mt,Dt,ft.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,Nt,R,z,tt,ft.width,ft.height,ot,mt,ft.data):L.texSubImage3D(Mt,Nt,R,z,tt,Jt,W,ot,mt,Dt,ft):y.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Nt,R,z,Jt,W,mt,Dt,ft.data):y.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Nt,R,z,ft.width,ft.height,mt,ft.data):L.texSubImage2D(L.TEXTURE_2D,Nt,R,z,Jt,W,mt,Dt,ft);pt.pixelStorei(L.UNPACK_ROW_LENGTH,jt),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xt),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,Qt),pt.pixelStorei(L.UNPACK_SKIP_ROWS,re),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,Ne),Nt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&L.generateMipmap(Mt),pt.unbindTexture()},this.initRenderTarget=function(y){_t.get(y).__webglFramebuffer===void 0&&It.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?It.setTextureCube(y,0):y.isData3DTexture?It.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?It.setTexture2DArray(y,0):It.setTexture2D(y,0),pt.unbindTexture()},this.resetState=function(){B=0,G=0,ht=null,pt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var Bd={type:"change"},_h={type:"start"},kd={type:"end"},Gl=new Qi,zd=new Un,Px=Math.cos(70*Dl.DEG2RAD),nn=new k,Rn=2*Math.PI,Ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gh=1e-6,Vl=class extends ga{constructor(t,e=null){super(t,e),this.state=Ue.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:as.ROTATE,MIDDLE:as.DOLLY,RIGHT:as.PAN},this.touches={ONE:os.ROTATE,TWO:os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new On,this._lastTargetPosition=new k,this._quat=new On().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new pr,this._sphericalDelta=new pr,this._scale=1,this._panOffset=new k,this._rotateStart=new $t,this._rotateEnd=new $t,this._rotateDelta=new $t,this._panStart=new $t,this._panEnd=new $t,this._panDelta=new $t,this._dollyStart=new $t,this._dollyEnd=new $t,this._dollyDelta=new $t,this._dollyDirection=new k,this._mouse=new $t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lx.bind(this),this._onPointerDown=Ix.bind(this),this._onPointerUp=Dx.bind(this),this._onContextMenu=kx.bind(this),this._onMouseWheel=Fx.bind(this),this._onKeyDown=Ox.bind(this),this._onTouchStart=Bx.bind(this),this._onTouchMove=zx.bind(this),this._onMouseDown=Nx.bind(this),this._onMouseMove=Ux.bind(this),this._interceptControlDown=Gx.bind(this),this._interceptControlUp=Vx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ue.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Bd),this.update(),this.state=Ue.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;nn.copy(e).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===Ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Rn:n>Math.PI&&(n-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),e.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=nn.length();a=this._clampDistance(l*this._scale);let o=l-a;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){let l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),a=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Gl.origin.copy(this.object.position),Gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gl.direction))<Px?this.object.lookAt(this.target):(zd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gl.intersectPlane(zd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>gh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gh||this._lastTargetPosition.distanceToSquared(this.target)>gh?(this.dispatchEvent(Bd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Rn/60*this.autoRotateSpeed*t:Rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){nn.setFromMatrixColumn(e,0),nn.multiplyScalar(-t),this._panOffset.add(nn)}_panUp(t,e){this.screenSpacePanning===!0?nn.setFromMatrixColumn(e,1):(nn.setFromMatrixColumn(e,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(t),this._panOffset.add(nn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;nn.copy(s).sub(this.target);let r=nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new $t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ix(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Lx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Dx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kd),this.state=Ue.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Nx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case as.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ue.DOLLY;break;case as.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}break;case as.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(_h)}function Ux(i){switch(this.state){case Ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Fx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ue.NONE||(i.preventDefault(),this.dispatchEvent(_h),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(kd))}function Ox(i){this.enabled!==!1&&this._handleKeyDown(i)}function Bx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case os.ROTATE:if(this.enableRotate===!1){this.state=Ue.NONE;break}this._handleTouchStartRotate(i),this.state=Ue.TOUCH_ROTATE;break;case os.PAN:if(this.enablePan===!1){this.state=Ue.NONE;break}this._handleTouchStartPan(i),this.state=Ue.TOUCH_PAN;break;default:this.state=Ue.NONE}break;case 2:switch(this.touches.TWO){case os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ue.TOUCH_DOLLY_PAN;break;case os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ue.TOUCH_DOLLY_ROTATE;break;default:this.state=Ue.NONE}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(_h)}function zx(i){switch(this._trackPointer(i),this.state){case Ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ue.NONE}}function kx(i){this.enabled!==!1&&i.preventDefault()}function Gx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Vx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Sr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new He;o.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,m=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let f=0;f<m.count;++f)u.push(m.getX(f)+h);h+=i[d].attributes.position.count}o.setIndex(u)}for(let h in r){let u=Gd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let d=0;d<u;++d){let m=[];for(let S=0;S<a[h].length;++S)m.push(a[h][S][d]);let f=Gd(m);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(f)}}}return o}function Gd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Sn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new Fn(a,e,n),o=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=o/e;for(let d=0,m=h.count;d<m;d++)for(let f=0;f<e;f++){let S=h.getComponent(d,f);l.setComponent(d+u,f,S)}}else a.set(h.array,o);o+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var Hx=new Float64Array(1),oS=new Int32Array(Hx.buffer);var ri=i=>{let t=new ce(i);return[t.r,t.g,t.b]};function Vd(i,t,e,n,s){let r=new t,a=new t,l=[],o=[],c=s?10:18,h=Object.fromEntries(Object.entries({wood:"#b9793f",deck:"#d8b98c",white:"#ffffff",stone:"#e9dfcb",green:"#3f9a4e",blue:"#2f74c4",navy:"#1f5aa5",red:"#d2493a",org:"#f08a2c",yel:"#ffc930",pink:"#f58fae",grass:"#6cc04a",grass2:"#58ad3c",pur:"#8d6bd0",sky:"#4fc3ea",hedge:"#3d7a35",gold:"#d9a441",dark:"#5a4a3f",rub:"#f2b25a",mint:"#6fd0b4"}).map(([E,b])=>[E,ri(b)])),u=ri("#29c3e6"),d=ri("#8deaf2"),m=ri("#3fb8c4");i.forEach(([E,b,C,x,p,T,U],P)=>{let X=T*Math.PI/180,Y=Math.cos(X),F=Math.sin(X),V=(nt,O)=>[b-e+nt*Y-O*F,C-n+nt*F+O*Y],J=(nt,O,ct,bt)=>{let Et=O.reduce((te,Kt)=>[te[0]+Kt[0]/O.length,te[1]+Kt[1]/O.length],[0,0]);O.forEach((te,Kt)=>nt.cap([Et,te,O[(Kt+1)%O.length]],ct,bt))},B=(nt,O,ct,bt)=>[V(nt-ct/2,O-bt/2),V(nt+ct/2,O-bt/2),V(nt+ct/2,O+bt/2),V(nt-ct/2,O+bt/2)],G=(nt,O,ct,bt,Et,te,Kt,_e)=>{let he=B(nt,O,ct,bt);r.ring(he,Et,te,Kt),r.cap(he,te,_e||Kt)},ht=(nt,O,ct,bt,Et,te)=>r.cap(B(nt,O,ct,bt),Et,te),H=(nt,O,ct,bt=ct,Et=c)=>Array.from({length:Et},(te,Kt)=>V(nt+Math.cos(Kt/Et*6.283)*ct,O+Math.sin(Kt/Et*6.283)*bt)),$=(nt,O,ct,bt,Et,te,Kt)=>r.cap(H(nt,O,ct,te,Kt),bt,Et),j=(nt,O,ct,bt,Et,te,Kt,_e=6)=>{let he=H(nt,O,ct,ct,_e);r.ring(he,bt,Et,te),r.cap(he,Et,Kt||te)},lt=(nt,O,ct,bt,Et,te,Kt=6)=>{let _e=H(nt,O,ct,ct,Kt),he=V(nt,O);_e.forEach((Ie,Re)=>{let ye=_e[(Re+1)%Kt],De=r.p.length/3,Tt=(Ie[0]+ye[0])/2-he[0],L=(Ie[1]+ye[1])/2-he[1],qt=Math.hypot(Tt,L),Pt=Re%2?1:.88;r.p.push(Ie[0],bt,Ie[1],ye[0],bt,ye[1],he[0],Et,he[1]);for(let Ht=0;Ht<3;Ht++)r.n.push(Tt/qt*.6,.8,L/qt*.6),r.c.push(...te.map(pt=>pt*Pt)),r.u.push(0,0);r.i.push(De,De+2,De+1)})},zt=(nt,O,ct)=>{lt(nt,O,1.05,1.5,2.2,ct,6),G(nt,O,.14,.14,.3,1.6,h.white)},et=(nt,O)=>G(nt,O,.6,1.5,.4,.75,h.white),St=(nt,O,ct,bt)=>G(nt,O,.22,.22,0,ct,bt),Ct=(nt,O,ct,bt,Et,te,Kt=.24)=>{ht(nt,O-bt/2,ct,Kt,Et,te),ht(nt,O+bt/2,ct,Kt,Et,te),ht(nt-ct/2,O,Kt,bt,Et,te),ht(nt+ct/2,O,Kt,bt,Et,te)},Vt=(nt,O,ct)=>{for(let bt of[-1,1])G(0,bt*O/2,nt,.12,.2,.95,ct),G(bt*nt/2,0,.12,O,.2,.95,ct)},wt=(nt,O,ct)=>{let bt=s?16:28;return Array.from({length:bt},(Et,te)=>{let Kt=te/bt*6.283,_e=1+.16*Math.sin(2*Kt+P)+.09*Math.sin(3*Kt+P*2);return V(Math.cos(Kt)*nt/2*_e*ct,Math.sin(Kt)*O/2*_e*ct)})},ie=(nt,O)=>{let ct=nt?bt=>H(0,0,x/2*bt,p/2*bt,s?16:28):bt=>wt(x,p,bt);r.ring(ct(1.12),0,.42,O),J(r,ct(1.12),.42,O),J(a,ct(.94),.5,u),J(a,ct(.98),.46,d)};if(E==="pool"||E==="poolr"){ie(E==="poolr",E==="poolr"?h.wood:h.deck);let nt=Math.max(2,Math.min(s?4:7,Math.round((x+p)/5)));for(let O=0;O<nt;O++){let ct=(O+.5)/nt*6.283+P,bt=Math.cos(ct)*x*.58,Et=Math.sin(ct)*p*.58;zt(bt,Et,O%2?h.white:h.org),x>5&&(et(bt+.9,Et),l.push([...V(Math.cos(ct+.4)*(x*.58+2),Math.sin(ct+.4)*(p*.58+2)),.62]))}o.push([...V(0,0),1.5])}else if(E==="pond"){ie(0,h.stone),[[.15,.1],[-.2,-.15]].forEach(([nt,O],ct)=>ct||x>5?j(nt*x,O*p,.5,.5,.9,h.stone):lt(nt*x,O*p,.5,.5,2.4,h.white,5));for(let nt=0;nt<3;nt++)l.push([...V(Math.cos(nt*2.1+P)*(x/2+1.6),Math.sin(nt*2.1+P)*(p/2+1.6)),.55])}else if(E==="ten"||E==="bad"){let nt=x<p,O=Math.max(x,p),ct=Math.min(x,p),bt=(Re,ye,De,Tt,L,qt)=>nt?ht(ye,Re,Tt,De,L,qt):ht(Re,ye,De,Tt,L,qt),Et=E==="ten"?h.green:P%3?h.mint:h.rub,te=E==="ten"?h.blue:P%3?h.navy:h.red;G(0,0,x,p,0,.3,Et);let Kt=O*.72,_e=ct*.66;bt(0,0,Kt,_e,.36,te);let he=(Re,ye,De,Tt)=>bt(Re,ye,De,Tt,.42,h.white),Ie=Math.min(.26,ct*.06);he(0,_e/2,Kt,Ie),he(0,-_e/2,Kt,Ie),he(Kt/2,0,Ie,_e),he(-Kt/2,0,Ie,_e),ct>3&&(he(0,_e*.37,Kt,Ie*.8),he(0,-_e*.37,Kt,Ie*.8),he(Kt*.26,0,Ie*.8,_e*.74),he(-Kt*.26,0,Ie*.8,_e*.74),he(0,0,Kt*.52,Ie*.8)),nt?G(0,0,_e*1.08,.12,.3,1.05,h.white):G(0,0,.12,_e*1.08,.3,1.05,h.white),E==="ten"&&!s&&Vt(x,p,h.hedge)}else if(E==="bas"){let nt=x<p,O=Math.max(x,p),ct=Math.min(x,p),bt=(te,Kt)=>nt?[Kt,te]:[te,Kt],Et=(te,Kt)=>nt?[Kt,te]:[te,Kt];G(0,0,x,p,0,.3,h.mint),ht(0,0,...Et(O*.9,ct*.86),.35,h.org),Ct(0,0,...Et(O*.86,ct*.8),.42,h.white),ht(0,0,...Et(.22,ct*.8),.42,h.white),$(0,0,ct*.17,.42,h.white,ct*.17,12),$(0,0,ct*.13,.46,h.red,ct*.13,12);for(let te of[-1,1])ht(...bt(te*O*.35,0),...Et(O*.16,ct*.32),.4,h.red),G(...bt(te*O*.44,0),.2,.2,.3,2.3,h.white),G(...bt(te*O*.42,0),...Et(.15,1.3),2,2.9,h.white)}else if(E==="foot"){G(0,0,x,p,0,.3,h.grass2);let nt=x<p,O=Math.max(x,p),ct=Math.min(x,p);for(let bt=0;bt<6;bt+=2){let Et=-O/2+(bt+.5)*O/6;nt?ht(0,Et,x,O/6,.34,h.grass):ht(Et,0,O/6,p,.34,h.grass)}Ct(0,0,x*.92,p*.9,.4,h.white,.28),nt?ht(0,0,x*.92,.28,.4,h.white):ht(0,0,.28,p*.9,.4,h.white),$(0,0,ct*.17,.4,h.white,ct*.17,14),$(0,0,ct*.13,.44,h.grass2,ct*.13,14);for(let bt of[-1,1])nt?G(0,bt*O*.46,ct*.3,.3,.3,1.5,h.white):G(bt*O*.46,0,.3,ct*.3,.3,1.5,h.white);s||Vt(x,p,h.hedge)}else if(E==="play"){let nt=Math.min(x,p);J(r,wt(x,p,1),.3,h.rub),J(r,wt(x,p,.66),.36,h.sky),$(-x*.24,p*.2,nt*.16,.42,h.pink,nt*.16,8),$(x*.25,-p*.2,nt*.14,.42,h.yel,nt*.14,8);let O=Math.min(1.25,Math.max(.7,nt/7));for(let bt of[-1,1])j(bt*1.3*O,0,.75*O,.3,2.4*O,bt<0?h.red:h.yel),lt(bt*1.3*O,0,1.05*O,2.4*O,3.7*O,bt<0?h.blue:h.red);G(0,0,2.2*O,.5*O,1.5*O,1.9*O,h.wood);let ct=[V(1.6*O,.6*O),V(1*O,.6*O),V(1*O,3*O),V(1.6*O,3*O)];r.quad([ct[0][0],1.9*O,ct[0][1]],[ct[1][0],1.9*O,ct[1][1]],[ct[2][0],.4,ct[2][1]],[ct[3][0],.4,ct[3][1]],[0,1,0],[0,0,0,0,0,0,0,0],h.sky),nt>5&&(j(-x*.28,-p*.18,.9,.3,.8,h.pur,h.pink),lt(x*.28,p*.2,.9,.3,1.7,h.mint,6))}else if(E==="splash")J(r,wt(x,p,1),.3,h.rub),J(a,wt(x,p,.8),.42,d),$(x*.15,0,Math.min(x,p)*.2,.5,h.sky,Math.min(x,p)*.2,8),[h.red,h.yel,h.pur].forEach((nt,O)=>{let ct=(O-1)*x*.24,bt=(O%2-.5)*p*.3;St(ct,bt,2,h.white),lt(ct,bt,1,1.9,2.7,nt,6)});else if(E==="lawn"||E==="gard"){if(J(r,wt(x,p,1),.24,h.stone),J(r,wt(x,p,.88),.3,h.grass),E==="gard")ht(0,0,x*.8,.8,.36,h.stone),ht(0,0,.8,p*.8,.36,h.stone),$(0,0,Math.min(x,p)*.2,.4,h.stone,void 0,10),[h.pink,h.yel,h.pur,h.red].forEach((nt,O)=>$((O%2?.22:-.22)*x,(O>1?.22:-.22)*p,Math.min(x,p)*.1,.42,nt,void 0,7));else if([h.pink,h.yel].forEach((nt,O)=>$((O?.24:-.24)*x,(O?-.2:.2)*p,Math.min(x,p)*.13,.4,nt,void 0,7)),U.includes("BBQ"))for(let nt=0;nt<6;nt++){let O=(nt%3-1)*x*.24,ct=(nt>2?.2:-.2)*p;G(O,ct,1.5,.8,.3,1,h.wood),nt%2&&zt(O,ct,h.white)}}else if(E==="plaza"||E==="clock"||E==="bloom"||E==="gazebo"||E==="light"){let nt=Math.min(x,p)/2;if($(0,0,nt,.26,h.stone),$(0,0,nt*.8,.32,E==="bloom"?h.pink:E==="clock"?h.sky:h.rub),$(0,0,nt*.62,.38,h.stone),$(0,0,nt*.36,.44,E==="plaza"?d:h.grass),E==="plaza"&&nt>2.4){a.cap(H(0,0,nt*.33,nt*.33,10),.56,u),lt(0,0,.45,.5,2.6,h.white,5);for(let O=0;O<6;O++)G(Math.cos(O*1.047)*nt*.72,Math.sin(O*1.047)*nt*.72,.9,.4,.3,.75,h.wood)}if(E==="gazebo"){for(let O=0;O<4;O++)St((O%2-.5)*2,((O>>1)-.5)*2,2.2,h.wood);lt(0,0,2.1,2.1,3.7,h.red,6)}if(E==="clock"){G(0,0,2.2,2.2,.4,9,ri("#f3e6cf")),G(0,0,2.7,2.7,9,11.6,ri("#e8d3ae"));for(let O of[-1,1])G(O*1.4,0,.1,1.7,9.5,11.2,h.white),G(0,O*1.4,1.7,.1,9.5,11.2,h.white);lt(0,0,2.2,11.6,15.6,ri("#a5523c"),4),o.push([...V(0,0),11])}if(E==="light"){for(let O=0;O<5;O++)j(0,0,1.7-O*.16,.4+O*2,2.4+O*2,O%2?h.white:h.red,h.white,10);j(0,0,1.5,10.4,10.8,h.white,h.white,10),j(0,0,.8,10.8,12.2,h.yel,h.yel,8),lt(0,0,1.25,12.2,13.7,h.red,8),o.push([...V(0,0),11.6])}if(E==="bloom")for(let O=0;O<5;O++){let ct=O*1.257,bt=Math.cos(ct)*nt*.5,Et=Math.sin(ct)*nt*.5;St(bt,Et,2.6,h.white),lt(bt,Et,1.2,3.3,2.4,h.pink,7)}}else if(E==="yoga"){ie(1,h.deck),G(0,0,x*.4,p*.36,.5,.8,h.wood);for(let nt=0;nt<6;nt++){let O=nt*1.047;St(Math.cos(O)*x*.15,Math.sin(O)*x*.15,2.7,h.white)}lt(0,0,x*.23,2.6,4.6,ri("#f2d9a8"),s?8:12),G(x*.34,0,x*.34,.9,.5,.75,h.wood);for(let nt=0;nt<5;nt++)zt(Math.cos(nt*1.26+.6)*x*.58,Math.sin(nt*1.26+.6)*p*.58,nt%2?h.gold:h.white),l.push([...V(Math.cos(nt*1.26)*x*.72,Math.sin(nt*1.26)*p*.72),.62]);o.push([...V(0,0),3])}else if(E==="jap"){ie(0,ri("#a9b59a"));for(let nt=0;nt<6;nt++){let O=(nt-2.5)*x*.19,ct=.7+1.7*Math.sin((nt+.5)/6*3.14);G(O,0,x*.2,1.5,ct-.35,ct,h.red);for(let bt of[-1,1])G(O,bt*.75,x*.2,.16,ct,ct+.55,h.red)}G(-x*.1,p*.3,1.9,1.9,.5,1.9,ri("#f5e9d6")),lt(-x*.1,p*.3,2,1.9,3.1,h.dark,4);for(let nt=0;nt<7;nt++){let O=nt*.9,ct=Math.cos(O)*x*.66,bt=Math.sin(O)*p*.62;St(ct,bt,1.5,h.dark),lt(ct,bt,1.35,1.2,2.9,h.pink,7),lt(ct,bt,1,2.1,3.5,ri("#ffb3c8"),7)}o.push([...V(0,0),2])}else if(E==="eiffel"){G(0,0,x,p,0,.3,h.stone),Ct(0,0,x*.86,p*.8,.36,h.gold,.35),ht(0,0,x*.4,p*.5,.36,h.rub);let nt=h.dark,O=p*.3;for(let ct of[-1,1])for(let bt of[-1,1])for(let Et=0;Et<4;Et++)G(ct*O*(.5-Et*.1),bt*O*(.5-Et*.1),.55,.55,.3+Et*1.5,1.9+Et*1.5,nt);G(0,0,O,O,3,3.4,nt),G(0,0,O*.6,O*.6,6.1,6.5,nt),lt(0,0,O*.32,6.5,13.5,nt,4);for(let ct of[-1,1])for(let bt=0;bt<4;bt++)G((bt-1.5)*x*.24,ct*p*.46,x*.16,.7,.3,1.1,h.hedge);o.push([...V(0,0),7])}else if(E==="gym"){G(0,0,x,p,0,.28,h.stone),ht(0,0,x*.92,p*.82,.33,h.org);let nt=x<p,O=Math.max(x,p),ct=Math.max(2,Math.round(O/3));for(let bt=0;bt<ct;bt++){let Et=((bt+.5)/ct-.5)*O*.9,te=nt?[0,Et]:[Et,0],Kt=te[0],_e=te[1];St(Kt-.6,_e,1.9,h.yel),St(Kt+.6,_e,1.9,h.yel),G(Kt,_e,1.4,.2,1.8,2,h.red)}}else if(E==="bbq"){J(r,wt(x,p,1),.26,h.stone);for(let nt=0;nt<4;nt++){let O=(nt%2-.5)*x*.5,ct=((nt>>1)-.5)*p*.5;G(O,ct,1.5,.9,.3,1,h.wood),zt(O,ct,nt%2?h.white:h.org)}}else if(E==="petal"){J(r,wt(x,p,1.05),.24,h.stone),J(r,wt(x,p,.92),.3,h.grass);for(let nt=0;nt<6;nt++){let O=nt*1.047,ct=Math.cos(O)*x*.24,bt=Math.sin(O)*p*.24;St(ct,bt,3.2,h.white),lt(ct,bt,2.1,4.2,3,h.white,9)}$(0,0,2.4,.4,h.rub)}});let f=(E,b)=>{let C=new Ce(E.build(),b);return C.receiveShadow=!s,C},S=new on({vertexColors:!0,side:Je,emissive:16767392,emissiveIntensity:0}),g=new on({vertexColors:!0,side:Je,emissive:1620188,emissiveIntensity:.12}),_=f(r,S),M=f(a,g);return _.castShadow=!0,{meshes:[_,M],palms:l,lamps:o,night:[[g,"emissiveIntensity",.12,1],[S,"emissiveIntensity",0,.16]]}}var[Hd,Wd]=[650,610],Wx=[354,1843],pe={O:[Hd,Wd],R:[80,190,1130,890],eco:Wx,STYLE:{sap1:["#f0e7da","#8f7a6b","#3d4a52","#fbf7ef","#a8988a"],sap2:["#ece3d6","#7f6d62","#3b4850","#f7f3ec","#8f8075"],zen:["#f4f2ee","#3f454d","#3f4e59","#ffffff","#e8862a"],pav:["#f0e2c4","#4a4d54","#465660","#fbf2dc","#c99a4e"],zur:["#f7f2e9","#c3a27c","#4a5b67","#ffffff","#b08a58"],bev:["#e3e6e9","#5f6e80","#40525f","#f6f8fa","#7c8da0"],lon:["#ecdcc8","#8d5a46","#46545c","#f6ecdf","#74503f"],par:["#f3e9d6","#85796a","#475660","#fdf8ec","#56626e"],mwf:["#c2b9b0","#4b4644","#3a4853","#ded7cf","#7d5a42"],sen:["#dccab6","#6b4433","#3f4e58","#efe4d6","#6f4c39"],lop:["#edf0f1","#343d46","#4f93bd","#ffffff","#343d46"],lak:["#cbc2b8","#514b48","#3d4b55","#e2dbd3","#7f604b"]},FIN:{zen:1,sen:1,mwf:2,lak:2,lop:1,pav:1},SITE:[[100,545],[108,502],[165,482],[285,432],[380,356],[525,284],[655,208],[692,262],[1e3,510],[1195,658],[1186,848],[1e3,868],[862,922],[760,985],[620,1030],[545,1058],[518,1055],[417,940],[157,636],[96,570]],cl:[["S1.05","S1.06","S1.07"],["S1.08","S1.09"],["S1.01","S1.02","S1.03"],["S1.10","S1.11","S1.12"],["S2.02","S2.03","S2.05"],["S2.06","S2.07","S2.08","S2.09"],["S2.10","S2.11","S2.12"],["S2.15","S2.16","S2.17"],["S2.18","S2.19"],["R1.01","R1.02","R1.03","R1.05"],["P1","P2","P3","P4"],["ZR1","ZR2","ZR3"],["BE1","BE2","BE4"],["LD1","LD2","LD3"],["PR1","PR2","PR5","PR6"],["M1","M2","M3"],["H1","H2","H3"],["L1","L2","L3"],["LOP1","LOP2"],["LOP3","LOP4"],["SE1","SE2","SEP"]],thuyen:[[700,640],[742,612],[812,690],[832,640],[770,735],[690,700],[800,600],[845,700],[640,690],[940,640],[965,660]],nen({g:i,k:t,path:e,fill:n,spline:s,E:r}){n(r.uni,"#738b52"),e(i,r.uni,1),i.strokeStyle="#d6cfbf",i.lineWidth=2.6*t,i.stroke(),i.strokeStyle="#d9d0bd",i.lineWidth=2*t,[[[540,742],[600,800],[690,840]],[[470,880],[545,820],[600,800]],[[600,800],[585,880],[540,915]],[[600,800],[660,790]]].forEach(a=>{e(i,s(a,!1)),i.stroke()})},nen2({g:i,k:t,X:e,Y:n}){{let[s,r,a]=[598,760,.55];i.save(),i.translate(e(s),n(r)),i.rotate(a);let l=(o,c,h)=>{i.beginPath(),i.roundRect(-o/2*t,-c/2*t,o*t,c*t,c/2*t),i.fillStyle=h,i.fill()};l(46,25,"#d9d2c3"),l(43,22,"#a9583f"),i.strokeStyle="rgba(255,255,255,.75)",i.lineWidth=.3*t;for(let o of[1.6,3.2])i.beginPath(),i.roundRect((-21.5+o)*t,(-11+o)*t,(43-2*o)*t,(22-2*o)*t,9*t),i.stroke();l(33,12,"#5f8f47"),i.restore()}},chiem({op:i,o:t,rect:e}){i(e(598,760,.55,48,27),1),t.fill()},cay({add:i,scat:t,inP:e,rnd:n,low:s}){let r=[[330,470],[400,395],[505,330],[560,420],[545,520],[480,570],[400,560]];for(let a=0;a<(s?110:260);a++){let l=110+n()*1080,o=220+n()*830;if(!e(r,l,o))for(let c=0;c<12;c++)i(l+(n()-.5)*34,o+(n()-.5)*24,.8+n()*.8)}t(r,.006)},rieng({S:i,water:t,mat:e,low:n,night:s}){{let r=t.find(o=>o[0]==="sanho")[1],a=r.reduce((o,c)=>c[0]<o[0]?c:o),l=e(n,{color:13837855,roughness:.5,emissive:10097680,emissiveIntensity:0});s.push([l,"emissiveIntensity",0,1]);for(let o=0;o<6;o++){let c=new Ce(new Mn(.5,.9,9+o*7%5,7),l);c.position.set(a[0]-5+Math.cos(o)*1.6-Hd,5,a[1]-3+Math.sin(o)*1.6-Wd),c.rotation.set(Math.sin(o*2)*.18,0,Math.cos(o*2)*.18),c.castShadow=!0,i.add(c)}}},xq:{tam:[600,640],vanh:[610,470],mep:i=>i[0]<135||i[0]>1150||i[1]<245||i[1]>1010,river:[[-1150,-3800],[-1300,-1600],[-1080,-300],[-1e3,1150],[-560,1750],[-420,2600],[-900,3700],[-700,5200]],canal:[[-520,1560],[-353,1533],[120,1480],[620,1400],[1250,1440],[2300,1700],[5200,2300]],lanes:[[[-2600,300],[-900,420],[40,330],[420,40],[900,-420],[1700,-1500],[2600,-3400]],[[-600,1530],[-100,1200],[260,1010]],[[560,1130],[900,1700],[1100,2700],[1e3,4600]],[[354,2700],[330,1900],[300,1480],[120,1100]],[[1240,760],[1900,900],[3200,700],[5e3,900]],[[900,-420],[1500,100],[2e3,900],[2300,1700]],[[-900,420],[-700,1e3],[-520,1560]]],lang:[[-60,330,120],[-190,560,130],[40,860,105],[240,1130,120],[520,1240,110],[800,1130,105],[1010,1010,80],[1330,560,110],[1300,890,95],[1080,330,90],[840,120,110],[560,60,120],[300,160,130],[80,40,120],[1190,1230,120],[-60,1190,110],[720,1480,120]]},TYPES:{a:"m\u1ECDi lo\u1EA1i c\u0103n",0:"Studio",1:"1PN v\xE0 1PN+1",2:"2PN v\xE0 2PN+1",3:"3PN"},HANG:[["a","M\u1ECDi lo\u1EA1i"],["0","Studio"],["1","1PN, 1PN+1"],["2","2PN, 2PN+1"],["3","3PN"]],gia:"gi\xE1 trung b\xECnh",dv:"t\xF2a",chung:i=>i.n.startsWith("The Sapphire")?"c\u1EA3 Sapphire 1 v\xE0 2":"c\u1EA3 ph\xE2n khu",ten:(i,t)=>i.replace("LUMI\xC8RE ","").replace(/^The /,"").replace("Masteri ",t?"M. ":"Masteri "),bong:[600,480],gh:[560,430],toaEco:"ZR2",nha:(i,t)=>i?[1420,[500,542],[-.2,.62,.76]]:[t>1.6?960:1010,[590,560],[-.3,.47,.83]],tam:{am:[[560,560],[650,575]],nk:[[470,610],[455,590]]},goc:{ho:[[905,965,118],[625,640,10]],bien:[[690,850,92],[935,645,4]]},land:["ho-ngoc-trai","bien-ho","vincom","vinuni"],nkz:{s1:"sap1",s2:"sap2"},marks:i=>[["Ecopark, c\xE1ch 3\u20134 km",i[0],i[1],74,2],["H\u1ED3 Ng\u1ECDc Trai",745,735,3,1],["Bi\u1EC3n h\u1ED3 n\u01B0\u1EDBc m\u1EB7n",958,650,3,1],["H\u1ED3 San H\xF4",262,700],["Vincom Mega Mall",1060,635,9],["VinUni",580,792,42,1],["Cao t\u1ED1c H\xE0 N\u1ED9i \u2013 H\u1EA3i Ph\xF2ng",318,840,3,2],["\u0110\u1EA1i l\u1ED9 52m",830,448],["\u0110\u01B0\u1EDDng L\xFD Th\xE1nh T\xF4ng",480,318],["TechnoPark",438,842,66],["\u0110\u1EA1i T\xE2y D\u01B0\u01A1ng",935,485],["Ph\xF2ng kh\xE1m Vinmec",950,768,2]]};var[Oi,Bi]=pe.O,Xx=1.45,Ke=pe.xq,Hn=pe.eco,br=11,fe=()=>(br=br*16807%2147483647)/2147483647,us=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Is=i=>{let t=new es(i);return t.colorSpace=an,t.anisotropy=8,t},Ei=i=>i[fe()*i.length|0];async function Xd(i,t,e,n,s,r,a,l,o){let u=Ke.tam,d=(Tt,L)=>{let qt=Tt.length,Pt=Tt[0],Ht=Tt[Math.min(3,qt-1)],pt=Tt[qt-1],le=Tt[Math.max(0,qt-4)],_t=(It,A)=>{let v=It[0]-A[0],Q=It[1]-A[1],yt=Math.hypot(v,Q);return[It[0]+v/yt*L,It[1]+Q/yt*L]};return[_t(Pt,Ht),...Tt,_t(pt,le)]},m=d(s,5200),f=Ke.mep,S=Ke.out?Ke.out(d):r.filter(Tt=>Tt[0]>=6&&(f(Tt[1][0])||f(Tt[1][Tt[1].length-1]))).map(([Tt,L])=>[Tt,d(L,2600)]),{river:g,canal:_,lanes:M,thua:E=(Tt,L)=>Tt>u[0]+200&&L>u[1]}=Ke,b=[],C=(Tt,L,qt)=>{a(l,Tt,L)||Math.hypot(Tt-Hn[0],(L-Hn[1])*1.3)<430||b.push([Tt,L,qt,fe()*3])};Ke.lang.forEach(Tt=>C(...Tt));for(let Tt=0;Tt<260;Tt++){let L=fe()*6.283,qt=900+fe()*3500,Pt=u[0]+Math.cos(L)*qt,Ht=u[1]+Math.sin(L)*qt;E(Pt,Ht)&&fe()<.45||C(Pt,Ht,90+fe()*190*(Pt<u[0]?1.35:1))}let x=["#97917f","#8a6354","#7f8280","#a39d8d","#737d82","#956f60","#aaa493"],p=(Tt,L,qt)=>{let Pt=Tt/(L*2),Ht=u[0]-L,pt=u[1]-L,[le,_t]=us(Tt,Tt),It=xt=>(xt-Ht)*Pt,A=xt=>(xt-pt)*Pt,v=(xt,rt)=>{_t.beginPath(),xt.forEach((st,Ut)=>_t[Ut?"lineTo":"moveTo"](It(st[0]),A(st[1]))),rt&&_t.closePath()},Q=(xt,rt,st)=>xt+st>Ht&&xt-st<Ht+2*L&&rt+st>pt&&rt-st<pt+2*L;_t.fillStyle="#73834f",_t.fillRect(0,0,Tt,Tt),_t.lineCap=_t.lineJoin="round",br=23;let yt=qt?62:190,gt=["#7f8d56","#8d9560","#6c7f49","#9a9a69","#5f7443","#87935a","#a19c72"];for(let xt=pt-yt;xt<pt+2*L+yt;xt+=yt)for(let rt=Ht-yt;rt<Ht+2*L+yt;rt+=yt*1.25){let st=rt+fe()*yt*.4,Ut=xt+fe()*yt*.4,Gt=Math.sin(st*.0017+Ut*.0011)*1.2+(fe()-.5)*.25;_t.save(),_t.translate(It(st),A(Ut)),_t.rotate(Gt);let D=yt*(1+fe()*.5)*Pt,ut=yt*(.8+fe()*.4)*Pt,At=2+(fe()*4|0),Ft=Ei(gt);for(let Wt=0;Wt<At;Wt++)_t.globalAlpha=.55+fe()*.35,_t.fillStyle=fe()<.55?Ft:Ei(gt),_t.fillRect(-D/2,-ut/2+ut*Wt/At,D,ut/At-(qt?.8:.4));_t.restore()}_t.globalAlpha=1,[[g,270,"#8f8b72"],[g,225,"#8a7f66"],[_,34,"#71805a"],[_,22,"#5f7a74"]].forEach(([xt,rt,st])=>{v(xt),_t.strokeStyle=st,_t.lineWidth=rt*Pt,_t.stroke()});{let[xt,rt]=Hn;_t.save(),_t.translate(It(xt),A(rt)),_t.scale(1,.8);let st=_t.createRadialGradient(0,0,60*Pt,0,0,420*Pt);st.addColorStop(0,"#5a7646"),st.addColorStop(.75,"rgba(96,122,74,.85)"),st.addColorStop(1,"rgba(96,122,74,0)"),_t.fillStyle=st,_t.beginPath(),_t.arc(0,0,420*Pt,0,7),_t.fill(),_t.restore(),[[-120,30,90,34],[90,-60,70,26],[140,110,100,30]].forEach(([Ut,Gt,D,ut])=>{_t.fillStyle="#50828a",_t.beginPath(),_t.ellipse(It(xt+Ut),A(rt+Gt),D*Pt,ut*Pt,.3,0,7),_t.fill()})}b.forEach(([xt,rt,st])=>{if(!Q(xt,rt,st*1.4))return;for(let D=0;D<5;D++)_t.globalAlpha=.5,_t.fillStyle=Ei(["#5b6d43","#66754b","#7c7f60"]),_t.beginPath(),_t.ellipse(It(xt+(fe()-.5)*st),A(rt+(fe()-.5)*st*.8),st*(.5+fe()*.3)*Pt,st*(.4+fe()*.3)*Pt,fe()*3,0,7),_t.fill();_t.globalAlpha=1;let Ut=st*st/(qt?40:420),Gt=qt?1:2.8;for(let D=0;D<Ut;D++){let ut=fe()*6.283,At=Math.sqrt(fe())*st*(.8+.25*Math.sin(ut*3+xt)),Ft=Math.sin(ut)>0?.3:1.2;_t.save(),_t.translate(It(xt+Math.cos(ut)*At),A(rt+Math.sin(ut)*At*.82)),_t.rotate(Ft),_t.fillStyle=Ei(x),_t.fillRect(-2.4*Gt*Pt,-1.5*Gt*Pt,4.8*Gt*Pt,3*Gt*Pt),_t.restore(),D%3===0&&(_t.fillStyle="#4c613a",_t.beginPath(),_t.arc(It(xt+Math.cos(ut+.4)*At),A(rt+Math.sin(ut+.4)*At*.8),2.2*Gt*Pt,0,7),_t.fill())}});let Lt=(xt,rt,st)=>{v(xt),_t.strokeStyle=st,_t.lineWidth=Math.max(qt?.8:.9,rt*Pt),_t.stroke()};return M.forEach(xt=>{Lt(xt,11,"#8f8f7c"),Lt(xt,7,"#85857f")}),S.forEach(([xt,rt])=>{Lt(rt,xt+4,"#a5a290"),Lt(rt,xt,"#75787a")}),Ke.ve&&Ke.ve({g:_t,k:Pt,X:It,Y:A,P:v,ln:Lt,det:qt,rnd:fe,pick:Ei}),Lt(m,24,"#8a8f72"),Lt(m,17,"#74787a"),Lt(m,1.6,"#a9ada6"),le},T=(Tt,L)=>{let qt=Tt/(L*2),Pt=u[0]-L,Ht=u[1]-L,[pt,le]=us(Tt,Tt),_t=v=>(v-Pt)*qt,It=v=>(v-Ht)*qt;br=41,le.fillStyle="#000",le.fillRect(0,0,Tt,Tt),le.lineCap="round";let A=(v,Q,yt)=>{le.beginPath(),v.forEach((gt,Lt)=>le[Lt?"lineTo":"moveTo"](_t(gt[0]),It(gt[1]))),le.strokeStyle=yt,le.lineWidth=Math.max(1,Q*qt),le.shadowColor="#ff9a3c",le.shadowBlur=16*qt,le.stroke()};return M.forEach(v=>A(v,5,"#6e4a22")),S.forEach(([v,Q])=>A(Q,v*.7,"#8f5e28")),A(m,13,"#a96a2c"),le.shadowBlur=0,Ke.veDem&&Ke.veDem({g:le,k:qt,X:_t,Y:It,rnd:fe,pick:Ei}),b.forEach(([v,Q,yt])=>{for(let gt=0;gt<yt*yt/150;gt++){let Lt=fe()*6.283,xt=Math.sqrt(fe())*yt;le.globalAlpha=.35+fe()*.65,le.fillStyle=Ei(["#ffca7a","#ffb65c","#fff0cf","#cfe0ff"]);let rt=Math.max(1,(1+fe()*1.6)*qt);le.fillRect(_t(v+Math.cos(Lt)*xt),It(Q+Math.sin(Lt)*xt*.82),rt,rt)}}),le.globalAlpha=1,pt},U=async(Tt,L,qt,Pt,Ht)=>{let pt=p(Tt,L,qt);await o();let le=T(Ht,L);await o();let _t=new on({map:Is(pt),emissive:16777215,emissiveMap:Is(le),emissiveIntensity:0});n.push([_t,"emissiveIntensity",0,.85]);let It=new Ce(new Gn(L*2,L*2),_t);return It.rotation.x=-Math.PI/2,It.position.set(u[0]-Oi,Pt,u[1]-Bi),It.renderOrder=qt?-.5:-1,i.add(It),_t};await U(e?1024:2048,4600,0,-2.2,e?1024:2048);{let Tt=await U(e?2048:3072,1350,1,-.7,e?1024:2048),[L,qt]=us(128,128);qt.fillStyle="#000",qt.fillRect(0,0,128,128),qt.filter="blur(7px)",qt.fillStyle="#fff",qt.fillRect(16,16,96,96),Tt.alphaMap=new es(L),Tt.transparent=!0,Tt.depthWrite=!1}let P=new Ze,X=new ce,Y=(Tt,L)=>!a(l,Tt,L)&&!(Ke.tranh&&Ke.tranh(Tt,L)),F=(Tt,L,qt)=>m.some((Pt,Ht)=>{let pt=m[Ht+1];if(!pt)return!1;let le=pt[0]-Pt[0],_t=pt[1]-Pt[1],It=Math.max(0,Math.min(1,((Tt-Pt[0])*le+(L-Pt[1])*_t)/(le*le+_t*_t)));return Math.hypot(Pt[0]+le*It-Tt,Pt[1]+_t*It-L)<qt})||S.some(([Pt,Ht])=>Ht.some((pt,le)=>{let _t=Ht[le+1];if(!_t)return!1;let It=_t[0]-pt[0],A=_t[1]-pt[1],v=Math.max(0,Math.min(1,((Tt-pt[0])*It+(L-pt[1])*A)/(It*It+A*A)));return Math.hypot(pt[0]+It*v-Tt,pt[1]+A*v-L)<qt}));br=77;let V=[],J=[];b.slice(0,Ke.lang.length).forEach(([Tt,L,qt])=>{let Pt=qt*qt/(e?260:95);for(let Ht=0;Ht<Pt;Ht++){let pt=fe()*6.283,le=Math.sqrt(fe())*qt*(.8+.25*Math.sin(pt*3+Tt)),_t=Tt+Math.cos(pt)*le,It=L+Math.sin(pt)*le*.82;Y(_t,It)&&!F(_t,It,19)&&(Ht%3?V:J).push([_t,It,Math.sin(pt)>0?.3:1.2])}});for(let Tt=0;Tt<(e?420:1700);Tt++){let L=fe()*6.283,qt=1+fe()*.5,Pt=u[0]+Math.cos(L)*Ke.vanh[0]*qt,Ht=u[1]+Math.sin(L)*Ke.vanh[1]*qt;if(Y(Pt,Ht)&&!F(Pt,Ht,14))for(let pt=0;pt<3;pt++)J.push([Pt+(fe()-.5)*26,Ht+(fe()-.5)*20,0])}let B=new ns(1,1,1).translate(0,.5,0),G=new zn(B,new on,V.length);V.forEach(([Tt,L,qt],Pt)=>{P.position.set(Tt-Oi,-.7,L-Bi),P.rotation.set(0,-qt,0),P.scale.set(4+fe()*3,2.4+fe()*3.6,3+fe()*1.6),P.updateMatrix(),G.setMatrixAt(Pt,P.matrix),G.setColorAt(Pt,X.set(Ei(["#bdb5a5","#aea797","#9c7463","#c6bfb0","#94979a","#ab9a81"])))}),i.add(G);let ht=new zn(new bs(1,0),new on,J.length);J.forEach(([Tt,L],qt)=>{let Pt=1.7+fe()*1.9;P.position.set(Tt-Oi,Pt*.35,L-Bi),P.rotation.set(0,fe()*6,0),P.scale.set(Pt,Pt*.85,Pt),P.updateMatrix(),ht.setMatrixAt(qt,P.matrix),ht.setColorAt(qt,X.setHSL(.2+fe()*.08,.24+fe()*.12,.2+fe()*.1))}),i.add(ht),br=5;let H=[];(Ke.ecoCum||[[-210,-70,6],[-120,60,5],[-30,-90,6],[40,40,5],[130,-50,5],[200,70,5],[-10,150,4],[-190,160,3]]).forEach(([Tt,L,qt])=>{let Pt=20+fe()*17,Ht=fe()*1.5;for(let pt=0;pt<qt;pt++)H.push([Hn[0]+Tt+Math.cos(Ht)*(pt-qt/2)*21+(fe()-.5)*12,Hn[1]+L+Math.sin(Ht)*(pt-qt/2)*21+(fe()-.5)*12,Math.max(16,Math.min(41,Pt+(fe()-.5)*13))*Xx,Ht+(fe()<.4?1.57:0)])}),(Ke.cum||[]).forEach(Tt=>H.push(Tt));let[j,lt]=us(64,128),[zt,et]=us(64,128);lt.fillStyle="#bdb6aa",lt.fillRect(0,0,64,128),et.fillStyle="#3d2a17",et.fillRect(0,0,64,128);for(let Tt=0;Tt<32;Tt++)for(let L=0;L<10;L++)lt.fillStyle=L%5===2?"#a39a8c":"#6f7d86",lt.fillRect(L*6.4+1,Tt*4+1,4,2.2),fe()<.5&&(et.fillStyle=Ei(["#ffb14a","#ff9e35","#ffc56e","#d98428","#ffd9a0"]),et.fillRect(L*6.4+1,Tt*4+1,4,2));let St=new on({map:Is(j),emissive:16777215,emissiveMap:Is(zt),emissiveIntensity:0}),Ct=new zn(B,St,H.length);n.push([St,"emissiveIntensity",0,1.1]),n.push([St.color,"r",1,.62],[St.color,"g",1,.6],[St.color,"b",1,.74]),H.forEach(([Tt,L,qt,Pt],Ht)=>{P.position.set(Tt-Oi,-2,L-Bi),P.rotation.set(0,-Pt,0),P.scale.set(17,qt,9.5),P.updateMatrix(),Ct.setMatrixAt(Ht,P.matrix)}),i.add(Ct);let[Vt,wt]=us(128,64),ie=wt.createRadialGradient(64,64,0,64,64,64);[[0,"rgba(255,190,110,.8)"],[.5,"rgba(255,150,80,.25)"],[1,"rgba(255,130,70,0)"]].forEach(Tt=>ie.addColorStop(...Tt)),wt.fillStyle=ie,wt.fillRect(0,0,128,64);let nt=new Tn({map:Is(Vt),transparent:!0,opacity:0,depthWrite:!1,blending:ei,fog:!1});n.push([nt,"opacity",0,.5]),(Ke.quang||[[Hn[0],Hn[1]+260,1e3,150],[-2300,-500,2600,420]]).forEach(([Tt,L,qt,Pt])=>{let Ht=new Ce(new Gn(qt,Pt),nt);Ht.position.set(Tt-Oi,Pt/2-12,L-Bi),Ht.lookAt(0,Pt/2-12,0),Ht.renderOrder=1,i.add(Ht)});let O=[],[ct,bt,Et,te]=Ke.den||[Hn[0]-520,1040,1010,560],Kt=(Tt,L,qt)=>{let Pt=0;for(let Ht=1;Ht<Tt.length;Ht++){let pt=Tt[Ht-1],le=Tt[Ht],_t=Math.hypot(le[0]-pt[0],le[1]-pt[1]);for(Pt+=_t;Pt>=L;Pt-=L){let It=1-(Pt-L)/_t,A=pt[0]+(le[0]-pt[0])*It,v=pt[1]+(le[1]-pt[1])*It;Math.hypot(A-u[0],v-u[1])<3300&&!a(l,A,v)&&O.push(A-Oi,qt,v-Bi)}}};Kt(m,e?34:20,4),M.forEach(Tt=>Kt(Tt,e?60:34,3)),b.forEach(([Tt,L,qt])=>{for(let Pt=0;Pt<(e?5:12);Pt++){let Ht=fe()*6.283,pt=fe()*qt;O.push(Tt+Math.cos(Ht)*pt-Oi,3,L+Math.sin(Ht)*pt-Bi)}});for(let Tt=0;Tt<170;Tt++)O.push(Hn[0]+(fe()-.5)*640-Oi,2+fe()*3,Hn[1]-190+fe()*380-Bi);for(let Tt=0;Tt<(e?90:170);Tt++)O.push(ct+fe()*bt-Oi,2.5,Et+fe()*te-Bi);let[_e,he]=us(32,32),Ie=he.createRadialGradient(16,16,0,16,16,16);[[0,"rgba(255,236,196,1)"],[.25,"rgba(255,200,120,.7)"],[1,"rgba(255,150,60,0)"]].forEach(Tt=>Ie.addColorStop(...Tt)),he.fillStyle=Ie,he.fillRect(0,0,32,32);let Re=new He;Re.setAttribute("position",new Se(O,3));let ye=new xi({map:Is(_e),size:e?30:24,transparent:!0,opacity:0,depthWrite:!1,blending:ei,fog:!0});n.push([ye,"opacity",0,.8]);let De=new Di(Re,ye);De.renderOrder=6,De.frustumCulled=!1,i.add(De),Ke.them&&Ke.them({S:i,night:n,low:e,rnd:fe,o3:P,cT:X,box:B,em:St,tex:Is,mkc:us,pick:Ei})}var[fn,pn]=pe.O,Gi=1.45,Hl=8.2,[zi,ki,Cn,$n]=pe.R,qd=7,de=()=>(qd=qd*16807%2147483647)/2147483647,Wn=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},bn=(i,t,e=!0)=>{let n=new es(i);return t&&(n.wrapS=n.wrapT=ys),e&&(n.colorSpace=an),n.anisotropy=8,n},Er=pe.STYLE,Ls=pe.SITE,gn=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a,l){let o=this.p.length/3;for(let c of[t,e,n,s])this.p.push(...c);for(let c=0;c<4;c++)this.n.push(...r),this.c.push(...l);this.u.push(...a),this.i.push(o,o+1,o+2,o,o+2,o+3)}ring(t,e,n,s=[1,1,1],r=12.8,a=8*Gi,l){let o=0;t.forEach((c,h)=>{let u=t[(h+1)%t.length];o+=c[0]*u[1]-u[0]*c[1]}),o>0&&(t=[...t].reverse()),t.forEach((c,h)=>{let u=t[(h+1)%t.length],d=u[0]-c[0],m=u[1]-c[1],f=Math.hypot(d,m);if(f<.01)return;let S=Math.max(.25,Math.round(f/r*4)/4);if(this.quad([c[0],e,c[1]],[u[0],e,u[1]],[u[0],n,u[1]],[c[0],n,c[1]],[-m/f,0,d/f],[0,e/a,S,e/a,S,n/a,0,n/a],s),l){let g=this.c.length,_=M=>.5+.5*Math.min(1,M/22);[e,e,n,n].forEach((M,E)=>{for(let b=0;b<3;b++)this.c[g-12+E*3+b]*=_(M)})}})}cap(t,e,n=[1,1,1]){let s=0;t.forEach((a,l)=>{let o=t[(l+1)%t.length];s+=a[0]*o[1]-o[0]*a[1]}),s>0&&(t=[...t].reverse());let r=this.p.length/3;t.forEach(a=>{this.p.push(a[0],e,a[1]),this.n.push(0,1,0),this.c.push(...n),this.u.push(0,0)});for(let a=1;a<t.length-1;a++)this.i.push(r,r+a,r+a+1)}build(){let t=new He;return t.setAttribute("position",new Se(this.p,3)),t.setAttribute("normal",new Se(this.n,3)),t.setAttribute("uv",new Se(this.u,2)),t.setAttribute("color",new Se(this.c,3)),t.setIndex(this.i),t}},ai=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},dn=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e),l=n/2,o=s/2;return[[-l,o],[l,o],[l,-o],[-l,-o]].map(([c,h])=>[i+c*r-h*a,t+c*a+h*r])},we=i=>{let t=new ce(i);return[t.r,t.g,t.b]},mn=(i,t,e,n,s,r,a,l,o,c,h)=>{let u=dn(e,n,s,r,a);i!==t&&o>24?(i.ring(u,l,23.2,c,void 0,void 0,1),i.ring(u,23.2,o,c)):i.ring(u,l,o,c),t.cap(u,o,h||c)},Yd=()=>{let i=new gn,t=[1,1,1],e=[.8,.8,.8];return i.quad([-.5,0,1],[.5,0,1],[.5,.42,1],[-.5,.42,1],[0,0,1],new Array(8).fill(0),t),i.quad([-.5,.42,1],[.5,.42,1],[.5,.42,0],[-.5,.42,0],[0,1,0],new Array(8).fill(0),e),i.quad([-.5,0,0],[-.5,0,1],[-.5,.42,1],[-.5,.42,0],[-1,0,0],new Array(8).fill(0),e),i.quad([.5,0,1],[.5,0,0],[.5,.42,0],[.5,.42,1],[1,0,0],new Array(8).fill(0),e),i.build()};function vh([i,t,e,n],s,r){let c=b=>{let C=Wn(512*b,512*b);return C[1].scale(b,b),C},h=r?1:2,[u,d]=c(2),[m,f]=c(h),[S,g]=c(h),[_,M]=c(h);d.fillStyle=i,d.fillRect(0,0,512,512),f.fillStyle="#00e800",f.fillRect(0,0,512,512),g.fillStyle="#2b1905",g.fillRect(0,0,512,512),M.fillStyle="#05070d",M.fillRect(0,0,512,512);let E=(b,C,x,p)=>{let T=d.createLinearGradient(b,C,b+x,C+p);T.addColorStop(0,e),T.addColorStop(.45,"#86a3b5"),T.addColorStop(.52,e),T.addColorStop(1,"#222d35"),d.fillStyle=T,d.fillRect(b,C,x,p),d.fillStyle="rgba(255,255,255,.65)",d.fillRect(b+x/2-.7,C,1.4,p),f.fillStyle="#002400",f.fillRect(b,C,x,p);let U=de();g.fillStyle=U<.78?["#ffd98c","#ffc25a","#ffeec4","#ffcf78"][U*40%4|0]:"#2a1a08",g.fillRect(b,C,x,p),de()<.4&&(M.fillStyle=["#d9a65c","#ffd592","#a87a3c","#c7d3dc"][de()*4|0],M.fillRect(b,C,x,p))};for(let b=0;b<8;b++)for(let C=0;C<4;C++){let x=C*128,p=b*64;if(C===1&&(d.fillStyle=t,d.fillRect(x,p,60,64)),C===3&&(d.fillStyle=t,d.fillRect(x+116,p,12,64)),s&&C%2?E(x+4,p+6,54,56):E(x+14,p+15,34,36),d.fillStyle="rgba(22,28,34,.72)",d.fillRect(x+60,p+9,56,55),E(x+64,p+13,48,42),d.fillStyle=s?"rgba(190,220,235,.75)":n,d.fillRect(x+57,p+44,62,14),!s){d.fillStyle="rgba(60,70,78,.4)";for(let T=0;T<14;T++)d.fillRect(x+59+T*4.4,p+47,1.3,9)}g.fillStyle="rgba(96,56,14,.75)",g.fillRect(x+57,p+44,62,14),M.fillStyle="rgba(8,10,16,.8)",M.fillRect(x+57,p+44,62,14),C%2===0&&(d.fillStyle=t,d.fillRect(x,p,5,64)),d.fillStyle="rgba(255,255,255,.6)",d.fillRect(x,p,128,3),d.fillStyle="rgba(0,0,0,.26)",d.fillRect(x,p+3,128,3)}return{map:bn(u,1),rough:bn(m,1,!1),lit:bn(S,1),dim:bn(_,1)}}var xh=pe.FIN;function $d(i){let t=new gn,e=new gn,n=[],s=i.f*Gi,r=Er[i.z],a=we(r[0]),l=we(r[1]),o=we(i.z==="zen"?"#dcd9d2":r[4]),c=we(r[4]),h=we("#b9b6ae"),u=we("#d8cdba"),d=[1,1,1],m=i.b.length>1;return i.b.forEach((f,S)=>{let g=(f[0]+f[2])/2-fn,_=(f[1]+f[3])/2-pn,M=f[2]-f[0],E=f[3]-f[1],b=Math.atan2(E,M),C=f[4]||Hl+1.5,x=Math.hypot(M,E)+(f[4]?-.1*S:m?Hl*.8:0),p=Math.cos(b),T=Math.sin(b),U=s-(S%2?2*Gi:0);mn(t,e,g,_,b,x,C-2.9*Math.min(1,C/9.7),0,U,d,h),mn(e,e,g,_,b,x+.1,C-2.8*Math.min(1,C/9.7),U,U+.9,o,h);let P=Math.max(2,Math.round(x/8.5)),X=x/P;for(let Y=0;Y<P;Y++){let F=(Y+.5)*X-x/2,V=U+((Y+S)%2?1.2:3.4),J=g+p*F,B=_+T*F,G=X*.62;mn(t,e,J,B,b,G,C,0,V-1.1,d,h);{let ht=Math.max(1,Math.round(G/12.8*4));for(let H of[-1,1])for(let $=0;$<ht;$++){let j=(($+.6875)/ht-.5)*G*H,lt=H*C/2,zt=J+p*j-T*lt,et=B+T*j+p*lt;for(let St=4*Gi;St<V-2;St+=Gi)n.push(zt,St+Gi*.2,et,b,H,G/ht*.5)}}if(mn(e,e,J,B,b,G+.5,C+.5,V-1.1,V,o,h),Y%2===0&&mn(e,e,J,B,b,G*.45,3,V,V+2.6,a,h),xh[i.z]&&Y%2===0)for(let ht of[-1,1])mn(e,e,J+p*ht*G/2,B+T*ht*G/2,b,.55,C+1.2,3,V+(xh[i.z]>1?3:.6),i.z==="zen"&&Y%4===0?c:l,h);xh[i.z]>1&&mn(e,e,J,B,b,G+.6,C+1.2,V+3,V+3.6,o,we("#8b8680"))}for(let Y of[-1,1])mn(e,e,g+p*Y*x/2,_+T*Y*x/2,b,.7,2.6,0,U+1.6,i.z==="zen"?c:l,h);mn(e,e,g,_,b,x+2.4,C+2.5,0,2.7,u,we("#a9b48f")),mn(e,e,g,_,b,x+3,C+3.1,2.7,3.1,o,we("#9aa87f"))}),[t.build(),e.build(),s,n]}var yh={river:1,silk:1},Ds=(i,t=!0,e=6)=>{let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let a=d=>t?i[(d+s)%s]:i[Math.max(0,Math.min(s-1,d))],l=a(r-1),o=a(r),c=a(r+1),h=a(r+2),u=.32;for(let d=0;d<e;d++){let m=d/e,f=m*m,S=f*m;n.push([0,1].map(g=>(2*S-3*f+1)*o[g]+(S-2*f+m)*(c[g]-l[g])*u+(-2*S+3*f)*c[g]+(S-f)*(h[g]-o[g])*u))}}return t||n.push(i[s-1]),n},qx=["roughness","metalness","roughnessMap","normalMap","envMapIntensity"],ln=(i,t)=>{if(!i)return new ca(t);let e={...t};return qx.forEach(n=>delete e[n]),new on(e)};function Yx(i){let t=new gn,e=new gn,n=new gn,s=new gn,r=we("#f4f2ea"),a=1.75,l=5,o=a*l,c=["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"].map(we),h=(m,f)=>{let S=f.includes("H\u1EA3i \xC2u"),g=S||f.includes("S1")||f.includes("CCTP"),_=Math.atan2(m[1][1]-m[0][1],m[1][0]-m[0][0]),M=Math.hypot(m[1][0]-m[0][0],m[1][1]-m[0][1]),E=Math.hypot(m[3][0]-m[0][0],m[3][1]-m[0][1]),b=(m[0][0]+m[2][0])/2,C=(m[0][1]+m[2][1])/2,x=Math.cos(_),p=Math.sin(_),T=(H,$)=>[b+H*x-$*p,C+H*p+$*x],U=["#1f5f4c","#2f9a5b","#54b04f","#a4cf3f","#f4b62c"],P=(H,$)=>{let j=M/2-H,lt=E/2-H,zt=[],et=i?3:5;return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([St,Ct,Vt])=>{for(let wt=0;wt<=et;wt++){let ie=(Vt+wt/et)*Math.PI/2;zt.push(T(St*(j-$)+Math.cos(ie)*$,Ct*(lt-$)+Math.sin(ie)*$))}}),zt},X=P(0,3),Y=P(1.1,2.2),F=(H,$,j,lt,zt,et,St,Ct,Vt)=>mn(H,H,T($,j)[0],T($,j)[1],_,lt,zt,et,St,Ct,Vt||Ct),V=(H,$,j,lt,zt,et,St)=>H.cap(dn(...T($,j),_,lt,zt),et,St);for(let H=0;H<l;H++){let $=H*a;H&&t.cap(X,$+.1,r),e.ring(Y,$,$+a,[1,1,1]),t.ring(X,$+(H?.05:0),$+.9,we(U[H])),t.ring(X,$+.9,$+1.02,r)}let J=(H,$)=>{for(let lt=0;lt<H;lt++){let zt=(lt+.5)/H-.5;$(zt*(M-6),E/2,0),$(zt*(M-6),-E/2,0)}let j=Math.max(2,Math.round(H*E/M));for(let lt=0;lt<j;lt++){let zt=(lt+.5)/j-.5;$(M/2,zt*(E-6),1),$(-M/2,zt*(E-6),1)}};J(Math.round(M/4.2),(H,$)=>{let j=(lt,zt)=>lt-Math.sign(lt)*(Math.abs(Math.abs(lt)-zt)<.01?.35:0);F(t,j(H,M/2),j($,E/2),.5,.5,0,o,r)});for(let H=1;H<l;H++)J(Math.round(M/(i?4.4:2.3)),($,j,lt)=>{if(de()<.3)return;let zt=lt?[$-Math.sign($)*.95,j]:[$,j-Math.sign(j)*.95];F(s,zt[0],zt[1],lt?1:1.7,lt?1.7:1,H*a+.55,H*a+1.45,c[de()*6|0])});t.ring(X,o,o+.55,we(U[4])),t.cap(P(.25,2.8),o+.3,we(g?"#8fcf78":"#d9d5ca"));let B=(H,$,j)=>Array.from({length:i?14:22},(lt,zt)=>T(H+Math.cos(zt/(i?14:22)*6.283)*j,$+Math.sin(zt/(i?14:22)*6.283)*j)),G=(H,$)=>{for(let j=0;j<l;j++){let lt=B(H,$,4.6),zt=j*a;t.ring(lt,zt,zt+.95,we(U[j])),e.ring(B(H,$,3.9),zt+.95,zt+a,[1,1,1]),t.cap(lt,zt+.5,r)}t.ring(B(H,$,4.6),o,o+.7,we(U[4])),t.cap(B(H,$,4.6),o+.35,we("#cfc9bb")),t.ring(B(H,$,1.5),o+.35,o+.9,r),t.cap(B(H,$,1.5),o+.9,we("#8f958f"))};if(g?S&&[-1,1].forEach(H=>G(H*(M/2-1.5),-E/2+1.5)):G(M/2-1.5,-E/2+1.5),g){let H=(j,lt,zt)=>{V(t,-1,j,zt,3.3,o+.36,we("#5fae4b"));for(let et=0;et<=lt;et++)V(t,-1-zt/2+et*zt/lt,j,.2,3.1,o+.42,r);for(let et=0;et<lt;et++)!S&&de()<.55&&F(s,-1-zt/2+(et+.5)*zt/lt,j,.95,1.9,o+.42,o+1.2,c[de()*6|0])},$=Math.round((M-7)/1.5);[-E/2+2.4,-E*.14,E*.14,E/2-2.4].forEach((j,lt)=>H(j,lt%3?$-3:$,(lt%3?$-3:$)*1.5)),F(t,M/2-2.2,1,2.6,E*.42,o+.3,o+2.6,r,we("#7fa7cf"))}else{let H=M*.62,$=E*.46,j=-M*.06,lt=-E*.1,zt=i?8:14,et=$/2;F(t,j,lt,H,$,o+.3,o+1.9,r),n.cap(dn(...T(j,lt),_,H*.86,$*.6),o+1.95,[.35,.85,.95]);for(let St=0;St<zt;St++){let Ct=Math.PI*St/zt,Vt=Math.PI*(St+1)/zt,wt=(O,ct)=>{let bt=T(j+ct*H/2,lt+Math.cos(O)*et);return[bt[0],o+1.9+Math.sin(O)*et*.62,bt[1]]},ie=(Ct+Vt)/2,nt=[-p*Math.cos(ie),Math.sin(ie),x*Math.cos(ie)];n.quad(wt(Ct,-1),wt(Ct,1),wt(Vt,1),wt(Vt,-1),nt,new Array(8).fill(0),St%2?[.42,.8,.84]:[.33,.7,.76])}for(let St of[-1,1]){let Ct=[];for(let wt=0;wt<=zt;wt++){let ie=Math.PI*wt/zt,nt=T(j+St*H/2,lt+Math.cos(ie)*et);Ct.push([nt[0],o+1.9+Math.sin(ie)*et*.62,nt[1]])}let Vt=T(j+St*H/2,lt);for(let wt=0;wt<zt;wt++)n.quad([Vt[0],o+1.9,Vt[1]],Ct[wt],Ct[wt+1],Ct[wt+1],[St*x,0,St*p],new Array(8).fill(0),[.5,.8,.84])}for(let St=0;St<=7;St++){let Ct=j+(St/7-.5)*H;for(let Vt=0;Vt<zt;Vt++){let wt=Math.PI*Vt/zt,ie=Math.PI*(Vt+1)/zt,nt=(O,ct)=>{let bt=T(Ct+ct,lt+Math.cos(O)*(et+.12));return[bt[0],o+1.95+Math.sin(O)*(et+.12)*.62,bt[1]]};t.quad(nt(wt,-.16),nt(wt,.16),nt(ie,.16),nt(ie,-.16),[0,1,0],new Array(8).fill(0),r)}}V(t,j-1,E*.32,M*.72,E*.24,o+.36,we("#62a84a")),[["#e8503a",-.3],["#ffd23f",-.12],["#3fa3d8",.08],["#f58fae",.24]].forEach(([St,Ct])=>{F(t,Ct*M,E*.32,1.5,1.5,o+.4,o+1.5,we(St))}),F(t,M*.36,E*.28,M*.14,E*.26,o+.3,o+2,r)}let ht=g?[-M/2+2,E/2-.4]:[-M/2+3.2,E/2-.2];F(t,ht[0],ht[1],.5,.5,o,o+2,we("#d8dbe0")),u.push([...T(...ht),o+4.4,_])},u=[],d=[];return{add:h,night:d,build(){let m=ln(i,{vertexColors:!0,roughness:.75,side:Je}),f=ln(i,{color:3095101,roughness:.9,side:Je,emissive:16768926,emissiveIntensity:0}),S=ln(i,{vertexColors:!0,roughness:.12,metalness:.25,side:Je,emissive:3126985,emissiveIntensity:0}),g=ln(i,{vertexColors:!0,roughness:.35}),[_,M]=Wn(128,128);M.fillStyle="#1463c8",M.beginPath(),M.roundRect(2,2,124,124,22),M.fill(),M.lineWidth=7,M.strokeStyle="#fff",M.stroke(),M.fillStyle="#fff",M.font="800 92px Arial, sans-serif",M.textAlign="center",M.textBaseline="middle",M.fillText("P",66,69);let E=new Tn({map:bn(_),transparent:!0,side:Je,toneMapped:!1});d.push([f,"emissiveIntensity",0,.8],[S,"emissiveIntensity",0,.55]);let b=[[t,m],[e,f],[n,S],[s,g]].map(([C,x])=>{let p=new Ce(C.build(),x);return p.castShadow=C!==e,p.receiveShadow=!0,p});for(let[C,x,p,T]of u)for(let U of[0,Math.PI]){let P=new Ce(new Gn(5,5),E);E.side=0,P.position.set(C,p,x),P.rotation.y=-T+U,b.push(P)}return b}}}async function Zd(i,t,e,n,s){let r=e.env,a=r.water.map(([w,R,z])=>[w,Ds(R),(z||[]).map(tt=>Ds(tt))]),l=r.roads.map(([w,R])=>[w,Ds(R,!1)]).sort((w,R)=>w[0]-R[0]),o=Ds(r.hw,!1),c=[],h=Math.round(Math.min(n?2048:4096,Math.sqrt((n?338e4:135e5)*Cn/$n))),u=h/Cn,d=Math.round($n*u),[m,f]=Wn(h,d),S=w=>(w-zi)*u,g=w=>(w-ki)*u,_=(w,R,z)=>{w.beginPath(),R.forEach((tt,ft)=>w[ft?"lineTo":"moveTo"](S(tt[0]),g(tt[1]))),z&&w.closePath()},M=(w,R,z,tt,ft,mt)=>{for(let Dt=0;Dt<R;Dt++)w.globalAlpha=tt*(.4+de()*.6),w.fillStyle=z[de()*z.length|0],w.beginPath(),w.ellipse(de()*h,de()*d,(ft+de()*(mt-ft))*u,(ft+de()*(mt-ft))*u*.6,de()*3,0,7),w.fill();w.globalAlpha=1};f.fillStyle="#71864f",f.fillRect(0,0,h,d),M(f,900,["#5f7745","#84925f","#9c9a70","#53703f","#8b9163"],.16,5,26),M(f,7e3,["#4c6638","#8b9a64","#5c7642"],.28,.4,1.6),f.lineJoin=f.lineCap="round";let E=(w,R)=>{_(f,w,1),f.fillStyle=R,f.fill()};r.lots.forEach(w=>{E(w,"#8f9c70"),_(f,w,1),f.strokeStyle="#d6cfbf",f.lineWidth=2.2*u,f.stroke()});let b={g:f,k:u,X:S,Y:g,path:_,fill:E,spline:Ds,rect:dn,E:r,D:e,rnd:de,low:n};pe.nen&&pe.nen(b);let C={river:["#8c9a68",5,"#7c8f58"],lagoon:["#f6ead0",24,"#c9c08f"],canal:["#f6ead0",6,"#c9c08f"],pearl:["#d9dcc4",2.4,"#8fa46a"],silk:["#93a873",3,"#7d9460"],wave:["#f3e2bd",3.5,"#e8d6ae"]};a.forEach(([w,R,z])=>[R,...z].forEach((tt,ft)=>{_(f,tt,1);let mt=C[w]||["#f6ead0",11,"#c9c08f"];ft&&(f.fillStyle=w==="lagoon"?"#efe3c6":"#7d9a58",f.fill()),f.strokeStyle=mt[2],f.lineWidth=(mt[1]+3)*u,f.stroke(),f.strokeStyle=mt[0],f.lineWidth=mt[1]*u,f.stroke(),f.strokeStyle="rgba(120,150,130,.55)",f.lineWidth=2*u,f.stroke()})),r.house.forEach(w=>{_(f,dn(w[0],w[1],w[4]*Math.PI/180,w[2]+2.6,w[3]+3.4),1),f.fillStyle="#c4bdab",f.fill()}),r.house.forEach(w=>{_(f,dn(w[0],w[1],w[4]*Math.PI/180,w[2]+1.2,w[3]+1.8),1),f.fillStyle="#7d9460",f.fill()});let x=Object.fromEntries(e.t.map(w=>[w.k,w.c])),p=w=>w.reduce((R,z)=>[R[0]+x[z][0]/w.length,R[1]+x[z][1]/w.length],[0,0]);pe.cl.forEach((w,R)=>{let[z,tt]=p(w),ft=R%2?-.6:.55;_(f,dn(z,tt,ft,26,20),1),f.fillStyle="#789c57",f.fill()});let U=r.nk;U.forEach(w=>{_(f,dn(w[1],w[2],w[5]*Math.PI/180,w[3]+6,w[4]+6),1),f.strokeStyle=f.fillStyle="#789c57",f.lineWidth=3*u,f.stroke(),f.fill()}),f.strokeStyle="#ece3d0",f.lineWidth=1.5*u,U.forEach((w,R)=>U.map((z,tt)=>[Math.hypot(z[1]-w[1],z[2]-w[2]),tt]).filter(z=>z[1]!==R&&U[z[1]][7]===w[7]&&z[0]<34).sort((z,tt)=>z[0]-tt[0]).slice(0,2).forEach(([z,tt])=>{let ft=U[tt],mt=R%2?.16:-.16;f.beginPath(),f.moveTo(S(w[1]),g(w[2])),f.quadraticCurveTo(S((w[1]+ft[1])/2+(ft[2]-w[2])*mt),g((w[2]+ft[2])/2-(ft[1]-w[1])*mt),S(ft[1]),g(ft[2])),f.stroke()}));let P=(w,R,z,tt)=>{_(f,w),f.strokeStyle=z,f.lineWidth=R*u,f.setLineDash(tt?tt.map(ft=>ft*u):[]),f.lineCap=tt?"butt":"round",f.stroke(),f.setLineDash([])};l.forEach(([w,R])=>P(R,w+3.6,"#d3ccbc")),P(o,21,"#9aa07f"),l.forEach(([w,R])=>P(R,w,"#62676b")),l.forEach(([w,R])=>{w>=7?(P(R,1.5,"#6b8449"),P(R,w*.55,"rgba(0,0,0,0)")):w>=4&&P(R,.35,"#eceae2",[2.4,2.8])}),P(o,17,"#74797c"),P(o,15.6,"#63686c"),P(o,1.4,"#b9bdb8"),[-3.9,3.9,-7,7].forEach(w=>{let R=o.map((z,tt)=>{let ft=o[Math.max(0,tt-1)],mt=o[Math.min(o.length-1,tt+1)],Dt=Math.hypot(mt[0]-ft[0],mt[1]-ft[1]);return[z[0]-(mt[1]-ft[1])/Dt*w,z[1]+(mt[0]-ft[0])/Dt*w]});P(R,.35,"#eceae2",Math.abs(w)<5?[4,5]:null)}),pe.nen2&&pe.nen2(b),f.shadowColor="rgba(20,28,24,.75)",f.shadowBlur=5*u,f.fillStyle="#8d8877",e.t.forEach(w=>w.b.forEach(R=>{_(f,dn((R[0]+R[2])/2,(R[1]+R[3])/2,Math.atan2(R[3]-R[1],R[2]-R[0]),Math.hypot(R[2]-R[0],R[3]-R[1])+(R[4]?4:9),R[4]?R[4]+4:Hl+5),1),f.fill()})),f.shadowBlur=0,f.shadowColor="transparent";let X=Ds(Ls,!0,5);f.globalCompositeOperation="destination-in",f.shadowColor="#000",f.shadowBlur=16*u,_(f,X,1),f.fillStyle="#000",f.fill(),f.shadowBlur=0,f.shadowColor="transparent",f.globalCompositeOperation="source-over";let Y=1024,F=Y/Cn,[V,J]=Wn(Y,Math.round($n*F)),B=(w,R,z,tt)=>{J.beginPath(),w.forEach((ft,mt)=>J[mt?"lineTo":"moveTo"]((ft[0]-zi)*F,(ft[1]-ki)*F)),J.strokeStyle=z,J.lineWidth=R*F,J.shadowColor="#ff9a3c",J.shadowBlur=tt*F,J.stroke()};J.fillStyle="#000",J.fillRect(0,0,Y,V.height),J.lineCap="round",l.forEach(([w,R])=>B(R,w*.7,w>6?"#b8732c":"#6e4218",14)),B(o,12,"#b0702f",18),U.forEach(w=>{let R=/pool|pond|yoga|splash|jap/.test(w[0]);J.fillStyle=J.shadowColor=R?"#1f8fa8":"#7a5a2a",J.shadowBlur=5*F,J.beginPath(),J.arc((w[1]-zi)*F,(w[2]-ki)*F,Math.min(w[3],w[4])*.5*F,0,7),J.fill()}),pe.dem&&pe.dem({n:J,nk:F,RX:zi,RY:ki,E:r});let G=ln(n,{map:bn(m),roughness:.95,transparent:!0,emissive:16777215,emissiveMap:bn(V),emissiveIntensity:0});c.push([G,"emissiveIntensity",0,.62]);let ht=new Ce(new Gn(Cn,$n),G);ht.rotation.x=-Math.PI/2,ht.position.set(zi+Cn/2-fn,0,ki+$n/2-pn),ht.receiveShadow=!0,i.add(ht),await s(),await Xd(i,e,n,c,o,l,ai,Ls,s),await s();let[H,$]=Wn(256,256),j=$.createImageData(256,256),lt=(w,R)=>{let z=0;for(let[tt,ft,mt,Dt]of[[2,3,1,0],[5,-2,.7,1],[-3,7,.5,2],[9,5,.35,3],[-11,8,.25,4],[6,-14,.2,5]])z+=mt*Math.sin((tt*w+ft*R)/256*Math.PI*2+Dt);return z},zt=new Float64Array(65536),et=(w,R)=>zt[(R&255)*256+(w&255)];for(let w=0;w<65536;w++)zt[w]=lt(w&255,w>>8);for(let w=0;w<256;w++)for(let R=0;R<256;R++){let z=et(R-1,w)-et(R+1,w),tt=et(R,w-1)-et(R,w+1),ft=(w*256+R)*4;j.data[ft]=128+z*150,j.data[ft+1]=128+tt*150,j.data[ft+2]=235,j.data[ft+3]=255}$.putImageData(j,0,0);let St=bn(H,1,!1);St.repeat.set(1/75,1/75);let[Ct,Vt]=Wn(1024,Math.round(1024*$n/Cn)),wt=1024/Cn,ie={lake:["#1d6480","#2f8696","#8fc4bd"],canal:["#246f83","#38909a","#8fc4bd"],sanho:["#25727a","#3b9190","#93c6b8"],river:["#3a6f66","#517f6f","#87a88d"],lagoon:["#1787a3","#2fadba","#a4ddd6"],pearl:["#237e97","#3f9fae","#9ad3cc"],silk:["#33808c","#4f9c9e","#a2cdbd"],wave:["#27b6cf","#5fd0dc","#d5f3f0"]};a.forEach(([w,R])=>{let z=()=>{Vt.beginPath(),R.forEach((ft,mt)=>Vt[mt?"lineTo":"moveTo"]((ft[0]-zi)*wt,(ft[1]-ki)*wt)),Vt.closePath()};Vt.save(),Vt.lineJoin="round",z(),Vt.fillStyle=ie[w][0],Vt.lineWidth=4,Vt.strokeStyle=ie[w][2],Vt.stroke(),Vt.fill(),Vt.clip();let tt=w==="lagoon"?34:18;for(let ft=0;ft<9;ft++)Vt.globalAlpha=.16,Vt.strokeStyle=ie[w][ft<5?1:2],Vt.lineWidth=tt*(1-ft/9.5)*2*wt,z(),Vt.stroke();Vt.restore()});let nt=bn(Ct);nt.repeat.set(1/Cn,1/$n),nt.offset.set((fn-zi)/Cn,1-(pn-ki)/$n);let O=w=>{let R=ln(n,{color:w,map:nt,roughness:.1,metalness:.1,normalMap:St,envMapIntensity:1});return n||R.normalScale.set(.13,.13),R},ct=O(16777215);ct.emissive=new ce(11561612),c.push(...n?[]:[[ct,"envMapIntensity",.9,2.4]],[ct,"emissiveIntensity",0,.05]),a.forEach(([,w,R])=>{let z=(mt,Dt)=>(Dt.forEach((Mt,jt)=>mt[jt?"lineTo":"moveTo"](Mt[0]-fn,-(Mt[1]-pn))),mt),tt=z(new hr,w);tt.holes=R.map(mt=>z(new Ms,mt));let ft=new Ce(new oa(tt),ct);ft.rotation.x=-Math.PI/2,ft.position.y=.22,ft.receiveShadow=!0,i.add(ft)}),await s();let[bt,Et]=Wn(Cn,$n);Et.fillStyle="#fff",Et.strokeStyle="#fff";let te=(w,R)=>{Et.beginPath(),w.forEach((z,tt)=>Et[tt?"lineTo":"moveTo"](z[0]-zi,z[1]-ki)),R&&Et.closePath()};Et.fillRect(0,0,Cn,$n),Et.globalCompositeOperation="destination-out",te(X,1),Et.fill(),Et.globalCompositeOperation="source-over",Et.lineWidth=8,Et.stroke(),a.forEach(([,w,R])=>{te(w,1),Et.fill(),R.forEach(z=>{Et.globalCompositeOperation="destination-out",te(z,1),Et.fill(),Et.globalCompositeOperation="source-over",Et.lineWidth=3,Et.stroke()}),te(w,1),Et.lineWidth=3,Et.stroke()}),l.forEach(([w,R])=>{te(R),Et.lineWidth=w+2.2,Et.stroke()}),te(o),Et.lineWidth=21,Et.stroke(),e.t.forEach(w=>w.b.forEach(R=>{te(dn((R[0]+R[2])/2,(R[1]+R[3])/2,Math.atan2(R[3]-R[1],R[2]-R[0]),Math.hypot(R[2]-R[0],R[3]-R[1])+(R[4]?7:14),R[4]?R[4]+7:Hl+8),1),Et.fill()})),r.bl.forEach(w=>{te(w[3],1),Et.fill(),Et.lineWidth=4,Et.stroke()}),r.house.forEach(w=>{te(dn(w[0],w[1],w[4]*Math.PI/180,w[2]+1.6,w[3]+1.6),1),Et.fill()}),U.forEach(w=>{te(dn(w[1],w[2],w[5]*Math.PI/180,w[3]+4.5,w[4]+4.5),1),Et.fill()}),pe.chiem&&pe.chiem({op:te,o:Et,rect:dn,E:r});let Kt=Et.getImageData(0,0,Cn,$n).data,_e=(w,R)=>{if(!ai(Ls,w,R))return!1;let z=Math.round(w-zi),tt=Math.round(R-ki);return z<0||tt<0||z>=Cn||tt>=$n||Kt[(tt*Cn+z)*4+3]<60};await s();let he=(w,R,z)=>{let tt=w.attributes.position,ft=new ce(R),mt=new ce(z||R),Dt=[];w.computeBoundingBox();let Mt=w.boundingBox.min.y,jt=w.boundingBox.max.y;for(let Xt=0;Xt<tt.count;Xt++){let Qt=ft.clone().lerp(mt,(tt.getY(Xt)-Mt)/(jt-Mt||1));Dt.push(Qt.r,Qt.g,Qt.b)}return w.setAttribute("color",new Se(Dt,3)),w.index?w.toNonIndexed():w},Ie=n?0:1,Re=(w,R,z,tt)=>{let ft=new bs(w,Ie),mt=ft.attributes.position;for(let Dt=0;Dt<mt.count;Dt++){let Mt=Math.sin(mt.getX(Dt)*9+mt.getZ(Dt)*7)*.09+1;mt.setXYZ(Dt,mt.getX(Dt)*Mt+R,mt.getY(Dt)*.85*Mt+z,mt.getZ(Dt)*Mt+tt)}return he(ft,"#1d351c","#6c8a45")},ye=Sr(n?[he(new Mn(.12,.2,1.3,3,1,!0).translate(0,.6,0),"#6b5540"),Re(1.5,0,2,0)]:[he(new Mn(.12,.2,1.3,5).translate(0,.6,0),"#6b5540"),Re(1.15,0,2.2,0),Re(.85,.7,1.75,.35),Re(.8,-.55,1.8,-.5)]);ye.computeVertexNormals();let De=[];for(let w=0;w<7;w++){let R=w/7*6.283,z=Math.cos(R),tt=Math.sin(R),ft=new He,mt=.28;ft.setAttribute("position",new Se([0,3.9,0,z*1.1-tt*mt,4.15,tt*1.1+z*mt,z*1.1+tt*mt,4.15,tt*1.1-z*mt,z*1.1-tt*mt,4.15,tt*1.1+z*mt,z*2,3.3,tt*2,z*1.1+tt*mt,4.15,tt*1.1-z*mt],3)),ft.setAttribute("uv",new Se(new Array(12).fill(0),2)),ft.computeVertexNormals(),De.push(he(ft,"#3a6330","#7f9d50"))}let Tt=Sr([he(new Mn(.11,.19,4,5).translate(0,2,0),"#8a745a"),...De]),L=[],qt=[],Pt=(w,R,z)=>{_e(w,R)&&L.push([w,R,z])},Ht=(w,R,z,tt)=>{let ft=0;for(let mt=1;mt<w.length;mt++){let Dt=w[mt-1],Mt=w[mt],jt=Math.hypot(Mt[0]-Dt[0],Mt[1]-Dt[1]);if(jt)for(ft+=jt;ft>=z;ft-=z){let Xt=1-(ft-z)/jt,Qt=-(Mt[1]-Dt[1])/jt,re=(Mt[0]-Dt[0])/jt;tt(Dt[0]+(Mt[0]-Dt[0])*Xt+Qt*R,Dt[1]+(Mt[1]-Dt[1])*Xt+re*R,Math.atan2(Mt[1]-Dt[1],Mt[0]-Dt[0]))}}},pt=n?1.7:1;l.forEach(([w,R])=>[-1,1].forEach(z=>Ht(R,z*(w/2+2.7),5.4*pt,(tt,ft)=>Pt(tt+de()-.5,ft+de()-.5,.95+de()*.55)))),Ht(o,13,6*pt,(w,R)=>Pt(w,R,1.1+de()*.5)),Ht(o,-13,6*pt,(w,R)=>Pt(w,R,1.1+de()*.5)),a.forEach(([w,R])=>{let z=[...R,R[0]];[-1,1].forEach(tt=>Ht(z,tt*(w==="canal"?5:w==="lagoon"?9:6),8.5*pt,(ft,mt)=>{_e(ft,mt)&&(yh[w]?L:qt).push([ft,mt,.95+de()*.5])}))});let le=(w,R)=>{let z=w.map(Xt=>Xt[0]),tt=w.map(Xt=>Xt[1]),ft=Math.min(...z),mt=Math.max(...z),Dt=Math.min(...tt),Mt=Math.max(...tt),jt=(mt-ft)*(Mt-Dt)*R/pt;for(let Xt=0;Xt<jt;Xt++){let Qt=ft+de()*(mt-ft),re=Dt+de()*(Mt-Dt);ai(w,Qt,re)&&Pt(Qt,re,.8+de()*.7)}};r.lots.forEach(w=>le(w,.017)),r.uni&&le(r.uni,.03),r.house.forEach(w=>{de()<.7/pt&&Pt(w[0]+(de()-.5)*7,w[1]+(de()-.5)*7,.5+de()*.35)});let _t=[];pe.cay({add:Pt,scat:le,inP:ai,rnd:de,low:n,tp:L,pp:qt,free:_e,along:Ht,roads:l,E:r});let It=new Ze,A=new ce,v=(w,R,z,tt)=>{let ft=new zn(w,R,z.length);return z.forEach((mt,Dt)=>{tt(mt,Dt,ft),It.updateMatrix(),ft.setMatrixAt(Dt,It.matrix)}),ft.castShadow=!0,ft.receiveShadow=!n,i.add(ft),ft},Q=new on({vertexColors:!0,side:Je}),yt=new on({vertexColors:!0}),gt=(w,R,z)=>{It.position.set(w[0]-fn,0,w[1]-pn),It.rotation.set(0,de()*6.28,0),It.scale.setScalar(w[2]*1.25),z.setColorAt(R,A.setHSL(.17+de()*.13,.16+de()*.26,.62+de()*.32))},Lt=Vd(U,gn,fn,pn,n);Lt.meshes.forEach(w=>i.add(w)),c.push(...Lt.night),Lt.palms.forEach(([w,R,z])=>{(!n||de()<.6)&&qt.push([w+fn,R+pn,z])}),v(ye,yt,L,gt),v(Tt,Q,qt,gt),await s();let xt=new gn,rt=dn(0,0,0,1,1),st=we("#f1e9dc");xt.ring(rt,0,.62,st);let Ut=dn(0,0,0,1.12,1.16),Gt=we("#ffffff");[[0,1],[1,2],[2,3],[3,0]].forEach(([w,R])=>{let z=Ut[w],tt=Ut[R],ft=[[-.22,0],[.22,0],[.22,0],[-.22,0]],mt=ft[R],Dt=ft[w],Mt=tt[0]-z[0],jt=tt[1]-z[1],Xt=Math.hypot(Mt,jt),Qt=[-jt/Xt*.6,.8,Mt/Xt*.6];xt.quad([z[0],.6,z[1]],[tt[0],.6,tt[1]],[mt[0],1,mt[1]],[Dt[0],1,Dt[1]],Qt,[0,0,0,0,0,0,0,0],[.999,.999,.999])});let D=xt.build(),ut=["#9aa3aa","#8b949c","#a9a59d","#b98a72","#7f8a94"],At=new gn;At.ring(rt,0,.62,st);let Ft=D.clone();Ft.setIndex([...D.index.array].slice(24));let Wt=new on({vertexColors:!0,side:Je}),Yt=(w,R,z)=>{It.position.set(w[0]-fn,0,w[1]-pn),It.rotation.set(0,-w[4]*Math.PI/180,0),It.scale.set(w[2],5.4*(w[5]||1),w[3]),z.setColorAt(R,A.set(z.userData.r?w[5]?["#b0674c","#a35a44","#8b949c","#c0b7a8"][de()*4|0]:ut[(w[0]/90+w[1]/120|0)%5]:"#ffffff").multiplyScalar(.92+de()*.14))};if(r.house.length){let w=[...r.house,..._t],R=new zn(At.build(),Wt,w.length),z=new zn(Ft,Wt,w.length);z.userData.r=1;for(let tt of[R,z])w.forEach((ft,mt)=>{Yt(ft,mt,tt),It.updateMatrix(),tt.setMatrixAt(mt,It.matrix)}),tt.castShadow=!0,tt.receiveShadow=!n,i.add(tt)}await s();let ue=vh(["#f3efe6","#cfc8ba","#4f6473","#f3efe6"]),Rt=new gn,ne=new gn,se=new gn,Zt=[1,1,1],ve=w=>w.map(R=>[R[0]-fn,R[1]-pn]),ke=(w,R)=>{let z=w.reduce((tt,ft)=>[tt[0]+ft[0]/w.length,tt[1]+ft[1]/w.length],[0,0]);return w.map(tt=>{let ft=Math.hypot(tt[0]-z[0],tt[1]-z[1]);return[z[0]+(tt[0]-z[0])*(1-R/ft),z[1]+(tt[1]-z[1])*(1-R/ft)]})},sn=[],Wi=Yx(n);r.bl.forEach(([w,R,z,tt,ft=-.72])=>{let mt=ve(tt),Dt=z*Gi*1.15;if(R==="school"||R==="uni"){let Mt=R==="uni"?we("#b9bcbb"):[we("#e07b3a"),we("#4a7fb5"),we("#d9d4c8")][w.length%3],jt=mt.reduce((Xt,Qt)=>[Xt[0]+Qt[0]/4,Xt[1]+Qt[1]/4],[0,0]);if(mt.forEach((Xt,Qt)=>{if(Qt===3&&R==="school")return;let re=mt[(Qt+1)%4],Ne=re[0]-Xt[0],We=re[1]-Xt[1],rn=Math.hypot(Ne,We),Me=Math.atan2(We,Ne),Ye=(Xt[0]+re[0])/2,_n=(Xt[1]+re[1])/2,ze=Math.hypot(jt[0]-Ye,jt[1]-_n),$e=Math.min(6.5,rn*.3);mn(Rt,ne,Ye+(jt[0]-Ye)/ze*3.6,_n+(jt[1]-_n)/ze*3.6,Me,rn-5,$e,0,Dt,Zt,Mt)}),w==="VinUni"){let Xt=we("#f7f3ea"),Qt=we("#cfd0cb");[[17,0,11],[13,11,15],[9.5,15,23],[7,23,29],[4.6,29,34]].forEach(([re,Ne,We])=>{mn(re>9?Rt:ne,ne,jt[0],jt[1],.5,re,re,Ne,We,re>9?Zt:Xt,Qt),mn(ne,ne,jt[0],jt[1],.5,re+.8,re+.8,We-.5,We,Xt,Qt)}),sn.push(["cone",jt[0],39,jt[1],2.2,10,"#f3ead6"],["cone",jt[0],45.5,jt[1],.7,5,"#e0b04a"])}}else if(R==="park")Wi.add(mt,w);else if(R==="office"){let Mt=(Qt,re,Ne)=>[Qt[0]+(re[0]-Qt[0])*Ne,Qt[1]+(re[1]-Qt[1])*Ne],jt=[mt[0],Mt(mt[0],mt[1],.5),Mt(mt[3],mt[2],.5),mt[3]],Xt=[Mt(mt[0],mt[1],.56),mt[1],mt[2],Mt(mt[3],mt[2],.56)];[[jt,Dt],[Xt,Dt*.8]].forEach(([Qt,re])=>{se.ring(Qt,0,re,Zt,12,12),ne.cap(Qt,re,we("#8fa6b5")),se.ring(ke(Qt,1.6),re,re+3.5,Zt,12,12),ne.cap(ke(Qt,1.6),re+3.5,we("#b9cbd6"))})}else if(R==="mall")ne.ring(mt,0,Dt*.72,we("#f6f3ec")),se.ring(ke(mt,2.5),Dt*.72,Dt,Zt),ne.cap(mt,Dt*.72,we("#dcd8cd")),ne.cap(ke(mt,2.5),Dt,we("#e9ecec")),sn.push(["vault",(mt[0][0]+mt[2][0])/2,Dt,(mt[0][1]+mt[2][1])/2,50,12,ft]);else{if(R==="shop"||R==="med"){let Mt=mt,jt=(Qt,re)=>[0,1].map(Ne=>(Mt[0][Ne]*(1-Qt)+Mt[1][Ne]*Qt)*(1-re)+(Mt[3][Ne]*(1-Qt)+Mt[2][Ne]*Qt)*re),Xt=Math.atan2(Mt[1][1]-Mt[0][1],Mt[1][0]-Mt[0][0]);for(let Qt=0;Qt<9;Qt++){let re=jt(.16+Qt%3*.34,.18+(Qt/3|0)*.32),Ne=Qt%4===1;mn(ne,ne,re[0],re[1],Xt,6+de()*5,4+de()*3,Dt,Dt+(Ne?.5:1.8),we(Ne?"#7fb35a":"#e9e6de"),we(Ne?"#7fb35a":Qt%3?"#4f86ad":"#f3f1ea"))}}Rt.ring(mt,0,Dt),ne.cap(mt,Dt,we(R==="shop"?"#a9b0b3":"#d9d4c8"))}});let Xi=ln(n,{map:ue.map,roughnessMap:ue.rough,roughness:1,vertexColors:!0,emissive:16777215,emissiveMap:ue.dim,emissiveIntensity:0}),Fs=ln(n,{vertexColors:!0,roughness:.8}),[ds,En]=Wn(128,128),wn=ln(n,{map:(()=>{for(let w=0;w<8;w++)for(let R=0;R<8;R++)En.fillStyle=["#3f78a6","#2f6592","#5590bb","#285a86"][de()*4|0],En.fillRect(w*16,R*16,16,16),En.fillStyle="rgba(205,225,238,.5)",En.fillRect(w*16,R*16,16,2),En.fillRect(w*16,R*16,1.5,16);return bn(ds,1)})(),roughness:.1,metalness:.5,emissive:16777215,emissiveMap:(()=>{let[w,R]=Wn(128,128);R.fillStyle="#0b1626",R.fillRect(0,0,128,128);for(let z=0;z<64;z++)de()<.3&&(R.fillStyle=de()<.7?"#ffcf86":"#cfe3ff",R.fillRect(z%8*16+2,(z>>3)*16+4,12,8));return bn(w,1)})(),emissiveIntensity:0});c.push([Xi,"emissiveIntensity",0,1.2],[wn,"emissiveIntensity",0,.8]),[[Rt,Xi],[ne,Fs],[se,wn]].forEach(([w,R])=>{let z=new Ce(w.build(),R);z.castShadow=z.receiveShadow=!0,i.add(z)}),Wi.build().forEach(w=>i.add(w)),c.push(...Wi.night);let qi=ln(n,{color:6737872,roughness:.12,metalness:.3,side:Je});sn.forEach(w=>{let R;w[0]==="cone"?(R=new Ce(new vs(w[4],w[5],4),new on({color:w[6]})),R.position.set(w[1],w[2],w[3]),R.rotation.y=.5+Math.PI/4):(R=new Ce(new Mn(1,1,1,18,1,!1,0,Math.PI),qi),R.scale.set(w[5]*.35,w[4],w[5]/2),R.rotation.set(0,w[6],Math.PI/2,"YXZ"),R.position.set(w[1],w[2],w[3])),R.castShadow=!0,i.add(R)}),await s();let Yi=[];[...l.filter(w=>w[0]>=5),[16,o],[16,o]].forEach(([w,R])=>[-1,1].forEach(z=>Ht(R,z*w*.27,13,(tt,ft,mt)=>{de()<.55&&ai(Ls,tt,ft)&&Yi.push([tt,ft,mt])})));let oi=Sr([new Mn(.71,.71,.5,4,1).rotateY(Math.PI/4).scale(1.6,1,.75).translate(0,.45,0),new Mn(.5,.66,.42,4,1).rotateY(Math.PI/4).scale(1,1,.75).translate(-.1,.9,0)]);v(oi,ln(n,{roughness:.4}),Yi,(w,R,z)=>{It.position.set(w[0]-fn,0,w[1]-pn),It.rotation.set(0,-w[2],0),It.scale.setScalar(1),z.setColorAt(R,A.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][de()*6|0]))});{let w=pe.thuyen.map((R,z)=>[...R,z*1.7]);v(Sr([new Mn(.9,.5,.8,6).scale(2.2,1,1),new vs(1.5,5,3).scale(1,1,.12).translate(0,3,0)]),ln(n,{roughness:.5}),w,(R,z,tt)=>{It.position.set(R[0]-fn,.5,R[1]-pn),It.rotation.set(0,R[2],0),It.scale.setScalar(1.15),tt.setColorAt(z,A.set(["#ffffff","#ffd23f","#ff7f50","#ffffff"][z%4]))})}let Ln=[];a.forEach(([w,R])=>{yh[w]||w==="pearl"||(Ht([...R,R[0]],w==="lagoon"?5.5:3,w==="lagoon"?8:16,(z,tt)=>{!ai(R,z,tt)&&ai(Ls,z,tt)&&Ln.push([z,tt])}),Ht([...R,R[0]],w==="lagoon"?-5.5:-3,w==="lagoon"?8:16,(z,tt)=>{!ai(R,z,tt)&&ai(Ls,z,tt)&&Ln.push([z,tt])}))}),v(Sr([he(new vs(1.35,.9,8).translate(0,1.9,0),"#8a6a40","#c79f62"),he(new Mn(.09,.09,1.6,4).translate(0,.8,0),"#7a5f40")]),yt,Ln,(w,R,z)=>{It.position.set(w[0]-fn,.15,w[1]-pn),It.rotation.set(0,de()*6,0),It.scale.setScalar(.9+de()*.35),z.setColorAt(R,A.set("#ffffff"))}),pe.rieng&&pe.rieng({S:i,water:a,mat:ln,low:n,night:c,Geo:gn,col:we,box:mn,rect:dn,tex:bn,mkc:Wn,rnd:de,E:r,along:Ht,inst:v,spline:Ds,vm:yt,o3:It,cT:A,free:_e,tree:ye});let Xn=[],wi=(w,R,z)=>ai(Ls,w,R)&&Xn.push(w-fn,z,R-pn);l.forEach(([w,R])=>Ht(R,w/2+1.4,n?13:8.5,(z,tt)=>wi(z,tt,3.2))),[-10,10].forEach(w=>Ht(o,w,13,(R,z)=>wi(R,z,4))),a.forEach(([w,R])=>{yh[w]||[-7,7].forEach(z=>Ht([...R,R[0]],z,w==="lagoon"?7:10,(tt,ft)=>{ai(R,tt,ft)||wi(tt,ft,1.6)}))}),Lt.lamps.forEach(([w,R,z])=>Xn.push(w,z,R));let[li,I]=Wn(64,64),q=I.createRadialGradient(32,32,0,32,32,32);[[0,"rgba(255,244,214,1)"],[.14,"rgba(255,214,140,.9)"],[.4,"rgba(255,160,60,.28)"],[1,"rgba(255,140,40,0)"]].forEach(w=>q.addColorStop(...w)),I.fillStyle=q,I.fillRect(0,0,64,64);let at=new He;at.setAttribute("position",new Se(Xn,3));let Ot=new xi({map:bn(li),size:n?40:30,transparent:!0,opacity:0,depthWrite:!1,blending:ei,fog:!1}),kt=new Di(at,Ot);kt.renderOrder=6,kt.frustumCulled=!1,i.add(kt),c.push([Ot,"opacity",0,.85]),await s();let oe=(w,R)=>{let[z,tt]=Wn(2048,1024),ft=tt.createLinearGradient(0,0,0,1024);w.forEach(([jt,Xt])=>ft.addColorStop(jt,Xt)),tt.fillStyle=ft,tt.fillRect(0,0,2048,1024);let mt=(jt,Xt,Qt,re,Ne,We)=>{for(let rn of[jt,jt-2048,jt+2048]){if(rn+Qt<0||rn-Qt>2048)continue;tt.save(),tt.translate(rn,Xt),tt.scale(1,re);let Me=tt.createRadialGradient(0,0,0,0,0,Qt);Me.addColorStop(0,`rgba(${Ne},${We})`),Me.addColorStop(1,`rgba(${Ne},0)`),tt.fillStyle=Me,tt.fillRect(-Qt,-Qt,2*Qt,2*Qt),tt.restore()}};if(((jt,Xt,Qt,re)=>mt(jt,Xt,Qt,.7,R?"255,244,214":"255,170,90",re))(600,R?380:505,420,R?.5:.45),R)for(let jt=0;jt<44;jt++){let Xt=de()*2048,Qt=395+de()*88,re=.35+(490-Qt)/130;for(let Ne=0;Ne<16;Ne++){let We=de()-.5;mt(Xt+We*150*re,Qt-(1-We*We*4)*de()*26*re,(9+de()*17)*re,.75,"255,255,255",.3)}mt(Xt,Qt+5*re,62*re,.16,"150,172,196",.22)}else for(let jt=0;jt<70;jt++){let Xt=de()*2048,Qt=300+de()*190;for(let re=0;re<7;re++)mt(Xt+(de()-.5)*260,Qt+(de()-.5)*16,60+de()*90,.13,["120,130,175","170,140,160","90,105,155","210,160,140"][de()*4|0],.1)}let Mt=bn(z);return Mt.wrapS=ys,Mt},be=new la(4200,32,24),y=new Ce(be,new Tn({map:oe([[0,"#1f66b4"],[.34,"#3f8fd6"],[.43,"#7fbbea"],[.485,"#d6e8f2"],[.5,"#f3ead8"],[1,"#b9c7a6"]],1),side:Qe,fog:!1,toneMapped:!1,depthWrite:!1})),N=new Ce(be,new Tn({map:oe([[0,"#0a1230"],[.25,"#14234c"],[.4,"#16254e"],[.455,"#243566"],[.482,"#4d5682"],[.499,"#bd8870"],[.506,"#46506f"],[1,"#141d38"]]),side:Qe,fog:!1,toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}));y.renderOrder=-2,N.renderOrder=-1,i.add(y,N),c.push([N.material,"opacity",0,1]);let it=new ji;it.add(new Ce(be,y.material));let K=new yr(t),Z=K.fromScene(it,0,1,9e3).texture,Nt=new ji,Jt=new Tn({map:N.material.map,side:Qe});Nt.add(new Ce(be,Jt));let W=K.fromScene(Nt,0,1,9e3).texture;K.dispose(),i.environment=Z;let[ot,vt]=Wn(128,128),Bt=vt.createRadialGradient(64,64,0,64,64,64);return[[0,"rgba(255,190,80,.95)"],[.45,"rgba(255,170,60,.5)"],[1,"rgba(255,150,40,0)"]].forEach(w=>Bt.addColorStop(...w)),vt.fillStyle=Bt,vt.fillRect(0,0,128,128),{night:c,halo:bn(ot),e1:Z,e2:W,water:St,trees:L.length+qt.length}}var ae=i=>document.querySelector(i),Rr=i=>[...document.querySelectorAll(i)],In=(i,t=1)=>i.toFixed(t).replace(".",","),Fe=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),wr=pe.TYPES,$x=Object.keys(wr).filter(i=>i!=="a"),Jd=i=>{let t=i.filter(n=>n.th).length,e=i.length-t;return[e||!t?e+" t\xF2a":"",t?t+" khu th\u1EA5p t\u1EA7ng":""].filter(Boolean).join(" v\xE0 ")},Ia=()=>new Promise(i=>setTimeout(i)),Zn=matchMedia("(prefers-reduced-motion: reduce)").matches,dt={type:"a",lo:null,hi:null,view:!1,vc:[],sel:null,dusk:null},Le,Ae=null;fetch("data.json").then(i=>{if(!i.ok)throw 0;return i.json()}).then(async i=>{Le=i,Le.by=Object.fromEntries(Le.t.map(s=>[s.k,s])),ty(),Vi();try{Ae=await iy(),ae("#stage").classList.add("ready"),Ae.sync()}catch{ae("#stage").classList.add("nogl"),ae("#stage-msg").textContent="Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 3D. B\u1ED9 l\u1ECDc v\xE0 danh s\xE1ch t\xF2a b\xEAn d\u01B0\u1EDBi v\u1EABn d\xF9ng b\xECnh th\u01B0\u1EDDng."}let t=new URLSearchParams(location.search),e=t.get("toa"),n=t.get("goc");e&&Le.by[e]&&Da(e,!0),n&&Ae?Ae.view(n):e&&Le.by[e]&&Ae&&Ae.canh(e,t.get("canh"))}).catch(()=>{ae("#stage-msg").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3. Anh/Ch\u1ECB th\u1EED t\u1EA3i l\u1EA1i trang, ho\u1EB7c xem b\u1EA3ng gi\xE1 theo t\xF2a b\xEAn d\u01B0\u1EDBi."});var Us=i=>i.p[dt.type],Pn=()=>dt.lo!=null||dt.hi!=null||dt.view,Ns=()=>dt.dusk??Pn(),jd=i=>(dt.lo==null||i>=dt.lo)&&(dt.hi==null||i<=dt.hi),Qd=i=>i[1]==="k"?(dt.lo==null||i[4]>=dt.lo)&&(dt.hi==null||i[3]<=dt.hi):jd(i[0]),Pr=["b\u1EAFc","\u0111\xF4ng b\u1EAFc","\u0111\xF4ng","\u0111\xF4ng nam","nam","t\xE2y nam","t\xE2y","t\xE2y b\u1EAFc"],tf=["","nh\xECn xa","nh\xECn r\xF5","nh\xECn g\u1EA7n"],ef=["eco","boi","cv"],Cr=(i,t)=>i.vl.find(e=>e[0]===t),La=i=>Le.vc.find(t=>t[0]===i),Wl=i=>i.length>1?i.slice(0,-1).join(", ")+" v\xE0 "+i[i.length-1]:i[0]||"",Zx=i=>/^(Hồ|Công|Pháo|Bể|Nhánh|Biển|Kênh|Sông|Vườn|Khuôn|Điểm) /.test(i)?i[0].toLowerCase()+i.slice(1):i,nf=i=>i[0].toUpperCase()+i.slice(1),bh=i=>Zx(La(i)[2]||La(i)[1]),Eh=i=>i<5?"g\u1EA7n nh\u01B0 m\u1ECDi t\u1EA7ng":"t\u1EEB kho\u1EA3ng t\u1EA7ng "+i,sf=i=>i?i<15?", ngay s\xE1t":`, c\xE1ch kho\u1EA3ng ${i<995?Math.round(i/10)*10+" m":In(i/1e3)+" km"}`:"",Jx=i=>i?". T\u1EEB xa th\u1EA5y th\xE1p tr\u01B0\u1EE3t, m\xE1i v\xF2m tr\u01B0\u1EDBc; m\u1EB7t h\u1ED3 "+(i>90?"g\u1EA7n nh\u01B0 b\u1ECB m\xE1i nh\xE0 ph\xEDa tr\u01B0\u1EDBc che":"ch\u1EC9 l\u1ED9 m\u1ED9t ph\u1EA7n, t\u1EEB kho\u1EA3ng t\u1EA7ng "+i):"",rf=i=>(typeof i[3]=="string"?i[3]:i[3].map(([t,e])=>`m\u1EB7t ${Wl(t.map(n=>Pr[n]))} ${Eh(e)}`).join("; "))+sf(i[2])+Jx(i[5]),Kx={eco:" \u0110\u1EB9p nh\u1EA5t l\xFAc l\xEAn \u0111\xE8n, tr\u1EDDi m\xF9 th\xEC kh\xF3 th\u1EA5y.",phao:" Ch\u1EC9 c\xF3 v\xE0o d\u1ECBp l\u1EC5, s\u1EF1 ki\u1EC7n."},Mh=(i,t,e)=>{let n=Cr(i,t),s=n&&typeof n[3]!="string"&&n[3].find(r=>r[0].includes(e));return s?s[1]:99},af=(i,t)=>Pr.map((e,n)=>[n,Math.max(...t.map(s=>Mh(i,s,n)))]).sort((e,n)=>e[1]-n[1]).find(e=>e[1]<99),jx=i=>{let t=i.vl.map(e=>e[0]).filter(e=>!ef.includes(e));return Pr.map((e,n)=>{let s=t.filter(r=>Mh(i,r,n)<99);return{i:n,L:s,n:Math.max(0,...s.map(r=>Mh(i,r,n)))}}).sort((e,n)=>n.L.length-e.L.length||e.n-n.n)[0]},of=i=>!dt.view||(dt.vc.length?dt.vc.every(t=>Cr(i,t)):i.vr===2),lf=i=>{let t=Us(i);return t?Qd(t):dt.lo==null&&dt.hi==null&&(!i.th||dt.type==="a")},cf=i=>lf(i)&&of(i),Qx=i=>i.l.filter(([t,e])=>(dt.type==="a"||String(e)===dt.type)&&jd(t)).length,Kd=i=>In(i,i%1?1:0),Hi=i=>i?i[1]==="k"?(i[3]===i[4]?"":Kd(i[3])+"\u2013")+Kd(i[4])+" t\u1EF7":(i[1]==="o"?"":"\u2248")+In(i[0])+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1";function Sh(){let i=dt.lo,t=dt.hi,e=n=>In(n,n%1?1:0);return i==null&&t==null?"":i==null?`d\u01B0\u1EDBi ${e(t)} t\u1EF7`:t==null?`t\u1EEB ${e(i)} t\u1EF7`:`${e(i)}\u2013${e(t)} t\u1EF7`}function ty(){let i=ae("#amdlg");ae("#amx").onclick=()=>i.close(),i.addEventListener("click",s=>{s.target===i&&i.close()}),i.addEventListener("click",s=>{performance.now()-uf<450&&(s.stopPropagation(),s.preventDefault())},!0),ae("#amprev").onclick=()=>Ar(Tr-1),ae("#amnext").onclick=()=>Ar(Tr+1),ae("#amsee").onclick=()=>{i.close(),ae("#stage").scrollIntoView({block:"center",behavior:Zn?"auto":"smooth"}),dt.amk=Tr,Ae.mode("am"),Ae.see(Tr)},Rr("[data-type]").forEach(s=>s.onclick=()=>{dt.type=s.dataset.type,Vi()}),Rr("[data-r]").forEach(s=>s.onclick=()=>{let r=s.getAttribute("aria-pressed")==="true",[a,l]=s.dataset.r.split("-");dt.lo=r||!a?null:+a,dt.hi=r||!l?null:+l,ae("#lo").value=dt.lo??"",ae("#hi").value=dt.hi??"",Vi()});let t=s=>{let r=parseFloat(String(s).replace(",","."));return r>0?r:null},e=()=>{dt.lo=t(ae("#lo").value),dt.hi=t(ae("#hi").value),dt.lo!=null&&dt.hi!=null&&dt.lo>dt.hi&&([dt.lo,dt.hi]=[dt.hi,dt.lo]),Vi()},n;["lo","hi"].forEach(s=>ae("#"+s).oninput=()=>{clearTimeout(n),n=setTimeout(e,350)}),ae("#fview").onchange=s=>{dt.view=s.target.checked,dt.vc=[],Vi()},ae("#vcs").innerHTML=Le.vc.map(([s,r,a])=>`<button type="button" class="fc" data-vc="${s}">${Fe(a||r)} <small></small></button>`).join(""),Rr("[data-vc]").forEach(s=>s.onclick=()=>{let r=s.dataset.vc;dt.vc=dt.vc.includes(r)?dt.vc.filter(a=>a!==r):[...dt.vc,r],Vi()}),ae("#reset").onclick=()=>{dt.type="a",dt.lo=dt.hi=dt.dusk=null,dt.view=!1,dt.vc=[],ae("#lo").value=ae("#hi").value="",ae("#fview").checked=!1,Vi(),Ae&&Ae.home()},document.addEventListener("click",s=>{let r=s.target.closest("[data-am]");if(r){Ar(+r.dataset.am);return}let a=s.target.closest("[data-toa]");if(a){ae("#amdlg").open&&ae("#amdlg").close(),s.preventDefault(),Da(a.dataset.toa,!0),a.closest(".belowmap")&&ae("#ban-do").scrollIntoView({behavior:Zn?"auto":"smooth"});return}let l=s.target.closest("[data-goc]");if(l&&Ae){Ae.view(l.dataset.goc);let m=ae("#stage").getBoundingClientRect();(m.top<0||m.bottom>innerHeight)&&ae("#stage").scrollIntoView({block:"center",behavior:Zn?"auto":"smooth"});return}let o=s.target.closest("[data-canh]");if(o&&Ae){o.dataset.tu!==dt.sel&&Da(o.dataset.tu,!1),Ae.canh(o.dataset.tu,o.dataset.canh);let m=ae("#stage").getBoundingClientRect();(m.top<0||m.bottom>innerHeight)&&ae("#stage").scrollIntoView({block:"center",behavior:Zn?"auto":"smooth"});return}let c=s.target.closest("[data-loc]");if(c){dt.view=!0,dt.vc=[c.dataset.loc],ae("#fview").checked=!0,dt.sel&&(dt.sel=null),Vi(),Ae&&Ae.home(),ae("#ban-do").scrollIntoView({behavior:Zn?"auto":"smooth"});return}let h=s.target.closest("[data-settype]");if(h){dt.type=h.dataset.settype,Vi();return}let u=s.target.closest("[data-xe]");if(u){Ar(+u.dataset.xe);return}let d=s.target.closest("[data-ask]");if(d){let m=document.querySelector('[name="ghi-chu"]');m&&(m.value="Quan t\xE2m "+(Le.by[d.dataset.ask].th?"":"t\xF2a ")+Le.by[d.dataset.ask].n+(Sh()?", t\u1EA7m ti\u1EC1n "+Sh():"")+(dt.type!=="a"?", "+wr[dt.type]:""))}s.target.closest("#pclose")&&(dt.sel=null,wh(),Ae&&Ae.sync(),matchMedia("(max-width: 1000px)").matches&&ae("#stage").scrollIntoView({block:"center",behavior:Zn?"auto":"smooth"}))}),ae("#mini").onclick=()=>ae("#panel").scrollIntoView({behavior:Zn?"auto":"smooth",block:"start"})}function Vi(){Rr("[data-type]").forEach(l=>l.setAttribute("aria-pressed",l.dataset.type===dt.type)),Rr("[data-r]").forEach(l=>{let[o,c]=l.dataset.r.split("-");l.setAttribute("aria-pressed",(o?+o:null)===dt.lo&&(c?+c:null)===dt.hi)});let i=l=>{let o=Us(l);return o?o[1]==="k"?o[3]:o[0]:99},t=l=>Math.min(...dt.vc.map(o=>Cr(l,o)[1]))+(dt.vc.length>1&&af(l,dt.vc)?9:0),e=Le.t.filter(cf).sort((l,o)=>(dt.vc.length?t(o)-t(l):0)||i(l)-i(o));ae("#fvc").hidden=!dt.view,dt.view&&Rr("[data-vc]").forEach(l=>{let o=l.dataset.vc,c=dt.vc.includes(o),h=c?dt.vc:[...dt.vc,o],u=Le.t.filter(d=>lf(d)&&h.every(m=>Cr(d,m))).length;l.setAttribute("aria-pressed",c),l.disabled=!u&&!c,l.lastElementChild.textContent=u});let n=Pn(),s=Sh();n&&(dt.nk||dt.am)&&Ae&&Ae.mode("apt");let r=Le.t.filter(l=>l.p[dt.type]||dt.type==="a");ae("#count").innerHTML=n?`<b>${pe.khu2?Jd(e):e.length+"/"+Le.t.length+" t\xF2a"}</b> ph\xF9 h\u1EE3p: ${[s&&pe.gia+" "+wr[dt.type]+" "+s,dt.vc.length?"nh\xECn ra "+Wl(dt.vc.map(bh)):dt.view&&"c\xF3 m\u1EB7t nh\xECn g\u1EA7n ho\u1EB7c nh\xECn r\xF5 c\u1EA3nh \u0111\u1EB9p"].filter(Boolean).join(", ")}${dt.view&&!dt.vc.length?". Ch\u1ECDn c\u1EA3nh \u1EDF tr\xEAn \u0111\u1EC3 l\u1ECDc k\u1EF9 h\u01A1n, t\xEDnh c\u1EA3 n\u01A1i nh\xECn xa.":""}`:`<b>${Jd(pe.khu2?r:Le.t)}</b>, \u0111ang xem ${pe.gia} ${wr[dt.type]}`;let a="";if(s&&e.length<8){let l=$x.filter(o=>o!==dt.type).map(o=>[o,Le.t.filter(c=>c.p[o]&&Qd(c.p[o])&&of(c)).length]).filter(o=>o[1]);l.length?a=(e.length?"Mu\u1ED1n th\xEAm l\u1EF1a ch\u1ECDn? ":`Kh\xF4ng ${pe.dv} n\xE0o c\xF3 ${pe.gia} ${wr[dt.type]} ${s}. `)+`V\u1EDBi t\u1EA7m n\xE0y, th\u1EED xem: ${l.map(([o,c])=>`<button type="button" class="lk" data-settype="${o}">${wr[o]} (${c} ${pe.dv})</button>`).join(" ")}`:e.length||(a="Ch\u01B0a c\xF3 t\xF2a n\xE0o kh\u1EDBp. Anh/Ch\u1ECB n\u1EDBi kho\u1EA3ng gi\xE1 ho\u1EB7c b\u1ECF l\u1ECDc h\u01B0\u1EDBng nh\xECn.")}ae("#hint").innerHTML=a,ae("#hint").hidden=!a,ae("#list").innerHTML=n?e.map(l=>{let o=Us(l),c=s?Qx(l):0;return`<li><button type="button" data-toa="${l.k}"><b>${Fe(l.n)}</b><span class="lp">${Hi(o)}</span><small>${Fe(Le.z[l.z].e||Le.z[l.z].n)}${s?` \xB7 ${l.l.length?c+" tin rao trong t\u1EA7m":o&&o[1]==="k"?"kho\u1EA3ng tham kh\u1EA3o":"ch\u01B0a c\xF3 tin ri\xEAng"}`:""}</small>${dt.view?`<small class="lv">${Fe(ey(l))}</small>`:""}</button></li>`}).join(""):"",ae("#listbox h2").textContent=`${pe.khu2?"N\u01A1i":"T\xF2a"} ph\xF9 h\u1EE3p, ${dt.vc.length?"nh\xECn g\u1EA7n x\u1EBFp tr\u01B0\u1EDBc":"gi\xE1 t\u1EEB th\u1EA5p \u0111\u1EBFn cao"}`,ae("#listbox").hidden=!n||!e.length,wh(),Ae&&Ae.sync()}function ey(i){if(dt.vc.length>1){let e=af(i,dt.vc);return e?`M\u1EB7t ${Pr[e[0]]} th\u1EA5y c\u1EA3 ${dt.vc.length} c\u1EA3nh, ${Eh(e[1])}`:i.th?"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t d\xE3y kh\xE1c nhau":"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t m\u1EB7t kh\xE1c nhau c\u1EE7a t\xF2a"}let t=dt.vc.length&&Cr(i,dt.vc[0]);return t?nf((t[1]?tf[t[1]]+", ":"")+rf(t)):"Th\u1EA5y "+Wl(i.vl.filter(e=>e[1]>1&&!ef.includes(e[0])).map(e=>bh(e[0])))}function Da(i,t){dt.sel=i,wh(),Ae&&(Ae.sync(),t&&Ae.fly(i))}function wh(){let i=ae("#panel"),t=Le.by[dt.sel],e=ae("#mini");if(e.hidden=!t,i.parentNode.classList.toggle("co-toa",!!t),!t){i.innerHTML=ae("#ptpl").innerHTML;return}let n=Le.z[t.z],s=Us(t);e.innerHTML=`<b>${Fe(t.n)}</b> ${Hi(s)} <span>Xem \u01B0u, nh\u01B0\u1EE3c \u0111i\u1EC3m \u2193</span>`;let r=pe.chung(n),a=(S,g)=>{let _=t.p[S];return _?_[1]==="k"?`<tr${S===dt.type?' class="on"':""}><th>${g}</th><td><b>${Hi(_)}</b></td><td><small>${Fe(_[5]||"kho\u1EA3ng tham kh\u1EA3o")}</small></td></tr>`:`<tr${S===dt.type?' class="on"':""}><th>${g}</th><td><b>${Hi(_)}</b></td><td>${In(_[3])===In(_[4])?In(_[3]):In(_[3])+"\u2013"+In(_[4])} t\u1EF7<small>${_[1]==="o"?_[2]+" tin c\u1EE7a t\xF2a":_[2]+" tin "+r}</small></td></tr>`:`<tr><th>${g}</th><td colspan="2">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</td></tr>`},l=(S,g)=>{let _=t.p[S];return _?`<tr${S===dt.type?' class="on"':""}><th>${g}</th><td colspan="2"><b>${Hi(_)}</b><small>${Fe(_[5]||"")}</small></td></tr>`:""},o=S=>"<ul>"+S.map(g=>`<li>${Fe(g)}</li>`).join("")+"</ul>",c=S=>Math.max(1,Math.round(S*75/1e3/20*60)),h=Object.entries(t.w).sort((S,g)=>S[1]-g[1]).map(([S,g])=>`<li><span>${S}</span><b>${g<=15?`${g} ph\xFAt \u0111i b\u1ED9`:`${c(g)} ph\xFAt \u0111i xe`}</b></li>`).join(""),u=t.th?null:jx(t),d=u&&u.L.length>1?`M\u1EB7t ${Pr[u.i]}, ${Eh(u.n)}, th\u1EA5y c\xF9ng l\xFAc ${Fe(Wl(u.L.map(bh)))}.`:"",m=t.p.a&&t.p.a[1]==="o",f=Le.am.map((S,g)=>[g,S.xe&&!S.cho?hf(t,S):1e9]).sort((S,g)=>S[1]-g[1])[0];i.innerHTML=`<div class="ph1"><div><p class="eyebrow">${Fe(n.e||n.n)}</p><h2>${Fe(t.n)}</h2></div><button type="button" id="pclose" aria-label="\u0110\xF3ng">\xD7</button></div>
  <p class="pmeta">${t.mo?Fe(t.mo):`${t.f} t\u1EA7ng${t.u?` \xB7 ${t.u.toLocaleString("vi-VN")} c\u0103n`:""}`} \xB7 ${Fe(n.h)}</p>
  ${t.ap?`<p class="warn">${Fe(typeof t.ap=="string"?t.ap:"V\u1ECB tr\xED t\xF2a n\xE0y tr\xEAn b\u1EA3n \u0111\u1ED3 l\xE0 g\u1EA7n \u0111\xFAng: t\xE0i li\u1EC7u em c\xF3 ch\u1EC9 r\xF5 l\xF4 \u0111\u1EA5t, ch\u01B0a r\xF5 t\xF2a n\xE0o \u0111\u1EE9ng tr\u01B0\u1EDBc, t\xF2a n\xE0o \u0111\u1EE9ng sau.")}</p>`:""}
  ${t.th?`<table class="ptab ptk"><caption>Kho\u1EA3ng ${pe.gia}</caption><tbody>${pe.HANGTT.map(S=>l(...S)).join("")}</tbody></table>`:`<table class="ptab"><caption>${t.p.a&&t.p.a[1]==="k"?"M\u1EE9c gi\xE1 d\u1EF1 ki\u1EBFn":"Gi\xE1 rao trung b\xECnh"}</caption><tbody>${pe.HANG.map(S=>a(...S)).join("")}</tbody></table>`}
  ${n.gia?`<p class="warn">${Fe(n.gia)}</p>`:m||t.th?"":t.p.a?`<p class="warn">D\u1EA5u \u2248: t\xF2a n\xE0y qu\xE1 \xEDt tin rao n\xEAn d\xF9ng s\u1ED1 c\u1EE7a ${r}.</p>`:'<p class="warn">Ch\u1EE7 \u0111\u1EA7u t\u01B0 ch\u01B0a c\xF4ng b\u1ED1 t\xEAn t\xF2a n\xE0y n\xEAn em ch\u01B0a g\u1EAFn gi\xE1.</p>'}
  <h3>${t.th?"V\u1ECB tr\xED":"H\u01B0\u1EDBng nh\xECn"} ${t.vr===2?'<span class="tag2">H\u01B0\u1EDBng \u0111\u1EB9p</span>':""}</h3><p>${Fe(t.v)}${t.th?"":` <small>${t.vs==="r"?"Theo ghi ch\xFA trong tin rao.":"Suy t\u1EEB v\u1ECB tr\xED tr\xEAn b\u1EA3n \u0111\u1ED3, ch\u01B0a ki\u1EC3m t\u1EA1i c\u0103n."}</small>`}</p>
  ${t.vl.length?`<h3>C\u1EA3nh nh\xECn th\u1EA5y${t.th?"":", theo m\u1EB7t v\xE0 t\u1EA7ng"}</h3>${d?`<p class="nc">${d}</p>`:""}<ul class="vls">${t.vl.map(S=>`<li><b>${Fe(La(S[0])[1])}</b>${S[1]?` <span class="muc m${S[1]}">${tf[S[1]]}</span>`:""}<span class="vx">${Fe(nf(rf(S)))}.${Kx[S[0]]||""}${S[4]?` <button type="button" class="lk" data-canh="${S[0]}" data-tu="${t.k}" aria-label="Xem th\u1EED t\u1EEB ban c\xF4ng: ${Fe(La(S[0])[1])}">Xem th\u1EED</button>`:""}</span></li>`).join("")}</ul><p class="tiny">Em t\xEDnh t\u1EEB v\u1ECB tr\xED v\xE0 chi\u1EC1u cao nh\xE0 tr\xEAn b\u1EA3n \u0111\u1ED3, c\xF3 th\u1EC3 l\u1EC7ch v\xE0i t\u1EA7ng. C\xE2y l\u1EDBn ho\u1EB7c nh\xE0 x\xE2y sau c\xF3 th\u1EC3 che b\u1EDBt, n\xEAn l\xEAn \u0111\xFAng c\u0103n \u0111\u1EC3 xem.</p>`:""}
  <h3>V\xEC sao c\xF3 gi\xE1 n\xE0y</h3><p>${Fe(n.why)}</p>
  <div class="pc"><div class="pro"><h3>\u01AFu \u0111i\u1EC3m</h3>${o(n.pro)}</div><div class="con"><h3>Nh\u01B0\u1EE3c \u0111i\u1EC3m</h3>${o(n.con)}</div></div>
  <h3>Ch\u1ED7 \u0111\u1EC3 \xF4 t\xF4</h3><p class="oto">${n.xe?Fe(n.xe):`${n.ham?`<b>${n.ham} t\u1EA7ng h\u1EA7m.</b>`:"<b>Em ch\u01B0a c\xF3 t\xE0i li\u1EC7u ghi s\u1ED1 t\u1EA7ng h\u1EA7m.</b>"} Nh\xE0 \u0111\u1EC3 xe nhi\u1EC1u t\u1EA7ng g\u1EA7n nh\u1EA5t: <button type="button" class="lk" data-xe="${f[0]}">${Fe(Le.am[f[0]].n)}</button>, kho\u1EA3ng ${f[1]} ph\xFAt \u0111i b\u1ED9. ${n.ham===1?"Nh\xE0 c\xF3 \xF4 t\xF4 n\xEAn h\u1ECFi ban qu\u1EA3n l\xFD c\xF2n su\u1EA5t g\u1EEDi th\xE1ng kh\xF4ng, r\u1ED3i m\u1EDBi \u0111\u1EB7t c\u1ECDc.":"Su\u1EA5t g\u1EEDi th\xE1ng v\xE0 m\u1EE9c ph\xED c\u1EA7n h\u1ECFi ban qu\u1EA3n l\xFD t\u1EA1i th\u1EDDi \u0111i\u1EC3m mua."}${n.xeq?" "+Fe(n.xeq):""}`}</p>
  <h3>C\u01B0 d\xE2n \u0111\u01B0\u1EE3c d\xF9ng</h3>${o(n.am)}
  <h3>\u0110i l\u1EA1i trong khu</h3><ul class="walk">${h}</ul><p class="tiny">\u01AF\u1EDBc t\xEDnh t\u1EEB b\u1EA3n \u0111\u1ED3: \u0111i b\u1ED9 4,5 km/gi\u1EDD, xe 20 km/gi\u1EDD, ch\u01B0a t\xEDnh th\u1EDDi gian ch\u1EDD thang m\xE1y v\xE0 g\u1EEDi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">H\u1ECFi c\u0103n ${t.th?"":"t\xF2a "}${Fe(t.n)}</a>${n.u?`<a class="btn btn-ghost" href="${n.u}">Trang ${Fe(n.n)}</a>`:""}</div>`,i.scrollTop=0}var hf=(i,t)=>Math.max(1,Math.round(Math.hypot(i.c[0]-t.x,i.c[1]-t.y)*2.95*1.35/75)),ny=i=>Le.t.map(t=>[t,hf(t,i)]).sort((t,e)=>t[1]-e[1]).slice(0,4),Tr=0,uf=-999,df=".webp?v=2";function Ar(i){Tr=(i+Le.am.length)%Le.am.length;let t=Le.am[Tr],e=ae("#amdlg");ae("#amimg").src=`ti/${t.k}${df}`,ae("#amimg").alt=t.n,ae("#amname").textContent=t.n,ae("#amkind").textContent={c:"\u1EA2nh ch\u1EE5p",p:"\u1EA2nh ph\u1ED1i c\u1EA3nh",m:"\u1EA2nh minh h\u1ECDa",b:"H\xECnh d\u1EF1ng tr\xEAn b\u1EA3n \u0111\u1ED3 n\xE0y"}[t.l]+(t.ng?" \xB7 "+t.ng:""),ae("#amtext").textContent=t.d,ae("#amnear").innerHTML=ny(t).map(([n,s])=>`<button type="button" class="fc" data-toa="${n.k}">${Fe(n.s||n.n)} <small>${s} ph\xFAt</small></button>`).join(""),ae("#amsee").hidden=!Ae,e.open||e.showModal(),e.scrollTop=0}async function iy(){let i=ae("#stage"),t=ae("#gl"),e=ae("#labels"),n=ae("#lines"),s=i.clientWidth<700||matchMedia("(pointer: coarse)").matches,r=new Bl({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,s?1.75:2);r.setPixelRatio(a),r.toneMapping=_a,r.toneMappingExposure=1.06,r.shadowMap.enabled=!0,r.shadowMap.type=Es,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let l=new ji,o=new xn(34,1,6,9500);l.fog=new Yr(14674150,1100,4700);let c=new da(13624309,9212528,1),h=new ma(16770751,3.6);h.position.set(-560,470,330),h.castShadow=!0;{let I=h.shadow.camera;[I.right,I.top]=pe.bong,I.left=-I.right,I.bottom=-I.top,I.near=50,I.far=1700,h.shadow.mapSize.setScalar(s?2048:4096),h.shadow.bias=-6e-4,h.shadow.normalBias=.9}l.add(c,h);let u=(I,q,at=0)=>new k(I-fn,at,q-pn);await Ia();let d=await Zd(l,r,Le,s,Ia),m={},f=[],S=[],g={},_=Yd(),M=new Gn(1,1).rotateX(-Math.PI/2),E=new Ze,b=new Tn({color:14042437,side:2,transparent:!0,opacity:.9});for(let I of Le.t){(!g[I.z]||I.th)&&await Ia();let q=g[I.z]||(g[I.z]=I.th?pe.matnha(I,s):vh(Er[I.z],I.z==="lop",s)),[at,Ot,kt,oe,be,y]=I.th?pe.khoinha(I,Le,s):$d(I),N=ln(s,{map:q.map,roughnessMap:q.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:q.dim,emissiveIntensity:0}),it=ln(s,{vertexColors:!0,roughness:.85,emissive:16755002,emissiveIntensity:0});[[at,N],[Ot,it]].forEach(([W,ot])=>{let vt=new Ce(W,ot);vt.castShadow=vt.receiveShadow=!0,vt.userData.k=I.k,l.add(vt),I.th||(f.push(vt),S.push(vt))});let K=null;if(I.th){let W=new Ce(be,b);W.visible=!1,W.userData.k=I.k,l.add(W),f.push(W),K=new Ce(y,b),K.visible=!1,l.add(K)}let Z=ln(s,{color:Er[I.z][3],vertexColors:!0,roughness:.8,emissive:16755002,emissiveIntensity:0});if(!s&&!I.th){let W=new zn(_,Z,oe.length/6);for(let ot=0;ot<oe.length;ot+=6)E.position.set(oe[ot],oe[ot+1],oe[ot+2]),E.rotation.y=-oe[ot+3]+(oe[ot+4]<0?Math.PI:0),E.scale.set(oe[ot+5],Gi,.95),E.updateMatrix(),W.setMatrixAt(ot/6,E.matrix);W.receiveShadow=!0,l.add(W),S.push(W)}let Nt=new Ce(M,new Tn({map:d.halo,transparent:!0,opacity:0,depthWrite:!1,blending:ei,fog:!1}));Nt.position.set(I.c[0]-fn,.9,I.c[1]-pn),Nt.scale.set(78,1,78),Nt.renderOrder=5,Nt.visible=!1,l.add(Nt);let Jt=document.createElement("button");Jt.type="button",Jt.className="gtag",Jt.tabIndex=-1,Jt.dataset.toa=I.k,e.appendChild(Jt),m[I.k]={t:I,m:N,top:it,bm:Z,bc:new ce(Er[I.z][3]),halo:Nt,fx:q,e:Jt,vien:K,a:u(I.c[0],I.c[1],kt+7),hy:kt,cur:0,dim:0,w:0}}await Ia();let C=new Ce(new aa(24,28,48),b);C.rotation.x=-Math.PI/2,C.visible=!1,l.add(C);let x=!1,p=pe.marks(Hn).map(([I,q,at,Ot=3,kt=0])=>{let oe=document.createElement("span");return oe.className="mk",oe.textContent=I,e.appendChild(oe),{e:oe,n:I,k:kt,a:u(q,at,Ot)}}),T={e:document.createElement("span"),n:"",k:3,a:new k};T.e.className="mk mkc",e.appendChild(T.e),p.push(T);let U=ae("#cap"),P=null,X=null,Y=(()=>{let I=[],q=[],at=new ce,Ot=52;[[-27,27,4,16761946],[-10,39,-6,16738908],[8,30,6,7326719],[25,37,-3,16770976],[0,21,9,13208575]].forEach(([be,y,N,it],K)=>{let Z=9+K%3*2.4;for(let Nt=0;Nt<Ot;Nt++){let Jt=1-2*(Nt+.5)/Ot,W=Nt*2.39996,ot=Math.sqrt(1-Jt*Jt);for(let vt=3;vt<10;vt++){let Bt=vt/9;I.push(be+Math.cos(W)*ot*Z*Bt,y+Jt*Z*Bt-Bt*Bt*2,N+Math.sin(W)*ot*Z*Bt),at.set(it).multiplyScalar(.2+Bt*.8),q.push(at.r,at.g,at.b)}}});let kt=new He;kt.setAttribute("position",new Se(I,3)),kt.setAttribute("color",new Se(q,3));let oe=new Di(kt,new xi({size:2.1,map:d.halo,vertexColors:!0,transparent:!0,depthWrite:!1,blending:ei,fog:!1}));return oe.visible=!1,oe.frustumCulled=!1,oe.renderOrder=6,l.add(oe),oe})(),F=Le.am.map((I,q)=>{let at=document.createElement("button");return at.type="button",at.className="am",at.tabIndex=-1,at.innerHTML=`<img src="ti/${I.k}-nho${df}" width="228" height="152" alt="" decoding="async"><span>${Fe(I.n)}</span>`,at.onclick=()=>Ar(q),e.appendChild(at),{e:at,q:I,a:u(I.x,I.y,I.h)}}),V=Le.env.nk.filter(I=>I[6]).map(I=>{let q=document.createElement("span");return q.className="nk nk-"+({ten:"s",bad:"s",bas:"s",foot:"s",gym:"s",pool:"w",poolr:"w",pond:"w",splash:"w",jap:"g",yoga:"g",play:"k",gard:"g",lawn:"g",gazebo:"g",petal:"g",bbq:"k"}[I[0]]||"p"),q.textContent=I[6],e.appendChild(q),{e:q,z:pe.nkz[I[7]]||I[7],a:u(I[1],I[2],{light:13,clock:15,eiffel:13}[I[0]]||3.5)}}),J=Le.am.map((I,q)=>({q:I,i:q})).filter(I=>I.q.xe).map(({q:I,i:q})=>{let at=document.createElement("button");return at.type="button",at.className=I.cho?"xe cho":"xe",at.tabIndex=-1,at.innerHTML=`<b>P</b><span>${Fe(I.n)}</span>`,at.setAttribute("aria-label",I.n),at.title=I.n,at.onclick=()=>Ar(q),e.appendChild(at),{e:at,q:I,a:u(I.x,I.y,I.h)}}),B=new Vl(o,t);t.style.touchAction="pan-y";let G=0;t.addEventListener("touchend",()=>{G=0}),t.addEventListener("touchmove",I=>{if(I.touches.length<2||(I.cancelable&&I.preventDefault(),!P))return;let[q,at]=I.touches,Ot=Math.hypot(q.clientX-at.clientX,q.clientY-at.clientY);G&&te(G/Ot),G=Ot},{passive:!1}),t.addEventListener("pointercancel",()=>{Pt=null,B.enableDamping=!1,B.update(),B.enableDamping=!Zn}),B.enableDamping=!Zn,B.dampingFactor=s?.09:.12;let ht=B.rotateSpeed=s?.75:1;B.maxPolarAngle=1.5,B.minPolarAngle=.12,B.minDistance=130,B.maxDistance=1900,B.enableZoom=!0,B.zoomSpeed=.9;let H=!1;t.addEventListener("pointerdown",()=>{H=!0}),i.addEventListener("pointerleave",I=>{I.pointerType==="mouse"&&(H=!1)}),t.addEventListener("wheel",I=>{let q=H||I.ctrlKey;P&&q&&(I.preventDefault(),te(I.deltaY>0?1.07:.93)),(P||!q)&&I.stopImmediatePropagation()},{capture:!0,passive:!1});let $=0,j=0,lt=0,zt=0,et=!0,St=0,Ct=null,Vt=0,wt=()=>{let[I,q,at]=pe.nha(j<700,j/lt),Ot=u(...q);return[Ot.clone().add(new k(...at).multiplyScalar(I)),Ot]},ie=[130,1.5],nt=I=>{[B.minDistance,B.maxPolarAngle]=I},O=I=>{I!==o.fov&&(o.fov=I,o.updateProjectionMatrix())},ct=[0,0],bt=-1,Et=()=>{B.rotateSpeed=-o.fov/250},te=I=>{O(Math.max(16,Math.min(72,o.fov*I))),Et(),et=!0},Kt=I=>{o.near=I,o.updateProjectionMatrix()},_e=()=>{let I=B.target.clone().sub(o.position).setLength(.1);B.target.copy(o.position).add(I),B.minDistance=.09,B.maxDistance=.11,B.minPolarAngle=.5,B.maxPolarAngle=2.1,[B.minAzimuthAngle,B.maxAzimuthAngle]=ct,B.enablePan=!1,Et(),Kt(1.5),et=!0},he=()=>{if(B.maxDistance>1)return;let I=B.target.clone().sub(o.position).setLength(150);B.target.copy(o.position).add(I),B.maxDistance=1900,B.minPolarAngle=.12,B.minAzimuthAngle=-1/0,B.maxAzimuthAngle=1/0,B.enablePan=!0,B.rotateSpeed=ht,Kt(6)},Ie=()=>{let I=B.target.clone().sub(o.position).normalize(),[q,at]=ct,Ot=(q+at)/2,kt=Math.atan2(-I.x,-I.z)-Ot,oe=Ot+Math.atan2(Math.sin(kt),Math.cos(kt)),be=Math.hypot(I.x,I.z);(oe+bt*.2<q||oe+bt*.2>at)&&(bt=-bt);let y=Math.max(q,Math.min(at,oe+bt*Math.PI/4));ye(o.position.clone(),o.position.clone().add(new k(-Math.sin(y)*be,I.y,-Math.cos(y)*be).multiplyScalar(150)),o.fov,Re)},Re=[20,2.1],ye=(I,q,at=34,Ot)=>{if(he(),Ot||(P=null),Ot=Ot||ie,Zn){nt(Ot),O(at),o.position.copy(I),B.target.copy(q),B.update(),Ot===Re&&_e(),et=!0;return}Ot[0]<B.minDistance&&nt(Ot),Ct={t0:performance.now(),a:o.position.clone(),b:I,c:B.target.clone(),d:q,f:[o.fov,at],l:Ot},et=!0},De=()=>{let I=i.getBoundingClientRect();if(!I.width)return;let q=!j;j=I.width,lt=I.height;let at=innerWidth>1e3&&ae(".qc-dock")?.getBoundingClientRect();if(zt=at&&at.width?Math.max(0,I.right-at.left+8):0,r.setSize(j,lt,!1),o.aspect=j/lt,o.updateProjectionMatrix(),q){let[Ot,kt]=wt();o.position.copy(Ot),B.target.copy(kt),B.update()}et=!0};new ResizeObserver(De).observe(i),De(),B.addEventListener("change",()=>{et=!0;let I=B.target,[q,at]=pe.gh;I.x=Math.max(-q,Math.min(q,I.x)),I.z=Math.max(-at,Math.min(at,I.z))}),B.addEventListener("start",()=>{if(P){Ct&&(o.position.copy(Ct.b),B.target.copy(Ct.d),O(Ct.f[1]),Ct=null,_e());return}Ct=null,D=!1}),B.addEventListener("end",()=>{let I=xt[Gt];I&&(Math.hypot(B.target.x-I.a.x,B.target.z-I.a.z)>I.r*1.7+20||o.position.distanceTo(B.target)>760)&&(Gt=null,et=!0)}),s&&e.classList.add("touch");let Tt=I=>{if(!s)return null;let q=t.getBoundingClientRect(),at=I.clientX-q.left,Ot=I.clientY-q.top,kt=null;for(let oe of ue)if(oe.e.onclick||oe.e.dataset.toa){let be=oe.x-5,y=oe.y-5;if(at>=be&&at<=be+oe.w+10&&Ot>=y&&Ot<=y+oe.h+10){let N=Math.hypot(at-oe.x-oe.w/2,Ot-oe.y-oe.h/2);(!kt||N<kt.d)&&(kt={e:oe.e,d:N})}}return kt&&kt.e},L=new fr,qt=new $t,Pt=null,Ht=I=>{let q=t.getBoundingClientRect();qt.set((I.clientX-q.left)/q.width*2-1,-(I.clientY-q.top)/q.height*2+1),L.setFromCamera(qt,o);let at=L.intersectObjects(f)[0];return at&&at.object.userData.k};t.addEventListener("pointerdown",I=>Pt=[I.clientX,I.clientY]),t.addEventListener("pointerup",I=>{if(Pt&&Math.hypot(I.clientX-Pt[0],I.clientY-Pt[1])<(s?10:6)){let q=Tt(I);if(q){uf=performance.now(),q.click(),Pt=null;return}let at=Ht(I);at&&Da(at,!1)}Pt=null}),t.addEventListener("pointermove",I=>{I.pointerType==="mouse"&&!I.buttons&&(t.style.cursor=Ht(I)?"pointer":"grab")});let pt=I=>{if(P){te(I);return}let q=o.position.clone().sub(B.target).multiplyScalar(I),at=q.length();q.setLength(Math.max(B.minDistance,Math.min(B.maxDistance,at))),D=!1,ye(B.target.clone().add(q),B.target.clone())};ae("#zin").onclick=()=>pt(.7),ae("#zout").onclick=()=>pt(1.4),ae("#rot").onclick=()=>{if(P){Ct||Ie();return}let I=o.position.clone().sub(B.target).applyAxisAngle(new k(0,1,0),Math.PI/4);D=!1,ye(B.target.clone().add(I),B.target.clone())},ae("#capx").onclick=()=>Ae.fly(X),ae("#sun").onclick=()=>{let I=!Ns();st=!1,dt.dusk=I===Pn()?null:I,Ae&&Ae.sync()},ae("#apt").onclick=()=>Ae.mode("apt"),ae("#amb").onclick=()=>{dt.amk=null,Ae.mode("am")},ae("#nkb").onclick=()=>Ae.mode("nk"),ae("#home").onclick=()=>{Gt=null,D=!1,Ut();let[I,q]=wt();ye(I,q)};let le=new ce(14411240),_t=new ce(1780560),It=new ce(16768948),A=new ce(10335487),v=new ce(14083829),Q=new ce(7637172),yt=new ce(16777215),gt=new ce(5988224),Lt=new ce(16767428),xt={};Object.values(m).forEach(I=>{(xt[I.t.z]||(xt[I.t.z]={z:I.t.z,L:[],a:new k})).L.push(I)}),Object.values(xt).forEach(I=>{I.L.forEach(at=>I.a.add(at.a)),I.a.divideScalar(I.L.length),I.r=Math.max(26,...I.L.map(at=>Math.hypot(at.a.x-I.a.x,at.a.z-I.a.z)+(at.t.r||12))),I.hy=Math.max(...I.L.map(at=>at.hy)),I.a.y=I.hy+7;let q=I.e=document.createElement("button");q.type="button",q.className="gz",q.tabIndex=-1,e.appendChild(q),q.onclick=()=>{if(I.L[0].t.th&&!dt.nk){Gt=I.z,Da(I.L[0].t.k,!0);return}Gt=I.z;let at=rt(dt.nk||dt.am?1.15:.8).setLength(dt.nk?Math.min(j<700?480:340,Math.max(150,I.r*(j<700?5.4:3.9))):j<700?600:500),Ot=I.a.clone();Ot.y=dt.nk?0:20,ye(Ot.clone().add(at),Ot)}});let rt=I=>{let q=o.position.clone().sub(B.target),at=Math.hypot(q.x,q.z)||1;return q.y=Math.max(q.y,at*I),q},st=!1,Ut=()=>{st&&(st=!1,dt.dusk=null,Ae.sync())},Gt=null,D=!1,ut=(I,q)=>I.flatMap(at=>q.map(Ot=>[Ot,at])).sort((at,Ot)=>Math.hypot(at[0],at[1]*1.2)-Math.hypot(Ot[0],Ot[1]*1.2)),At=[[0,6],[0,24],[0,42],[0,60]],Ft=ut([-26,-14,-5,4,14,24,34],[0,-14,14,-26,26,-38,38]),Wt=ut([6,28,50,72,94,116],[0,-40,40,-80,80]),Yt=[];for(let I of[6,24,42,60,80,105,130])for(let q of[0,-35,35,-65,65,-95,95])Yt.push([q,I]);for(let I of[-14,-36])for(let q of[-60,60,-95,95])Yt.push([q,I]);Yt.sort((I,q)=>Math.hypot(I[0],I[1])-Math.hypot(q[0],q[1]));for(let I of[-140,140,-185,185])for(let q of[0,30,60,-30])Yt.push([I,q]);for(let I of[-16,-38,-60])for(let q of[0,30,-30,55,-55,80,-80,110,-110])Yt.push([q,I]);let ue=[],Rt=(I,q,at,Ot,kt,oe,be,y)=>{I.style.transform=`translate3d(${q.toFixed(1)}px,${at.toFixed(1)}px,0)`,ue.push({e:I,x:q,y:at,a:Ot,dx:q-kt,dy:at-oe,w:be,h:y})},ne=(I,q)=>{I._v!==q&&(I._v=q,I.style.visibility=q?"visible":"hidden")},se=new k;function Zt(){for(let I of ue){se.copy(I.a).project(o),I.x=(se.x+1)/2*j+I.dx,I.y=(1-se.y)/2*lt+I.dy;let q=se.z<1&&I.x>-I.w*.5&&I.x<j-I.w*.5&&I.y>(j<700?58:0)&&I.y<lt-8;ne(I.e,q),q&&(I.e.style.transform=`translate3d(${I.x.toFixed(1)}px,${I.y.toFixed(1)}px,0)`)}}let ve=pe.land,ke=ae(".mctl").offsetWidth+22;function sn(){ue.length=0;let I="",q=new k,at=[[0,0,j<=700?j:ke,62]],Ot=(W,ot,vt,Bt)=>at.some(w=>W<w[2]&&vt>w[0]&&ot<w[3]&&Bt>w[1])?!1:(at.push([W,ot,vt,Bt]),!0),kt=()=>{let W=j<700,ot=W?40:58,vt=W?26:34,Bt=W?76:96,w=W?23:27,R=dt.amk==null?F:[F[dt.amk],...F.filter((Dt,Mt)=>Mt!==dt.amk)],z=[];for(let Dt of R){if(Dt.on=!1,!dt.am){ne(Dt.e,!1);continue}q.copy(Dt.a).project(o);let Mt=(q.x+1)/2*j,jt=(1-q.y)/2*lt;if(q.z>1||Mt<14||Mt>j-14||jt<60||jt>lt-6){ne(Dt.e,!1);continue}z.push([Dt,Mt,jt])}let tt=(Dt,Mt,jt,Xt)=>{let Qt=Xt===1?Bt:Xt===2?vt:14,re=Xt===1?ot+7:Xt===2?vt+6:7,Ne=Xt===1?re+w:Xt===2?re:14;return Xt===1&&(Mt<Qt/2||Mt>j-Qt/2||jt+w>lt)||Xt<3&&!ve.includes(Dt.q.k)&&z.some(([We,rn,Me])=>We!==Dt&&rn>Mt-Qt/2-6&&rn<Mt+Qt/2+6&&Me>jt-re-6&&Me<jt-re+Ne+6)||!Ot(Mt-Qt/2-2,jt-re-2,Mt+Qt/2+2,jt-re+Ne+1)?!1:(Dt.on=!0,Dt.lv=Xt,Dt.e.dataset.lv=Xt,Rt(Dt.e,Mt-Qt/2,jt-re,Dt.a,Mt,jt,Qt,Ne),ne(Dt.e,!0),!0)};z.filter(([Dt,Mt,jt])=>!tt(Dt,Mt,jt,1)).filter(([Dt,Mt,jt])=>!tt(Dt,Mt,jt,2)).forEach(([Dt,Mt,jt])=>[[0,0],[18,0],[-18,0],[0,18],[0,-18],[30,14],[-30,14]].some(([Xt,Qt])=>tt(Dt,Mt+Xt,jt+Qt,3))||ne(Dt.e,!1))},oe=[];for(let W of J){if(D||dt.am){ne(W.e,!1);continue}W.ws||(W.ws=[0,1].map(R=>(W.e.classList.toggle("gon",!R),W.e.offsetWidth)),W.k=1),q.copy(W.a).project(o);let ot=(q.x+1)/2*j,vt=(1-q.y)/2*lt,Bt=W.ws[0]/2+1,w=q.z<1&&ot>Bt&&ot<j-Bt&&vt>84&&vt<lt+4?[4,16,30].find(R=>Ot(ot-Bt,vt-R-22,ot+Bt,vt-R)):0;w?oe.push([W,ot,vt,w,at[at.length-1]]):ne(W.e,!1)}let be=j>=700||o.position.distanceTo(B.target)<620;for(let[W,ot,vt,Bt,w]of oe){let R=W.ws[1]/2+1,z=be&&ot>R&&ot<j-R&&!at.some(tt=>tt!==w&&ot-R<tt[2]&&ot+R>tt[0]&&vt-Bt-22<tt[3]&&vt-Bt>tt[1])?1:0;z&&(w[0]=ot-R,w[2]=ot+R),W.k!==z&&(W.k=z,W.e.classList.toggle("gon",!z)),Rt(W.e,ot-W.ws[z]/2,vt-Bt-22,W.a,ot,vt,W.ws[z],22),ne(W.e,!0)}dt.am&&kt();let y=o.position.distanceTo(B.target)>(j<700?760:660),N=Object.values(m).filter(W=>W.on).length,it=Object.values(xt);for(let W of it)W.on=!1;let K=()=>{if(y)for(let W of it.filter(ot=>!Pn()||ot.n).map(ot=>(q.copy(ot.a).project(o),ot.sy=-q.y,ot)).sort((ot,vt)=>ot.sy-vt.sy)){q.copy(W.a).project(o);let ot=(q.x+1)/2*j,vt=(1-q.y)/2*lt;if(q.z>1||ot<0||ot>j||vt<0||vt>lt)continue;let Bt=!1;for(let[w,R]of Yt){if(j<700&&Math.abs(w)>130)continue;let z=Math.max(W.w/2+3,Math.min(j-W.w/2-3-zt,ot+w));if(vt-R-W.h>1&&Ot(z-W.w/2-3,vt-R-W.h-1,z+W.w/2+3,vt-R+1)&&(Bt=!0,W.on=!0,Rt(W.e,z-W.w/2,vt-R-W.h,W.a,ot,vt,W.w,W.h),R>0&&(I+=`M${z.toFixed(1)} ${(vt-R).toFixed(1)}L${ot.toFixed(1)} ${(vt+6).toFixed(1)}`)),Bt)break}}},Z=()=>{let W=V.filter(vt=>{let Bt=!Gt||vt.z===Gt;return Bt||ne(vt.e,!1),Bt}),ot=o.position.distanceTo(B.target);for(let vt of W){let Bt=!1;if(dt.nk&&ot<(j<700?560:640)){let w=vt.w||(vt.w=vt.e.offsetWidth),R=19;q.copy(vt.a).project(o);let z=(q.x+1)/2*j,tt=(1-q.y)/2*lt;if(q.z<1&&z>w/2&&z<j-w/2&&tt>60&&tt<lt-4){for(let ft of[4,16,28])if(Ot(z-w/2-1,tt-ft-R,z+w/2+1,tt-ft)){Bt=!0,Rt(vt.e,z-w/2,tt-ft-R,vt.a,z,tt,w,R);break}}}ne(vt.e,Bt)}},Nt=!0;j<700&&Nt&&K(),dt.nk&&Z();let Jt=Object.values(m).map(W=>(q.copy(W.a).project(o),{o:W,x:(q.x+1)/2*j,y:(1-q.y)/2*lt,z:q.z,pr:(W.t.k===dt.sel?100:0)+(W.on&&Pn()?10:0)+(W.t.z===Gt?5:0)+(W.t.vr===2?.3:0)-q.z})).sort((W,ot)=>ot.pr-W.pr);for(let W of Jt){let{o:ot}=W,vt=ot.t.k===dt.sel,Bt=(y||dt.nk||Gt&&ot.t.z!==Gt&&!Pn())&&!vt,w=(Bt?ot.wm:ot.w)||60,R=vt?32:Bt?16:21,z=!1,tt=0,ft=0,mt=!D&&!(y&&!vt&&(!Pn()||N>12))&&!(dt.am&&!vt)&&!(dt.nk&&!vt&&(y||Gt&&ot.t.z!==Gt))&&W.z<1&&W.x>w/2&&W.x<j-w/2&&W.y>40&&W.y<lt+10;if(ot.e.classList.toggle("nm",Bt),ot.e.classList.toggle("gt-cur",!y&&!dt.nk&&ot.t.z===Gt),mt&&!(Pn()&&!ot.on&&!vt))for([ft,tt]of Bt?Ft:ot.t.z===Gt?Wt:At){let Dt=W.x+ft;if(Dt>w/2&&Dt<j-w/2&&W.y-tt-R>1&&Ot(Dt-w/2-1,W.y-tt-R,Dt+w/2+1,W.y-tt)){z=!0;break}}ne(ot.e,z),z&&(Rt(ot.e,W.x+ft-w/2,W.y-tt-R,ot.a,W.x,W.y,w,R),tt>0&&(I+=`M${(W.x+ft).toFixed(1)} ${(W.y-tt-2).toFixed(1)}L${W.x.toFixed(1)} ${W.y.toFixed(1)}`))}j>=700&&Nt&&K(),dt.nk||Z(),dt.am||kt();for(let W of it)ne(W.e,W.on);n.setAttribute("d",I),U.hidden=!D||!P;for(let W of p){if(D?W.k!==D:W.k===3||y&&!W.k||F.some(R=>R.on&&R.q.n.includes(W.n))){ne(W.e,!1);continue}q.copy(W.a).project(o);let ot=(q.x+1)/2*j,vt=(1-q.y)/2*lt,Bt=W.w||(W.w=W.e.offsetWidth),w=q.z<1&&ot>Bt/2&&ot<j-Bt/2&&vt>20&&vt<lt-10&&Ot(ot-Bt/2,vt-9,ot+Bt/2,vt+9);ne(W.e,w),w&&Rt(W.e,ot-Bt/2,vt-9,W.a,ot,vt,Bt,18)}}function Wi(){let I=St;l.fog.color.copy(le).lerp(_t,I),h.color.copy(It).lerp(A,I),h.intensity=4.1-I*3.2,c.color.copy(v).lerp(Q,I),c.intensity=s?1.75-I*.75:.8+I*.05,l.environmentIntensity=.55-I*.3,l.environment=I>.5?d.e2:d.e1;let q=!Pn();d.night.forEach(([at,Ot,kt,oe])=>{at[Ot]=kt+(oe-kt)*I});for(let at of Object.values(m)){let Ot=at.cur>.02,kt=at.t.k===dt.sel;at.m.emissiveMap=Ot||q?at.fx.lit:at.fx.dim,at.m.emissiveIntensity=Ot?Math.max(I*.8,at.cur*(.5+I*1.5)):I*(q?.8:.4),at.top.emissiveIntensity=at.cur*.3,at.m.color.copy(yt).lerp(gt,at.dim),kt&&!Ot&&at.m.color.copy(Lt),at.top.color.copy(at.m.color),at.bm.color.copy(at.bc).multiply(at.m.color),at.bm.emissiveIntensity=Ot?at.cur*.3:0,at.halo.visible=Ot&&!at.t.th,at.halo.material.opacity=at.cur*.85}}let Xi=!s&&!Zn,Fs=0,ds=!0,En=!1,wn=0,qi=0,Yi=0,oi=0,Ln=0,Xn=null,wi=!1;new IntersectionObserver(I=>{let q=I[I.length-1];ds=q.isIntersecting,document.body.classList.toggle("xem-bd",q.intersectionRatio>.5)},{threshold:[0,.02,.5,.55]}).observe(i);function li(I){if(requestAnimationFrame(li),!ds)return;let q=Math.min(.05,(I-Vt)/1e3||.016);if(Vt=I,Ct){let y=Math.min(1,(I-Ct.t0)/700),N=1-Math.pow(1-y,3);if(o.position.lerpVectors(Ct.a,Ct.b,N),B.target.lerpVectors(Ct.c,Ct.d,N),O(Ct.f[0]+(Ct.f[1]-Ct.f[0])*N),y>=1){let it=Ct.l;nt(it),Ct=null,it===Re&&_e()}et=!0}B.update();let at=Pn()?1:0,Ot=(y,N)=>Zn||Math.abs(y-N)<.01?N:y+(N-y)*Math.min(1,q*7),kt=Ot(St,Ns()?1:0);kt!==St&&(St=kt,et=!0);let oe=Ot($,dt.nk?1:0);if(oe!==$){$=oe;let y=1-$*.93;S.forEach(N=>N.scale.y=y);for(let N of Object.values(m))N.a.y=N.hy*y+7-$*4;for(let N of Object.values(xt))N.a.y=N.hy*y+7;(!s||$===0||$===1)&&(r.shadowMap.needsUpdate=!0),et=!0}for(let y of Object.values(m)){let N=Ot(y.cur,at&&y.on?1:0),it=Ot(y.dim,at&&!y.on?1:0);(N!==y.cur||it!==y.dim)&&(y.cur=N,y.dim=it,et=!0)}if(!et&&En&&I-wn>140&&(En=!1,e.classList.remove("mv"),sn()),!et){Ln=0,oi=0,Xi&&I-Fs>50&&(Fs=I,d.water.offset.set(I*6e-6,I*4e-6),r.render(l,o));return}et=!1;let be=I-wn<500;if(wn=I,Wi(),Y.visible=P==="phao"&&Ns(),C.visible=x&&!P,r.render(l,o),be&&(oi++,Ln+=Math.min(120,I-Yi),oi>=14)){let y=Ln/oi,N=it=>{a=it,r.setPixelRatio(it),r.setSize(j,lt,!1),r.render(l,o)};oi=Ln=0,Xn&&y>Xn[0]*.88?(N(Xn[1]),wi=!0):!wi&&y>23&&a>1?(Xn=[y,a],N(Math.max(1,a-(y>40?.5:.25)))):Xn=null}Yi=I,be&&!En&&(En=!0,e.classList.add("mv")),En&&I-qi<330?Zt():(qi=I,sn())}{let I=new Set;l.traverse(q=>{let at=q.material;if(at)for(let Ot of["map","emissiveMap"])at[Ot]&&I.add(at[Ot])}),Object.values(g).forEach(q=>I.add(q.lit));for(let q of I)r.initTexture(q),await Ia()}t.addEventListener("webglcontextrestored",()=>{r.shadowMap.needsUpdate=!0,et=!0});{let I=Object.values(m);I.forEach(q=>q.halo.visible=!q.t.th),C.visible=!0,await Promise.race([r.compileAsync(l,o),new Promise(q=>setTimeout(q,5e3))]),I.forEach(q=>q.halo.visible=!1),C.visible=!1}return requestAnimationFrame(li),typeof THU<"u"&&THU&&(window.__m={cam(I,q,at,Ot,kt,oe){dt.dusk=oe,Ae.sync();let be=u(I,q);ye(be.clone().add(new k(Math.sin(kt)*Math.cos(Ot),Math.sin(Ot),Math.cos(kt)*Math.cos(Ot)).multiplyScalar(at)),be)}}),{sync(){let I=Ns(),q=ae("#sun");i.classList.toggle("dusk",I),q.setAttribute("aria-pressed",I),q.setAttribute("aria-label",I?"T\u1EAFt \u0111\xE8n, v\u1EC1 c\u1EA3nh ban ng\xE0y":"L\xEAn \u0111\xE8n, xem c\u1EA3nh ban \u0111\xEAm"),q.querySelector("span").textContent=I?"T\u1EAFt \u0111\xE8n":"L\xEAn \u0111\xE8n";for(let kt of Object.values(m)){kt.on=cf(kt.t);let oe=Us(kt.t);kt.e.innerHTML=`<b>${Fe(kt.t.s||kt.t.n)}</b><s>${Fe(kt.t.s||kt.t.k)}</s> <i>${oe?Hi(oe):"ch\u01B0a c\xF3 gi\xE1"}</i>`,kt.e.className="gtag"+(Pn()&&kt.on?" lit":"")+(kt.t.k===dt.sel?" sel":""),kt.e.setAttribute("aria-label",`${kt.t.n}, ${Hi(oe)}`)}let at=Object.values(m);at.forEach(kt=>{kt.w=kt.e.offsetWidth}),at.forEach(kt=>kt.e.classList.add("nm")),at.forEach(kt=>{kt.wm=kt.e.offsetWidth}),at.forEach(kt=>kt.e.classList.remove("nm"));for(let kt of Object.values(xt)){let oe=Pn()?kt.L.filter(Z=>Z.on):kt.L,be=oe.map(Z=>Us(Z.t)).filter(Boolean),y=be.map(Z=>Z[0]),N=Math.min(...y),it=Math.max(...y),K=be.length&&be.every(Z=>Z[1]!=="o")?"\u2248":"";kt.n=oe.length,kt.e.className="gz"+(Pn()?" lit":""),kt.e.innerHTML=`<u style="background:${Er[kt.z][4]}"></u><i>${Fe(pe.ten(Le.z[kt.z].n,j<700))}</i><b>${kt.L[0].t.th?Hi(Us(kt.L[0].t)):be.length&&be.every(Z=>Z[1]==="k")?Hi(["","k",0,Math.min(...be.map(Z=>Z[3])),Math.max(...be.map(Z=>Z[4]))]):be.length?K+(In(N)===In(it)?In(N):In(N)+"\u2013"+In(it))+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1"}</b>${Pn()&&!kt.L[0].t.th?`<small>${oe.length} t\xF2a</small>`:""}`}for(let kt of Object.values(xt))kt.w=kt.e.offsetWidth,kt.h=kt.e.offsetHeight;let Ot=m[dt.sel];x=!!Ot&&!Ot.t.th,Ot&&C.position.set(Ot.a.x,2,Ot.a.z);for(let kt of Object.values(m))kt.vien&&(kt.vien.visible=kt===Ot);et=!0},view(I){if((dt.am||dt.nk)&&Ae.mode("apt"),Gt=null,D=!1,I==="ecopark"){let kt=m[pe.toaEco],oe=u(...Hn),be=oe.sub(kt.a).setY(0).normalize(),y=new k(kt.a.x,kt.hy*.86,kt.a.z).addScaledVector(be,30),N=y.clone().addScaledVector(be,150);N.y-=13,Ns()||(dt.dusk=st=!0,Ae.sync()),ye(y,N),D=2;return}Ut();let q=pe.goc[I];if(!q){Ae.home();return}let[at,Ot]=q.map(kt=>u(...kt));j<700&&(at=Ot.clone().add(at.sub(Ot).multiplyScalar(1.25))),ye(at,Ot),D=1,et=!0},canh(I,q){let at=Le.by[I],Ot=at&&Cr(at,q),kt=Ot&&Ot[4];if(!kt)return;let[oe,be,y,N,it,K]=kt,Z=q==="phao"||q==="eco",[,Nt,Jt]=La(q);(dt.am||dt.nk)&&Ae.mode("apt"),Gt=null,(Z?!Ns():Ns()&&(st||dt.dusk===null))&&(dt.dusk=Z,st=!0,Ae.sync());let W=u(oe,be,(6+(y-2)*3.25)/2.95),ot=u(it,K,q==="phao"?38:2),vt=ot.clone().sub(W).setY(0).normalize();W.addScaledVector(vt,1.5);let Bt=Math.atan2(-vt.x,-vt.z),w=f.filter(tt=>tt.userData.k===I).map(tt=>new Ce(tt.geometry,tt.material)),R=new fr;R.far=9;let z=tt=>(R.set(W,new k(-Math.sin(tt),0,-Math.cos(tt))),!R.intersectObjects(w).length);if(ct=[-1,1].map(tt=>{let ft=.12;for(;ft<2.6&&z(Bt+tt*ft);)ft+=.12;return Bt+tt*(ft-.12)}),q==="eco"){let[tt,ft]=pe.gh,mt=150;do ot.copy(W).addScaledVector(vt,mt);while((Math.abs(ot.x)>tt||Math.abs(ot.z)>ft)&&(mt-=15)>30);ot.y=W.y-mt*.07}bt=-1,X=I,ye(W,ot,j<lt*1.1?62:50,Re),P=q,D=q==="eco"?2:3,T.e.textContent=(Jt||Nt)+sf(Ot[2]),T.w=0,T.a.copy(u(it,K,q==="phao"?51+Math.hypot(ot.x-W.x,ot.z-W.z)*.036:q==="song"?17:8)),Y.position.copy(u(it,K)),U.firstChild.textContent=`\u0110\u1EE9ng \u1EDF t\u1EA7ng ${y}, m\u1EB7t ${Pr[N]}, t\xF2a ${at.s||at.n}.${q==="phao"?" Ph\xE1o hoa v\u1EBD minh h\u1ECDa.":""} K\xE9o \u0111\u1EC3 nh\xECn quanh.`},fly(I){D=!1,Ut();let q=m[I],at=(P?rt(.62):o.position.clone().sub(B.target)).setLength(q.t.r?Math.max(j<700?420:330,q.t.r*(j<700?4.6:3.1)):j<700?420:380);q.t.r&&at.copy(rt(.75).setLength(at.length()));let Ot=q.a.clone();Ot.y=dt.nk?0:q.a.y*.5,ye(Ot.clone().add(at),Ot)},mode(I){dt.am=I==="am",dt.nk=I==="nk",[["#apt",I==="apt"],["#amb",dt.am],["#nkb",dt.nk]].forEach(([q,at])=>ae(q).setAttribute("aria-pressed",at)),e.classList.toggle("noi",dt.nk),e.classList.toggle("amon",dt.am);for(let q of Object.values(m).filter(at=>!at.t.th))for(let[at,Ot]of[[q.m,.34],[q.top,.5],[q.bm,.12]])at.transparent=dt.am,at.opacity=dt.am?Ot:1,at.needsUpdate=!0;if(r.shadowMap.needsUpdate=!0,Ae.sync(),dt.am&&!Gt&&dt.amk==null&&o.position.distanceTo(B.target)>700){let q=u(...pe.tam.am[j<700?0:1]);ye(q.clone().add(rt(1.05).setLength(j<700?1640:1180)),q)}if(dt.nk){D=!1;let q=o.position.distanceTo(B.target)>700,at=q?u(...pe.tam.nk[j<700?0:1]):B.target.clone();at.y=0;let Ot=rt(1.15);q?Ot.setLength(j<700?900:700):P&&Ot.setLength(j<700?480:340),ye(at.clone().add(Ot),at)}},home(){Gt=null,D=!1,st=!1;let[I,q]=wt();ye(I,q)},see(I){D=!1;let q=F[I],at=o.position.clone().sub(B.target);at.y=Math.max(at.y,at.length()*.55),at.setLength(j<700?470:430),ye(q.a.clone().add(at),q.a.clone())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
