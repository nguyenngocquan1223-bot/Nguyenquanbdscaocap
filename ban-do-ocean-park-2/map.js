(()=>{var _s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Iu=0,kc=1,Pu=2;var Ds=1,Lu=2,wr=3,ys=0,on=1,We=2,Ns=0,Er=1,li=2,Gc=3,Vc=4,Du=5;var Us=100,Nu=101,Uu=102,Fu=103,Ou=104,Bu=200,zu=201,ku=202,Gu=203,Hc=204,Wc=205,Vu=206,Hu=207,Wu=208,Xu=209,qu=210,Yu=211,$u=212,Zu=213,Ju=214,wo=0,Eo=1,Ao=2,or=3,To=4,Ro=5,Co=6,Io=7,il=0,Ku=1,ju=2,Ci=0,Xc=1,qc=2,Yc=3,Ta=4,$c=5,Zc=6,Jc=7;var Kc=300,qi=301,vs=302,Ra=303,Ca=304,Vi=1e3,xi=1001,Po=1002,$e=1003,sl=1004;var jc=1005;var An=1006,Qu=1007;var Fs=1008;var Ln=1009,Qc=1010,th=1011,Ar=1012,rl=1013,ci=1014,Rn=1015,hi=1016,al=1017,ol=1018,Os=1020,eh=35902,nh=35899,ih=1021,sh=1022,ui=1023,vi=1026,Ii=1027,ll=1028,cl=1029,Ms=1030,hl=1031;var ul=1033,Ia=33776,Pa=33777,La=33778,Da=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,_l=37492,xl=37496,yl=37488,vl=37489,Na=37490,Ml=37491,Sl=37808,bl=37809,wl=37810,El=37811,Al=37812,Tl=37813,Rl=37814,Cl=37815,Il=37816,Pl=37817,Ll=37818,Dl=37819,Nl=37820,Ul=37821,Fl=36492,Ol=36494,Bl=36495,zl=36283,kl=36284,Ua=36285,Gl=36286;var jr=2300,Lo=2301,So=2302,Tc=2303,Rc=2400,Cc=2401,Ic=2402;var tf=3200;var Fa=0,ef=1,Yi="",an="srgb",Qr="srgb-linear",ta="linear",Oe="srgb";var bo=7680;var nf=519,sf=512,rf=513,af=514,rh=515,of=516,lf=517,ah=518,oh=519,cf=35044;var lh="300 es",jn=2e3,lr=2001;function Ud(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Fd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fd.Float16Array=Float16Array);function Od(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){let i=ea("canvas");return i.style.display="block",i}var Xh={},cr=null;function ch(...i){let t="THREE."+i.shift();cr?cr("log",t,...i):console.log(t,...i)}function uf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ve(...i){i=uf(i);let t="THREE."+i.shift();if(cr)cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=uf(i);let t="THREE."+i.shift();if(cr)cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function yi(...i){let t=i.join(" ");t in Xh||(Xh[t]=!0,ve(...i))}function ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var df={[wo]:wo,[Ao]:Co,[To]:To,[or]:Ro,[Eo]:Eo,[Co]:Ao,[Io]:Io,[Ro]:or},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=1234567,$r=Math.PI/180,hr=180/Math.PI;function Bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function hh(i,t){return(i%t+t)%t}function Bd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function zd(i,t,e){return i!==t?(e-i)/(t-i):0}function Zr(i,t,e){return(1-e)*i+e*t}function kd(i,t,e,n){return Zr(i,t,1-Math.exp(-e*n))}function Gd(i,t=1){return t-Math.abs(hh(i,t*2)-t)}function Vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Hd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Wd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Xd(i,t){return i+Math.random()*(t-i)}function qd(i){return i*(.5-Math.random())}function Yd(i){i!==void 0&&(qh=i);let t=qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $d(i){return i*$r}function Zd(i){return i*hr}function Jd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Oa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jd(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),h=r((t+n)/2),c=a((t+n)/2),m=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),f=a((n-t)/2);switch(s){case"XYX":i.set(l*c,o*m,o*u,l*h);break;case"YZY":i.set(o*u,l*c,o*m,l*h);break;case"ZXZ":i.set(o*m,o*u,l*c,l*h);break;case"XZX":i.set(l*c,o*f,o*d,l*h);break;case"YXY":i.set(o*d,l*c,o*f,l*h);break;case"ZYZ":i.set(o*f,o*d,l*c,l*h);break;default:ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function mf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vl={DEG2RAD:$r,RAD2DEG:hr,generateUUID:Bs,clamp:Re,euclideanModulo:hh,mapLinear:Bd,inverseLerp:zd,lerp:Zr,damp:kd,pingpong:Gd,smoothstep:Vd,smootherstep:Hd,randInt:Wd,randFloat:Xd,randFloatSpread:qd,seededRandom:Yd,degToRad:$d,radToDeg:Zd,isPowerOfTwo:Jd,ceilPowerOfTwo:Kd,floorPowerOfTwo:Oa,setQuaternionFromProperEuler:jd,normalize:mf,denormalize:pf},$t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],h=n[s+1],c=n[s+2],m=n[s+3],u=r[a+0],d=r[a+1],f=r[a+2],M=r[a+3];if(m!==M||o!==u||h!==d||c!==f){let g=o*u+h*d+c*f+m*M;g<0&&(u=-u,d=-d,f=-f,M=-M,g=-g);let p=1-l;if(g<.9995){let y=Math.acos(g),x=Math.sin(y);p=Math.sin(p*y)/x,l=Math.sin(l*y)/x,o=o*p+u*l,h=h*p+d*l,c=c*p+f*l,m=m*p+M*l}else{o=o*p+u*l,h=h*p+d*l,c=c*p+f*l,m=m*p+M*l;let y=1/Math.sqrt(o*o+h*h+c*c+m*m);o*=y,h*=y,c*=y,m*=y}}t[e]=o,t[e+1]=h,t[e+2]=c,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],h=n[s+2],c=n[s+3],m=r[a],u=r[a+1],d=r[a+2],f=r[a+3];return t[e]=l*f+c*m+o*d-h*u,t[e+1]=o*f+c*u+h*m-l*d,t[e+2]=h*f+c*d+l*u-o*m,t[e+3]=c*f-l*m-o*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,h=l(n/2),c=l(s/2),m=l(r/2),u=o(n/2),d=o(s/2),f=o(r/2);switch(a){case"XYZ":this._x=u*c*m+h*d*f,this._y=h*d*m-u*c*f,this._z=h*c*f+u*d*m,this._w=h*c*m-u*d*f;break;case"YXZ":this._x=u*c*m+h*d*f,this._y=h*d*m-u*c*f,this._z=h*c*f-u*d*m,this._w=h*c*m+u*d*f;break;case"ZXY":this._x=u*c*m-h*d*f,this._y=h*d*m+u*c*f,this._z=h*c*f+u*d*m,this._w=h*c*m-u*d*f;break;case"ZYX":this._x=u*c*m-h*d*f,this._y=h*d*m+u*c*f,this._z=h*c*f-u*d*m,this._w=h*c*m+u*d*f;break;case"YZX":this._x=u*c*m+h*d*f,this._y=h*d*m+u*c*f,this._z=h*c*f-u*d*m,this._w=h*c*m-u*d*f;break;case"XZY":this._x=u*c*m-h*d*f,this._y=h*d*m-u*c*f,this._z=h*c*f+u*d*m,this._w=h*c*m+u*d*f;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],h=e[2],c=e[6],m=e[10],u=n+l+m;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>l&&n>m){let d=2*Math.sqrt(1+n-l-m);this._w=(c-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(l>m){let d=2*Math.sqrt(1+l-n-m);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+m-n-l);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,h=e._z,c=e._w;return this._x=n*c+a*l+s*h-r*o,this._y=s*c+a*o+r*l-n*h,this._z=r*c+a*h+n*o-s*l,this._w=a*c-n*l-s*o-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let h=Math.acos(l),c=Math.sin(h);o=Math.sin(o*h)/c,e=Math.sin(e*h)/c,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,h=2*(a*s-l*n),c=2*(l*e-r*s),m=2*(r*n-a*e);return this.x=e+o*h+a*m-l*c,this.y=n+o*c+l*h-r*m,this.z=s+o*m+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nc.copy(this).projectOnVector(t),this.sub(nc)}reflect(t){return this.sub(nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nc=new J,Yh=new Wn,Se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,h)}set(t,e,n,s,r,a,l,o,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=l,c[3]=e,c[4]=r,c[5]=o,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],h=n[1],c=n[4],m=n[7],u=n[2],d=n[5],f=n[8],M=s[0],g=s[3],p=s[6],y=s[1],x=s[4],S=s[7],T=s[2],v=s[5],_=s[8];return r[0]=a*M+l*y+o*T,r[3]=a*g+l*x+o*v,r[6]=a*p+l*S+o*_,r[1]=h*M+c*y+m*T,r[4]=h*g+c*x+m*v,r[7]=h*p+c*S+m*_,r[2]=u*M+d*y+f*T,r[5]=u*g+d*x+f*v,r[8]=u*p+d*S+f*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8];return e*a*c-e*l*h-n*r*c+n*l*o+s*r*h-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],m=c*a-l*h,u=l*o-c*r,d=h*r-a*o,f=e*m+n*u+s*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/f;return t[0]=m*M,t[1]=(s*h-c*n)*M,t[2]=(l*n-s*a)*M,t[3]=u*M,t[4]=(c*e-s*o)*M,t[5]=(s*r-l*e)*M,t[6]=d*M,t[7]=(n*o-h*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),h=Math.sin(r);return this.set(n*o,n*h,-n*(o*a+h*l)+a+t,-s*h,s*o,-s*(-h*a+o*l)+l+e,0,0,1),this}scale(t,e){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ic.makeScale(t,e)),this}rotate(t){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ic.makeRotation(-t)),this}translate(t,e){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ic=new Se,$h=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Oe&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:$h,fromXYZ:Zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:$h,fromXYZ:Zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var Le=Qd();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qs===void 0&&(qs=ea("canvas")),qs.width=t.width,qs.height=t.height;let s=qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tp=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(sc(s[a].image)):r.push(sc(s[a]))}else r=sc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}var ep=0,rc=new J,Tn=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=An,a=Fs,l=ui,o=Ln,h=i.DEFAULT_ANISOTROPY,c=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Bs(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=o,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ve(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Kc;Tn.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,h=o[0],c=o[4],m=o[8],u=o[1],d=o[5],f=o[9],M=o[2],g=o[6],p=o[10];if(Math.abs(c-u)<.01&&Math.abs(m-M)<.01&&Math.abs(f-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(m+M)<.1&&Math.abs(f+g)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(h+1)/2,S=(d+1)/2,T=(p+1)/2,v=(c+u)/4,_=(m+M)/4,E=(f+g)/4;return x>S&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=v/n,r=_/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=v/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-f)*(g-f)+(m-M)*(m-M)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(g-f)/y,this.y=(m-M)/y,this.z=(u-c)/y,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends No{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},na=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,h,c,m,u,d,f,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,h,c,m,u,d,f,M,g)}set(t,e,n,s,r,a,l,o,h,c,m,u,d,f,M,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=o,p[2]=h,p[6]=c,p[10]=m,p[14]=u,p[3]=d,p[7]=f,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),a=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),h=Math.sin(s),c=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*c,d=a*m,f=l*c,M=l*m;e[0]=o*c,e[4]=-o*m,e[8]=h,e[1]=d+f*h,e[5]=u-M*h,e[9]=-l*o,e[2]=M-u*h,e[6]=f+d*h,e[10]=a*o}else if(t.order==="YXZ"){let u=o*c,d=o*m,f=h*c,M=h*m;e[0]=u+M*l,e[4]=f*l-d,e[8]=a*h,e[1]=a*m,e[5]=a*c,e[9]=-l,e[2]=d*l-f,e[6]=M+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*c,d=o*m,f=h*c,M=h*m;e[0]=u-M*l,e[4]=-a*m,e[8]=f+d*l,e[1]=d+f*l,e[5]=a*c,e[9]=M-u*l,e[2]=-a*h,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*c,d=a*m,f=l*c,M=l*m;e[0]=o*c,e[4]=f*h-d,e[8]=u*h+M,e[1]=o*m,e[5]=M*h+u,e[9]=d*h-f,e[2]=-h,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,d=a*h,f=l*o,M=l*h;e[0]=o*c,e[4]=M-u*m,e[8]=f*m+d,e[1]=m,e[5]=a*c,e[9]=-l*c,e[2]=-h*c,e[6]=d*m+f,e[10]=u-M*m}else if(t.order==="XZY"){let u=a*o,d=a*h,f=l*o,M=l*h;e[0]=o*c,e[4]=-m,e[8]=h*c,e[1]=u*m+M,e[5]=a*c,e[9]=d*m-f,e[2]=f*m-d,e[6]=l*c,e[10]=M*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(np,t,ip)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),rs.crossVectors(n,kn),rs.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),rs.crossVectors(n,kn)),rs.normalize(),Xa.crossVectors(kn,rs),s[0]=rs.x,s[4]=Xa.x,s[8]=kn.x,s[1]=rs.y,s[5]=Xa.y,s[9]=kn.y,s[2]=rs.z,s[6]=Xa.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],h=n[12],c=n[1],m=n[5],u=n[9],d=n[13],f=n[2],M=n[6],g=n[10],p=n[14],y=n[3],x=n[7],S=n[11],T=n[15],v=s[0],_=s[4],E=s[8],H=s[12],P=s[1],W=s[5],U=s[9],I=s[13],z=s[2],V=s[6],N=s[10],R=s[14],$=s[3],D=s[7],B=s[11],Y=s[15];return r[0]=a*v+l*P+o*z+h*$,r[4]=a*_+l*W+o*V+h*D,r[8]=a*E+l*U+o*N+h*B,r[12]=a*H+l*I+o*R+h*Y,r[1]=c*v+m*P+u*z+d*$,r[5]=c*_+m*W+u*V+d*D,r[9]=c*E+m*U+u*N+d*B,r[13]=c*H+m*I+u*R+d*Y,r[2]=f*v+M*P+g*z+p*$,r[6]=f*_+M*W+g*V+p*D,r[10]=f*E+M*U+g*N+p*B,r[14]=f*H+M*I+g*R+p*Y,r[3]=y*v+x*P+S*z+T*$,r[7]=y*_+x*W+S*V+T*D,r[11]=y*E+x*U+S*N+T*B,r[15]=y*H+x*I+S*R+T*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],h=t[13],c=t[2],m=t[6],u=t[10],d=t[14],f=t[3],M=t[7],g=t[11],p=t[15],y=o*d-h*u,x=l*d-h*m,S=l*u-o*m,T=a*d-h*c,v=a*u-o*c,_=a*m-l*c;return e*(M*y-g*x+p*S)-n*(f*y-g*T+p*v)+s*(f*x-M*T+p*_)-r*(f*S-M*v+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],h=t[6],c=t[10];return e*(a*c-l*h)-n*(r*c-l*o)+s*(r*h-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],m=t[9],u=t[10],d=t[11],f=t[12],M=t[13],g=t[14],p=t[15],y=e*l-n*a,x=e*o-s*a,S=e*h-r*a,T=n*o-s*l,v=n*h-r*l,_=s*h-r*o,E=c*M-m*f,H=c*g-u*f,P=c*p-d*f,W=m*g-u*M,U=m*p-d*M,I=u*p-d*g,z=y*I-x*U+S*W+T*P-v*H+_*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/z;return t[0]=(l*I-o*U+h*W)*V,t[1]=(s*U-n*I-r*W)*V,t[2]=(M*_-g*v+p*T)*V,t[3]=(u*v-m*_-d*T)*V,t[4]=(o*P-a*I-h*H)*V,t[5]=(e*I-s*P+r*H)*V,t[6]=(g*S-f*_-p*x)*V,t[7]=(c*_-u*S+d*x)*V,t[8]=(a*U-l*P+h*E)*V,t[9]=(n*P-e*U-r*E)*V,t[10]=(f*v-M*S+p*y)*V,t[11]=(m*S-c*v-d*y)*V,t[12]=(l*H-a*W-o*E)*V,t[13]=(e*W-n*H+s*E)*V,t[14]=(M*x-f*T-g*y)*V,t[15]=(c*T-m*x+u*y)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,h=r*a,c=r*l;return this.set(h*a+n,h*l-s*o,h*o+s*l,0,h*l+s*o,c*l+n,c*o-s*a,0,h*o-s*l,c*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,h=r+r,c=a+a,m=l+l,u=r*h,d=r*c,f=r*m,M=a*c,g=a*m,p=l*m,y=o*h,x=o*c,S=o*m,T=n.x,v=n.y,_=n.z;return s[0]=(1-(M+p))*T,s[1]=(d+S)*T,s[2]=(f-x)*T,s[3]=0,s[4]=(d-S)*v,s[5]=(1-(u+p))*v,s[6]=(g+y)*v,s[7]=0,s[8]=(f+x)*_,s[9]=(g-y)*_,s[10]=(1-(u+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ys.set(s[0],s[1],s[2]).length(),l=Ys.set(s[4],s[5],s[6]).length(),o=Ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let h=1/a,c=1/l,m=1/o;return ii.elements[0]*=h,ii.elements[1]*=h,ii.elements[2]*=h,ii.elements[4]*=c,ii.elements[5]*=c,ii.elements[6]*=c,ii.elements[8]*=m,ii.elements[9]*=m,ii.elements[10]*=m,e.setFromRotationMatrix(ii),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=jn,o=!1){let h=this.elements,c=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,M;if(o)f=r/(a-r),M=a*r/(a-r);else if(l===jn)f=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===lr)f=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=m,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=jn,o=!1){let h=this.elements,c=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),f,M;if(o)f=1/(a-r),M=a/(a-r);else if(l===jn)f=-2/(a-r),M=-(a+r)/(a-r);else if(l===lr)f=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=m,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=f,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ys=new J,ii=new Be,np=new J(0,0,0),ip=new J(1,1,1),rs=new J,Xa=new J,kn=new J,Jh=new Be,Kh=new Wn,Mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],h=s[5],c=s[9],m=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sp=0,jh=new J,$s=new Wn,Fi=new Be,qa=new J,Gr=new J,rp=new J,ap=new Wn,Qh=new J(1,0,0),tu=new J(0,1,0),eu=new J(0,0,1),nu={type:"added"},op={type:"removed"},Zs={type:"childadded",child:null},ac={type:"childremoved",child:null},oc=!0,lc=!0,je=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new Mi,n=new Wn,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Se}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=oc,this.matrixWorldAutoUpdate=lc,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Qh,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return jh.copy(t).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qh,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qa.copy(t):qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Gr,qa,this.up):Fi.lookAt(qa,Gr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Fi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),ac.child=t,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let h=0,c=o.length;h<c;h++){let m=o[h];r(t.shapes,m)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,h=this.material.length;o<h;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),h=a(t.textures),c=a(t.images),m=a(t.shapes),u=a(t.skeletons),d=a(t.animations),f=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(l){let o=[];for(let h in l){let c=l[h];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc=t}};je.DEFAULT_UP=new J(0,1,0);var Cs=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),p=this._getHandJoint(h,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],u=c.position.distanceTo(m.position),d=.02,f=.005;h.inputState.pinching&&u>d+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},ws={h:0,s:0,l:0};function cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=hh(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=cc(a,r,t+1/3),this.g=cc(a,r,t),this.b=cc(a,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&ve("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ve("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ve("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ve("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Le.workingToColorSpace(_n.copy(this),t),Math.round(Re(_n.r*255,0,255))*65536+Math.round(Re(_n.g*255,0,255))*256+Math.round(Re(_n.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,h,c=(l+a)/2;if(l===a)o=0,h=0;else{let m=a-l;switch(h=c<=.5?m/(a+l):m/(2-a-l),a){case n:o=(s-r)/m+(s<r?6:0);break;case s:o=(r-n)/m+2;break;case r:o=(n-s)/m+4;break}o/=6}return t.h=o,t.s=h,t.l=c,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=an){Le.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(ws),si.s===0&&(si.h=ws.h),ws.s===0&&(ws.h=si.h);let n=Zr(si.h,ws.h,e),s=Zr(si.s,ws.s,e),r=Zr(si.l,ws.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new he;he.NAMES=gf;var ia=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new he(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hs=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new J,Oi=new J,hc=new J,Bi=new J,Js=new J,Ks=new J,iu=new J,uc=new J,fc=new J,dc=new J,pc=new Ge,mc=new Ge,gc=new Ge,sa=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ri.subVectors(s,e),Oi.subVectors(n,e),hc.subVectors(t,e);let a=ri.dot(ri),l=ri.dot(Oi),o=ri.dot(hc),h=Oi.dot(Oi),c=Oi.dot(hc),m=a*h-l*l;if(m===0)return r.set(0,0,0),null;let u=1/m,d=(h*o-l*c)*u,f=(a*c-l*o)*u;return r.set(1-d-f,f,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Bi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Bi.x),o.addScaledVector(a,Bi.y),o.addScaledVector(l,Bi.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,n),gc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(pc,r.x),a.addScaledVector(mc,r.y),a.addScaledVector(gc,r.z),a}static isFrontFacing(t,e,n,s){return ri.subVectors(n,e),Oi.subVectors(t,e),ri.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ri.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Js.subVectors(s,n),Ks.subVectors(r,n),uc.subVectors(t,n);let o=Js.dot(uc),h=Ks.dot(uc);if(o<=0&&h<=0)return e.copy(n);fc.subVectors(t,s);let c=Js.dot(fc),m=Ks.dot(fc);if(c>=0&&m<=c)return e.copy(s);let u=o*m-c*h;if(u<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(n).addScaledVector(Js,a);dc.subVectors(t,r);let d=Js.dot(dc),f=Ks.dot(dc);if(f>=0&&d<=f)return e.copy(r);let M=d*h-o*f;if(M<=0&&h>=0&&f<=0)return l=h/(h-f),e.copy(n).addScaledVector(Ks,l);let g=c*f-d*m;if(g<=0&&m-c>=0&&d-f>=0)return iu.subVectors(r,s),l=(m-c)/(m-c+(d-f)),e.copy(s).addScaledVector(iu,l);let p=1/(g+M+u);return a=M*p,l=u*p,e.copy(n).addScaledVector(Js,a).addScaledVector(Ks,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),$a.subVectors(this.max,Vr),js.subVectors(t.a,Vr),Qs.subVectors(t.b,Vr),tr.subVectors(t.c,Vr),!_c(cp,js,Qs,tr,$a)))return!1;as.subVectors(Qs,js),os.subVectors(tr,Qs),Es.subVectors(js,tr);let e=[0,-as.z,as.y,0,-os.z,os.y,0,-Es.z,Es.y,as.z,0,-as.x,os.z,0,-os.x,Es.z,0,-Es.x,-as.y,as.x,0,-os.y,os.x,0,-Es.y,Es.x,0];return _c(e,js,Qs,tr,$a)?(Za.crossVectors(as,os),e=[Za.x,Za.y,Za.z],_c(e,js,Qs,tr,$a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new J,new J,new J,new J,new J,new J,new J,new J],ai=new J,Ya=new Si,js=new J,Qs=new J,tr=new J,as=new J,os=new J,Es=new J,Vr=new J,$a=new J,Za=new J,As=new J,cp=[1,0,0,0,1,0,0,0,1];function _c(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){As.fromArray(i,r);let l=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),o=t.dot(As),h=e.dot(As),c=n.dot(As);if(Math.max(-Math.max(o,h,c),Math.min(o,h,c))>l)return!1}return!0}var sn=new J,Ja=new $t,hp=0,Hn=class extends oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cf,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mf(t,this.array)}};var pr=class extends Hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mr=class extends Hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends Hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},up=new Si,Hr=new J,xc=new J,Hi=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(xc)),this.expandByPoint(Hr.copy(t.center).sub(xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fp=0,Kn=new Be,yc=new je,er=new J,Gn=new Si,Wr=new Si,gi=new J,Ka=new J,ja=new J,He=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ka.addVectors(this.boundingBox.min,Gn.min),ja.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(Ka),this.boundingBox.expandByPoint(ja)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Wr.setFromBufferAttribute(l),this.morphTargetsRelative?(Ka.addVectors(Gn.min,Wr.min),ja.addVectors(Gn.max,Wr.max),Gn.expandByPoint(Ka),Gn.expandByPoint(ja)):(Gn.expandByPoint(Wr.min),Gn.expandByPoint(Wr.max))}Gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)gi.fromBufferAttribute(l,h),o&&(er.fromBufferAttribute(t,h),gi.add(er)),s=Math.max(s,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],h=new Uint8Array(n.count);for(let H=0;H<n.count;H++)l[H]=new J,o[H]=new J;let c=new J,m=new J,u=new J,d=new $t,f=new $t,M=new $t,g=new J,p=new J;function y(H,P,W){h[H]=h[P]=h[W]=1,c.fromBufferAttribute(n,H),m.fromBufferAttribute(n,P),u.fromBufferAttribute(n,W),d.fromBufferAttribute(r,H),f.fromBufferAttribute(r,P),M.fromBufferAttribute(r,W),m.sub(c),u.sub(c),f.sub(d),M.sub(d);let U=1/(f.x*M.y-M.x*f.y);isFinite(U)&&(g.copy(m).multiplyScalar(M.y).addScaledVector(u,-f.y).multiplyScalar(U),p.copy(u).multiplyScalar(f.x).addScaledVector(m,-M.x).multiplyScalar(U),l[H].add(g),l[P].add(g),l[W].add(g),o[H].add(p),o[P].add(p),o[W].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let H=0,P=x.length;H<P;++H){let W=x[H],U=W.start,I=W.count;for(let z=U,V=Math.min(t.count,U+I);z<V;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let S=new J,T=new J,v=new J,_=new J;function E(H){v.fromBufferAttribute(s,H),_.copy(v);let P=l[H];S.copy(P),S.sub(v.multiplyScalar(v.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),T.crossVectors(_,P);let U=T.dot(o[H])<0?-1:1;a.setXYZW(H,S.x,S.y,S.z,U)}for(let H=0,P=n.count;H<P;++H)h[H]&&E(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new J,r=new J,a=new J,l=new J,o=new J,h=new J,c=new J,m=new J;if(t)for(let u=0,d=t.count;u<d;u+=3){let f=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),c.subVectors(a,r),m.subVectors(s,r),c.cross(m),l.fromBufferAttribute(n,f),o.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),l.add(c),o.add(c),h.add(c),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),m.subVectors(s,r),c.cross(m),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gi.fromBufferAttribute(t,e),gi.normalize(),t.setXYZ(e,gi.x,gi.y,gi.z)}toNonIndexed(){function t(l,o){let h=l.array,c=l.itemSize,m=l.normalized,u=new h.constructor(o.length*c),d=0,f=0;for(let M=0,g=o.length;M<g;M++){l.isInterleavedBufferAttribute?d=o[M]*l.data.stride+l.offset:d=o[M]*c;for(let p=0;p<c;p++)u[f++]=h[d++]}return new Hn(u,c,m)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],h=t(o,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let o=[],h=r[l];for(let c=0,m=h.length;c<m;c++){let u=h[c],d=t(u,n);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let h in o)o[h]!==void 0&&(t[h]=o[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let h=n[o];t.data.attributes[o]=h.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let h=this.morphAttributes[o],c=[];for(let m=0,u=h.length;m<u;m++){let d=h[m];c.push(d.toJSON(t.data))}c.length>0&&(s[o]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],m=r[h];for(let u=0,d=m.length;u<d;u++)c.push(m[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vc=new J,dp=new J,pp=new Se,Vn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vc.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pp.getNormalMatrix(t),s=this.coplanarPoint(vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mp=0,bi=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Er,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Wc,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ve(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ki=new J,Mc=new J,Qa=new J,to=new J,us=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mc.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),to.copy(this.origin).sub(Mc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qa),l=to.dot(this.direction),o=-to.dot(Qa),h=to.lengthSq(),c=Math.abs(1-a*a),m,u,d,f;if(c>0)if(m=a*o-l,u=a*l-o,f=r*c,m>=0)if(u>=-f)if(u<=f){let M=1/c;m*=M,u*=M,d=m*(m+a*u+2*l)+u*(a*m+u+2*o)+h}else u=r,m=Math.max(0,-(a*u+l)),d=-m*m+u*(u+2*o)+h;else u=-r,m=Math.max(0,-(a*u+l)),d=-m*m+u*(u+2*o)+h;else u<=-f?(m=Math.max(0,-(-a*r+l)),u=m>0?-r:Math.min(Math.max(-r,-o),r),d=-m*m+u*(u+2*o)+h):u<=f?(m=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+h):(m=Math.max(0,-(a*r+l)),u=m>0?r:Math.min(Math.max(-r,-o),r),d=-m*m+u*(u+2*o)+h);else u=a>0?-r:r,m=Math.max(0,-(a*u+l)),d=-m*m+u*(u+2*o)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Mc).addScaledVector(Qa,u),d}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,h=1/this.direction.x,c=1/this.direction.y,m=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(l=(t.min.z-u.z)*m,o=(t.max.z-u.z)*m):(l=(t.max.z-u.z)*m,o=(t.min.z-u.z)*m),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,h=l.y,c=l.z,m=t.x-a.x,u=t.y-a.y,d=t.z-a.z,f=e.x-a.x,M=e.y-a.y,g=e.z-a.z,p=n.x-a.x,y=n.y-a.y,x=n.z-a.z,S=Math.abs(o),T=Math.abs(h),v=Math.abs(c),_,E,H,P,W,U,I,z,V,N,R,$;if(S>=T&&S>=v?(H=o,U=m,V=f,$=p,o>=0?(_=h,E=c,P=u,W=d,I=M,z=g,N=y,R=x):(_=c,E=h,P=d,W=u,I=g,z=M,N=x,R=y)):T>=v?(H=h,U=u,V=M,$=y,h>=0?(_=c,E=o,P=d,W=m,I=g,z=f,N=x,R=p):(_=o,E=c,P=m,W=d,I=f,z=g,N=p,R=x)):(H=c,U=d,V=g,$=x,c>=0?(_=o,E=h,P=m,W=u,I=f,z=M,N=p,R=y):(_=h,E=o,P=u,W=m,I=M,z=f,N=y,R=p)),H===0)return null;let D=_/H,B=E/H,Y=1/H,Z=P-D*U,j=W-B*U,k=I-D*V,Q=z-B*V,at=N-D*$,ut=R-B*$,rt=at*Q-ut*k,Vt=Z*ut-j*at,nt=k*j-Q*Z;if(s){if(rt<0||Vt<0||nt<0)return null}else if((rt<0||Vt<0||nt<0)&&(rt>0||Vt>0||nt>0))return null;let X=rt+Vt+nt;if(X===0)return null;let lt=Y*(rt*U+Vt*V+nt*$);return(X>0?lt<0:lt>0)?null:this.at(lt/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},su=new Be,Ts=new us,eo=new Hi,ru=new J,no=new J,io=new J,so=new J,au=new J,ou=new J,lu=new J,ro=new $t,ao=new $t,oo=new $t,Sc=new Ge,lo=new Ge,cu=new J,co=new J,re=class extends je{constructor(t=new He,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){lo.setScalar(0);for(let h=0,c=a.length;h<c;h++){let m=o[h];m!==0&&(Sc.fromBufferAttribute(a[h],e),l?lo.addScaledVector(Sc,m):lo.addScaledVector(Sc.sub(n),m))}n.add(lo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(eo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(eo,ru)===null||Ts.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(su),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,m=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let f=0,M=u.length;f<M;f++){let g=u[f],p=a[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,T=x;S<T;S+=3){let v=l.getX(S),_=l.getX(S+1),E=l.getX(S+2);s=ho(this,p,t,n,h,c,m,v,_,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=f,p=M;g<p;g+=3){let y=l.getX(g),x=l.getX(g+1),S=l.getX(g+2);s=ho(this,a,t,n,h,c,m,y,x,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let f=0,M=u.length;f<M;f++){let g=u[f],p=a[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,T=x;S<T;S+=3){let v=S,_=S+1,E=S+2;s=ho(this,p,t,n,h,c,m,v,_,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=f,p=M;g<p;g+=3){let y=g,x=g+1,S=g+2;s=ho(this,a,t,n,h,c,m,y,x,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function gp(i,t,e,n,s,r,a,l){let o;if(t.side===on?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===ys,l),o===null)return null;co.copy(l),co.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(co);return h<e.near||h>e.far?null:{distance:h,point:co.clone(),object:i}}function ho(i,t,e,n,s,r,a,l,o,h){i.getVertexAttribute("position",l,no),i.getVertexAttribute("position",o,io),i.getVertexAttribute("position",h,so);let c=gp(i,t,e,n,no,io,so,cu);if(c){let m=new J;sa.getBarycoord(cu,no,io,so,m),s&&(i.getVertexAttribute("uv",l,ro),i.getVertexAttribute("uv",o,ao),i.getVertexAttribute("uv",h,oo),c.uv=new $t().addScaledVector(ro,m.x).addScaledVector(ao,m.y).addScaledVector(oo,m.z)),r&&(i.getVertexAttribute("uv1",l,ro),i.getVertexAttribute("uv1",o,ao),i.getVertexAttribute("uv1",h,oo),c.uv1=new $t().addScaledVector(ro,m.x).addScaledVector(ao,m.y).addScaledVector(oo,m.z)),a&&(i.getVertexAttribute("normal",l,au),i.getVertexAttribute("normal",o,ou),i.getVertexAttribute("normal",h,lu),c.normal=new J().addScaledVector(au,m.x).addScaledVector(ou,m.y).addScaledVector(lu,m.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:l,b:o,c:h,normal:new J,materialIndex:0};sa.getNormal(no,io,so,u.normal),c.face=u,c.barycoord=m}return c}var ra=class extends Tn{constructor(t=null,e=1,n=1,s,r,a,l,o,h=$e,c=$e,m,u){super(null,a,l,o,h,c,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends Hn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new Be,hu=new Be,uo=[],uu=new Si,_p=new Be,Xr=new re,qr=new Hi,yn=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),uu.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),qr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),hu.multiplyMatrices(n,nr),Xr.matrixWorld=hu,Xr.raycast(t,uo);for(let a=0,l=uo.length;a<l;a++){let o=uo[a];o.instanceId=r,o.object=this,e.push(o)}uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(s*this.count),s,this.count,ll,Rn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rs=new Hi,xp=new $t(.5,.5),fo=new J,fs=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],h=r[3],c=r[4],m=r[5],u=r[6],d=r[7],f=r[8],M=r[9],g=r[10],p=r[11],y=r[12],x=r[13],S=r[14],T=r[15];if(s[0].setComponents(h-a,d-c,p-f,T-y).normalize(),s[1].setComponents(h+a,d+c,p+f,T+y).normalize(),s[2].setComponents(h+l,d+m,p+M,T+x).normalize(),s[3].setComponents(h-l,d-m,p-M,T-x).normalize(),n)s[4].setComponents(o,u,g,S).normalize(),s[5].setComponents(h-o,d-u,p-g,T-S).normalize();else if(s[4].setComponents(h-o,d-u,p-g,T-S).normalize(),e===jn)s[5].setComponents(h+o,d+u,p+g,T+S).normalize();else if(e===lr)s[5].setComponents(o,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=xp.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fu=new Be,Fo=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fs),n[s].setFromProjectionMatrix(fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wi=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},du=new Be,Pc=new us,po=new Hi,mo=new J,Wi=class extends je{constructor(t=new He,e=new wi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),po.radius+=r,t.ray.intersectsSphere(po)===!1)return;du.copy(s).invert(),Pc.copy(t.ray).applyMatrix4(du);let l=r/s.getMaxScaleOnAxis(),o=l*l,h=n.index,m=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let f=u,M=d;f<M;f++){let g=h.getX(f);mo.fromBufferAttribute(m,g),pu(mo,g,o,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(m.count,a.start+a.count);for(let f=u,M=d;f<M;f++)mo.fromBufferAttribute(m,f),pu(mo,f,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function pu(i,t,e,n,s,r,a){let l=Pc.distanceSqToPoint(i);if(l<e){let o=new J;Pc.closestPointToPoint(i,o),o.applyMatrix4(n);let h=s.ray.origin.distanceTo(o);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var aa=class extends Tn{constructor(t=[],e=qi,n,s,r,a,l,o,h,c){super(t,e,n,s,r,a,l,o,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ei=class extends Tn{constructor(t,e,n,s,r,a,l,o,h){super(t,e,n,s,r,a,l,o,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Tn{constructor(t,e,n=ci,s,r,a,l=$e,o=$e,h,c=vi,m=1){if(c!==vi&&c!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,l,o,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oa=class extends Xi{constructor(t,e=ci,n=qi,s,r,a=$e,l=$e,o,h=vi){let c={width:t,height:t,depth:1},m=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,l,o,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},la=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},dn=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],h=[],c=[],m=[],u=0,d=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,s,a,2),f("x","z","y",1,-1,t,n,-e,s,a,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(m,2));function f(M,g,p,y,x,S,T,v,_,E,H){let P=S/_,W=T/E,U=S/2,I=T/2,z=v/2,V=_+1,N=E+1,R=0,$=0,D=new J;for(let B=0;B<N;B++){let Y=B*W-I;for(let Z=0;Z<V;Z++){let j=Z*P-U;D[M]=j*y,D[g]=Y*x,D[p]=z,h.push(D.x,D.y,D.z),D[M]=0,D[g]=0,D[p]=v>0?1:-1,c.push(D.x,D.y,D.z),m.push(Z/_),m.push(1-B/E),R+=1}}for(let B=0;B<E;B++)for(let Y=0;Y<_;Y++){let Z=u+Y+V*B,j=u+Y+V*(B+1),k=u+(Y+1)+V*(B+1),Q=u+(Y+1)+V*B;o.push(Z,j,Q),o.push(j,k,Q),$+=6}l.addGroup(d,$,H),d+=$,u+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ve=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],m=[],u=[],d=[],f=0,M=[],g=n/2,p=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2));function y(){let S=new J,T=new J,v=0,_=(e-t)/n;for(let E=0;E<=r;E++){let H=[],P=E/r,W=P*(e-t)+t;for(let U=0;U<=s;U++){let I=U/s,z=I*o+l,V=Math.sin(z),N=Math.cos(z);T.x=W*V,T.y=-P*n+g,T.z=W*N,m.push(T.x,T.y,T.z),S.set(V,_,N).normalize(),u.push(S.x,S.y,S.z),d.push(I,1-P),H.push(f++)}M.push(H)}for(let E=0;E<s;E++)for(let H=0;H<r;H++){let P=M[H][E],W=M[H+1][E],U=M[H+1][E+1],I=M[H][E+1];(t>0||H!==0)&&(c.push(P,W,I),v+=3),(e>0||H!==r-1)&&(c.push(W,U,I),v+=3)}h.addGroup(p,v,0),p+=v}function x(S){let T=f,v=new $t,_=new J,E=0,H=S===!0?t:e,P=S===!0?1:-1;for(let U=1;U<=s;U++)m.push(0,g*P,0),u.push(0,P,0),d.push(.5,.5),f++;let W=f;for(let U=0;U<=s;U++){let z=U/s*o+l,V=Math.cos(z),N=Math.sin(z);_.x=H*N,_.y=g*P,_.z=H*V,m.push(_.x,_.y,_.z),u.push(0,P,0),v.x=V*.5+.5,v.y=N*.5*P+.5,d.push(v.x,v.y),f++}for(let U=0;U<s;U++){let I=T+U,z=W+U;S===!0?c.push(z,z+1,I):c.push(z+1,z,I),E+=3}h.addGroup(p,E,S===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pn=class i extends Ve{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oo=class i extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),h(n),c(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let x=new J,S=new J,T=new J;for(let v=0;v<e.length;v+=3)d(e[v+0],x),d(e[v+1],S),d(e[v+2],T),o(x,S,T,y)}function o(y,x,S,T){let v=T+1,_=[];for(let E=0;E<=v;E++){_[E]=[];let H=y.clone().lerp(S,E/v),P=x.clone().lerp(S,E/v),W=v-E;for(let U=0;U<=W;U++)U===0&&E===v?_[E][U]=H:_[E][U]=H.clone().lerp(P,U/W)}for(let E=0;E<v;E++)for(let H=0;H<2*(v-E)-1;H++){let P=Math.floor(H/2);H%2===0?(u(_[E][P+1]),u(_[E+1][P]),u(_[E][P])):(u(_[E][P+1]),u(_[E+1][P+1]),u(_[E+1][P]))}}function h(y){let x=new J;for(let S=0;S<r.length;S+=3)x.x=r[S+0],x.y=r[S+1],x.z=r[S+2],x.normalize().multiplyScalar(y),r[S+0]=x.x,r[S+1]=x.y,r[S+2]=x.z}function c(){let y=new J;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let S=g(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;a.push(S,1-T)}f(),m()}function m(){for(let y=0;y<a.length;y+=6){let x=a[y+0],S=a[y+2],T=a[y+4],v=Math.max(x,S,T),_=Math.min(x,S,T);v>.9&&_<.1&&(x<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,x){let S=y*3;x.x=t[S+0],x.y=t[S+1],x.z=t[S+2]}function f(){let y=new J,x=new J,S=new J,T=new J,v=new $t,_=new $t,E=new $t;for(let H=0,P=0;H<r.length;H+=9,P+=6){y.set(r[H+0],r[H+1],r[H+2]),x.set(r[H+3],r[H+4],r[H+5]),S.set(r[H+6],r[H+7],r[H+8]),v.set(a[P+0],a[P+1]),_.set(a[P+2],a[P+3]),E.set(a[P+4],a[P+5]),T.copy(y).add(x).add(S).divideScalar(3);let W=g(T);M(v,P+0,y,W),M(_,P+2,x,W),M(E,P+4,S,W)}}function M(y,x,S,T){T<0&&y.x===1&&(a[x]=y.x-1),S.x===0&&S.z===0&&(a[x]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ve("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,h;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),h=n[s]-a,h<0)l=s+1;else if(h>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let c=n[s],u=n[s+1]-c,d=(a-c)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new $t:new J);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,s=[],r=[],a=[],l=new J,o=new Be;for(let d=0;d<=t;d++){let f=d/t;s[d]=this.getTangentAt(f,new J)}r[0]=new J,a[0]=new J;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),m=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),m<=h&&(h=m,n.set(0,1,0)),u<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let f=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,f))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let f=1;f<=t;f++)r[f].applyMatrix4(o.makeRotationAxis(s[f],d*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new $t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let c=Math.cos(this.aRotation),m=Math.sin(this.aRotation),u=o-this.aX,d=h-this.aY;o=u*c-d*m+this.aX,h=u*m+d*c+this.aY}return n.set(o,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bo=class extends _r{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,h){s(a,l,h*(l-r),h*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,h,c,m){let u=(a-r)/h-(l-r)/(h+c)+(l-a)/c,d=(l-a)/c-(o-a)/(c+m)+(o-l)/m;u*=c,d*=c,s(a,l,u,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var mu=new J,gu=new J,bc=new fh,wc=new fh,Ec=new fh,ds=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let h,c;this.closed||l>0?h=s[(l-1)%r]:(gu.subVectors(s[0],s[1]).add(s[0]),h=gu);let m=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?c=s[(l+2)%r]:(mu.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=mu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(h.distanceToSquared(m),d),M=Math.pow(m.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(c),d);M<1e-4&&(M=1),f<1e-4&&(f=M),g<1e-4&&(g=M),bc.initNonuniformCatmullRom(h.x,m.x,u.x,c.x,f,M,g),wc.initNonuniformCatmullRom(h.y,m.y,u.y,c.y,f,M,g),Ec.initNonuniformCatmullRom(h.z,m.z,u.z,c.z,f,M,g)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(h.x,m.x,u.x,c.x,this.tension),wc.initCatmullRom(h.y,m.y,u.y,c.y,this.tension),Ec.initCatmullRom(h.z,m.z,u.z,c.z,this.tension));return n.set(bc.calc(o),wc.calc(o),Ec.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _u(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function yp(i,t){let e=1-i;return e*e*t}function vp(i,t){return 2*(1-i)*i*t}function Mp(i,t){return i*i*t}function Jr(i,t,e,n){return yp(i,t)+vp(i,e)+Mp(i,n)}function Sp(i,t){let e=1-i;return e*e*e*t}function bp(i,t){let e=1-i;return 3*e*e*i*t}function wp(i,t){return 3*(1-i)*i*i*t}function Ep(i,t){return i*i*i*t}function Kr(i,t,e,n,s){return Sp(i,t)+bp(i,e)+wp(i,n)+Ep(i,s)}var ca=class extends qn{constructor(t=new $t,e=new $t,n=new $t,s=new $t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $t){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Kr(t,s.x,r.x,a.x,l.x),Kr(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends qn{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Kr(t,s.x,r.x,a.x,l.x),Kr(t,s.y,r.y,a.y,l.y),Kr(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends qn{constructor(t=new $t,e=new $t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends qn{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends qn{constructor(t=new $t,e=new $t,n=new $t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $t){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends qn{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y),Jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $t){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(_u(l,o.x,h.x,c.x,m.x),_u(l,o.y,h.y,c.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $t().fromArray(s))}return this}},Lc=Object.freeze({__proto__:null,ArcCurve:Bo,CatmullRomCurve3:ds,CubicBezierCurve:ca,CubicBezierCurve3:zo,EllipseCurve:_r,LineCurve:ha,LineCurve3:ko,QuadraticBezierCurve:ua,QuadraticBezierCurve3:fa,SplineCurve:da}),Go=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),h=o===0?0:1-a/o;return l.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let h=0;h<o.length;h++){let c=o[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Lc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Is=class extends Go{constructor(t){super(),this.type="Path",this.currentPoint=new $t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new $t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ua(this.currentPoint.clone(),new $t(t,e),new $t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new ca(this.currentPoint.clone(),new $t(t,e),new $t(n,s),new $t(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){let h=new _r(t,e,n,s,r,a,l,o);if(this.curves.length>0){let m=h.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xr=class extends Is{constructor(t){super(t),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Is().fromJSON(s))}return this}};function Ap(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_f(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,h;if(n&&(r=Pp(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let c=l,m=o;for(let u=e;u<s;u+=e){let d=i[u],f=i[u+1];d<l&&(l=d),f<o&&(o=f),d>c&&(c=d),f>m&&(m=f)}h=Math.max(c-l,m-o),h=h!==0?32767/h:0}return pa(r,a,e,l,o,h,0),a}function _f(i,t,e,n,s){let r;if(s===Vp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=xu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xu(a/n|0,i[a],i[a+1],r);return r&&yr(r,r.next)&&(ga(r),r=r.next),r}function Ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(yr(e,e.next)||Ye(e.prev,e,e.next)===0)){if(ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Fp(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,h=i.next;if(r?Rp(i,n,s,r):Tp(i)){t.push(o.i,i.i,h.i),ga(i),i=h.next,l=h.next;continue}if(i=h,i===l){a?a===1?(i=Cp(Ps(i),t),pa(i,t,e,n,s,r,2)):a===2&&Ip(i,t,e,n,s,r):pa(Ps(i),t,e,n,s,r,1);break}}}function Tp(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,h=n.y,c=Math.min(s,r,a),m=Math.min(l,o,h),u=Math.max(s,r,a),d=Math.max(l,o,h),f=n.next;for(;f!==t;){if(f.x>=c&&f.x<=u&&f.y>=m&&f.y<=d&&Yr(s,l,r,o,a,h,f.x,f.y)&&Ye(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Rp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ye(s,r,a)>=0)return!1;let l=s.x,o=r.x,h=a.x,c=s.y,m=r.y,u=a.y,d=Math.min(l,o,h),f=Math.min(c,m,u),M=Math.max(l,o,h),g=Math.max(c,m,u),p=Dc(d,f,t,e,n),y=Dc(M,g,t,e,n),x=i.prevZ,S=i.nextZ;for(;x&&x.z>=p&&S&&S.z<=y;){if(x.x>=d&&x.x<=M&&x.y>=f&&x.y<=g&&x!==s&&x!==a&&Yr(l,c,o,m,h,u,x.x,x.y)&&Ye(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=d&&S.x<=M&&S.y>=f&&S.y<=g&&S!==s&&S!==a&&Yr(l,c,o,m,h,u,S.x,S.y)&&Ye(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=M&&x.y>=f&&x.y<=g&&x!==s&&x!==a&&Yr(l,c,o,m,h,u,x.x,x.y)&&Ye(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=M&&S.y>=f&&S.y<=g&&S!==s&&S!==a&&Yr(l,c,o,m,h,u,S.x,S.y)&&Ye(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Cp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!yr(n,s)&&yf(n,e,e.next,s)&&ma(n,s)&&ma(s,n)&&(t.push(n.i,e.i,s.i),ga(e),ga(e.next),e=i=s),e=e.next}while(e!==i);return Ps(e)}function Ip(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&zp(a,l)){let o=vf(a,l);a=Ps(a,a.next),o=Ps(o,o.next),pa(a,t,e,n,s,r,0),pa(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Pp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,h=_f(i,l,o,n,!1);h===h.next&&(h.steiner=!0),s.push(Bp(h))}s.sort(Lp);for(let r=0;r<s.length;r++)e=Dp(s[r],e);return e}function Lp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dp(i,t){let e=Np(i,t);if(!e)return t;let n=vf(e,i);return Ps(n,n.next),Ps(e,e.next)}function Np(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(yr(i,e))return e;do{if(yr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,h=a.y,c=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&xf(s<h?n:r,s,o,h,s<h?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);ma(e,i)&&(m<c||m===c&&(e.x>a.x||e.x===a.x&&Up(a,e)))&&(a=e,c=m)}e=e.next}while(e!==l);return a}function Up(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function Fp(i,t,e,n){let s=i;do s.z===0&&(s.z=Dc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Op(s)}function Op(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let h=0;h<e&&(l++,a=a.nextZ,!!a);h++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Dc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xf(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Yr(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&xf(i,t,e,n,s,r,a,l)}function zp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kp(i,t)&&(ma(i,t)&&ma(t,i)&&Gp(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||yr(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function yr(i,t){return i.x===t.x&&i.y===t.y}function yf(i,t,e,n){let s=_o(Ye(i,t,e)),r=_o(Ye(i,t,n)),a=_o(Ye(e,n,i)),l=_o(Ye(e,n,t));return!!(s!==r&&a!==l||s===0&&go(i,e,t)||r===0&&go(i,n,t)||a===0&&go(e,i,n)||l===0&&go(e,t,n))}function go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _o(i){return i>0?1:i<0?-1:0}function kp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ma(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function Gp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vf(i,t){let e=Nc(i.i,i.x,i.y),n=Nc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xu(i,t,e,n){let s=Nc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Uc=class{static triangulate(t,e,n=2){return Ap(t,e,n)}},cs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yu(t),vu(n,t);let a=t.length;e.forEach(yu);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,vu(n,e[o]);let l=Uc.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ai=class i extends Oo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var vn=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),h=l+1,c=o+1,m=t/l,u=e/o,d=[],f=[],M=[],g=[];for(let p=0;p<c;p++){let y=p*u-a;for(let x=0;x<h;x++){let S=x*m-r;f.push(S,-y,0),M.push(0,0,1),g.push(x/l),g.push(1-p/o)}}for(let p=0;p<o;p++)for(let y=0;y<l;y++){let x=y+h*p,S=y+h*(p+1),T=y+1+h*(p+1),v=y+1+h*p;d.push(x,S,v),d.push(S,T,v)}this.setIndex(d),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(M,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_a=class i extends He{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],o=[],h=[],c=[],m=t,u=(e-t)/s,d=new J,f=new $t;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=m*Math.cos(p),d.y=m*Math.sin(p),o.push(d.x,d.y,d.z),h.push(0,0,1),f.x=(d.x/e+1)/2,f.y=(d.y/e+1)/2,c.push(f.x,f.y)}m+=u}for(let M=0;M<s;M++){let g=M*(n+1);for(let p=0;p<n;p++){let y=p+g,x=y,S=y+n+1,T=y+n+2,v=y+1;l.push(x,S,v),l.push(S,T,v)}}this.setIndex(l),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xa=class i extends He{constructor(t=new xr([new $t(0,.5),new $t(-.5,-.5),new $t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],l=0,o=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(l,o,c),l+=o,o=0;this.setIndex(n),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(r,3)),this.setAttribute("uv",new xe(a,2));function h(c){let m=s.length/3,u=c.extractPoints(e),d=u.shape,f=u.holes;cs.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=f.length;g<p;g++){let y=f[g];cs.isClockWise(y)===!0&&(f[g]=y.reverse())}let M=cs.triangulateShape(d,f);for(let g=0,p=f.length;g<p;g++){let y=f[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,p=M.length;g<p;g++){let y=M[g],x=y[0]+m,S=y[1]+m,T=y[2]+m;n.push(x,S,T),o+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Hp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Hp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ti=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),h=0,c=[],m=new J,u=new J,d=[],f=[],M=[],g=[];for(let p=0;p<=n;p++){let y=[],x=p/n,S=a+x*l,T=t*Math.cos(S),v=Math.sqrt(t*t-T*T),_=0;p===0&&a===0?_=.5/e:p===n&&o===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let H=E/e,P=s+H*r;m.x=-v*Math.cos(P),m.y=T,m.z=v*Math.sin(P),f.push(m.x,m.y,m.z),u.copy(m).normalize(),M.push(u.x,u.y,u.z),g.push(H+_,1-x),y.push(h++)}c.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let x=c[p][y+1],S=c[p][y],T=c[p+1][y],v=c[p+1][y+1];(p!==0||a>0)&&d.push(x,S,v),(p!==n-1||o<Math.PI)&&d.push(S,T,v)}this.setIndex(d),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(M,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vr=class i extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],h=[],c=[],m=[],u=new J,d=new J,f=new J;for(let M=0;M<=n;M++){let g=a+M/n*l;for(let p=0;p<=s;p++){let y=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),h.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),m.push(p/s),m.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=s;g++){let p=(s+1)*M+g-1,y=(s+1)*(M-1)+g-1,x=(s+1)*(M-1)+g,S=(s+1)*M+g;o.push(p,y,S),o.push(y,x,S)}this.setIndex(o),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ls=class i extends He{constructor(t=new fa(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new J,o=new J,h=new $t,c=new J,m=[],u=[],d=[],f=[];M(),this.setIndex(f),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2));function M(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),y(),p()}function g(x){c=t.getPointAt(x/e,c);let S=a.normals[x],T=a.binormals[x];for(let v=0;v<=s;v++){let _=v/s*Math.PI*2,E=Math.sin(_),H=-Math.cos(_);o.x=H*S.x+E*T.x,o.y=H*S.y+E*T.y,o.z=H*S.z+E*T.z,o.normalize(),u.push(o.x,o.y,o.z),l.x=c.x+n*o.x,l.y=c.y+n*o.y,l.z=c.z+n*o.z,m.push(l.x,l.y,l.z)}}function p(){for(let x=1;x<=e;x++)for(let S=1;S<=s;S++){let T=(s+1)*(x-1)+(S-1),v=(s+1)*x+(S-1),_=(s+1)*x+S,E=(s+1)*(x-1)+S;f.push(T,v,E),f.push(v,_,E)}}function y(){for(let x=0;x<=e;x++)for(let S=0;S<=s;S++)h.x=x/e,h.y=S/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Lc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mu(s))s.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=zs(i[e]);for(let s in n)t[s]=n[s]}return t}function Mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var Mf={clone:zs,merge:Mn},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ri=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vo=class extends Ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ya=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rn=class extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=il,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ho=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wo=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ir(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Cc:r=t,l=2*e-n;break;case Ic:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Cc:a=t,o=2*n-e;break;case Ic:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(o-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-e)/(s-e),M=f*f,g=M*f,p=-u*g+2*u*M-u*f,y=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*f+1,x=(-1-d)*g+(1.5+d)*M+.5*f,S=d*g-d*M;for(let T=0;T!==l;++T)r[T]=p*a[c+T]+y*a[h+T]+x*a[o+T]+S*a[m+T];return r}},qo=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=(n-e)/(s-e),m=1-c;for(let u=0;u!==l;++u)r[u]=a[h+u]*m+a[o+u]*c;return r}},Yo=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$o=class extends ps{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this.inTangents,m=this.outTangents;if(!c||!m){let f=(n-e)/(s-e),M=1-f;for(let g=0;g!==l;++g)r[g]=a[h+g]*M+a[o+g]*f;return r}let u=l*2,d=t-1;for(let f=0;f!==l;++f){let M=a[h+f],g=a[o+f],p=d*u+f*2,y=m[p],x=m[p+1],S=t*u+f*2,T=c[S],v=c[S+1],_=$p(n,e,y,T,s);r[f]=Sf(_,M,x,v,g)}return r}};function Sf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Yp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $p(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Sf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Yp(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ir(e,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ir(t.times,Array),values:ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xo(t.settings)&&(n.settings={inTangents:ir(t.settings.inTangents,Array),outTangents:ir(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case Tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ve("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xo(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xo(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){ye("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){ye("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Od(s))for(let l=0,o=s.length;l!==o;++l){let h=s[l];if(isNaN(h)){ye("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,h=t[l],c=t[l+1];if(h!==c&&(l!==1||h!==t[0]))if(s)o=!0;else{let m=l*n,u=m-n,d=m+n;for(let f=0;f!==n;++f){let M=e[m+f];if(M!==e[u+f]||M!==e[d+f]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let m=l*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[m+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,h=0;h!==n;++h)e[o+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Lo;var ms=class extends Yn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=jr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="color";var Jo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="number";var Ko=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),h=t*l;for(let c=h+l;h!==c;h+=4)Wn.slerpFlat(r,0,a,h-l,a,h,o);return r}},va=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Yn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=jr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="vector";var Qo=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,m){return h.push(c,m),this},this.removeHandler=function(c){let m=h.indexOf(c);return m!==-1&&h.splice(m,2),this},this.getHandler=function(c){for(let m=0,u=h.length;m<u;m+=2){let d=h[m],f=h[m+1];if(d.global&&(d.lastIndex=0),d.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bf=new Qo,tl=class{constructor(t){this.manager=t!==void 0?t:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sa=class extends Ma{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ac=new Be,wu=new J,Eu=new J,el=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ac,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===lr||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(Ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yo=new J,vo=new Wn,_i=new J,ba=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yo,vo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,vo,_i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(yo,vo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,vo,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ls=new J,Au=new $t,Tu=new $t,En=class extends ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,Au,Tu),e.subVectors(Tu,Au)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/h,s*=a.width/o,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wa=class extends ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=c*this.view.offsetY,o=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fc=class extends el{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ea=class extends Ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Fc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var sr=-90,rr=1,Mr=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new En(sr,rr,t,e);r.layers=this.layers,this.add(r);let a=new En(sr,rr,t,e);a.layers=this.layers,this.add(a);let l=new En(sr,rr,t,e);l.layers=this.layers,this.add(l);let o=new En(sr,rr,t,e);o.layers=this.layers,this.add(o);let h=new En(sr,rr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let h of e)this.remove(h);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,h,c]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(m,u,d),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},nl=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ph="\\[\\]\\.:\\/",Zp=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Jp="[^"+ph.replace("\\.","")+"]",Kp=/((?:WC+[\/:])*)/.source.replace("WC",mh),jp=/(WCOD+)?/.source.replace("WCOD",Jp),Qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),em=new RegExp("^"+Kp+jp+Qp+tm+"$"),nm=["material","materials","bones","map"],Mo=["__proto__","constructor","prototype"],Oc=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(t){let e=em.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mo.includes(n)||Mo.includes(e.objectIndex)||Mo.includes(s)||Mo.includes(r)){ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Oc;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);var Ru=new Be,Sr=class{constructor(t,e,n=0,s=1/0){this.ray=new us(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ru.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ru),this}intersectObject(t,e=!0,n=[]){return Bc(t,this,n,e),n.sort(Cu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Bc(t[s],this,n,e);return n.sort(Cu),n}};function Cu(i,t){return i.distance-t.distance}function Bc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Bc(r[a],t,e,!0)}}var br=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var zc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Aa=class extends oi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function gh(i,t,e,n){let s=im(n);switch(e){case ih:return i*t;case ll:return i*t/s.components*s.byteLength;case cl:return i*t/s.components*s.byteLength;case Ms:return i*t*2/s.components*s.byteLength;case hl:return i*t*2/s.components*s.byteLength;case sh:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case ul:return i*t*4/s.components*s.byteLength;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(t,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(t,8)/2;case gl:case _l:case yl:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xl:case Na:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fl:case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ua:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function im(i){switch(i){case Ln:case Qc:return{byteLength:1,components:1};case Ar:case th:case hi:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case ci:case rl:case Rn:return{byteLength:4,components:1};case eh:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hm(i){let t=new WeakMap;function e(o,h){let c=o.array,m=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,c,m),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,c){let m=h.array,u=h.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,m);else{u.sort(s);let d=0;for(let f=1;f<u.length;f++){let M=u[d],g=u[f];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,M=u.length;f<M;f++){let g=u[f];i.bufferSubData(c,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o,h){return o.start-h.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(i.deleteBuffer(h.buffer),t.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let m=t.get(o);(!m||m.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:r,remove:a,update:l}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n0=`#ifdef USE_ANISOTROPY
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,l0=`uniform sampler2D dfgLUT;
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
}`,c0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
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
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform float backgroundBlurriness;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Vg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:um,alphahash_pars_fragment:fm,alphamap_fragment:dm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:_m,aomap_pars_fragment:xm,batching_pars_vertex:ym,batching_vertex:vm,begin_vertex:Mm,beginnormal_vertex:Sm,bsdfs:bm,iridescence_fragment:wm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Cm,color_fragment:Im,color_pars_fragment:Pm,color_pars_vertex:Lm,color_vertex:Dm,common:Nm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:zm,colorspace_fragment:km,colorspace_pars_fragment:Gm,envmap_fragment:Vm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:n0,envmap_vertex:qm,fog_vertex:Ym,fog_pars_vertex:$m,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:Km,lightmap_pars_fragment:jm,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:a0,lights_physical_fragment:o0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:h0,lights_fragment_end:u0,lightprobes_pars_fragment:f0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:_0,map_pars_fragment:x0,map_particle_fragment:y0,map_particle_pars_fragment:v0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:w0,morphnormal_vertex:E0,morphtarget_pars_vertex:A0,morphtarget_vertex:T0,normal_fragment_begin:R0,normal_fragment_maps:C0,normal_pars_fragment:I0,normal_pars_vertex:P0,normal_vertex:L0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:z0,premultiplied_alpha_fragment:k0,project_vertex:G0,dithering_fragment:V0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Y0,shadowmap_vertex:$0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:K0,skinning_vertex:j0,skinnormal_vertex:Q0,specularmap_fragment:tg,specularmap_pars_fragment:eg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:ag,uv_pars_vertex:og,uv_vertex:lg,worldpos_vertex:cg,background_vert:hg,background_frag:ug,backgroundCube_vert:fg,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:_g,distance_vert:xg,distance_frag:yg,equirect_vert:vg,equirect_frag:Mg,linedashed_vert:Sg,linedashed_frag:bg,meshbasic_vert:wg,meshbasic_frag:Eg,meshlambert_vert:Ag,meshlambert_frag:Tg,meshmatcap_vert:Rg,meshmatcap_frag:Cg,meshnormal_vert:Ig,meshnormal_frag:Pg,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ng,meshphysical_frag:Ug,meshtoon_vert:Fg,meshtoon_frag:Og,points_vert:Bg,points_frag:zg,shadow_vert:kg,shadow_frag:Gg,sprite_vert:Vg,sprite_frag:Hg},ka=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Ns});r.uniforms.tEquirect.value=e;let a=new re(s,r),l=e.minFilter;return e.minFilter===Fs&&(e.minFilter=An),new Mr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new re(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===qi||t.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ql(i,t,e){return new ka(i,{minFilter:Fs,generateMipmaps:t,type:hi,colorSpace:Qr,depthBuffer:e})}function Cr(i,t,e){return new Ri({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:on,blending:Ns,depthTest:!1,depthWrite:!1})}function wf(i){return Cr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ef(i){return Cr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wg=256,Af=256,Xg=512,yh=class{constructor(t){this._cubeMapGenerator=new Xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oa(6/r),16),Wg),l=Math.min(2*a,Af),o=2/l,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-o*o/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ql(a,!1,!1),n.texture.minFilter=An);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=qg());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(m.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===qi||t.mapping===vs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oa(s),Af),Xg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function qg(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ne={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Li={basic:{uniforms:Mn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Mn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Mn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Mn([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Mn([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new he(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Mn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Mn([ne.points,ne.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Mn([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Mn([ne.common,ne.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Mn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Mn([ne.sprite,ne.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Mn([ne.common,ne.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Mn([ne.lights,ne.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Li.physical={uniforms:Mn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Hl={r:0,b:0,g:0},Yg=new Be,qf=new Se;qf.set(-1,0,0,0,1,0,0,0,1);function $g(i,t,e,n,s,r){let a=new he(0),l=s===!0?0:1,o,h,c=null,m=0,u=null,d=new WeakMap,f=null;function M(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let _=v.mapping;(_===qi||_===vs||_===Ra||_===Ca)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(T):v=t.get(v)}return v}function g(T){let v=T.background,_=d.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(T,_));let E=T.backgroundBlurriness;if(_.texture!==v||_.version!==v.pmremVersion||_.blurriness!==E){let H=v.image;if(!(H&&(v.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;f===null&&(f=new yh(i)),_.renderTarget=f.fromTexture(v,E,_.renderTarget),_.texture!==v&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),v.addEventListener("dispose",_.onTextureDispose),_.texture=v),_.version=v.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function p(T){let v=!1,_=M(T);_===null?x(a,l):_&&_.isColor&&(x(_,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,v){let _=M(v);_&&_.isCubeTexture?(h===void 0&&(h=new re(new dn(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:zs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,H,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(qf),h.material.toneMapped=Le.getTransfer(_.colorSpace)!==Oe,(c!==_||m!==_.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,c=_,m=_.version,u=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new re(new vn(2,2),new Ri({name:"BackgroundMaterial",uniforms:zs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=Le.getTransfer(_.colorSpace)!==Oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||m!==_.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,c=_,m=_.version,u=i.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function x(T,v){T.getRGB(Hl,dh(i)),e.buffers.color.setClear(Hl.r,Hl.g,Hl.b,v,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),l=v,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,x(a,l)},render:p,addToRenderList:y,dispose:S}}function Zg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(W,U,I,z,V){let N=!1,R=m(W,z,I,U);r!==R&&(r=R,h(r.object)),N=d(W,z,I,V),N&&f(W,z,I,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,S(W,U,I,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function o(){return i.createVertexArray()}function h(W){return i.bindVertexArray(W)}function c(W){return i.deleteVertexArray(W)}function m(W,U,I,z){let V=z.wireframe===!0,N=n[U.id];N===void 0&&(N={},n[U.id]=N);let R=W.isInstancedMesh===!0?W.id:0,$=N[R];$===void 0&&($={},N[R]=$);let D=$[I.id];D===void 0&&(D={},$[I.id]=D);let B=D[V];return B===void 0&&(B=u(o()),D[V]=B),B}function u(W){let U=[],I=[],z=[];for(let V=0;V<e;V++)U[V]=0,I[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:z,object:W,attributes:{},index:null}}function d(W,U,I,z){let V=r.attributes,N=U.attributes,R=0,$=I.getAttributes();for(let D in $)if($[D].location>=0){let Y=V[D],Z=N[D];if(Z===void 0&&(D==="instanceMatrix"&&W.instanceMatrix&&(Z=W.instanceMatrix),D==="instanceColor"&&W.instanceColor&&(Z=W.instanceColor)),Y===void 0||Y.attribute!==Z||Z&&Y.data!==Z.data)return!0;R++}return r.attributesNum!==R||r.index!==z}function f(W,U,I,z){let V={},N=U.attributes,R=0,$=I.getAttributes();for(let D in $)if($[D].location>=0){let Y=N[D];Y===void 0&&(D==="instanceMatrix"&&W.instanceMatrix&&(Y=W.instanceMatrix),D==="instanceColor"&&W.instanceColor&&(Y=W.instanceColor));let Z={};Z.attribute=Y,Y&&Y.data&&(Z.data=Y.data),V[D]=Z,R++}r.attributes=V,r.attributesNum=R,r.index=z}function M(){let W=r.newAttributes;for(let U=0,I=W.length;U<I;U++)W[U]=0}function g(W){p(W,0)}function p(W,U){let I=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;I[W]=1,z[W]===0&&(i.enableVertexAttribArray(W),z[W]=1),V[W]!==U&&(i.vertexAttribDivisor(W,U),V[W]=U)}function y(){let W=r.newAttributes,U=r.enabledAttributes;for(let I=0,z=U.length;I<z;I++)U[I]!==W[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function x(W,U,I,z,V,N,R){R===!0?i.vertexAttribIPointer(W,U,I,V,N):i.vertexAttribPointer(W,U,I,z,V,N)}function S(W,U,I,z){M();let V=z.attributes,N=I.getAttributes(),R=U.defaultAttributeValues;for(let $ in N){let D=N[$];if(D.location>=0){let B=V[$];if(B===void 0&&($==="instanceMatrix"&&W.instanceMatrix&&(B=W.instanceMatrix),$==="instanceColor"&&W.instanceColor&&(B=W.instanceColor)),B!==void 0){let Y=B.normalized,Z=B.itemSize,j=t.get(B);if(j===void 0)continue;let k=j.buffer,Q=j.type,at=j.bytesPerElement,ut=Q===i.INT||Q===i.UNSIGNED_INT||B.gpuType===rl;if(B.isInterleavedBufferAttribute){let rt=B.data,Vt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,nt=B.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let X=0;X<D.locationSize;X++)p(D.location+X,rt.meshPerAttribute);W.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let X=0;X<D.locationSize;X++)g(D.location+X);i.bindBuffer(i.ARRAY_BUFFER,k);for(let X=0;X<D.locationSize;X++)x(D.location+X,Z/D.locationSize,Q,Y,Vt*at,(nt+Z/D.locationSize*X)*at,ut)}else{if(B.isInstancedBufferAttribute){for(let rt=0;rt<D.locationSize;rt++)p(D.location+rt,B.meshPerAttribute);W.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let rt=0;rt<D.locationSize;rt++)g(D.location+rt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let rt=0;rt<D.locationSize;rt++)x(D.location+rt,Z/D.locationSize,Q,Y,Z*at,Z/D.locationSize*rt*at,ut)}}else if(R!==void 0){let Y=R[$];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(D.location,Y);break;case 3:i.vertexAttrib3fv(D.location,Y);break;case 4:i.vertexAttrib4fv(D.location,Y);break;default:i.vertexAttrib1fv(D.location,Y)}}}}y()}function T(){H();for(let W in n){let U=n[W];for(let I in U){let z=U[I];for(let V in z){let N=z[V];for(let R in N)c(N[R].object),delete N[R];delete z[V]}}delete n[W]}}function v(W){if(n[W.id]===void 0)return;let U=n[W.id];for(let I in U){let z=U[I];for(let V in z){let N=z[V];for(let R in N)c(N[R].object),delete N[R];delete z[V]}}delete n[W.id]}function _(W){for(let U in n){let I=n[U];for(let z in I){let V=I[z];if(V[W.id]===void 0)continue;let N=V[W.id];for(let R in N)c(N[R].object),delete N[R];delete V[W.id]}}}function E(W){for(let U in n){let I=n[U],z=W.isInstancedMesh===!0?W.id:0,V=I[z];if(V!==void 0){for(let N in V){let R=V[N];for(let $ in R)c(R[$].object),delete R[$];delete V[N]}delete I[z],Object.keys(I).length===0&&delete n[U]}}}function H(){P(),a=!0,r!==s&&(r=s,h(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:H,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function Jg(i,t,e){let n;function s(o){n=o}function r(o,h){i.drawArrays(n,o,h),e.update(h,n,1)}function a(o,h,c){c!==0&&(i.drawArraysInstanced(n,o,h,c),e.update(h,n,c))}function l(o,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=h[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Kg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ui&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let E=_===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ln&&_!==Rn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=o(h);c!==h&&(ve("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:f,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:S,maxSamples:T,samples:v}}function jg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Vn,l=new Se,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let d=m.length!==0||u||n!==0||s;return s=u,n=m.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=c(m,u,0)},this.setState=function(m,u,d){let f=m.clippingPlanes,M=m.clipIntersection,g=m.clipShadows,p=i.get(m);if(!s||f===null||f.length===0||r&&!g)r?c(null):h();else{let y=r?0:n,x=y*4,S=p.clippingState||null;o.value=S,S=c(f,u,x,d);for(let T=0;T!==x;++T)S[T]=e[T];p.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function h(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(m,u,d,f){let M=m!==null?m.length:0,g=null;if(M!==0){if(g=o.value,f!==!0||g===null){let p=d+M*4,y=u.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,S=d;x!==M;++x,S+=4)a.copy(m[x]).applyMatrix4(y,l),a.normal.toArray(g,S),g[S+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Tf=256,Qg=3,t_=20,Yf=256,$f=16,e_=3,n_=new J,i_=new he,Rr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=n_}=r,o=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let m=o.autoClear,u=o.autoClearColor,d=o.autoClearDepth,f=o.autoClearStencil,M=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,M===null&&(t.background=o.getClearColor(i_));let g=new Mr(n,s,c);return g.position.copy(l),g.update(o,t),o.autoClear=m,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=f,t.background=M,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tf,Oa(t))}_fromTexture(t,e){t.mapping===qi||t.mapping===vs?this._setSize(t.image.length===0?Tf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ql(t,!1,!1),n=Math.log2(t)-Qg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s_(),this._integrationMaterial=r_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$f);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-e_)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Yf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=a_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function s_(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function r_(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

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
	`)}function a_(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t_}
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
	`)}function o_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ra||d===Ca)if(t.has(u)){let f=t.get(u).texture;return l(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let M=new ka(f.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",h),l(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,f=d===Ra||d===Ca,M=d===qi||d===vs;if(f||M){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Rr(i)),g=f?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return f&&y&&y.height>0||M&&y&&o(y)?(n===null&&(n=new Rr(i)),g=f?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",c),g.texture):null}}}return u}function l(u,d){return d===Ra?u.mapping=qi:d===Ca&&(u.mapping=vs),u}function o(u){let d=0,f=6;for(let M=0;M<f;M++)u[M]!==void 0&&d++;return d===f}function h(u){let d=u.target;d.removeEventListener("dispose",h);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function c(u){let d=u.target;d.removeEventListener("dispose",c);let f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function l_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&yi("WebGLRenderer: "+n+" extension not supported."),s}}}function c_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function l(f){o(f.target)}function o(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",l),delete s[f.id],a.unregister(f);let M=r.get(f);M&&(t.remove(M),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function h(f,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function c(f){let M=f.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function m(f){let M=f.index,g=f.attributes.position,p=0;if(g===void 0)return;let y=M!==null?M.count:g.count-1,x=g.count>=65535?mr:pr,S=new x(Math.ceil(y/3)*6,1),T=S.array;if(M!==null){let _=M.array;p=M.version;for(let E=0,H=0;E<y;E+=3){let P=_[E+0],W=_[E+1],U=_[E+2];T[H++]=P,T[H++]=W,T[H++]=W,T[H++]=U,T[H++]=U,T[H++]=P}}else{p=g.version;for(let _=0,E=0;_<y;_+=3){let H=_+0,P=_+1,W=_+2;T[E++]=H,T[E++]=P,T[E++]=P,T[E++]=W,T[E++]=W,T[E++]=H}}S.version=p;let v=r.get(f);v&&t.remove(v),r.set(f,S)}function u(f){let M=r.get(f);if(M){let g=f.index;g!==null&&M.version<g.version&&m(f)}else m(f);return r.get(f)}function d(){for(let f in s){let M=s[f].deref();M!==void 0&&o(M)}}return{get:h,update:c,getWireframeAttribute:u,dispose:d}}function h_(i,t,e){let n;function s(m){n=m}let r,a;function l(m){r=m.type,a=m.bytesPerElement}function o(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function h(m,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,m*a,d),e.update(u,n,d))}function c(m,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,d);let M=0;for(let g=0;g<d;g++)M+=u[g];e.update(M,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function u_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f_(i,t,e){let n=new WeakMap,s=new Ge;function r(a,l,o){let h=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=c!==void 0?c.length:0,u=n.get(l);if(u===void 0||u.count!==m){let H=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,f=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],x=0;d===!0&&(x=1),f===!0&&(x=2),M===!0&&(x=3);let S=l.attributes.position.count*x,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let v=new Float32Array(S*T*4*m),_=new na(v,S,T,m);_.type=Rn,_.needsUpdate=!0;let E=x*4;for(let P=0;P<m;P++){let W=g[P],U=p[P],I=y[P],z=S*T*4*P;for(let V=0;V<W.count;V++){let N=V*E;d===!0&&(s.fromBufferAttribute(W,V),v[z+N+0]=s.x,v[z+N+1]=s.y,v[z+N+2]=s.z,v[z+N+3]=0),f===!0&&(s.fromBufferAttribute(U,V),v[z+N+4]=s.x,v[z+N+5]=s.y,v[z+N+6]=s.z,v[z+N+7]=0),M===!0&&(s.fromBufferAttribute(I,V),v[z+N+8]=s.x,v[z+N+9]=s.y,v[z+N+10]=s.z,v[z+N+11]=I.itemSize===4?s.w:1)}}u={count:m,texture:_,size:new $t(S,T)},n.set(l,u),l.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let M=0;M<h.length;M++)d+=h[M];let f=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",f),o.getUniforms().setValue(i,"morphTargetInfluences",h)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function d_(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,m=h.geometry,u=t.get(h,m);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function l(){r=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:l}}var p_={[Xc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[Zc]:"AGX_TONE_MAPPING",[Jc]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function m_(i,t,e,n,s,r){let a=new Xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,h=null,c=new He;c.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new xe([0,2,0,0,2,0],2));let m=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new re(c,m),d=new wa(-1,1,1,-1,0,1),f=null,M=null,g=!1,p,y=null,x=[],S=!1,T=performance.now();this.setSize=function(v,_){a.setSize(v,_),l!==null&&l.setSize(v,_),o!==null&&o.setSize(v,_);for(let E=0;E<x.length;E++){let H=x[E];H.setSize&&H.setSize(v,_)}},this.setEffects=function(v){x=v,S=x.length>0&&x[0].isRenderPass===!0;let _=a.width,E=a.height;x.length>0&&l===null&&(l=new Xn(_,E,{type:hi,depthBuffer:!1,stencilBuffer:!1}),o=new Xn(_,E,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&x.some(P=>P.needsDepthTexture===!0);H!==(a.depthTexture!==null)&&(H===!0&&h===null&&(h=new Xi(_,E),r===!0&&(h.format=Ii,h.type=Os)),a.dispose(),a.depthTexture=H?h:null,a.resolveDepthBuffer=H,a.storeMultisampledDepthBuffer=H);for(let P=0;P<x.length;P++){let W=x[P];W.setSize&&W.setSize(_,E),H&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(h)}},this.begin=function(v,_){if(g||v.toneMapping===Ci&&x.length===0)return!1;if(y=_,_!==null){let E=_.width,H=_.height;(a.width!==E||a.height!==H)&&this.setSize(E,H)}return S===!1&&v.setRenderTarget(a),p=v.toneMapping,v.toneMapping=Ci,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=p,g=!0;let _=performance.now(),E=(_-T)/1e3;T=_;let H=a,P=l;for(let W=0;W<x.length;W++){let U=x[W];U.enabled!==!1&&(U.render(v,P,H,E),U.needsSwap!==!1&&(H=P,P=P===l?o:l))}if(f!==v.outputColorSpace||M!==v.toneMapping){f=v.outputColorSpace,M=v.toneMapping,m.defines={},Le.getTransfer(f)===Oe&&(m.defines.SRGB_TRANSFER="");let W=p_[M];W&&(m.defines[W]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=H.texture,v.setRenderTarget(y),v.render(u,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),m.dispose()}}var Zf=new Tn,Jf=new Xi(1,1),Kf=new oa(1),jf=new na,Qf=new Uo,td=new aa,Rf=[],Cf=[],If=new Float32Array(16),Pf=new Float32Array(9),Lf=new Float32Array(4);function Ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rf[s];if(r===void 0&&(r=new Float32Array(s),Rf[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $l(i,t){let e=Cf[t];e===void 0&&(e=new Int32Array(t),Cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function g_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function v_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Lf.set(n),i.uniformMatrix2fv(this.addr,!1,Lf),cn(e,n)}}function M_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Pf.set(n),i.uniformMatrix3fv(this.addr,!1,Pf),cn(e,n)}}function S_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;If.set(n),i.uniformMatrix4fv(this.addr,!1,If),cn(e,n)}}function b_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function T_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function Zl(i){return i.version===0&&(i.compareFunction=oh,i.needsUpdate=!0),i}function P_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zl(Jf):r=Zf,e.setTexture2D(t||r,s)}function L_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qf,s)}function D_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zl(Kf):r=td,e.setTextureCube(t||r,s)}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jf,s)}function U_(i){switch(i){case 5126:return g_;case 35664:return __;case 35665:return x_;case 35666:return y_;case 35674:return v_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return b_;case 35667:case 35671:return w_;case 35668:case 35672:return E_;case 35669:case 35673:return A_;case 5125:return T_;case 36294:return R_;case 36295:return C_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}function F_(i,t){i.uniform1fv(this.addr,t)}function O_(i,t){let e=Ir(t,this.size,2);i.uniform2fv(this.addr,e)}function B_(i,t){let e=Ir(t,this.size,3);i.uniform3fv(this.addr,e)}function z_(i,t){let e=Ir(t,this.size,4);i.uniform4fv(this.addr,e)}function k_(i,t){let e=Ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G_(i,t){let e=Ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function V_(i,t){let e=Ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function H_(i,t){i.uniform1iv(this.addr,t)}function W_(i,t){i.uniform2iv(this.addr,t)}function X_(i,t){i.uniform3iv(this.addr,t)}function q_(i,t){i.uniform4iv(this.addr,t)}function Y_(i,t){i.uniform1uiv(this.addr,t)}function $_(i,t){i.uniform2uiv(this.addr,t)}function Z_(i,t){i.uniform3uiv(this.addr,t)}function J_(i,t){i.uniform4uiv(this.addr,t)}function K_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zl(Jf):a=Zf;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function j_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qf,r[a])}function Q_(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zl(Kf):a=td;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function t1(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jf,r[a])}function e1(i){switch(i){case 5126:return F_;case 35664:return O_;case 35665:return B_;case 35666:return z_;case 35674:return k_;case 35675:return G_;case 35676:return V_;case 5124:case 35670:return H_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return $_;case 36295:return Z_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return t1}}var vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U_(e.type)}},Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e1(e.type)}},Sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function Df(i,t){i.seq.push(t),i.map[t.id]=t}function n1(i,t,e){let n=i.name,s=n.length;for(_h.lastIndex=0;;){let r=_h.exec(n),a=_h.lastIndex,l=r[1],o=r[2]==="]",h=r[3];if(o&&(l=l|0),h===void 0||h==="["&&a+2===s){Df(e,h===void 0?new vh(l,i,t):new Mh(l,i,t));break}else{let m=e.map[l];m===void 0&&(m=new Sh(l),Df(e,m)),e=m}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);n1(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Nf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var i1=37297,s1=0;function r1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Uf=new Se;function a1(i){Le._getMatrix(Uf,Le.workingColorSpace,i);let t=`mat3( ${Uf.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case ta:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ff(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+r1(i.getShaderSource(t),l)}else return r}function o1(i,t){let e=a1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l1={[Xc]:"Linear",[qc]:"Reinhard",[Yc]:"Cineon",[Ta]:"ACESFilmic",[Zc]:"AgX",[Jc]:"Neutral",[$c]:"Custom"};function c1(i,t){let e=l1[t];return e===void 0?(ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wl=new J;function h1(){Le.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),t=Wl.y.toFixed(4),e=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function f1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function za(i){return i!==""}function Of(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(p1,m1)}function m1(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bh(e)}var g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zf(i){return i.replace(g1,_1)}function _1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var x1={[Ds]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function y1(i){return x1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v1={[vs]:"ENVMAP_MODE_REFRACTION"};function M1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":v1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S1={[il]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function b1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":S1[i.combine]||"ENVMAP_BLENDING_NONE"}function w1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=y1(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=M1(e),m=b1(e),u=u1(e),d=f1(r),f=s.createProgram(),M,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(za).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(za).join(`
`),g.length>0&&(g+=`
`)):(M=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),g=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Ci?c1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,o1("linearToOutputTexel",e.outputColorSpace),h1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(za).join(`
`)),a=bh(a),a=Of(a,e),a=Bf(a,e),l=bh(l),l=Of(l,e),l=Bf(l,e),a=zf(a),l=zf(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+M+a,x=p+g+l,S=Nf(s,s.VERTEX_SHADER,y),T=Nf(s,s.FRAGMENT_SHADER,x);s.attachShader(f,S),s.attachShader(f,T),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function v(P){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(f)||"",U=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(T)||"",z=W.trim(),V=U.trim(),N=I.trim(),R=!0,$=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,S,T);else{let D=Ff(s,S,"vertex"),B=Ff(s,T,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+D+`
`+B)}else z!==""?ve("WebGLProgram: Program Info Log:",z):(V===""||N==="")&&($=!1);$&&(P.diagnostics={runnable:R,programLog:z,vertexShader:{log:V,prefix:M},fragmentShader:{log:N,prefix:g}})}s.deleteShader(S),s.deleteShader(T),_=new Tr(s,f),E=d1(s,f)}let _;this.getUniforms=function(){return _===void 0&&v(this),_};let E;this.getAttributes=function(){return E===void 0&&v(this),E};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(f,i1)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s1++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=T,this}var E1=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Eh(t),e.set(t,n)),n}},Eh=class{constructor(t){this.id=E1++,this.code=t,this.usedTimes=0}};function A1(i){return i===Ms||i===Na||i===Ua}function T1(i,t,e,n,s,r){let a=new fr,l=new wh,o=new Set,h=[],c=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return o.add(_),_===0?"uv":`uv${_}`}function f(_,E,H,P,W,U){let I=P.fog,z=W.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,R=t.get(_.envMap||V,N),$=u[_.type],D=n.precision;_.precision!==null&&(D=n.getMaxPrecision(_.precision),D!==_.precision&&ve("WebGLProgram.getParameters:",_.precision,"not supported, using",D,"instead."));let B=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Y=B!==void 0?B.length:0,Z=0;z.morphAttributes.position!==void 0&&(Z=1),z.morphAttributes.normal!==void 0&&(Z=2),z.morphAttributes.color!==void 0&&(Z=3);let j,k,Q,at;if($){let jt=Li[$];j=jt.vertexShader,k=jt.fragmentShader}else{j=_.vertexShader,k=_.fragmentShader;let jt=l.getVertexShaderStage(_),Ee=l.getFragmentShaderStage(_);l.update(_,jt,Ee),Q=jt.id,at=Ee.id}let ut=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),Vt=W.isInstancedMesh===!0,nt=W.isBatchedMesh===!0,X=!!_.map,lt=!!_.matcap,_t=!!R,Mt=_t&&R.isPMREMTexture===!0,qt=!!_.aoMap,Jt=!!_.lightMap,fe=!!_.bumpMap&&_.wireframe===!1,ce=!!_.normalMap,Me=!!_.displacementMap,be=!!_.emissiveMap,ge=!!_.metalnessMap,we=!!_.roughnessMap,wt=_.anisotropy>0,F=_.clearcoat>0,Ht=_.diffuseRoughness>0,It=_.dispersion>0,Ft=_.retroreflectivity>0,xt=_.iridescence>0,ie=_.sheen>0,bt=_.transmission>0,Lt=wt&&!!_.anisotropyMap,C=F&&!!_.clearcoatMap,b=F&&!!_.clearcoatNormalMap,et=F&&!!_.clearcoatRoughnessMap,Et=Ht&&!!_.diffuseRoughnessMap,St=xt&&!!_.iridescenceMap,Nt=xt&&!!_.iridescenceThicknessMap,At=ie&&!!_.sheenColorMap,dt=ie&&!!_.sheenRoughnessMap,ft=!!_.specularMap,Ot=!!_.specularColorMap,zt=!!_.specularIntensityMap,G=bt&&!!_.transmissionMap,gt=bt&&!!_.thicknessMap,Pt=!!_.gradientMap,kt=!!_.alphaMap,Yt=_.alphaTest>0,Kt=!!_.alphaHash,de=!!_.extensions,Dt=Ci;_.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let se=Mt?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,ae={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:j,fragmentShader:k,defines:_.defines,customVertexShaderID:Q,customFragmentShaderID:at,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:D,batching:nt,batchingColor:nt&&W._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&W.instanceColor!==null,instancingMorph:Vt&&W.morphTexture!==null,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:X,matcap:lt,envMap:_t,envMapMode:_t&&R.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?se.length-1:null,envMapSize:Mt?se[0].width:null,aoMap:qt,lightMap:Jt,bumpMap:fe,normalMap:ce,displacementMap:Me,emissiveMap:be,normalMapObjectSpace:ce&&_.normalMapType===ef,normalMapTangentSpace:ce&&_.normalMapType===Fa,packedNormalMap:ce&&_.normalMapType===Fa&&A1(_.normalMap.format),metalnessMap:ge,roughnessMap:we,anisotropy:wt,anisotropyMap:Lt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:et,diffuseRoughness:Ht,diffuseRoughnessMap:Et,dispersion:It,retroreflection:Ft,iridescence:xt,iridescenceMap:St,iridescenceThicknessMap:Nt,sheen:ie,sheenColorMap:At,sheenRoughnessMap:dt,specularMap:ft,specularColorMap:Ot,specularIntensityMap:zt,transmission:bt,transmissionMap:G,thicknessMap:gt,gradientMap:Pt,opaque:_.transparent===!1&&_.blending===Er&&_.alphaToCoverage===!1,alphaMap:kt,alphaTest:Yt,alphaHash:Kt,combine:_.combine,mapUv:X&&d(_.map.channel),aoMapUv:qt&&d(_.aoMap.channel),lightMapUv:Jt&&d(_.lightMap.channel),bumpMapUv:fe&&d(_.bumpMap.channel),normalMapUv:ce&&d(_.normalMap.channel),displacementMapUv:Me&&d(_.displacementMap.channel),emissiveMapUv:be&&d(_.emissiveMap.channel),metalnessMapUv:ge&&d(_.metalnessMap.channel),roughnessMapUv:we&&d(_.roughnessMap.channel),anisotropyMapUv:Lt&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:St&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:dt&&d(_.sheenRoughnessMap.channel),specularMapUv:ft&&d(_.specularMap.channel),specularColorMapUv:Ot&&d(_.specularColorMap.channel),specularIntensityMapUv:zt&&d(_.specularIntensityMap.channel),transmissionMapUv:G&&d(_.transmissionMap.channel),thicknessMapUv:gt&&d(_.thicknessMap.channel),alphaMapUv:kt&&d(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ce||wt),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!z.attributes.uv&&(X||kt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:rt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:Z,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(jt=>jt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:X&&_.map.isVideoTexture===!0&&Le.getTransfer(_.map.colorSpace)===Oe,decodeVideoTextureEmissive:be&&_.emissiveMap.isVideoTexture===!0&&Le.getTransfer(_.emissiveMap.colorSpace)===Oe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===We,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:de&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&_.extensions.multiDraw===!0||nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ae.vertexUv1s=o.has(1),ae.vertexUv2s=o.has(2),ae.vertexUv3s=o.has(3),o.clear(),ae}function M(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let H in _.defines)E.push(H),E.push(_.defines[H]);return _.isRawShaderMaterial===!1&&(g(E,_),p(E,_)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function p(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let E=u[_.type],H;if(E){let P=Li[E];H=Mf.clone(P.uniforms)}else H=_.uniforms;return H}function x(_,E){let H=c.get(E);return H!==void 0?++H.usedTimes:(H=new w1(i,E,_,s),h.push(H),c.set(E,H)),H}function S(_){if(--_.usedTimes===0){let E=h.indexOf(_);h[E]=h[h.length-1],h.pop(),c.delete(_.cacheKey),_.destroy()}}function T(_){l.remove(_)}function v(){l.dispose()}return{getParameters:f,getProgramCacheKey:M,getUniforms:y,acquireProgram:x,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:v}}function R1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function C1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,f,M,g,p){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:f,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:p},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=f,y.materialVariant=a(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=g,y.group=p),t++,y}function o(u,d,f,M,g,p,y){y.reversedDepth===!0&&(g=-g);let x=l(u,d,f,M,g,p);f.transmission>0?n.push(x):f.transparent===!0?s.push(x):e.push(x)}function h(u,d,f,M,g,p){let y=l(u,d,f,M,g,p);f.transmission>0?n.unshift(y):f.transparent===!0?s.unshift(y):e.unshift(y)}function c(u,d){e.length>1&&e.sort(u||C1),n.length>1&&n.sort(d||Gf),s.length>1&&s.sort(d||Gf)}function m(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:m,sort:c}}function I1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vf,i.set(n,[a])):s>=r.length?(a=new Vf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function P1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new he};break;case"SpotLight":e={position:new J,direction:new J,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function L1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var D1=0;function N1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function U1(i){let t=new P1,e=L1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new Be,a=new Be;function l(h){let c=0,m=0,u=0,d=0,f=0,M=0,g=0,p=0,y=0,x=0,S=0,T=0,v=0,_=0,E=0,H=0;h.sort(N1);for(let W=0,U=h.length;W<U;W++){let I=h[W],z=I.color,V=I.intensity,N=I.distance,R=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ms?R=I.shadow.map.texture:R=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=z.r*V,m+=z.g*V,u+=z.b*V;else if(I.isSunLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let D=I.shadow,B=e.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[f]=B,n.sunShadowMap[f]=R;let Y=D.getViewportCount();for(let Z=0;Z<Y;Z++)n.sunShadowMatrix[M+Z]=D.getMatrix(Z),n.sunShadowCascade[M+Z]=D._cascadeData[Z];M+=Y,f++}n.sun[d]=$,d++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let D=I.shadow,B=e.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,n.directionalShadow[g]=B,n.directionalShadowMap[g]=R,n.directionalShadowMatrix[g]=I.shadow.matrix,T++}n.directional[g]=$,g++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(z).multiplyScalar(V),$.distance=N,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[y]=$;let D=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,D.updateMatrices(I),I.castShadow&&H++),n.spotLightMatrix[y]=D.matrix,I.castShadow){let B=e.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=R,_++}y++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(z).multiplyScalar(V),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=$,x++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let D=I.shadow,B=e.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,B.shadowCameraNear=D.camera.near,B.shadowCameraFar=D.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=R,n.pointShadowMatrix[p]=I.shadow.matrix,v++}n.point[p]=$,p++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(V),$.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[S]=$,S++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=m,n.ambient[2]=u;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==y||P.rectAreaLength!==x||P.hemiLength!==S||P.numSunShadows!==f||P.numDirectionalShadows!==T||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=x,n.point.length=p,n.hemi.length=S,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-H,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=H,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=y,P.rectAreaLength=x,P.hemiLength=S,P.numSunShadows=f,P.numDirectionalShadows=T,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=E,n.version=D1++)}function o(h,c){let m=0,u=0,d=0,f=0,M=0,g=0,p=c.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let S=h[y];if(S.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),m++}else if(S.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(S.isSpotLight){let T=n.spot[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(S.isRectAreaLight){let T=n.rectArea[M];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:l,setupView:o,state:n}}function Hf(i){let t=new U1(i),e=[],n=[],s=[];function r(m){c.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function l(m){n.push(m)}function o(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function h(m){t.setupView(e,m)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:o,setupLightsView:h,pushLight:a,pushShadow:l}}function F1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Hf(i),t.set(s,[l])):r>=a.length?(l=new Hf(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var O1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B1=`uniform sampler2D shadow_pass;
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
}`,z1=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],k1=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Wf=new Be,Ba=new J,xh=new J;function G1(i,t,e){let n=new fs,s=new $t,r=new $t,a=new Ge,l=new Ho,o=new Wo,h={},c=e.maxTextureSize,m={[ys]:on,[on]:ys,[We]:We},u=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:O1,fragmentShader:B1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let f=new He;f.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new re(f,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let p=this.type;this.render=function(v,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===Lu&&(ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let H=i.getRenderTarget(),P=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ns),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=p!==this.type;I&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(V=>V.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,V=v.length;z<V;z++){let N=v[z],R=N.shadow;if(R===void 0){ve("WebGLShadowMap:",N,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let $=R.getFrameExtents();s.multiply($),r.copy(R.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/$.x),s.x=r.x*$.x,R.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/$.y),s.y=r.y*$.y,R.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(R.camera._reversedDepth=D,R.map===null||I===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===wr){if(N.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Xn(s.x,s.y,{format:Ms,type:hi,minFilter:An,magFilter:An,generateMipmaps:!1}),R.map.texture.name=N.name+".shadowMap",R.map.depthTexture=new Xi(s.x,s.y,Rn),R.map.depthTexture.name=N.name+".shadowMapDepth",R.map.depthTexture.format=vi,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=$e,R.map.depthTexture.magFilter=$e}else N.isPointLight?(R.map=new ka(s.x),R.map.depthTexture=new oa(s.x,ci)):(R.map=new Xn(s.x,s.y),R.map.depthTexture=new Xi(s.x,s.y,ci)),R.map.depthTexture.name=N.name+".shadowMap",R.map.depthTexture.format=vi,this.type===Ds?(R.map.depthTexture.compareFunction=D?ah:rh,R.map.depthTexture.minFilter=An,R.map.depthTexture.magFilter=An):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=$e,R.map.depthTexture.magFilter=$e);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let B=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();N.isPointLight!==!0&&R.updateMatrices(N,E);let Y=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:E.layers;for(let Z=0;Z<B;Z++){let j=R.getCamera(Z);if(N.isPointLight){let k=R.camera,Q=R.matrix,at=N.distance||k.far;at!==k.far&&(k.far=at,k.updateProjectionMatrix()),Ba.setFromMatrixPosition(N.matrixWorld),k.position.copy(Ba),xh.copy(k.position),xh.add(z1[Z]),k.up.copy(k1[Z]),k.lookAt(xh),k.updateMatrixWorld(),Q.makeTranslation(-Ba.x,-Ba.y,-Ba.z),Wf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),R._frustum.setFromProjectionMatrix(Wf,k.coordinateSystem,k.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)i.setRenderTarget(R.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(R.map),i.clear());let k=R.getViewport(Z);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),U.viewport(a)}n=R.getFrustum(Z),S(_,E,j,N,Y,this.type)}R.isPointLightShadow!==!0&&this.type===wr&&y(R,E),R.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(H,P,W)};function y(v,_){let E=t.update(M);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new Xn(s.x,s.y,{format:Ms,type:hi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(_,null,E,u,M,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(_,null,E,d,M,null)}function x(v,_,E,H){let P=null,W=E.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(W!==void 0)P=W;else if(P=E.isPointLight===!0?o:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=P.uuid,I=_.uuid,z=h[U];z===void 0&&(z={},h[U]=z);let V=z[I];V===void 0&&(V=P.clone(),z[I]=V,_.addEventListener("dispose",T)),P=V}if(P.visible=_.visible,P.wireframe=_.wireframe,H===wr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:m[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let U=i.properties.get(P);U.light=E}return P}function S(v,_,E,H,P,W){if(v.visible===!1)return;if(v.layers.test(P)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&W===wr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld);let z=t.update(v),V=v.material;if(Array.isArray(V)){let N=z.groups;for(let R=0,$=N.length;R<$;R++){let D=N[R],B=V[D.materialIndex];if(B&&B.visible){let Y=x(v,B,H,W);v.onBeforeShadow(i,v,_,E,z,Y,D),i.renderBufferDirect(E,null,z,Y,v,D),v.onAfterShadow(i,v,_,E,z,Y,D)}}}else if(V.visible){let N=x(v,V,H,W);v.onBeforeShadow(i,v,_,E,z,N,null),i.renderBufferDirect(E,null,z,N,v,null),v.onAfterShadow(i,v,_,E,z,N,null)}}let I=v.children;for(let z=0,V=I.length;z<V;z++)S(I[z],_,E,H,P,W)}function T(v){v.target.removeEventListener("dispose",T);for(let E in h){let H=h[E],P=v.target.uuid;P in H&&(H[P].dispose(),delete H[P])}}}function V1(i,t){function e(){let G=!1,gt=new Ge,Pt=null,kt=new Ge(0,0,0,0);return{setMask:function(Yt){Pt!==Yt&&!G&&(i.colorMask(Yt,Yt,Yt,Yt),Pt=Yt)},setLocked:function(Yt){G=Yt},setClear:function(Yt,Kt,de,Dt,se){se===!0&&(Yt*=Dt,Kt*=Dt,de*=Dt),gt.set(Yt,Kt,de,Dt),kt.equals(gt)===!1&&(i.clearColor(Yt,Kt,de,Dt),kt.copy(gt))},reset:function(){G=!1,Pt=null,kt.set(-1,0,0,0)}}}function n(){let G=!1,gt=!1,Pt=null,kt=null,Yt=null;return{setReversed:function(Kt){if(gt!==Kt){let de=t.get("EXT_clip_control");Kt?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),gt=Kt;let Dt=Yt;Yt=null,this.setClear(Dt)}},getReversed:function(){return gt},setTest:function(Kt){Kt?rt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(Kt){Pt!==Kt&&!G&&(i.depthMask(Kt),Pt=Kt)},setFunc:function(Kt){if(gt&&(Kt=df[Kt]),kt!==Kt){switch(Kt){case wo:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=Kt}},setLocked:function(Kt){G=Kt},setClear:function(Kt){Yt!==Kt&&(Yt=Kt,gt&&(Kt=1-Kt),i.clearDepth(Kt))},reset:function(){G=!1,Pt=null,kt=null,Yt=null,gt=!1}}}function s(){let G=!1,gt=null,Pt=null,kt=null,Yt=null,Kt=null,de=null,Dt=null,se=null;return{setTest:function(ae){G||(ae?rt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(ae){gt!==ae&&!G&&(i.stencilMask(ae),gt=ae)},setFunc:function(ae,jt,Ee){(Pt!==ae||kt!==jt||Yt!==Ee)&&(i.stencilFunc(ae,jt,Ee),Pt=ae,kt=jt,Yt=Ee)},setOp:function(ae,jt,Ee){(Kt!==ae||de!==jt||Dt!==Ee)&&(i.stencilOp(ae,jt,Ee),Kt=ae,de=jt,Dt=Ee)},setLocked:function(ae){G=ae},setClear:function(ae){se!==ae&&(i.clearStencil(ae),se=ae)},reset:function(){G=!1,gt=null,Pt=null,kt=null,Yt=null,Kt=null,de=null,Dt=null,se=null}}}let r=new e,a=new n,l=new s,o={},h=new WeakMap,c={},m={},u={},d=new WeakMap,f=[],M=null,g=!1,p=null,y=null,x=null,S=null,T=null,v=null,_=null,E=new he(0,0,0),H=0,P=!1,W=null,U=null,I=null,z=null,V=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,$=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(D)[1]),R=$>=1):D.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),R=$>=2);let B=null,Y={},Z=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),k=new Ge().fromArray(Z),Q=new Ge().fromArray(j);function at(G,gt,Pt,kt){let Yt=new Uint8Array(4),Kt=i.createTexture();i.bindTexture(G,Kt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let de=0;de<Pt;de++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,Yt):i.texImage2D(gt+de,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Yt);return Kt}let ut={};ut[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),rt(i.DEPTH_TEST),a.setFunc(or),ce(!1),Me(kc),rt(i.CULL_FACE),Jt(Ns);function rt(G){c[G]!==!0&&(i.enable(G),c[G]=!0)}function Vt(G){c[G]!==!1&&(i.disable(G),c[G]=!1)}function nt(G,gt){return G===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===gt&&u[i.READ_FRAMEBUFFER]===gt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,gt),u[i.DRAW_FRAMEBUFFER]=gt,u[i.READ_FRAMEBUFFER]=gt,!0):u[G]===gt?!1:(i.bindFramebuffer(G,gt),u[G]=gt,!0)}function X(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),u[G]||null}function lt(G,gt){let Pt=f,kt=!1;if(G){Pt=d.get(gt),Pt===void 0&&(Pt=[],d.set(gt,Pt));let Yt=G.textures;if(Pt.length!==Yt.length||Pt[0]!==i.COLOR_ATTACHMENT0){for(let Kt=0,de=Yt.length;Kt<de;Kt++)Pt[Kt]=i.COLOR_ATTACHMENT0+Kt;Pt.length=Yt.length,kt=!0}}else Pt[0]!==i.BACK&&(Pt[0]=i.BACK,kt=!0);kt&&i.drawBuffers(Pt)}function _t(G){return M!==G?(i.useProgram(G),M=G,!0):!1}let Mt={[Us]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};Mt[Fu]=i.MIN,Mt[Ou]=i.MAX;let qt={[Bu]:i.ZERO,[zu]:i.ONE,[ku]:i.SRC_COLOR,[Hc]:i.SRC_ALPHA,[qu]:i.SRC_ALPHA_SATURATE,[Wu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[Wc]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[Yu]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(G,gt,Pt,kt,Yt,Kt,de,Dt,se,ae){if(G===Ns){g===!0&&(Vt(i.BLEND),g=!1);return}if(g===!1&&(rt(i.BLEND),g=!0),G!==Du){if(G!==p||ae!==P){if((y!==Us||T!==Us)&&(i.blendEquation(i.FUNC_ADD),y=Us,T=Us),ae)switch(G){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",G);break}else switch(G){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gc:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",G);break}x=null,S=null,v=null,_=null,E.set(0,0,0),H=0,p=G,P=ae}return}Yt=Yt||gt,Kt=Kt||Pt,de=de||kt,(gt!==y||Yt!==T)&&(i.blendEquationSeparate(Mt[gt],Mt[Yt]),y=gt,T=Yt),(Pt!==x||kt!==S||Kt!==v||de!==_)&&(i.blendFuncSeparate(qt[Pt],qt[kt],qt[Kt],qt[de]),x=Pt,S=kt,v=Kt,_=de),(Dt.equals(E)===!1||se!==H)&&(i.blendColor(Dt.r,Dt.g,Dt.b,se),E.copy(Dt),H=se),p=G,P=!1}function fe(G,gt){G.side===We?Vt(i.CULL_FACE):rt(i.CULL_FACE);let Pt=G.side===on;gt&&(Pt=!Pt),ce(Pt),G.blending===Er&&G.transparent===!1?Jt(Ns):Jt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let kt=G.stencilWrite;l.setTest(kt),kt&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ge(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(G){W!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),W=G)}function Me(G){G!==Iu?(rt(i.CULL_FACE),G!==U&&(G===kc?i.cullFace(i.BACK):G===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),U=G}function be(G){G!==I&&(R&&i.lineWidth(G),I=G)}function ge(G,gt,Pt){G?(rt(i.POLYGON_OFFSET_FILL),(z!==gt||V!==Pt)&&(z=gt,V=Pt,a.getReversed()&&(gt=-gt,Pt=-Pt),i.polygonOffset(gt,Pt))):Vt(i.POLYGON_OFFSET_FILL)}function we(G){G?rt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function wt(G){G===void 0&&(G=i.TEXTURE0+N-1),B!==G&&(i.activeTexture(G),B=G)}function F(G,gt,Pt){Pt===void 0&&(B===null?Pt=i.TEXTURE0+N-1:Pt=B);let kt=Y[Pt];kt===void 0&&(kt={type:void 0,texture:void 0},Y[Pt]=kt),(kt.type!==G||kt.texture!==gt)&&(B!==Pt&&(i.activeTexture(Pt),B=Pt),i.bindTexture(G,gt||ut[G]),kt.type=G,kt.texture=gt)}function Ht(){let G=Y[B];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(G){ye("WebGLState:",G)}}function Ft(){try{i.compressedTexImage3D(...arguments)}catch(G){ye("WebGLState:",G)}}function xt(){try{i.texSubImage2D(...arguments)}catch(G){ye("WebGLState:",G)}}function ie(){try{i.texSubImage3D(...arguments)}catch(G){ye("WebGLState:",G)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ye("WebGLState:",G)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ye("WebGLState:",G)}}function C(){try{i.texStorage2D(...arguments)}catch(G){ye("WebGLState:",G)}}function b(){try{i.texStorage3D(...arguments)}catch(G){ye("WebGLState:",G)}}function et(){try{i.texImage2D(...arguments)}catch(G){ye("WebGLState:",G)}}function Et(){try{i.texImage3D(...arguments)}catch(G){ye("WebGLState:",G)}}function St(G){return m[G]!==void 0?m[G]:i.getParameter(G)}function Nt(G,gt){m[G]!==gt&&(i.pixelStorei(G,gt),m[G]=gt)}function At(G){k.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),k.copy(G))}function dt(G){Q.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Q.copy(G))}function ft(G,gt){let Pt=h.get(gt);Pt===void 0&&(Pt=new WeakMap,h.set(gt,Pt));let kt=Pt.get(G);kt===void 0&&(kt=i.getUniformBlockIndex(gt,G.name),i.uniformBlockBinding(gt,kt,kt),Pt.set(G,kt))}function Ot(G,gt,Pt){let Yt=h.get(gt).get(G);o[Yt]!==Pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Yt,Pt),o[Yt]=Pt)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},m={},B=null,Y={},u={},o={},d=new WeakMap,f=[],M=null,g=!1,p=null,y=null,x=null,S=null,T=null,v=null,_=null,E=new he(0,0,0),H=0,P=!1,W=null,U=null,I=null,z=null,V=null,k.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:rt,disable:Vt,bindFramebuffer:nt,getBoundFramebuffer:X,drawBuffers:lt,useProgram:_t,setBlending:Jt,setMaterial:fe,setFlipSided:ce,setCullFace:Me,setLineWidth:be,setPolygonOffset:ge,setScissorTest:we,activeTexture:wt,bindTexture:F,unbindTexture:Ht,compressedTexImage2D:It,compressedTexImage3D:Ft,texImage2D:et,texImage3D:Et,pixelStorei:Nt,getParameter:St,updateUBOMapping:ft,uniformBlockBinding:Ot,texStorage2D:C,texStorage3D:b,texSubImage2D:xt,texSubImage3D:ie,compressedTexSubImage2D:bt,compressedTexSubImage3D:Lt,scissor:At,viewport:dt,reset:zt}}function H1(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new $t,c=new WeakMap,m=new Set,u,d=new WeakMap,f=new Set,M=new FinalizationRegistry(C=>f.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return g?new OffscreenCanvas(C,b):ea("canvas")}function y(C,b,et){let Et=1,St=Lt(C);if((St.width>et||St.height>et)&&(Et=et/Math.max(St.width,St.height)),Et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Nt=Math.floor(Et*St.width),At=Math.floor(Et*St.height);u===void 0&&(u=p(Nt,At));let dt=b?p(Nt,At):u;return dt.width=Nt,dt.height=At,dt.getContext("2d").drawImage(C,0,0,Nt,At),ve("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Nt+"x"+At+")."),dt}else return"data"in C&&ve("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),C;return C}function x(C){return C.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,b,et,Et,St,Nt=!1){if(C!==null){if(i[C]!==void 0)return i[C];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let At;Et&&(At=t.get("EXT_texture_norm16"),At||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=b;if(b===i.RED&&(et===i.FLOAT&&(dt=i.R32F),et===i.HALF_FLOAT&&(dt=i.R16F),et===i.UNSIGNED_BYTE&&(dt=i.R8),et===i.UNSIGNED_SHORT&&At&&(dt=At.R16_EXT),et===i.SHORT&&At&&(dt=At.R16_SNORM_EXT)),b===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(dt=i.R8UI),et===i.UNSIGNED_SHORT&&(dt=i.R16UI),et===i.UNSIGNED_INT&&(dt=i.R32UI),et===i.BYTE&&(dt=i.R8I),et===i.SHORT&&(dt=i.R16I),et===i.INT&&(dt=i.R32I)),b===i.RG&&(et===i.FLOAT&&(dt=i.RG32F),et===i.HALF_FLOAT&&(dt=i.RG16F),et===i.UNSIGNED_BYTE&&(dt=i.RG8),et===i.UNSIGNED_SHORT&&At&&(dt=At.RG16_EXT),et===i.SHORT&&At&&(dt=At.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(dt=i.RG8UI),et===i.UNSIGNED_SHORT&&(dt=i.RG16UI),et===i.UNSIGNED_INT&&(dt=i.RG32UI),et===i.BYTE&&(dt=i.RG8I),et===i.SHORT&&(dt=i.RG16I),et===i.INT&&(dt=i.RG32I)),b===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),et===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),et===i.UNSIGNED_INT&&(dt=i.RGB32UI),et===i.BYTE&&(dt=i.RGB8I),et===i.SHORT&&(dt=i.RGB16I),et===i.INT&&(dt=i.RGB32I)),b===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),et===i.UNSIGNED_INT&&(dt=i.RGBA32UI),et===i.BYTE&&(dt=i.RGBA8I),et===i.SHORT&&(dt=i.RGBA16I),et===i.INT&&(dt=i.RGBA32I)),b===i.RGB&&(et===i.UNSIGNED_SHORT&&At&&(dt=At.RGB16_EXT),et===i.SHORT&&At&&(dt=At.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),b===i.RGBA){let ft=Nt?ta:Le.getTransfer(St);et===i.FLOAT&&(dt=i.RGBA32F),et===i.HALF_FLOAT&&(dt=i.RGBA16F),et===i.UNSIGNED_BYTE&&(dt=ft===Oe?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&At&&(dt=At.RGBA16_EXT),et===i.SHORT&&At&&(dt=At.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function _(C,b){let et;return C?b===null||b===ci||b===Os?et=i.DEPTH24_STENCIL8:b===Rn?et=i.DEPTH32F_STENCIL8:b===Ar&&(et=i.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ci||b===Os?et=i.DEPTH_COMPONENT24:b===Rn?et=i.DEPTH_COMPONENT32F:b===Ar&&(et=i.DEPTH_COMPONENT16),et}function E(C,b){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==$e&&C.minFilter!==An?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function H(C){let b=new WeakRef(C);n.get(C).__ref=b,f.add(b),M.register(C,b,b)}function P(C){let b=n.get(C).__ref;b!==void 0&&(f.delete(b),M.unregister(b))}function W(C){I(C.target)}function U(C){z(C.target)}function I(C){C.removeEventListener("dispose",W),P(C),N(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&m.delete(C)}function z(C){C.removeEventListener("dispose",U),P(C),$(C)}function V(){for(let C of f){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):I(b))}f.clear(),m.clear()}function N(C){let b=n.get(C);if(b.__webglInit===void 0)return;let et=C.source,Et=d.get(et);if(Et){let St=Et[b.__cacheKey];St.usedTimes--,St.usedTimes===0&&R(C),Object.keys(Et).length===0&&d.delete(et)}n.remove(C)}function R(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let et=C.source,Et=d.get(et);delete Et[b.__cacheKey],a.memory.textures--}function $(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let et=C.depthTexture;if(et&&et.renderTarget===C&&I(et),C.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(b.__webglFramebuffer[St]))for(let Nt=0;Nt<b.__webglFramebuffer[St].length;Nt++)i.deleteFramebuffer(b.__webglFramebuffer[St][Nt]);else i.deleteFramebuffer(b.__webglFramebuffer[St]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[St])}else{if(Array.isArray(b.__webglFramebuffer))for(let St=0;St<b.__webglFramebuffer.length;St++)i.deleteFramebuffer(b.__webglFramebuffer[St]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let St=0;St<b.__webglColorRenderbuffer.length;St++)b.__webglColorRenderbuffer[St]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[St]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Et=C.textures;for(let St=0,Nt=Et.length;St<Nt;St++){let At=n.get(Et[St]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(Et[St])}n.remove(C)}let D=0;function B(){D=0}function Y(){return D}function Z(C){D=C}function j(){let C=D;return C>=s.maxTextures&&ve("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function k(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Q(C,b){let et=n.get(C);if(C.isVideoTexture&&ie(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&et.__version!==C.version){let Et=C.image;if(Et===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Jt(et,C,b);return}}else C.isExternalTexture&&(et.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+b)}function at(C,b){let et=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&et.__version!==C.version){Jt(et,C,b);return}else C.isExternalTexture&&(et.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+b)}function ut(C,b){let et=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&et.__version!==C.version){Jt(et,C,b);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+b)}function rt(C,b){let et=n.get(C);if(C.version>0&&et.__version!==C.version){fe(et,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+b)}let Vt={[Vi]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},nt={[$e]:i.NEAREST,[sl]:i.NEAREST_MIPMAP_NEAREST,[jc]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Qu]:i.LINEAR_MIPMAP_NEAREST,[Fs]:i.LINEAR_MIPMAP_LINEAR},X={[sf]:i.NEVER,[oh]:i.ALWAYS,[rf]:i.LESS,[rh]:i.LEQUAL,[af]:i.EQUAL,[ah]:i.GEQUAL,[of]:i.GREATER,[lf]:i.NOTEQUAL};function lt(C,b){let et=b.magFilter,Et=b.minFilter;if(b.type===Rn&&b.format!==vi&&b.format!==Ii&&t.has("OES_texture_float_linear")===!1&&((et!==$e||Et!==$e&&Et!==sl)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=$e,Et=Et!==$e&&Et!==An&&b.mipmaps.length>0?sl:$e),i.texParameteri(C,i.TEXTURE_WRAP_S,Vt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Vt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Vt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,nt[et]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,nt[Et]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,X[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$e||b.minFilter!==jc&&b.minFilter!==Fs||b.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let St=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,St.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function _t(C,b){let et=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",W),H(b));let Et=b.source,St=d.get(Et);St===void 0&&(St={},d.set(Et,St));let Nt=k(b);if(Nt!==C.__cacheKey){St[Nt]===void 0&&(St[Nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,et=!0),St[Nt].usedTimes++;let At=St[C.__cacheKey];At!==void 0&&(St[C.__cacheKey].usedTimes--,At.usedTimes===0&&R(b)),C.__cacheKey=Nt,C.__webglTexture=St[Nt].texture}return et}function Mt(C,b,et){return Math.floor(Math.floor(C/et)/b)}function qt(C,b,et,Et){let Nt=C.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,et,Et,b.data);else{Nt.sort((zt,G)=>zt.start-G.start);let At=0;for(let zt=1;zt<Nt.length;zt++){let G=Nt[At],gt=Nt[zt],Pt=G.start+G.count,kt=Mt(gt.start,b.width,4),Yt=Mt(G.start,b.width,4);gt.start<=Pt+1&&kt===Yt&&Mt(gt.start+gt.count-1,b.width,4)===kt?G.count=Math.max(G.count,gt.start+gt.count-G.start):(++At,Nt[At]=gt)}Nt.length=At+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),Ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let zt=0,G=Nt.length;zt<G;zt++){let gt=Nt[zt],Pt=Math.floor(gt.start/4),kt=Math.ceil(gt.count/4),Yt=Pt%b.width,Kt=Math.floor(Pt/b.width),de=kt,Dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(i.TEXTURE_2D,0,Yt,Kt,de,Dt,et,Et,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function Jt(C,b,et){let Et=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Et=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Et=i.TEXTURE_3D);let St=_t(C,b),Nt=b.source;e.bindTexture(Et,C.__webglTexture,i.TEXTURE0+et);let At=n.get(Nt);if(Nt.version!==At.__version||St===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Dt=Le.getPrimaries(Le.workingColorSpace),se=b.colorSpace===Yi?null:Le.getPrimaries(b.colorSpace),ae=b.colorSpace===Yi||Dt===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ft=y(b.image,!1,s.maxTextureSize);ft=bt(b,ft);let Ot=r.convert(b.format,b.colorSpace),zt=r.convert(b.type),G=v(b.internalFormat,Ot,zt,b.normalized,b.colorSpace,b.isVideoTexture);lt(Et,b);let gt,Pt=b.mipmaps,kt=b.isVideoTexture!==!0,Yt=At.__version===void 0||St===!0,Kt=Nt.dataReady,de=E(b,ft);if(b.isDepthTexture)G=_(b.format===Ii,b.type),Yt&&(kt?e.texStorage2D(i.TEXTURE_2D,1,G,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,G,ft.width,ft.height,0,Ot,zt,null));else if(b.isDataTexture)if(Pt.length>0){kt&&Yt&&e.texStorage2D(i.TEXTURE_2D,de,G,Pt[0].width,Pt[0].height);for(let Dt=0,se=Pt.length;Dt<se;Dt++)gt=Pt[Dt],kt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,gt.width,gt.height,Ot,zt,gt.data):e.texImage2D(i.TEXTURE_2D,Dt,G,gt.width,gt.height,0,Ot,zt,gt.data);b.generateMipmaps=!1}else kt?(Yt&&e.texStorage2D(i.TEXTURE_2D,de,G,ft.width,ft.height),Kt&&qt(b,ft,Ot,zt)):e.texImage2D(i.TEXTURE_2D,0,G,ft.width,ft.height,0,Ot,zt,ft.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){kt&&Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,G,Pt[0].width,Pt[0].height,ft.depth);for(let Dt=0,se=Pt.length;Dt<se;Dt++)if(gt=Pt[Dt],b.format!==ui)if(Ot!==null)if(kt){if(Kt)if(b.layerUpdates.size>0){let ae=gh(gt.width,gt.height,b.format,b.type);for(let jt of b.layerUpdates){let Ee=gt.data.subarray(jt*ae/gt.data.BYTES_PER_ELEMENT,(jt+1)*ae/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,jt,gt.width,gt.height,1,Ot,Ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,gt.width,gt.height,ft.depth,Ot,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Dt,G,gt.width,gt.height,ft.depth,0,gt.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?Kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,gt.width,gt.height,ft.depth,Ot,zt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Dt,G,gt.width,gt.height,ft.depth,0,Ot,zt,gt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{kt&&Yt&&e.texStorage2D(i.TEXTURE_2D,de,G,Pt[0].width,Pt[0].height);for(let Dt=0,se=Pt.length;Dt<se;Dt++)gt=Pt[Dt],b.format!==ui?Ot!==null?kt?Kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Dt,0,0,gt.width,gt.height,Ot,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,Dt,G,gt.width,gt.height,0,gt.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,gt.width,gt.height,Ot,zt,gt.data):e.texImage2D(i.TEXTURE_2D,Dt,G,gt.width,gt.height,0,Ot,zt,gt.data)}else if(b.isDataArrayTexture)if(kt){if(Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,G,ft.width,ft.height,ft.depth),Kt)if(b.layerUpdates.size>0){let Dt=gh(ft.width,ft.height,b.format,b.type);for(let se of b.layerUpdates){let ae=ft.data.subarray(se*Dt/ft.data.BYTES_PER_ELEMENT,(se+1)*Dt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ft.width,ft.height,1,Ot,zt,ae)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Ot,zt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,ft.width,ft.height,ft.depth,0,Ot,zt,ft.data);else if(b.isData3DTexture)kt?(Yt&&e.texStorage3D(i.TEXTURE_3D,de,G,ft.width,ft.height,ft.depth),Kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Ot,zt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,G,ft.width,ft.height,ft.depth,0,Ot,zt,ft.data);else if(b.isFramebufferTexture){if(Yt)if(kt)e.texStorage2D(i.TEXTURE_2D,de,G,ft.width,ft.height);else{let Dt=ft.width,se=ft.height;for(let ae=0;ae<de;ae++)e.texImage2D(i.TEXTURE_2D,ae,G,Dt,se,0,Ot,zt,null),Dt>>=1,se>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Dt=i.canvas;if(Dt.getAttribute("content")!=="drawable"&&Dt.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==Dt){Dt.appendChild(ft),m.add(b),Dt.onpaint=Ee=>{let ke=Ee.changedElements;for(let un of m)ke.includes(un.image)&&(un.needsUpdate=!0)},Dt.requestPaint();return}let se;try{se=Dt.getElementImageDefaultSize(ft)}catch(Ee){if(Ee.name!=="InvalidStateError")throw Ee;Dt.requestPaint();return}let ae=Math.ceil(se.width),jt=Math.ceil(se.height);if(ae===0||jt===0)return;(Yt||C.__width!==ae||C.__height!==jt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ae,jt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=ae,C.__height=jt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ft,{width:ae,height:jt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(kt&&Yt){let Dt=Lt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,de,G,Dt.width,Dt.height)}for(let Dt=0,se=Pt.length;Dt<se;Dt++)gt=Pt[Dt],kt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,Ot,zt,gt):e.texImage2D(i.TEXTURE_2D,Dt,G,Ot,zt,gt);b.generateMipmaps=!1}else if(kt){if(Yt){let Dt=Lt(ft);e.texStorage2D(i.TEXTURE_2D,de,G,Dt.width,Dt.height)}Kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,zt,ft)}else e.texImage2D(i.TEXTURE_2D,0,G,Ot,zt,ft);x(b)&&b.mipmapsAutoUpdate===!0&&S(Et),At.__version=Nt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function fe(C,b,et){if(b.image.length!==6)return;let Et=_t(C,b),St=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+et);let Nt=n.get(St);if(St.version!==Nt.__version||Et===!0){e.activeTexture(i.TEXTURE0+et);let At=Le.getPrimaries(Le.workingColorSpace),dt=b.colorSpace===Yi?null:Le.getPrimaries(b.colorSpace),ft=b.colorSpace===Yi||At===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Ot=b.isCompressedTexture||b.image[0].isCompressedTexture,zt=b.image[0]&&b.image[0].isDataTexture,G=[];for(let jt=0;jt<6;jt++)!Ot&&!zt?G[jt]=y(b.image[jt],!0,s.maxCubemapSize):G[jt]=zt?b.image[jt].image:b.image[jt],G[jt]=bt(b,G[jt]);let gt=G[0],Pt=r.convert(b.format,b.colorSpace),kt=r.convert(b.type),Yt=v(b.internalFormat,Pt,kt,b.normalized,b.colorSpace),Kt=b.isVideoTexture!==!0,de=Nt.__version===void 0||Et===!0,Dt=St.dataReady,se=E(b,gt);lt(i.TEXTURE_CUBE_MAP,b);let ae;if(b.isDepthTexture){if(Yt=_(b.format===Ii,b.type),de)if(Kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Yt,gt.width,gt.height);else for(let jt=0;jt<6;jt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Yt,gt.width,gt.height,0,Pt,kt,null)}else if(Ot){Kt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Yt,gt.width,gt.height);for(let jt=0;jt<6;jt++){ae=G[jt].mipmaps;for(let Ee=0;Ee<ae.length;Ee++){let ke=ae[Ee];b.format!==ui?Pt!==null?Kt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee,0,0,ke.width,ke.height,Pt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee,Yt,ke.width,ke.height,0,ke.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee,0,0,ke.width,ke.height,Pt,kt,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee,Yt,ke.width,ke.height,0,Pt,kt,ke.data)}}}else{if(ae=b.mipmaps,Kt&&de){ae.length>0&&se++;let jt=Lt(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Yt,jt.width,jt.height)}for(let jt=0;jt<6;jt++)if(zt){Kt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,G[jt].width,G[jt].height,Pt,kt,G[jt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Yt,G[jt].width,G[jt].height,0,Pt,kt,G[jt].data);for(let Ee=0;Ee<ae.length;Ee++){let un=ae[Ee].image[jt].image;Kt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee+1,0,0,un.width,un.height,Pt,kt,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee+1,Yt,un.width,un.height,0,Pt,kt,un.data)}}else{Kt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,Pt,kt,G[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Yt,Pt,kt,G[jt]);for(let Ee=0;Ee<ae.length;Ee++){let ke=ae[Ee];Kt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee+1,0,0,Pt,kt,ke.image[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee+1,Yt,Pt,kt,ke.image[jt])}}}x(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Nt.__version=St.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ce(C,b,et,Et,St,Nt){let At=r.convert(et.format,et.colorSpace),dt=r.convert(et.type),ft=v(et.internalFormat,At,dt,et.normalized,et.colorSpace),Ot=n.get(b),zt=n.get(et);if(zt.__renderTarget=b,!Ot.__hasExternalTextures){let G=Math.max(1,b.width>>Nt),gt=Math.max(1,b.height>>Nt);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,Nt,ft,G,gt,b.depth,0,At,dt,null):e.texImage2D(St,Nt,ft,G,gt,0,At,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),xt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,St,zt.__webglTexture,0,Ft(b)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Et,St,zt.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(C,b,et){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let Et=b.depthTexture,St=Et&&Et.isDepthTexture?Et.type:null,Nt=_(b.stencilBuffer,St),At=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(b),Nt,b.width,b.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(b),Nt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,C)}else{let Et=b.textures;for(let St=0;St<Et.length;St++){let Nt=Et[St],At=r.convert(Nt.format,Nt.colorSpace),dt=r.convert(Nt.type),ft=v(Nt.internalFormat,At,dt,Nt.normalized,Nt.colorSpace);xt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(b),ft,b.width,b.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(b),ft,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ft,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(C,b,et){let Et=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let St=n.get(b.depthTexture);St.__renderTarget=b;let Nt=Et?b.depthTexture.image[0]:b.depthTexture.image;(!St.__webglTexture||Nt.width!==b.width||Nt.height!==b.height)&&(Nt.width=b.width,Nt.height=b.height,b.depthTexture.needsUpdate=!0),Et?rt(b.depthTexture,0):Q(b.depthTexture,0);let At=St.__webglTexture,dt=Ft(b),ft=Et?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,Ot=b.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===vi)xt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,ft,At,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,ft,At,0);else if(b.depthTexture.format===Ii)xt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,ft,At,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,ft,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(C){let b=n.get(C),et=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let Et=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Et){let St=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Et.removeEventListener("dispose",St)};Et.addEventListener("dispose",St),b.__depthDisposeCallback=St}b.__boundDepthTexture=Et}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(et)for(let Et=0;Et<6;Et++)be(b.__webglFramebuffer[Et],C,Et);else C.texture.mipmaps.length>0?be(b.__webglFramebuffer[0],C,0):be(b.__webglFramebuffer,C,0);else if(et){b.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Et]),b.__webglDepthbuffer[Et]===void 0)b.__webglDepthbuffer[Et]=i.createRenderbuffer(),Me(b.__webglDepthbuffer[Et],C,!1);else{let St=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=b.__webglDepthbuffer[Et];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Nt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Me(b.__webglDepthbuffer,C,!1);else{let St=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function we(C,b,et){let Et=n.get(C);b!==void 0&&ce(Et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&ge(C)}function wt(C){let b=C.texture,et=n.get(C),Et=n.get(b);C.addEventListener("dispose",U),H(C);let St=C.textures,Nt=C.isWebGLCubeRenderTarget===!0,At=St.length>1;if(At||(Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture()),Et.__version=b.version,a.memory.textures++),Nt){et.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps.length>0){et.__webglFramebuffer[dt]=[];for(let ft=0;ft<b.mipmaps.length;ft++)et.__webglFramebuffer[dt][ft]=i.createFramebuffer()}else et.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){et.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)et.__webglFramebuffer[dt]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(At)for(let dt=0,ft=St.length;dt<ft;dt++){let Ot=n.get(St[dt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&xt(C)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let dt=0;dt<St.length;dt++){let ft=St[dt];et.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[dt]);let Ot=r.convert(ft.format,ft.colorSpace),zt=r.convert(ft.type),G=v(ft.internalFormat,Ot,zt,ft.normalized,ft.colorSpace,C.isXRRenderTarget===!0),gt=Ft(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,G,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,et.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(et.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture),lt(i.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)ce(et.__webglFramebuffer[dt][ft],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,ft);else ce(et.__webglFramebuffer[dt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);x(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(At){for(let dt=0,ft=St.length;dt<ft;dt++){let Ot=St[dt],zt=n.get(Ot),G=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(G=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,zt.__webglTexture),lt(G,Ot),ce(et.__webglFramebuffer,C,Ot,i.COLOR_ATTACHMENT0+dt,G,0),x(Ot)&&S(G)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Et.__webglTexture),lt(dt,b),b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)ce(et.__webglFramebuffer[ft],C,b,i.COLOR_ATTACHMENT0,dt,ft);else ce(et.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,dt,0);x(b)?S(dt):b.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ge(C)}function F(C){let b=C.textures;for(let et=0,Et=b.length;et<Et;et++){let St=b[et];if(x(St)&&St.mipmapsAutoUpdate===!0){let Nt=T(C),At=n.get(St).__webglTexture;e.bindTexture(Nt,At),S(Nt),e.unbindTexture()}}}let Ht=[];function It(C){if(C.samples>0){if(xt(C)===!1){let b=C.textures,et=C.width,Et=C.height,St=i.COLOR_BUFFER_BIT,Nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(C),dt=b.length>1;if(dt)for(let Ot=0;Ot<b.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ot=0;Ot<b.length;Ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Ot]);let zt=n.get(b[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,et,Et,0,0,et,Et,St,i.NEAREST),o===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+Ot),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ht.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Ot=0;Ot<b.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,At.__webglColorRenderbuffer[Ot]);let zt=n.get(b[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ft(C){return Math.min(s.maxSamples,C.samples)}function xt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ie(C){let b=a.render.frame;c.get(C)!==b&&(c.set(C,b),C.update())}function bt(C,b){let et=C.colorSpace,Et=C.format,St=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||et!==Qr&&et!==Yi&&(Le.getTransfer(et)===Oe?(Et!==ui||St!==Ln)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",et)),b}function Lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=j,this.resetTextureUnits=B,this.getTextureUnits=Y,this.setTextureUnits=Z,this.setTexture2D=Q,this.setTexture2DArray=at,this.setTexture3D=ut,this.setTextureCube=rt,this.rebindTextures=we,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=xt,this.dispose=V}function W1(i,t){function e(n,s=Yi){let r,a=Le.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return i.BYTE;if(n===th)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===ui)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Ia||n===Pa||n===La||n===Da)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===_l||n===xl||n===yl||n===vl||n===Na||n===Ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===_l)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===bl||n===wl||n===El||n===Al||n===Tl||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Ol||n===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===kl||n===Ua||n===Gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var X1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q1=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new la(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ri({vertexShader:X1,fragmentShader:q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,h=null,c=null,m=null,u=null,d=null,f=null,M=typeof XRWebGLBinding<"u",g=new Ah,p={},y=e.getContextAttributes(),x=null,S=null,T=[],v=[],_=new $t,E=null,H=null,P=new En;P.viewport=new Ge;let W=new En;W.viewport=new Ge;let U=[P,W],I=new nl,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=T[k];return Q===void 0&&(Q=new dr,T[k]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=T[k];return Q===void 0&&(Q=new dr,T[k]=Q),Q.getGripSpace()},this.getHand=function(k){let Q=T[k];return Q===void 0&&(Q=new dr,T[k]=Q),Q.getHandSpace()};function N(k){let Q=v.indexOf(k.inputSource);if(Q===-1)return;let at=T[Q];at!==void 0&&(at.update(k.inputSource,k.frame,h||a),at.dispatchEvent({type:k.type,data:k.inputSource}))}function R(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",$);for(let k=0;k<T.length;k++){let Q=v[k];Q!==null&&(v[k]=null,T[k].disconnect(Q))}z=null,V=null,g.reset();for(let k in p)delete p[k];if(t.setRenderTarget(x),d=null,u=null,m=null,s=null,S=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),H!==null){let k=H.camera;k.fov=H.fov,k.zoom=H.zoom,k.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){l=k,n.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(k){h=k},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",R),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,ut=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=y.stencil?Ii:vi,ut=y.stencil?Os:ci);let Vt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Xn(u.textureWidth,u.textureHeight,{format:ui,type:Ln,depthTexture:new Xi(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let at={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Xn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),h=null,a=await s.requestReferenceSpace(l),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(k){for(let Q=0;Q<k.removed.length;Q++){let at=k.removed[Q],ut=v.indexOf(at);ut>=0&&(v[ut]=null,T[ut].disconnect(at))}for(let Q=0;Q<k.added.length;Q++){let at=k.added[Q],ut=v.indexOf(at);if(ut===-1){for(let Vt=0;Vt<T.length;Vt++)if(Vt>=v.length){v.push(at),ut=Vt;break}else if(v[Vt]===null){v[Vt]=at,ut=Vt;break}if(ut===-1)break}let rt=T[ut];rt&&rt.connect(at)}}function D(k,Q){Q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Q=k.near,at=k.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(at=g.depthFar)),I.near=W.near=P.near=Q,I.far=W.far=P.far=at,(z!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,V=I.far),I.layers.mask=k.layers.mask|6,P.layers.mask=I.layers.mask&-5,W.layers.mask=I.layers.mask&-3;let ut=k.parent,rt=I.cameras;D(I,ut);for(let Vt=0;Vt<rt.length;Vt++)D(rt[Vt],ut);I.projectionMatrix.copy(P.projectionMatrix),I.projectionMatrixInverse.copy(P.projectionMatrixInverse),H===null&&k.isPerspectiveCamera&&(H={camera:k,fov:k.fov,zoom:k.zoom}),B(k,I,ut)};function B(k,Q,at){at===null?k.matrix.copy(Q.matrixWorld):(k.matrix.copy(at.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=hr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(k){o=k,u!==null&&(u.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(k){return p[k]};let Y=null;function Z(k,Q){if(c=Q.getViewerPose(h||a),f=Q,c!==null){let at=c.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let ut=!1;at.length!==I.cameras.length&&(I.cameras.length=0,ut=!0);for(let X=0;X<at.length;X++){let lt=at[X],_t=null;if(d!==null)_t=d.getViewport(lt);else{let qt=m.getViewSubImage(u,lt);_t=qt.viewport,X===0&&(t.setRenderTargetTextures(S,qt.colorTexture,qt.depthStencilTexture),t.setRenderTarget(S))}let Mt=U[X];Mt===void 0&&(Mt=new En,Mt.layers.enable(X),Mt.viewport=new Ge,U[X]=Mt),Mt.matrix.fromArray(lt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(lt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(_t.x,_t.y,_t.width,_t.height),X===0&&(I.matrix.copy(Mt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ut===!0&&I.cameras.push(Mt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let X=m.getDepthInformation(at[0]);X&&X.isValid&&X.texture&&g.init(X,s.renderState)}if(rt&&rt.includes("camera-access")&&M){t.state.unbindTexture(),m=n.getBinding();for(let X=0;X<at.length;X++){let lt=at[X].camera;if(lt){let _t=p[lt];_t||(_t=new la,p[lt]=_t);let Mt=m.getCameraImage(lt);_t.sourceTexture=Mt}}}}for(let at=0;at<T.length;at++){let ut=v[at],rt=T[at];ut!==null&&rt!==void 0&&rt.update(ut,Q,h||a)}Y&&Y(k,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),f=null}let j=new Xf;j.setAnimationLoop(Z),this.setAnimationLoop=function(k){Y=k},this.dispose=function(){}}},Y1=new Be,ed=new Se;ed.set(-1,0,0,0,1,0,0,0,1);function $1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,dh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,x,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),m(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),f(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?o(g,p,y,x):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),x=y.envMap,S=y.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(S)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ed),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function o(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function m(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z1(i,t,e,n){let s={},r={};function a(y,x){let S=x.program;n.uniformBlockBinding(y,S,s[y.id])}function l(y,x){let S=s[y.id];S===void 0&&(f(y),S=o(y),s[y.id]=S,y.addEventListener("dispose",g));let T=x.program;n.updateUBOMapping(y,T);let v=t.render.frame;r[y.id]!==v&&(h(y),r[y.id]=v)}function o(y){let x=i.createBuffer(),S=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function h(y){let x=s[y.id],S=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let v=0,_=S.length;v<_;v++){let E=S[v];if(Array.isArray(E))for(let H=0,P=E.length;H<P;H++)c(E[H],v,H,T);else c(E,v,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(y,x,S,T){if(u(y,x,S,T)===!0){let v=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let H=0;H<_.length;H++){let P=_[H],W=M(P,!0);m(P,y.__data,E),E+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else m(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function m(y,x,S){typeof y=="number"||typeof y=="boolean"?x[S]=y:y.isMatrix3?(x[S]=y.elements[0],x[S+1]=y.elements[1],x[S+2]=y.elements[2],x[S+3]=0,x[S+4]=y.elements[3],x[S+5]=y.elements[4],x[S+6]=y.elements[5],x[S+7]=0,x[S+8]=y.elements[6],x[S+9]=y.elements[7],x[S+10]=y.elements[8],x[S+11]=0):ArrayBuffer.isView(y)?x.set(y.subarray(0,x.length-S),S):y.toArray(x,S)}function u(y,x,S,T){let v=y.value,_=x+"_"+S;if(Array.isArray(v)){T[_]===void 0&&(T[_]=[]);let E=T[_],H=!1;for(let P=0;P<v.length;P++)d(v[P],E,P)===!0&&(H=!0);return H}return d(v,T,_)}function d(y,x,S){if(x[S]===void 0)return typeof y=="number"||typeof y=="boolean"?x[S]=y:ArrayBuffer.isView(y)?x[S]=y.slice():x[S]=y.clone(),!0;{let T=x[S];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return x[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function f(y){let x=y.uniforms,S=0,T=16;for(let _=0,E=x.length;_<E;_++){let H=Array.isArray(x[_])?x[_]:[x[_]];for(let P=0,W=H.length;P<W;P++){let U=H[P],I=Array.isArray(U.value)?U.value:[U.value],z=Array.isArray(x[_])||Array.isArray(U.value),V=S;for(let R=0,$=I.length;R<$;R++){let D=I[R],B=M(D,z),Y=S%T,Z=Y%B.boundary,j=Y+Z;S+=Z,j!==0&&T-j<B.storage&&(S+=T-j),R===0&&(V=S),S+=B.storage}let N=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new N((S-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let v=S%T;return v>0&&(S+=T-v),y.__size=S,y.__cache={},this}function M(y,x){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",y),x===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){let x=y.target;x.removeEventListener("dispose",g),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:p}}var J1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function K1(){return Pi===null&&(Pi=new ra(J1,16,16,Ms,hi),Pi.name="DFG_LUT",Pi.minFilter=An,Pi.magFilter=An,Pi.wrapS=xi,Pi.wrapT=xi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Yl=class{constructor(t={}){let{canvas:e=hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ln}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let M=d,g=new Set([ul,hl,cl]),p=new Set([Ln,ci,Ar,Os,al,ol]),y=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,_=[],E=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,W=!1,U=null,I=null,z=null,V=null;this._outputColorSpace=an;let N=0,R=0,$=null,D=-1,B=null,Y=new Ge,Z=new Ge,j=null,k=new he(0),Q=0,at=e.width,ut=e.height,rt=1,Vt=null,nt=null,X=new Ge(0,0,at,ut),lt=new Ge(0,0,at,ut),_t=!1,Mt=new fs,qt=new Fo,Jt=!1,fe=!1,ce=new Be,Me=new J,be=new Ge,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function wt(){return $===null?rt:1}let F=n;function Ht(w,q){return e.getContext(w,q)}let It,Ft,xt,ie,bt,Lt,C,b,et,Et,St,Nt,At,dt,ft,Ot,zt,G,gt,Pt,kt,Yt,Kt;try{let w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",jt,!1),F===null){let q="webgl2";if(F=Ht(q,w),F===null)throw Ht(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(w){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),ye("WebGLRenderer: "+w.message),w}function de(){It=new l_(F),It.init(),kt=new W1(F,It),Ft=new Kg(F,It,t,kt),xt=new V1(F,It),Ft.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),I=F.createFramebuffer(),z=F.createFramebuffer(),V=F.createFramebuffer(),ie=new u_(F),bt=new R1,Lt=new H1(F,It,xt,bt,Ft,kt,ie),C=new o_(P),b=new hm(F),Yt=new Zg(F,b),et=new c_(F,b,ie,Yt),Et=new d_(F,et,b,Yt,ie),G=new f_(F,Ft,Lt),ft=new jg(bt),St=new T1(P,C,It,Ft,Yt,ft),Nt=new $1(P,bt),At=new I1,dt=new F1(It),zt=new $g(P,C,xt,Et,f,o),Ot=new G1(P,Et,Ft),Kt=new Z1(F,ie,Ft,xt),gt=new Jg(F,It,ie),Pt=new h_(F,It,ie),ie.programs=St.programs,P.capabilities=Ft,P.extensions=It,P.properties=bt,P.renderLists=At,P.shadowMap=Ot,P.state=xt,P.info=ie}M!==Ln&&(H=new m_(M,e.width,e.height,l,s,r));let Dt=new Th(P,F);this.xr=Dt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=It.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=It.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(w){w===void 0||w===rt||(rt=w,this.setSize(at,ut,!1))},this.getSize=function(w){return w.set(at,ut)},this.setSize=function(w,q,ht=!0){if(Dt.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}at=w,ut=q,e.width=Math.floor(w*rt),e.height=Math.floor(q*rt),ht===!0&&(e.style.width=w+"px",e.style.height=q+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(at*rt,ut*rt).floor()},this.setDrawingBufferSize=function(w,q,ht){at=w,ut=q,rt=ht,e.width=Math.floor(w*ht),e.height=Math.floor(q*ht),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,w,q)},this.setEffects=function(w){if(M===Ln){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let q=0;q<w.length;q++)if(w[q].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Y)},this.getViewport=function(w){return w.copy(X)},this.setViewport=function(w,q,ht,ot){w.isVector4?X.set(w.x,w.y,w.z,w.w):X.set(w,q,ht,ot),xt.viewport(Y.copy(X).multiplyScalar(wt()).round())},this.getScissor=function(w){return w.copy(lt)},this.setScissor=function(w,q,ht,ot){w.isVector4?lt.set(w.x,w.y,w.z,w.w):lt.set(w,q,ht,ot),xt.scissor(Z.copy(lt).multiplyScalar(wt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(w){xt.setScissorTest(_t=w)},this.setOpaqueSort=function(w){Vt=w},this.setTransparentSort=function(w){nt=w},this.getClearColor=function(w){return w.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(w=!0,q=!0,ht=!0){let ot=0;if(w){let st=!1;if($!==null){let Bt=$.texture.format;st=g.has(Bt)}if(st){let Bt=$.texture.type,Qt=p.has(Bt),tt=zt.getClearColor(),mt=zt.getClearAlpha(),Rt=tt.r,Wt=tt.g,A=tt.b;Qt?(y[0]=Rt,y[1]=Wt,y[2]=A,y[3]=mt,F.clearBufferuiv(F.COLOR,0,y)):(x[0]=Rt,x[1]=Wt,x[2]=A,x[3]=mt,F.clearBufferiv(F.COLOR,0,x))}else ot|=F.COLOR_BUFFER_BIT}q&&(ot|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(ot|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&F.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),H!==null&&H.dispose(),zt.dispose(),At.dispose(),dt.dispose(),Lt.dispose(),bt.dispose(),C.dispose(),Et.dispose(),et.dispose(),Yt.dispose(),Kt.dispose(),St.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",bs),Dt.removeEventListener("sessionend",In),Pn.stop()};function se(w){w.preventDefault(),ch("WebGLRenderer: Context Lost."),W=!0}function ae(){ch("WebGLRenderer: Context Restored."),W=!1;let w=ie.autoReset,q=Ot.enabled,ht=Ot.autoUpdate,ot=Ot.needsUpdate,st=Ot.type;de(),ie.autoReset=w,Ot.enabled=q,Ot.autoUpdate=ht,Ot.needsUpdate=ot,Ot.type=st}function jt(w){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ee(w){let q=w.target;q.removeEventListener("dispose",Ee),ke(q)}function ke(w){un(w),bt.remove(w)}function un(w){let q=bt.get(w).programs;q!==void 0&&(q.forEach(function(ht){St.releaseProgram(ht)}),(w.isShaderMaterial||w.isNodeMaterial)&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,ht,ot,st,Bt){q===null&&(q=ge);let Qt=st.isMesh&&st.matrixWorld.determinantAffine()<0,tt=Gt(w,q,ht,ot,st);xt.setMaterial(ot,Qt);let mt=ht.index,Rt=1;if(ot.wireframe===!0){if(mt=et.getWireframeAttribute(ht),mt===void 0)return;Rt=2}let Wt=ht.drawRange,A=ht.attributes.position,L=Wt.start*Rt,K=(Wt.start+Wt.count)*Rt;Bt!==null&&(L=Math.max(L,Bt.start*Rt),K=Math.min(K,(Bt.start+Bt.count)*Rt)),mt!==null?(L=Math.max(L,0),K=Math.min(K,mt.count)):A!=null&&(L=Math.max(L,0),K=Math.min(K,A.count));let ct=K-L;if(ct<0||ct===1/0)return;Yt.setup(st,ot,tt,ht,mt);let vt,Tt=gt;if(mt!==null&&(vt=b.get(mt),Tt=Pt,Tt.setIndex(vt)),st.isMesh)ot.wireframe===!0?(xt.setLineWidth(ot.wireframeLinewidth*wt()),Tt.setMode(F.LINES)):Tt.setMode(F.TRIANGLES);else if(st.isLine){let Ut=ot.linewidth;Ut===void 0&&(Ut=1),xt.setLineWidth(Ut*wt()),st.isLineSegments?Tt.setMode(F.LINES):st.isLineLoop?Tt.setMode(F.LINE_LOOP):Tt.setMode(F.LINE_STRIP)}else st.isPoints?Tt.setMode(F.POINTS):st.isSprite&&Tt.setMode(F.TRIANGLES);if(st.isBatchedMesh)if(It.get("WEBGL_multi_draw"))Tt.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let Ut=st._multiDrawStarts,Ct=st._multiDrawCounts,te=st._multiDrawCount,Zt=mt?b.get(mt).bytesPerElement:1,ee=bt.get(ot).currentProgram.getUniforms();for(let oe=0;oe<te;oe++)ee.setValue(F,"_gl_DrawID",oe),Tt.render(Ut[oe]/Zt,Ct[oe])}else if(st.isInstancedMesh)Tt.renderInstances(L,ct,st.count);else if(ht.isInstancedBufferGeometry){let Ut=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Ct=Math.min(ht.instanceCount,Ut);Tt.renderInstances(L,ct,Ct)}else Tt.render(L,ct)};function es(w,q,ht,ot){U!==null&&w.isNodeMaterial&&U.setObject(ot,w),Jt===!0&&ft.setState(w,ht,!1),w.transparent===!0&&w.side===We&&w.forceSinglePass===!1?(w.side=on,w.needsUpdate=!0,pi(w,q,ot),w.side=ys,w.needsUpdate=!0,pi(w,q,ot),w.side=We):pi(w,q,ot)}this.compile=function(w,q,ht=null){ht===null&&(ht=w),U!==null&&U.renderStart(w,q,ht),v=dt.get(ht),v.init(q),E.push(v),ht.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(v.pushLight(st),st.castShadow&&v.pushShadow(st))}),w!==ht&&w.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(v.pushLight(st),st.castShadow&&v.pushShadow(st))}),v.setupLights(),U!==null&&U.updateLights(v.state.lightsArray),fe=this.localClippingEnabled,Jt=ft.init(this.clippingPlanes,fe),Jt===!0&&ft.setGlobalState(this.clippingPlanes,q),U!==null&&Ot.render(v.state.shadowsArray,ht,q);let ot=new Set;return w.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Bt=st.material;if(Bt)if(Array.isArray(Bt))for(let Qt=0;Qt<Bt.length;Qt++){let tt=Bt[Qt];es(tt,ht,q,st),ot.add(tt)}else es(Bt,ht,q,st),ot.add(Bt)}),v=E.pop(),U!==null&&U.renderEnd(),ot},this.compileAsync=function(w,q,ht=null){let ot=this.compile(w,q,ht);return new Promise(st=>{function Bt(){if(ot.forEach(function(Qt){let mt=bt.get(Qt).currentProgram;(mt===void 0||mt.isReady())&&ot.delete(Qt)}),ot.size===0){st(w);return}setTimeout(Bt,10)}It.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let ns=null;function Xs(w){ns&&ns(w)}function bs(){Pn.stop()}function In(){Pn.start()}let Pn=new Xf;Pn.setAnimationLoop(Xs),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(w){ns=w,Dt.setAnimationLoop(w),w===null?Pn.stop():Pn.start()},Dt.addEventListener("sessionstart",bs),Dt.addEventListener("sessionend",In),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;U!==null&&U.renderStart(w,q);let ht=Dt.enabled===!0&&Dt.isPresenting===!0,ot=H!==null&&($===null||ht)&&H.begin(P,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(q),q=Dt.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,q,$),v=dt.get(w,E.length),v.init(q),v.state.textureUnits=Lt.getTextureUnits(),E.push(v),ce.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?qt.setFromArrayCamera(q):Mt.setFromProjectionMatrix(ce,jn,q.reversedDepth),fe=this.localClippingEnabled,Jt=ft.init(this.clippingPlanes,fe),T=At.get(w,_.length),T.init(),_.push(T),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let Qt=P.xr.getDepthSensingMesh();Qt!==null&&is(Qt,q,-1/0,P.sortObjects)}is(w,q,0,P.sortObjects),T.finish(),U!==null&&U.updateLights(v.state.lightsArray),P.sortObjects===!0&&T.sort(Vt,nt),we=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,we&&zt.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Jt===!0&&ft.beginShadows();let st=v.state.shadowsArray;if(Ot.render(st,w,q),Jt===!0&&ft.endShadows(),(ot&&H.hasRenderPass())===!1){let Qt=T.opaque,tt=T.transmissive;if(v.setupLights(),q.isArrayCamera){let mt=q.cameras;if(tt.length>0)for(let Rt=0,Wt=mt.length;Rt<Wt;Rt++){let A=mt[Rt];di(Qt,tt,w,A)}we&&zt.render(w);for(let Rt=0,Wt=mt.length;Rt<Wt;Rt++){let A=mt[Rt];ss(T,w,A,A.viewport)}}else tt.length>0&&di(Qt,tt,w,q),we&&zt.render(w),ss(T,w,q)}$!==null&&R===0&&(Lt.updateMultisampleRenderTarget($),Lt.updateRenderTargetMipmap($)),ot&&H.end(P),w.isScene===!0&&w.onAfterRender(P,w,q),Yt.resetDefaultState(),D=-1,B=null,E.pop(),E.length>0?(v=E[E.length-1],Lt.setTextureUnits(v.state.textureUnits),Jt===!0&&ft.setGlobalState(P.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,U!==null&&U.renderEnd()};function is(w,q,ht,ot){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)ht=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){let Qt=q.isArrayCamera?qt:Mt;if(!w.frustumCulled||w.intersectsFrustum(Qt)){ot&&be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ce);let tt=Et.update(w),mt=w.material;mt.visible&&T.push(w,tt,mt,ht,be.z,null,q)}}else if(w.isMesh||w.isLine||w.isPoints){let Qt=q.isArrayCamera?qt:Mt;if(!w.frustumCulled||w.intersectsFrustum(Qt)){let tt=Et.update(w),mt=w.material;if(ot&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),be.copy(w.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),be.copy(tt.boundingSphere.center)),be.applyMatrix4(w.matrixWorld).applyMatrix4(ce)),Array.isArray(mt)){let Rt=tt.groups;for(let Wt=0,A=Rt.length;Wt<A;Wt++){let L=Rt[Wt],K=mt[L.materialIndex];K&&K.visible&&T.push(w,tt,K,ht,be.z,L,q)}}else mt.visible&&T.push(w,tt,mt,ht,be.z,null,q)}}}let Bt=w.children;for(let Qt=0,tt=Bt.length;Qt<tt;Qt++)is(Bt[Qt],q,ht,ot)}function ss(w,q,ht,ot){let{opaque:st,transmissive:Bt,transparent:Qt}=w;v.setupLightsView(ht),Jt===!0&&ft.setGlobalState(P.clippingPlanes,ht),ot&&xt.viewport(Y.copy(ot)),st.length>0&&zn(st,q,ht),Bt.length>0&&zn(Bt,q,ht),Qt.length>0&&zn(Qt,q,ht),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function di(w,q,ht,ot){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[ot.id]===void 0){let L=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[ot.id]=new Xn(1,1,{generateMipmaps:!0,type:L?hi:Ln,minFilter:Fs,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let Bt=v.state.transmissionRenderTarget[ot.id],Qt=ot.viewport||Y;Bt.setSize(Qt.z*P.transmissionResolutionScale,Qt.w*P.transmissionResolutionScale);let tt=P.getRenderTarget(),mt=P.getActiveCubeFace(),Rt=P.getActiveMipmapLevel();P.setRenderTarget(Bt),P.getClearColor(k),Q=P.getClearAlpha(),Q<1&&P.setClearColor(16777215,.5),P.clear(),we&&zt.render(ht);let Wt=P.toneMapping;P.toneMapping=Ci;let A=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),v.setupLightsView(ot),Jt===!0&&ft.setGlobalState(P.clippingPlanes,ot),zn(w,ht,ot),Lt.updateMultisampleRenderTarget(Bt),Lt.updateRenderTargetMipmap(Bt),It.has("WEBGL_multisampled_render_to_texture")===!1){let L=!1;for(let K=0,ct=q.length;K<ct;K++){let vt=q[K],{object:Tt,geometry:Ut,material:Ct,group:te}=vt;if(Ct.side===We&&Tt.layers.test(ot.layers)){let Zt=Ct.side;Ct.side=on,Ct.needsUpdate=!0,Jn(Tt,ht,ot,Ut,Ct,te),Ct.side=Zt,Ct.needsUpdate=!0,L=!0}}L===!0&&(Lt.updateMultisampleRenderTarget(Bt),Lt.updateRenderTargetMipmap(Bt))}P.setRenderTarget(tt,mt,Rt),P.setClearColor(k,Q),A!==void 0&&(ot.viewport=A),P.toneMapping=Wt}function zn(w,q,ht){let ot=q.isScene===!0?q.overrideMaterial:null;for(let st=0,Bt=w.length;st<Bt;st++){let Qt=w[st],{object:tt,geometry:mt,group:Rt}=Qt,Wt=Qt.material;Wt.allowOverride===!0&&ot!==null&&(Wt=ot),tt.layers.test(ht.layers)&&Jn(tt,q,ht,mt,Wt,Rt)}}function Jn(w,q,ht,ot,st,Bt){U!==null&&st.isNodeMaterial&&U.setObject(w,st),w.onBeforeRender(P,q,ht,ot,st,Bt),w.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),st.onBeforeRender(P,q,ht,ot,w,Bt),st.transparent===!0&&st.side===We&&st.forceSinglePass===!1?(st.side=on,st.needsUpdate=!0,P.renderBufferDirect(ht,q,ot,st,w,Bt),st.side=ys,st.needsUpdate=!0,P.renderBufferDirect(ht,q,ot,st,w,Bt),st.side=We):P.renderBufferDirect(ht,q,ot,st,w,Bt),w.onAfterRender(P,q,ht,ot,st,Bt)}function Ui(w){let q=0;for(let ht of w)ht.texture!==null&&q++;return q}function pi(w,q,ht){q.isScene!==!0&&(q=ge);let ot=bt.get(w),st=v.state.lights,Bt=v.state.shadowsArray,Qt=st.state.version,tt=St.getParameters(w,st.state,Bt,q,ht,v.state.lightProbeGridArray),mt=St.getProgramCacheKey(tt),Rt=ot.programs;ot.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?q.environment:null,ot.fog=q.fog;let Wt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ot.envMap=C.get(w.envMap||ot.environment,Wt),ot.envMapRotation=ot.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,Rt===void 0&&(w.addEventListener("dispose",Ee),Rt=new Map,ot.programs=Rt,ot.programVariants=new Map);let A=Rt.get(mt);if(A!==void 0){if(ot.currentProgram===A&&ot.lightsStateVersion===Qt)return pt(w,tt),A}else tt.uniforms=St.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,ht,tt),w.onBeforeCompile(tt,P),A=St.acquireProgram(tt,mt),Rt.set(mt,A),ot.uniforms=tt.uniforms;let L=ot.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(L.clippingPlanes=ft.uniform),pt(w,tt),ot.needsLights=ue(w),ot.lightsStateVersion=Qt,ot.needsLights&&(L.ambientLightColor.value=st.state.ambient,L.sunLights.value=st.state.sun,L.sunLightShadows.value=st.state.sunShadow,L.directionalLights.value=st.state.directional,L.directionalLightShadows.value=st.state.directionalShadow,L.spotLights.value=st.state.spot,L.spotLightShadows.value=st.state.spotShadow,L.rectAreaLights.value=st.state.rectArea,L.ltc_1.value=st.state.rectAreaLTC1,L.ltc_2.value=st.state.rectAreaLTC2,L.pointLights.value=st.state.point,L.pointLightShadows.value=st.state.pointShadow,L.hemisphereLights.value=st.state.hemi,L.sunShadowMatrix.value=st.state.sunShadowMatrix,L.sunShadowCascade.value=st.state.sunShadowCascade,L.directionalShadowMatrix.value=st.state.directionalShadowMatrix,L.spotLightMatrix.value=st.state.spotLightMatrix,L.spotLightMap.value=st.state.spotLightMap,L.pointShadowMatrix.value=st.state.pointShadowMatrix),ot.numLightProbeGrids=Ui(v.state.lightProbeGridArray),ot.currentProgram=A,ot.uniformsList=null,A}function O(w,q,ht,ot,st){let Bt=bt.get(w),Qt=Bt.currentProgram.id+","+ot+","+st,tt=Bt.programVariants.get(Qt);return tt===void 0?(tt=pi(w,q,ht),Bt.programVariants.set(Qt,tt)):(Bt.currentProgram=tt,Bt.uniformsList=null,Bt.outputColorSpace=ot,Bt.toneMapping=st),tt}function it(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=Tr.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function pt(w,q){let ht=bt.get(w);ht.outputColorSpace=q.outputColorSpace,ht.batching=q.batching,ht.batchingColor=q.batchingColor,ht.instancing=q.instancing,ht.instancingColor=q.instancingColor,ht.instancingMorph=q.instancingMorph,ht.skinning=q.skinning,ht.morphTargets=q.morphTargets,ht.morphNormals=q.morphNormals,ht.morphColors=q.morphColors,ht.morphTargetsCount=q.morphTargetsCount,ht.numClippingPlanes=q.numClippingPlanes,ht.numIntersection=q.numClipIntersection,ht.vertexAlphas=q.vertexAlphas,ht.vertexTangents=q.vertexTangents,ht.toneMapping=q.toneMapping}function Gt(w,q,ht,ot,st){q.isScene!==!0&&(q=ge),Lt.resetTextureUnits();let Bt=q.fog,Qt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?q.environment:null,tt=$===null?P.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Le.workingColorSpace,mt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,Rt=C.get(ot.envMap||Qt,mt),Wt=ot.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,A=!!ht.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),L=!!ht.morphAttributes.position,K=!!ht.morphAttributes.normal,ct=!!ht.morphAttributes.color,vt=Ci;ot.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(vt=P.toneMapping);let Tt=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Ut=Tt!==void 0?Tt.length:0,Ct=bt.get(ot),te=v.state.lights;if(Jt===!0&&(fe===!0||w!==B)){let ze=w===B&&ot.id===D;ft.setState(ot,w,ze)}let Zt=!1,ee=!1;ot.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==te.state.version||st.isBatchedMesh&&Ct.batching===!1||!st.isBatchedMesh&&Ct.batching===!0||st.isBatchedMesh&&Ct.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Ct.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Ct.instancing===!1||!st.isInstancedMesh&&Ct.instancing===!0||st.isSkinnedMesh&&Ct.skinning===!1||!st.isSkinnedMesh&&Ct.skinning===!0||st.isInstancedMesh&&Ct.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Ct.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Ct.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Ct.instancingMorph===!1&&st.morphTexture!==null||Ct.envMap!==Rt||ot.fog===!0&&Ct.fog!==Bt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==ft.numPlanes||Ct.numIntersection!==ft.numIntersection)||Ct.vertexAlphas!==Wt||Ct.vertexTangents!==A||Ct.morphTargets!==L||Ct.morphNormals!==K||Ct.morphColors!==ct||Ct.morphTargetsCount!==Ut||Ct.numLightProbeGrids!==Ui(v.state.lightProbeGridArray)?Zt=!0:(Ct.outputColorSpace!==tt||Ct.toneMapping!==vt)&&(ee=!0):(Zt=!0,Ct.__version=ot.version);let oe=Ct.currentProgram;(Zt===!0||ee===!0)&&(oe=ee===!0?O(ot,q,st,tt,vt):pi(ot,q,st),U&&ot.isNodeMaterial&&U.onUpdateProgram(ot,oe,Ct));let Ne=!1,qe=!1,fn=!1,Ae=oe.getUniforms(),Ze=Ct.uniforms;if(xt.useProgram(oe.program)&&(Ne=!0,qe=!0,fn=!0),ot.id!==D&&(D=ot.id,qe=!0),Ne||B!==w){xt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ae.setValue(F,"projectionMatrix",w.projectionMatrix),Ae.setValue(F,"viewMatrix",w.matrixWorldInverse);let Ke=Ae.map.cameraPosition;Ke!==void 0&&Ke.setValue(F,Me.setFromMatrixPosition(w.matrixWorld)),Ft.logarithmicDepthBuffer&&Ae.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ae.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),B!==w&&(B=w,qe=!0,fn=!0)}if(Ct.needsLights&&(te.state.sunShadowMap.length>0&&Ae.setValue(F,"sunShadowMap",te.state.sunShadowMap,Lt),te.state.directionalShadowMap.length>0&&Ae.setValue(F,"directionalShadowMap",te.state.directionalShadowMap,Lt),te.state.spotShadowMap.length>0&&Ae.setValue(F,"spotShadowMap",te.state.spotShadowMap,Lt),te.state.pointShadowMap.length>0&&Ae.setValue(F,"pointShadowMap",te.state.pointShadowMap,Lt)),st.isSkinnedMesh){Ae.setOptional(F,st,"bindMatrix"),Ae.setOptional(F,st,"bindMatrixInverse");let ze=st.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Ae.setValue(F,"boneTexture",ze.boneTexture,Lt))}st.isBatchedMesh&&(Ae.setOptional(F,st,"batchingTexture"),Ae.setValue(F,"batchingTexture",st._matricesTexture,Lt),Ae.setOptional(F,st,"batchingIdTexture"),Ae.setValue(F,"batchingIdTexture",st._indirectTexture,Lt),Ae.setOptional(F,st,"batchingColorTexture"),st._colorsTexture!==null&&Ae.setValue(F,"batchingColorTexture",st._colorsTexture,Lt));let wn=ht.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&G.update(st,ht,oe),(qe||Ct.receiveShadow!==st.receiveShadow)&&(Ct.receiveShadow=st.receiveShadow,Ae.setValue(F,"receiveShadow",st.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&q.environment!==null&&(Ze.envMapIntensity.value=q.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=K1()),qe){if(Ae.setValue(F,"toneMappingExposure",P.toneMappingExposure),Ct.needsLights&&Xt(Ze,fn),Bt&&ot.fog===!0&&Nt.refreshFogUniforms(Ze,Bt),Nt.refreshMaterialUniforms(Ze,ot,rt,ut,v.state.transmissionRenderTarget[w.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let ze=S,Ke=0;for(let mi of v.state.lightProbeGridArray)mi.texture!==null&&(ze.textures[Ke]=mi.texture,ze.min[Ke]=mi.boundingBox.min,ze.max[Ke]=mi.boundingBox.max,ze.resolution[Ke]=mi.resolution,ze.intensity[Ke]=mi.intensity,Ke++);for(let mi in ze)ze[mi].length=Ke;Ze.probesSH.value=ze.textures,Ze.probesMin.value=ze.min,Ze.probesMax.value=ze.max,Ze.probesResolution.value=ze.resolution,Ze.probesIntensity.value=ze.intensity}Tr.upload(F,it(Ct),Ze,Lt)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Tr.upload(F,it(Ct),Ze,Lt),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ae.setValue(F,"center",st.center),Ae.setValue(F,"modelViewMatrix",st.modelViewMatrix),Ae.setValue(F,"normalMatrix",st.normalMatrix),Ae.setValue(F,"modelMatrix",st.matrixWorld),ot.uniformsGroups!==void 0){let ze=ot.uniformsGroups;for(let Ke=0,mi=ze.length;Ke<mi;Ke++){let Wh=ze[Ke];Kt.update(Wh,oe),Kt.bind(Wh,oe)}}return oe}function Xt(w,q){w.ambientLightColor.needsUpdate=q,w.sunLights.needsUpdate=q,w.sunLightShadows.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function ue(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,q,ht){let ot=bt.get(w);ot.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),bt.get(w.texture).__webglTexture=q,bt.get(w.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ht,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,q){let ht=bt.get(w);ht.__webglFramebuffer=q,ht.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,ht=0){$=w,N=q,R=ht;let ot=null,st=!1,Bt=!1;if(w){let tt=bt.get(w);if(tt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(F.FRAMEBUFFER,tt.__webglFramebuffer),Y.copy(w.viewport),Z.copy(w.scissor),j=w.scissorTest,xt.viewport(Y),xt.scissor(Z),xt.setScissorTest(j),D=-1;return}else if(tt.__webglFramebuffer===void 0)Lt.setupRenderTarget(w);else if(tt.__hasExternalTextures)Lt.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Wt=w.depthTexture;if(tt.__boundDepthTexture!==Wt){if(Wt!==null&&bt.has(Wt)&&(w.width!==Wt.image.width||w.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(w)}}let mt=w.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(Bt=!0);let Rt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Rt[q])?ot=Rt[q][ht]:ot=Rt[q],st=!0):w.samples>0&&Lt.useMultisampledRTT(w)===!1?ot=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Rt)?ot=Rt[ht]:ot=Rt,Y.copy(w.viewport),Z.copy(w.scissor),j=w.scissorTest}else Y.copy(X).multiplyScalar(rt).round(),Z.copy(lt).multiplyScalar(rt).round(),j=_t;if(ht!==0&&(ot=I),xt.bindFramebuffer(F.FRAMEBUFFER,ot)&&xt.drawBuffers(w,ot),xt.viewport(Y),xt.scissor(Z),xt.setScissorTest(j),st){let tt=bt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,tt.__webglTexture,ht)}else if(Bt){let tt=q;for(let mt=0;mt<w.textures.length;mt++){let Rt=bt.get(w.textures[mt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+mt,Rt.__webglTexture,ht,tt)}}else if(w!==null&&ht!==0){let tt=bt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,tt.__webglTexture,ht)}D=-1};function Te(w){let q=bt.get(w);return(q.__readFormat!==w.format||q.__readType!==w.type)&&(q.__readFormat=w.format,q.__readType=w.type,q.__formatReadable=Ft.textureFormatReadable(w.format),q.__typeReadable=Ft.textureTypeReadable(w.type)),q}this.readRenderTargetPixels=function(w,q,ht,ot,st,Bt,Qt,tt=0){if(!(w&&w.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Qt!==void 0&&(mt=mt[Qt]),Array.isArray(mt)&&(mt=mt[0]),mt){let Rt=xt.getBoundFramebuffer(F.READ_FRAMEBUFFER);xt.bindFramebuffer(F.READ_FRAMEBUFFER,mt);try{let Wt=w.textures[tt],A=Wt.format,L=Wt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+tt);let K=Te(Wt);if(K.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(K.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-ot&&ht>=0&&ht<=w.height-st&&F.readPixels(q,ht,ot,st,kt.convert(A),kt.convert(L),Bt)}finally{xt.bindFramebuffer(F.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(w,q,ht,ot,st,Bt,Qt,tt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Qt!==void 0&&(mt=mt[Qt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(q>=0&&q<=w.width-ot&&ht>=0&&ht<=w.height-st){let Rt=xt.getBoundFramebuffer(F.READ_FRAMEBUFFER);xt.bindFramebuffer(F.READ_FRAMEBUFFER,mt);let Wt=w.textures[tt],A=Wt.format,L=Wt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+tt);let K=Te(Wt);if(K.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(K.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.bufferData(F.PIXEL_PACK_BUFFER,Bt.byteLength,F.STREAM_READ),F.readPixels(q,ht,ot,st,kt.convert(A),kt.convert(L),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(F.READ_FRAMEBUFFER,Rt);let vt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ff(F,vt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Bt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ct),F.deleteSync(vt),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,q=null,ht=0){let ot=Math.pow(2,-ht),st=Math.floor(w.image.width*ot),Bt=Math.floor(w.image.height*ot),Qt=q!==null?q.x:0,tt=q!==null?q.y:0;Lt.setTexture2D(w,0),xt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,ht,0,0,Qt,tt,st,Bt),xt.unbindTexture()},this.copyTextureToTexture=function(w,q,ht=null,ot=null,st=0,Bt=0){let Qt,tt,mt,Rt,Wt,A,L,K,ct,vt=w.isCompressedTexture?w.mipmaps[Bt]:w.image;if(ht!==null)Qt=ht.max.x-ht.min.x,tt=ht.max.y-ht.min.y,mt=ht.isBox3?ht.max.z-ht.min.z:1,Rt=ht.min.x,Wt=ht.min.y,A=ht.isBox3?ht.min.z:0;else{let Ae=Math.pow(2,-st);Qt=Math.floor(w.width*Ae),tt=Math.floor(w.height*Ae),w.isDataArrayTexture?mt=vt.depth:w.isData3DTexture?mt=Math.floor(vt.depth*Ae):mt=1,Rt=0,Wt=0,A=0}ot!==null?(L=ot.x,K=ot.y,ct=ot.z):(L=0,K=0,ct=0);let Tt=kt.convert(q.format),Ut=kt.convert(q.type),Ct;q.isData3DTexture?(Lt.setTexture3D(q,0),Ct=F.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Lt.setTexture2DArray(q,0),Ct=F.TEXTURE_2D_ARRAY):(Lt.setTexture2D(q,0),Ct=F.TEXTURE_2D),xt.activeTexture(F.TEXTURE0),xt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,q.flipY),xt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),xt.pixelStorei(F.UNPACK_ALIGNMENT,q.unpackAlignment);let te=xt.getParameter(F.UNPACK_ROW_LENGTH),Zt=xt.getParameter(F.UNPACK_IMAGE_HEIGHT),ee=xt.getParameter(F.UNPACK_SKIP_PIXELS),oe=xt.getParameter(F.UNPACK_SKIP_ROWS),Ne=xt.getParameter(F.UNPACK_SKIP_IMAGES);xt.pixelStorei(F.UNPACK_ROW_LENGTH,vt.width),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt.height),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,Rt),xt.pixelStorei(F.UNPACK_SKIP_ROWS,Wt),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,A);let qe=w.isDataArrayTexture||w.isData3DTexture,fn=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){let Ae=bt.get(w),Ze=bt.get(q),wn=bt.get(Ae.__renderTarget),ze=bt.get(Ze.__renderTarget);xt.bindFramebuffer(F.READ_FRAMEBUFFER,wn.__webglFramebuffer),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ke=0;Ke<mt;Ke++)qe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,st,A+Ke),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(q).__webglTexture,Bt,ct+Ke)),F.blitFramebuffer(Rt,Wt,Rt+Qt,Wt+tt,L,K,L+Qt,K+tt,F.DEPTH_BUFFER_BIT,F.NEAREST);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(st!==0||w.isRenderTargetTexture||bt.has(w)){let Ae=bt.get(w),Ze=bt.get(q);xt.bindFramebuffer(F.READ_FRAMEBUFFER,z),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let wn=0;wn<mt;wn++)qe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.__webglTexture,st,A+wn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,st),fn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.__webglTexture,Bt,ct+wn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ze.__webglTexture,Bt),st!==0?F.blitFramebuffer(Rt,Wt,Rt+Qt,Wt+tt,L,K,L+Qt,K+tt,F.COLOR_BUFFER_BIT,F.NEAREST):fn?F.copyTexSubImage3D(Ct,Bt,L,K,ct+wn,Rt,Wt,Qt,tt):F.copyTexSubImage2D(Ct,Bt,L,K,Rt,Wt,Qt,tt);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else fn?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ct,Bt,L,K,ct,Qt,tt,mt,Tt,Ut,vt.data):q.isCompressedArrayTexture?F.compressedTexSubImage3D(Ct,Bt,L,K,ct,vt.width,vt.height,mt,Tt,vt.data):F.texSubImage3D(Ct,Bt,L,K,ct,Qt,tt,mt,Tt,Ut,vt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Bt,L,K,Qt,tt,Tt,Ut,vt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Bt,L,K,vt.width,vt.height,Tt,vt.data):F.texSubImage2D(F.TEXTURE_2D,Bt,L,K,Qt,tt,Tt,Ut,vt);xt.pixelStorei(F.UNPACK_ROW_LENGTH,te),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Zt),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,ee),xt.pixelStorei(F.UNPACK_SKIP_ROWS,oe),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,Ne),Bt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&F.generateMipmap(Ct),xt.unbindTexture()},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&Lt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Lt.setTextureCube(w,0):w.isData3DTexture?Lt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Lt.setTexture2DArray(w,0):Lt.setTexture2D(w,0),xt.unbindTexture()},this.resetState=function(){N=0,R=0,$=null,xt.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var nd={type:"change"},Ch={type:"start"},sd={type:"end"},Jl=new us,id=new Vn,j1=Math.cos(70*Vl.DEG2RAD),hn=new J,Dn=2*Math.PI,Ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rh=1e-6,Kl=class extends Aa{constructor(t,e=null){super(t,e),this.state=Ue.NONE,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:xs.ROTATE,TWO:xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Wn,this._lastTargetPosition=new J,this._quat=new Wn().setFromUnitVectors(t.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new br,this._sphericalDelta=new br,this._scale=1,this._panOffset=new J,this._rotateStart=new $t,this._rotateEnd=new $t,this._rotateDelta=new $t,this._panStart=new $t,this._panEnd=new $t,this._panDelta=new $t,this._dollyStart=new $t,this._dollyEnd=new $t,this._dollyDelta=new $t,this._dollyDirection=new J,this._mouse=new $t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=tx.bind(this),this._onPointerDown=Q1.bind(this),this._onPointerUp=ex.bind(this),this._onContextMenu=lx.bind(this),this._onMouseWheel=sx.bind(this),this._onKeyDown=rx.bind(this),this._onTouchStart=ax.bind(this),this._onTouchMove=ox.bind(this),this._onMouseDown=nx.bind(this),this._onMouseMove=ix.bind(this),this._interceptControlDown=cx.bind(this),this._interceptControlUp=hx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ue.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(nd),this.update(),this.state=Ue.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;hn.copy(e).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===Ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Dn:n>Math.PI&&(n-=Dn),s<-Math.PI?s+=Dn:s>Math.PI&&(s-=Dn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),e.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=hn.length();a=this._clampDistance(l*this._scale);let o=l-a;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){let l=new J(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;let h=new J(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(l),this.object.updateMatrixWorld(),a=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Jl.origin.copy(this.object.position),Jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jl.direction))<j1?this.object.lookAt(this.target):(id.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jl.intersectPlane(id,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rh||this._lastTargetPosition.distanceToSquared(this.target)>Rh?(this.dispatchEvent(nd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Dn/60*this.autoRotateSpeed*t:Dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){hn.setFromMatrixColumn(e,0),hn.multiplyScalar(-t),this._panOffset.add(hn)}_panUp(t,e){this.screenSpacePanning===!0?hn.setFromMatrixColumn(e,1):(hn.setFromMatrixColumn(e,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(t),this._panOffset.add(hn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;hn.copy(s).sub(this.target);let r=hn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new $t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Q1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function tx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ex(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sd),this.state=Ue.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function nx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ue.DOLLY;break;case _s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}break;case _s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(Ch)}function ix(i){switch(this.state){case Ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function sx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ue.NONE||(i.preventDefault(),this.dispatchEvent(Ch),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(sd))}function rx(i){this.enabled!==!1&&this._handleKeyDown(i)}function ax(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case xs.ROTATE:if(this.enableRotate===!1){this.state=Ue.NONE;break}this._handleTouchStartRotate(i),this.state=Ue.TOUCH_ROTATE;break;case xs.PAN:if(this.enablePan===!1){this.state=Ue.NONE;break}this._handleTouchStartPan(i),this.state=Ue.TOUCH_PAN;break;default:this.state=Ue.NONE}break;case 2:switch(this.touches.TWO){case xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ue.TOUCH_DOLLY_PAN;break;case xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ue.TOUCH_DOLLY_ROTATE;break;default:this.state=Ue.NONE}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(Ch)}function ox(i){switch(this._trackPointer(i),this.state){case Ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ue.NONE}}function lx(i){this.enabled!==!1&&i.preventDefault()}function cx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new He;o.morphTargetsRelative=l;let h=0;for(let c=0;c<i.length;++c){let m=i[c],u=0,d=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in m.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(m.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in m.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(m.morphAttributes[f]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=m.index.count;else if(m.attributes.position!==void 0)f=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;o.addGroup(h,f,c),h+=f}}if(e){let c=0,m=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let f=0;f<d.count;++f)m.push(d.getX(f)+c);c+=i[u].attributes.position.count}o.setIndex(m)}for(let c in r){let m=rd(r[c]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;o.setAttribute(c,m)}for(let c in a){let m=a[c][0].length;if(m!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[c]=[];for(let u=0;u<m;++u){let d=[];for(let M=0;M<a[c].length;++M)d.push(a[c][M][u]);let f=rd(d);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;o.morphAttributes[c].push(f)}}}return o}function rd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=c.isInterleavedBufferAttribute?Rn:c.gpuType;if(s===-1&&(s=m),s!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),l=new Hn(a,e,n),o=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let m=o/e;for(let u=0,d=c.count;u<d;u++)for(let f=0;f<e;f++){let M=c.getComponent(u,f);l.setComponent(u+m,f,M)}}else a.set(c.array,o);o+=c.count*e}return s!==void 0&&(l.gpuType=s),l}var ux=new Float64Array(1),IM=new Int32Array(ux.buffer);var fi=i=>{let t=new he(i);return[t.r,t.g,t.b]};function ad(i,t,e,n,s){let r=new t,a=new t,l=[],o=[],h=s?10:18,c=Object.fromEntries(Object.entries({wood:"#b9793f",deck:"#d8b98c",white:"#ffffff",stone:"#e9dfcb",green:"#3f9a4e",blue:"#2f74c4",navy:"#1f5aa5",red:"#d2493a",org:"#f08a2c",yel:"#ffc930",pink:"#f58fae",grass:"#6cc04a",grass2:"#58ad3c",pur:"#8d6bd0",sky:"#4fc3ea",hedge:"#3d7a35",gold:"#d9a441",dark:"#5a4a3f",rub:"#f2b25a",mint:"#6fd0b4"}).map(([x,S])=>[x,fi(S)])),m=fi("#29c3e6"),u=fi("#8deaf2"),d=fi("#3fb8c4");i.forEach(([x,S,T,v,_,E,H],P)=>{let W=E*Math.PI/180,U=Math.cos(W),I=Math.sin(W),z=(nt,X)=>[S-e+nt*U-X*I,T-n+nt*I+X*U],V=(nt,X,lt,_t)=>{let Mt=X.reduce((qt,Jt)=>[qt[0]+Jt[0]/X.length,qt[1]+Jt[1]/X.length],[0,0]);X.forEach((qt,Jt)=>nt.cap([Mt,qt,X[(Jt+1)%X.length]],lt,_t))},N=(nt,X,lt,_t)=>[z(nt-lt/2,X-_t/2),z(nt+lt/2,X-_t/2),z(nt+lt/2,X+_t/2),z(nt-lt/2,X+_t/2)],R=(nt,X,lt,_t,Mt,qt,Jt,fe)=>{let ce=N(nt,X,lt,_t);r.ring(ce,Mt,qt,Jt),r.cap(ce,qt,fe||Jt)},$=(nt,X,lt,_t,Mt,qt)=>r.cap(N(nt,X,lt,_t),Mt,qt),D=(nt,X,lt,_t=lt,Mt=h)=>Array.from({length:Mt},(qt,Jt)=>z(nt+Math.cos(Jt/Mt*6.283)*lt,X+Math.sin(Jt/Mt*6.283)*_t)),B=(nt,X,lt,_t,Mt,qt,Jt)=>r.cap(D(nt,X,lt,qt,Jt),_t,Mt),Y=(nt,X,lt,_t,Mt,qt,Jt,fe=6)=>{let ce=D(nt,X,lt,lt,fe);r.ring(ce,_t,Mt,qt),r.cap(ce,Mt,Jt||qt)},Z=(nt,X,lt,_t,Mt,qt,Jt=6)=>{let fe=D(nt,X,lt,lt,Jt),ce=z(nt,X);fe.forEach((Me,be)=>{let ge=fe[(be+1)%Jt],we=r.p.length/3,wt=(Me[0]+ge[0])/2-ce[0],F=(Me[1]+ge[1])/2-ce[1],Ht=Math.hypot(wt,F),It=be%2?1:.88;r.p.push(Me[0],_t,Me[1],ge[0],_t,ge[1],ce[0],Mt,ce[1]);for(let Ft=0;Ft<3;Ft++)r.n.push(wt/Ht*.6,.8,F/Ht*.6),r.c.push(...qt.map(xt=>xt*It)),r.u.push(0,0);r.i.push(we,we+2,we+1)})},j=(nt,X,lt)=>{Z(nt,X,1.05,1.5,2.2,lt,6),R(nt,X,.14,.14,.3,1.6,c.white)},k=(nt,X)=>R(nt,X,.6,1.5,.4,.75,c.white),Q=(nt,X,lt,_t)=>R(nt,X,.22,.22,0,lt,_t),at=(nt,X,lt,_t,Mt,qt,Jt=.24)=>{$(nt,X-_t/2,lt,Jt,Mt,qt),$(nt,X+_t/2,lt,Jt,Mt,qt),$(nt-lt/2,X,Jt,_t,Mt,qt),$(nt+lt/2,X,Jt,_t,Mt,qt)},ut=(nt,X,lt)=>{for(let _t of[-1,1])R(0,_t*X/2,nt,.12,.2,.95,lt),R(_t*nt/2,0,.12,X,.2,.95,lt)},rt=(nt,X,lt)=>{let _t=s?16:28;return Array.from({length:_t},(Mt,qt)=>{let Jt=qt/_t*6.283,fe=1+.16*Math.sin(2*Jt+P)+.09*Math.sin(3*Jt+P*2);return z(Math.cos(Jt)*nt/2*fe*lt,Math.sin(Jt)*X/2*fe*lt)})},Vt=(nt,X)=>{let lt=nt?_t=>D(0,0,v/2*_t,_/2*_t,s?16:28):_t=>rt(v,_,_t);r.ring(lt(1.12),0,.42,X),V(r,lt(1.12),.42,X),V(a,lt(.94),.5,m),V(a,lt(.98),.46,u)};if(x==="pool"||x==="poolr"){Vt(x==="poolr",x==="poolr"?c.wood:c.deck);let nt=Math.max(2,Math.min(s?4:7,Math.round((v+_)/5)));for(let X=0;X<nt;X++){let lt=(X+.5)/nt*6.283+P,_t=Math.cos(lt)*v*.58,Mt=Math.sin(lt)*_*.58;j(_t,Mt,X%2?c.white:c.org),v>5&&(k(_t+.9,Mt),l.push([...z(Math.cos(lt+.4)*(v*.58+2),Math.sin(lt+.4)*(_*.58+2)),.62]))}o.push([...z(0,0),1.5])}else if(x==="pond"){Vt(0,c.stone),[[.15,.1],[-.2,-.15]].forEach(([nt,X],lt)=>lt||v>5?Y(nt*v,X*_,.5,.5,.9,c.stone):Z(nt*v,X*_,.5,.5,2.4,c.white,5));for(let nt=0;nt<3;nt++)l.push([...z(Math.cos(nt*2.1+P)*(v/2+1.6),Math.sin(nt*2.1+P)*(_/2+1.6)),.55])}else if(x==="ten"||x==="bad"){let nt=v<_,X=Math.max(v,_),lt=Math.min(v,_),_t=(be,ge,we,wt,F,Ht)=>nt?$(ge,be,wt,we,F,Ht):$(be,ge,we,wt,F,Ht),Mt=x==="ten"?c.green:P%3?c.mint:c.rub,qt=x==="ten"?c.blue:P%3?c.navy:c.red;R(0,0,v,_,0,.3,Mt);let Jt=X*.72,fe=lt*.66;_t(0,0,Jt,fe,.36,qt);let ce=(be,ge,we,wt)=>_t(be,ge,we,wt,.42,c.white),Me=Math.min(.26,lt*.06);ce(0,fe/2,Jt,Me),ce(0,-fe/2,Jt,Me),ce(Jt/2,0,Me,fe),ce(-Jt/2,0,Me,fe),lt>3&&(ce(0,fe*.37,Jt,Me*.8),ce(0,-fe*.37,Jt,Me*.8),ce(Jt*.26,0,Me*.8,fe*.74),ce(-Jt*.26,0,Me*.8,fe*.74),ce(0,0,Jt*.52,Me*.8)),nt?R(0,0,fe*1.08,.12,.3,1.05,c.white):R(0,0,.12,fe*1.08,.3,1.05,c.white),x==="ten"&&!s&&ut(v,_,c.hedge)}else if(x==="bas"){let nt=v<_,X=Math.max(v,_),lt=Math.min(v,_),_t=(qt,Jt)=>nt?[Jt,qt]:[qt,Jt],Mt=(qt,Jt)=>nt?[Jt,qt]:[qt,Jt];R(0,0,v,_,0,.3,c.mint),$(0,0,...Mt(X*.9,lt*.86),.35,c.org),at(0,0,...Mt(X*.86,lt*.8),.42,c.white),$(0,0,...Mt(.22,lt*.8),.42,c.white),B(0,0,lt*.17,.42,c.white,lt*.17,12),B(0,0,lt*.13,.46,c.red,lt*.13,12);for(let qt of[-1,1])$(..._t(qt*X*.35,0),...Mt(X*.16,lt*.32),.4,c.red),R(..._t(qt*X*.44,0),.2,.2,.3,2.3,c.white),R(..._t(qt*X*.42,0),...Mt(.15,1.3),2,2.9,c.white)}else if(x==="foot"){R(0,0,v,_,0,.3,c.grass2);let nt=v<_,X=Math.max(v,_),lt=Math.min(v,_);for(let _t=0;_t<6;_t+=2){let Mt=-X/2+(_t+.5)*X/6;nt?$(0,Mt,v,X/6,.34,c.grass):$(Mt,0,X/6,_,.34,c.grass)}at(0,0,v*.92,_*.9,.4,c.white,.28),nt?$(0,0,v*.92,.28,.4,c.white):$(0,0,.28,_*.9,.4,c.white),B(0,0,lt*.17,.4,c.white,lt*.17,14),B(0,0,lt*.13,.44,c.grass2,lt*.13,14);for(let _t of[-1,1])nt?R(0,_t*X*.46,lt*.3,.3,.3,1.5,c.white):R(_t*X*.46,0,.3,lt*.3,.3,1.5,c.white);s||ut(v,_,c.hedge)}else if(x==="play"){let nt=Math.min(v,_);V(r,rt(v,_,1),.3,c.rub),V(r,rt(v,_,.66),.36,c.sky),B(-v*.24,_*.2,nt*.16,.42,c.pink,nt*.16,8),B(v*.25,-_*.2,nt*.14,.42,c.yel,nt*.14,8);let X=Math.min(1.25,Math.max(.7,nt/7));for(let _t of[-1,1])Y(_t*1.3*X,0,.75*X,.3,2.4*X,_t<0?c.red:c.yel),Z(_t*1.3*X,0,1.05*X,2.4*X,3.7*X,_t<0?c.blue:c.red);R(0,0,2.2*X,.5*X,1.5*X,1.9*X,c.wood);let lt=[z(1.6*X,.6*X),z(1*X,.6*X),z(1*X,3*X),z(1.6*X,3*X)];r.quad([lt[0][0],1.9*X,lt[0][1]],[lt[1][0],1.9*X,lt[1][1]],[lt[2][0],.4,lt[2][1]],[lt[3][0],.4,lt[3][1]],[0,1,0],[0,0,0,0,0,0,0,0],c.sky),nt>5&&(Y(-v*.28,-_*.18,.9,.3,.8,c.pur,c.pink),Z(v*.28,_*.2,.9,.3,1.7,c.mint,6))}else if(x==="splash")V(r,rt(v,_,1),.3,c.rub),V(a,rt(v,_,.8),.42,u),B(v*.15,0,Math.min(v,_)*.2,.5,c.sky,Math.min(v,_)*.2,8),[c.red,c.yel,c.pur].forEach((nt,X)=>{let lt=(X-1)*v*.24,_t=(X%2-.5)*_*.3;Q(lt,_t,2,c.white),Z(lt,_t,1,1.9,2.7,nt,6)});else if(x==="lawn"||x==="gard"){if(V(r,rt(v,_,1),.24,c.stone),V(r,rt(v,_,.88),.3,c.grass),x==="gard")$(0,0,v*.8,.8,.36,c.stone),$(0,0,.8,_*.8,.36,c.stone),B(0,0,Math.min(v,_)*.2,.4,c.stone,void 0,10),[c.pink,c.yel,c.pur,c.red].forEach((nt,X)=>B((X%2?.22:-.22)*v,(X>1?.22:-.22)*_,Math.min(v,_)*.1,.42,nt,void 0,7));else if([c.pink,c.yel].forEach((nt,X)=>B((X?.24:-.24)*v,(X?-.2:.2)*_,Math.min(v,_)*.13,.4,nt,void 0,7)),H.includes("BBQ"))for(let nt=0;nt<6;nt++){let X=(nt%3-1)*v*.24,lt=(nt>2?.2:-.2)*_;R(X,lt,1.5,.8,.3,1,c.wood),nt%2&&j(X,lt,c.white)}}else if(x==="plaza"||x==="clock"||x==="bloom"||x==="gazebo"||x==="light"){let nt=Math.min(v,_)/2;if(B(0,0,nt,.26,c.stone),B(0,0,nt*.8,.32,x==="bloom"?c.pink:x==="clock"?c.sky:c.rub),B(0,0,nt*.62,.38,c.stone),B(0,0,nt*.36,.44,x==="plaza"?u:c.grass),x==="plaza"&&nt>2.4){a.cap(D(0,0,nt*.33,nt*.33,10),.56,m),Z(0,0,.45,.5,2.6,c.white,5);for(let X=0;X<6;X++)R(Math.cos(X*1.047)*nt*.72,Math.sin(X*1.047)*nt*.72,.9,.4,.3,.75,c.wood)}if(x==="gazebo"){for(let X=0;X<4;X++)Q((X%2-.5)*2,((X>>1)-.5)*2,2.2,c.wood);Z(0,0,2.1,2.1,3.7,c.red,6)}if(x==="clock"){R(0,0,2.2,2.2,.4,9,fi("#f3e6cf")),R(0,0,2.7,2.7,9,11.6,fi("#e8d3ae"));for(let X of[-1,1])R(X*1.4,0,.1,1.7,9.5,11.2,c.white),R(0,X*1.4,1.7,.1,9.5,11.2,c.white);Z(0,0,2.2,11.6,15.6,fi("#a5523c"),4),o.push([...z(0,0),11])}if(x==="light"){for(let X=0;X<5;X++)Y(0,0,1.7-X*.16,.4+X*2,2.4+X*2,X%2?c.white:c.red,c.white,10);Y(0,0,1.5,10.4,10.8,c.white,c.white,10),Y(0,0,.8,10.8,12.2,c.yel,c.yel,8),Z(0,0,1.25,12.2,13.7,c.red,8),o.push([...z(0,0),11.6])}if(x==="bloom")for(let X=0;X<5;X++){let lt=X*1.257,_t=Math.cos(lt)*nt*.5,Mt=Math.sin(lt)*nt*.5;Q(_t,Mt,2.6,c.white),Z(_t,Mt,1.2,3.3,2.4,c.pink,7)}}else if(x==="yoga"){Vt(1,c.deck),R(0,0,v*.4,_*.36,.5,.8,c.wood);for(let nt=0;nt<6;nt++){let X=nt*1.047;Q(Math.cos(X)*v*.15,Math.sin(X)*v*.15,2.7,c.white)}Z(0,0,v*.23,2.6,4.6,fi("#f2d9a8"),s?8:12),R(v*.34,0,v*.34,.9,.5,.75,c.wood);for(let nt=0;nt<5;nt++)j(Math.cos(nt*1.26+.6)*v*.58,Math.sin(nt*1.26+.6)*_*.58,nt%2?c.gold:c.white),l.push([...z(Math.cos(nt*1.26)*v*.72,Math.sin(nt*1.26)*_*.72),.62]);o.push([...z(0,0),3])}else if(x==="jap"){Vt(0,fi("#a9b59a"));for(let nt=0;nt<6;nt++){let X=(nt-2.5)*v*.19,lt=.7+1.7*Math.sin((nt+.5)/6*3.14);R(X,0,v*.2,1.5,lt-.35,lt,c.red);for(let _t of[-1,1])R(X,_t*.75,v*.2,.16,lt,lt+.55,c.red)}R(-v*.1,_*.3,1.9,1.9,.5,1.9,fi("#f5e9d6")),Z(-v*.1,_*.3,2,1.9,3.1,c.dark,4);for(let nt=0;nt<7;nt++){let X=nt*.9,lt=Math.cos(X)*v*.66,_t=Math.sin(X)*_*.62;Q(lt,_t,1.5,c.dark),Z(lt,_t,1.35,1.2,2.9,c.pink,7),Z(lt,_t,1,2.1,3.5,fi("#ffb3c8"),7)}o.push([...z(0,0),2])}else if(x==="eiffel"){R(0,0,v,_,0,.3,c.stone),at(0,0,v*.86,_*.8,.36,c.gold,.35),$(0,0,v*.4,_*.5,.36,c.rub);let nt=c.dark,X=_*.3;for(let lt of[-1,1])for(let _t of[-1,1])for(let Mt=0;Mt<4;Mt++)R(lt*X*(.5-Mt*.1),_t*X*(.5-Mt*.1),.55,.55,.3+Mt*1.5,1.9+Mt*1.5,nt);R(0,0,X,X,3,3.4,nt),R(0,0,X*.6,X*.6,6.1,6.5,nt),Z(0,0,X*.32,6.5,13.5,nt,4);for(let lt of[-1,1])for(let _t=0;_t<4;_t++)R((_t-1.5)*v*.24,lt*_*.46,v*.16,.7,.3,1.1,c.hedge);o.push([...z(0,0),7])}else if(x==="gym"){R(0,0,v,_,0,.28,c.stone),$(0,0,v*.92,_*.82,.33,c.org);let nt=v<_,X=Math.max(v,_),lt=Math.max(2,Math.round(X/3));for(let _t=0;_t<lt;_t++){let Mt=((_t+.5)/lt-.5)*X*.9,qt=nt?[0,Mt]:[Mt,0],Jt=qt[0],fe=qt[1];Q(Jt-.6,fe,1.9,c.yel),Q(Jt+.6,fe,1.9,c.yel),R(Jt,fe,1.4,.2,1.8,2,c.red)}}else if(x==="bbq"){V(r,rt(v,_,1),.26,c.stone);for(let nt=0;nt<4;nt++){let X=(nt%2-.5)*v*.5,lt=((nt>>1)-.5)*_*.5;R(X,lt,1.5,.9,.3,1,c.wood),j(X,lt,nt%2?c.white:c.org)}}else if(x==="petal"){V(r,rt(v,_,1.05),.24,c.stone),V(r,rt(v,_,.92),.3,c.grass);for(let nt=0;nt<6;nt++){let X=nt*1.047,lt=Math.cos(X)*v*.24,_t=Math.sin(X)*_*.24;Q(lt,_t,3.2,c.white),Z(lt,_t,2.1,4.2,3,c.white,9)}B(0,0,2.4,.4,c.rub)}});let f=(x,S)=>{let T=new re(x.build(),S);return T.receiveShadow=!s,T},M=new rn({vertexColors:!0,side:We,emissive:16767392,emissiveIntensity:0}),g=new rn({vertexColors:!0,side:We,emissive:1620188,emissiveIntensity:.12}),p=f(r,M),y=f(a,g);return p.castShadow=!0,{meshes:[p,y],palms:l,lamps:o,night:[[g,"emissiveIntensity",.12,1],[M,"emissiveIntensity",0,.16]]}}var od=19,Qe=()=>(od=od*16807%2147483647)/2147483647,Ph=i=>{let t=new he(i);return[t.r,t.g,t.b]},Pr=1024,Lr=1696,Di={A:[0,320],M:[320,80],N:[400,80],S:[480,352],X:[832,352],V:[1184,208],E:[1392,144],R:[1536,160]},jl=(i,t)=>1-(Di[i][0]+Di[i][1]*(1-t))/Lr,Ih=null;function Lh(i){if(Ih)return Ih;let t=i?.5:1,e=g=>{let p=document.createElement("canvas");p.width=Pr*g,p.height=Lr*g;let y=p.getContext("2d");return y.scale(g,g),[p,y]},[n,s]=e(t),[r,a]=e(t),[l,o]=e(t*.5),[h,c]=e(t*.5);s.fillStyle="#fff",s.fillRect(0,0,Pr,Lr),c.fillStyle="#00e600",c.fillRect(0,0,Pr,Lr),o.fillStyle="#05070c",o.fillRect(0,0,Pr,Lr),a.fillStyle="#05070c",a.fillRect(0,0,Pr,Lr);for(let g of["A","S","X","V","E"]){let[p,y]=Di[g],x=a.createLinearGradient(0,p+y,0,p);x.addColorStop(0,"#5c3c16"),x.addColorStop(.35,"#2c1d0c"),x.addColorStop(1,"#0c0a0c"),a.fillStyle=x,a.fillRect(0,p,Pr,y)}let m=["#ffd98c","#ffc769","#ffe9bd","#ffbf5c","#f6d9a4"],u=(g,p,y,x,S=.42,T)=>{s.save(),s.beginPath(),T?(s.moveTo(g,p+x),s.lineTo(g,p+y/2),s.arc(g+y/2,p+y/2,y/2,Math.PI,0),s.lineTo(g+y,p+x),s.closePath()):s.rect(g,p,y,x),s.lineWidth=4,s.strokeStyle="#fdfbf6",s.stroke();let v=s.createLinearGradient(g,p,g+y,p+x);if(v.addColorStop(0,"#4a5f6e"),v.addColorStop(.5,"#8fa9b8"),v.addColorStop(.56,"#50677a"),v.addColorStop(1,"#2c3a46"),s.fillStyle=v,s.fill(),s.clip(),s.fillStyle="rgba(255,255,255,.75)",s.fillRect(g+y/2-.8,p,1.6,x),s.fillRect(g,p+x*.34,y,1.4),s.restore(),c.fillStyle="#003000",c.fillRect(g,p,y,x),Qe()<S){let _=m[Qe()*5|0];a.fillStyle=_,a.fillRect(g,p,y,x),a.fillStyle="rgba(40,24,6,.55)",a.fillRect(g+y/2-1,p,2,x),Qe()<.35&&(o.fillStyle="#8c6c3e",o.fillRect(g,p,y,x))}else a.fillStyle="#141a26",a.fillRect(g,p,y,x)},d=(g,p,y,x=5,S=.2)=>{s.fillStyle="#fffdf8",s.fillRect(g,p,y,x),s.fillStyle=`rgba(40,34,26,${S})`,s.fillRect(g,p+x,y,3.5)},f=(g,p,y,x)=>{s.fillStyle="rgba(70,64,56,.28)",s.fillRect(g,p,y,x),s.fillStyle="#fffdf7",s.fillRect(g,p,y,2.5),s.fillRect(g,p+x-2.5,y,2.5);for(let S=2;S<y;S+=6)s.fillRect(g+S,p,2.2,x)};for(let g=0;g<8;g++){let p=g*128,y=g%4;{let x=Di.A[0];s.fillStyle=["#ffffff","#f7f2e9","#fbf8f2","#f2ede4"][y],s.fillRect(p,x,128,320),s.fillStyle="rgba(70,60,48,.3)",s.fillRect(p,x,2,320),s.fillStyle="rgba(255,255,255,.9)",s.fillRect(p+3,x,7,320),s.fillRect(p+118,x,7,320),d(p,x,128,8,.3);for(let S of[86,168,246])d(p,x+S,128,5);y===1?(u(p+22,x+24,84,54,.5),u(p+22,x+104,84,56,.5),f(p+16,x+150,96,17)):y===3?(u(p+40,x+22,48,58,.5,1),u(p+40,x+102,48,60,.5,1),f(p+30,x+150,68,17)):(u(p+20,x+24,34,54),u(p+74,x+24,34,54),u(p+20,x+104,34,56),u(p+74,x+104,34,56),f(p+14,x+150,46,17),f(p+68,x+150,46,17)),u(p+20,x+184,34,54),u(p+74,x+184,34,54),s.fillStyle="#d9d0c0",s.fillRect(p+2,x+251,124,69),u(p+14,x+262,52,56,.6),s.fillStyle=y%2?"#5a4030":"#3f474d",s.fillRect(p+78,x+264,32,56),a.fillStyle="#ffdf9a",a.fillRect(p+70,x+262,5,9),a.fillRect(p+113,x+262,5,9)}for(let[x,S,T]of[["M","#566069","#434c54"],["N","#8f5f4b","#774c3b"]]){let v=Di[x][0],_=s.createLinearGradient(0,v,0,v+80);_.addColorStop(0,T),_.addColorStop(1,S),s.fillStyle=_,s.fillRect(p,v,128,80),s.fillStyle="rgba(0,0,0,.14)";for(let E=8;E<80;E+=9)s.fillRect(p,v+E,128,1.6);s.fillStyle="#e9e5dc",s.fillRect(p,v,128,4),s.fillStyle="rgba(20,20,20,.35)",s.fillRect(p,v,2,80);for(let E of y===1?[64]:[37,91])s.fillStyle="#f6f3ec",s.fillRect(p+E-15,v+20,30,54),u(p+E-9,v+30,18,40,.35)}{let x=Di.S[0],S=["#e9e3d8","#9c7360","#6f7276","#f4f1ea","#b08a72","#dcd6cb","#585c61","#c9a98c"][g];s.fillStyle=S,s.fillRect(p,x,128,352),s.fillStyle="rgba(0,0,0,.35)",s.fillRect(p,x,2,352);for(let v of[0,66,132,198,264])s.fillStyle="rgba(0,0,0,.28)",s.fillRect(p,x+v,128,4);for(let v of[14,80,146,212])if(u(p+14,x+v,y%2?100:60,46,.55),y%2===0){s.fillStyle="rgba(60,40,28,.55)";for(let _=0;_<6;_++)s.fillRect(p+84+_*6,x+v-4,3,54)}s.fillStyle="#2e3236",s.fillRect(p,x+268,128,84),u(p+8,x+296,112,54,.95);let T=["#c23b32","#e0a12c","#2f7d6b","#3b5f93","#b5482f","#7a4a8a","#d06a3a","#2f6f8f"][g];s.fillStyle=T,s.fillRect(p+10,x+276,108,15),a.fillStyle=T,a.fillRect(p+10,x+276,108,15),o.fillStyle=T,o.globalAlpha=.6,o.fillRect(p+10,x+276,108,15),o.globalAlpha=1}{let x=Di.X[0];s.fillStyle="#ffffff",s.fillRect(p,x,128,352),s.fillStyle="rgba(70,50,30,.35)",s.fillRect(p,x,2,352),d(p,x,128,10,.3);for(let S of[76,146,214])d(p,x+S,128,5);for(let S of[20,88,156])for(let T of y===2?[20,52,84]:[24,74])u(p+T,x+S,y===2?24:30,50,.5,1);f(p+12,x+130,104,15),s.fillStyle="#efe6d6",s.fillRect(p,x+222,128,130);for(let S of[12,70])u(p+S,x+238,46,112,.95,1)}{let x=Di.R[0];s.fillStyle=["#b9b5ab","#aaa79f","#c4bfb3","#b1aca2"][y],s.fillRect(p,x,128,160),s.strokeStyle="#ece8df",s.lineWidth=7,s.strokeRect(p+2,x+2,124,156),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(p+24,x+74,58,62),s.fillStyle="#e4dfd4",s.fillRect(p+18,x+66,56,60),g%3===0&&(s.fillStyle="#6f9a55",s.fillRect(p+84,x+14,32,50)),s.fillStyle="#d7dde0",s.beginPath(),s.arc(p+100,x+104,11,0,7),s.fill(),s.fillStyle="#8d9296",s.fillRect(p+90,x+132,20,12),s.fillRect(p+24,x+22,22,13)}}for(let g=0;g<4;g++){let p=g*256;{let y=Di.V[0];s.fillStyle=["#ffffff","#faf6ee","#fdfbf6","#f5f0e6"][g],s.fillRect(p,y,256,208),d(p,y,256,7,.28),d(p,y+74,256),d(p,y+140,256);for(let x of[18,74,148,204])u(p+x,y+20,34,46),u(p+x,y+86,34,48);u(p+18,y+152,78,54,.6),u(p+160,y+152,78,54,.6),s.fillStyle="#4c3a2e",s.fillRect(p+112,y+150,32,58),s.fillStyle="#fff";for(let x of[104,146])s.fillRect(p+x,y+142,6,66);f(p+104,y+124,48,16),a.fillStyle="#ffdf9a",a.fillRect(p+98,y+156,5,9),a.fillRect(p+153,y+156,5,9)}{let y=Di.E[0];s.fillStyle="#fbf8f1",s.fillRect(p,y,256,144),d(p,y,256,5,.2),d(p,y+50,256,4,.12),d(p,y+98,256,4,.12);for(let x of[40,116,192])for(let S of[14,62,108])Qe()<.7&&u(p+x,y+S,24,30,.4)}}let M=(g,p)=>{let y=new Ei(g);return y.wrapS=Vi,p&&(y.colorSpace=an),y.anisotropy=8,y};return Ih={map:M(n,1),rough:M(h),lit:M(r,1),dim:M(l,1)}}var fx={"san-ho":{w:["#ffffff","#f8f6f2","#f3f4f4"],m:"M",r:["#59646d","#4d5860"]},"ngoc-trai":{w:["#ffffff","#faf7f0"],m:"M",r:["#4b5660","#566069"]},"hai-au":{w:["#f6e3d2","#f3d8c4","#f8ebdd"],m:"N",r:["#8f5f4b","#7f5342"]},"dao-dua":{w:["#f2e2c8","#eed9b8","#f6ead6"],m:"N",r:["#96644c","#85573f"]},"co-xanh":{w:["#f9f2e2","#f4ead4","#fbf7ec"],m:"M",r:["#5d6870","#6b7478"]},"cha-la":{w:["#f7efe0","#fbf6ec","#f0e4cf"],m:"N",r:["#8c6450","#a07058"]},"sao-bien":{w:["#fbf6ea","#f3ecdc","#ffffff"],m:"M",r:["#55616b","#64707a"]},"kinh-do":{w:["#f5ecd8","#efe2c6","#faf4e6"],m:"M",r:["#4a545c","#566068"]},"pho-bien":{w:["#ffffff","#f6f1e6"],m:"M",r:["#59646d"]},kt:{w:["#f6e6d2","#ecd5ba","#fbf1e2","#e2c8aa"],s:"S",h:6.5},lhk:{w:["#fbf1dc","#f6e7ca","#fff8ea"],m:"M",r:["#4d565e","#5a646c"]},ven:{w:["#f3d27a","#e9a06c","#f4e7c8","#a9cfe0","#e7b9a4","#f0c987","#c9dcc4","#f6efe0","#d98f78","#9fc1d9"],s:"X",h:6.4},"vinh-xanh":{w:["#ffffff","#faf7f0","#f4f1ea"],m:"M",r:["#5a656e","#6a747c"]},"dao-ngoc":{lw:3.3,ld:4.6,w:["#fbf6ea","#ffffff","#f3ecdc"],m:"M",r:["#5b6a78","#6d7a86"]},"vinh-tay":{w:["#f5e3b8","#f0d8a4","#f8eccf"],m:"M",r:["#4f5a62"]},"thoi-dai":{w:["#f3dcae","#efe0c0","#f7ead0"],m:"N",r:["#85573f","#96644c"]},"anh-duong":{w:["#ffffff","#f2efe9","#e9e2d6","#dfe3e5"],m:"M",f:1,h:5.5,r:["#454f57","#525c64"]},"thien-duong":{w:["#ffffff","#efe9df","#e6ddcf","#f6f3ee"],m:"M",f:1,h:5.5,r:["#4b555d"]},bien:{w:["#ffffff","#eef1f2","#e4e0d8","#f4efe6"],m:"M",f:1,h:5.3,r:["#4b555d"]},"fullton-edition":{w:["#efe8dc","#e3d8c8","#f7f2ea"],m:"M",r:["#4a4f54","#5a5f64"]},"fullton-regal":{w:["#e9dfce","#f3ecdf","#dccfbb"],m:"M",r:["#4c443e","#5d544c"]}};function Dh(i,t,e,n){let s=new Je,r=new Je,a=fx[i],l=a.w.map(Ph),o=(a.r||["#555"]).map(Ph),h=e?3:1,c=(u,d,f,M,g,p,y,x,S,T,v,_)=>{if(s.quad(u,d,f,M,g,[y,jl(p,S),x,jl(p,S),x,jl(p,T),y,jl(p,T)],v),_){let E=s.c.length;for(let H=E-12;H<E-6;H++)s.c[H]*=_}},m=(u,d,f,M,g)=>{let p=r.p.length/3;for(let y of[u,d,f])r.p.push(...y),r.n.push(...M),r.c.push(...g),r.u.push(0,0);r.i.push(p,p+1,p+2)};return t.forEach(([u,d,f,M,g,p,y])=>{let x=g*Math.PI/180,S=Math.cos(x),T=Math.sin(x),v=-T,_=S,E=u-tn,H=d-en,P=p&&y,W=(U,I,z)=>[E+S*U+v*I,z,H+T*U+_*I];[[p,1],[y,-1]].forEach(([U,I])=>{if(!U)return;let z=a.s?.55:.75,V=I*(M/2-z),N=P?0:-I*(M/2-.5),R=[v*I,0,_*I],$=[-v*I,0,-_*I],D=U.reduce((j,k)=>j+k[1],0),B=(j,k,Q,at,ut,rt=Q)=>I>0?[W(j,Q,at),W(k,Q,at),W(k,rt,ut),W(j,rt,ut)]:[W(k,Q,at),W(j,Q,at),W(j,rt,ut),W(k,rt,ut)],Y=-f/2;U.forEach(([j,k])=>{let Q=k*f/D,at=Y;if(Y+=Q,j===0||a.s){let ut=a.s==="X"?2.5:a.s?2:i==="kinh-do"?2.3:2.03,rt=Math.max(1,Math.round(Q/ut)),Vt=Q/rt,nt=a.h||(i==="kinh-do"?5.3:4.9);for(let X=0;X<rt;X+=h){let lt=Math.min(h,rt-X),_t=at+X*Vt,Mt=_t+lt*Vt,qt=nt+(a.s?(Qe()*3|0)*.45-.4:(X%7===3||X===0||X+lt>=rt?.32:0)+(Qe()-.5)*.16),Jt=l[a.s==="X"?(X/2|0)*7%l.length:Qe()*l.length|0],fe=.93+Qe()*.1,ce=Jt.map(wt=>Math.min(1,wt*fe)),Me=Qe()*8|0,be=a.s||"A";c(...B(_t,Mt,V,.1,qt),R,be,Me/8,(Me+lt)/8,0,1,ce,.7),P||c(...B(Mt,_t,N,.1,qt),$,be,Me/8,(Me+lt)/8,0,1,ce,.7);let ge=V,we=qt;if(!a.s&&!a.f){ge=V-I*.62,we=qt+1.2;let wt=[v*I*.88,.47,_*I*.88];c(...B(_t,Mt,V,qt,we,ge),wt,a.m,Me/8,(Me+lt)/8,0,1,[1,1,1])}if(c(...B(_t,Mt,ge,we,we,N),[0,1,0],"R",Me/8,(Me+lt)/8,0,1,[1,1,1]),!e&&!a.s&&Qe()<.3){let wt=(_t+Mt)/2,F=N+(ge-N)*.35,Ht=we+.75,It=.42,Ft=[[wt-It,F-It],[wt+It,F-It],[wt+It,F+It],[wt-It,F+It]].map(xt=>{let ie=W(xt[0],xt[1],0);return[ie[0],ie[2]]});r.ring(Ft,we,Ht,[.86,.84,.8]),r.cap(Ft,Ht,[.62,.6,.57])}for(let[wt,F]of[[_t,-1],[Mt,1]]){if(!(F<0&&X===0)&&!(F>0&&X+lt>=rt))continue;let Ht=[S*F,0,T*F],It=W(wt,V,.1),Ft=W(wt,N,.1),xt=W(wt,V,qt),ie=W(wt,N,qt),bt=W(wt,ge,we),Lt=W(wt,N,we),C=I*F>0;c(...C?[It,Ft,ie,xt]:[Ft,It,xt,ie],Ht,"E",0,.5,0,1,ce,.72),we>qt&&c(...C?[xt,ie,Lt,bt]:[ie,xt,bt,Lt],Ht,"E",0,.1,.9,1,[.5,.5,.52].map((b,et)=>a.m==="N"?[.56,.4,.33][et]:b))}}}else{let ut=j===2,rt=Math.max(1,Math.round(Q/(ut?4.9:6.2))),Vt=Q/rt,nt=Math.min(ut?3.9:5.3,Vt-.75),X=Math.min(ut?3.6:3.3,Math.abs(V-N)-.6);for(let lt=0;lt<rt;lt++){let _t=at+(lt+.5)*Vt,Mt=V-I*.25,qt=Mt-I*X,Jt=(ut?4.3:4.15)+Qe()*.25;Z(_t,Mt,qt,nt,Jt,I,ut)}}});function Z(j,k,Q,at,ut,rt,Vt){let nt=l[Qe()*l.length|0].map(C=>C*(.95+Qe()*.05)),X=o[Qe()*o.length|0].map(C=>C*(.9+Qe()*.2)),lt=j-at/2,_t=j+at/2,Mt=(Qe()*4|0)/4,qt=[S,0,T],Jt=[-S,0,-T];c(...B(lt,_t,k,.1,ut),R,"V",Mt,Mt+.25,0,1,nt,.74),c(...B(_t,lt,Q,.1,ut),$,"E",Mt,Mt+.25,0,1,nt,.7);for(let[C,b,et]of[[lt,-1,Jt],[_t,1,qt]])c(...rt*b>0?[W(C,k,.1),W(C,Q,.1),W(C,Q,ut),W(C,k,ut)]:[W(C,Q,.1),W(C,k,.1),W(C,k,ut),W(C,Q,ut)],et,"E",.3,.5,0,1,nt,.7);let fe=.22,ce=ut+(Vt?1.7:1.55),Me=Math.abs(k-Q)/2,be=(k+Q)/2,ge=Math.max(.25,at/2-Me*.8),we=W(lt-fe,k+rt*fe,ut),wt=W(_t+fe,k+rt*fe,ut),F=W(_t+fe,Q-rt*fe,ut),Ht=W(lt-fe,Q-rt*fe,ut),It=W(j-ge,be,ce),Ft=W(j+ge,be,ce),xt=Me/Math.hypot(Me,ce-ut),ie=[v*rt*.75,.66,_*rt*.75],bt=[-v*rt*.75,.66,-_*rt*.75],Lt=(C,b,et,Et,St)=>r.quad(...rt>0?[C,b,et,Et]:[b,C,Et,et],St,[0,0,0,0,0,0,0,0],X);if(Lt(we,wt,Ft,It,ie),Lt(F,Ht,It,Ft,bt),rt>0?(m(wt,F,Ft,[S*.75,.66,T*.75],X),m(Ht,we,It,[-S*.75,.66,-T*.75],X)):(m(F,wt,Ft,[S*.75,.66,T*.75],X),m(we,Ht,It,[-S*.75,.66,-T*.75],X)),!e){let b=k+rt*.32,et=ut+.25,Et=nt.map(zt=>Math.min(1,zt*1.03));c(...B(j-.75,j+.75,b,.1,et),R,"V",Mt+.0977,Mt+.1523,0,1,Et,.8);for(let zt of[-1,1]){let G=j+zt*.75;c(...rt*zt>0?[W(G,b,.1),W(G,k,.1),W(G,k,et),W(G,b,et)]:[W(G,k,.1),W(G,b,.1),W(G,b,et),W(G,k,et)],zt>0?qt:Jt,"E",.02,.08,.5,.8,Et)}let St=W(j-.75-.1,b,et),Nt=W(j+.75+.1,b,et),At=W(j,b,et+.75),dt=W(j,be,et+.75),ft=W(j-.75-.1,k-rt*.5,et),Ot=W(j+.75+.1,k-rt*.5,et);rt>0?m(St,Nt,At,R,Et):m(Nt,St,At,R,Et),Lt(Nt,Ot,dt,At,[S*.6,.8,T*.6]),Lt(ft,St,At,dt,[-S*.6,.8,-T*.6])}}})}),(n||[]).forEach(([u,d,f])=>{let M=f*Math.PI/180,g=Math.cos(M),p=Math.sin(M),y=-p,x=g,S=u-tn,T=d-en,v=a.lw||4.3,_=a.ld||3.7,E=4.2+Qe()*.3,H=l[Qe()*l.length|0],P=o[Qe()*o.length|0].map(Z=>Z*(.9+Qe()*.2)),W=(Z,j,k)=>[S+g*Z+y*j,k,T+p*Z+x*j],U=(Qe()*4|0)/4,I=[[-v/2,_/2],[v/2,_/2],[v/2,-_/2],[-v/2,-_/2]],z=[[y,0,x],[g,0,p],[-y,0,-x],[-g,0,-p]];for(let Z=0;Z<4;Z++){let j=I[Z],k=I[(Z+1)%4];c(W(...j,.1),W(...k,.1),W(...k,E),W(...j,E),z[Z],Z%2?"E":"V",U,U+.25,0,1,H,.74)}let V=.25,N=E+1.8,R=.5,$=I.map(([Z,j])=>W(Z+Math.sign(Z)*V,j+Math.sign(j)*V,E)),D=W(-R,0,N),B=W(R,0,N),Y=[0,0,0,0,0,0,0,0];if(r.quad($[0],$[1],B,D,[y*.7,.7,x*.7],Y,P),r.quad($[2],$[3],D,B,[-y*.7,.7,-x*.7],Y,P),m($[1],$[2],B,[g*.7,.7,p*.7],P),m($[3],$[0],D,[-g*.7,.7,-p*.7],P),!e&&!a.lw){let Z=(k,Q,at,ut)=>[[k,ut],[Q,ut],[Q,at],[k,at]].map(rt=>{let Vt=W(rt[0],rt[1],0);return[Vt[0],Vt[2]]}),j=Z(v/2,v/2+1.1,-_/2+.3,_/2-.6);r.ring(j,.1,1.9,H),r.cap(j,1.9,[.8,.78,.73])}}),[s.build(),r.build()]}function ld(i){let t=i.map(r=>[r[0]-tn,r[1]-en]),e=new Je,n=new Je,s=t.reduce((r,a,l)=>{let o=t[(l+1)%t.length];return r+a[0]*o[1]-o[0]*a[1]},0);e.ring(t,0,5);{let r=e.p.length/3;t.forEach(a=>{e.p.push(a[0],5,a[1]),e.n.push(0,1,0),e.c.push(1,1,1),e.u.push(0,0)}),cs.triangulateShape(t.map(a=>new $t(...a)),[]).forEach(a=>{let[l,o,h]=a.map(m=>t[m]),c=(o[1]-l[1])*(h[0]-l[0])-(o[0]-l[0])*(h[1]-l[1])>0;e.i.push(...(c?a:[a[0],a[2],a[1]]).map(m=>r+m))})}return t.forEach((r,a)=>{let l=t[(a+1)%t.length],o=l[0]-r[0],h=l[1]-r[1],c=Math.hypot(o,h),m=-h/c,u=o/c,d=s>0?1.5:-1.5;n.quad([r[0],.55,r[1]],[l[0],.55,l[1]],[l[0]+m*d,.55,l[1]+u*d],[r[0]+m*d,.55,r[1]+u*d],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1]),n.quad([r[0],.1,r[1]],[l[0],.1,l[1]],[l[0],2.2,l[1]],[r[0],2.2,r[1]],[m,0,u],[0,0,0,0,0,0,0,0],[1,1,1])}),[e.build(),n.build()]}function cd({S:i,low:t,night:e,mat:n,box:s},[r,a]){let l=a[0]-r[0],o=a[1]-r[1],h=Math.hypot(l,o),c=Math.atan2(o,l),m=l/h,u=o/h,d=3.5,f=2.9,M=3.85,g=new Je,p={},y="#f0e8d8",x="#b5382f",S="#d3cab9",T=R=>p[R]||(p[R]=Ph(R)),v=(R,$)=>[r[0]+m*R-u*$-tn,r[1]+u*R+m*$-en],_=R=>f+.7*Math.sin(Math.PI*Math.max(0,Math.min(1,R/h))),E=(R,$,D,B,Y,Z,j,k)=>s(g,g,...v(R,$),c,D,B,Y,Z,T(j),T(k||j)),H=(R,$,D,B,Y)=>{let Z=R.map(j=>v(...j));g.ring(Z,$,D,T(B)),g.cap(Z,D,T(Y||B))},P=(R,$,D,B=8)=>Array.from({length:B},(Y,Z)=>[R+D*Math.cos((Z+.5)/B*6.2832),$+D*Math.sin((Z+.5)/B*6.2832)]),W=t?7:12,U=R=>_(h/2)+.9+(f+4.9-_(h/2)-.9)*(2*R/h-1)**2;for(let R=0;R<W;R++){let $=(R+.5)/W*h,D=_($),B=h/W+.06;E($,0,B,d*2,D-.7,D,x,S);for(let Y of[-1,1])E($,Y*(d-.12),B,.24,D,D+.6,y),E($,Y*(d+.05),B,.14,D-.5,D-.08,["#d8463a","#efb73a","#3d8cc0","#5aa75c","#e0793a"][R%5]),$>2&&$<h-2&&E($,Y*(d+.22),.1,.1,D,U($),x);R&&R<W-1&&E($,0,B*.72,1.7,D,D+.5,y,"#6f8f45")}E(h/2,0,1.5,3.2,0,f,S);let I=[],z=[];for(let R of[0,h]){for(let j of[-1,1]){let k=j*(M+1.4);E(R,k,3.5,3.5,0,f,y),E(R,k,2.8,2.8,f,f+5,x);for(let ut of[-1,1])for(let rt of[-1,1])E(R+ut*1.25,k+rt*1.25,.8,.8,f,f+5,y);for(let ut of[-1,1])for(let[rt,Vt,nt,X]of[[R+ut*1.42,k,.1,1],[R,k+ut*1.42,1,.1]])E(rt,Vt,nt,X,f+.2,f+2.1,y),E(rt+(nt<X?ut*.05:0),Vt+(nt<X?0:ut*.05),nt*.64,X*.64,f+.2,f+1.9,"#3a4a52"),E(rt,Vt,nt,X*.9+.01,f+3.35,f+4.45,y);if(E(R,k,3.5,3.5,f+2.5,f+2.9,y),E(R,k,3.8,3.8,f+5,f+5.4,y),E(R,k,3.5,3.5,f+5.4,f+5.9,y,S),H(P(R,k,1.25),f+5.9,f+6.3,y),H(P(R,k,.98),f+6.3,f+7.7,x),H(P(R,k,1.22),f+7.7,f+8,y),H(P(R,k,.82),f+8,f+9.1,y),H(P(R,k,1.02),f+9.1,f+9.35,y),!t)for(let[ut,rt]of P(R,k,1.02))H(P(ut,rt,.16,4),f+6.3,f+7.7,y);let[Q,at]=v(R,k);I.push(new Ti(.92,t?8:14,t?4:7,0,6.2832,0,1.5708).scale(1,1.3,1).translate(Q,f+9.35,at)),z.push(new pn(.13,1.9,5).translate(Q,f+11.4,at))}let $=t?8:16,D=Array.from({length:$+1},(j,k)=>[M*Math.cos(Math.PI*k/$),f+.9+3.4*Math.sin(Math.PI*k/$)]),B=1.1,Y=[0,0,0,0,0,0,0,0],Z=(j,k,Q)=>{let[at,ut]=v(j,k);return[at,Q,ut]};for(let j=0;j<$;j++){let[k,Q]=D[j],[at,ut]=D[j+1];for(let Vt of[-1,1])g.quad(Z(R+Vt*B,k,Q),Z(R+Vt*B,at,ut),Z(R+Vt*B,at,f+5),Z(R+Vt*B,k,f+5),[m*Vt,0,u*Vt],Y,T(x));let rt=Math.hypot(k+at,Q+ut-2*f-1.8)||1;g.quad(Z(R-B,k,Q),Z(R-B,at,ut),Z(R+B,at,ut),Z(R+B,k,Q),[u*(k+at)/rt,-(Q+ut-2*f-1.8)/rt,-m*(k+at)/rt],Y,T("#8f2822"))}E(R,0,2.5,M*2,f+5,f+5.4,y);for(let j of[-1,1])E(R+j*1.1,0,.2,M*2,f+5.4,f+5.9,y)}let V=R=>Array.from({length:15},($,D)=>[h+1+R*Math.cos((D/14-.5)*Math.PI),R*Math.sin((D/14-.5)*Math.PI)]);H(V(5.2),0,f-.5,x),H(V(6.9),f-.5,f,y,S),g.ring(V(6.8).map(R=>v(...R)),f,f+.6,T(y)),V(6.4).forEach((R,$)=>$%2||H(P(...R,.3,6),0,f-.5,y)),E(-2.7,0,2.6,12.6,0,f,x,S),E(-3.9,0,.2,12.6,f,f+.6,y);for(let[R,$]of[[-2.7,6.3],[h+2.2,6.9]])for(let D of[-1,1])for(let B=0;B<5;B++)E(R,D*($+.35+B*.7),2,.74,0,f*(1-(B+1)/6),y);let N=(R,$,D)=>{let B=n(t,{roughness:.7,emissive:16758903,emissiveIntensity:0,...$}),Y=new re(R,B);e.push([B,"emissiveIntensity",0,D]),Y.castShadow=Y.receiveShadow=!0,i.add(Y)};N(g.build(),{vertexColors:!0,side:We},.11),N(Qn(I),{color:2574187,roughness:.4},.03),N(Qn(z),{color:14727258},.3);for(let R of[-1,1])N(new Ls(new ds(Array.from({length:13},($,D)=>{let B=D/12*h,[Y,Z]=v(B,R*(d+.22));return new J(Y,U(B),Z)})),t?16:30,.15,5),{color:12595243},.1)}var Ql=[[455.6,-38.7,52.4,12.7,156],[511.9,-45.4,42.8,12.3,156],[385.7,-25.5,72.9,12.4,155],[393.6,-10.4,71.4,12.7,155],[541.6,-41.2,93.2,10.8,156],[462.7,-23.3,52.8,12.2,156],[401,4.6,70.3,12.3,156],[469.1,-8.2,53.3,11.8,156],[407.8,19.7,69.5,12.1,156],[383.6,-41.6,57.3,6.2,-25],[432.4,-65.2,34,6.2,-20],[511,-62.4,31.6,6.2,-22],[442.4,15.7,125,8.2,-22],[552,-33,105,8.2,-25],[319.4,-50.2,69.3,8.6,60],[354.8,14.2,59.7,8.6,62],[331.7,-52.2,65,6.4,61],[601.6,-79.2,32.7,8.6,68],[609.4,-87.6,22.4,8,63],[622.4,-96.6,31,7.6,105],[328.3,-4.5,113.4,8.6,61],[178.6,94.8,96.1,7.8,-4],[263.3,87.4,58.8,7.8,-4],[324.4,70.6,58.7,7.8,-23],[281.8,-60.3,27.6,7.8,-25],[332.5,86,56.9,12.5,156],[183.3,110.2,93.4,12.3,175],[269.5,102.2,67.2,12.3,174],[199.2,124.7,64,10.2,175],[200.1,139.2,63.4,10.1,175],[363.2,155,57.2,10.7,156],[368.9,168,57.1,9,156],[374.6,180.7,57.2,10.4,156],[401.2,144.6,52.8,10,66],[277.5,184.1,82.3,10.5,66],[264.9,189.8,82.8,10.7,66],[376.7,90,54,8.8,66],[339.1,100.8,56.9,10.9,156],[356.9,140.9,57.1,11.8,156],[381.1,195.1,57.3,12,156],[387.4,209.1,57.6,11.1,157],[393,221.5,57.5,9.8,157],[399,234.4,57.1,10.5,156],[405.1,248.2,57.1,11.9,156],[411.3,261.7,57.2,9.1,156],[417,274.4,57.2,9.6,156],[422.9,287.4,57.1,11.6,156],[429.1,301,57.1,9.3,156],[459.7,368.6,57,10.7,156],[465.6,381.6,57.1,9.5,156],[431.5,211.8,81.8,10,66],[467.6,291.8,80.9,9.9,66],[494.8,352,38.1,9.8,66],[350.1,344.6,81.2,10.4,66],[435,314.1,57,10.5,156],[453.4,354.8,57,11.4,156],[329.7,352.7,78.7,9,73],[349.5,370.3,32.5,6,70],[319.3,360,83.8,6.2,71],[299.2,301.2,23.8,6.2,70],[363.2,391.1,23.7,5.8,-19],[394.7,376.6,38.4,5.8,-23],[425.2,387.4,40.4,6.2,64],[455.7,401.2,27.2,10,-21],[460.7,415,24.4,7.4,-16],[440,423.6,14,6.4,-13],[498.8,39.1,46.5,9.9,66],[512.1,33.2,46.5,10.4,66],[526.4,30.9,38.9,8.8,66],[539.1,25.5,38.2,10,66],[540.9,-8.1,65.6,11.5,157],[445.3,63.2,46.6,9.9,66],[458.5,57.2,46.5,10.9,66],[471.9,51.2,46.5,9.6,66],[485.5,45.1,46.5,11.4,66],[420.8,74.1,46.6,8.4,66],[432.8,68.8,46.5,9.1,66],[419.8,136.3,53,10.1,66],[432.3,130.7,53,8.4,66],[443.8,125.5,53.1,8.1,66],[455.8,120.1,53,10,66],[547.9,78.7,53,8.6,66],[565.9,46.2,40,10.4,156],[571.8,59.2,40.2,9.5,156],[577.7,72.1,40.4,10.1,156],[584.2,86,40.8,12.1,156],[602.8,54,53.3,9.8,65],[613.9,48.9,53.4,6.9,66],[468.3,114.5,53.2,9.6,65],[481.5,108.6,53,10.9,66],[494.8,102.5,53.2,10.2,66],[508,96.7,53.2,10.6,66],[521.3,90.7,53.1,10.3,66],[535,84.5,53,10.9,66],[397.3,82.4,49.3,7.4,67],[587,-34.2,26.8,7.6,-20],[585.6,-15,12.9,9,68],[606.4,-24.2,58.3,7.4,108],[486,187.3,81.4,10,66],[450.2,203.3,82,9.9,66],[462.5,197.9,81.5,8.1,66],[474.1,192.7,81.5,8.4,66],[486.5,283.1,81.1,9.9,66],[498.7,277.8,80.8,8.1,66],[510.3,272.5,80.8,8.4,66],[522.4,267,80.8,9.2,66],[566.2,303.1,125.2,10.3,156],[572.3,316.3,125,10.4,156],[578.7,330.4,125.1,11.7,156],[597.6,113.1,37.6,10.2,66],[611,107.2,37.6,11,66],[623.9,101.4,37.7,8.6,66],[635.1,96.3,37.4,7.2,66],[608.6,140.3,40.1,10,156],[652.8,136.1,36.8,7.6,66],[614.6,153.6,40.2,10.2,156],[641.7,141.2,36.9,8.6,66],[587.4,165.8,37.1,8.6,66],[620.5,166.7,40.2,10,156],[626.6,180.2,40.3,10.7,156],[659.6,181,37.4,8.3,66],[670.8,175.8,37.3,7.6,66],[605.5,205.4,37.2,8.3,65],[632.6,193.5,40.2,10.2,156],[638.5,206.3,40.2,10.4,156],[644.6,219.7,40,10,156],[650.7,233.4,40,11.1,156],[677.5,220.8,37.2,8.3,66],[688.6,215.8,37.3,7.9,66],[623.6,244.9,37.3,8.4,66],[656.6,246.4,39.9,9.7,156],[662.7,259.7,39.8,11,156],[695.6,261.1,38.2,8.2,66],[707.2,255.9,38.2,8.5,65],[642.2,285.1,38.5,9.3,66],[669,273.1,39.4,10.1,155],[675.3,286.6,39.1,10.9,155],[773.1,209.7,42.5,10.8,155],[728.7,229.6,42.6,10.2,156],[779.3,222.8,42.4,9.8,156],[785.6,237.2,43.1,12.5,156],[740.2,259.3,42.5,6.2,-21],[673.4,-293,76.3,6.4,109],[687.8,-290.8,78.6,12,107],[703.1,-285.1,78.1,8.6,109],[715.4,-361,43.5,12,105],[727.8,-357.4,45,11,106],[636.5,-328.9,90.3,10,143],[646.2,-316.1,86.1,10,144],[581.5,-243.9,68.1,6.4,46],[592.1,-254.5,64.5,9.4,44],[605.2,-265.1,64.8,10,40],[599.6,-287,24,8.4,39],[617.4,-266.8,21.1,9,47],[744.4,-484.5,74.6,11,110],[721.1,-419.2,41.7,11,108],[758.4,-486.4,78.3,11,110],[734.4,-417,46,11,107],[778,-485.1,80.9,11.5,110],[751.1,-411.8,48.1,11.5,112],[796,-478,76.6,11.5,110],[769.4,-408.5,50.9,11.5,115],[809.9,-471.8,74.1,10.6,110],[784.2,-406,45.4,10.6,115],[183.5,-43.1,4.2,3.6,251],[185.4,-38.5,4.2,3.6,245],[187.9,-34,4.2,3.6,238],[190.7,-29.7,4.2,3.6,226],[194.3,-26,4.2,3.6,226],[197.9,-22.6,4.2,3.6,212],[202.3,-19.8,4.2,3.6,212],[206.6,-17.3,4.2,3.6,207],[211.3,-14.9,4.2,3.6,207],[216,-13.2,4.2,3.6,198],[220.8,-11.7,4.2,3.6,192],[172,-39.2,4.2,3.6,71],[173.8,-34.5,4.2,3.6,65],[176.3,-29.5,4.2,3.6,58],[179,-25.1,4.2,3.6,58],[182.2,-20.9,4.2,3.6,46],[185.8,-17.2,4.2,3.6,46],[189.5,-13.5,4.2,3.6,39],[193.8,-10.8,4.2,3.6,32],[198.2,-8,4.2,3.6,32],[202.5,-5.7,4.2,3.6,27],[207.5,-3.2,4.2,3.6,23],[212.2,-1.6,4.2,3.6,18],[217.3,0,4.2,3.6,13],[169.2,-7.5,4.2,3.6,229],[172.6,-3.5,4.2,3.6,229],[176.6,-.2,4.2,3.6,214],[180.9,2.7,4.2,3.6,214],[185.2,5.6,4.2,3.6,214],[189.5,8.5,4.2,3.6,214],[194.2,10.3,4.2,3.6,201],[199,12.1,4.2,3.6,201],[204,12.9,4.2,3.6,188],[209.2,13.7,4.2,3.6,188],[214.3,14.4,4.2,3.6,188],[228.9,13.9,4.2,3.6,168],[234,12.9,4.2,3.6,168],[239,11.6,4.2,3.6,161],[243.6,9.8,4.2,3.6,155],[248.3,7.6,4.2,3.6,155],[253,5.4,4.2,3.6,155],[257.2,2.6,4.2,3.6,142],[261.3,-.6,4.2,3.6,142],[265.4,-3.8,4.2,3.6,142],[268.8,-7.6,4.2,3.6,130],[272.2,-11.6,4.2,3.6,130],[275.1,-15.6,4.2,3.6,121],[277.8,-20.1,4.2,3.6,121],[280,-24.6,4.2,3.6,108],[160,.5,4.2,3.6,49],[163.4,4.5,4.2,3.6,49],[167.1,8.1,4.2,3.6,34],[171.4,11,4.2,3.6,34],[175.7,13.9,4.2,3.6,34],[180,16.8,4.2,3.6,34],[184.2,19.5,4.2,3.6,25],[189.1,21.4,4.2,3.6,21],[193.9,23.2,4.2,3.6,21],[198.7,24.4,4.2,3.6,8],[203.8,25.2,4.2,3.6,8],[209,26,4.2,3.6,8],[214.1,26.7,4.2,3.6,8],[229.4,26.3,4.2,3.6,-12],[234.5,25.2,4.2,3.6,-12],[239.9,24.1,4.2,3.6,-15],[244.8,22.5,4.2,3.6,-19],[249.5,20.5,4.2,3.6,-25],[254.2,18.3,4.2,3.6,-25],[258.9,16.1,4.2,3.6,-25],[263.1,13.5,4.2,3.6,-38],[267.2,10.3,4.2,3.6,-38],[271.3,7.1,4.2,3.6,-38],[275.3,3.6,4.2,3.6,-50],[278.6,-.3,4.2,3.6,-50],[282,-4.3,4.2,3.6,-50],[284.9,-8.3,4.2,3.6,-59],[287.6,-12.8,4.2,3.6,-59],[290.5,-17.7,4.2,3.6,-64],[292.2,-22.6,4.2,3.6,-72],[231,38.5,4.2,3.6,171],[236.2,37.7,4.2,3.6,171],[241.3,36.9,4.2,3.6,171],[246.2,36.2,4.2,3.6,165],[250.9,34.7,4.2,3.6,163],[255.9,33.2,4.2,3.6,163],[260.8,31.6,4.2,3.6,163],[265.8,30.1,4.2,3.6,163],[270.8,28.5,4.2,3.6,163],[275.5,26.1,4.2,3.6,153],[280.1,23.7,4.2,3.6,153],[284.8,21.3,4.2,3.6,153],[289.4,19,4.2,3.6,153],[293.8,16.5,4.2,3.6,144],[298.1,13.5,4.2,3.6,144],[302.3,10.5,4.2,3.6,144],[232.1,50.7,4.2,3.6,-9],[237.2,49.9,4.2,3.6,-9],[242.3,49.1,4.2,3.6,-9],[247.5,48.3,4.2,3.6,-9],[252.6,47,4.2,3.6,-17],[257.6,45.4,4.2,3.6,-17],[262.5,43.9,4.2,3.6,-17],[267.5,42.3,4.2,3.6,-17],[272.5,40.8,4.2,3.6,-17],[277.2,39,4.2,3.6,-27],[281.8,36.6,4.2,3.6,-27],[286.4,34.2,4.2,3.6,-27],[291,31.8,4.2,3.6,-27],[295.7,29.5,4.2,3.6,-27],[300.3,26.9,4.2,3.6,-36],[304.5,23.9,4.2,3.6,-36],[308.8,20.8,4.2,3.6,-36],[221.4,51.3,4.2,3.6,2],[216.2,51.1,4.2,3.6,2],[211,51,4.2,3.6,2],[205.8,50.8,4.2,3.6,2],[200.7,50.1,4.2,3.6,9],[195.6,49.3,4.2,3.6,9],[190.4,48.5,4.2,3.6,9],[185.3,47.7,4.2,3.6,9],[180.3,46.5,4.2,3.6,16],[175.3,45.1,4.2,3.6,16],[170.3,43.7,4.2,3.6,16],[165.3,42.2,4.2,3.6,16],[160.3,40.8,4.2,3.6,16],[220.2,39.1,4.2,3.6,-178],[215,38.9,4.2,3.6,-178],[209.8,38.7,4.2,3.6,-178],[204.6,38.4,4.2,3.6,-171],[199.5,37.6,4.2,3.6,-171],[194.3,36.7,4.2,3.6,-171],[189.2,35.9,4.2,3.6,-171],[184,34.9,4.2,3.6,-164],[179,33.5,4.2,3.6,-164],[174,32,4.2,3.6,-164],[169,30.6,4.2,3.6,-164],[164,29.2,4.2,3.6,-164],[161.1,60.4,4.2,3.6,193],[165.9,61.4,4.2,3.6,190],[171,62.3,4.2,3.6,190],[176.1,63.2,4.2,3.6,190],[181.3,63.9,4.2,3.6,186],[186.5,64.4,4.2,3.6,186],[191.6,65,4.2,3.6,186],[196.7,65.4,4.2,3.6,181],[201.9,65.5,4.2,3.6,181],[207.1,65.6,4.2,3.6,181],[212.3,65.7,4.2,3.6,181],[217.5,65.8,4.2,3.6,181],[222.7,65.6,4.2,3.6,177],[233.7,64.7,4.2,3.6,172],[238.8,64,4.2,3.6,172],[244,63.3,4.2,3.6,172],[249.1,62.6,4.2,3.6,172],[254.2,61.8,4.2,3.6,171],[259.3,61,4.2,3.6,171],[264.5,60.1,4.2,3.6,168],[269.6,59,4.2,3.6,168],[274.6,57.9,4.2,3.6,164],[279.6,56.4,4.2,3.6,164],[284.6,55,4.2,3.6,164],[289.5,53.3,4.2,3.6,160],[294.4,51.5,4.2,3.6,160],[299.3,49.8,4.2,3.6,160],[304.2,48,4.2,3.6,160],[309.1,46.1,4.2,3.6,157],[313.9,44.1,4.2,3.6,157],[318.7,42.1,4.2,3.6,157],[323.5,40,4.2,3.6,157],[158.4,72.3,4.2,3.6,13],[163.4,73.4,4.2,3.6,10],[168.6,74.3,4.2,3.6,10],[173.7,75.1,4.2,3.6,10],[178.8,75.9,4.2,3.6,6],[184,76.4,4.2,3.6,6],[189.2,77,4.2,3.6,6],[194.2,77.5,4.2,3.6,4],[199.2,77.6,4.2,3.6,1],[204.4,77.7,4.2,3.6,1],[209.6,77.9,4.2,3.6,1],[214.8,78,4.2,3.6,1],[220.1,78,4.2,3.6,-3],[235.3,76.7,4.2,3.6,-8],[240.5,76,4.2,3.6,-8],[245.6,75.4,4.2,3.6,-8],[250.9,74.6,4.2,3.6,-8],[256,73.8,4.2,3.6,-9],[261.2,73,4.2,3.6,-9],[266.3,72.2,4.2,3.6,-12],[271.3,71.1,4.2,3.6,-12],[276.6,70,4.2,3.6,-13],[281.5,68.6,4.2,3.6,-16],[286.4,67.1,4.2,3.6,-16],[291.4,65.6,4.2,3.6,-20],[296.3,63.8,4.2,3.6,-20],[301.2,62.1,4.2,3.6,-20],[306.1,60.3,4.2,3.6,-20],[311.1,58.5,4.2,3.6,-22],[315.7,56.6,4.2,3.6,-23],[320.5,54.5,4.2,3.6,-23],[325.3,52.5,4.2,3.6,-23],[168.1,-42.7,4.2,3.6,-289],[168,-48.1,4.2,3.6,-253],[171.1,-52.4,4.2,3.6,-217],[176.1,-54.1,4.2,3.6,-181],[181.2,-52.6,4.2,3.6,-145],[184.4,-48.3,4.2,3.6,-109],[155.1,-1.3,4.2,3.6,-311],[153,-6.2,4.2,3.6,-275],[154.2,-11.4,4.2,3.6,-239],[158.2,-14.9,4.2,3.6,-203],[163.5,-15.3,4.2,3.6,-167],[305,5.7,4.2,3.6,-228],[309.6,3.1,4.2,3.6,-192],[314.9,3.7,4.2,3.6,-156],[318.8,7.2,4.2,3.6,-120],[319.9,12.4,4.2,3.6,-84],[317.7,17.3,4.2,3.6,-48],[154.9,41.5,4.2,3.6,-360],[149.9,39.8,4.2,3.6,-324],[146.8,35.5,4.2,3.6,-288],[146.8,30.2,4.2,3.6,-252],[149.9,25.9,4.2,3.6,-216],[155,24.3,4.2,3.6,-180],[153.4,73.8,4.2,3.6,-347],[148.8,71.1,4.2,3.6,-311],[146.7,66.2,4.2,3.6,-275],[147.9,61,4.2,3.6,-239],[151.9,57.5,4.2,3.6,-203],[157.2,57,4.2,3.6,-167],[327.1,35.8,4.2,3.6,-203],[332.4,35.4,4.2,3.6,-167],[336.9,38.1,4.2,3.6,-131],[339,43,4.2,3.6,-95],[337.8,48.2,4.2,3.6,-59],[333.7,51.7,4.2,3.6,-23],[738.8,-521.7,4.2,3.6,110],[745.6,-519.1,4.2,3.6,290],[735.4,-512.7,4.2,3.6,110],[742.2,-510.1,4.2,3.6,290],[732.1,-503.7,4.2,3.6,110],[738.9,-501.1,4.2,3.6,290],[728.7,-494.7,4.2,3.6,110],[735.5,-492.1,4.2,3.6,290],[725.4,-485.7,4.2,3.6,110],[732.2,-483.1,4.2,3.6,290],[722,-476.7,4.2,3.6,110],[728.8,-474.1,4.2,3.6,290],[718.7,-467.7,4.2,3.6,110],[725.5,-465.1,4.2,3.6,290],[715.3,-458.7,4.2,3.6,110],[722.1,-456.1,4.2,3.6,290]],hd=[[295.7,143.6,41,2.72],[284.9,144.6,41,2.72],[318.6,159.7,41,1.15],[319.7,171.1,41,1.15],[319.9,197,41,2.71],[312.1,204.5,41,2.71],[301.4,232.1,41,2.72],[292.6,240.8,41,2.72],[342.1,217.2,41,1.15],[349.7,225.7,41,1.15],[366.9,263.9,41,1.15],[368.1,275.5,41,1.15],[330.1,296.1,41,2.72],[318.1,297,41,2.72],[368.1,305.3,41,2.72],[356.8,306.3,41,2.72],[390.1,320.9,41,1.14],[391.4,332.9,41,1.14],[391.6,357,41,2.71],[383.4,365,41,2.71],[674.7,111.6,51,-.42],[705.3,95.8,51,-.42],[735.6,100.6,51,1.15],[702,124.6,51,-.42]],ud=[[[140.7,68.8],[134.8,94.3],[226.4,87.2],[225.5,82.5],[152.7,78.3],[146,74.7],[142.3,68],[145.1,57],[154,52.2],[179.1,58.8],[223.4,60.4],[222.5,56.2],[203.3,55.4],[151.1,45.5],[142,35.5],[144.7,24.5],[154.9,19.7],[186.7,30.7],[220.3,33.9],[181.6,23.6],[153.2,3.3],[148.9,-3.1],[151.4,-15.3],[164.1,-19.9],[170.9,-16.3],[177.2,-5.6],[191.7,4.1],[219.4,9.8],[219.8,5.5],[205.1,1],[185.5,-10.7],[163.6,-41.7],[166.9,-54.9],[173.7,-58.5],[181.3,-57.7],[187.2,-52.8],[190.8,-38.4],[200.1,-26.9],[227.1,-15.5],[238.1,-29.8],[233.9,-33.7],[210.7,-39.5],[197.2,-57.8],[163.5,-64],[155.7,-52],[139,24.7]],[[229.5,6.2],[229.3,8.9],[235.4,7.7],[252.2,.4],[269.8,-16.1],[279.4,-33.8],[290.3,-36.3],[296.1,-31.7],[297.5,-23.5],[288,-4.2],[278.5,7.3],[262.5,19.7],[229.3,33.4],[268.9,24.1],[290.5,13],[308.8,-1.5],[316.4,-.7],[322.3,4.1],[324.5,11.5],[322.3,18.8],[277.2,44.3],[232.3,55.5],[232.3,59.6],[284.7,50],[327.8,30.8],[338.8,33.5],[343.5,42.5],[341.4,51.1],[335.4,55.9],[278.4,74.5],[235.3,81.6],[235.6,85.9],[290.6,83],[350.7,56.9],[353.1,47],[295.6,-51.8],[262.1,-34],[259.8,-17],[251.5,-6.2],[240.7,3]],[[449.7,-85.5],[462.4,-78.2],[465.4,-67.9],[459.9,-64.6],[474.1,-66.4],[484.2,-62.3],[492.7,-52.7],[493.7,-61.3],[515.9,-71.4],[530.2,-72.4],[542,-58.7],[545.8,-64.4],[581.9,-80],[592.3,-75.3],[600.2,-59.5],[605.5,-62.2],[589.8,-96.5],[550,-82.6],[504,-81.2]],[[534.2,140.5],[512.2,157.8],[519.8,169.7],[536.4,214.4],[546.5,222.7],[556.8,224.1],[562.3,221.5],[571,226.4],[576.3,225.8],[581,220.5],[575.4,205.8],[559,193.6],[553.9,186],[549.8,140.6],[544.3,137.4]]],Nh=[[[292.4,-80],[363.4,48.7],[372.7,44.5],[383.4,48.8],[507.8,-1.2],[607.4,-49.3],[606.8,-57.7],[617.5,-63],[616.6,-72.7],[625.3,-75],[635.7,-113.9],[619.5,-118.2],[615,-106.6],[585.7,-95.4],[592.4,-77.9],[590.4,-72.2],[543,-52.8],[536.2,-55],[526.9,-77.3],[429.3,-39.1],[423.3,-42],[421.4,-51.2],[455.3,-65.3],[450.1,-79.8],[409.6,-65.1],[353,-36.5],[320.7,-88.5],[313.4,-85.3],[307.8,-88.7]],[[157.3,-63.7],[210.7,-64.5],[265.7,-48.7],[297.3,-70.3],[360.7,46.3],[356.5,59.7],[292.3,89.7],[130.7,102.7],[139.8,68],[139,21.3]],[[131.4,103.7],[133.1,125.1],[161.9,125.9],[164.7,151.7],[235.4,148.1],[274.5,235.9],[305.4,221.7],[267.6,138.4],[244.1,148.6],[237.8,146],[235.7,121.9],[239.4,116.4],[306.6,110.8],[348.3,203.2],[422.7,168.9],[371.9,57.5],[291.9,90.3]],[[286.5,288.2],[327.2,406.4],[344.1,400.6],[350.3,403.5],[410.2,379.4],[428.6,412.1],[430.6,433.8],[479.1,418.3],[473.6,389.1],[513.2,369.6],[422.9,169.5],[348.6,203.8],[408.9,336.7],[420.9,351.7],[419.4,358.8],[375.6,374.1],[340.4,299.4],[313.8,310.8],[300.9,283.1]],[[378.4,58.6],[423.8,168.6],[611.2,85.6],[634.1,74.1],[604.2,11.9],[624.5,-53.9],[609.7,-58.5],[603.8,-47],[511.2,-3.7],[500.7,7.8],[399.9,53.1]],[[424.1,169.1],[496.4,328.1],[504.7,330.3],[521.7,367.3],[644.3,312.5],[623.3,266.4],[553.3,298.3],[546.7,297.2],[477.6,145.4]],[[569.9,148.3],[644,310.5],[813.9,236.5],[792.4,189.9],[709.9,227.5],[703.3,226.4],[634.3,74.7],[580.8,99.7],[594.8,133.6]],[[549,-266.2],[602.9,-210.8],[639.8,-249],[619.6,-278],[619.6,-284.2],[665.8,-316.3],[670.7,-309],[651.9,-255.2],[697.1,-241],[745,-380.6],[712,-389.2],[694.7,-336.8],[688.8,-338.6],[670.7,-366.3],[590.9,-307],[587,-297.8]],[[703.5,-398.4],[765.9,-376.9],[771.4,-381.1],[781.4,-377.1],[804.8,-426.3],[833.6,-507.4],[783.3,-531],[777.1,-526.4],[763.6,-531],[757.4,-524.9],[740.5,-531.1],[732.7,-529.1],[705.9,-460.6],[707.4,-453.2],[718.2,-443.3]]];var[Nn,Un]=[600,700],Uh=[-940,50],fd=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e);return[[-n/2,s/2],[n/2,s/2],[n/2,-s/2],[-n/2,-s/2]].map(([l,o])=>[i+l*r-o*a,t+l*a+o*r])},px=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},mx=-23*Math.PI/180,Ga=(i,t)=>{let e=i.reduce((n,s)=>[n[0]+s[0]/i.length,n[1]+s[1]/i.length],[0,0]);return i.map(n=>{let s=Math.hypot(n[0]-e[0],n[1]-e[1]);return[e[0]+(n[0]-e[0])*(1+t/s),e[1]+(n[1]-e[1])*(1+t/s)]})},dd=i=>{let[t,e]=i.kd,n=Math.hypot(e[0]-t[0],e[1]-t[1]),s=[(e[0]-t[0])/n*25,(e[1]-t[1])/n*25],r=i.cot;return[[t,[r[0]-s[0],r[1]-s[1]]],[[r[0]+s[0],r[1]+s[1]],e]]},_e={O:[Nn,Un],R:[20,225,1150,870],eco:Uh,STYLE:{sb:["#ece6da","#48544c","#4b5a5f","#f4efe4","#3f5347"],gc:["#b9b0a7","#4f4845","#3c4a55","#d9d1c7","#8a5f45"],tr:["#c0ae9f","#5f4a40","#3f4b55","#dfd3c6","#7a5a48"],oc:["#dcd3c6","#5d4c42","#44525c","#f0e9dd","#6b5244"],pl:["#b3967a","#4b433d","#3b4850","#d2bda5","#b5793f"],"san-ho":["","","","#fff","#3f8f9b"],"ngoc-trai":["","","","#fff","#2f6f9f"],"kinh-do":["","","","#fff","#c39a3c"],"sao-bien":["","","","#fff","#d98a4a"],"co-xanh":["","","","#fff","#6b9a4b"],"hai-au":["","","","#fff","#7c6bb0"],"dao-dua":["","","","#fff","#3f9a72"],"cha-la":["","","","#fff","#a8553f"],kt:["","","","#fff","#c2387a"]},FIN:{sb:2,gc:2,tr:2,oc:2,pl:1},SITE:[[14,500],[140,476],[330,440],[505,415],[528,362],[620,322],[735,268],[822,238],[846,262],[880,352],[918,372],[962,470],[998,620],[1040,742],[1072,872],[1160,964],[1108,1012],[990,1060],[880,1098],[600,1092],[345,1090],[262,1e3],[118,690],[36,540]],cl:[["SB-L1","SB-Z1","SB-Z2","SB-L2"],["GC-L1","GC-Z1","GC-L2"],["GC-Z2","GC-L3","GC-Z3","GC-L4"],["OC-1","OC-2","OC-3","OC-4"],["TR-N1","TR-N2","TR-N3"],["TR-C1","TR-C2","TR-C3"],["TR-S1","TR-S2","TR-S3"],["PL-P1","PL-P2","PL-P3","PL-P5"]],thuyen:[[755,520],[748,545],[768,580],[781,612],[852,560],[842,528],[860,610],[826,778],[888,792],[1002,800],[985,745],[900,884],[955,862],[636,334],[744,296]],nen({g:i,k:t,X:e,Y:n,path:s,fill:r,spline:a,rect:l,E:o,D:h,rnd:c}){let m=(u,d,f)=>{s(i,u),i.strokeStyle=f,i.lineWidth=d*t,i.stroke()};r(o.rw,"#e6dcc2"),s(i,o.rw,1),i.strokeStyle="#cfc4a8",i.lineWidth=2*t,i.stroke(),(o.lang||[]).forEach(u=>r(u,"#8a9168")),o.bl.forEach(([,u,,d])=>{r(Ga(d,u==="med"?19:u==="mall"?7:6),"#cfc9bb"),u==="med"&&(r(Ga(d,15),"#86a866"),r(Ga(d,7),"#d9d3c5")),u==="school"&&r(Ga(d,-8),"#9dba74")}),Object.entries(o.ranh).forEach(([u,d])=>{r(d,{ven:"#d9cdb6",kt:"#b9b2a6",lhk:"#b7a795"}[u]||"#8dac69"),s(i,d,1),i.strokeStyle="#d3ccbc",i.lineWidth=2*t,i.stroke()}),o.dnt.forEach(u=>{m(a(u,!1),6.4,"#d3ccbc"),m(a(u,!1),3.4,"#83878a")});for(let[u,d]of Object.entries(o.kn)){let f=u==="kt"||u==="ven"||u==="lhk";f||(d.forEach(M=>r(l(M[0],M[1],M[4]*Math.PI/180,M[2]+9,M[3]+8.4),"#83878a")),d.forEach(M=>r(l(M[0],M[1],M[4]*Math.PI/180,M[2]+2.6,M[3]+2.4),"#cdc7b9"))),d.forEach(M=>r(l(M[0],M[1],M[4]*Math.PI/180,M[2]+.8,M[3]+.6),f?"#c8bfae":"#86a065"))}o.nt.forEach(([u,d,f])=>r(l(u,d,f*Math.PI/180,6.6,6.6),"#86a86a")),o.cv.forEach(u=>{r(u,"#7fa65a"),s(i,u,1),i.strokeStyle="#e6dfcf",i.lineWidth=1.5*t,i.stroke();let d=(M,g,p)=>[u[M][0]+(u[g][0]-u[M][0])*p,u[M][1]+(u[g][1]-u[M][1])*p],f=[(u[0][0]+u[2][0])/2,(u[0][1]+u[2][1])/2];for(let[M,g]of[[d(0,1,.25),d(3,2,.7)],[d(0,1,.75),d(3,2,.3)],[d(0,3,.5),d(1,2,.5)]])i.beginPath(),i.moveTo(e(M[0]),n(M[1])),i.quadraticCurveTo(e(f[0])+4*t,n(f[1])-3*t,e(g[0]),n(g[1])),i.strokeStyle="#ece5d4",i.lineWidth=1.3*t,i.stroke()}),o.ep.forEach(u=>{r(u,"#84ad5c"),s(i,u,1),i.strokeStyle="#ece5d4",i.lineWidth=2.4*t,i.stroke()}),s(i,a(o.epl,!1,8)),i.strokeStyle="#ece5d4",i.lineWidth=2.6*t,i.stroke(),r(o.qt,"#e6dac4"),s(i,o.qt,1),i.strokeStyle="#cdbf9f",i.lineWidth=1.2*t,i.stroke();{let u=(d,f,M,g,p,y=0)=>{i.beginPath(),i.ellipse(d,f,M,g,y,0,7),i.fillStyle=p,i.fill()};i.save(),i.translate(e(o.cot[0]),n(o.cot[1])),i.rotate(mx),i.scale(t,t);for(let d of[-1,1]){for(let f of[-12,12])u(d*24,f,9.4,9.4,"#7fa658"),u(d*24,f,6.8,6.8,"#efe5d2"),u(d*24,f,5.2,5.2,"#86ad5e"),u(d*24,f,2.2,2.2,"#dc8fb0");u(d*13,19,5,2.6,"#7fa658",d*.5),u(d*13,-19,5,2.6,"#7fa658",-d*.5),u(d*32.4,0,1.9,5,"#dc8fb0")}u(0,0,17,17,"#f0e6d4"),i.lineWidth=.8,i.strokeStyle="#d2a9a4";for(let d of[16.2,12.4])i.beginPath(),i.arc(0,0,d,0,7),i.stroke();for(let d=0;d<24;d++)i.save(),i.rotate(d/24*6.283),i.fillStyle=d%2?"#e2c9b4":"#e8a9b8",i.beginPath(),i.ellipse(0,-14.3,1,1.7,0,0,7),i.fill(),i.restore();u(0,0,9.6,9.6,"#d8c8aa"),u(0,0,8.4,8.4,"#7cc4d2"),u(0,0,6,6,"#efe7d6"),u(0,0,4.2,4.2,"#d2b98a"),i.restore()}m(o.hl,15,"#929a6d")},nen2({g:i,k:t,X:e,Y:n,path:s,E:r,spline:a}){let l=(c,m,u,d)=>{s(i,c),i.strokeStyle=u,i.lineWidth=m*t,i.lineCap="butt",d&&i.setLineDash(d.map(f=>f*t)),i.stroke(),i.setLineDash([]),i.lineCap="round"},o=a(r.sanho,!1);l(o,5.6,"#7ba457"),l(o,1.3,"#e9e1cf"),dd(r).forEach(c=>{l(c,12,"#ddd2bd"),l(c,5,"#86ad5e"),l(c,1.2,"#f0e9da"),[-4.3,4.3].forEach(m=>{let[u,d]=c,f=Math.hypot(d[0]-u[0],d[1]-u[1]),M=[-(d[1]-u[1])/f*m,(d[0]-u[0])/f*m];l([[u[0]+M[0],u[1]+M[1]],[d[0]+M[0],d[1]+M[1]]],.5,"#b59a6a",[2.4,1.6])})});{let[c,m]=r.vx;for(let[u,d]of[[13.4,"#d3ccbc"],[11.8,"#62676b"],[7,"#d3ccbc"],[6.2,"#7ba457"],[2.8,"#d9a441"]])i.beginPath(),i.arc(e(c),n(m),u*t,0,7),i.fillStyle=d,i.fill()}let h=(c,m,u,d,f,M,g)=>{i.save(),i.translate(e(c),n(m)),i.beginPath(),i.arc(0,0,u*t,0,7),i.fillStyle=f,i.fill();for(let p=0;p<d;p++)i.save(),i.rotate(p/d*6.283),i.beginPath(),i.ellipse(0,-u*.55*t,u*.2*t,u*.42*t,0,0,7),i.fillStyle=p%2?M:g,i.fill(),i.restore();i.beginPath(),i.arc(0,0,u*.3*t,0,7),i.fillStyle="#9fd6de",i.fill(),i.restore()};h(...r.ktq,13,10,"#f1e6d6","#e39a5c","#c9d7da"),h(...r.hoa,11,12,"#efe6d2","#b9a27e","#d7c6a4");{let c=r.nk.find(m=>m[0]==="nhan");if(c){i.save(),i.translate(e(c[1]),n(c[2])),i.rotate(c[5]*Math.PI/180);let m=c[3]*t,u=c[4]*t;for(let d=0;d<10;d++)i.fillStyle=d%2?"#8fbb62":"#79a54f",i.fillRect(-m/2+m*d/10,-u/2,m/10+1,u);i.restore()}}},dem({n:i,nk:t,RX:e,RY:n,E:s}){i.shadowBlur=0;let r=(a,l)=>{i.beginPath(),a.forEach((o,h)=>i[h?"lineTo":"moveTo"]((o[0]-e)*t,(o[1]-n)*t)),i.closePath(),i.fillStyle=l,i.fill()};Object.entries(s.ranh).forEach(([a,l])=>r(l,a==="kt"||a==="ven"||a==="lhk"?"#9a5f26":"#1f2410"));for(let[a,l]of Object.entries(s.kn))["kt","ven","lhk"].includes(a)||l.forEach(o=>r(fd(o[0],o[1],o[4]*Math.PI/180,o[2]+7,o[3]+7),"#74461b"));for(let a of Object.values(s.kn))a.forEach(l=>r(fd(l[0],l[1],l[4]*Math.PI/180,l[2],l[3]),"#1c1108"));s.cv.forEach(a=>r(a,"#3c2c12")),s.ep.forEach(a=>r(a,"#2e2610")),r(s.qt,"#8a5a24"),i.lineWidth=12*t,i.strokeStyle="#8f5c26",i.beginPath(),s.kd.forEach((a,l)=>i[l?"lineTo":"moveTo"]((a[0]-e)*t,(a[1]-n)*t)),i.stroke()},chiem({op:i,o:t,rect:e,E:n}){Object.values(n.ranh).forEach(s=>{i(s,1),t.fill()}),n.nt.forEach(([s,r,a])=>{i(e(s,r,a*Math.PI/180,7,7),1),t.fill()}),n.dnt.forEach(s=>{i(s),t.lineWidth=6,t.stroke()}),i(n.qt,1),t.fill(),i(n.kd),t.lineWidth=12,t.stroke(),t.beginPath(),t.arc(n.vx[0]-_e.R[0],n.vx[1]-_e.R[1],14,0,7),t.fill();{let[s,r]=n.cauDT,a=Math.hypot(r[0]-s[0],r[1]-s[1]);i(e((s[0]+r[0])/2,(s[1]+r[1])/2,Math.atan2(r[1]-s[1],r[0]-s[0]),a+17,17),1),t.fill()}},cay({add:i,scat:t,inP:e,rnd:n,low:s,tp:r,pp:a,free:l,along:o,E:h}){let c=s?.55:1,m=(u,d,f=r,M=.7)=>{let g=u.map(_=>_[0]),p=u.map(_=>_[1]),y=Math.min(...g),x=Math.max(...g),S=Math.min(...p),T=Math.max(...p),v=(x-y)*(T-S)*d*c;for(let _=0;_<v;_++){let E=y+n()*(x-y),H=S+n()*(T-S);e(u,E,H)&&f.push([E,H,M+n()*.55])}};h.cv.forEach(u=>m(u,.035)),h.ep.forEach(u=>{m(u,.012),o([...u,u[0]],-2.4,s?9:5,(d,f)=>r.push([d,f,.85+n()*.4]))}),h.bl.forEach(([,u,,d])=>{if(u==="mall")return;let f=Ga(d,u==="med"?11:3);o([...f,f[0]],0,s?10:6,(M,g)=>r.push([M,g,.8+n()*.4]))}),h.xanh.forEach(([u,d])=>t(u,d)),h.lots.forEach(u=>{let d=u.reduce((g,p)=>g+p[0],0)/u.length,f=u.reduce((g,p)=>g+p[1],0)/u.length,M=u.map(g=>{let p=Math.hypot(g[0]-d,g[1]-f),y=Math.max(.2,1-3.4/p);return[d+(g[0]-d)*y,f+(g[1]-f)*y]});o([...M,M[0]],0,s?11:6,(g,p)=>n()<.8&&r.push([g,p,.8+n()*.45]))}),(h.lang||[]).forEach(u=>t(u,.03)),t(h.rw,.004);{let u=[...h.rw,h.rw[0]];o(u,3,s?9:5.5,(d,f)=>l(d,f)&&a.push([d,f,1+n()*.5])),o(u,-3,s?9:5.5,(d,f)=>l(d,f)&&a.push([d,f,1+n()*.5]))}o(h.sanho,0,s?11:6,(u,d)=>a.push([u+n()*2-1,d,1+n()*.35])),dd(h).forEach(u=>{o(u,0,s?12:7,(d,f)=>a.push([d,f,1.05+n()*.25]));for(let d of[-5.4,5.4])o(u,d,s?12:7,(f,M)=>r.push([f,M,.62+n()*.2]))}),h.dnt.forEach(u=>[-2.6,2.6].forEach(d=>o(u,d,s?9:5,(f,M)=>a.push([f,M,.7+n()*.3]))))},rieng({S:i,mat:t,low:e,night:n,Geo:s,col:r,box:a,rect:l,tex:o,mkc:h,rnd:c,E:m,along:u,inst:d,spline:f,vm:M,o3:g,cT:p,tree:y}){let x=(U,I,z,V,N=0)=>(U.position.set(I-Nn,z,V-Un),U.rotation.y=N,U.castShadow=!0,U.receiveShadow=!0,i.add(U),U),S=new s,T=U=>U.map(I=>[I[0]-Nn,I[1]-Un]),v=(U,I,z,V,N,R,$,D,B)=>a(S,S,U-Nn,I-Un,z,V,N,R,$,r(D),r(B||D));for(let U of["ven","lhk"]){let I=Lh(e),[z,V]=Dh(U,m.kn[U],e),N=t(e,{map:I.map,roughnessMap:I.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:I.lit,emissiveIntensity:0});n.push([N,"emissiveIntensity",0,.95]);for(let[R,$]of[[z,N],[V,t(e,{vertexColors:!0,roughness:.85})]]){let D=new re(R,$);D.castShadow=D.receiveShadow=!0,i.add(D)}}{let U=[];for(let[N,R]of Object.entries(m.kn)){let $=e?13:N==="kt"||N==="ven"?6.4:4.9;R.forEach(D=>{let B=D[4]*Math.PI/180,Y=Math.cos(B),Z=Math.sin(B);[[D[5],1],[D[6],-1]].forEach(([j,k])=>{if(!j)return;let Q=k*(D[3]/2+.55);for(let at=-D[2]/2+1.2+c()*2;at<D[2]/2-.6;at+=$*(.8+c()*.4))U.push([D[0]+at*Y-Q*Z,D[1]+at*Z+Q*Y,.55+c()*.35,N==="kt"&&c()<.7])})})}m.qt.forEach((N,R)=>{let $=m.qt[(R+1)%4],D=m.cot,B=Math.hypot($[0]-N[0],$[1]-N[1]);for(let Y of[.93,.84])for(let Z=2;Z<B;Z+=e?9:5){let j=N[0]+($[0]-N[0])*Z/B,k=N[1]+($[1]-N[1])*Z/B;Math.abs(Z-B/2)>5&&U.push([D[0]+(j-D[0])*Y,D[1]+(k-D[1])*Y,.7+c()*.3,R%2===0&&Y<.9])}});let I=new Ai(1.15,0),z=I.attributes.position,V=[];for(let N=0;N<z.count;N++){let R=(z.getY(N)+1.15)/2.3,$=.13+R*.24,D=.24+R*.27,B=.1+R*.1;V.push($,D,B)}I.setAttribute("color",new xe(V,3)),d(I,M,U,(N,R,$)=>{g.position.set(N[0]-Nn,N[2]*1.9,N[1]-Un),g.rotation.set(0,c()*6.28,0),g.scale.set(N[2],N[2]*1.25,N[2]),N[3]?$.setColorAt(R,p.setRGB(3.2+c()*.7,1.35+c()*.35,3.9+c()*.9)):$.setColorAt(R,p.setHSL(.19+c()*.11,.2+c()*.25,.66+c()*.3))})}if(!e){let U=[];for(let[I,z]of Object.entries(m.kn))I!=="lhk"&&I!=="ven"&&z.forEach(V=>{let N=V[4]*Math.PI/180,R=Math.cos(N),$=Math.sin(N);[[V[5],1],[V[6],-1]].forEach(([D,B])=>{if(!D)return;let Y=B*(V[3]/2+1.75);for(let Z=-V[2]/2+2;Z<V[2]/2-2;Z+=2.1)c()<.13&&U.push([V[0]+Z*R-Y*$,V[1]+Z*$+Y*R,N])})});d(Qn([new dn(1.55,.42,.72).translate(0,.36,0),new dn(.85,.32,.64).translate(-.08,.72,0)]),t(e,{roughness:.4}),U,(I,z,V)=>{g.position.set(I[0]-Nn,0,I[1]-Un),g.rotation.set(0,-I[2],0),g.scale.setScalar(1),V.setColorAt(z,p.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][c()*6|0]))})}let _=t(e,{color:11571046,roughness:.95,flatShading:!0}),E=t(e,{color:14724450,roughness:.7,emissive:16747050,emissiveIntensity:0});n.push([E,"emissiveIntensity",0,.5]);{let[U,I]=m.nui,z=(D,B,Y,Z)=>{let j=new re(new Ai(Y,e?0:1),_);x(j,D,Z,B,c()*6),j.scale.set(1,.75+c()*.6,.8+c()*.4)};for(let D=0;D<(e?26:54);D++){let B=c()*6.283,Y=Math.sqrt(c());z(U+Math.cos(B)*Y*11.5,I+Math.sin(B)*Y*11,1.9+(1-Y)*3+c()*1.5,(1-Y)*3.6)}m.suon.forEach(([D,B])=>{let Y=e?4:7;for(let Z=0;Z<Y;Z++){let j=Z/(Y-1);z(D[0]+(B[0]-D[0])*j,D[1]+(B[1]-D[1])*j,2.1-j*1.1+c()*.5,.5-j*.3)}});let V=(D,B,Y,Z,j,k)=>{for(let at=0;at<Z;at++){let ut=at/Z*6.283+.5;x(new re(new Ve(.48,.62,j,7),E),D+Math.cos(ut)*Y,k+j/2,B+Math.sin(ut)*Y)}let Q=new re(new vr(Y,.55,4,Z).rotateX(Math.PI/2),E);x(Q,D,k+j,B,-.5)};V(U+2.2,I+1.5,2.9,5,8.2,5.2),V(U-4.6,I+3,2.2,4,5.2,4.4),x(new re(new Ve(3.4,3.8,1,12),E),U+2.2,5.1,I+1.5);for(let[D,B]of[[-3,-6],[5,-5.4]])x(new re(new Ve(.5,.65,4.6,7),E),U+D,5.4,I+B),x(new re(new Ve(1.5,1.1,.6,9),E),U+D,7.9,I+B);let[N,R]=h(64,128);R.fillStyle="#bfe9f2",R.fillRect(0,0,64,128);for(let D=0;D<60;D++)R.fillStyle=`rgba(255,255,255,${.25+c()*.5})`,R.fillRect(c()*64,c()*60,1+c()*2,30+c()*90);let $=new re(new vn(6.4,6),t(e,{map:o(N),roughness:.3,side:We,emissive:6738175,emissiveIntensity:0}));n.push([$.material,"emissiveIntensity",0,.35]),$.position.set(m.thac[0]-Nn,2.9,m.thac[1]-Un),$.rotation.set(-.25,Math.PI+m.thac[2],0,"YXZ"),i.add($)}{let U=t(e,{color:11102524,roughness:.95}),I=t(e,{color:12883290,roughness:.95}),z=t(e,{color:15324072,emissive:16756810,emissiveIntensity:0});n.push([z,"emissiveIntensity",0,1]),m.la.forEach(([V,N,R,$],D)=>{if(x(new re(new Ve(R*.8,R*.8,R*.42,14),z),V,R*.21,N),$){let B=x(new re(new Ti(R*1.15,18,8,0,6.3,0,1.571),I),V,R*.34,N);B.scale.y=.78}else x(new re(new pn(R*1.15,R*.95,14),D%3===1?I:U),V,R*.42+R*.47,N)})}let H=["#e2493c","#f08a2c","#f5cf3a","#4fae63","#2f95d3","#6a5bc0"],P=(U,I,z,V,N,R,$,D)=>{let B=I[0]-U[0],Y=I[1]-U[1],Z=Math.hypot(B,Y),j=Math.atan2(Y,B),k=8;for(let at=0;at<k;at++){let ut=(at+.5)/k,rt=z*Math.sin(Math.PI*ut)+.9;v(U[0]+B*ut,U[1]+Y*ut,j,Z/k+.25,V,rt-.5,rt,N,"#efe9dc")}let Q=[];for(let at=0;at<R;at++){let ut=(at+.5)/R,rt=z*Math.sin(Math.PI*ut)+.7,Vt=$*(.62+.38*Math.abs(Math.sin(ut*Math.PI*2.5))),nt=new vr(Vt,.16,e?4:6,e?10:18,Math.PI).rotateY(Math.PI/2-j).translate(U[0]+B*ut-Nn,rt,U[1]+Y*ut-Un),X=r(D[at%D.length]),lt=[];for(let _t=0;_t<nt.attributes.position.count;_t++)lt.push(...X);nt.setAttribute("color",new xe(lt,3)),Q.push(nt)}if(Q.length){let at=t(e,{vertexColors:!0,roughness:.45,emissive:16777215,emissiveIntensity:0});at.emissive.set(16754250),n.push([at,"emissiveIntensity",0,.28]);let ut=new re(Qn(Q),at);ut.castShadow=!0,i.add(ut)}};m.cau.forEach(([U,I],z)=>P(U,I,2.2,3.2,"#d8cfbd",z?9:20,z?2.3:3.6,z===1?["#f4efe2","#e7d7b4"]:z?["#f4f6f6","#9fd6de"]:H)),cd({S:i,low:e,night:n,mat:t,box:a},m.cauDT),P(...m.cauS,4,3.4,"#d6c7ae",16,3,H),m.cauV.forEach(([U,I])=>P(U,I,1.5,2,"#e8dcc4",0,0,H));{let[U,I,z]=m.cong,V=Math.cos(z),N=Math.sin(z);for(let R of[-3.4,3.4])v(U+V*R,I+N*R,z,1.5,1.5,0,6,"#c9a26a","#a67f4c"),v(U+V*R,I+N*R,z,2.2,2.2,0,1.2,"#a67f4c");v(U,I,z,9,1,5.6,6.6,"#8a5f38","#a9763f")}{let U=t(e,{color:10119999,roughness:.9});m.truot.forEach(([I,z,V,N,R],$)=>{let D=[V-I,N-z],B=[-D[1]*.2,D[0]*.2],Y=[0,.1,.25,.4,.55,.7,.85,1].map(j=>{let k=Math.sin(j*6.283*($%2?1:.5))*($%3?1:-1);return new J(I+D[0]*j+B[0]*k-Nn,R*(1-j)**1.2+.6,z+D[1]*j+B[1]*k-Un)}),Z=new re(new Ls(new ds(Y),e?12:26,.62,5),t(e,{color:["#2f74c9","#e23b34","#f2c32f","#2aa57a","#e8772e","#2f9ccf"][$%6],roughness:.35}));Z.castShadow=!0,i.add(Z),$%2===0&&(x(new re(new dn(2.4,R,2.4),U),I,R/2,z,.4),x(new re(new pn(2.4,2,4),t(e,{color:11102524})),I,R+1.4,z,.4+Math.PI/4))})}{let U=[];m.o.forEach(([I,z,V])=>{for(let N=0;N<(e?7:16);N++)U.push([I+(c()-.5)*V*2,z+(c()-.5)*V*1.4])}),d(new pn(1.15,.6,8).translate(0,1.5,0),t(e,{roughness:.8}),U,(I,z,V)=>{g.position.set(I[0]-Nn,0,I[1]-Un),g.rotation.set(0,c()*6,0),g.scale.setScalar(.9+c()*.4),V.setColorAt(z,p.set(["#e8453c","#ffc42e","#2fa8d8","#ffffff","#f2792b","#3fae6a"][z%6]))})}{let U=t(e,{color:13120812,roughness:.7,emissive:16726560,emissiveIntensity:0}),I=[],z=new pn(2,1.3,8);n.push([U,"emissiveIntensity",0,.75]);let V=m.kn.lhk;for(let N=0;N+1<V.length;N+=2){let R=V[N],$=V[N+1],D=(R[4]+$[4])/2*Math.PI/180,B=Math.cos(D),Y=Math.sin(D),Z=(R[0]+$[0])/2,j=(R[1]+$[1])/2,k=Math.hypot(R[0]-$[0],R[1]-$[1])/2-2.6;for(let Q of[-.3,.05,.36]){let at=Z+Q*R[2]*B,ut=j+Q*R[2]*Y;x(new re(z,U),at,3.1,ut),x(new re(new Ve(1.3,1.4,2.5,8),E),at,1.25,ut)}for(let Q=-R[2]/2+3;Q<R[2]/2-2;Q+=4)for(let at=-k;at<=k;at+=1.3)I.push([Z+Q*B-at*Y,j+Q*Y+at*B,4.3+Math.abs(at)/k*.7])}d(new Ti(.34,6,5),U,I,(N,R,$)=>{g.position.set(N[0]-Nn,N[2],N[1]-Un),g.rotation.set(0,0,0),g.scale.set(1,1.2,1),$.setColorAt(R,p.set("#ffffff"))})}{let[U,I]=m.cot,z=t(e,{color:15326400,roughness:.5,emissive:16757575,emissiveIntensity:0}),V=t(e,{color:14066492,roughness:.35,metalness:.5,emissive:16757575,emissiveIntensity:0});n.push([z,"emissiveIntensity",0,.55],[V,"emissiveIntensity",0,1]),x(new re(new Ve(3.6,4.4,1.6,8),z),U,.8,I),x(new re(new Ve(.85,1.5,13.4,8),z),U,8.2,I);for(let N of[4,8,12])x(new re(new Ve(1.75,1.75,.35,8),V),U,N,I);x(new re(new Ve(1.9,.8,1.5,8),V),U,15.4,I),x(new re(new pn(.5,2.6,6),V),U,17.4,I)}{let[U,I]=m.ktq,z=t(e,{color:9425884,roughness:.15,metalness:.3,emissive:5883864,emissiveIntensity:0}),V=t(e,{color:14707260,roughness:.6,side:We,emissive:16742970,emissiveIntensity:0});n.push([z,"emissiveIntensity",0,.7],[V,"emissiveIntensity",0,.5]),x(new re(new Ve(3.4,3.4,2,12),z),U,1,I),x(new re(new pn(4.4,1.6,12,1,!0),V),U,2.9,I);let[N,R]=m.dong,$=t(e,{color:11818298,roughness:.8,emissive:16751178,emissiveIntensity:0}),D=t(e,{color:15918799,roughness:.7,emissive:16760938,emissiveIntensity:0});n.push([$,"emissiveIntensity",0,.28],[D,"emissiveIntensity",0,.6]),x(new re(new dn(3.6,17,3.6),$),N,8.5,R,.4),x(new re(new dn(4.2,4,4.2),D),N,19,R,.4),x(new re(new dn(4.8,.6,4.8),D),N,21.2,R,.4),x(new re(new pn(3,6,4),t(e,{color:4161394,roughness:.7})),N,24.5,R,.4+Math.PI/4)}{let U=m.bl.find(j=>j[1]==="mall")[3],I=10,z=U.reduce((j,k)=>[j[0]+k[0]/4,j[1]+k[1]/4],[0,0]);U.forEach((j,k)=>{let Q=U[(k+1)%4],at=Math.hypot(Q[0]-j[0],Q[1]-j[1]),ut=Math.atan2(Q[1]-j[1],Q[0]-j[0]);for(let rt of[2.3,4.7])v((j[0]+Q[0])/2,(j[1]+Q[1])/2,ut,at+.5,.7,rt,rt+.28,"#c9b28a");for(let rt=5;rt<at-3;rt+=5)v(j[0]+(Q[0]-j[0])*rt/at,j[1]+(Q[1]-j[1])*rt/at,ut,.5,.6,0,7.1,"#e6dccb")});let V=Math.atan2(U[1][1]-U[0][1],U[1][0]-U[0][0]),N=Math.cos(V),R=Math.sin(V),$=(j,k)=>[z[0]+j*N-k*R,z[1]+j*R+k*N];for(let[j,k,Q,at]of[[-20,21,16,4],[0,21,16,4],[20,21,16,4],[-20,-21,16,4],[20,-21,16,4]]){let ut=$(j,k);v(ut[0],ut[1],V,Q,at,I,I+.8,"#9fc9d2","#bfe3ea")}for(let j=0;j<16;j++){let k=$(-29+j%8*8.2,j<8?-28.5:28.5);v(k[0],k[1],V,3,2.2,I,I+1.2,"#c4c8c9","#d6d9d9")}let D=t(e,{color:8830155,roughness:.12,metalness:.35,emissive:16765578,emissiveIntensity:0});n.push([D,"emissiveIntensity",0,.8]),x(new re(new Ve(7.5,7.5,11,28),D),U[1][0]-2,5.5,U[1][1]+2),x(new re(new Ve(8.2,8.2,.5,28),t(e,{color:15986144})),U[1][0]-2,11.2,U[1][1]+2);let[B,Y]=h(512,96);Y.fillStyle="#b3202a",Y.fillRect(0,0,512,96),Y.fillStyle="#fff",Y.font='700 58px "Be Vietnam Pro", Arial, sans-serif',Y.textAlign="center",Y.textBaseline="middle",Y.fillText("VINCOM MEGA MALL",256,51,480);let Z=new xn({map:o(B)});[[2,3],[1,2],[0,1]].forEach(([j,k])=>{let Q=U[j],at=U[k],ut=Math.hypot(at[0]-Q[0],at[1]-Q[1]),rt=(Q[0]+at[0])/2,Vt=(Q[1]+at[1])/2,nt=rt-z[0],X=Vt-z[1],lt=Math.hypot(nt,X),_t=new re(new vn(17,2.5),Z);_t.position.set(rt+nt/lt*.7-Nn,5.95,Vt+X/lt*.7-Un),_t.rotation.y=Math.atan2(nt,X),i.add(_t)})}{let[U,I]=m.kd,z=Math.atan2(I[1]-U[1],I[0]-U[0]);for(let V of[U,I])for(let N of[-6.4,6.4])v(V[0]-Math.sin(z)*N,V[1]+Math.cos(z)*N,z,1.6,1.6,0,6.4,"#eadfc8","#c9a24a")}{let U=[];(m.lang||[]).forEach(z=>{let V=z.map(Z=>Z[0]),N=z.map(Z=>Z[1]),R=Math.min(...V),$=Math.max(...V),D=Math.min(...N),B=Math.max(...N),Y=($-R)*(B-D)/(e?90:42);for(let Z=0;Z<Y;Z++){let j=R+c()*($-R),k=D+c()*(B-D),Q=z,at=!1;for(let ut=0,rt=Q.length-1;ut<Q.length;rt=ut++)Q[ut][1]>k!=Q[rt][1]>k&&j<(Q[rt][0]-Q[ut][0])*(k-Q[ut][1])/(Q[rt][1]-Q[ut][1])+Q[ut][0]&&(at=!at);at&&U.push([j,k,c()<.6?.25:1.8])}});let I=new yn(new dn(1,1,1).translate(0,.5,0),new rn,U.length);U.forEach((z,V)=>{g.position.set(z[0]-Nn,0,z[1]-Un),g.rotation.set(0,z[2]+c()*.3,0),g.scale.set(2.6+c()*2.2,2+c()*2.6,2+c()*1.4),g.updateMatrix(),I.setMatrixAt(V,g.matrix),I.setColorAt(V,p.set(["#c6bda9","#b5ab98","#a5695a","#cfc6b6","#98a0a4","#b08a74","#8b5d50"][c()*7|0]))}),I.castShadow=I.receiveShadow=!0,i.add(I)}let W=new re(S.build(),t(e,{vertexColors:!0,roughness:.8}));W.castShadow=W.receiveShadow=!0,i.add(W)},xq:{tam:[600,660],vanh:[640,470],mep:()=>!1,out:i=>{let t=[[-1448,804],[-696,711],[18,520]],e=[[832,269],[900,218],[975,145],[1093,39],[1196,-54]];return[[14,[[-3266,-3622],[-1295,-2382],[-752,-2152],[358,-1302],[700,-777],[924,-601],[957,-559],[1017,-428],[1207,-31],[1287,122],[1634,498],[2145,828],[3160,1274],[4634,1978]]],[16,i(t,2600)],[16,e],[11,[[534,420],[505,350],[452,222],[330,-72],[300,-160]]],[8,[[1156,960],[1320,1010],[1900,1180],[3600,1500]]]]},river:[[-4700,-4300],[-3568,-3041],[-2939,-1873],[-2222,-1335],[-1640,-796],[-2313,372],[-2582,998],[-2300,2200],[-2041,3779],[-1900,5200]],canal:[[-1916,-292],[-1420,-295],[-1302,-276],[-1176,-212],[-1053,-155],[-917,-136],[-848,-130],[-715,-151],[-574,-178],[-444,-202],[-320,-242],[-255,-270],[-181,-262],[-159,-194],[-130,-148],[7,-167],[80,-152],[216,-149],[285,-146],[354,-132],[425,-116],[493,-105],[558,-107],[615,-141],[680,-167],[747,-142],[805,-97],[855,-48],[905,-3],[960,47],[1007,98],[1044,157],[1138,258],[1239,354],[1322,470],[1353,606],[1389,735],[1456,851],[1529,962],[1684,1228],[2100,1900],[3e3,3400]],lanes:[[[-775,443],[-696,711],[-563,1053],[-300,1900],[-200,3600]],[[-1260,-418],[-1100,300],[-900,760]],[[1040,742],[1300,700],[1574,508]],[[345,1090],[420,1500],[380,2300],[700,3600]],[[880,1098],[1050,1400],[1600,1900]]],lang:[[-110,640,120],[-60,860,125],[40,1010,120],[-250,760,130],[180,1180,120],[420,1230,120],[700,1230,125],[960,1190,120],[1180,1110,105],[1130,760,110],[1160,560,110],[1080,420,95],[1030,300,90],[1300,880,120],[-130,380,110],[-260,520,110],[1290,640,100],[1180,180,100]],thua:(i,t)=>i>-300&&i<1100&&t>-500&&t<480,ecoCum:[[-250,-170,6],[-120,-250,5],[40,-190,6],[170,-80,6],[250,60,5],[120,110,5],[-40,20,5],[-190,60,5],[60,230,5],[200,240,4],[-120,210,4]],den:[-260,900,90,380],quang:[[Uh[0]-200,Uh[1],1150,160],[-1900,-2200,3e3,460]],cum:hd,tranh:(i,t)=>Nh.some(e=>px(e,i,t)),ve({g:i,k:t,X:e,Y:n,P:s,det:r}){let a=(l,o)=>{s(l,1),i.fillStyle=o,i.fill()};Nh.forEach(l=>a(l,"#8f9484")),ud.forEach(l=>a(l,"#4f97a5")),r&&Ql.forEach(([l,o,h,c,m])=>{i.save(),i.translate(e(l),n(o)),i.rotate(m*Math.PI/180),i.fillStyle="#c9c2b2",i.fillRect(-(h/2+1.2)*t,-(c/2+1.2)*t,(h+2.4)*t,(c+2.4)*t),i.restore()})},veDem({g:i,k:t,X:e,Y:n,rnd:s,pick:r}){Ql.forEach(([a,l,o,h,c])=>{let m=c*Math.PI/180,u=Math.cos(m),d=Math.sin(m);for(let f=-o/2;f<o/2;f+=5)for(let M of[-6,6])s()<.45||(i.globalAlpha=.4+s()*.5,i.fillStyle=r(["#ffca7a","#ffb65c","#ffe2b0"]),i.fillRect(e(a+f*u-M*d),n(l+f*d+M*u),Math.max(1,1.5*t),Math.max(1,1.5*t)))}),i.globalAlpha=1},them({S:i,night:t,low:e,rnd:n,o3:s,cT:r}){let a=Ql,l=new dn(1,1,1).translate(0,.5,0),o=l.attributes.normal,h=[];for(let u=0;u<o.count;u++){let d=o.getY(u)>.5?[.42,.44,.47]:[.95,.92,.86];h.push(...d)}l.setAttribute("color",new xe(h,3));let c=new rn({vertexColors:!0,emissive:16754784,emissiveIntensity:0});t.push([c,"emissiveIntensity",0,.03]);let m=new yn(l,c,a.length);a.forEach(([u,d,f,M,g],p)=>{s.position.set(u-Nn,-.6,d-Un),s.rotation.set(0,-g*Math.PI/180,0),s.scale.set(f,5.6+n()*.8,M),s.updateMatrix(),m.setMatrixAt(p,s.matrix),m.setColorAt(p,r.set(["#ffffff","#fbf3e6","#f4eadc","#eef0f0"][n()*4|0]))}),m.castShadow=!e,i.add(m)}},TYPES:{a:"m\u1ECDi lo\u1EA1i",0:"Studio",1:"1PN v\xE0 1PN+1",2:"2PN v\xE0 2PN+1",3:"3PN tr\u1EDF l\xEAn",lk:"li\u1EC1n k\u1EC1",sh:"shophouse",bt:"bi\u1EC7t th\u1EF1"},HANG:[["a","M\u1ECDi lo\u1EA1i"],["0","Studio"],["1","1PN, 1PN+1"],["2","2PN, 2PN+1"],["3","3PN tr\u1EDF l\xEAn"]],HANGTT:[["lk","Li\u1EC1n k\u1EC1"],["sh","Shophouse"],["bt","Bi\u1EC7t th\u1EF1"]],gia:"gi\xE1 rao",dv:"n\u01A1i",khu2:!0,chung:()=>"c\u1EA3 d\u1EF1 \xE1n",ten:(i,t)=>i.replace("LUMI\xC8RE ","").replace(/^The /,"").replace("Masteri ","").replace(" Square",t?"":" Square"),bong:[640,500],gh:[590,460],toaEco:"TR-N3",nha:(i,t)=>i?[1500,[560,640],[.16,.62,.76]]:[t>1.6?930:990,[610,650],[-.16,.47,.86]],tam:{am:[[590,640],[620,650]],nk:[[600,640],[600,640]]},goc:{song:[[905,800,112],[806,566,6]],ngoc:[[1040,965,105],[890,790,2]],empire:[[552,905,92],[430,690,6]],kinhdo:[[662,842,30],[556,600,6]],venice:[[520,560,88],[660,345,4]]},land:["royal-wave","vincom","ho-ngoc-trai","the-venice","cau-dong-tay"],nkz:{ep:"tr"},marks:i=>[["Ecopark, c\xE1ch 4\u20135,5 km",i[0],i[1],74,2],["Royal Wave Park",821,600,22,1],["H\u1ED3 Ng\u1ECDc Trai",800,850,3,1],["Empire Park",441,690,3,1],["Silk Park",166,655,3],["The Venice",690,320,9,1],["Vincom Mega Mall",506,478,12,1],["Vinschool",200,545,9],["Vinmec",1107,961,14],["C\u1EA7u \u0110\xF4ng T\xE2y",616,394,17,1],["\u0110\u1EA1i l\u1ED9 Kinh \u0110\xF4 \xC1nh S\xE1ng",560,612,3,1],["V\xE0nh \u0111ai 3.5",268,470,3,2],["Cao t\u1ED1c H\xE0 N\u1ED9i \u2013 H\u1EA3i Ph\xF2ng",150,676,3,2],["\u0110\u1EA1i l\u1ED9 San H\xF4",617,610],["\u0110\u01B0\u1EDDng \u0110\u1EA1i D\u01B0\u01A1ng",560,846],["\u0110\u01B0\u1EDDng Bi\u1EC3n Xanh",333,602],["Ocean Park 3",470,170,8,1]],matnha:(i,t)=>Lh(t),khoinha(i,t,e){let n=t.env,s=i.z,[r,a]=Dh(s,[...n.kn[s]||[],...s==="san-ho"?n.kn["pho-bien"]||[]:[]],e,s==="ngoc-trai"?n.nt:null),[l,o]=ld(n.ranh[s]);return[r,a,7.5,[],l,o]}};var[$i,Zi]=_e.O,gx=1.45,nn=_e.xq,$n=_e.eco,Dr=11,me=()=>(Dr=Dr*16807%2147483647)/2147483647,Ss=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},ks=i=>{let t=new Ei(i);return t.colorSpace=an,t.anisotropy=8,t},Ni=i=>i[me()*i.length|0];async function pd(i,t,e,n,s,r,a,l,o){let m=nn.tam,u=(wt,F)=>{let Ht=wt.length,It=wt[0],Ft=wt[Math.min(3,Ht-1)],xt=wt[Ht-1],ie=wt[Math.max(0,Ht-4)],bt=(Lt,C)=>{let b=Lt[0]-C[0],et=Lt[1]-C[1],Et=Math.hypot(b,et);return[Lt[0]+b/Et*F,Lt[1]+et/Et*F]};return[bt(It,Ft),...wt,bt(xt,ie)]},d=u(s,5200),f=nn.mep,M=nn.out?nn.out(u):r.filter(wt=>wt[0]>=6&&(f(wt[1][0])||f(wt[1][wt[1].length-1]))).map(([wt,F])=>[wt,u(F,2600)]),{river:g,canal:p,lanes:y,thua:x=(wt,F)=>wt>m[0]+200&&F>m[1]}=nn,S=[],T=(wt,F,Ht)=>{a(l,wt,F)||Math.hypot(wt-$n[0],(F-$n[1])*1.3)<430||S.push([wt,F,Ht,me()*3])};nn.lang.forEach(wt=>T(...wt));for(let wt=0;wt<260;wt++){let F=me()*6.283,Ht=900+me()*3500,It=m[0]+Math.cos(F)*Ht,Ft=m[1]+Math.sin(F)*Ht;x(It,Ft)&&me()<.45||T(It,Ft,90+me()*190*(It<m[0]?1.35:1))}let v=["#97917f","#8a6354","#7f8280","#a39d8d","#737d82","#956f60","#aaa493"],_=(wt,F,Ht)=>{let It=wt/(F*2),Ft=m[0]-F,xt=m[1]-F,[ie,bt]=Ss(wt,wt),Lt=At=>(At-Ft)*It,C=At=>(At-xt)*It,b=(At,dt)=>{bt.beginPath(),At.forEach((ft,Ot)=>bt[Ot?"lineTo":"moveTo"](Lt(ft[0]),C(ft[1]))),dt&&bt.closePath()},et=(At,dt,ft)=>At+ft>Ft&&At-ft<Ft+2*F&&dt+ft>xt&&dt-ft<xt+2*F;bt.fillStyle="#73834f",bt.fillRect(0,0,wt,wt),bt.lineCap=bt.lineJoin="round",Dr=23;let Et=Ht?62:190,St=["#7f8d56","#8d9560","#6c7f49","#9a9a69","#5f7443","#87935a","#a19c72"];for(let At=xt-Et;At<xt+2*F+Et;At+=Et)for(let dt=Ft-Et;dt<Ft+2*F+Et;dt+=Et*1.25){let ft=dt+me()*Et*.4,Ot=At+me()*Et*.4,zt=Math.sin(ft*.0017+Ot*.0011)*1.2+(me()-.5)*.25;bt.save(),bt.translate(Lt(ft),C(Ot)),bt.rotate(zt);let G=Et*(1+me()*.5)*It,gt=Et*(.8+me()*.4)*It,Pt=2+(me()*4|0),kt=Ni(St);for(let Yt=0;Yt<Pt;Yt++)bt.globalAlpha=.55+me()*.35,bt.fillStyle=me()<.55?kt:Ni(St),bt.fillRect(-G/2,-gt/2+gt*Yt/Pt,G,gt/Pt-(Ht?.8:.4));bt.restore()}bt.globalAlpha=1,[[g,270,"#8f8b72"],[g,225,"#8a7f66"],[p,34,"#71805a"],[p,22,"#5f7a74"]].forEach(([At,dt,ft])=>{b(At),bt.strokeStyle=ft,bt.lineWidth=dt*It,bt.stroke()});{let[At,dt]=$n;bt.save(),bt.translate(Lt(At),C(dt)),bt.scale(1,.8);let ft=bt.createRadialGradient(0,0,60*It,0,0,420*It);ft.addColorStop(0,"#5a7646"),ft.addColorStop(.75,"rgba(96,122,74,.85)"),ft.addColorStop(1,"rgba(96,122,74,0)"),bt.fillStyle=ft,bt.beginPath(),bt.arc(0,0,420*It,0,7),bt.fill(),bt.restore(),[[-120,30,90,34],[90,-60,70,26],[140,110,100,30]].forEach(([Ot,zt,G,gt])=>{bt.fillStyle="#50828a",bt.beginPath(),bt.ellipse(Lt(At+Ot),C(dt+zt),G*It,gt*It,.3,0,7),bt.fill()})}S.forEach(([At,dt,ft])=>{if(!et(At,dt,ft*1.4))return;for(let G=0;G<5;G++)bt.globalAlpha=.5,bt.fillStyle=Ni(["#5b6d43","#66754b","#7c7f60"]),bt.beginPath(),bt.ellipse(Lt(At+(me()-.5)*ft),C(dt+(me()-.5)*ft*.8),ft*(.5+me()*.3)*It,ft*(.4+me()*.3)*It,me()*3,0,7),bt.fill();bt.globalAlpha=1;let Ot=ft*ft/(Ht?40:420),zt=Ht?1:2.8;for(let G=0;G<Ot;G++){let gt=me()*6.283,Pt=Math.sqrt(me())*ft*(.8+.25*Math.sin(gt*3+At)),kt=Math.sin(gt)>0?.3:1.2;bt.save(),bt.translate(Lt(At+Math.cos(gt)*Pt),C(dt+Math.sin(gt)*Pt*.82)),bt.rotate(kt),bt.fillStyle=Ni(v),bt.fillRect(-2.4*zt*It,-1.5*zt*It,4.8*zt*It,3*zt*It),bt.restore(),G%3===0&&(bt.fillStyle="#4c613a",bt.beginPath(),bt.arc(Lt(At+Math.cos(gt+.4)*Pt),C(dt+Math.sin(gt+.4)*Pt*.8),2.2*zt*It,0,7),bt.fill())}});let Nt=(At,dt,ft)=>{b(At),bt.strokeStyle=ft,bt.lineWidth=Math.max(Ht?.8:.9,dt*It),bt.stroke()};return y.forEach(At=>{Nt(At,11,"#8f8f7c"),Nt(At,7,"#85857f")}),M.forEach(([At,dt])=>{Nt(dt,At+4,"#a5a290"),Nt(dt,At,"#75787a")}),nn.ve&&nn.ve({g:bt,k:It,X:Lt,Y:C,P:b,ln:Nt,det:Ht,rnd:me,pick:Ni}),Nt(d,24,"#8a8f72"),Nt(d,17,"#74787a"),Nt(d,1.6,"#a9ada6"),ie},E=(wt,F)=>{let Ht=wt/(F*2),It=m[0]-F,Ft=m[1]-F,[xt,ie]=Ss(wt,wt),bt=b=>(b-It)*Ht,Lt=b=>(b-Ft)*Ht;Dr=41,ie.fillStyle="#000",ie.fillRect(0,0,wt,wt),ie.lineCap="round";let C=(b,et,Et)=>{ie.beginPath(),b.forEach((St,Nt)=>ie[Nt?"lineTo":"moveTo"](bt(St[0]),Lt(St[1]))),ie.strokeStyle=Et,ie.lineWidth=Math.max(1,et*Ht),ie.shadowColor="#ff9a3c",ie.shadowBlur=16*Ht,ie.stroke()};return y.forEach(b=>C(b,5,"#6e4a22")),M.forEach(([b,et])=>C(et,b*.7,"#8f5e28")),C(d,13,"#a96a2c"),ie.shadowBlur=0,nn.veDem&&nn.veDem({g:ie,k:Ht,X:bt,Y:Lt,rnd:me,pick:Ni}),S.forEach(([b,et,Et])=>{for(let St=0;St<Et*Et/150;St++){let Nt=me()*6.283,At=Math.sqrt(me())*Et;ie.globalAlpha=.35+me()*.65,ie.fillStyle=Ni(["#ffca7a","#ffb65c","#fff0cf","#cfe0ff"]);let dt=Math.max(1,(1+me()*1.6)*Ht);ie.fillRect(bt(b+Math.cos(Nt)*At),Lt(et+Math.sin(Nt)*At*.82),dt,dt)}}),ie.globalAlpha=1,xt},H=async(wt,F,Ht,It,Ft)=>{let xt=_(wt,F,Ht);await o();let ie=E(Ft,F);await o();let bt=new rn({map:ks(xt),emissive:16777215,emissiveMap:ks(ie),emissiveIntensity:0});n.push([bt,"emissiveIntensity",0,.85]);let Lt=new re(new vn(F*2,F*2),bt);return Lt.rotation.x=-Math.PI/2,Lt.position.set(m[0]-$i,It,m[1]-Zi),Lt.renderOrder=Ht?-.5:-1,i.add(Lt),bt};await H(e?1024:2048,4600,0,-2.2,e?1024:2048);{let wt=await H(e?2048:3072,1350,1,-.7,e?1024:2048),[F,Ht]=Ss(128,128);Ht.fillStyle="#000",Ht.fillRect(0,0,128,128),Ht.filter="blur(7px)",Ht.fillStyle="#fff",Ht.fillRect(16,16,96,96),wt.alphaMap=new Ei(F),wt.transparent=!0,wt.depthWrite=!1}let P=new je,W=new he,U=(wt,F)=>!a(l,wt,F)&&!(nn.tranh&&nn.tranh(wt,F)),I=(wt,F,Ht)=>d.some((It,Ft)=>{let xt=d[Ft+1];if(!xt)return!1;let ie=xt[0]-It[0],bt=xt[1]-It[1],Lt=Math.max(0,Math.min(1,((wt-It[0])*ie+(F-It[1])*bt)/(ie*ie+bt*bt)));return Math.hypot(It[0]+ie*Lt-wt,It[1]+bt*Lt-F)<Ht})||M.some(([It,Ft])=>Ft.some((xt,ie)=>{let bt=Ft[ie+1];if(!bt)return!1;let Lt=bt[0]-xt[0],C=bt[1]-xt[1],b=Math.max(0,Math.min(1,((wt-xt[0])*Lt+(F-xt[1])*C)/(Lt*Lt+C*C)));return Math.hypot(xt[0]+Lt*b-wt,xt[1]+C*b-F)<Ht}));Dr=77;let z=[],V=[];S.slice(0,nn.lang.length).forEach(([wt,F,Ht])=>{let It=Ht*Ht/(e?260:95);for(let Ft=0;Ft<It;Ft++){let xt=me()*6.283,ie=Math.sqrt(me())*Ht*(.8+.25*Math.sin(xt*3+wt)),bt=wt+Math.cos(xt)*ie,Lt=F+Math.sin(xt)*ie*.82;U(bt,Lt)&&!I(bt,Lt,19)&&(Ft%3?z:V).push([bt,Lt,Math.sin(xt)>0?.3:1.2])}});for(let wt=0;wt<(e?420:1700);wt++){let F=me()*6.283,Ht=1+me()*.5,It=m[0]+Math.cos(F)*nn.vanh[0]*Ht,Ft=m[1]+Math.sin(F)*nn.vanh[1]*Ht;if(U(It,Ft)&&!I(It,Ft,14))for(let xt=0;xt<3;xt++)V.push([It+(me()-.5)*26,Ft+(me()-.5)*20,0])}let N=new dn(1,1,1).translate(0,.5,0),R=new yn(N,new rn,z.length);z.forEach(([wt,F,Ht],It)=>{P.position.set(wt-$i,-.7,F-Zi),P.rotation.set(0,-Ht,0),P.scale.set(4+me()*3,2.4+me()*3.6,3+me()*1.6),P.updateMatrix(),R.setMatrixAt(It,P.matrix),R.setColorAt(It,W.set(Ni(["#bdb5a5","#aea797","#9c7463","#c6bfb0","#94979a","#ab9a81"])))}),i.add(R);let $=new yn(new Ai(1,0),new rn,V.length);V.forEach(([wt,F],Ht)=>{let It=1.7+me()*1.9;P.position.set(wt-$i,It*.35,F-Zi),P.rotation.set(0,me()*6,0),P.scale.set(It,It*.85,It),P.updateMatrix(),$.setMatrixAt(Ht,P.matrix),$.setColorAt(Ht,W.setHSL(.2+me()*.08,.24+me()*.12,.2+me()*.1))}),i.add($),Dr=5;let D=[];(nn.ecoCum||[[-210,-70,6],[-120,60,5],[-30,-90,6],[40,40,5],[130,-50,5],[200,70,5],[-10,150,4],[-190,160,3]]).forEach(([wt,F,Ht])=>{let It=20+me()*17,Ft=me()*1.5;for(let xt=0;xt<Ht;xt++)D.push([$n[0]+wt+Math.cos(Ft)*(xt-Ht/2)*21+(me()-.5)*12,$n[1]+F+Math.sin(Ft)*(xt-Ht/2)*21+(me()-.5)*12,Math.max(16,Math.min(41,It+(me()-.5)*13))*gx,Ft+(me()<.4?1.57:0)])}),(nn.cum||[]).forEach(wt=>D.push(wt));let[Y,Z]=Ss(64,128),[j,k]=Ss(64,128);Z.fillStyle="#bdb6aa",Z.fillRect(0,0,64,128),k.fillStyle="#3d2a17",k.fillRect(0,0,64,128);for(let wt=0;wt<32;wt++)for(let F=0;F<10;F++)Z.fillStyle=F%5===2?"#a39a8c":"#6f7d86",Z.fillRect(F*6.4+1,wt*4+1,4,2.2),me()<.5&&(k.fillStyle=Ni(["#ffb14a","#ff9e35","#ffc56e","#d98428","#ffd9a0"]),k.fillRect(F*6.4+1,wt*4+1,4,2));let Q=new rn({map:ks(Y),emissive:16777215,emissiveMap:ks(j),emissiveIntensity:0}),at=new yn(N,Q,D.length);n.push([Q,"emissiveIntensity",0,1.1]),n.push([Q.color,"r",1,.62],[Q.color,"g",1,.6],[Q.color,"b",1,.74]),D.forEach(([wt,F,Ht,It],Ft)=>{P.position.set(wt-$i,-2,F-Zi),P.rotation.set(0,-It,0),P.scale.set(17,Ht,9.5),P.updateMatrix(),at.setMatrixAt(Ft,P.matrix)}),i.add(at);let[ut,rt]=Ss(128,64),Vt=rt.createRadialGradient(64,64,0,64,64,64);[[0,"rgba(255,190,110,.8)"],[.5,"rgba(255,150,80,.25)"],[1,"rgba(255,130,70,0)"]].forEach(wt=>Vt.addColorStop(...wt)),rt.fillStyle=Vt,rt.fillRect(0,0,128,64);let nt=new xn({map:ks(ut),transparent:!0,opacity:0,depthWrite:!1,blending:li,fog:!1});n.push([nt,"opacity",0,.5]),(nn.quang||[[$n[0],$n[1]+260,1e3,150],[-2300,-500,2600,420]]).forEach(([wt,F,Ht,It])=>{let Ft=new re(new vn(Ht,It),nt);Ft.position.set(wt-$i,It/2-12,F-Zi),Ft.lookAt(0,It/2-12,0),Ft.renderOrder=1,i.add(Ft)});let X=[],[lt,_t,Mt,qt]=nn.den||[$n[0]-520,1040,1010,560],Jt=(wt,F,Ht)=>{let It=0;for(let Ft=1;Ft<wt.length;Ft++){let xt=wt[Ft-1],ie=wt[Ft],bt=Math.hypot(ie[0]-xt[0],ie[1]-xt[1]);for(It+=bt;It>=F;It-=F){let Lt=1-(It-F)/bt,C=xt[0]+(ie[0]-xt[0])*Lt,b=xt[1]+(ie[1]-xt[1])*Lt;Math.hypot(C-m[0],b-m[1])<3300&&!a(l,C,b)&&X.push(C-$i,Ht,b-Zi)}}};Jt(d,e?34:20,4),y.forEach(wt=>Jt(wt,e?60:34,3)),S.forEach(([wt,F,Ht])=>{for(let It=0;It<(e?5:12);It++){let Ft=me()*6.283,xt=me()*Ht;X.push(wt+Math.cos(Ft)*xt-$i,3,F+Math.sin(Ft)*xt-Zi)}});for(let wt=0;wt<170;wt++)X.push($n[0]+(me()-.5)*640-$i,2+me()*3,$n[1]-190+me()*380-Zi);for(let wt=0;wt<(e?90:170);wt++)X.push(lt+me()*_t-$i,2.5,Mt+me()*qt-Zi);let[fe,ce]=Ss(32,32),Me=ce.createRadialGradient(16,16,0,16,16,16);[[0,"rgba(255,236,196,1)"],[.25,"rgba(255,200,120,.7)"],[1,"rgba(255,150,60,0)"]].forEach(wt=>Me.addColorStop(...wt)),ce.fillStyle=Me,ce.fillRect(0,0,32,32);let be=new He;be.setAttribute("position",new xe(X,3));let ge=new wi({map:ks(fe),size:e?30:24,transparent:!0,opacity:0,depthWrite:!1,blending:li,fog:!0});n.push([ge,"opacity",0,.8]);let we=new Wi(be,ge);we.renderOrder=6,we.frustumCulled=!1,i.add(we),nn.them&&nn.them({S:i,night:n,low:e,rnd:me,o3:P,cT:W,box:N,em:Q,tex:ks,mkc:Ss,pick:Ni})}var[tn,en]=_e.O,ji=1.45,tc=8.2,[Ji,Ki,Fn,ei]=_e.R,md=7,pe=()=>(md=md*16807%2147483647)/2147483647,Zn=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Cn=(i,t,e=!0)=>{let n=new Ei(i);return t&&(n.wrapS=n.wrapT=Vi),e&&(n.colorSpace=an),n.anisotropy=8,n},Nr=_e.STYLE,Gs=_e.SITE,Je=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a,l){let o=this.p.length/3;for(let h of[t,e,n,s])this.p.push(...h);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(...l);this.u.push(...a),this.i.push(o,o+1,o+2,o,o+2,o+3)}ring(t,e,n,s=[1,1,1],r=12.8,a=8*ji,l){let o=0;t.forEach((h,c)=>{let m=t[(c+1)%t.length];o+=h[0]*m[1]-m[0]*h[1]}),o>0&&(t=[...t].reverse()),t.forEach((h,c)=>{let m=t[(c+1)%t.length],u=m[0]-h[0],d=m[1]-h[1],f=Math.hypot(u,d);if(f<.01)return;let M=Math.max(.25,Math.round(f/r*4)/4);if(this.quad([h[0],e,h[1]],[m[0],e,m[1]],[m[0],n,m[1]],[h[0],n,h[1]],[-d/f,0,u/f],[0,e/a,M,e/a,M,n/a,0,n/a],s),l){let g=this.c.length,p=y=>.5+.5*Math.min(1,y/22);[e,e,n,n].forEach((y,x)=>{for(let S=0;S<3;S++)this.c[g-12+x*3+S]*=p(y)})}})}cap(t,e,n=[1,1,1]){let s=0;t.forEach((a,l)=>{let o=t[(l+1)%t.length];s+=a[0]*o[1]-o[0]*a[1]}),s>0&&(t=[...t].reverse());let r=this.p.length/3;t.forEach(a=>{this.p.push(a[0],e,a[1]),this.n.push(0,1,0),this.c.push(...n),this.u.push(0,0)});for(let a=1;a<t.length-1;a++)this.i.push(r,r+a,r+a+1)}build(){let t=new He;return t.setAttribute("position",new xe(this.p,3)),t.setAttribute("normal",new xe(this.n,3)),t.setAttribute("uv",new xe(this.u,2)),t.setAttribute("color",new xe(this.c,3)),t.setIndex(this.i),t}},ti=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Sn=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e),l=n/2,o=s/2;return[[-l,o],[l,o],[l,-o],[-l,-o]].map(([h,c])=>[i+h*r-c*a,t+h*a+c*r])},Ce=i=>{let t=new he(i);return[t.r,t.g,t.b]},bn=(i,t,e,n,s,r,a,l,o,h,c)=>{let m=Sn(e,n,s,r,a);i!==t&&o>24?(i.ring(m,l,23.2,h,void 0,void 0,1),i.ring(m,23.2,o,h)):i.ring(m,l,o,h),t.cap(m,o,c||h)},gd=()=>{let i=new Je,t=[1,1,1],e=[.8,.8,.8];return i.quad([-.5,0,1],[.5,0,1],[.5,.42,1],[-.5,.42,1],[0,0,1],new Array(8).fill(0),t),i.quad([-.5,.42,1],[.5,.42,1],[.5,.42,0],[-.5,.42,0],[0,1,0],new Array(8).fill(0),e),i.quad([-.5,0,0],[-.5,0,1],[-.5,.42,1],[-.5,.42,0],[-1,0,0],new Array(8).fill(0),e),i.quad([.5,0,1],[.5,0,0],[.5,.42,0],[.5,.42,1],[1,0,0],new Array(8).fill(0),e),i.build()};function Bh([i,t,e,n],s,r){let h=S=>{let T=Zn(512*S,512*S);return T[1].scale(S,S),T},c=r?1:2,[m,u]=h(2),[d,f]=h(c),[M,g]=h(c),[p,y]=h(c);u.fillStyle=i,u.fillRect(0,0,512,512),f.fillStyle="#00e800",f.fillRect(0,0,512,512),g.fillStyle="#2b1905",g.fillRect(0,0,512,512),y.fillStyle="#05070d",y.fillRect(0,0,512,512);let x=(S,T,v,_)=>{let E=u.createLinearGradient(S,T,S+v,T+_);E.addColorStop(0,e),E.addColorStop(.45,"#86a3b5"),E.addColorStop(.52,e),E.addColorStop(1,"#222d35"),u.fillStyle=E,u.fillRect(S,T,v,_),u.fillStyle="rgba(255,255,255,.65)",u.fillRect(S+v/2-.7,T,1.4,_),f.fillStyle="#002400",f.fillRect(S,T,v,_);let H=pe();g.fillStyle=H<.78?["#ffd98c","#ffc25a","#ffeec4","#ffcf78"][H*40%4|0]:"#2a1a08",g.fillRect(S,T,v,_),pe()<.4&&(y.fillStyle=["#d9a65c","#ffd592","#a87a3c","#c7d3dc"][pe()*4|0],y.fillRect(S,T,v,_))};for(let S=0;S<8;S++)for(let T=0;T<4;T++){let v=T*128,_=S*64;if(T===1&&(u.fillStyle=t,u.fillRect(v,_,60,64)),T===3&&(u.fillStyle=t,u.fillRect(v+116,_,12,64)),s&&T%2?x(v+4,_+6,54,56):x(v+14,_+15,34,36),u.fillStyle="rgba(22,28,34,.72)",u.fillRect(v+60,_+9,56,55),x(v+64,_+13,48,42),u.fillStyle=s?"rgba(190,220,235,.75)":n,u.fillRect(v+57,_+44,62,14),!s){u.fillStyle="rgba(60,70,78,.4)";for(let E=0;E<14;E++)u.fillRect(v+59+E*4.4,_+47,1.3,9)}g.fillStyle="rgba(96,56,14,.75)",g.fillRect(v+57,_+44,62,14),y.fillStyle="rgba(8,10,16,.8)",y.fillRect(v+57,_+44,62,14),T%2===0&&(u.fillStyle=t,u.fillRect(v,_,5,64)),u.fillStyle="rgba(255,255,255,.6)",u.fillRect(v,_,128,3),u.fillStyle="rgba(0,0,0,.26)",u.fillRect(v,_+3,128,3)}return{map:Cn(m,1),rough:Cn(d,1,!1),lit:Cn(M,1),dim:Cn(p,1)}}var Fh=_e.FIN;function _d(i){let t=new Je,e=new Je,n=[],s=i.f*ji,r=Nr[i.z],a=Ce(r[0]),l=Ce(r[1]),o=Ce(i.z==="zen"?"#dcd9d2":r[4]),h=Ce(r[4]),c=Ce("#b9b6ae"),m=Ce("#d8cdba"),u=[1,1,1],d=i.b.length>1;return i.b.forEach((f,M)=>{let g=(f[0]+f[2])/2-tn,p=(f[1]+f[3])/2-en,y=f[2]-f[0],x=f[3]-f[1],S=Math.atan2(x,y),T=f[4]||tc+1.5,v=Math.hypot(y,x)+(f[4]?-.1*M:d?tc*.8:0),_=Math.cos(S),E=Math.sin(S),H=s-(M%2?2*ji:0);bn(t,e,g,p,S,v,T-2.9*Math.min(1,T/9.7),0,H,u,c),bn(e,e,g,p,S,v+.1,T-2.8*Math.min(1,T/9.7),H,H+.9,o,c);let P=Math.max(2,Math.round(v/8.5)),W=v/P;for(let U=0;U<P;U++){let I=(U+.5)*W-v/2,z=H+((U+M)%2?1.2:3.4),V=g+_*I,N=p+E*I,R=W*.62;bn(t,e,V,N,S,R,T,0,z-1.1,u,c);{let $=Math.max(1,Math.round(R/12.8*4));for(let D of[-1,1])for(let B=0;B<$;B++){let Y=((B+.6875)/$-.5)*R*D,Z=D*T/2,j=V+_*Y-E*Z,k=N+E*Y+_*Z;for(let Q=4*ji;Q<z-2;Q+=ji)n.push(j,Q+ji*.2,k,S,D,R/$*.5)}}if(bn(e,e,V,N,S,R+.5,T+.5,z-1.1,z,o,c),U%2===0&&bn(e,e,V,N,S,R*.45,3,z,z+2.6,a,c),Fh[i.z]&&U%2===0)for(let $ of[-1,1])bn(e,e,V+_*$*R/2,N+E*$*R/2,S,.55,T+1.2,3,z+(Fh[i.z]>1?3:.6),i.z==="zen"&&U%4===0?h:l,c);Fh[i.z]>1&&bn(e,e,V,N,S,R+.6,T+1.2,z+3,z+3.6,o,Ce("#8b8680"))}for(let U of[-1,1])bn(e,e,g+_*U*v/2,p+E*U*v/2,S,.7,2.6,0,H+1.6,i.z==="zen"?h:l,c);bn(e,e,g,p,S,v+2.4,T+2.5,0,2.7,m,Ce("#a9b48f")),bn(e,e,g,p,S,v+3,T+3.1,2.7,3.1,o,Ce("#9aa87f"))}),[t.build(),e.build(),s,n]}var Oh={river:1,silk:1},Vs=(i,t=!0,e=6)=>{let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let a=u=>t?i[(u+s)%s]:i[Math.max(0,Math.min(s-1,u))],l=a(r-1),o=a(r),h=a(r+1),c=a(r+2),m=.32;for(let u=0;u<e;u++){let d=u/e,f=d*d,M=f*d;n.push([0,1].map(g=>(2*M-3*f+1)*o[g]+(M-2*f+d)*(h[g]-l[g])*m+(-2*M+3*f)*h[g]+(M-f)*(c[g]-o[g])*m))}}return t||n.push(i[s-1]),n},_x=["roughness","metalness","roughnessMap","normalMap","envMapIntensity"],mn=(i,t)=>{if(!i)return new ya(t);let e={...t};return _x.forEach(n=>delete e[n]),new rn(e)};function xx(i){let t=new Je,e=new Je,n=new Je,s=new Je,r=Ce("#f4f2ea"),a=1.75,l=5,o=a*l,h=["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"].map(Ce),c=(d,f)=>{let M=f.includes("H\u1EA3i \xC2u"),g=M||f.includes("S1")||f.includes("CCTP"),p=Math.atan2(d[1][1]-d[0][1],d[1][0]-d[0][0]),y=Math.hypot(d[1][0]-d[0][0],d[1][1]-d[0][1]),x=Math.hypot(d[3][0]-d[0][0],d[3][1]-d[0][1]),S=(d[0][0]+d[2][0])/2,T=(d[0][1]+d[2][1])/2,v=Math.cos(p),_=Math.sin(p),E=(D,B)=>[S+D*v-B*_,T+D*_+B*v],H=["#1f5f4c","#2f9a5b","#54b04f","#a4cf3f","#f4b62c"],P=(D,B)=>{let Y=y/2-D,Z=x/2-D,j=[],k=i?3:5;return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([Q,at,ut])=>{for(let rt=0;rt<=k;rt++){let Vt=(ut+rt/k)*Math.PI/2;j.push(E(Q*(Y-B)+Math.cos(Vt)*B,at*(Z-B)+Math.sin(Vt)*B))}}),j},W=P(0,3),U=P(1.1,2.2),I=(D,B,Y,Z,j,k,Q,at,ut)=>bn(D,D,E(B,Y)[0],E(B,Y)[1],p,Z,j,k,Q,at,ut||at),z=(D,B,Y,Z,j,k,Q)=>D.cap(Sn(...E(B,Y),p,Z,j),k,Q);for(let D=0;D<l;D++){let B=D*a;D&&t.cap(W,B+.1,r),e.ring(U,B,B+a,[1,1,1]),t.ring(W,B+(D?.05:0),B+.9,Ce(H[D])),t.ring(W,B+.9,B+1.02,r)}let V=(D,B)=>{for(let Z=0;Z<D;Z++){let j=(Z+.5)/D-.5;B(j*(y-6),x/2,0),B(j*(y-6),-x/2,0)}let Y=Math.max(2,Math.round(D*x/y));for(let Z=0;Z<Y;Z++){let j=(Z+.5)/Y-.5;B(y/2,j*(x-6),1),B(-y/2,j*(x-6),1)}};V(Math.round(y/4.2),(D,B)=>{let Y=(Z,j)=>Z-Math.sign(Z)*(Math.abs(Math.abs(Z)-j)<.01?.35:0);I(t,Y(D,y/2),Y(B,x/2),.5,.5,0,o,r)});for(let D=1;D<l;D++)V(Math.round(y/(i?4.4:2.3)),(B,Y,Z)=>{if(pe()<.3)return;let j=Z?[B-Math.sign(B)*.95,Y]:[B,Y-Math.sign(Y)*.95];I(s,j[0],j[1],Z?1:1.7,Z?1.7:1,D*a+.55,D*a+1.45,h[pe()*6|0])});t.ring(W,o,o+.55,Ce(H[4])),t.cap(P(.25,2.8),o+.3,Ce(g?"#8fcf78":"#d9d5ca"));let N=(D,B,Y)=>Array.from({length:i?14:22},(Z,j)=>E(D+Math.cos(j/(i?14:22)*6.283)*Y,B+Math.sin(j/(i?14:22)*6.283)*Y)),R=(D,B)=>{for(let Y=0;Y<l;Y++){let Z=N(D,B,4.6),j=Y*a;t.ring(Z,j,j+.95,Ce(H[Y])),e.ring(N(D,B,3.9),j+.95,j+a,[1,1,1]),t.cap(Z,j+.5,r)}t.ring(N(D,B,4.6),o,o+.7,Ce(H[4])),t.cap(N(D,B,4.6),o+.35,Ce("#cfc9bb")),t.ring(N(D,B,1.5),o+.35,o+.9,r),t.cap(N(D,B,1.5),o+.9,Ce("#8f958f"))};if(g?M&&[-1,1].forEach(D=>R(D*(y/2-1.5),-x/2+1.5)):R(y/2-1.5,-x/2+1.5),g){let D=(Y,Z,j)=>{z(t,-1,Y,j,3.3,o+.36,Ce("#5fae4b"));for(let k=0;k<=Z;k++)z(t,-1-j/2+k*j/Z,Y,.2,3.1,o+.42,r);for(let k=0;k<Z;k++)!M&&pe()<.55&&I(s,-1-j/2+(k+.5)*j/Z,Y,.95,1.9,o+.42,o+1.2,h[pe()*6|0])},B=Math.round((y-7)/1.5);[-x/2+2.4,-x*.14,x*.14,x/2-2.4].forEach((Y,Z)=>D(Y,Z%3?B-3:B,(Z%3?B-3:B)*1.5)),I(t,y/2-2.2,1,2.6,x*.42,o+.3,o+2.6,r,Ce("#7fa7cf"))}else{let D=y*.62,B=x*.46,Y=-y*.06,Z=-x*.1,j=i?8:14,k=B/2;I(t,Y,Z,D,B,o+.3,o+1.9,r),n.cap(Sn(...E(Y,Z),p,D*.86,B*.6),o+1.95,[.35,.85,.95]);for(let Q=0;Q<j;Q++){let at=Math.PI*Q/j,ut=Math.PI*(Q+1)/j,rt=(X,lt)=>{let _t=E(Y+lt*D/2,Z+Math.cos(X)*k);return[_t[0],o+1.9+Math.sin(X)*k*.62,_t[1]]},Vt=(at+ut)/2,nt=[-_*Math.cos(Vt),Math.sin(Vt),v*Math.cos(Vt)];n.quad(rt(at,-1),rt(at,1),rt(ut,1),rt(ut,-1),nt,new Array(8).fill(0),Q%2?[.42,.8,.84]:[.33,.7,.76])}for(let Q of[-1,1]){let at=[];for(let rt=0;rt<=j;rt++){let Vt=Math.PI*rt/j,nt=E(Y+Q*D/2,Z+Math.cos(Vt)*k);at.push([nt[0],o+1.9+Math.sin(Vt)*k*.62,nt[1]])}let ut=E(Y+Q*D/2,Z);for(let rt=0;rt<j;rt++)n.quad([ut[0],o+1.9,ut[1]],at[rt],at[rt+1],at[rt+1],[Q*v,0,Q*_],new Array(8).fill(0),[.5,.8,.84])}for(let Q=0;Q<=7;Q++){let at=Y+(Q/7-.5)*D;for(let ut=0;ut<j;ut++){let rt=Math.PI*ut/j,Vt=Math.PI*(ut+1)/j,nt=(X,lt)=>{let _t=E(at+lt,Z+Math.cos(X)*(k+.12));return[_t[0],o+1.95+Math.sin(X)*(k+.12)*.62,_t[1]]};t.quad(nt(rt,-.16),nt(rt,.16),nt(Vt,.16),nt(Vt,-.16),[0,1,0],new Array(8).fill(0),r)}}z(t,Y-1,x*.32,y*.72,x*.24,o+.36,Ce("#62a84a")),[["#e8503a",-.3],["#ffd23f",-.12],["#3fa3d8",.08],["#f58fae",.24]].forEach(([Q,at])=>{I(t,at*y,x*.32,1.5,1.5,o+.4,o+1.5,Ce(Q))}),I(t,y*.36,x*.28,y*.14,x*.26,o+.3,o+2,r)}let $=g?[-y/2+2,x/2-.4]:[-y/2+3.2,x/2-.2];I(t,$[0],$[1],.5,.5,o,o+2,Ce("#d8dbe0")),m.push([...E(...$),o+4.4,p])},m=[],u=[];return{add:c,night:u,build(){let d=mn(i,{vertexColors:!0,roughness:.75,side:We}),f=mn(i,{color:3095101,roughness:.9,side:We,emissive:16768926,emissiveIntensity:0}),M=mn(i,{vertexColors:!0,roughness:.12,metalness:.25,side:We,emissive:3126985,emissiveIntensity:0}),g=mn(i,{vertexColors:!0,roughness:.35}),[p,y]=Zn(128,128);y.fillStyle="#1463c8",y.beginPath(),y.roundRect(2,2,124,124,22),y.fill(),y.lineWidth=7,y.strokeStyle="#fff",y.stroke(),y.fillStyle="#fff",y.font="800 92px Arial, sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("P",66,69);let x=new xn({map:Cn(p),transparent:!0,side:We,toneMapped:!1});u.push([f,"emissiveIntensity",0,.8],[M,"emissiveIntensity",0,.55]);let S=[[t,d],[e,f],[n,M],[s,g]].map(([T,v])=>{let _=new re(T.build(),v);return _.castShadow=T!==e,_.receiveShadow=!0,_});for(let[T,v,_,E]of m)for(let H of[0,Math.PI]){let P=new re(new vn(5,5),x);x.side=0,P.position.set(T,_,v),P.rotation.y=-E+H,S.push(P)}return S}}}async function xd(i,t,e,n,s){let r=e.env,a=r.water.map(([A,L,K])=>[A,Vs(L),(K||[]).map(ct=>Vs(ct))]),l=r.roads.map(([A,L])=>[A,Vs(L,!1)]).sort((A,L)=>A[0]-L[0]),o=Vs(r.hw,!1),h=[],c=Math.round(Math.min(n?2048:4096,Math.sqrt((n?338e4:135e5)*Fn/ei))),m=c/Fn,u=Math.round(ei*m),[d,f]=Zn(c,u),M=A=>(A-Ji)*m,g=A=>(A-Ki)*m,p=(A,L,K)=>{A.beginPath(),L.forEach((ct,vt)=>A[vt?"lineTo":"moveTo"](M(ct[0]),g(ct[1]))),K&&A.closePath()},y=(A,L,K,ct,vt,Tt)=>{for(let Ut=0;Ut<L;Ut++)A.globalAlpha=ct*(.4+pe()*.6),A.fillStyle=K[pe()*K.length|0],A.beginPath(),A.ellipse(pe()*c,pe()*u,(vt+pe()*(Tt-vt))*m,(vt+pe()*(Tt-vt))*m*.6,pe()*3,0,7),A.fill();A.globalAlpha=1};f.fillStyle="#71864f",f.fillRect(0,0,c,u),y(f,900,["#5f7745","#84925f","#9c9a70","#53703f","#8b9163"],.16,5,26),y(f,7e3,["#4c6638","#8b9a64","#5c7642"],.28,.4,1.6),f.lineJoin=f.lineCap="round";let x=(A,L)=>{p(f,A,1),f.fillStyle=L,f.fill()};r.lots.forEach(A=>{x(A,"#8f9c70"),p(f,A,1),f.strokeStyle="#d6cfbf",f.lineWidth=2.2*m,f.stroke()});let S={g:f,k:m,X:M,Y:g,path:p,fill:x,spline:Vs,rect:Sn,E:r,D:e,rnd:pe,low:n};_e.nen&&_e.nen(S);let T={river:["#8c9a68",5,"#7c8f58"],lagoon:["#f6ead0",24,"#c9c08f"],canal:["#f6ead0",6,"#c9c08f"],pearl:["#d9dcc4",2.4,"#8fa46a"],silk:["#93a873",3,"#7d9460"],wave:["#f3e2bd",3.5,"#e8d6ae"]};a.forEach(([A,L,K])=>[L,...K].forEach((ct,vt)=>{p(f,ct,1);let Tt=T[A]||["#f6ead0",11,"#c9c08f"];vt&&(f.fillStyle=A==="lagoon"?"#efe3c6":"#7d9a58",f.fill()),f.strokeStyle=Tt[2],f.lineWidth=(Tt[1]+3)*m,f.stroke(),f.strokeStyle=Tt[0],f.lineWidth=Tt[1]*m,f.stroke(),f.strokeStyle="rgba(120,150,130,.55)",f.lineWidth=2*m,f.stroke()})),r.house.forEach(A=>{p(f,Sn(A[0],A[1],A[4]*Math.PI/180,A[2]+2.6,A[3]+3.4),1),f.fillStyle="#c4bdab",f.fill()}),r.house.forEach(A=>{p(f,Sn(A[0],A[1],A[4]*Math.PI/180,A[2]+1.2,A[3]+1.8),1),f.fillStyle="#7d9460",f.fill()});let v=Object.fromEntries(e.t.map(A=>[A.k,A.c])),_=A=>A.reduce((L,K)=>[L[0]+v[K][0]/A.length,L[1]+v[K][1]/A.length],[0,0]);_e.cl.forEach((A,L)=>{let[K,ct]=_(A),vt=L%2?-.6:.55;p(f,Sn(K,ct,vt,26,20),1),f.fillStyle="#789c57",f.fill()});let H=r.nk;H.forEach(A=>{p(f,Sn(A[1],A[2],A[5]*Math.PI/180,A[3]+6,A[4]+6),1),f.strokeStyle=f.fillStyle="#789c57",f.lineWidth=3*m,f.stroke(),f.fill()}),f.strokeStyle="#ece3d0",f.lineWidth=1.5*m,H.forEach((A,L)=>H.map((K,ct)=>[Math.hypot(K[1]-A[1],K[2]-A[2]),ct]).filter(K=>K[1]!==L&&H[K[1]][7]===A[7]&&K[0]<34).sort((K,ct)=>K[0]-ct[0]).slice(0,2).forEach(([K,ct])=>{let vt=H[ct],Tt=L%2?.16:-.16;f.beginPath(),f.moveTo(M(A[1]),g(A[2])),f.quadraticCurveTo(M((A[1]+vt[1])/2+(vt[2]-A[2])*Tt),g((A[2]+vt[2])/2-(vt[1]-A[1])*Tt),M(vt[1]),g(vt[2])),f.stroke()}));let P=(A,L,K,ct)=>{p(f,A),f.strokeStyle=K,f.lineWidth=L*m,f.setLineDash(ct?ct.map(vt=>vt*m):[]),f.lineCap=ct?"butt":"round",f.stroke(),f.setLineDash([])};l.forEach(([A,L])=>P(L,A+3.6,"#d3ccbc")),P(o,21,"#9aa07f"),l.forEach(([A,L])=>P(L,A,"#62676b")),l.forEach(([A,L])=>{A>=7?(P(L,1.5,"#6b8449"),P(L,A*.55,"rgba(0,0,0,0)")):A>=4&&P(L,.35,"#eceae2",[2.4,2.8])}),P(o,17,"#74797c"),P(o,15.6,"#63686c"),P(o,1.4,"#b9bdb8"),[-3.9,3.9,-7,7].forEach(A=>{let L=o.map((K,ct)=>{let vt=o[Math.max(0,ct-1)],Tt=o[Math.min(o.length-1,ct+1)],Ut=Math.hypot(Tt[0]-vt[0],Tt[1]-vt[1]);return[K[0]-(Tt[1]-vt[1])/Ut*A,K[1]+(Tt[0]-vt[0])/Ut*A]});P(L,.35,"#eceae2",Math.abs(A)<5?[4,5]:null)}),_e.nen2&&_e.nen2(S),f.shadowColor="rgba(20,28,24,.75)",f.shadowBlur=5*m,f.fillStyle="#8d8877",e.t.forEach(A=>A.b.forEach(L=>{p(f,Sn((L[0]+L[2])/2,(L[1]+L[3])/2,Math.atan2(L[3]-L[1],L[2]-L[0]),Math.hypot(L[2]-L[0],L[3]-L[1])+(L[4]?4:9),L[4]?L[4]+4:tc+5),1),f.fill()})),f.shadowBlur=0,f.shadowColor="transparent";let W=Vs(Gs,!0,5);f.globalCompositeOperation="destination-in",f.shadowColor="#000",f.shadowBlur=16*m,p(f,W,1),f.fillStyle="#000",f.fill(),f.shadowBlur=0,f.shadowColor="transparent",f.globalCompositeOperation="source-over";let U=1024,I=U/Fn,[z,V]=Zn(U,Math.round(ei*I)),N=(A,L,K,ct)=>{V.beginPath(),A.forEach((vt,Tt)=>V[Tt?"lineTo":"moveTo"]((vt[0]-Ji)*I,(vt[1]-Ki)*I)),V.strokeStyle=K,V.lineWidth=L*I,V.shadowColor="#ff9a3c",V.shadowBlur=ct*I,V.stroke()};V.fillStyle="#000",V.fillRect(0,0,U,z.height),V.lineCap="round",l.forEach(([A,L])=>N(L,A*.7,A>6?"#b8732c":"#6e4218",14)),N(o,12,"#b0702f",18),H.forEach(A=>{let L=/pool|pond|yoga|splash|jap/.test(A[0]);V.fillStyle=V.shadowColor=L?"#1f8fa8":"#7a5a2a",V.shadowBlur=5*I,V.beginPath(),V.arc((A[1]-Ji)*I,(A[2]-Ki)*I,Math.min(A[3],A[4])*.5*I,0,7),V.fill()}),_e.dem&&_e.dem({n:V,nk:I,RX:Ji,RY:Ki,E:r});let R=mn(n,{map:Cn(d),roughness:.95,transparent:!0,emissive:16777215,emissiveMap:Cn(z),emissiveIntensity:0});h.push([R,"emissiveIntensity",0,.62]);let $=new re(new vn(Fn,ei),R);$.rotation.x=-Math.PI/2,$.position.set(Ji+Fn/2-tn,0,Ki+ei/2-en),$.receiveShadow=!0,i.add($),await s(),await pd(i,e,n,h,o,l,ti,Gs,s),await s();let[D,B]=Zn(256,256),Y=B.createImageData(256,256),Z=(A,L)=>{let K=0;for(let[ct,vt,Tt,Ut]of[[2,3,1,0],[5,-2,.7,1],[-3,7,.5,2],[9,5,.35,3],[-11,8,.25,4],[6,-14,.2,5]])K+=Tt*Math.sin((ct*A+vt*L)/256*Math.PI*2+Ut);return K},j=new Float64Array(65536),k=(A,L)=>j[(L&255)*256+(A&255)];for(let A=0;A<65536;A++)j[A]=Z(A&255,A>>8);for(let A=0;A<256;A++)for(let L=0;L<256;L++){let K=k(L-1,A)-k(L+1,A),ct=k(L,A-1)-k(L,A+1),vt=(A*256+L)*4;Y.data[vt]=128+K*150,Y.data[vt+1]=128+ct*150,Y.data[vt+2]=235,Y.data[vt+3]=255}B.putImageData(Y,0,0);let Q=Cn(D,1,!1);Q.repeat.set(1/75,1/75);let[at,ut]=Zn(1024,Math.round(1024*ei/Fn)),rt=1024/Fn,Vt={lake:["#1d6480","#2f8696","#8fc4bd"],canal:["#246f83","#38909a","#8fc4bd"],sanho:["#25727a","#3b9190","#93c6b8"],river:["#3a6f66","#517f6f","#87a88d"],lagoon:["#1787a3","#2fadba","#a4ddd6"],pearl:["#237e97","#3f9fae","#9ad3cc"],silk:["#33808c","#4f9c9e","#a2cdbd"],wave:["#27b6cf","#5fd0dc","#d5f3f0"]};a.forEach(([A,L])=>{let K=()=>{ut.beginPath(),L.forEach((vt,Tt)=>ut[Tt?"lineTo":"moveTo"]((vt[0]-Ji)*rt,(vt[1]-Ki)*rt)),ut.closePath()};ut.save(),ut.lineJoin="round",K(),ut.fillStyle=Vt[A][0],ut.lineWidth=4,ut.strokeStyle=Vt[A][2],ut.stroke(),ut.fill(),ut.clip();let ct=A==="lagoon"?34:18;for(let vt=0;vt<9;vt++)ut.globalAlpha=.16,ut.strokeStyle=Vt[A][vt<5?1:2],ut.lineWidth=ct*(1-vt/9.5)*2*rt,K(),ut.stroke();ut.restore()});let nt=Cn(at);nt.repeat.set(1/Fn,1/ei),nt.offset.set((tn-Ji)/Fn,1-(en-Ki)/ei);let X=A=>{let L=mn(n,{color:A,map:nt,roughness:.1,metalness:.1,normalMap:Q,envMapIntensity:1});return n||L.normalScale.set(.13,.13),L},lt=X(16777215);lt.emissive=new he(11561612),h.push(...n?[]:[[lt,"envMapIntensity",.9,2.4]],[lt,"emissiveIntensity",0,.05]),a.forEach(([,A,L])=>{let K=(Tt,Ut)=>(Ut.forEach((Ct,te)=>Tt[te?"lineTo":"moveTo"](Ct[0]-tn,-(Ct[1]-en))),Tt),ct=K(new xr,A);ct.holes=L.map(Tt=>K(new Is,Tt));let vt=new re(new xa(ct),lt);vt.rotation.x=-Math.PI/2,vt.position.y=.22,vt.receiveShadow=!0,i.add(vt)}),await s();let[_t,Mt]=Zn(Fn,ei);Mt.fillStyle="#fff",Mt.strokeStyle="#fff";let qt=(A,L)=>{Mt.beginPath(),A.forEach((K,ct)=>Mt[ct?"lineTo":"moveTo"](K[0]-Ji,K[1]-Ki)),L&&Mt.closePath()};Mt.fillRect(0,0,Fn,ei),Mt.globalCompositeOperation="destination-out",qt(W,1),Mt.fill(),Mt.globalCompositeOperation="source-over",Mt.lineWidth=8,Mt.stroke(),a.forEach(([,A,L])=>{qt(A,1),Mt.fill(),L.forEach(K=>{Mt.globalCompositeOperation="destination-out",qt(K,1),Mt.fill(),Mt.globalCompositeOperation="source-over",Mt.lineWidth=3,Mt.stroke()}),qt(A,1),Mt.lineWidth=3,Mt.stroke()}),l.forEach(([A,L])=>{qt(L),Mt.lineWidth=A+2.2,Mt.stroke()}),qt(o),Mt.lineWidth=21,Mt.stroke(),e.t.forEach(A=>A.b.forEach(L=>{qt(Sn((L[0]+L[2])/2,(L[1]+L[3])/2,Math.atan2(L[3]-L[1],L[2]-L[0]),Math.hypot(L[2]-L[0],L[3]-L[1])+(L[4]?7:14),L[4]?L[4]+7:tc+8),1),Mt.fill()})),r.bl.forEach(A=>{qt(A[3],1),Mt.fill(),Mt.lineWidth=4,Mt.stroke()}),r.house.forEach(A=>{qt(Sn(A[0],A[1],A[4]*Math.PI/180,A[2]+1.6,A[3]+1.6),1),Mt.fill()}),H.forEach(A=>{qt(Sn(A[1],A[2],A[5]*Math.PI/180,A[3]+4.5,A[4]+4.5),1),Mt.fill()}),_e.chiem&&_e.chiem({op:qt,o:Mt,rect:Sn,E:r});let Jt=Mt.getImageData(0,0,Fn,ei).data,fe=(A,L)=>{if(!ti(Gs,A,L))return!1;let K=Math.round(A-Ji),ct=Math.round(L-Ki);return K<0||ct<0||K>=Fn||ct>=ei||Jt[(ct*Fn+K)*4+3]<60};await s();let ce=(A,L,K)=>{let ct=A.attributes.position,vt=new he(L),Tt=new he(K||L),Ut=[];A.computeBoundingBox();let Ct=A.boundingBox.min.y,te=A.boundingBox.max.y;for(let Zt=0;Zt<ct.count;Zt++){let ee=vt.clone().lerp(Tt,(ct.getY(Zt)-Ct)/(te-Ct||1));Ut.push(ee.r,ee.g,ee.b)}return A.setAttribute("color",new xe(Ut,3)),A.index?A.toNonIndexed():A},Me=n?0:1,be=(A,L,K,ct)=>{let vt=new Ai(A,Me),Tt=vt.attributes.position;for(let Ut=0;Ut<Tt.count;Ut++){let Ct=Math.sin(Tt.getX(Ut)*9+Tt.getZ(Ut)*7)*.09+1;Tt.setXYZ(Ut,Tt.getX(Ut)*Ct+L,Tt.getY(Ut)*.85*Ct+K,Tt.getZ(Ut)*Ct+ct)}return ce(vt,"#1d351c","#6c8a45")},ge=Qn(n?[ce(new Ve(.12,.2,1.3,3,1,!0).translate(0,.6,0),"#6b5540"),be(1.5,0,2,0)]:[ce(new Ve(.12,.2,1.3,5).translate(0,.6,0),"#6b5540"),be(1.15,0,2.2,0),be(.85,.7,1.75,.35),be(.8,-.55,1.8,-.5)]);ge.computeVertexNormals();let we=[];for(let A=0;A<7;A++){let L=A/7*6.283,K=Math.cos(L),ct=Math.sin(L),vt=new He,Tt=.28;vt.setAttribute("position",new xe([0,3.9,0,K*1.1-ct*Tt,4.15,ct*1.1+K*Tt,K*1.1+ct*Tt,4.15,ct*1.1-K*Tt,K*1.1-ct*Tt,4.15,ct*1.1+K*Tt,K*2,3.3,ct*2,K*1.1+ct*Tt,4.15,ct*1.1-K*Tt],3)),vt.setAttribute("uv",new xe(new Array(12).fill(0),2)),vt.computeVertexNormals(),we.push(ce(vt,"#3a6330","#7f9d50"))}let wt=Qn([ce(new Ve(.11,.19,4,5).translate(0,2,0),"#8a745a"),...we]),F=[],Ht=[],It=(A,L,K)=>{fe(A,L)&&F.push([A,L,K])},Ft=(A,L,K,ct)=>{let vt=0;for(let Tt=1;Tt<A.length;Tt++){let Ut=A[Tt-1],Ct=A[Tt],te=Math.hypot(Ct[0]-Ut[0],Ct[1]-Ut[1]);if(te)for(vt+=te;vt>=K;vt-=K){let Zt=1-(vt-K)/te,ee=-(Ct[1]-Ut[1])/te,oe=(Ct[0]-Ut[0])/te;ct(Ut[0]+(Ct[0]-Ut[0])*Zt+ee*L,Ut[1]+(Ct[1]-Ut[1])*Zt+oe*L,Math.atan2(Ct[1]-Ut[1],Ct[0]-Ut[0]))}}},xt=n?1.7:1;l.forEach(([A,L])=>[-1,1].forEach(K=>Ft(L,K*(A/2+2.7),5.4*xt,(ct,vt)=>It(ct+pe()-.5,vt+pe()-.5,.95+pe()*.55)))),Ft(o,13,6*xt,(A,L)=>It(A,L,1.1+pe()*.5)),Ft(o,-13,6*xt,(A,L)=>It(A,L,1.1+pe()*.5)),a.forEach(([A,L])=>{let K=[...L,L[0]];[-1,1].forEach(ct=>Ft(K,ct*(A==="canal"?5:A==="lagoon"?9:6),8.5*xt,(vt,Tt)=>{fe(vt,Tt)&&(Oh[A]?F:Ht).push([vt,Tt,.95+pe()*.5])}))});let ie=(A,L)=>{let K=A.map(Zt=>Zt[0]),ct=A.map(Zt=>Zt[1]),vt=Math.min(...K),Tt=Math.max(...K),Ut=Math.min(...ct),Ct=Math.max(...ct),te=(Tt-vt)*(Ct-Ut)*L/xt;for(let Zt=0;Zt<te;Zt++){let ee=vt+pe()*(Tt-vt),oe=Ut+pe()*(Ct-Ut);ti(A,ee,oe)&&It(ee,oe,.8+pe()*.7)}};r.lots.forEach(A=>ie(A,.017)),r.uni&&ie(r.uni,.03),r.house.forEach(A=>{pe()<.7/xt&&It(A[0]+(pe()-.5)*7,A[1]+(pe()-.5)*7,.5+pe()*.35)});let bt=[];_e.cay({add:It,scat:ie,inP:ti,rnd:pe,low:n,tp:F,pp:Ht,free:fe,along:Ft,roads:l,E:r});let Lt=new je,C=new he,b=(A,L,K,ct)=>{let vt=new yn(A,L,K.length);return K.forEach((Tt,Ut)=>{ct(Tt,Ut,vt),Lt.updateMatrix(),vt.setMatrixAt(Ut,Lt.matrix)}),vt.castShadow=!0,vt.receiveShadow=!n,i.add(vt),vt},et=new rn({vertexColors:!0,side:We}),Et=new rn({vertexColors:!0}),St=(A,L,K)=>{Lt.position.set(A[0]-tn,0,A[1]-en),Lt.rotation.set(0,pe()*6.28,0),Lt.scale.setScalar(A[2]*1.25),K.setColorAt(L,C.setHSL(.17+pe()*.13,.16+pe()*.26,.62+pe()*.32))},Nt=ad(H,Je,tn,en,n);Nt.meshes.forEach(A=>i.add(A)),h.push(...Nt.night),Nt.palms.forEach(([A,L,K])=>{(!n||pe()<.6)&&Ht.push([A+tn,L+en,K])}),b(ge,Et,F,St),b(wt,et,Ht,St),await s();let At=new Je,dt=Sn(0,0,0,1,1),ft=Ce("#f1e9dc");At.ring(dt,0,.62,ft);let Ot=Sn(0,0,0,1.12,1.16),zt=Ce("#ffffff");[[0,1],[1,2],[2,3],[3,0]].forEach(([A,L])=>{let K=Ot[A],ct=Ot[L],vt=[[-.22,0],[.22,0],[.22,0],[-.22,0]],Tt=vt[L],Ut=vt[A],Ct=ct[0]-K[0],te=ct[1]-K[1],Zt=Math.hypot(Ct,te),ee=[-te/Zt*.6,.8,Ct/Zt*.6];At.quad([K[0],.6,K[1]],[ct[0],.6,ct[1]],[Tt[0],1,Tt[1]],[Ut[0],1,Ut[1]],ee,[0,0,0,0,0,0,0,0],[.999,.999,.999])});let G=At.build(),gt=["#9aa3aa","#8b949c","#a9a59d","#b98a72","#7f8a94"],Pt=new Je;Pt.ring(dt,0,.62,ft);let kt=G.clone();kt.setIndex([...G.index.array].slice(24));let Yt=new rn({vertexColors:!0,side:We}),Kt=(A,L,K)=>{Lt.position.set(A[0]-tn,0,A[1]-en),Lt.rotation.set(0,-A[4]*Math.PI/180,0),Lt.scale.set(A[2],5.4*(A[5]||1),A[3]),K.setColorAt(L,C.set(K.userData.r?A[5]?["#b0674c","#a35a44","#8b949c","#c0b7a8"][pe()*4|0]:gt[(A[0]/90+A[1]/120|0)%5]:"#ffffff").multiplyScalar(.92+pe()*.14))};if(r.house.length){let A=[...r.house,...bt],L=new yn(Pt.build(),Yt,A.length),K=new yn(kt,Yt,A.length);K.userData.r=1;for(let ct of[L,K])A.forEach((vt,Tt)=>{Kt(vt,Tt,ct),Lt.updateMatrix(),ct.setMatrixAt(Tt,Lt.matrix)}),ct.castShadow=!0,ct.receiveShadow=!n,i.add(ct)}await s();let de=Bh(["#f3efe6","#cfc8ba","#4f6473","#f3efe6"]),Dt=new Je,se=new Je,ae=new Je,jt=[1,1,1],Ee=A=>A.map(L=>[L[0]-tn,L[1]-en]),ke=(A,L)=>{let K=A.reduce((ct,vt)=>[ct[0]+vt[0]/A.length,ct[1]+vt[1]/A.length],[0,0]);return A.map(ct=>{let vt=Math.hypot(ct[0]-K[0],ct[1]-K[1]);return[K[0]+(ct[0]-K[0])*(1-L/vt),K[1]+(ct[1]-K[1])*(1-L/vt)]})},un=[],es=xx(n);r.bl.forEach(([A,L,K,ct,vt=-.72])=>{let Tt=Ee(ct),Ut=K*ji*1.15;if(L==="school"||L==="uni"){let Ct=L==="uni"?Ce("#b9bcbb"):[Ce("#e07b3a"),Ce("#4a7fb5"),Ce("#d9d4c8")][A.length%3],te=Tt.reduce((Zt,ee)=>[Zt[0]+ee[0]/4,Zt[1]+ee[1]/4],[0,0]);if(Tt.forEach((Zt,ee)=>{if(ee===3&&L==="school")return;let oe=Tt[(ee+1)%4],Ne=oe[0]-Zt[0],qe=oe[1]-Zt[1],fn=Math.hypot(Ne,qe),Ae=Math.atan2(qe,Ne),Ze=(Zt[0]+oe[0])/2,wn=(Zt[1]+oe[1])/2,ze=Math.hypot(te[0]-Ze,te[1]-wn),Ke=Math.min(6.5,fn*.3);bn(Dt,se,Ze+(te[0]-Ze)/ze*3.6,wn+(te[1]-wn)/ze*3.6,Ae,fn-5,Ke,0,Ut,jt,Ct)}),A==="VinUni"){let Zt=Ce("#f7f3ea"),ee=Ce("#cfd0cb");[[17,0,11],[13,11,15],[9.5,15,23],[7,23,29],[4.6,29,34]].forEach(([oe,Ne,qe])=>{bn(oe>9?Dt:se,se,te[0],te[1],.5,oe,oe,Ne,qe,oe>9?jt:Zt,ee),bn(se,se,te[0],te[1],.5,oe+.8,oe+.8,qe-.5,qe,Zt,ee)}),un.push(["cone",te[0],39,te[1],2.2,10,"#f3ead6"],["cone",te[0],45.5,te[1],.7,5,"#e0b04a"])}}else if(L==="park")es.add(Tt,A);else if(L==="office"){let Ct=(ee,oe,Ne)=>[ee[0]+(oe[0]-ee[0])*Ne,ee[1]+(oe[1]-ee[1])*Ne],te=[Tt[0],Ct(Tt[0],Tt[1],.5),Ct(Tt[3],Tt[2],.5),Tt[3]],Zt=[Ct(Tt[0],Tt[1],.56),Tt[1],Tt[2],Ct(Tt[3],Tt[2],.56)];[[te,Ut],[Zt,Ut*.8]].forEach(([ee,oe])=>{ae.ring(ee,0,oe,jt,12,12),se.cap(ee,oe,Ce("#8fa6b5")),ae.ring(ke(ee,1.6),oe,oe+3.5,jt,12,12),se.cap(ke(ee,1.6),oe+3.5,Ce("#b9cbd6"))})}else if(L==="mall")se.ring(Tt,0,Ut*.72,Ce("#f6f3ec")),ae.ring(ke(Tt,2.5),Ut*.72,Ut,jt),se.cap(Tt,Ut*.72,Ce("#dcd8cd")),se.cap(ke(Tt,2.5),Ut,Ce("#e9ecec")),un.push(["vault",(Tt[0][0]+Tt[2][0])/2,Ut,(Tt[0][1]+Tt[2][1])/2,50,12,vt]);else{if(L==="shop"||L==="med"){let Ct=Tt,te=(ee,oe)=>[0,1].map(Ne=>(Ct[0][Ne]*(1-ee)+Ct[1][Ne]*ee)*(1-oe)+(Ct[3][Ne]*(1-ee)+Ct[2][Ne]*ee)*oe),Zt=Math.atan2(Ct[1][1]-Ct[0][1],Ct[1][0]-Ct[0][0]);for(let ee=0;ee<9;ee++){let oe=te(.16+ee%3*.34,.18+(ee/3|0)*.32),Ne=ee%4===1;bn(se,se,oe[0],oe[1],Zt,6+pe()*5,4+pe()*3,Ut,Ut+(Ne?.5:1.8),Ce(Ne?"#7fb35a":"#e9e6de"),Ce(Ne?"#7fb35a":ee%3?"#4f86ad":"#f3f1ea"))}}Dt.ring(Tt,0,Ut),se.cap(Tt,Ut,Ce(L==="shop"?"#a9b0b3":"#d9d4c8"))}});let ns=mn(n,{map:de.map,roughnessMap:de.rough,roughness:1,vertexColors:!0,emissive:16777215,emissiveMap:de.dim,emissiveIntensity:0}),Xs=mn(n,{vertexColors:!0,roughness:.8}),[bs,In]=Zn(128,128),Pn=mn(n,{map:(()=>{for(let A=0;A<8;A++)for(let L=0;L<8;L++)In.fillStyle=["#3f78a6","#2f6592","#5590bb","#285a86"][pe()*4|0],In.fillRect(A*16,L*16,16,16),In.fillStyle="rgba(205,225,238,.5)",In.fillRect(A*16,L*16,16,2),In.fillRect(A*16,L*16,1.5,16);return Cn(bs,1)})(),roughness:.1,metalness:.5,emissive:16777215,emissiveMap:(()=>{let[A,L]=Zn(128,128);L.fillStyle="#0b1626",L.fillRect(0,0,128,128);for(let K=0;K<64;K++)pe()<.3&&(L.fillStyle=pe()<.7?"#ffcf86":"#cfe3ff",L.fillRect(K%8*16+2,(K>>3)*16+4,12,8));return Cn(A,1)})(),emissiveIntensity:0});h.push([ns,"emissiveIntensity",0,1.2],[Pn,"emissiveIntensity",0,.8]),[[Dt,ns],[se,Xs],[ae,Pn]].forEach(([A,L])=>{let K=new re(A.build(),L);K.castShadow=K.receiveShadow=!0,i.add(K)}),es.build().forEach(A=>i.add(A)),h.push(...es.night);let is=mn(n,{color:6737872,roughness:.12,metalness:.3,side:We});un.forEach(A=>{let L;A[0]==="cone"?(L=new re(new pn(A[4],A[5],4),new rn({color:A[6]})),L.position.set(A[1],A[2],A[3]),L.rotation.y=.5+Math.PI/4):(L=new re(new Ve(1,1,1,18,1,!1,0,Math.PI),is),L.scale.set(A[5]*.35,A[4],A[5]/2),L.rotation.set(0,A[6],Math.PI/2,"YXZ"),L.position.set(A[1],A[2],A[3])),L.castShadow=!0,i.add(L)}),await s();let ss=[];[...l.filter(A=>A[0]>=5),[16,o],[16,o]].forEach(([A,L])=>[-1,1].forEach(K=>Ft(L,K*A*.27,13,(ct,vt,Tt)=>{pe()<.55&&ti(Gs,ct,vt)&&ss.push([ct,vt,Tt])})));let di=Qn([new Ve(.71,.71,.5,4,1).rotateY(Math.PI/4).scale(1.6,1,.75).translate(0,.45,0),new Ve(.5,.66,.42,4,1).rotateY(Math.PI/4).scale(1,1,.75).translate(-.1,.9,0)]);b(di,mn(n,{roughness:.4}),ss,(A,L,K)=>{Lt.position.set(A[0]-tn,0,A[1]-en),Lt.rotation.set(0,-A[2],0),Lt.scale.setScalar(1),K.setColorAt(L,C.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][pe()*6|0]))});{let A=_e.thuyen.map((L,K)=>[...L,K*1.7]);b(Qn([new Ve(.9,.5,.8,6).scale(2.2,1,1),new pn(1.5,5,3).scale(1,1,.12).translate(0,3,0)]),mn(n,{roughness:.5}),A,(L,K,ct)=>{Lt.position.set(L[0]-tn,.5,L[1]-en),Lt.rotation.set(0,L[2],0),Lt.scale.setScalar(1.15),ct.setColorAt(K,C.set(["#ffffff","#ffd23f","#ff7f50","#ffffff"][K%4]))})}let zn=[];a.forEach(([A,L])=>{Oh[A]||A==="pearl"||(Ft([...L,L[0]],A==="lagoon"?5.5:3,A==="lagoon"?8:16,(K,ct)=>{!ti(L,K,ct)&&ti(Gs,K,ct)&&zn.push([K,ct])}),Ft([...L,L[0]],A==="lagoon"?-5.5:-3,A==="lagoon"?8:16,(K,ct)=>{!ti(L,K,ct)&&ti(Gs,K,ct)&&zn.push([K,ct])}))}),b(Qn([ce(new pn(1.35,.9,8).translate(0,1.9,0),"#8a6a40","#c79f62"),ce(new Ve(.09,.09,1.6,4).translate(0,.8,0),"#7a5f40")]),Et,zn,(A,L,K)=>{Lt.position.set(A[0]-tn,.15,A[1]-en),Lt.rotation.set(0,pe()*6,0),Lt.scale.setScalar(.9+pe()*.35),K.setColorAt(L,C.set("#ffffff"))}),_e.rieng&&_e.rieng({S:i,water:a,mat:mn,low:n,night:h,Geo:Je,col:Ce,box:bn,rect:Sn,tex:Cn,mkc:Zn,rnd:pe,E:r,along:Ft,inst:b,spline:Vs,vm:Et,o3:Lt,cT:C,free:fe,tree:ge});let Jn=[],Ui=(A,L,K)=>ti(Gs,A,L)&&Jn.push(A-tn,K,L-en);l.forEach(([A,L])=>Ft(L,A/2+1.4,n?13:8.5,(K,ct)=>Ui(K,ct,3.2))),[-10,10].forEach(A=>Ft(o,A,13,(L,K)=>Ui(L,K,4))),a.forEach(([A,L])=>{Oh[A]||[-7,7].forEach(K=>Ft([...L,L[0]],K,A==="lagoon"?7:10,(ct,vt)=>{ti(L,ct,vt)||Ui(ct,vt,1.6)}))}),Nt.lamps.forEach(([A,L,K])=>Jn.push(A,K,L));let[pi,O]=Zn(64,64),it=O.createRadialGradient(32,32,0,32,32,32);[[0,"rgba(255,244,214,1)"],[.14,"rgba(255,214,140,.9)"],[.4,"rgba(255,160,60,.28)"],[1,"rgba(255,140,40,0)"]].forEach(A=>it.addColorStop(...A)),O.fillStyle=it,O.fillRect(0,0,64,64);let pt=new He;pt.setAttribute("position",new xe(Jn,3));let Gt=new wi({map:Cn(pi),size:n?40:30,transparent:!0,opacity:0,depthWrite:!1,blending:li,fog:!1}),Xt=new Wi(pt,Gt);Xt.renderOrder=6,Xt.frustumCulled=!1,i.add(Xt),h.push([Gt,"opacity",0,.85]),await s();let ue=(A,L)=>{let[K,ct]=Zn(2048,1024),vt=ct.createLinearGradient(0,0,0,1024);A.forEach(([te,Zt])=>vt.addColorStop(te,Zt)),ct.fillStyle=vt,ct.fillRect(0,0,2048,1024);let Tt=(te,Zt,ee,oe,Ne,qe)=>{for(let fn of[te,te-2048,te+2048]){if(fn+ee<0||fn-ee>2048)continue;ct.save(),ct.translate(fn,Zt),ct.scale(1,oe);let Ae=ct.createRadialGradient(0,0,0,0,0,ee);Ae.addColorStop(0,`rgba(${Ne},${qe})`),Ae.addColorStop(1,`rgba(${Ne},0)`),ct.fillStyle=Ae,ct.fillRect(-ee,-ee,2*ee,2*ee),ct.restore()}};if(((te,Zt,ee,oe)=>Tt(te,Zt,ee,.7,L?"255,244,214":"255,170,90",oe))(600,L?380:505,420,L?.5:.45),L)for(let te=0;te<44;te++){let Zt=pe()*2048,ee=395+pe()*88,oe=.35+(490-ee)/130;for(let Ne=0;Ne<16;Ne++){let qe=pe()-.5;Tt(Zt+qe*150*oe,ee-(1-qe*qe*4)*pe()*26*oe,(9+pe()*17)*oe,.75,"255,255,255",.3)}Tt(Zt,ee+5*oe,62*oe,.16,"150,172,196",.22)}else for(let te=0;te<70;te++){let Zt=pe()*2048,ee=300+pe()*190;for(let oe=0;oe<7;oe++)Tt(Zt+(pe()-.5)*260,ee+(pe()-.5)*16,60+pe()*90,.13,["120,130,175","170,140,160","90,105,155","210,160,140"][pe()*4|0],.1)}let Ct=Cn(K);return Ct.wrapS=Vi,Ct},Te=new Ti(4200,32,24),w=new re(Te,new xn({map:ue([[0,"#1f66b4"],[.34,"#3f8fd6"],[.43,"#7fbbea"],[.485,"#d6e8f2"],[.5,"#f3ead8"],[1,"#b9c7a6"]],1),side:on,fog:!1,toneMapped:!1,depthWrite:!1})),q=new re(Te,new xn({map:ue([[0,"#0a1230"],[.25,"#14234c"],[.4,"#16254e"],[.455,"#243566"],[.482,"#4d5682"],[.499,"#bd8870"],[.506,"#46506f"],[1,"#141d38"]]),side:on,fog:!1,toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}));w.renderOrder=-2,q.renderOrder=-1,i.add(w,q),h.push([q.material,"opacity",0,1]);let ht=new hs;ht.add(new re(Te,w.material));let ot=new Rr(t),st=ot.fromScene(ht,0,1,9e3).texture,Bt=new hs,Qt=new xn({map:q.material.map,side:on});Bt.add(new re(Te,Qt));let tt=ot.fromScene(Bt,0,1,9e3).texture;ot.dispose(),i.environment=st;let[mt,Rt]=Zn(128,128),Wt=Rt.createRadialGradient(64,64,0,64,64,64);return[[0,"rgba(255,190,80,.95)"],[.45,"rgba(255,170,60,.5)"],[1,"rgba(255,150,40,0)"]].forEach(A=>Wt.addColorStop(...A)),Rt.fillStyle=Wt,Rt.fillRect(0,0,128,128),{night:h,halo:Cn(mt),e1:st,e2:tt,water:Q,trees:F.length+Ht.length}}var le=i=>document.querySelector(i),Br=i=>[...document.querySelectorAll(i)],Bn=(i,t=1)=>i.toFixed(t).replace(".",","),Fe=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ur=_e.TYPES,yx=Object.keys(Ur).filter(i=>i!=="a"),yd=i=>{let t=i.filter(n=>n.th).length,e=i.length-t;return[e||!t?e+" t\xF2a":"",t?t+" khu th\u1EA5p t\u1EA7ng":""].filter(Boolean).join(" v\xE0 ")},Va=()=>new Promise(i=>setTimeout(i)),ni=matchMedia("(prefers-reduced-motion: reduce)").matches,yt={type:"a",lo:null,hi:null,view:!1,vc:[],sel:null,dusk:null},De,Pe=null;fetch("data.json").then(i=>{if(!i.ok)throw 0;return i.json()}).then(async i=>{De=i,De.by=Object.fromEntries(De.t.map(s=>[s.k,s])),Ex(),Qi();try{Pe=await Rx(),le("#stage").classList.add("ready"),Pe.sync()}catch{le("#stage").classList.add("nogl"),le("#stage-msg").textContent="Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 3D. B\u1ED9 l\u1ECDc v\xE0 danh s\xE1ch t\xF2a b\xEAn d\u01B0\u1EDBi v\u1EABn d\xF9ng b\xECnh th\u01B0\u1EDDng."}let t=new URLSearchParams(location.search),e=t.get("toa"),n=t.get("goc");e&&De.by[e]&&Wa(e,!0),n&&Pe?Pe.view(n):e&&De.by[e]&&Pe&&Pe.canh(e,t.get("canh"))}).catch(()=>{le("#stage-msg").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3. Anh/Ch\u1ECB th\u1EED t\u1EA3i l\u1EA1i trang, ho\u1EB7c xem b\u1EA3ng gi\xE1 theo t\xF2a b\xEAn d\u01B0\u1EDBi."});var Ws=i=>i.p[yt.type],On=()=>yt.lo!=null||yt.hi!=null||yt.view,Hs=()=>yt.dusk??On(),Md=i=>(yt.lo==null||i>=yt.lo)&&(yt.hi==null||i<=yt.hi),Sd=i=>i[1]==="k"?(yt.lo==null||i[4]>=yt.lo)&&(yt.hi==null||i[3]<=yt.hi):Md(i[0]),kr=["b\u1EAFc","\u0111\xF4ng b\u1EAFc","\u0111\xF4ng","\u0111\xF4ng nam","nam","t\xE2y nam","t\xE2y","t\xE2y b\u1EAFc"],bd=["","nh\xECn xa","nh\xECn r\xF5","nh\xECn g\u1EA7n"],wd=["eco","boi","cv"],zr=(i,t)=>i.vl.find(e=>e[0]===t),Ha=i=>De.vc.find(t=>t[0]===i),ec=i=>i.length>1?i.slice(0,-1).join(", ")+" v\xE0 "+i[i.length-1]:i[0]||"",vx=i=>/^(Hồ|Công|Pháo|Bể|Nhánh|Biển|Kênh|Sông|Vườn|Khuôn|Điểm) /.test(i)?i[0].toLowerCase()+i.slice(1):i,Ed=i=>i[0].toUpperCase()+i.slice(1),Gh=i=>vx(Ha(i)[2]||Ha(i)[1]),Vh=i=>i<5?"g\u1EA7n nh\u01B0 m\u1ECDi t\u1EA7ng":"t\u1EEB kho\u1EA3ng t\u1EA7ng "+i,Ad=i=>i?i<15?", ngay s\xE1t":`, c\xE1ch kho\u1EA3ng ${i<995?Math.round(i/10)*10+" m":Bn(i/1e3)+" km"}`:"",Mx=i=>i?". T\u1EEB xa th\u1EA5y th\xE1p tr\u01B0\u1EE3t, m\xE1i v\xF2m tr\u01B0\u1EDBc; m\u1EB7t h\u1ED3 "+(i>90?"g\u1EA7n nh\u01B0 b\u1ECB m\xE1i nh\xE0 ph\xEDa tr\u01B0\u1EDBc che":"ch\u1EC9 l\u1ED9 m\u1ED9t ph\u1EA7n, t\u1EEB kho\u1EA3ng t\u1EA7ng "+i):"",Td=i=>(typeof i[3]=="string"?i[3]:i[3].map(([t,e])=>`m\u1EB7t ${ec(t.map(n=>kr[n]))} ${Vh(e)}`).join("; "))+Ad(i[2])+Mx(i[5]),Sx={eco:" \u0110\u1EB9p nh\u1EA5t l\xFAc l\xEAn \u0111\xE8n, tr\u1EDDi m\xF9 th\xEC kh\xF3 th\u1EA5y.",phao:" Ch\u1EC9 c\xF3 v\xE0o d\u1ECBp l\u1EC5, s\u1EF1 ki\u1EC7n."},zh=(i,t,e)=>{let n=zr(i,t),s=n&&typeof n[3]!="string"&&n[3].find(r=>r[0].includes(e));return s?s[1]:99},Rd=(i,t)=>kr.map((e,n)=>[n,Math.max(...t.map(s=>zh(i,s,n)))]).sort((e,n)=>e[1]-n[1]).find(e=>e[1]<99),bx=i=>{let t=i.vl.map(e=>e[0]).filter(e=>!wd.includes(e));return kr.map((e,n)=>{let s=t.filter(r=>zh(i,r,n)<99);return{i:n,L:s,n:Math.max(0,...s.map(r=>zh(i,r,n)))}}).sort((e,n)=>n.L.length-e.L.length||e.n-n.n)[0]},Cd=i=>!yt.view||(yt.vc.length?yt.vc.every(t=>zr(i,t)):i.vr===2),Id=i=>{let t=Ws(i);return t?Sd(t):yt.lo==null&&yt.hi==null&&(!i.th||yt.type==="a")},Pd=i=>Id(i)&&Cd(i),wx=i=>i.l.filter(([t,e])=>(yt.type==="a"||String(e)===yt.type)&&Md(t)).length,vd=i=>Bn(i,i%1?1:0),ts=i=>i?i[1]==="k"?(i[3]===i[4]?"":vd(i[3])+"\u2013")+vd(i[4])+" t\u1EF7":(i[1]==="o"?"":"\u2248")+Bn(i[0])+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1";function kh(){let i=yt.lo,t=yt.hi,e=n=>Bn(n,n%1?1:0);return i==null&&t==null?"":i==null?`d\u01B0\u1EDBi ${e(t)} t\u1EF7`:t==null?`t\u1EEB ${e(i)} t\u1EF7`:`${e(i)}\u2013${e(t)} t\u1EF7`}function Ex(){let i=le("#amdlg");le("#amx").onclick=()=>i.close(),i.addEventListener("click",s=>{s.target===i&&i.close()}),i.addEventListener("click",s=>{performance.now()-Dd<450&&(s.stopPropagation(),s.preventDefault())},!0),le("#amprev").onclick=()=>Or(Fr-1),le("#amnext").onclick=()=>Or(Fr+1),le("#amsee").onclick=()=>{i.close(),le("#stage").scrollIntoView({block:"center",behavior:ni?"auto":"smooth"}),yt.amk=Fr,Pe.mode("am"),Pe.see(Fr)},Br("[data-type]").forEach(s=>s.onclick=()=>{yt.type=s.dataset.type,Qi()}),Br("[data-r]").forEach(s=>s.onclick=()=>{let r=s.getAttribute("aria-pressed")==="true",[a,l]=s.dataset.r.split("-");yt.lo=r||!a?null:+a,yt.hi=r||!l?null:+l,le("#lo").value=yt.lo??"",le("#hi").value=yt.hi??"",Qi()});let t=s=>{let r=parseFloat(String(s).replace(",","."));return r>0?r:null},e=()=>{yt.lo=t(le("#lo").value),yt.hi=t(le("#hi").value),yt.lo!=null&&yt.hi!=null&&yt.lo>yt.hi&&([yt.lo,yt.hi]=[yt.hi,yt.lo]),Qi()},n;["lo","hi"].forEach(s=>le("#"+s).oninput=()=>{clearTimeout(n),n=setTimeout(e,350)}),le("#fview").onchange=s=>{yt.view=s.target.checked,yt.vc=[],Qi()},le("#vcs").innerHTML=De.vc.map(([s,r,a])=>`<button type="button" class="fc" data-vc="${s}">${Fe(a||r)} <small></small></button>`).join(""),Br("[data-vc]").forEach(s=>s.onclick=()=>{let r=s.dataset.vc;yt.vc=yt.vc.includes(r)?yt.vc.filter(a=>a!==r):[...yt.vc,r],Qi()}),le("#reset").onclick=()=>{yt.type="a",yt.lo=yt.hi=yt.dusk=null,yt.view=!1,yt.vc=[],le("#lo").value=le("#hi").value="",le("#fview").checked=!1,Qi(),Pe&&Pe.home()},document.addEventListener("click",s=>{let r=s.target.closest("[data-am]");if(r){Or(+r.dataset.am);return}let a=s.target.closest("[data-toa]");if(a){le("#amdlg").open&&le("#amdlg").close(),s.preventDefault(),Wa(a.dataset.toa,!0),a.closest(".belowmap")&&le("#ban-do").scrollIntoView({behavior:ni?"auto":"smooth"});return}let l=s.target.closest("[data-goc]");if(l&&Pe){Pe.view(l.dataset.goc);let d=le("#stage").getBoundingClientRect();(d.top<0||d.bottom>innerHeight)&&le("#stage").scrollIntoView({block:"center",behavior:ni?"auto":"smooth"});return}let o=s.target.closest("[data-canh]");if(o&&Pe){o.dataset.tu!==yt.sel&&Wa(o.dataset.tu,!1),Pe.canh(o.dataset.tu,o.dataset.canh);let d=le("#stage").getBoundingClientRect();(d.top<0||d.bottom>innerHeight)&&le("#stage").scrollIntoView({block:"center",behavior:ni?"auto":"smooth"});return}let h=s.target.closest("[data-loc]");if(h){yt.view=!0,yt.vc=[h.dataset.loc],le("#fview").checked=!0,yt.sel&&(yt.sel=null),Qi(),Pe&&Pe.home(),le("#ban-do").scrollIntoView({behavior:ni?"auto":"smooth"});return}let c=s.target.closest("[data-settype]");if(c){yt.type=c.dataset.settype,Qi();return}let m=s.target.closest("[data-xe]");if(m){Or(+m.dataset.xe);return}let u=s.target.closest("[data-ask]");if(u){let d=document.querySelector('[name="ghi-chu"]');d&&(d.value="Quan t\xE2m "+(De.by[u.dataset.ask].th?"":"t\xF2a ")+De.by[u.dataset.ask].n+(kh()?", t\u1EA7m ti\u1EC1n "+kh():"")+(yt.type!=="a"?", "+Ur[yt.type]:""))}s.target.closest("#pclose")&&(yt.sel=null,Hh(),Pe&&Pe.sync(),matchMedia("(max-width: 1000px)").matches&&le("#stage").scrollIntoView({block:"center",behavior:ni?"auto":"smooth"}))}),le("#mini").onclick=()=>le("#panel").scrollIntoView({behavior:ni?"auto":"smooth",block:"start"})}function Qi(){Br("[data-type]").forEach(l=>l.setAttribute("aria-pressed",l.dataset.type===yt.type)),Br("[data-r]").forEach(l=>{let[o,h]=l.dataset.r.split("-");l.setAttribute("aria-pressed",(o?+o:null)===yt.lo&&(h?+h:null)===yt.hi)});let i=l=>{let o=Ws(l);return o?o[1]==="k"?o[3]:o[0]:99},t=l=>Math.min(...yt.vc.map(o=>zr(l,o)[1]))+(yt.vc.length>1&&Rd(l,yt.vc)?9:0),e=De.t.filter(Pd).sort((l,o)=>(yt.vc.length?t(o)-t(l):0)||i(l)-i(o));le("#fvc").hidden=!yt.view,yt.view&&Br("[data-vc]").forEach(l=>{let o=l.dataset.vc,h=yt.vc.includes(o),c=h?yt.vc:[...yt.vc,o],m=De.t.filter(u=>Id(u)&&c.every(d=>zr(u,d))).length;l.setAttribute("aria-pressed",h),l.disabled=!m&&!h,l.lastElementChild.textContent=m});let n=On(),s=kh();n&&(yt.nk||yt.am)&&Pe&&Pe.mode("apt");let r=De.t.filter(l=>l.p[yt.type]||yt.type==="a");le("#count").innerHTML=n?`<b>${_e.khu2?yd(e):e.length+"/"+De.t.length+" t\xF2a"}</b> ph\xF9 h\u1EE3p: ${[s&&_e.gia+" "+Ur[yt.type]+" "+s,yt.vc.length?"nh\xECn ra "+ec(yt.vc.map(Gh)):yt.view&&"c\xF3 m\u1EB7t nh\xECn g\u1EA7n ho\u1EB7c nh\xECn r\xF5 c\u1EA3nh \u0111\u1EB9p"].filter(Boolean).join(", ")}${yt.view&&!yt.vc.length?". Ch\u1ECDn c\u1EA3nh \u1EDF tr\xEAn \u0111\u1EC3 l\u1ECDc k\u1EF9 h\u01A1n, t\xEDnh c\u1EA3 n\u01A1i nh\xECn xa.":""}`:`<b>${yd(_e.khu2?r:De.t)}</b>, \u0111ang xem ${_e.gia} ${Ur[yt.type]}`;let a="";if(s&&e.length<8){let l=yx.filter(o=>o!==yt.type).map(o=>[o,De.t.filter(h=>h.p[o]&&Sd(h.p[o])&&Cd(h)).length]).filter(o=>o[1]);l.length?a=(e.length?"Mu\u1ED1n th\xEAm l\u1EF1a ch\u1ECDn? ":`Kh\xF4ng ${_e.dv} n\xE0o c\xF3 ${_e.gia} ${Ur[yt.type]} ${s}. `)+`V\u1EDBi t\u1EA7m n\xE0y, th\u1EED xem: ${l.map(([o,h])=>`<button type="button" class="lk" data-settype="${o}">${Ur[o]} (${h} ${_e.dv})</button>`).join(" ")}`:e.length||(a="Ch\u01B0a c\xF3 t\xF2a n\xE0o kh\u1EDBp. Anh/Ch\u1ECB n\u1EDBi kho\u1EA3ng gi\xE1 ho\u1EB7c b\u1ECF l\u1ECDc h\u01B0\u1EDBng nh\xECn.")}le("#hint").innerHTML=a,le("#hint").hidden=!a,le("#list").innerHTML=n?e.map(l=>{let o=Ws(l),h=s?wx(l):0;return`<li><button type="button" data-toa="${l.k}"><b>${Fe(l.n)}</b><span class="lp">${ts(o)}</span><small>${Fe(De.z[l.z].e||De.z[l.z].n)}${s?` \xB7 ${l.l.length?h+" tin rao trong t\u1EA7m":o&&o[1]==="k"?"kho\u1EA3ng tham kh\u1EA3o":"ch\u01B0a c\xF3 tin ri\xEAng"}`:""}</small>${yt.view?`<small class="lv">${Fe(Ax(l))}</small>`:""}</button></li>`}).join(""):"",le("#listbox h2").textContent=`${_e.khu2?"N\u01A1i":"T\xF2a"} ph\xF9 h\u1EE3p, ${yt.vc.length?"nh\xECn g\u1EA7n x\u1EBFp tr\u01B0\u1EDBc":"gi\xE1 t\u1EEB th\u1EA5p \u0111\u1EBFn cao"}`,le("#listbox").hidden=!n||!e.length,Hh(),Pe&&Pe.sync()}function Ax(i){if(yt.vc.length>1){let e=Rd(i,yt.vc);return e?`M\u1EB7t ${kr[e[0]]} th\u1EA5y c\u1EA3 ${yt.vc.length} c\u1EA3nh, ${Vh(e[1])}`:i.th?"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t d\xE3y kh\xE1c nhau":"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t m\u1EB7t kh\xE1c nhau c\u1EE7a t\xF2a"}let t=yt.vc.length&&zr(i,yt.vc[0]);return t?Ed((t[1]?bd[t[1]]+", ":"")+Td(t)):"Th\u1EA5y "+ec(i.vl.filter(e=>e[1]>1&&!wd.includes(e[0])).map(e=>Gh(e[0])))}function Wa(i,t){yt.sel=i,Hh(),Pe&&(Pe.sync(),t&&Pe.fly(i))}function Hh(){let i=le("#panel"),t=De.by[yt.sel],e=le("#mini");if(e.hidden=!t,i.parentNode.classList.toggle("co-toa",!!t),!t){i.innerHTML=le("#ptpl").innerHTML;return}let n=De.z[t.z],s=Ws(t);e.innerHTML=`<b>${Fe(t.n)}</b> ${ts(s)} <span>Xem \u01B0u, nh\u01B0\u1EE3c \u0111i\u1EC3m \u2193</span>`;let r=_e.chung(n),a=(M,g)=>{let p=t.p[M];return p?p[1]==="k"?`<tr${M===yt.type?' class="on"':""}><th>${g}</th><td><b>${ts(p)}</b></td><td><small>${Fe(p[5]||"kho\u1EA3ng tham kh\u1EA3o")}</small></td></tr>`:`<tr${M===yt.type?' class="on"':""}><th>${g}</th><td><b>${ts(p)}</b></td><td>${Bn(p[3])===Bn(p[4])?Bn(p[3]):Bn(p[3])+"\u2013"+Bn(p[4])} t\u1EF7<small>${p[1]==="o"?p[2]+" tin c\u1EE7a t\xF2a":p[2]+" tin "+r}</small></td></tr>`:`<tr><th>${g}</th><td colspan="2">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</td></tr>`},l=(M,g)=>{let p=t.p[M];return p?`<tr${M===yt.type?' class="on"':""}><th>${g}</th><td colspan="2"><b>${ts(p)}</b><small>${Fe(p[5]||"")}</small></td></tr>`:""},o=M=>"<ul>"+M.map(g=>`<li>${Fe(g)}</li>`).join("")+"</ul>",h=M=>Math.max(1,Math.round(M*75/1e3/20*60)),c=Object.entries(t.w).sort((M,g)=>M[1]-g[1]).map(([M,g])=>`<li><span>${M}</span><b>${g<=15?`${g} ph\xFAt \u0111i b\u1ED9`:`${h(g)} ph\xFAt \u0111i xe`}</b></li>`).join(""),m=t.th?null:bx(t),u=m&&m.L.length>1?`M\u1EB7t ${kr[m.i]}, ${Vh(m.n)}, th\u1EA5y c\xF9ng l\xFAc ${Fe(ec(m.L.map(Gh)))}.`:"",d=t.p.a&&t.p.a[1]==="o",f=De.am.map((M,g)=>[g,M.xe&&!M.cho?Ld(t,M):1e9]).sort((M,g)=>M[1]-g[1])[0];i.innerHTML=`<div class="ph1"><div><p class="eyebrow">${Fe(n.e||n.n)}</p><h2>${Fe(t.n)}</h2></div><button type="button" id="pclose" aria-label="\u0110\xF3ng">\xD7</button></div>
  <p class="pmeta">${t.mo?Fe(t.mo):`${t.f} t\u1EA7ng${t.u?` \xB7 ${t.u.toLocaleString("vi-VN")} c\u0103n`:""}`} \xB7 ${Fe(n.h)}</p>
  ${t.ap?`<p class="warn">${Fe(typeof t.ap=="string"?t.ap:"V\u1ECB tr\xED t\xF2a n\xE0y tr\xEAn b\u1EA3n \u0111\u1ED3 l\xE0 g\u1EA7n \u0111\xFAng: t\xE0i li\u1EC7u em c\xF3 ch\u1EC9 r\xF5 l\xF4 \u0111\u1EA5t, ch\u01B0a r\xF5 t\xF2a n\xE0o \u0111\u1EE9ng tr\u01B0\u1EDBc, t\xF2a n\xE0o \u0111\u1EE9ng sau.")}</p>`:""}
  ${t.th?`<table class="ptab ptk"><caption>Kho\u1EA3ng ${_e.gia}</caption><tbody>${_e.HANGTT.map(M=>l(...M)).join("")}</tbody></table>`:`<table class="ptab"><caption>${t.p.a&&t.p.a[1]==="k"?"M\u1EE9c gi\xE1 d\u1EF1 ki\u1EBFn":"Gi\xE1 rao trung b\xECnh"}</caption><tbody>${_e.HANG.map(M=>a(...M)).join("")}</tbody></table>`}
  ${n.gia?`<p class="warn">${Fe(n.gia)}</p>`:d||t.th?"":t.p.a?`<p class="warn">D\u1EA5u \u2248: t\xF2a n\xE0y qu\xE1 \xEDt tin rao n\xEAn d\xF9ng s\u1ED1 c\u1EE7a ${r}.</p>`:'<p class="warn">Ch\u1EE7 \u0111\u1EA7u t\u01B0 ch\u01B0a c\xF4ng b\u1ED1 t\xEAn t\xF2a n\xE0y n\xEAn em ch\u01B0a g\u1EAFn gi\xE1.</p>'}
  <h3>${t.th?"V\u1ECB tr\xED":"H\u01B0\u1EDBng nh\xECn"} ${t.vr===2?'<span class="tag2">H\u01B0\u1EDBng \u0111\u1EB9p</span>':""}</h3><p>${Fe(t.v)}${t.th?"":` <small>${t.vs==="r"?"Theo ghi ch\xFA trong tin rao.":"Suy t\u1EEB v\u1ECB tr\xED tr\xEAn b\u1EA3n \u0111\u1ED3, ch\u01B0a ki\u1EC3m t\u1EA1i c\u0103n."}</small>`}</p>
  ${t.vl.length?`<h3>C\u1EA3nh nh\xECn th\u1EA5y${t.th?"":", theo m\u1EB7t v\xE0 t\u1EA7ng"}</h3>${u?`<p class="nc">${u}</p>`:""}<ul class="vls">${t.vl.map(M=>`<li><b>${Fe(Ha(M[0])[1])}</b>${M[1]?` <span class="muc m${M[1]}">${bd[M[1]]}</span>`:""}<span class="vx">${Fe(Ed(Td(M)))}.${Sx[M[0]]||""}${M[4]?` <button type="button" class="lk" data-canh="${M[0]}" data-tu="${t.k}" aria-label="Xem th\u1EED t\u1EEB ban c\xF4ng: ${Fe(Ha(M[0])[1])}">Xem th\u1EED</button>`:""}</span></li>`).join("")}</ul><p class="tiny">Em t\xEDnh t\u1EEB v\u1ECB tr\xED v\xE0 chi\u1EC1u cao nh\xE0 tr\xEAn b\u1EA3n \u0111\u1ED3, c\xF3 th\u1EC3 l\u1EC7ch v\xE0i t\u1EA7ng. C\xE2y l\u1EDBn ho\u1EB7c nh\xE0 x\xE2y sau c\xF3 th\u1EC3 che b\u1EDBt, n\xEAn l\xEAn \u0111\xFAng c\u0103n \u0111\u1EC3 xem.</p>`:""}
  <h3>V\xEC sao c\xF3 gi\xE1 n\xE0y</h3><p>${Fe(n.why)}</p>
  <div class="pc"><div class="pro"><h3>\u01AFu \u0111i\u1EC3m</h3>${o(n.pro)}</div><div class="con"><h3>Nh\u01B0\u1EE3c \u0111i\u1EC3m</h3>${o(n.con)}</div></div>
  <h3>Ch\u1ED7 \u0111\u1EC3 \xF4 t\xF4</h3><p class="oto">${n.xe?Fe(n.xe):`${n.ham?`<b>${n.ham} t\u1EA7ng h\u1EA7m.</b>`:"<b>Em ch\u01B0a c\xF3 t\xE0i li\u1EC7u ghi s\u1ED1 t\u1EA7ng h\u1EA7m.</b>"} Nh\xE0 \u0111\u1EC3 xe nhi\u1EC1u t\u1EA7ng g\u1EA7n nh\u1EA5t: <button type="button" class="lk" data-xe="${f[0]}">${Fe(De.am[f[0]].n)}</button>, kho\u1EA3ng ${f[1]} ph\xFAt \u0111i b\u1ED9. ${n.ham===1?"Nh\xE0 c\xF3 \xF4 t\xF4 n\xEAn h\u1ECFi ban qu\u1EA3n l\xFD c\xF2n su\u1EA5t g\u1EEDi th\xE1ng kh\xF4ng, r\u1ED3i m\u1EDBi \u0111\u1EB7t c\u1ECDc.":"Su\u1EA5t g\u1EEDi th\xE1ng v\xE0 m\u1EE9c ph\xED c\u1EA7n h\u1ECFi ban qu\u1EA3n l\xFD t\u1EA1i th\u1EDDi \u0111i\u1EC3m mua."}${n.xeq?" "+Fe(n.xeq):""}`}</p>
  <h3>C\u01B0 d\xE2n \u0111\u01B0\u1EE3c d\xF9ng</h3>${o(n.am)}
  <h3>\u0110i l\u1EA1i trong khu</h3><ul class="walk">${c}</ul><p class="tiny">\u01AF\u1EDBc t\xEDnh t\u1EEB b\u1EA3n \u0111\u1ED3: \u0111i b\u1ED9 4,5 km/gi\u1EDD, xe 20 km/gi\u1EDD, ch\u01B0a t\xEDnh th\u1EDDi gian ch\u1EDD thang m\xE1y v\xE0 g\u1EEDi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">H\u1ECFi c\u0103n ${t.th?"":"t\xF2a "}${Fe(t.n)}</a>${n.u?`<a class="btn btn-ghost" href="${n.u}">Trang ${Fe(n.n)}</a>`:""}</div>`,i.scrollTop=0}var Ld=(i,t)=>Math.max(1,Math.round(Math.hypot(i.c[0]-t.x,i.c[1]-t.y)*2.95*1.35/75)),Tx=i=>De.t.map(t=>[t,Ld(t,i)]).sort((t,e)=>t[1]-e[1]).slice(0,4),Fr=0,Dd=-999,Nd=".webp?v=2";function Or(i){Fr=(i+De.am.length)%De.am.length;let t=De.am[Fr],e=le("#amdlg");le("#amimg").src=`ti/${t.k}${Nd}`,le("#amimg").alt=t.n,le("#amname").textContent=t.n,le("#amkind").textContent={c:"\u1EA2nh ch\u1EE5p",p:"\u1EA2nh ph\u1ED1i c\u1EA3nh",m:"\u1EA2nh minh h\u1ECDa",b:"H\xECnh d\u1EF1ng tr\xEAn b\u1EA3n \u0111\u1ED3 n\xE0y"}[t.l]+(t.ng?" \xB7 "+t.ng:""),le("#amtext").textContent=t.d,le("#amnear").innerHTML=Tx(t).map(([n,s])=>`<button type="button" class="fc" data-toa="${n.k}">${Fe(n.s||n.n)} <small>${s} ph\xFAt</small></button>`).join(""),le("#amsee").hidden=!Pe,e.open||e.showModal(),e.scrollTop=0}async function Rx(){let i=le("#stage"),t=le("#gl"),e=le("#labels"),n=le("#lines"),s=i.clientWidth<700||matchMedia("(pointer: coarse)").matches,r=new Yl({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,s?1.75:2);r.setPixelRatio(a),r.toneMapping=Ta,r.toneMappingExposure=1.06,r.shadowMap.enabled=!0,r.shadowMap.type=Ds,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let l=new hs,o=new En(34,1,6,9500);l.fog=new ia(14674150,1100,4700);let h=new Sa(13624309,9212528,1),c=new Ea(16770751,3.6);c.position.set(-560,470,330),c.castShadow=!0;{let O=c.shadow.camera;[O.right,O.top]=_e.bong,O.left=-O.right,O.bottom=-O.top,O.near=50,O.far=1700,c.shadow.mapSize.setScalar(s?2048:4096),c.shadow.bias=-6e-4,c.shadow.normalBias=.9}l.add(h,c);let m=(O,it,pt=0)=>new J(O-tn,pt,it-en);await Va();let u=await xd(l,r,De,s,Va),d={},f=[],M=[],g={},p=gd(),y=new vn(1,1).rotateX(-Math.PI/2),x=new je,S=new xn({color:14042437,side:2,transparent:!0,opacity:.9});for(let O of De.t){(!g[O.z]||O.th)&&await Va();let it=g[O.z]||(g[O.z]=O.th?_e.matnha(O,s):Bh(Nr[O.z],O.z==="lop",s)),[pt,Gt,Xt,ue,Te,w]=O.th?_e.khoinha(O,De,s):_d(O),q=mn(s,{map:it.map,roughnessMap:it.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:it.dim,emissiveIntensity:0}),ht=mn(s,{vertexColors:!0,roughness:.85,emissive:16755002,emissiveIntensity:0});[[pt,q],[Gt,ht]].forEach(([tt,mt])=>{let Rt=new re(tt,mt);Rt.castShadow=Rt.receiveShadow=!0,Rt.userData.k=O.k,l.add(Rt),O.th||(f.push(Rt),M.push(Rt))});let ot=null;if(O.th){let tt=new re(Te,S);tt.visible=!1,tt.userData.k=O.k,l.add(tt),f.push(tt),ot=new re(w,S),ot.visible=!1,l.add(ot)}let st=mn(s,{color:Nr[O.z][3],vertexColors:!0,roughness:.8,emissive:16755002,emissiveIntensity:0});if(!s&&!O.th){let tt=new yn(p,st,ue.length/6);for(let mt=0;mt<ue.length;mt+=6)x.position.set(ue[mt],ue[mt+1],ue[mt+2]),x.rotation.y=-ue[mt+3]+(ue[mt+4]<0?Math.PI:0),x.scale.set(ue[mt+5],ji,.95),x.updateMatrix(),tt.setMatrixAt(mt/6,x.matrix);tt.receiveShadow=!0,l.add(tt),M.push(tt)}let Bt=new re(y,new xn({map:u.halo,transparent:!0,opacity:0,depthWrite:!1,blending:li,fog:!1}));Bt.position.set(O.c[0]-tn,.9,O.c[1]-en),Bt.scale.set(78,1,78),Bt.renderOrder=5,Bt.visible=!1,l.add(Bt);let Qt=document.createElement("button");Qt.type="button",Qt.className="gtag",Qt.tabIndex=-1,Qt.dataset.toa=O.k,e.appendChild(Qt),d[O.k]={t:O,m:q,top:ht,bm:st,bc:new he(Nr[O.z][3]),halo:Bt,fx:it,e:Qt,vien:ot,a:m(O.c[0],O.c[1],Xt+7),hy:Xt,cur:0,dim:0,w:0}}await Va();let T=new re(new _a(24,28,48),S);T.rotation.x=-Math.PI/2,T.visible=!1,l.add(T);let v=!1,_=_e.marks($n).map(([O,it,pt,Gt=3,Xt=0])=>{let ue=document.createElement("span");return ue.className="mk",ue.textContent=O,e.appendChild(ue),{e:ue,n:O,k:Xt,a:m(it,pt,Gt)}}),E={e:document.createElement("span"),n:"",k:3,a:new J};E.e.className="mk mkc",e.appendChild(E.e),_.push(E);let H=le("#cap"),P=null,W=null,U=(()=>{let O=[],it=[],pt=new he,Gt=52;[[-27,27,4,16761946],[-10,39,-6,16738908],[8,30,6,7326719],[25,37,-3,16770976],[0,21,9,13208575]].forEach(([Te,w,q,ht],ot)=>{let st=9+ot%3*2.4;for(let Bt=0;Bt<Gt;Bt++){let Qt=1-2*(Bt+.5)/Gt,tt=Bt*2.39996,mt=Math.sqrt(1-Qt*Qt);for(let Rt=3;Rt<10;Rt++){let Wt=Rt/9;O.push(Te+Math.cos(tt)*mt*st*Wt,w+Qt*st*Wt-Wt*Wt*2,q+Math.sin(tt)*mt*st*Wt),pt.set(ht).multiplyScalar(.2+Wt*.8),it.push(pt.r,pt.g,pt.b)}}});let Xt=new He;Xt.setAttribute("position",new xe(O,3)),Xt.setAttribute("color",new xe(it,3));let ue=new Wi(Xt,new wi({size:2.1,map:u.halo,vertexColors:!0,transparent:!0,depthWrite:!1,blending:li,fog:!1}));return ue.visible=!1,ue.frustumCulled=!1,ue.renderOrder=6,l.add(ue),ue})(),I=De.am.map((O,it)=>{let pt=document.createElement("button");return pt.type="button",pt.className="am",pt.tabIndex=-1,pt.innerHTML=`<img src="ti/${O.k}-nho${Nd}" width="228" height="152" alt="" decoding="async"><span>${Fe(O.n)}</span>`,pt.onclick=()=>Or(it),e.appendChild(pt),{e:pt,q:O,a:m(O.x,O.y,O.h)}}),z=De.env.nk.filter(O=>O[6]).map(O=>{let it=document.createElement("span");return it.className="nk nk-"+({ten:"s",bad:"s",bas:"s",foot:"s",gym:"s",pool:"w",poolr:"w",pond:"w",splash:"w",jap:"g",yoga:"g",play:"k",gard:"g",lawn:"g",gazebo:"g",petal:"g",bbq:"k"}[O[0]]||"p"),it.textContent=O[6],e.appendChild(it),{e:it,z:_e.nkz[O[7]]||O[7],a:m(O[1],O[2],{light:13,clock:15,eiffel:13}[O[0]]||3.5)}}),V=De.am.map((O,it)=>({q:O,i:it})).filter(O=>O.q.xe).map(({q:O,i:it})=>{let pt=document.createElement("button");return pt.type="button",pt.className=O.cho?"xe cho":"xe",pt.tabIndex=-1,pt.innerHTML=`<b>P</b><span>${Fe(O.n)}</span>`,pt.setAttribute("aria-label",O.n),pt.title=O.n,pt.onclick=()=>Or(it),e.appendChild(pt),{e:pt,q:O,a:m(O.x,O.y,O.h)}}),N=new Kl(o,t);t.style.touchAction="pan-y";let R=0;t.addEventListener("touchend",()=>{R=0}),t.addEventListener("touchmove",O=>{if(O.touches.length<2||(O.cancelable&&O.preventDefault(),!P))return;let[it,pt]=O.touches,Gt=Math.hypot(it.clientX-pt.clientX,it.clientY-pt.clientY);R&&qt(R/Gt),R=Gt},{passive:!1}),t.addEventListener("pointercancel",()=>{It=null,N.enableDamping=!1,N.update(),N.enableDamping=!ni}),N.enableDamping=!ni,N.dampingFactor=s?.09:.12;let $=N.rotateSpeed=s?.75:1;N.maxPolarAngle=1.5,N.minPolarAngle=.12,N.minDistance=130,N.maxDistance=1900,N.enableZoom=!0,N.zoomSpeed=.9;let D=!1;t.addEventListener("pointerdown",()=>{D=!0}),i.addEventListener("pointerleave",O=>{O.pointerType==="mouse"&&(D=!1)}),t.addEventListener("wheel",O=>{let it=D||O.ctrlKey;P&&it&&(O.preventDefault(),qt(O.deltaY>0?1.07:.93)),(P||!it)&&O.stopImmediatePropagation()},{capture:!0,passive:!1});let B=0,Y=0,Z=0,j=0,k=!0,Q=0,at=null,ut=0,rt=()=>{let[O,it,pt]=_e.nha(Y<700,Y/Z),Gt=m(...it);return[Gt.clone().add(new J(...pt).multiplyScalar(O)),Gt]},Vt=[130,1.5],nt=O=>{[N.minDistance,N.maxPolarAngle]=O},X=O=>{O!==o.fov&&(o.fov=O,o.updateProjectionMatrix())},lt=[0,0],_t=-1,Mt=()=>{N.rotateSpeed=-o.fov/250},qt=O=>{X(Math.max(16,Math.min(72,o.fov*O))),Mt(),k=!0},Jt=O=>{o.near=O,o.updateProjectionMatrix()},fe=()=>{let O=N.target.clone().sub(o.position).setLength(.1);N.target.copy(o.position).add(O),N.minDistance=.09,N.maxDistance=.11,N.minPolarAngle=.5,N.maxPolarAngle=2.1,[N.minAzimuthAngle,N.maxAzimuthAngle]=lt,N.enablePan=!1,Mt(),Jt(1.5),k=!0},ce=()=>{if(N.maxDistance>1)return;let O=N.target.clone().sub(o.position).setLength(150);N.target.copy(o.position).add(O),N.maxDistance=1900,N.minPolarAngle=.12,N.minAzimuthAngle=-1/0,N.maxAzimuthAngle=1/0,N.enablePan=!0,N.rotateSpeed=$,Jt(6)},Me=()=>{let O=N.target.clone().sub(o.position).normalize(),[it,pt]=lt,Gt=(it+pt)/2,Xt=Math.atan2(-O.x,-O.z)-Gt,ue=Gt+Math.atan2(Math.sin(Xt),Math.cos(Xt)),Te=Math.hypot(O.x,O.z);(ue+_t*.2<it||ue+_t*.2>pt)&&(_t=-_t);let w=Math.max(it,Math.min(pt,ue+_t*Math.PI/4));ge(o.position.clone(),o.position.clone().add(new J(-Math.sin(w)*Te,O.y,-Math.cos(w)*Te).multiplyScalar(150)),o.fov,be)},be=[20,2.1],ge=(O,it,pt=34,Gt)=>{if(ce(),Gt||(P=null),Gt=Gt||Vt,ni){nt(Gt),X(pt),o.position.copy(O),N.target.copy(it),N.update(),Gt===be&&fe(),k=!0;return}Gt[0]<N.minDistance&&nt(Gt),at={t0:performance.now(),a:o.position.clone(),b:O,c:N.target.clone(),d:it,f:[o.fov,pt],l:Gt},k=!0},we=()=>{let O=i.getBoundingClientRect();if(!O.width)return;let it=!Y;Y=O.width,Z=O.height;let pt=innerWidth>1e3&&le(".qc-dock")?.getBoundingClientRect();if(j=pt&&pt.width?Math.max(0,O.right-pt.left+8):0,r.setSize(Y,Z,!1),o.aspect=Y/Z,o.updateProjectionMatrix(),it){let[Gt,Xt]=rt();o.position.copy(Gt),N.target.copy(Xt),N.update()}k=!0};new ResizeObserver(we).observe(i),we(),N.addEventListener("change",()=>{k=!0;let O=N.target,[it,pt]=_e.gh;O.x=Math.max(-it,Math.min(it,O.x)),O.z=Math.max(-pt,Math.min(pt,O.z))}),N.addEventListener("start",()=>{if(P){at&&(o.position.copy(at.b),N.target.copy(at.d),X(at.f[1]),at=null,fe());return}at=null,G=!1}),N.addEventListener("end",()=>{let O=At[zt];O&&(Math.hypot(N.target.x-O.a.x,N.target.z-O.a.z)>O.r*1.7+20||o.position.distanceTo(N.target)>760)&&(zt=null,k=!0)}),s&&e.classList.add("touch");let wt=O=>{if(!s)return null;let it=t.getBoundingClientRect(),pt=O.clientX-it.left,Gt=O.clientY-it.top,Xt=null;for(let ue of de)if(ue.e.onclick||ue.e.dataset.toa){let Te=ue.x-5,w=ue.y-5;if(pt>=Te&&pt<=Te+ue.w+10&&Gt>=w&&Gt<=w+ue.h+10){let q=Math.hypot(pt-ue.x-ue.w/2,Gt-ue.y-ue.h/2);(!Xt||q<Xt.d)&&(Xt={e:ue.e,d:q})}}return Xt&&Xt.e},F=new Sr,Ht=new $t,It=null,Ft=O=>{let it=t.getBoundingClientRect();Ht.set((O.clientX-it.left)/it.width*2-1,-(O.clientY-it.top)/it.height*2+1),F.setFromCamera(Ht,o);let pt=F.intersectObjects(f)[0];return pt&&pt.object.userData.k};t.addEventListener("pointerdown",O=>It=[O.clientX,O.clientY]),t.addEventListener("pointerup",O=>{if(It&&Math.hypot(O.clientX-It[0],O.clientY-It[1])<(s?10:6)){let it=wt(O);if(it){Dd=performance.now(),it.click(),It=null;return}let pt=Ft(O);pt&&Wa(pt,!1)}It=null}),t.addEventListener("pointermove",O=>{O.pointerType==="mouse"&&!O.buttons&&(t.style.cursor=Ft(O)?"pointer":"grab")});let xt=O=>{if(P){qt(O);return}let it=o.position.clone().sub(N.target).multiplyScalar(O),pt=it.length();it.setLength(Math.max(N.minDistance,Math.min(N.maxDistance,pt))),G=!1,ge(N.target.clone().add(it),N.target.clone())};le("#zin").onclick=()=>xt(.7),le("#zout").onclick=()=>xt(1.4),le("#rot").onclick=()=>{if(P){at||Me();return}let O=o.position.clone().sub(N.target).applyAxisAngle(new J(0,1,0),Math.PI/4);G=!1,ge(N.target.clone().add(O),N.target.clone())},le("#capx").onclick=()=>Pe.fly(W),le("#sun").onclick=()=>{let O=!Hs();ft=!1,yt.dusk=O===On()?null:O,Pe&&Pe.sync()},le("#apt").onclick=()=>Pe.mode("apt"),le("#amb").onclick=()=>{yt.amk=null,Pe.mode("am")},le("#nkb").onclick=()=>Pe.mode("nk"),le("#home").onclick=()=>{zt=null,G=!1,Ot();let[O,it]=rt();ge(O,it)};let ie=new he(14411240),bt=new he(1780560),Lt=new he(16768948),C=new he(10335487),b=new he(14083829),et=new he(7637172),Et=new he(16777215),St=new he(5988224),Nt=new he(16767428),At={};Object.values(d).forEach(O=>{(At[O.t.z]||(At[O.t.z]={z:O.t.z,L:[],a:new J})).L.push(O)}),Object.values(At).forEach(O=>{O.L.forEach(pt=>O.a.add(pt.a)),O.a.divideScalar(O.L.length),O.r=Math.max(26,...O.L.map(pt=>Math.hypot(pt.a.x-O.a.x,pt.a.z-O.a.z)+(pt.t.r||12))),O.hy=Math.max(...O.L.map(pt=>pt.hy)),O.a.y=O.hy+7;let it=O.e=document.createElement("button");it.type="button",it.className="gz",it.tabIndex=-1,e.appendChild(it),it.onclick=()=>{if(O.L[0].t.th&&!yt.nk){zt=O.z,Wa(O.L[0].t.k,!0);return}zt=O.z;let pt=dt(yt.nk||yt.am?1.15:.8).setLength(yt.nk?Math.min(Y<700?480:340,Math.max(150,O.r*(Y<700?5.4:3.9))):Y<700?600:500),Gt=O.a.clone();Gt.y=yt.nk?0:20,ge(Gt.clone().add(pt),Gt)}});let dt=O=>{let it=o.position.clone().sub(N.target),pt=Math.hypot(it.x,it.z)||1;return it.y=Math.max(it.y,pt*O),it},ft=!1,Ot=()=>{ft&&(ft=!1,yt.dusk=null,Pe.sync())},zt=null,G=!1,gt=(O,it)=>O.flatMap(pt=>it.map(Gt=>[Gt,pt])).sort((pt,Gt)=>Math.hypot(pt[0],pt[1]*1.2)-Math.hypot(Gt[0],Gt[1]*1.2)),Pt=[[0,6],[0,24],[0,42],[0,60]],kt=gt([-26,-14,-5,4,14,24,34],[0,-14,14,-26,26,-38,38]),Yt=gt([6,28,50,72,94,116],[0,-40,40,-80,80]),Kt=[];for(let O of[6,24,42,60,80,105,130])for(let it of[0,-35,35,-65,65,-95,95])Kt.push([it,O]);for(let O of[-14,-36])for(let it of[-60,60,-95,95])Kt.push([it,O]);Kt.sort((O,it)=>Math.hypot(O[0],O[1])-Math.hypot(it[0],it[1]));for(let O of[-140,140,-185,185])for(let it of[0,30,60,-30])Kt.push([O,it]);for(let O of[-16,-38,-60])for(let it of[0,30,-30,55,-55,80,-80,110,-110])Kt.push([it,O]);let de=[],Dt=(O,it,pt,Gt,Xt,ue,Te,w)=>{O.style.transform=`translate3d(${it.toFixed(1)}px,${pt.toFixed(1)}px,0)`,de.push({e:O,x:it,y:pt,a:Gt,dx:it-Xt,dy:pt-ue,w:Te,h:w})},se=(O,it)=>{O._v!==it&&(O._v=it,O.style.visibility=it?"visible":"hidden")},ae=new J;function jt(){for(let O of de){ae.copy(O.a).project(o),O.x=(ae.x+1)/2*Y+O.dx,O.y=(1-ae.y)/2*Z+O.dy;let it=ae.z<1&&O.x>-O.w*.5&&O.x<Y-O.w*.5&&O.y>(Y<700?58:0)&&O.y<Z-8;se(O.e,it),it&&(O.e.style.transform=`translate3d(${O.x.toFixed(1)}px,${O.y.toFixed(1)}px,0)`)}}let Ee=_e.land,ke=le(".mctl").offsetWidth+22;function un(){de.length=0;let O="",it=new J,pt=[[0,0,Y<=700?Y:ke,62]],Gt=(tt,mt,Rt,Wt)=>pt.some(A=>tt<A[2]&&Rt>A[0]&&mt<A[3]&&Wt>A[1])?!1:(pt.push([tt,mt,Rt,Wt]),!0),Xt=()=>{let tt=Y<700,mt=tt?40:58,Rt=tt?26:34,Wt=tt?76:96,A=tt?23:27,L=yt.amk==null?I:[I[yt.amk],...I.filter((Ut,Ct)=>Ct!==yt.amk)],K=[];for(let Ut of L){if(Ut.on=!1,!yt.am){se(Ut.e,!1);continue}it.copy(Ut.a).project(o);let Ct=(it.x+1)/2*Y,te=(1-it.y)/2*Z;if(it.z>1||Ct<14||Ct>Y-14||te<60||te>Z-6){se(Ut.e,!1);continue}K.push([Ut,Ct,te])}let ct=(Ut,Ct,te,Zt)=>{let ee=Zt===1?Wt:Zt===2?Rt:14,oe=Zt===1?mt+7:Zt===2?Rt+6:7,Ne=Zt===1?oe+A:Zt===2?oe:14;return Zt===1&&(Ct<ee/2||Ct>Y-ee/2||te+A>Z)||Zt<3&&!Ee.includes(Ut.q.k)&&K.some(([qe,fn,Ae])=>qe!==Ut&&fn>Ct-ee/2-6&&fn<Ct+ee/2+6&&Ae>te-oe-6&&Ae<te-oe+Ne+6)||!Gt(Ct-ee/2-2,te-oe-2,Ct+ee/2+2,te-oe+Ne+1)?!1:(Ut.on=!0,Ut.lv=Zt,Ut.e.dataset.lv=Zt,Dt(Ut.e,Ct-ee/2,te-oe,Ut.a,Ct,te,ee,Ne),se(Ut.e,!0),!0)};K.filter(([Ut,Ct,te])=>!ct(Ut,Ct,te,1)).filter(([Ut,Ct,te])=>!ct(Ut,Ct,te,2)).forEach(([Ut,Ct,te])=>[[0,0],[18,0],[-18,0],[0,18],[0,-18],[30,14],[-30,14]].some(([Zt,ee])=>ct(Ut,Ct+Zt,te+ee,3))||se(Ut.e,!1))},ue=[];for(let tt of V){if(G||yt.am){se(tt.e,!1);continue}tt.ws||(tt.ws=[0,1].map(L=>(tt.e.classList.toggle("gon",!L),tt.e.offsetWidth)),tt.k=1),it.copy(tt.a).project(o);let mt=(it.x+1)/2*Y,Rt=(1-it.y)/2*Z,Wt=tt.ws[0]/2+1,A=it.z<1&&mt>Wt&&mt<Y-Wt&&Rt>84&&Rt<Z+4?[4,16,30].find(L=>Gt(mt-Wt,Rt-L-22,mt+Wt,Rt-L)):0;A?ue.push([tt,mt,Rt,A,pt[pt.length-1]]):se(tt.e,!1)}let Te=Y>=700||o.position.distanceTo(N.target)<620;for(let[tt,mt,Rt,Wt,A]of ue){let L=tt.ws[1]/2+1,K=Te&&mt>L&&mt<Y-L&&!pt.some(ct=>ct!==A&&mt-L<ct[2]&&mt+L>ct[0]&&Rt-Wt-22<ct[3]&&Rt-Wt>ct[1])?1:0;K&&(A[0]=mt-L,A[2]=mt+L),tt.k!==K&&(tt.k=K,tt.e.classList.toggle("gon",!K)),Dt(tt.e,mt-tt.ws[K]/2,Rt-Wt-22,tt.a,mt,Rt,tt.ws[K],22),se(tt.e,!0)}yt.am&&Xt();let w=o.position.distanceTo(N.target)>(Y<700?760:660),q=Object.values(d).filter(tt=>tt.on).length,ht=Object.values(At);for(let tt of ht)tt.on=!1;let ot=()=>{if(w)for(let tt of ht.filter(mt=>!On()||mt.n).map(mt=>(it.copy(mt.a).project(o),mt.sy=-it.y,mt)).sort((mt,Rt)=>mt.sy-Rt.sy)){it.copy(tt.a).project(o);let mt=(it.x+1)/2*Y,Rt=(1-it.y)/2*Z;if(it.z>1||mt<0||mt>Y||Rt<0||Rt>Z)continue;let Wt=!1;for(let[A,L]of Kt){if(Y<700&&Math.abs(A)>130)continue;let K=Math.max(tt.w/2+3,Math.min(Y-tt.w/2-3-j,mt+A));if(Rt-L-tt.h>1&&Gt(K-tt.w/2-3,Rt-L-tt.h-1,K+tt.w/2+3,Rt-L+1)&&(Wt=!0,tt.on=!0,Dt(tt.e,K-tt.w/2,Rt-L-tt.h,tt.a,mt,Rt,tt.w,tt.h),L>0&&(O+=`M${K.toFixed(1)} ${(Rt-L).toFixed(1)}L${mt.toFixed(1)} ${(Rt+6).toFixed(1)}`)),Wt)break}}},st=()=>{let tt=z.filter(Rt=>{let Wt=!zt||Rt.z===zt;return Wt||se(Rt.e,!1),Wt}),mt=o.position.distanceTo(N.target);for(let Rt of tt){let Wt=!1;if(yt.nk&&mt<(Y<700?560:640)){let A=Rt.w||(Rt.w=Rt.e.offsetWidth),L=19;it.copy(Rt.a).project(o);let K=(it.x+1)/2*Y,ct=(1-it.y)/2*Z;if(it.z<1&&K>A/2&&K<Y-A/2&&ct>60&&ct<Z-4){for(let vt of[4,16,28])if(Gt(K-A/2-1,ct-vt-L,K+A/2+1,ct-vt)){Wt=!0,Dt(Rt.e,K-A/2,ct-vt-L,Rt.a,K,ct,A,L);break}}}se(Rt.e,Wt)}},Bt=!0;Y<700&&Bt&&ot(),yt.nk&&st();let Qt=Object.values(d).map(tt=>(it.copy(tt.a).project(o),{o:tt,x:(it.x+1)/2*Y,y:(1-it.y)/2*Z,z:it.z,pr:(tt.t.k===yt.sel?100:0)+(tt.on&&On()?10:0)+(tt.t.z===zt?5:0)+(tt.t.vr===2?.3:0)-it.z})).sort((tt,mt)=>mt.pr-tt.pr);for(let tt of Qt){let{o:mt}=tt,Rt=mt.t.k===yt.sel,Wt=(w||yt.nk||zt&&mt.t.z!==zt&&!On())&&!Rt,A=(Wt?mt.wm:mt.w)||60,L=Rt?32:Wt?16:21,K=!1,ct=0,vt=0,Tt=!G&&!(w&&!Rt&&(!On()||q>12))&&!(yt.am&&!Rt)&&!(yt.nk&&!Rt&&(w||zt&&mt.t.z!==zt))&&tt.z<1&&tt.x>A/2&&tt.x<Y-A/2&&tt.y>40&&tt.y<Z+10;if(mt.e.classList.toggle("nm",Wt),mt.e.classList.toggle("gt-cur",!w&&!yt.nk&&mt.t.z===zt),Tt&&!(On()&&!mt.on&&!Rt))for([vt,ct]of Wt?kt:mt.t.z===zt?Yt:Pt){let Ut=tt.x+vt;if(Ut>A/2&&Ut<Y-A/2&&tt.y-ct-L>1&&Gt(Ut-A/2-1,tt.y-ct-L,Ut+A/2+1,tt.y-ct)){K=!0;break}}se(mt.e,K),K&&(Dt(mt.e,tt.x+vt-A/2,tt.y-ct-L,mt.a,tt.x,tt.y,A,L),ct>0&&(O+=`M${(tt.x+vt).toFixed(1)} ${(tt.y-ct-2).toFixed(1)}L${tt.x.toFixed(1)} ${tt.y.toFixed(1)}`))}Y>=700&&Bt&&ot(),yt.nk||st(),yt.am||Xt();for(let tt of ht)se(tt.e,tt.on);n.setAttribute("d",O),H.hidden=!G||!P;for(let tt of _){if(G?tt.k!==G:tt.k===3||w&&!tt.k||I.some(L=>L.on&&L.q.n.includes(tt.n))){se(tt.e,!1);continue}it.copy(tt.a).project(o);let mt=(it.x+1)/2*Y,Rt=(1-it.y)/2*Z,Wt=tt.w||(tt.w=tt.e.offsetWidth),A=it.z<1&&mt>Wt/2&&mt<Y-Wt/2&&Rt>20&&Rt<Z-10&&Gt(mt-Wt/2,Rt-9,mt+Wt/2,Rt+9);se(tt.e,A),A&&Dt(tt.e,mt-Wt/2,Rt-9,tt.a,mt,Rt,Wt,18)}}function es(){let O=Q;l.fog.color.copy(ie).lerp(bt,O),c.color.copy(Lt).lerp(C,O),c.intensity=4.1-O*3.2,h.color.copy(b).lerp(et,O),h.intensity=s?1.75-O*.75:.8+O*.05,l.environmentIntensity=.55-O*.3,l.environment=O>.5?u.e2:u.e1;let it=!On();u.night.forEach(([pt,Gt,Xt,ue])=>{pt[Gt]=Xt+(ue-Xt)*O});for(let pt of Object.values(d)){let Gt=pt.cur>.02,Xt=pt.t.k===yt.sel;pt.m.emissiveMap=Gt||it?pt.fx.lit:pt.fx.dim,pt.m.emissiveIntensity=Gt?Math.max(O*.8,pt.cur*(.5+O*1.5)):O*(it?.8:.4),pt.top.emissiveIntensity=pt.cur*.3,pt.m.color.copy(Et).lerp(St,pt.dim),Xt&&!Gt&&pt.m.color.copy(Nt),pt.top.color.copy(pt.m.color),pt.bm.color.copy(pt.bc).multiply(pt.m.color),pt.bm.emissiveIntensity=Gt?pt.cur*.3:0,pt.halo.visible=Gt&&!pt.t.th,pt.halo.material.opacity=pt.cur*.85}}let ns=!s&&!ni,Xs=0,bs=!0,In=!1,Pn=0,is=0,ss=0,di=0,zn=0,Jn=null,Ui=!1;new IntersectionObserver(O=>{let it=O[O.length-1];bs=it.isIntersecting,document.body.classList.toggle("xem-bd",it.intersectionRatio>.5)},{threshold:[0,.02,.5,.55]}).observe(i);function pi(O){if(requestAnimationFrame(pi),!bs)return;let it=Math.min(.05,(O-ut)/1e3||.016);if(ut=O,at){let w=Math.min(1,(O-at.t0)/700),q=1-Math.pow(1-w,3);if(o.position.lerpVectors(at.a,at.b,q),N.target.lerpVectors(at.c,at.d,q),X(at.f[0]+(at.f[1]-at.f[0])*q),w>=1){let ht=at.l;nt(ht),at=null,ht===be&&fe()}k=!0}N.update();let pt=On()?1:0,Gt=(w,q)=>ni||Math.abs(w-q)<.01?q:w+(q-w)*Math.min(1,it*7),Xt=Gt(Q,Hs()?1:0);Xt!==Q&&(Q=Xt,k=!0);let ue=Gt(B,yt.nk?1:0);if(ue!==B){B=ue;let w=1-B*.93;M.forEach(q=>q.scale.y=w);for(let q of Object.values(d))q.a.y=q.hy*w+7-B*4;for(let q of Object.values(At))q.a.y=q.hy*w+7;(!s||B===0||B===1)&&(r.shadowMap.needsUpdate=!0),k=!0}for(let w of Object.values(d)){let q=Gt(w.cur,pt&&w.on?1:0),ht=Gt(w.dim,pt&&!w.on?1:0);(q!==w.cur||ht!==w.dim)&&(w.cur=q,w.dim=ht,k=!0)}if(!k&&In&&O-Pn>140&&(In=!1,e.classList.remove("mv"),un()),!k){zn=0,di=0,ns&&O-Xs>50&&(Xs=O,u.water.offset.set(O*6e-6,O*4e-6),r.render(l,o));return}k=!1;let Te=O-Pn<500;if(Pn=O,es(),U.visible=P==="phao"&&Hs(),T.visible=v&&!P,r.render(l,o),Te&&(di++,zn+=Math.min(120,O-ss),di>=14)){let w=zn/di,q=ht=>{a=ht,r.setPixelRatio(ht),r.setSize(Y,Z,!1),r.render(l,o)};di=zn=0,Jn&&w>Jn[0]*.88?(q(Jn[1]),Ui=!0):!Ui&&w>23&&a>1?(Jn=[w,a],q(Math.max(1,a-(w>40?.5:.25)))):Jn=null}ss=O,Te&&!In&&(In=!0,e.classList.add("mv")),In&&O-is<330?jt():(is=O,un())}{let O=new Set;l.traverse(it=>{let pt=it.material;if(pt)for(let Gt of["map","emissiveMap"])pt[Gt]&&O.add(pt[Gt])}),Object.values(g).forEach(it=>O.add(it.lit));for(let it of O)r.initTexture(it),await Va()}t.addEventListener("webglcontextrestored",()=>{r.shadowMap.needsUpdate=!0,k=!0});{let O=Object.values(d);O.forEach(it=>it.halo.visible=!it.t.th),T.visible=!0,await Promise.race([r.compileAsync(l,o),new Promise(it=>setTimeout(it,5e3))]),O.forEach(it=>it.halo.visible=!1),T.visible=!1}return requestAnimationFrame(pi),typeof THU<"u"&&THU&&(window.__m={cam(O,it,pt,Gt,Xt,ue){yt.dusk=ue,Pe.sync();let Te=m(O,it);ge(Te.clone().add(new J(Math.sin(Xt)*Math.cos(Gt),Math.sin(Gt),Math.cos(Xt)*Math.cos(Gt)).multiplyScalar(pt)),Te)}}),{sync(){let O=Hs(),it=le("#sun");i.classList.toggle("dusk",O),it.setAttribute("aria-pressed",O),it.setAttribute("aria-label",O?"T\u1EAFt \u0111\xE8n, v\u1EC1 c\u1EA3nh ban ng\xE0y":"L\xEAn \u0111\xE8n, xem c\u1EA3nh ban \u0111\xEAm"),it.querySelector("span").textContent=O?"T\u1EAFt \u0111\xE8n":"L\xEAn \u0111\xE8n";for(let Xt of Object.values(d)){Xt.on=Pd(Xt.t);let ue=Ws(Xt.t);Xt.e.innerHTML=`<b>${Fe(Xt.t.s||Xt.t.n)}</b><s>${Fe(Xt.t.s||Xt.t.k)}</s> <i>${ue?ts(ue):"ch\u01B0a c\xF3 gi\xE1"}</i>`,Xt.e.className="gtag"+(On()&&Xt.on?" lit":"")+(Xt.t.k===yt.sel?" sel":""),Xt.e.setAttribute("aria-label",`${Xt.t.n}, ${ts(ue)}`)}let pt=Object.values(d);pt.forEach(Xt=>{Xt.w=Xt.e.offsetWidth}),pt.forEach(Xt=>Xt.e.classList.add("nm")),pt.forEach(Xt=>{Xt.wm=Xt.e.offsetWidth}),pt.forEach(Xt=>Xt.e.classList.remove("nm"));for(let Xt of Object.values(At)){let ue=On()?Xt.L.filter(st=>st.on):Xt.L,Te=ue.map(st=>Ws(st.t)).filter(Boolean),w=Te.map(st=>st[0]),q=Math.min(...w),ht=Math.max(...w),ot=Te.length&&Te.every(st=>st[1]!=="o")?"\u2248":"";Xt.n=ue.length,Xt.e.className="gz"+(On()?" lit":""),Xt.e.innerHTML=`<u style="background:${Nr[Xt.z][4]}"></u><i>${Fe(_e.ten(De.z[Xt.z].n,Y<700))}</i><b>${Xt.L[0].t.th?ts(Ws(Xt.L[0].t)):Te.length&&Te.every(st=>st[1]==="k")?ts(["","k",0,Math.min(...Te.map(st=>st[3])),Math.max(...Te.map(st=>st[4]))]):Te.length?ot+(Bn(q)===Bn(ht)?Bn(q):Bn(q)+"\u2013"+Bn(ht))+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1"}</b>${On()&&!Xt.L[0].t.th?`<small>${ue.length} t\xF2a</small>`:""}`}for(let Xt of Object.values(At))Xt.w=Xt.e.offsetWidth,Xt.h=Xt.e.offsetHeight;let Gt=d[yt.sel];v=!!Gt&&!Gt.t.th,Gt&&T.position.set(Gt.a.x,2,Gt.a.z);for(let Xt of Object.values(d))Xt.vien&&(Xt.vien.visible=Xt===Gt);k=!0},view(O){if((yt.am||yt.nk)&&Pe.mode("apt"),zt=null,G=!1,O==="ecopark"){let Xt=d[_e.toaEco],ue=m(...$n),Te=ue.sub(Xt.a).setY(0).normalize(),w=new J(Xt.a.x,Xt.hy*.86,Xt.a.z).addScaledVector(Te,30),q=w.clone().addScaledVector(Te,150);q.y-=13,Hs()||(yt.dusk=ft=!0,Pe.sync()),ge(w,q),G=2;return}Ot();let it=_e.goc[O];if(!it){Pe.home();return}let[pt,Gt]=it.map(Xt=>m(...Xt));Y<700&&(pt=Gt.clone().add(pt.sub(Gt).multiplyScalar(1.25))),ge(pt,Gt),G=1,k=!0},canh(O,it){let pt=De.by[O],Gt=pt&&zr(pt,it),Xt=Gt&&Gt[4];if(!Xt)return;let[ue,Te,w,q,ht,ot]=Xt,st=it==="phao"||it==="eco",[,Bt,Qt]=Ha(it);(yt.am||yt.nk)&&Pe.mode("apt"),zt=null,(st?!Hs():Hs()&&(ft||yt.dusk===null))&&(yt.dusk=st,ft=!0,Pe.sync());let tt=m(ue,Te,(6+(w-2)*3.25)/2.95),mt=m(ht,ot,it==="phao"?38:2),Rt=mt.clone().sub(tt).setY(0).normalize();tt.addScaledVector(Rt,1.5);let Wt=Math.atan2(-Rt.x,-Rt.z),A=f.filter(ct=>ct.userData.k===O).map(ct=>new re(ct.geometry,ct.material)),L=new Sr;L.far=9;let K=ct=>(L.set(tt,new J(-Math.sin(ct),0,-Math.cos(ct))),!L.intersectObjects(A).length);if(lt=[-1,1].map(ct=>{let vt=.12;for(;vt<2.6&&K(Wt+ct*vt);)vt+=.12;return Wt+ct*(vt-.12)}),it==="eco"){let[ct,vt]=_e.gh,Tt=150;do mt.copy(tt).addScaledVector(Rt,Tt);while((Math.abs(mt.x)>ct||Math.abs(mt.z)>vt)&&(Tt-=15)>30);mt.y=tt.y-Tt*.07}_t=-1,W=O,ge(tt,mt,Y<Z*1.1?62:50,be),P=it,G=it==="eco"?2:3,E.e.textContent=(Qt||Bt)+Ad(Gt[2]),E.w=0,E.a.copy(m(ht,ot,it==="phao"?51+Math.hypot(mt.x-tt.x,mt.z-tt.z)*.036:it==="song"?17:8)),U.position.copy(m(ht,ot)),H.firstChild.textContent=`\u0110\u1EE9ng \u1EDF t\u1EA7ng ${w}, m\u1EB7t ${kr[q]}, t\xF2a ${pt.s||pt.n}.${it==="phao"?" Ph\xE1o hoa v\u1EBD minh h\u1ECDa.":""} K\xE9o \u0111\u1EC3 nh\xECn quanh.`},fly(O){G=!1,Ot();let it=d[O],pt=(P?dt(.62):o.position.clone().sub(N.target)).setLength(it.t.r?Math.max(Y<700?420:330,it.t.r*(Y<700?4.6:3.1)):Y<700?420:380);it.t.r&&pt.copy(dt(.75).setLength(pt.length()));let Gt=it.a.clone();Gt.y=yt.nk?0:it.a.y*.5,ge(Gt.clone().add(pt),Gt)},mode(O){yt.am=O==="am",yt.nk=O==="nk",[["#apt",O==="apt"],["#amb",yt.am],["#nkb",yt.nk]].forEach(([it,pt])=>le(it).setAttribute("aria-pressed",pt)),e.classList.toggle("noi",yt.nk),e.classList.toggle("amon",yt.am);for(let it of Object.values(d).filter(pt=>!pt.t.th))for(let[pt,Gt]of[[it.m,.34],[it.top,.5],[it.bm,.12]])pt.transparent=yt.am,pt.opacity=yt.am?Gt:1,pt.needsUpdate=!0;if(r.shadowMap.needsUpdate=!0,Pe.sync(),yt.am&&!zt&&yt.amk==null&&o.position.distanceTo(N.target)>700){let it=m(..._e.tam.am[Y<700?0:1]);ge(it.clone().add(dt(1.05).setLength(Y<700?1640:1180)),it)}if(yt.nk){G=!1;let it=o.position.distanceTo(N.target)>700,pt=it?m(..._e.tam.nk[Y<700?0:1]):N.target.clone();pt.y=0;let Gt=dt(1.15);it?Gt.setLength(Y<700?900:700):P&&Gt.setLength(Y<700?480:340),ge(pt.clone().add(Gt),pt)}},home(){zt=null,G=!1,ft=!1;let[O,it]=rt();ge(O,it)},see(O){G=!1;let it=I[O],pt=o.position.clone().sub(N.target);pt.y=Math.max(pt.y,pt.length()*.55),pt.setLength(Y<700?470:430),ge(it.a.clone().add(pt),it.a.clone())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
