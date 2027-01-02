(()=>{var _s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Au=0,zc=1,Ru=2;var Ns=1,Cu=2,wr=3,ys=0,on=1,Ye=2,Us=0,Er=1,ai=2,kc=3,Gc=4,Iu=5;var Fs=100,Pu=101,Lu=102,Du=103,Nu=104,Uu=200,Fu=201,Ou=202,Bu=203,Vc=204,Hc=205,zu=206,ku=207,Gu=208,Vu=209,Hu=210,Wu=211,Xu=212,qu=213,Yu=214,bo=0,wo=1,Eo=2,lr=3,To=4,Ao=5,Ro=6,Co=7,nl=0,$u=1,Zu=2,Ti=0,Wc=1,Xc=2,qc=3,Aa=4,Yc=5,$c=6,Zc=7;var Jc=300,Wi=301,vs=302,Ra=303,Ca=304,zi=1e3,_i=1001,Io=1002,qe=1003,il=1004;var Kc=1005;var wn=1006,Ju=1007;var Os=1008;var Ln=1009,jc=1010,Qc=1011,Tr=1012,sl=1013,oi=1014,Tn=1015,li=1016,rl=1017,al=1018,Bs=1020,th=35902,eh=35899,nh=1021,ih=1022,ci=1023,yi=1026,Ai=1027,ol=1028,ll=1029,Ms=1030,cl=1031;var hl=1033,Ia=33776,Pa=33777,La=33778,Da=33779,ul=35840,fl=35841,dl=35842,pl=35843,ml=36196,gl=37492,_l=37496,xl=37488,yl=37489,Na=37490,vl=37491,Ml=37808,Sl=37809,bl=37810,wl=37811,El=37812,Tl=37813,Al=37814,Rl=37815,Cl=37816,Il=37817,Pl=37818,Ll=37819,Dl=37820,Nl=37821,Ul=36492,Fl=36494,Ol=36495,Bl=36283,zl=36284,Ua=36285,kl=36286;var jr=2300,Po=2301,Mo=2302,Tc=2303,Ac=2400,Rc=2401,Cc=2402;var Ku=3200;var Fa=0,ju=1,Xi="",rn="srgb",Qr="srgb-linear",ta="linear",Oe="srgb";var So=7680;var Qu=519,tf=512,ef=513,nf=514,sh=515,sf=516,rf=517,rh=518,ah=519,af=35044;var oh="300 es",Kn=2e3,cr=2001;function Nd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ud={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ud.Float16Array=Float16Array);function Fd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){let i=ea("canvas");return i.style.display="block",i}var Vh={},hr=null;function lh(...i){let t="THREE."+i.shift();hr?hr("log",t,...i):console.log(t,...i)}function lf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ye(...i){i=lf(i);let t="THREE."+i.shift();if(hr)hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function xe(...i){i=lf(i);let t="THREE."+i.shift();if(hr)hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xi(...i){let t=i.join(" ");t in Vh||(Vh[t]=!0,ye(...i))}function cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hf={[bo]:bo,[Eo]:Ro,[To]:To,[lr]:Ao,[wo]:wo,[Ro]:Eo,[Co]:Co,[Ao]:lr},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hh=1234567,$r=Math.PI/180,ur=180/Math.PI;function zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function ch(i,t){return(i%t+t)%t}function Od(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Bd(i,t,e){return i!==t?(e-i)/(t-i):0}function Zr(i,t,e){return(1-e)*i+e*t}function zd(i,t,e,n){return Zr(i,t,1-Math.exp(-e*n))}function kd(i,t=1){return t-Math.abs(ch(i,t*2)-t)}function Gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wd(i,t){return i+Math.random()*(t-i)}function Xd(i){return i*(.5-Math.random())}function qd(i){i!==void 0&&(Hh=i);let t=Hh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yd(i){return i*$r}function $d(i){return i*ur}function Zd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Oa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kd(i,t,e,n,s){let r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),h=r((t+n)/2),c=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),g=r((n-t)/2),u=a((n-t)/2);switch(s){case"XYX":i.set(l*c,o*d,o*f,l*h);break;case"YZY":i.set(o*f,l*c,o*d,l*h);break;case"ZXZ":i.set(o*d,o*f,l*c,l*h);break;case"XZX":i.set(l*c,o*u,o*g,l*h);break;case"YXY":i.set(o*g,l*c,o*u,l*h);break;case"ZYZ":i.set(o*u,o*g,l*c,l*h);break;default:ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ff(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gl={DEG2RAD:$r,RAD2DEG:ur,generateUUID:zs,clamp:Re,euclideanModulo:ch,mapLinear:Od,inverseLerp:Bd,lerp:Zr,damp:zd,pingpong:kd,smoothstep:Gd,smootherstep:Vd,randInt:Hd,randFloat:Wd,randFloatSpread:Xd,seededRandom:qd,degToRad:Yd,radToDeg:$d,isPowerOfTwo:Zd,ceilPowerOfTwo:Jd,floorPowerOfTwo:Oa,setQuaternionFromProperEuler:Kd,normalize:ff,denormalize:uf},$t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3],f=r[a+0],g=r[a+1],u=r[a+2],S=r[a+3];if(d!==S||o!==f||h!==g||c!==u){let _=o*f+h*g+c*u+d*S;_<0&&(f=-f,g=-g,u=-u,S=-S,_=-_);let p=1-l;if(_<.9995){let x=Math.acos(_),y=Math.sin(x);p=Math.sin(p*x)/y,l=Math.sin(l*x)/y,o=o*p+f*l,h=h*p+g*l,c=c*p+u*l,d=d*p+S*l}else{o=o*p+f*l,h=h*p+g*l,c=c*p+u*l,d=d*p+S*l;let x=1/Math.sqrt(o*o+h*h+c*c+d*d);o*=x,h*=x,c*=x,d*=x}}t[e]=o,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],h=n[s+2],c=n[s+3],d=r[a],f=r[a+1],g=r[a+2],u=r[a+3];return t[e]=l*u+c*d+o*g-h*f,t[e+1]=o*u+c*f+h*d-l*g,t[e+2]=h*u+c*g+l*f-o*d,t[e+3]=c*u-l*d-o*f-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,h=l(n/2),c=l(s/2),d=l(r/2),f=o(n/2),g=o(s/2),u=o(r/2);switch(a){case"XYZ":this._x=f*c*d+h*g*u,this._y=h*g*d-f*c*u,this._z=h*c*u+f*g*d,this._w=h*c*d-f*g*u;break;case"YXZ":this._x=f*c*d+h*g*u,this._y=h*g*d-f*c*u,this._z=h*c*u-f*g*d,this._w=h*c*d+f*g*u;break;case"ZXY":this._x=f*c*d-h*g*u,this._y=h*g*d+f*c*u,this._z=h*c*u+f*g*d,this._w=h*c*d-f*g*u;break;case"ZYX":this._x=f*c*d-h*g*u,this._y=h*g*d+f*c*u,this._z=h*c*u-f*g*d,this._w=h*c*d+f*g*u;break;case"YZX":this._x=f*c*d+h*g*u,this._y=h*g*d+f*c*u,this._z=h*c*u-f*g*d,this._w=h*c*d-f*g*u;break;case"XZY":this._x=f*c*d-h*g*u,this._y=h*g*d-f*c*u,this._z=h*c*u+f*g*d,this._w=h*c*d+f*g*u;break;default:ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],h=e[2],c=e[6],d=e[10],f=n+l+d;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(c-o)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(n>l&&n>d){let g=2*Math.sqrt(1+n-l-d);this._w=(c-o)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(l>d){let g=2*Math.sqrt(1+l-n-d);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(o+c)/g}else{let g=2*Math.sqrt(1+d-n-l);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(o+c)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,h=e._z,c=e._w;return this._x=n*c+a*l+s*h-r*o,this._y=s*c+a*o+r*l-n*h,this._z=r*c+a*h+n*o-s*l,this._w=a*c-n*l-s*o-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let h=Math.acos(l),c=Math.sin(h);o=Math.sin(o*h)/c,e=Math.sin(e*h)/c,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,h=2*(a*s-l*n),c=2*(l*e-r*s),d=2*(r*n-a*e);return this.x=e+o*h+a*d-l*c,this.y=n+o*c+l*h-r*d,this.z=s+o*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new Y,Wh=new Vn,Se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,h)}set(t,e,n,s,r,a,l,o,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=l,c[3]=e,c[4]=r,c[5]=o,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],h=n[1],c=n[4],d=n[7],f=n[2],g=n[5],u=n[8],S=s[0],_=s[3],p=s[6],x=s[1],y=s[4],M=s[7],T=s[2],v=s[5],m=s[8];return r[0]=a*S+l*x+o*T,r[3]=a*_+l*y+o*v,r[6]=a*p+l*M+o*m,r[1]=h*S+c*x+d*T,r[4]=h*_+c*y+d*v,r[7]=h*p+c*M+d*m,r[2]=f*S+g*x+u*T,r[5]=f*_+g*y+u*v,r[8]=f*p+g*M+u*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8];return e*a*c-e*l*h-n*r*c+n*l*o+s*r*h-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],d=c*a-l*h,f=l*o-c*r,g=h*r-a*o,u=e*d+n*f+s*g;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/u;return t[0]=d*S,t[1]=(s*h-c*n)*S,t[2]=(l*n-s*a)*S,t[3]=f*S,t[4]=(c*e-s*o)*S,t[5]=(s*r-l*e)*S,t[6]=g*S,t[7]=(n*o-h*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),h=Math.sin(r);return this.set(n*o,n*h,-n*(o*a+h*l)+a+t,-s*h,s*o,-s*(-h*a+o*l)+l+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nc=new Se,Xh=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Oe&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var Le=jd();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,Lo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ys===void 0&&(Ys=ea("canvas")),Ys.width=t.width,Ys.height=t.height;let s=Ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qd=0,fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ic(s[a].image)):r.push(ic(s[a]))}else r=ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ye("Texture: Unable to serialize Texture."),{})}var tp=0,sc=new Y,En=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=wn,a=Os,l=ci,o=Ln,h=i.DEFAULT_ANISOTROPY,c=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=zs(),this.name="",this.source=new fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=o,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ye(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ye(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Jc;En.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,h=o[0],c=o[4],d=o[8],f=o[1],g=o[5],u=o[9],S=o[2],_=o[6],p=o[10];if(Math.abs(c-f)<.01&&Math.abs(d-S)<.01&&Math.abs(u-_)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+S)<.1&&Math.abs(u+_)<.1&&Math.abs(h+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,M=(g+1)/2,T=(p+1)/2,v=(c+f)/4,m=(d+S)/4,b=(u+_)/4;return y>M&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=v/n,r=m/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((_-u)*(_-u)+(d-S)*(d-S)+(f-c)*(f-c));return Math.abs(x)<.001&&(x=1),this.x=(_-u)/x,this.y=(d-S)/x,this.z=(f-c)/x,this.w=Math.acos((h+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Do{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},na=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,h,c,d,f,g,u,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,h,c,d,f,g,u,S,_)}set(t,e,n,s,r,a,l,o,h,c,d,f,g,u,S,_){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=o,p[2]=h,p[6]=c,p[10]=d,p[14]=f,p[3]=g,p[7]=u,p[11]=S,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),a=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*c,g=a*d,u=l*c,S=l*d;e[0]=o*c,e[4]=-o*d,e[8]=h,e[1]=g+u*h,e[5]=f-S*h,e[9]=-l*o,e[2]=S-f*h,e[6]=u+g*h,e[10]=a*o}else if(t.order==="YXZ"){let f=o*c,g=o*d,u=h*c,S=h*d;e[0]=f+S*l,e[4]=u*l-g,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-l,e[2]=g*l-u,e[6]=S+f*l,e[10]=a*o}else if(t.order==="ZXY"){let f=o*c,g=o*d,u=h*c,S=h*d;e[0]=f-S*l,e[4]=-a*d,e[8]=u+g*l,e[1]=g+u*l,e[5]=a*c,e[9]=S-f*l,e[2]=-a*h,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let f=a*c,g=a*d,u=l*c,S=l*d;e[0]=o*c,e[4]=u*h-g,e[8]=f*h+S,e[1]=o*d,e[5]=S*h+f,e[9]=g*h-u,e[2]=-h,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let f=a*o,g=a*h,u=l*o,S=l*h;e[0]=o*c,e[4]=S-f*d,e[8]=u*d+g,e[1]=d,e[5]=a*c,e[9]=-l*c,e[2]=-h*c,e[6]=g*d+u,e[10]=f-S*d}else if(t.order==="XZY"){let f=a*o,g=a*h,u=l*o,S=l*h;e[0]=o*c,e[4]=-d,e[8]=h*c,e[1]=f*d+S,e[5]=a*c,e[9]=g*d-u,e[2]=u*d-g,e[6]=l*c,e[10]=S*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),rs.crossVectors(n,Bn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),rs.crossVectors(n,Bn)),rs.normalize(),Wa.crossVectors(Bn,rs),s[0]=rs.x,s[4]=Wa.x,s[8]=Bn.x,s[1]=rs.y,s[5]=Wa.y,s[9]=Bn.y,s[2]=rs.z,s[6]=Wa.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],h=n[12],c=n[1],d=n[5],f=n[9],g=n[13],u=n[2],S=n[6],_=n[10],p=n[14],x=n[3],y=n[7],M=n[11],T=n[15],v=s[0],m=s[4],b=s[8],L=s[12],R=s[1],U=s[5],G=s[9],O=s[13],X=s[2],q=s[6],k=s[10],N=s[14],J=s[3],V=s[7],W=s[11],Z=s[15];return r[0]=a*v+l*R+o*X+h*J,r[4]=a*m+l*U+o*q+h*V,r[8]=a*b+l*G+o*k+h*W,r[12]=a*L+l*O+o*N+h*Z,r[1]=c*v+d*R+f*X+g*J,r[5]=c*m+d*U+f*q+g*V,r[9]=c*b+d*G+f*k+g*W,r[13]=c*L+d*O+f*N+g*Z,r[2]=u*v+S*R+_*X+p*J,r[6]=u*m+S*U+_*q+p*V,r[10]=u*b+S*G+_*k+p*W,r[14]=u*L+S*O+_*N+p*Z,r[3]=x*v+y*R+M*X+T*J,r[7]=x*m+y*U+M*q+T*V,r[11]=x*b+y*G+M*k+T*W,r[15]=x*L+y*O+M*N+T*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],h=t[13],c=t[2],d=t[6],f=t[10],g=t[14],u=t[3],S=t[7],_=t[11],p=t[15],x=o*g-h*f,y=l*g-h*d,M=l*f-o*d,T=a*g-h*c,v=a*f-o*c,m=a*d-l*c;return e*(S*x-_*y+p*M)-n*(u*x-_*T+p*v)+s*(u*y-S*T+p*m)-r*(u*M-S*v+_*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],h=t[6],c=t[10];return e*(a*c-l*h)-n*(r*c-l*o)+s*(r*h-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],c=t[8],d=t[9],f=t[10],g=t[11],u=t[12],S=t[13],_=t[14],p=t[15],x=e*l-n*a,y=e*o-s*a,M=e*h-r*a,T=n*o-s*l,v=n*h-r*l,m=s*h-r*o,b=c*S-d*u,L=c*_-f*u,R=c*p-g*u,U=d*_-f*S,G=d*p-g*S,O=f*p-g*_,X=x*O-y*G+M*U+T*R-v*L+m*b;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/X;return t[0]=(l*O-o*G+h*U)*q,t[1]=(s*G-n*O-r*U)*q,t[2]=(S*m-_*v+p*T)*q,t[3]=(f*v-d*m-g*T)*q,t[4]=(o*R-a*O-h*L)*q,t[5]=(e*O-s*R+r*L)*q,t[6]=(_*M-u*m-p*y)*q,t[7]=(c*m-f*M+g*y)*q,t[8]=(a*G-l*R+h*b)*q,t[9]=(n*R-e*G-r*b)*q,t[10]=(u*v-S*M+p*x)*q,t[11]=(d*M-c*v-g*x)*q,t[12]=(l*L-a*U-o*b)*q,t[13]=(e*U-n*L+s*b)*q,t[14]=(S*y-u*T-_*x)*q,t[15]=(c*T-d*y+f*x)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,h=r*a,c=r*l;return this.set(h*a+n,h*l-s*o,h*o+s*l,0,h*l+s*o,c*l+n,c*o-s*a,0,h*o-s*l,c*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,h=r+r,c=a+a,d=l+l,f=r*h,g=r*c,u=r*d,S=a*c,_=a*d,p=l*d,x=o*h,y=o*c,M=o*d,T=n.x,v=n.y,m=n.z;return s[0]=(1-(S+p))*T,s[1]=(g+M)*T,s[2]=(u-y)*T,s[3]=0,s[4]=(g-M)*v,s[5]=(1-(f+p))*v,s[6]=(_+x)*v,s[7]=0,s[8]=(u+y)*m,s[9]=(_-x)*m,s[10]=(1-(f+S))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=$s.set(s[0],s[1],s[2]).length(),l=$s.set(s[4],s[5],s[6]).length(),o=$s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let h=1/a,c=1/l,d=1/o;return ei.elements[0]*=h,ei.elements[1]*=h,ei.elements[2]*=h,ei.elements[4]*=c,ei.elements[5]*=c,ei.elements[6]*=c,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,e.setFromRotationMatrix(ei),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=Kn,o=!1){let h=this.elements,c=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),u,S;if(o)u=r/(a-r),S=a*r/(a-r);else if(l===Kn)u=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(l===cr)u=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Kn,o=!1){let h=this.elements,c=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),g=-(n+s)/(n-s),u,S;if(o)u=1/(a-r),S=a/(a-r);else if(l===Kn)u=-2/(a-r),S=-(a+r)/(a-r);else if(l===cr)u=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=d,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=u,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$s=new Y,ei=new Be,ep=new Y(0,0,0),np=new Y(1,1,1),rs=new Y,Wa=new Y,Bn=new Y,Yh=new Be,$h=new Vn,vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],h=s[5],c=s[9],d=s[2],f=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,g),this._y=0);break;default:ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ip=0,Zh=new Y,Zs=new Vn,Di=new Be,Xa=new Y,Gr=new Y,sp=new Y,rp=new Vn,Jh=new Y(1,0,0),Kh=new Y(0,1,0),jh=new Y(0,0,1),Qh={type:"added"},ap={type:"removed"},Js={type:"childadded",child:null},rc={type:"childremoved",child:null},ac=!0,oc=!0,Ke=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new vi,n=new Vn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Se}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=ac,this.matrixWorldAutoUpdate=oc,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xa.copy(t):Xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Gr,Xa,this.up):Di.lookAt(Xa,Gr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Di),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qh),Js.child=t,this.dispatchEvent(Js),Js.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qh),Js.child=t,this.dispatchEvent(Js),Js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let h=0,c=o.length;h<c;h++){let d=o[h];r(t.shapes,d)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,h=this.material.length;o<h;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),f=a(t.skeletons),g=a(t.animations),u=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),u.length>0&&(n.nodes=u)}return n.object=s,n;function a(l){let o=[];for(let h in l){let c=l[h];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc=t}};Ke.DEFAULT_UP=new Y(0,1,0);var Cs=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},op={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let S of t.hand.values()){let _=e.getJointPose(S,n),p=this._getHandJoint(h,S);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=c.position.distanceTo(d.position),g=.02,u=.005;h.inputState.pinching&&f>g+u?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=g-u&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(op)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},ws={h:0,s:0,l:0};function lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=ch(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lc(a,r,t+1/3),this.g=lc(a,r,t),this.b=lc(a,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&ye("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ye("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ye("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ye("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Le.workingToColorSpace(_n.copy(this),t),Math.round(Re(_n.r*255,0,255))*65536+Math.round(Re(_n.g*255,0,255))*256+Math.round(Re(_n.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,h,c=(l+a)/2;if(l===a)o=0,h=0;else{let d=a-l;switch(h=c<=.5?d/(a+l):d/(2-a-l),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return t.h=o,t.s=h,t.l=c,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=rn){Le.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(ws),ni.s===0&&(ni.h=ws.h),ws.s===0&&(ws.h=ni.h);let n=Zr(ni.h,ws.h,e),s=Zr(ni.s,ws.s,e),r=Zr(ni.l,ws.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ce;ce.NAMES=df;var ia=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ce(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hs=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ii=new Y,Ni=new Y,cc=new Y,Ui=new Y,Ks=new Y,js=new Y,tu=new Y,hc=new Y,uc=new Y,fc=new Y,dc=new Ge,pc=new Ge,mc=new Ge,sa=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Ni.subVectors(n,e),cc.subVectors(t,e);let a=ii.dot(ii),l=ii.dot(Ni),o=ii.dot(cc),h=Ni.dot(Ni),c=Ni.dot(cc),d=a*h-l*l;if(d===0)return r.set(0,0,0),null;let f=1/d,g=(h*o-l*c)*f,u=(a*c-l*o)*f;return r.set(1-g-u,u,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Ui)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Ui.x),o.addScaledVector(a,Ui.y),o.addScaledVector(l,Ui.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return dc.setScalar(0),pc.setScalar(0),mc.setScalar(0),dc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,n),mc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dc,r.x),a.addScaledVector(pc,r.y),a.addScaledVector(mc,r.z),a}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Ni.subVectors(t,e),ii.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ii.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Ks.subVectors(s,n),js.subVectors(r,n),hc.subVectors(t,n);let o=Ks.dot(hc),h=js.dot(hc);if(o<=0&&h<=0)return e.copy(n);uc.subVectors(t,s);let c=Ks.dot(uc),d=js.dot(uc);if(c>=0&&d<=c)return e.copy(s);let f=o*d-c*h;if(f<=0&&o>=0&&c<=0&&o-c>0)return a=o/(o-c),e.copy(n).addScaledVector(Ks,a);fc.subVectors(t,r);let g=Ks.dot(fc),u=js.dot(fc);if(u>=0&&g<=u)return e.copy(r);let S=g*h-o*u;if(S<=0&&h>=0&&u<=0)return l=h/(h-u),e.copy(n).addScaledVector(js,l);let _=c*u-g*d;if(_<=0&&d-c>=0&&g-u>=0)return tu.subVectors(r,s),l=(d-c)/(d-c+(g-u)),e.copy(s).addScaledVector(tu,l);let p=1/(_+S+f);return a=S*p,l=f*p,e.copy(n).addScaledVector(Ks,a).addScaledVector(js,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),Ya.subVectors(this.max,Vr),Qs.subVectors(t.a,Vr),tr.subVectors(t.b,Vr),er.subVectors(t.c,Vr),!gc(lp,Qs,tr,er,Ya)))return!1;as.subVectors(tr,Qs),os.subVectors(er,tr),Es.subVectors(Qs,er);let e=[0,-as.z,as.y,0,-os.z,os.y,0,-Es.z,Es.y,as.z,0,-as.x,os.z,0,-os.x,Es.z,0,-Es.x,-as.y,as.x,0,-os.y,os.x,0,-Es.y,Es.x,0];return gc(e,Qs,tr,er,Ya)?($a.crossVectors(as,os),e=[$a.x,$a.y,$a.z],gc(e,Qs,tr,er,Ya)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],si=new Y,qa=new Mi,Qs=new Y,tr=new Y,er=new Y,as=new Y,os=new Y,Es=new Y,Vr=new Y,Ya=new Y,$a=new Y,Ts=new Y,lp=[1,0,0,0,1,0,0,0,1];function gc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ts.fromArray(i,r);let l=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),o=t.dot(Ts),h=e.dot(Ts),c=n.dot(Ts);if(Math.max(-Math.max(o,h,c),Math.min(o,h,c))>l)return!1}return!0}var nn=new Y,Za=new $t,cp=0,Gn=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=af,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):uf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ff(t,this.array)}};var mr=class extends Gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gr=class extends Gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends Gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},hp=new Mi,Hr=new Y,_c=new Y,ki=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(_c)),this.expandByPoint(Hr.copy(t.center).sub(_c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},up=0,Jn=new Be,xc=new Ke,nr=new Y,zn=new Mi,Wr=new Mi,mi=new Y,Ja=new Y,Ka=new Y,He=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nd(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ja.addVectors(this.boundingBox.min,zn.min),Ka.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Ja),this.boundingBox.expandByPoint(Ka)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Wr.setFromBufferAttribute(l),this.morphTargetsRelative?(Ja.addVectors(zn.min,Wr.min),Ka.addVectors(zn.max,Wr.max),zn.expandByPoint(Ja),zn.expandByPoint(Ka)):(zn.expandByPoint(Wr.min),zn.expandByPoint(Wr.max))}zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)mi.fromBufferAttribute(l,h),o&&(nr.fromBufferAttribute(t,h),mi.add(nr)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],h=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new Y,o[L]=new Y;let c=new Y,d=new Y,f=new Y,g=new $t,u=new $t,S=new $t,_=new Y,p=new Y;function x(L,R,U){h[L]=h[R]=h[U]=1,c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,U),g.fromBufferAttribute(r,L),u.fromBufferAttribute(r,R),S.fromBufferAttribute(r,U),d.sub(c),f.sub(c),u.sub(g),S.sub(g);let G=1/(u.x*S.y-S.x*u.y);isFinite(G)&&(_.copy(d).multiplyScalar(S.y).addScaledVector(f,-u.y).multiplyScalar(G),p.copy(f).multiplyScalar(u.x).addScaledVector(d,-S.x).multiplyScalar(G),l[L].add(_),l[R].add(_),l[U].add(_),o[L].add(p),o[R].add(p),o[U].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,R=y.length;L<R;++L){let U=y[L],G=U.start,O=U.count;for(let X=G,q=Math.min(t.count,G+O);X<q;X+=3)x(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let M=new Y,T=new Y,v=new Y,m=new Y;function b(L){v.fromBufferAttribute(s,L),m.copy(v);let R=l[L];M.copy(R),M.sub(v.multiplyScalar(v.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),T.crossVectors(m,R);let G=T.dot(o[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,G)}for(let L=0,R=n.count;L<R;++L)h[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new Y,r=new Y,a=new Y,l=new Y,o=new Y,h=new Y,c=new Y,d=new Y;if(t)for(let f=0,g=t.count;f<g;f+=3){let u=t.getX(f+0),S=t.getX(f+1),_=t.getX(f+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,_),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),l.fromBufferAttribute(n,u),o.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),l.add(c),o.add(c),h.add(c),n.setXYZ(u,l.x,l.y,l.z),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let f=0,g=e.count;f<g;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(l,o){let h=l.array,c=l.itemSize,d=l.normalized,f=new h.constructor(o.length*c),g=0,u=0;for(let S=0,_=o.length;S<_;S++){l.isInterleavedBufferAttribute?g=o[S]*l.data.stride+l.offset:g=o[S]*c;for(let p=0;p<c;p++)f[u++]=h[g++]}return new Gn(f,c,d)}if(this.index===null)return ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],h=t(o,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let o=[],h=r[l];for(let c=0,d=h.length;c<d;c++){let f=h[c],g=t(f,n);o.push(g)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let h in o)o[h]!==void 0&&(t[h]=o[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let h=n[o];t.data.attributes[o]=h.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let h=this.morphAttributes[o],c=[];for(let d=0,f=h.length;d<f;d++){let g=h[d];c.push(g.toJSON(t.data))}c.length>0&&(s[o]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let f=0,g=d.length;f<g;f++)c.push(d[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yc=new Y,fp=new Y,dp=new Se,kn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yc.subVectors(n,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dp.getNormalMatrix(t),s=this.coplanarPoint(yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pp=0,Si=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Er,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Hc,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ye(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ye(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Oi=new Y,vc=new Y,ja=new Y,Qa=new Y,us=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vc.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),Qa.copy(this.origin).sub(vc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ja),l=Qa.dot(this.direction),o=-Qa.dot(ja),h=Qa.lengthSq(),c=Math.abs(1-a*a),d,f,g,u;if(c>0)if(d=a*o-l,f=a*l-o,u=r*c,d>=0)if(f>=-u)if(f<=u){let S=1/c;d*=S,f*=S,g=d*(d+a*f+2*l)+f*(a*d+f+2*o)+h}else f=r,d=Math.max(0,-(a*f+l)),g=-d*d+f*(f+2*o)+h;else f=-r,d=Math.max(0,-(a*f+l)),g=-d*d+f*(f+2*o)+h;else f<=-u?(d=Math.max(0,-(-a*r+l)),f=d>0?-r:Math.min(Math.max(-r,-o),r),g=-d*d+f*(f+2*o)+h):f<=u?(d=0,f=Math.min(Math.max(-r,-o),r),g=f*(f+2*o)+h):(d=Math.max(0,-(a*r+l)),f=d>0?r:Math.min(Math.max(-r,-o),r),g=-d*d+f*(f+2*o)+h);else f=a>0?-r:r,d=Math.max(0,-(a*f+l)),g=-d*d+f*(f+2*o)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vc).addScaledVector(ja,f),g}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(t.min.z-f.z)*d,o=(t.max.z-f.z)*d):(l=(t.max.z-f.z)*d,o=(t.min.z-f.z)*d),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,h=l.y,c=l.z,d=t.x-a.x,f=t.y-a.y,g=t.z-a.z,u=e.x-a.x,S=e.y-a.y,_=e.z-a.z,p=n.x-a.x,x=n.y-a.y,y=n.z-a.z,M=Math.abs(o),T=Math.abs(h),v=Math.abs(c),m,b,L,R,U,G,O,X,q,k,N,J;if(M>=T&&M>=v?(L=o,G=d,q=u,J=p,o>=0?(m=h,b=c,R=f,U=g,O=S,X=_,k=x,N=y):(m=c,b=h,R=g,U=f,O=_,X=S,k=y,N=x)):T>=v?(L=h,G=f,q=S,J=x,h>=0?(m=c,b=o,R=g,U=d,O=_,X=u,k=y,N=p):(m=o,b=c,R=d,U=g,O=u,X=_,k=p,N=y)):(L=c,G=g,q=_,J=y,c>=0?(m=o,b=h,R=d,U=f,O=u,X=S,k=p,N=x):(m=h,b=o,R=f,U=d,O=S,X=u,k=x,N=p)),L===0)return null;let V=m/L,W=b/L,Z=1/L,j=R-V*G,dt=U-W*G,H=O-V*q,ut=X-W*q,St=k-V*J,vt=N-W*J,ct=St*ut-vt*H,Xt=j*vt-dt*St,et=H*dt-ut*j;if(s){if(ct<0||Xt<0||et<0)return null}else if((ct<0||Xt<0||et<0)&&(ct>0||Xt>0||et>0))return null;let z=ct+Xt+et;if(z===0)return null;let at=Z*(ct*G+Xt*q+et*J);return(z>0?at<0:at>0)?null:this.at(at/z,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},eu=new Be,As=new us,to=new ki,nu=new Y,eo=new Y,no=new Y,io=new Y,iu=new Y,su=new Y,ru=new Y,so=new $t,ro=new $t,ao=new $t,Mc=new Ge,oo=new Ge,au=new Y,lo=new Y,ge=class extends Ke{constructor(t=new He,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){oo.setScalar(0);for(let h=0,c=a.length;h<c;h++){let d=o[h];d!==0&&(Mc.fromBufferAttribute(a[h],e),l?oo.addScaledVector(Mc,d):oo.addScaledVector(Mc.sub(n),d))}n.add(oo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(to.containsPoint(As.origin)===!1&&(As.intersectSphere(to,nu)===null||As.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),As.copy(t.ray).applyMatrix4(eu),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,f=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let u=0,S=f.length;u<S;u++){let _=f[u],p=a[_.materialIndex],x=Math.max(_.start,g.start),y=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let M=x,T=y;M<T;M+=3){let v=l.getX(M),m=l.getX(M+1),b=l.getX(M+2);s=co(this,p,t,n,h,c,d,v,m,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let u=Math.max(0,g.start),S=Math.min(l.count,g.start+g.count);for(let _=u,p=S;_<p;_+=3){let x=l.getX(_),y=l.getX(_+1),M=l.getX(_+2);s=co(this,a,t,n,h,c,d,x,y,M),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let u=0,S=f.length;u<S;u++){let _=f[u],p=a[_.materialIndex],x=Math.max(_.start,g.start),y=Math.min(o.count,Math.min(_.start+_.count,g.start+g.count));for(let M=x,T=y;M<T;M+=3){let v=M,m=M+1,b=M+2;s=co(this,p,t,n,h,c,d,v,m,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let u=Math.max(0,g.start),S=Math.min(o.count,g.start+g.count);for(let _=u,p=S;_<p;_+=3){let x=_,y=_+1,M=_+2;s=co(this,a,t,n,h,c,d,x,y,M),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function mp(i,t,e,n,s,r,a,l){let o;if(t.side===on?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===ys,l),o===null)return null;lo.copy(l),lo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(lo);return h<e.near||h>e.far?null:{distance:h,point:lo.clone(),object:i}}function co(i,t,e,n,s,r,a,l,o,h){i.getVertexAttribute("position",l,eo),i.getVertexAttribute("position",o,no),i.getVertexAttribute("position",h,io);let c=mp(i,t,e,n,eo,no,io,au);if(c){let d=new Y;sa.getBarycoord(au,eo,no,io,d),s&&(i.getVertexAttribute("uv",l,so),i.getVertexAttribute("uv",o,ro),i.getVertexAttribute("uv",h,ao),c.uv=new $t().addScaledVector(so,d.x).addScaledVector(ro,d.y).addScaledVector(ao,d.z)),r&&(i.getVertexAttribute("uv1",l,so),i.getVertexAttribute("uv1",o,ro),i.getVertexAttribute("uv1",h,ao),c.uv1=new $t().addScaledVector(so,d.x).addScaledVector(ro,d.y).addScaledVector(ao,d.z)),a&&(i.getVertexAttribute("normal",l,iu),i.getVertexAttribute("normal",o,su),i.getVertexAttribute("normal",h,ru),c.normal=new Y().addScaledVector(iu,d.x).addScaledVector(su,d.y).addScaledVector(ru,d.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:l,b:o,c:h,normal:new Y,materialIndex:0};sa.getNormal(eo,no,io,f.normal),c.face=f,c.barycoord=d}return c}var ra=class extends En{constructor(t=null,e=1,n=1,s,r,a,l,o,h=qe,c=qe,d,f){super(null,a,l,o,h,c,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends Gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new Be,ou=new Be,ho=[],lu=new Mi,gp=new Be,Xr=new ge,qr=new ki,xn=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),lu.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),qr.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),ou.multiplyMatrices(n,ir),Xr.matrixWorld=ou,Xr.raycast(t,ho);for(let a=0,l=ho.length;a<l;a++){let o=ho[a];o.instanceId=r,o.object=this,e.push(o)}ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(s*this.count),s,this.count,ol,Tn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rs=new ki,_p=new $t(.5,.5),uo=new Y,fs=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],h=r[3],c=r[4],d=r[5],f=r[6],g=r[7],u=r[8],S=r[9],_=r[10],p=r[11],x=r[12],y=r[13],M=r[14],T=r[15];if(s[0].setComponents(h-a,g-c,p-u,T-x).normalize(),s[1].setComponents(h+a,g+c,p+u,T+x).normalize(),s[2].setComponents(h+l,g+d,p+S,T+y).normalize(),s[3].setComponents(h-l,g-d,p-S,T-y).normalize(),n)s[4].setComponents(o,f,_,M).normalize(),s[5].setComponents(h-o,g-f,p-_,T-M).normalize();else if(s[4].setComponents(h-o,g-f,p-_,T-M).normalize(),e===Kn)s[5].setComponents(h+o,g+f,p+_,T+M).normalize();else if(e===cr)s[5].setComponents(o,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=_p.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new Be,Uo=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fs),n[s].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var bi=class extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hu=new Be,Ic=new us,fo=new ki,po=new Y,Gi=class extends Ke{constructor(t=new He,e=new bi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,t.ray.intersectsSphere(fo)===!1)return;hu.copy(s).invert(),Ic.copy(t.ray).applyMatrix4(hu);let l=r/s.getMaxScaleOnAxis(),o=l*l,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let u=f,S=g;u<S;u++){let _=h.getX(u);po.fromBufferAttribute(d,_),uu(po,_,o,s,t,e,this)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let u=f,S=g;u<S;u++)po.fromBufferAttribute(d,u),uu(po,u,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function uu(i,t,e,n,s,r,a){let l=Ic.distanceSqToPoint(i);if(l<e){let o=new Y;Ic.closestPointToPoint(i,o),o.applyMatrix4(n);let h=s.ray.origin.distanceTo(o);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var aa=class extends En{constructor(t=[],e=Wi,n,s,r,a,l,o,h,c){super(t,e,n,s,r,a,l,o,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wi=class extends En{constructor(t,e,n,s,r,a,l,o,h){super(t,e,n,s,r,a,l,o,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends En{constructor(t,e,n=oi,s,r,a,l=qe,o=qe,h,c=yi,d=1){if(c!==yi&&c!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,l,o,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oa=class extends Vi{constructor(t,e=oi,n=Wi,s,r,a=qe,l=qe,o,h=yi){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,l,o,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},la=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},dn=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],h=[],c=[],d=[],f=0,g=0;u("z","y","x",-1,-1,n,e,t,a,r,0),u("z","y","x",1,-1,n,e,-t,a,r,1),u("x","z","y",1,1,t,n,e,s,a,2),u("x","z","y",1,-1,t,n,-e,s,a,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new ve(h,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(d,2));function u(S,_,p,x,y,M,T,v,m,b,L){let R=M/m,U=T/b,G=M/2,O=T/2,X=v/2,q=m+1,k=b+1,N=0,J=0,V=new Y;for(let W=0;W<k;W++){let Z=W*U-O;for(let j=0;j<q;j++){let dt=j*R-G;V[S]=dt*x,V[_]=Z*y,V[p]=X,h.push(V.x,V.y,V.z),V[S]=0,V[_]=0,V[p]=v>0?1:-1,c.push(V.x,V.y,V.z),d.push(j/m),d.push(1-W/b),N+=1}}for(let W=0;W<b;W++)for(let Z=0;Z<m;Z++){let j=f+Z+q*W,dt=f+Z+q*(W+1),H=f+(Z+1)+q*(W+1),ut=f+(Z+1)+q*W;o.push(j,dt,ut),o.push(dt,H,ut),J+=6}l.addGroup(g,J,L),g+=J,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var an=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],f=[],g=[],u=0,S=[],_=n/2,p=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(g,2));function x(){let M=new Y,T=new Y,v=0,m=(e-t)/n;for(let b=0;b<=r;b++){let L=[],R=b/r,U=R*(e-t)+t;for(let G=0;G<=s;G++){let O=G/s,X=O*o+l,q=Math.sin(X),k=Math.cos(X);T.x=U*q,T.y=-R*n+_,T.z=U*k,d.push(T.x,T.y,T.z),M.set(q,m,k).normalize(),f.push(M.x,M.y,M.z),g.push(O,1-R),L.push(u++)}S.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let R=S[L][b],U=S[L+1][b],G=S[L+1][b+1],O=S[L][b+1];(t>0||L!==0)&&(c.push(R,U,O),v+=3),(e>0||L!==r-1)&&(c.push(U,G,O),v+=3)}h.addGroup(p,v,0),p+=v}function y(M){let T=u,v=new $t,m=new Y,b=0,L=M===!0?t:e,R=M===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,_*R,0),f.push(0,R,0),g.push(.5,.5),u++;let U=u;for(let G=0;G<=s;G++){let X=G/s*o+l,q=Math.cos(X),k=Math.sin(X);m.x=L*k,m.y=_*R,m.z=L*q,d.push(m.x,m.y,m.z),f.push(0,R,0),v.x=q*.5+.5,v.y=k*.5*R+.5,g.push(v.x,v.y),u++}for(let G=0;G<s;G++){let O=T+G,X=U+G;M===!0?c.push(X,X+1,O):c.push(X+1,X,O),b+=3}h.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pn=class i extends an{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fo=class i extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),h(n),c(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(x){let y=new Y,M=new Y,T=new Y;for(let v=0;v<e.length;v+=3)g(e[v+0],y),g(e[v+1],M),g(e[v+2],T),o(y,M,T,x)}function o(x,y,M,T){let v=T+1,m=[];for(let b=0;b<=v;b++){m[b]=[];let L=x.clone().lerp(M,b/v),R=y.clone().lerp(M,b/v),U=v-b;for(let G=0;G<=U;G++)G===0&&b===v?m[b][G]=L:m[b][G]=L.clone().lerp(R,G/U)}for(let b=0;b<v;b++)for(let L=0;L<2*(v-b)-1;L++){let R=Math.floor(L/2);L%2===0?(f(m[b][R+1]),f(m[b+1][R]),f(m[b][R])):(f(m[b][R+1]),f(m[b+1][R+1]),f(m[b+1][R]))}}function h(x){let y=new Y;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function c(){let x=new Y;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let M=_(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;a.push(M,1-T)}u(),d()}function d(){for(let x=0;x<a.length;x+=6){let y=a[x+0],M=a[x+2],T=a[x+4],v=Math.max(y,M,T),m=Math.min(y,M,T);v>.9&&m<.1&&(y<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function g(x,y){let M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function u(){let x=new Y,y=new Y,M=new Y,T=new Y,v=new $t,m=new $t,b=new $t;for(let L=0,R=0;L<r.length;L+=9,R+=6){x.set(r[L+0],r[L+1],r[L+2]),y.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),v.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),T.copy(x).add(y).add(M).divideScalar(3);let U=_(T);S(v,R+0,x,U),S(m,R+2,y,U),S(b,R+4,M,U)}}function S(x,y,M,T){T<0&&x.x===1&&(a[y]=x.x-1),M.x===0&&M.z===0&&(a[y]=T/2/Math.PI+.5)}function _(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ye("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,h;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),h=n[s]-a,h<0)l=s+1;else if(h>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let c=n[s],f=n[s+1]-c,g=(a-c)/f;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new $t:new Y);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],a=[],l=new Y,o=new Be;for(let g=0;g<=t;g++){let u=g/t;s[g]=this.getTangentAt(u,new Y)}r[0]=new Y,a[0]=new Y;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),f<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),l.crossVectors(s[g-1],s[g]),l.length()>Number.EPSILON){l.normalize();let u=Math.acos(Re(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(o.makeRotationAxis(l,u))}a[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Re(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(g=-g);for(let u=1;u<=t;u++)r[u].applyMatrix4(o.makeRotationAxis(s[u],g*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new $t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=o-this.aX,g=h-this.aY;o=f*c-g*d+this.aX,h=f*d+g*c+this.aY}return n.set(o,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oo=class extends xr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,h){s(a,l,h*(l-r),h*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,h,c,d){let f=(a-r)/h-(l-r)/(h+c)+(l-a)/c,g=(l-a)/c-(o-a)/(c+d)+(o-l)/d;f*=c,g*=c,s(a,l,f,g)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var fu=new Y,du=new Y,Sc=new uh,bc=new uh,wc=new uh,ds=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let h,c;this.closed||l>0?h=s[(l-1)%r]:(du.subVectors(s[0],s[1]).add(s[0]),h=du);let d=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?c=s[(l+2)%r]:(fu.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=fu),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,u=Math.pow(h.distanceToSquared(d),g),S=Math.pow(d.distanceToSquared(f),g),_=Math.pow(f.distanceToSquared(c),g);S<1e-4&&(S=1),u<1e-4&&(u=S),_<1e-4&&(_=S),Sc.initNonuniformCatmullRom(h.x,d.x,f.x,c.x,u,S,_),bc.initNonuniformCatmullRom(h.y,d.y,f.y,c.y,u,S,_),wc.initNonuniformCatmullRom(h.z,d.z,f.z,c.z,u,S,_)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(h.x,d.x,f.x,c.x,this.tension),bc.initCatmullRom(h.y,d.y,f.y,c.y,this.tension),wc.initCatmullRom(h.z,d.z,f.z,c.z,this.tension));return n.set(Sc.calc(o),bc.calc(o),wc.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function xp(i,t){let e=1-i;return e*e*t}function yp(i,t){return 2*(1-i)*i*t}function vp(i,t){return i*i*t}function Jr(i,t,e,n){return xp(i,t)+yp(i,e)+vp(i,n)}function Mp(i,t){let e=1-i;return e*e*e*t}function Sp(i,t){let e=1-i;return 3*e*e*i*t}function bp(i,t){return 3*(1-i)*i*i*t}function wp(i,t){return i*i*i*t}function Kr(i,t,e,n,s){return Mp(i,t)+Sp(i,e)+bp(i,n)+wp(i,s)}var ca=class extends Wn{constructor(t=new $t,e=new $t,n=new $t,s=new $t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $t){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Kr(t,s.x,r.x,a.x,l.x),Kr(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bo=class extends Wn{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Kr(t,s.x,r.x,a.x,l.x),Kr(t,s.y,r.y,a.y,l.y),Kr(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends Wn{constructor(t=new $t,e=new $t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends Wn{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Wn{constructor(t=new $t,e=new $t,n=new $t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $t){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Wn{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y),Jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $t){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(pu(l,o.x,h.x,c.x,d.x),pu(l,o.y,h.y,c.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $t().fromArray(s))}return this}},Pc=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:ds,CubicBezierCurve:ca,CubicBezierCurve3:Bo,EllipseCurve:xr,LineCurve:ha,LineCurve3:zo,QuadraticBezierCurve:ua,QuadraticBezierCurve3:fa,SplineCurve:da}),ko=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),h=o===0?0:1-a/o;return l.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let h=0;h<o.length;h++){let c=o[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Pc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Is=class extends ko{constructor(t){super(),this.type="Path",this.currentPoint=new $t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new $t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ua(this.currentPoint.clone(),new $t(t,e),new $t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new ca(this.currentPoint.clone(),new $t(t,e),new $t(n,s),new $t(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){let h=new xr(t,e,n,s,r,a,l,o);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yr=class extends Is{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Is().fromJSON(s))}return this}};function Ep(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=pf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,h;if(n&&(r=Ip(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let c=l,d=o;for(let f=e;f<s;f+=e){let g=i[f],u=i[f+1];g<l&&(l=g),u<o&&(o=u),g>c&&(c=g),u>d&&(d=u)}h=Math.max(c-l,d-o),h=h!==0?32767/h:0}return pa(r,a,e,l,o,h,0),a}function pf(i,t,e,n,s){let r;if(s===Gp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=mu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=mu(a/n|0,i[a],i[a+1],r);return r&&vr(r,r.next)&&(ga(r),r=r.next),r}function Ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Up(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,h=i.next;if(r?Ap(i,n,s,r):Tp(i)){t.push(o.i,i.i,h.i),ga(i),i=h.next,l=h.next;continue}if(i=h,i===l){a?a===1?(i=Rp(Ps(i),t),pa(i,t,e,n,s,r,2)):a===2&&Cp(i,t,e,n,s,r):pa(Ps(i),t,e,n,s,r,1);break}}}function Tp(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,h=n.y,c=Math.min(s,r,a),d=Math.min(l,o,h),f=Math.max(s,r,a),g=Math.max(l,o,h),u=n.next;for(;u!==t;){if(u.x>=c&&u.x<=f&&u.y>=d&&u.y<=g&&Yr(s,l,r,o,a,h,u.x,u.y)&&Xe(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Ap(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let l=s.x,o=r.x,h=a.x,c=s.y,d=r.y,f=a.y,g=Math.min(l,o,h),u=Math.min(c,d,f),S=Math.max(l,o,h),_=Math.max(c,d,f),p=Lc(g,u,t,e,n),x=Lc(S,_,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=p&&M&&M.z<=x;){if(y.x>=g&&y.x<=S&&y.y>=u&&y.y<=_&&y!==s&&y!==a&&Yr(l,c,o,d,h,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=g&&M.x<=S&&M.y>=u&&M.y<=_&&M!==s&&M!==a&&Yr(l,c,o,d,h,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=g&&y.x<=S&&y.y>=u&&y.y<=_&&y!==s&&y!==a&&Yr(l,c,o,d,h,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=g&&M.x<=S&&M.y>=u&&M.y<=_&&M!==s&&M!==a&&Yr(l,c,o,d,h,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Rp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!vr(n,s)&&gf(n,e,e.next,s)&&ma(n,s)&&ma(s,n)&&(t.push(n.i,e.i,s.i),ga(e),ga(e.next),e=i=s),e=e.next}while(e!==i);return Ps(e)}function Cp(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Bp(a,l)){let o=_f(a,l);a=Ps(a,a.next),o=Ps(o,o.next),pa(a,t,e,n,s,r,0),pa(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Ip(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,h=pf(i,l,o,n,!1);h===h.next&&(h.steiner=!0),s.push(Op(h))}s.sort(Pp);for(let r=0;r<s.length;r++)e=Lp(s[r],e);return e}function Pp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Lp(i,t){let e=Dp(i,t);if(!e)return t;let n=_f(e,i);return Ps(n,n.next),Ps(e,e.next)}function Dp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(vr(i,e))return e;do{if(vr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,h=a.y,c=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&mf(s<h?n:r,s,o,h,s<h?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ma(e,i)&&(d<c||d===c&&(e.x>a.x||e.x===a.x&&Np(a,e)))&&(a=e,c=d)}e=e.next}while(e!==l);return a}function Np(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function Up(i,t,e,n){let s=i;do s.z===0&&(s.z=Lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fp(s)}function Fp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let h=0;h<e&&(l++,a=a.nextZ,!!a);h++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Op(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function mf(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Yr(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&mf(i,t,e,n,s,r,a,l)}function Bp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zp(i,t)&&(ma(i,t)&&ma(t,i)&&kp(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||vr(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vr(i,t){return i.x===t.x&&i.y===t.y}function gf(i,t,e,n){let s=go(Xe(i,t,e)),r=go(Xe(i,t,n)),a=go(Xe(e,n,i)),l=go(Xe(e,n,t));return!!(s!==r&&a!==l||s===0&&mo(i,e,t)||r===0&&mo(i,n,t)||a===0&&mo(e,i,n)||l===0&&mo(e,t,n))}function mo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function go(i){return i>0?1:i<0?-1:0}function zp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ma(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function kp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _f(i,t){let e=Dc(i.i,i.x,i.y),n=Dc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mu(i,t,e,n){let s=Dc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Nc=class{static triangulate(t,e,n=2){return Ep(t,e,n)}},cs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gu(t),_u(n,t);let a=t.length;e.forEach(gu);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,_u(n,e[o]);let l=Nc.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function gu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Hi=class i extends Fo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Xn=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),h=l+1,c=o+1,d=t/l,f=e/o,g=[],u=[],S=[],_=[];for(let p=0;p<c;p++){let x=p*f-a;for(let y=0;y<h;y++){let M=y*d-r;u.push(M,-x,0),S.push(0,0,1),_.push(y/l),_.push(1-p/o)}}for(let p=0;p<o;p++)for(let x=0;x<l;x++){let y=x+h*p,M=x+h*(p+1),T=x+1+h*(p+1),v=x+1+h*p;g.push(y,M,v),g.push(M,T,v)}this.setIndex(g),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(S,3)),this.setAttribute("uv",new ve(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_a=class i extends He{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],o=[],h=[],c=[],d=t,f=(e-t)/s,g=new Y,u=new $t;for(let S=0;S<=s;S++){for(let _=0;_<=n;_++){let p=r+_/n*a;g.x=d*Math.cos(p),g.y=d*Math.sin(p),o.push(g.x,g.y,g.z),h.push(0,0,1),u.x=(g.x/e+1)/2,u.y=(g.y/e+1)/2,c.push(u.x,u.y)}d+=f}for(let S=0;S<s;S++){let _=S*(n+1);for(let p=0;p<n;p++){let x=p+_,y=x,M=x+n+1,T=x+n+2,v=x+1;l.push(y,M,v),l.push(M,T,v)}}this.setIndex(l),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xa=class i extends He{constructor(t=new yr([new $t(0,.5),new $t(-.5,-.5),new $t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],l=0,o=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(l,o,c),l+=o,o=0;this.setIndex(n),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(r,3)),this.setAttribute("uv",new ve(a,2));function h(c){let d=s.length/3,f=c.extractPoints(e),g=f.shape,u=f.holes;cs.isClockWise(g)===!1&&(g=g.reverse());for(let _=0,p=u.length;_<p;_++){let x=u[_];cs.isClockWise(x)===!0&&(u[_]=x.reverse())}let S=cs.triangulateShape(g,u);for(let _=0,p=u.length;_<p;_++){let x=u[_];g=g.concat(x)}for(let _=0,p=g.length;_<p;_++){let x=g[_];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let _=0,p=S.length;_<p;_++){let x=S[_],y=x[0]+d,M=x[1]+d,T=x[2]+d;n.push(y,M,T),o+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Vp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Vp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ls=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),h=0,c=[],d=new Y,f=new Y,g=[],u=[],S=[],_=[];for(let p=0;p<=n;p++){let x=[],y=p/n,M=a+y*l,T=t*Math.cos(M),v=Math.sqrt(t*t-T*T),m=0;p===0&&a===0?m=.5/e:p===n&&o===Math.PI&&(m=-.5/e);for(let b=0;b<=e;b++){let L=b/e,R=s+L*r;d.x=-v*Math.cos(R),d.y=T,d.z=v*Math.sin(R),u.push(d.x,d.y,d.z),f.copy(d).normalize(),S.push(f.x,f.y,f.z),_.push(L+m,1-y),x.push(h++)}c.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let y=c[p][x+1],M=c[p][x],T=c[p+1][x],v=c[p+1][x+1];(p!==0||a>0)&&g.push(y,M,v),(p!==n-1||o<Math.PI)&&g.push(M,T,v)}this.setIndex(g),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(S,3)),this.setAttribute("uv",new ve(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ds=class i extends He{constructor(t=new fa(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new Y,o=new Y,h=new $t,c=new Y,d=[],f=[],g=[],u=[];S(),this.setIndex(u),this.setAttribute("position",new ve(d,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(g,2));function S(){for(let y=0;y<e;y++)_(y);_(r===!1?e:0),x(),p()}function _(y){c=t.getPointAt(y/e,c);let M=a.normals[y],T=a.binormals[y];for(let v=0;v<=s;v++){let m=v/s*Math.PI*2,b=Math.sin(m),L=-Math.cos(m);o.x=L*M.x+b*T.x,o.y=L*M.y+b*T.y,o.z=L*M.z+b*T.z,o.normalize(),f.push(o.x,o.y,o.z),l.x=c.x+n*o.x,l.y=c.y+n*o.y,l.z=c.z+n*o.z,d.push(l.x,l.y,l.z)}}function p(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let T=(s+1)*(y-1)+(M-1),v=(s+1)*y+(M-1),m=(s+1)*y+M,b=(s+1)*(y-1)+M;u.push(T,v,b),u.push(v,m,b)}}function x(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)h.x=y/e,h.y=M/s,g.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Pc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xu(s))s.isRenderTargetTexture?(ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var xf={clone:ks,merge:yn},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ei=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Go=class extends Ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ya=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sn=class extends Si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vo=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wo=class extends ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Rc:r=t,l=2*e-n;break;case Cc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Rc:a=t,o=2*n-e;break;case Cc:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(o-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,g=this._weightNext,u=(n-e)/(s-e),S=u*u,_=S*u,p=-f*_+2*f*S-f*u,x=(1+f)*_+(-1.5-2*f)*S+(-.5+f)*u+1,y=(-1-g)*_+(1.5+g)*S+.5*u,M=g*_-g*S;for(let T=0;T!==l;++T)r[T]=p*a[c+T]+x*a[h+T]+y*a[o+T]+M*a[d+T];return r}},Xo=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=(n-e)/(s-e),d=1-c;for(let f=0;f!==l;++f)r[f]=a[h+f]*d+a[o+f]*c;return r}},qo=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yo=class extends ps{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,c=this.inTangents,d=this.outTangents;if(!c||!d){let u=(n-e)/(s-e),S=1-u;for(let _=0;_!==l;++_)r[_]=a[h+_]*S+a[o+_]*u;return r}let f=l*2,g=t-1;for(let u=0;u!==l;++u){let S=a[h+u],_=a[o+u],p=g*f+u*2,x=d[p],y=d[p+1],M=t*f+u*2,T=c[M],v=c[M+1],m=Yp(n,e,x,T,s);r[u]=yf(m,S,y,v,_)}return r}};function yf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Yp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=yf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=qp(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_o(t.settings)&&(n.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case Mo:e=this.InterpolantFactoryMethodSmooth;break;case Tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ye("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return Mo;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_o(this.settings)&&(yu(this.settings.inTangents,t),yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_o(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){xe("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){xe("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&Fd(s))for(let l=0,o=s.length;l!==o;++l){let h=s[l];if(isNaN(h)){xe("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mo,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,h=t[l],c=t[l+1];if(h!==c&&(l!==1||h!==t[0]))if(s)o=!0;else{let d=l*n,f=d-n,g=d+n;for(let u=0;u!==n;++u){let S=e[d+u];if(S!==e[f+u]||S!==e[g+u]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let d=l*n,f=a*n;for(let g=0;g!==n;++g)e[f+g]=e[d+g]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,h=0;h!==n;++h)e[o+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Po;var ms=class extends qn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=jr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="color";var Zo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="number";var Jo=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),h=t*l;for(let c=h+l;h!==c;h+=4)Vn.slerpFlat(r,0,a,h-l,a,h,o);return r}},va=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends qn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=jr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="vector";var jo=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,f=h.length;d<f;d+=2){let g=h[d],u=h[d+1];if(g.global&&(g.lastIndex=0),g.test(c))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new jo,Qo=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sa=class extends Ma{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ec=new Be,Mu=new Y,Su=new Y,tl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),Su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Su),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ec,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xo=new Y,yo=new Vn,gi=new Y,ba=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xo,yo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,yo,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xo,yo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,yo,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ls=new Y,bu=new $t,wu=new $t,bn=class extends ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,bu,wu),e.subVectors(wu,bu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/h,s*=a.width/o,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wa=class extends ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=c*this.view.offsetY,o=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uc=class extends tl{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ea=class extends Ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var rr=-90,ar=1,Mr=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(rr,ar,t,e);s.layers=this.layers,this.add(s);let r=new bn(rr,ar,t,e);r.layers=this.layers,this.add(r);let a=new bn(rr,ar,t,e);a.layers=this.layers,this.add(a);let l=new bn(rr,ar,t,e);l.layers=this.layers,this.add(l);let o=new bn(rr,ar,t,e);o.layers=this.layers,this.add(o);let h=new bn(rr,ar,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let h of e)this.remove(h);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,h,c]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(d,f,g),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},el=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",$p=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",Zp="[^"+dh.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",ph),Kp=/(WCOD+)?/.source.replace("WCOD",Zp),jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Qp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),tm=new RegExp("^"+Jp+Kp+jp+Qp+"$"),em=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"],Fc=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($p,"")}static parseTrackName(t){let e=tm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);em.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(n)||vo.includes(e.objectIndex)||vo.includes(s)||vo.includes(r)){xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;xe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Fc;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rx=new Float32Array(1);var Eu=new Be,Sr=class{constructor(t,e,n=0,s=1/0){this.ray=new us(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):xe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(t,e=!0,n=[]){return Oc(t,this,n,e),n.sort(Tu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Oc(t[s],this,n,e);return n.sort(Tu),n}};function Tu(i,t){return i.distance-t.distance}function Oc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Oc(r[a],t,e,!0)}}var br=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Bc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Ta=class extends ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function mh(i,t,e,n){let s=nm(n);switch(e){case nh:return i*t;case ol:return i*t/s.components*s.byteLength;case ll:return i*t/s.components*s.byteLength;case Ms:return i*t*2/s.components*s.byteLength;case cl:return i*t*2/s.components*s.byteLength;case ih:return i*t*3/s.components*s.byteLength;case ci:return i*t*4/s.components*s.byteLength;case hl:return i*t*4/s.components*s.byteLength;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:case pl:return Math.max(i,16)*Math.max(t,8)/4;case ul:case dl:return Math.max(i,8)*Math.max(t,8)/2;case ml:case gl:case xl:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _l:case Na:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ul:case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bl:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ua:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nm(i){switch(i){case Ln:case jc:return{byteLength:1,components:1};case Tr:case Qc:case li:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case oi:case sl:case Tn:return{byteLength:4,components:1};case th:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cm(i){let t=new WeakMap;function e(o,h){let c=o.array,d=o.usage,f=c.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,c,d),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,h,c){let d=h.array,f=h.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,d);else{f.sort(s);let g=0;for(let u=1;u<f.length;u++){let S=f[g],_=f[u];_.start<=S.start+S.count+1?S.count=Math.max(S.count,_.start+_.count-S.start):(++g,f[g]=_)}f.length=g+1;for(let u=0,S=f.length;u<S;u++){let _=f[u];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o,h){return o.start-h.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(i.deleteBuffer(h.buffer),t.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:r,remove:a,update:l}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e0=`#ifdef USE_ANISOTROPY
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,o0=`uniform sampler2D dfgLUT;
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
}`,l0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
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
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform float backgroundBlurriness;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Fg=`#define TOON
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
}`,Og=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:fm,alphamap_pars_fragment:dm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:_m,batching_pars_vertex:xm,batching_vertex:ym,begin_vertex:vm,beginnormal_vertex:Mm,bsdfs:Sm,iridescence_fragment:bm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Rm,color_fragment:Cm,color_pars_fragment:Im,color_pars_vertex:Pm,color_vertex:Lm,common:Dm,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Um,displacementmap_vertex:Fm,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:zm,colorspace_pars_fragment:km,envmap_fragment:Gm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Hm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:e0,envmap_vertex:Xm,fog_vertex:qm,fog_pars_vertex:Ym,fog_fragment:$m,fog_pars_fragment:Zm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Km,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Qm,lights_pars_begin:t0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:a0,lights_physical_pars_fragment:o0,lights_fragment_begin:l0,lights_fragment_maps:c0,lights_fragment_end:h0,lightprobes_pars_fragment:u0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:_0,map_particle_fragment:x0,map_particle_pars_fragment:y0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:M0,morphinstance_vertex:S0,morphcolor_vertex:b0,morphnormal_vertex:w0,morphtarget_pars_vertex:E0,morphtarget_vertex:T0,normal_fragment_begin:A0,normal_fragment_maps:R0,normal_pars_fragment:C0,normal_pars_vertex:I0,normal_vertex:P0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:z0,project_vertex:k0,dithering_fragment:G0,dithering_pars_fragment:V0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:$0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:K0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:ag,uv_vertex:og,worldpos_vertex:lg,background_vert:cg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:fg,cube_vert:dg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distance_vert:_g,distance_frag:xg,equirect_vert:yg,equirect_frag:vg,linedashed_vert:Mg,linedashed_frag:Sg,meshbasic_vert:bg,meshbasic_frag:wg,meshlambert_vert:Eg,meshlambert_frag:Tg,meshmatcap_vert:Ag,meshmatcap_frag:Rg,meshnormal_vert:Cg,meshnormal_frag:Ig,meshphong_vert:Pg,meshphong_frag:Lg,meshphysical_vert:Dg,meshphysical_frag:Ng,meshtoon_vert:Ug,meshtoon_frag:Fg,points_vert:Og,points_frag:Bg,shadow_vert:zg,shadow_frag:kg,sprite_vert:Gg,sprite_frag:Vg},ka=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new Ei({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Us});r.uniforms.tEquirect.value=e;let a=new ge(s,r),l=e.minFilter;return e.minFilter===Os&&(e.minFilter=wn),new Mr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new ge(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wi||t.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xl(i,t,e){return new ka(i,{minFilter:Os,generateMipmaps:t,type:li,colorSpace:Qr,depthBuffer:e})}function Cr(i,t,e){return new Ei({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:on,blending:Us,depthTest:!1,depthWrite:!1})}function Mf(i){return Cr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sf(i){return Cr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hg=256,bf=256,Wg=512,xh=class{constructor(t){this._cubeMapGenerator=new Wl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oa(6/r),16),Hg),l=Math.min(2*a,bf),o=2/l,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-o*o/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xl(a,!1,!1),n.texture.minFilter=wn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xg());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(d.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Wi||t.mapping===vs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oa(s),bf),Wg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Xg(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ne={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Ci={basic:{uniforms:yn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:yn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:yn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:yn([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:yn([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:yn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:yn([ne.points,ne.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:yn([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:yn([ne.common,ne.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:yn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:yn([ne.sprite,ne.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:yn([ne.common,ne.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:yn([ne.lights,ne.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Ci.physical={uniforms:yn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Vl={r:0,b:0,g:0},qg=new Be,Hf=new Se;Hf.set(-1,0,0,0,1,0,0,0,1);function Yg(i,t,e,n,s,r){let a=new ce(0),l=s===!0?0:1,o,h,c=null,d=0,f=null,g=new WeakMap,u=null;function S(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let m=v.mapping;(m===Wi||m===vs||m===Ra||m===Ca)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=_(T):v=t.get(v)}return v}function _(T){let v=T.background,m=g.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(T,m));let b=T.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==b){let L=v.image;if(!(L&&(v.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;u===null&&(u=new xh(i)),m.renderTarget=u.fromTexture(v,b,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function p(T){let v=!1,m=S(T);m===null?y(a,l):m&&m.isColor&&(y(m,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,v){let m=S(v);m&&m.isCubeTexture?(h===void 0&&(h=new ge(new dn(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:ks(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Hf),h.material.toneMapped=Le.getTransfer(m.colorSpace)!==Oe,(c!==m||d!==m.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,c=m,d=m.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new ge(new Xn(2,2),new Ei({name:"BackgroundMaterial",uniforms:ks(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=Le.getTransfer(m.colorSpace)!==Oe,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(c!==m||d!==m.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,c=m,d=m.version,f=i.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function y(T,v){T.getRGB(Vl,fh(i)),e.buffers.color.setClear(Vl.r,Vl.g,Vl.b,v,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),l=v,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,y(a,l)},render:p,addToRenderList:x,dispose:M}}function $g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(U,G,O,X,q){let k=!1,N=d(U,X,O,G);r!==N&&(r=N,h(r.object)),k=g(U,X,O,q),k&&u(U,X,O,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(U,G,O,X),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function o(){return i.createVertexArray()}function h(U){return i.bindVertexArray(U)}function c(U){return i.deleteVertexArray(U)}function d(U,G,O,X){let q=X.wireframe===!0,k=n[G.id];k===void 0&&(k={},n[G.id]=k);let N=U.isInstancedMesh===!0?U.id:0,J=k[N];J===void 0&&(J={},k[N]=J);let V=J[O.id];V===void 0&&(V={},J[O.id]=V);let W=V[q];return W===void 0&&(W=f(o()),V[q]=W),W}function f(U){let G=[],O=[],X=[];for(let q=0;q<e;q++)G[q]=0,O[q]=0,X[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:O,attributeDivisors:X,object:U,attributes:{},index:null}}function g(U,G,O,X){let q=r.attributes,k=G.attributes,N=0,J=O.getAttributes();for(let V in J)if(J[V].location>=0){let Z=q[V],j=k[V];if(j===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),Z===void 0||Z.attribute!==j||j&&Z.data!==j.data)return!0;N++}return r.attributesNum!==N||r.index!==X}function u(U,G,O,X){let q={},k=G.attributes,N=0,J=O.getAttributes();for(let V in J)if(J[V].location>=0){let Z=k[V];Z===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor));let j={};j.attribute=Z,Z&&Z.data&&(j.data=Z.data),q[V]=j,N++}r.attributes=q,r.attributesNum=N,r.index=X}function S(){let U=r.newAttributes;for(let G=0,O=U.length;G<O;G++)U[G]=0}function _(U){p(U,0)}function p(U,G){let O=r.newAttributes,X=r.enabledAttributes,q=r.attributeDivisors;O[U]=1,X[U]===0&&(i.enableVertexAttribArray(U),X[U]=1),q[U]!==G&&(i.vertexAttribDivisor(U,G),q[U]=G)}function x(){let U=r.newAttributes,G=r.enabledAttributes;for(let O=0,X=G.length;O<X;O++)G[O]!==U[O]&&(i.disableVertexAttribArray(O),G[O]=0)}function y(U,G,O,X,q,k,N){N===!0?i.vertexAttribIPointer(U,G,O,q,k):i.vertexAttribPointer(U,G,O,X,q,k)}function M(U,G,O,X){S();let q=X.attributes,k=O.getAttributes(),N=G.defaultAttributeValues;for(let J in k){let V=k[J];if(V.location>=0){let W=q[J];if(W===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(W=U.instanceColor)),W!==void 0){let Z=W.normalized,j=W.itemSize,dt=t.get(W);if(dt===void 0)continue;let H=dt.buffer,ut=dt.type,St=dt.bytesPerElement,vt=ut===i.INT||ut===i.UNSIGNED_INT||W.gpuType===sl;if(W.isInterleavedBufferAttribute){let ct=W.data,Xt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,et=W.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let z=0;z<V.locationSize;z++)p(V.location+z,ct.meshPerAttribute);U.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let z=0;z<V.locationSize;z++)_(V.location+z);i.bindBuffer(i.ARRAY_BUFFER,H);for(let z=0;z<V.locationSize;z++)y(V.location+z,j/V.locationSize,ut,Z,Xt*St,(et+j/V.locationSize*z)*St,vt)}else{if(W.isInstancedBufferAttribute){for(let ct=0;ct<V.locationSize;ct++)p(V.location+ct,W.meshPerAttribute);U.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ct=0;ct<V.locationSize;ct++)_(V.location+ct);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ct=0;ct<V.locationSize;ct++)y(V.location+ct,j/V.locationSize,ut,Z,j*St,j/V.locationSize*ct*St,vt)}}else if(N!==void 0){let Z=N[J];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(V.location,Z);break;case 3:i.vertexAttrib3fv(V.location,Z);break;case 4:i.vertexAttrib4fv(V.location,Z);break;default:i.vertexAttrib1fv(V.location,Z)}}}}x()}function T(){L();for(let U in n){let G=n[U];for(let O in G){let X=G[O];for(let q in X){let k=X[q];for(let N in k)c(k[N].object),delete k[N];delete X[q]}}delete n[U]}}function v(U){if(n[U.id]===void 0)return;let G=n[U.id];for(let O in G){let X=G[O];for(let q in X){let k=X[q];for(let N in k)c(k[N].object),delete k[N];delete X[q]}}delete n[U.id]}function m(U){for(let G in n){let O=n[G];for(let X in O){let q=O[X];if(q[U.id]===void 0)continue;let k=q[U.id];for(let N in k)c(k[N].object),delete k[N];delete q[U.id]}}}function b(U){for(let G in n){let O=n[G],X=U.isInstancedMesh===!0?U.id:0,q=O[X];if(q!==void 0){for(let k in q){let N=q[k];for(let J in N)c(N[J].object),delete N[J];delete q[k]}delete O[X],Object.keys(O).length===0&&delete n[G]}}}function L(){R(),a=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:_,disableUnusedAttributes:x}}function Zg(i,t,e){let n;function s(o){n=o}function r(o,h){i.drawArrays(n,o,h),e.update(h,n,1)}function a(o,h,c){c!==0&&(i.drawArraysInstanced(n,o,h,c),e.update(h,n,c))}function l(o,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,h,0,c);let f=0;for(let g=0;g<c;g++)f+=h[g];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==ci&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let b=m===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Ln&&m!==Tn&&!b&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=o(h);c!==h&&(ye("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:u,maxTextureSize:S,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:v}}function Kg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,l=new Se,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let g=d.length!==0||f||n!==0||s;return s=f,n=d.length,g},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=c(d,f,0)},this.setState=function(d,f,g){let u=d.clippingPlanes,S=d.clipIntersection,_=d.clipShadows,p=i.get(d);if(!s||u===null||u.length===0||r&&!_)r?c(null):h();else{let x=r?0:n,y=x*4,M=p.clippingState||null;o.value=M,M=c(u,f,y,g);for(let T=0;T!==y;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function h(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,f,g,u){let S=d!==null?d.length:0,_=null;if(S!==0){if(_=o.value,u!==!0||_===null){let p=g+S*4,x=f.matrixWorldInverse;l.getNormalMatrix(x),(_===null||_.length<p)&&(_=new Float32Array(p));for(let y=0,M=g;y!==S;++y,M+=4)a.copy(d[y]).applyMatrix4(x,l),a.normal.toArray(_,M),_[M+3]=a.constant}o.value=_,o.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,_}}var wf=256,jg=3,Qg=20,Wf=256,Xf=16,t_=3,e_=new Y,n_=new ce,Rr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=e_}=r,o=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,f=o.autoClearColor,g=o.autoClearDepth,u=o.autoClearStencil,S=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,S===null&&(t.background=o.getClearColor(n_));let _=new Mr(n,s,c);return _.position.copy(l),_.update(o,t),o.autoClear=d,o.autoClearColor=f,o.autoClearDepth=g,o.autoClearStencil=u,t.background=S,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wf,Oa(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===vs?this._setSize(t.image.length===0?wf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xl(t,!1,!1),n=Math.log2(t)-jg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=i_(),this._integrationMaterial=s_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xf);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-t_)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Wf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=r_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function i_(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wf}u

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
	`)}function s_(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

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
	`)}function r_(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qg}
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
	`)}function a_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===Ra||g===Ca)if(t.has(f)){let u=t.get(f).texture;return l(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let S=new ka(u.height);return S.fromEquirectangularTexture(i,f),t.set(f,S),f.addEventListener("dispose",h),l(S.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,u=g===Ra||g===Ca,S=g===Wi||g===vs;if(u||S){let _=e.get(f),p=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Rr(i)),_=u?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),_.texture;if(_!==void 0)return _.texture;{let x=f.image;return u&&x&&x.height>0||S&&x&&o(x)?(n===null&&(n=new Rr(i)),_=u?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),f.addEventListener("dispose",c),_.texture):null}}}return f}function l(f,g){return g===Ra?f.mapping=Wi:g===Ca&&(f.mapping=vs),f}function o(f){let g=0,u=6;for(let S=0;S<u;S++)f[S]!==void 0&&g++;return g===u}function h(f){let g=f.target;g.removeEventListener("dispose",h);let u=t.get(g);u!==void 0&&(t.delete(g),u.dispose())}function c(f){let g=f.target;g.removeEventListener("dispose",c);let u=e.get(g);u!==void 0&&(e.delete(g),u.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function o_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function l_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function l(u){o(u.target)}function o(u){u.index!==null&&t.remove(u.index);for(let _ in u.attributes)t.remove(u.attributes[_]);u.removeEventListener("dispose",l),delete s[u.id],a.unregister(u);let S=r.get(u);S&&(t.remove(S),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function h(u,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function c(u){let S=u.attributes;for(let _ in S)t.update(S[_],i.ARRAY_BUFFER)}function d(u){let S=u.index,_=u.attributes.position,p=0;if(_===void 0)return;let x=S!==null?S.count:_.count-1,y=_.count>=65535?gr:mr,M=new y(Math.ceil(x/3)*6,1),T=M.array;if(S!==null){let m=S.array;p=S.version;for(let b=0,L=0;b<x;b+=3){let R=m[b+0],U=m[b+1],G=m[b+2];T[L++]=R,T[L++]=U,T[L++]=U,T[L++]=G,T[L++]=G,T[L++]=R}}else{p=_.version;for(let m=0,b=0;m<x;m+=3){let L=m+0,R=m+1,U=m+2;T[b++]=L,T[b++]=R,T[b++]=R,T[b++]=U,T[b++]=U,T[b++]=L}}M.version=p;let v=r.get(u);v&&t.remove(v),r.set(u,M)}function f(u){let S=r.get(u);if(S){let _=u.index;_!==null&&S.version<_.version&&d(u)}else d(u);return r.get(u)}function g(){for(let u in s){let S=s[u].deref();S!==void 0&&o(S)}}return{get:h,update:c,getWireframeAttribute:f,dispose:g}}function c_(i,t,e){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function h(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let S=0;for(let _=0;_<g;_++)S+=f[_];e.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function h_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function u_(i,t,e){let n=new WeakMap,s=new Ge;function r(a,l,o){let h=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=c!==void 0?c.length:0,f=n.get(l);if(f===void 0||f.count!==d){let L=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let g=l.morphAttributes.position!==void 0,u=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],y=0;g===!0&&(y=1),u===!0&&(y=2),S===!0&&(y=3);let M=l.attributes.position.count*y,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*T*4*d),m=new na(v,M,T,d);m.type=Tn,m.needsUpdate=!0;let b=y*4;for(let R=0;R<d;R++){let U=_[R],G=p[R],O=x[R],X=M*T*4*R;for(let q=0;q<U.count;q++){let k=q*b;g===!0&&(s.fromBufferAttribute(U,q),v[X+k+0]=s.x,v[X+k+1]=s.y,v[X+k+2]=s.z,v[X+k+3]=0),u===!0&&(s.fromBufferAttribute(G,q),v[X+k+4]=s.x,v[X+k+5]=s.y,v[X+k+6]=s.z,v[X+k+7]=0),S===!0&&(s.fromBufferAttribute(O,q),v[X+k+8]=s.x,v[X+k+9]=s.y,v[X+k+10]=s.z,v[X+k+11]=O.itemSize===4?s.w:1)}}f={count:d,texture:m,size:new $t(M,T)},n.set(l,f),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let S=0;S<h.length;S++)g+=h[S];let u=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(i,"morphTargetBaseInfluence",u),o.getUniforms().setValue(i,"morphTargetInfluences",h)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function f_(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,d=h.geometry,f=t.get(h,d);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==c&&(g.update(),r.set(g,c))}return f}function l(){r=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:l}}var d_={[Wc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Aa]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Zc]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function p_(i,t,e,n,s,r){let a=new Hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,h=null,c=new He;c.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ve([0,2,0,0,2,0],2));let d=new Go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ge(c,d),g=new wa(-1,1,1,-1,0,1),u=null,S=null,_=!1,p,x=null,y=[],M=!1,T=performance.now();this.setSize=function(v,m){a.setSize(v,m),l!==null&&l.setSize(v,m),o!==null&&o.setSize(v,m);for(let b=0;b<y.length;b++){let L=y[b];L.setSize&&L.setSize(v,m)}},this.setEffects=function(v){y=v,M=y.length>0&&y[0].isRenderPass===!0;let m=a.width,b=a.height;y.length>0&&l===null&&(l=new Hn(m,b,{type:li,depthBuffer:!1,stencilBuffer:!1}),o=new Hn(m,b,{type:li,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&y.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&h===null&&(h=new Vi(m,b),r===!0&&(h.format=Ai,h.type=Bs)),a.dispose(),a.depthTexture=L?h:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<y.length;R++){let U=y[R];U.setSize&&U.setSize(m,b),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(h)}},this.begin=function(v,m){if(_||v.toneMapping===Ti&&y.length===0)return!1;if(x=m,m!==null){let b=m.width,L=m.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return M===!1&&v.setRenderTarget(a),p=v.toneMapping,v.toneMapping=Ti,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=p,_=!0;let m=performance.now(),b=(m-T)/1e3;T=m;let L=a,R=l;for(let U=0;U<y.length;U++){let G=y[U];G.enabled!==!1&&(G.render(v,R,L,b),G.needsSwap!==!1&&(L=R,R=R===l?o:l))}if(u!==v.outputColorSpace||S!==v.toneMapping){u=v.outputColorSpace,S=v.toneMapping,d.defines={},Le.getTransfer(u)===Oe&&(d.defines.SRGB_TRANSFER="");let U=d_[S];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,v.setRenderTarget(x),v.render(f,g),x=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}var qf=new En,Yf=new Vi(1,1),$f=new oa(1),Zf=new na,Jf=new No,Kf=new aa,Ef=[],Tf=[],Af=new Float32Array(16),Rf=new Float32Array(9),Cf=new Float32Array(4);function Ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yl(i,t){let e=Tf[t];e===void 0&&(e=new Int32Array(t),Tf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function m_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),cn(e,n)}}function v_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Rf.set(n),i.uniformMatrix3fv(this.addr,!1,Rf),cn(e,n)}}function M_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),cn(e,n)}}function S_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function T_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function $l(i){return i.version===0&&(i.compareFunction=ah,i.needsUpdate=!0),i}function I_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$l(Yf):r=qf,e.setTexture2D(t||r,s)}function P_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jf,s)}function L_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$l($f):r=Kf,e.setTextureCube(t||r,s)}function D_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zf,s)}function N_(i){switch(i){case 5126:return m_;case 35664:return g_;case 35665:return __;case 35666:return x_;case 35674:return y_;case 35675:return v_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return b_;case 35668:case 35672:return w_;case 35669:case 35673:return E_;case 5125:return T_;case 36294:return A_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function U_(i,t){i.uniform1fv(this.addr,t)}function F_(i,t){let e=Ir(t,this.size,2);i.uniform2fv(this.addr,e)}function O_(i,t){let e=Ir(t,this.size,3);i.uniform3fv(this.addr,e)}function B_(i,t){let e=Ir(t,this.size,4);i.uniform4fv(this.addr,e)}function z_(i,t){let e=Ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function k_(i,t){let e=Ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function G_(i,t){let e=Ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function V_(i,t){i.uniform1iv(this.addr,t)}function H_(i,t){i.uniform2iv(this.addr,t)}function W_(i,t){i.uniform3iv(this.addr,t)}function X_(i,t){i.uniform4iv(this.addr,t)}function q_(i,t){i.uniform1uiv(this.addr,t)}function Y_(i,t){i.uniform2uiv(this.addr,t)}function $_(i,t){i.uniform3uiv(this.addr,t)}function Z_(i,t){i.uniform4uiv(this.addr,t)}function J_(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$l(Yf):a=qf;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function K_(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jf,r[a])}function j_(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$l($f):a=Kf;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Q_(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zf,r[a])}function t1(i){switch(i){case 5126:return U_;case 35664:return F_;case 35665:return O_;case 35666:return B_;case 35674:return z_;case 35675:return k_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return H_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return Y_;case 36295:return $_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Q_}}var yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=N_(e.type)}},vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t1(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function If(i,t){i.seq.push(t),i.map[t.id]=t}function e1(i,t,e){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),a=gh.lastIndex,l=r[1],o=r[2]==="]",h=r[3];if(o&&(l=l|0),h===void 0||h==="["&&a+2===s){If(e,h===void 0?new yh(l,i,t):new vh(l,i,t));break}else{let d=e.map[l];d===void 0&&(d=new Mh(l),If(e,d)),e=d}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);e1(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var n1=37297,i1=0;function s1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Lf=new Se;function r1(i){Le._getMatrix(Lf,Le.workingColorSpace,i);let t=`mat3( ${Lf.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case ta:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return ye("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Df(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+s1(i.getShaderSource(t),l)}else return r}function a1(i,t){let e=r1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o1={[Wc]:"Linear",[Xc]:"Reinhard",[qc]:"Cineon",[Aa]:"ACESFilmic",[$c]:"AgX",[Zc]:"Neutral",[Yc]:"Custom"};function l1(i,t){let e=o1[t];return e===void 0?(ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hl=new Y;function c1(){Le.getLuminanceCoefficients(Hl);let i=Hl.x.toFixed(4),t=Hl.y.toFixed(4),e=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function u1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function za(i){return i!==""}function Nf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(d1,p1)}function p1(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sh(e)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(m1,g1)}function g1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Of(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var _1={[Ns]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function x1(i){return _1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y1={[vs]:"ENVMAP_MODE_REFRACTION"};function v1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":y1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M1={[nl]:"ENVMAP_BLENDING_MULTIPLY",[$u]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function S1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M1[i.combine]||"ENVMAP_BLENDING_NONE"}function b1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=x1(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=v1(e),d=S1(e),f=h1(e),g=u1(r),u=s.createProgram(),S,_,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(za).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(za).join(`
`),_.length>0&&(_+=`
`)):(S=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),_=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Ti?l1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,a1("linearToOutputTexel",e.outputColorSpace),c1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(za).join(`
`)),a=Sh(a),a=Nf(a,e),a=Uf(a,e),l=Sh(l),l=Nf(l,e),l=Uf(l,e),a=Ff(a),l=Ff(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let x=p+S+a,y=p+_+l,M=Pf(s,s.VERTEX_SHADER,x),T=Pf(s,s.FRAGMENT_SHADER,y);s.attachShader(u,M),s.attachShader(u,T),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function v(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(u)||"",G=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(T)||"",X=U.trim(),q=G.trim(),k=O.trim(),N=!0,J=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,M,T);else{let V=Df(s,M,"vertex"),W=Df(s,T,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+V+`
`+W)}else X!==""?ye("WebGLProgram: Program Info Log:",X):(q===""||k==="")&&(J=!1);J&&(R.diagnostics={runnable:N,programLog:X,vertexShader:{log:q,prefix:S},fragmentShader:{log:k,prefix:_}})}s.deleteShader(M),s.deleteShader(T),m=new Ar(s,u),b=f1(s,u)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let b;this.getAttributes=function(){return b===void 0&&v(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(u,n1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i1++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=M,this.fragmentShader=T,this}var w1=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wh(t),e.set(t,n)),n}},wh=class{constructor(t){this.id=w1++,this.code=t,this.usedTimes=0}};function E1(i){return i===Ms||i===Na||i===Ua}function T1(i,t,e,n,s,r){let a=new dr,l=new bh,o=new Set,h=[],c=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return o.add(m),m===0?"uv":`uv${m}`}function u(m,b,L,R,U,G){let O=R.fog,X=U.geometry,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,N=t.get(m.envMap||q,k),J=f[m.type],V=n.precision;m.precision!==null&&(V=n.getMaxPrecision(m.precision),V!==m.precision&&ye("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let W=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Z=W!==void 0?W.length:0,j=0;X.morphAttributes.position!==void 0&&(j=1),X.morphAttributes.normal!==void 0&&(j=2),X.morphAttributes.color!==void 0&&(j=3);let dt,H,ut,St;if(J){let jt=Ci[J];dt=jt.vertexShader,H=jt.fragmentShader}else{dt=m.vertexShader,H=m.fragmentShader;let jt=l.getVertexShaderStage(m),Ee=l.getFragmentShaderStage(m);l.update(m,jt,Ee),ut=jt.id,St=Ee.id}let vt=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Xt=U.isInstancedMesh===!0,et=U.isBatchedMesh===!0,z=!!m.map,at=!!m.matcap,xt=!!N,yt=xt&&N.isPMREMTexture===!0,qt=!!m.aoMap,Jt=!!m.lightMap,ue=!!m.bumpMap&&m.wireframe===!1,le=!!m.normalMap,Me=!!m.displacementMap,be=!!m.emissiveMap,me=!!m.metalnessMap,we=!!m.roughnessMap,wt=m.anisotropy>0,P=m.clearcoat>0,Vt=m.diffuseRoughness>0,It=m.dispersion>0,Ft=m.retroreflectivity>0,mt=m.iridescence>0,ie=m.sheen>0,bt=m.transmission>0,Lt=wt&&!!m.anisotropyMap,C=P&&!!m.clearcoatMap,w=P&&!!m.clearcoatNormalMap,Q=P&&!!m.clearcoatRoughnessMap,Et=Vt&&!!m.diffuseRoughnessMap,Mt=mt&&!!m.iridescenceMap,Nt=mt&&!!m.iridescenceThicknessMap,Tt=ie&&!!m.sheenColorMap,lt=ie&&!!m.sheenRoughnessMap,ot=!!m.specularMap,Ot=!!m.specularColorMap,zt=!!m.specularIntensityMap,F=bt&&!!m.transmissionMap,pt=bt&&!!m.thicknessMap,Pt=!!m.gradientMap,kt=!!m.alphaMap,Yt=m.alphaTest>0,Kt=!!m.alphaHash,fe=!!m.extensions,Dt=Ti;m.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let se=yt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,re={shaderID:J,shaderType:m.type,shaderName:m.name,vertexShader:dt,fragmentShader:H,defines:m.defines,customVertexShaderID:ut,customFragmentShaderID:St,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:et,batchingColor:et&&U._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&U.instanceColor!==null,instancingMorph:Xt&&U.morphTexture!==null,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:z,matcap:at,envMap:xt,envMapMode:xt&&N.mapping,envMapPMREM:yt,envMapMaxLod:yt?se.length-1:null,envMapSize:yt?se[0].width:null,aoMap:qt,lightMap:Jt,bumpMap:ue,normalMap:le,displacementMap:Me,emissiveMap:be,normalMapObjectSpace:le&&m.normalMapType===ju,normalMapTangentSpace:le&&m.normalMapType===Fa,packedNormalMap:le&&m.normalMapType===Fa&&E1(m.normalMap.format),metalnessMap:me,roughnessMap:we,anisotropy:wt,anisotropyMap:Lt,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:Vt,diffuseRoughnessMap:Et,dispersion:It,retroreflection:Ft,iridescence:mt,iridescenceMap:Mt,iridescenceThicknessMap:Nt,sheen:ie,sheenColorMap:Tt,sheenRoughnessMap:lt,specularMap:ot,specularColorMap:Ot,specularIntensityMap:zt,transmission:bt,transmissionMap:F,thicknessMap:pt,gradientMap:Pt,opaque:m.transparent===!1&&m.blending===Er&&m.alphaToCoverage===!1,alphaMap:kt,alphaTest:Yt,alphaHash:Kt,combine:m.combine,mapUv:z&&g(m.map.channel),aoMapUv:qt&&g(m.aoMap.channel),lightMapUv:Jt&&g(m.lightMap.channel),bumpMapUv:ue&&g(m.bumpMap.channel),normalMapUv:le&&g(m.normalMap.channel),displacementMapUv:Me&&g(m.displacementMap.channel),emissiveMapUv:be&&g(m.emissiveMap.channel),metalnessMapUv:me&&g(m.metalnessMap.channel),roughnessMapUv:we&&g(m.roughnessMap.channel),anisotropyMapUv:Lt&&g(m.anisotropyMap.channel),clearcoatMapUv:C&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:w&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:Mt&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:lt&&g(m.sheenRoughnessMap.channel),specularMapUv:ot&&g(m.specularMap.channel),specularColorMapUv:Ot&&g(m.specularColorMap.channel),specularIntensityMapUv:zt&&g(m.specularIntensityMap.channel),transmissionMapUv:F&&g(m.transmissionMap.channel),thicknessMapUv:pt&&g(m.thicknessMap.channel),alphaMapUv:kt&&g(m.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(le||wt),vertexNormals:!!X.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(z||kt),fog:!!O,useFog:m.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||X.attributes.normal===void 0&&le===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:j,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(jt=>jt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:z&&m.map.isVideoTexture===!0&&Le.getTransfer(m.map.colorSpace)===Oe,decodeVideoTextureEmissive:be&&m.emissiveMap.isVideoTexture===!0&&Le.getTransfer(m.emissiveMap.colorSpace)===Oe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ye,flipSided:m.side===on,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:fe&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&m.extensions.multiDraw===!0||et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return re.vertexUv1s=o.has(1),re.vertexUv2s=o.has(2),re.vertexUv3s=o.has(3),o.clear(),re}function S(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)b.push(L),b.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(_(b,m),p(b,m)),b.push(m.customProgramCacheKey),b.join()}function _(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function p(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function x(m){let b=f[m.type],L;if(b){let R=Ci[b];L=xf.clone(R.uniforms)}else L=m.uniforms;return L}function y(m,b){let L=c.get(b);return L!==void 0?++L.usedTimes:(L=new b1(i,b,m,s),h.push(L),c.set(b,L)),L}function M(m){if(--m.usedTimes===0){let b=h.indexOf(m);h[b]=h[h.length-1],h.pop(),c.delete(m.cacheKey),m.destroy()}}function T(m){l.remove(m)}function v(){l.dispose()}return{getParameters:u,getProgramCacheKey:S,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:v}}function A1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function R1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function l(f,g,u,S,_,p){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:g,material:u,materialVariant:a(f),groupOrder:S,renderOrder:f.renderOrder,z:_,group:p},i[t]=x):(x.id=f.id,x.object=f,x.geometry=g,x.material=u,x.materialVariant=a(f),x.groupOrder=S,x.renderOrder=f.renderOrder,x.z=_,x.group=p),t++,x}function o(f,g,u,S,_,p,x){x.reversedDepth===!0&&(_=-_);let y=l(f,g,u,S,_,p);u.transmission>0?n.push(y):u.transparent===!0?s.push(y):e.push(y)}function h(f,g,u,S,_,p){let x=l(f,g,u,S,_,p);u.transmission>0?n.unshift(x):u.transparent===!0?s.unshift(x):e.unshift(x)}function c(f,g){e.length>1&&e.sort(f||R1),n.length>1&&n.sort(g||Bf),s.length>1&&s.sort(g||Bf)}function d(){for(let f=t,g=i.length;f<g;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:d,sort:c}}function C1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new zf,i.set(n,[a])):s>=r.length?(a=new zf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function I1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new ce};break;case"SpotLight":e={position:new Y,direction:new Y,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function P1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var L1=0;function D1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function N1(i){let t=new I1,e=P1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Be,a=new Be;function l(h){let c=0,d=0,f=0,g=0,u=0,S=0,_=0,p=0,x=0,y=0,M=0,T=0,v=0,m=0,b=0,L=0;h.sort(D1);for(let U=0,G=h.length;U<G;U++){let O=h[U],X=O.color,q=O.intensity,k=O.distance,N=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ms?N=O.shadow.map.texture:N=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)c+=X.r*q,d+=X.g*q,f+=X.b*q;else if(O.isSunLight){let J=t.get(O);if(J.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let V=O.shadow,W=e.get(O);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[u]=W,n.sunShadowMap[u]=N;let Z=V.getViewportCount();for(let j=0;j<Z;j++)n.sunShadowMatrix[S+j]=V.getMatrix(j),n.sunShadowCascade[S+j]=V._cascadeData[j];S+=Z,u++}n.sun[g]=J,g++}else if(O.isDirectionalLight){let J=t.get(O);if(J.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let V=O.shadow,W=e.get(O);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,n.directionalShadow[_]=W,n.directionalShadowMap[_]=N,n.directionalShadowMatrix[_]=O.shadow.matrix,T++}n.directional[_]=J,_++}else if(O.isSpotLight){let J=t.get(O);J.position.setFromMatrixPosition(O.matrixWorld),J.color.copy(X).multiplyScalar(q),J.distance=k,J.coneCos=Math.cos(O.angle),J.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),J.decay=O.decay,n.spot[x]=J;let V=O.shadow;if(O.map&&(n.spotLightMap[b]=O.map,b++,V.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[x]=V.matrix,O.castShadow){let W=e.get(O);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=N,m++}x++}else if(O.isRectAreaLight){let J=t.get(O);J.color.copy(X).multiplyScalar(q),J.halfWidth.set(O.width*.5,0,0),J.halfHeight.set(0,O.height*.5,0),n.rectArea[y]=J,y++}else if(O.isPointLight){let J=t.get(O);if(J.color.copy(O.color).multiplyScalar(O.intensity),J.distance=O.distance,J.decay=O.decay,O.castShadow){let V=O.shadow,W=e.get(O);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=O.shadow.matrix,v++}n.point[p]=J,p++}else if(O.isHemisphereLight){let J=t.get(O);J.skyColor.copy(O.color).multiplyScalar(q),J.groundColor.copy(O.groundColor).multiplyScalar(q),n.hemi[M]=J,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=f;let R=n.hash;(R.sunLength!==g||R.directionalLength!==_||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==u||R.numDirectionalShadows!==T||R.numPointShadows!==v||R.numSpotShadows!==m||R.numSpotMaps!==b)&&(n.sun.length=g,n.directional.length=_,n.spot.length=x,n.rectArea.length=y,n.point.length=p,n.hemi.length=M,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,R.sunLength=g,R.directionalLength=_,R.pointLength=p,R.spotLength=x,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=u,R.numDirectionalShadows=T,R.numPointShadows=v,R.numSpotShadows=m,R.numSpotMaps=b,n.version=L1++)}function o(h,c){let d=0,f=0,g=0,u=0,S=0,_=0,p=c.matrixWorldInverse;for(let x=0,y=h.length;x<y;x++){let M=h[x];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(M.isSpotLight){let T=n.spot[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(M.isRectAreaLight){let T=n.rectArea[S];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),g++}else if(M.isHemisphereLight){let T=n.hemi[_];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),_++}}}return{setup:l,setupView:o,state:n}}function kf(i){let t=new N1(i),e=[],n=[],s=[];function r(d){c.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){n.push(d)}function o(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function h(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:o,setupLightsView:h,pushLight:a,pushShadow:l}}function U1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new kf(i),t.set(s,[l])):r>=a.length?(l=new kf(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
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
}`,B1=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],z1=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Gf=new Be,Ba=new Y,_h=new Y;function k1(i,t,e){let n=new fs,s=new $t,r=new $t,a=new Ge,l=new Vo,o=new Ho,h={},c=e.maxTextureSize,d={[ys]:on,[on]:ys,[Ye]:Ye},f=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:F1,fragmentShader:O1}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let u=new He;u.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ge(u,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let p=this.type;this.render=function(v,m,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||v.length===0)return;this.type===Cu&&(ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Us),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=p!==this.type;O&&m.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(q=>q.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,q=v.length;X<q;X++){let k=v[X],N=k.shadow;if(N===void 0){ye("WebGLShadowMap:",k,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let J=N.getFrameExtents();s.multiply(J),r.copy(N.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/J.x),s.x=r.x*J.x,N.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/J.y),s.y=r.y*J.y,N.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=V,N.map===null||O===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===wr){if(k.isPointLight){ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Hn(s.x,s.y,{format:Ms,type:li,minFilter:wn,magFilter:wn,generateMipmaps:!1}),N.map.texture.name=k.name+".shadowMap",N.map.depthTexture=new Vi(s.x,s.y,Tn),N.map.depthTexture.name=k.name+".shadowMapDepth",N.map.depthTexture.format=yi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=qe,N.map.depthTexture.magFilter=qe}else k.isPointLight?(N.map=new ka(s.x),N.map.depthTexture=new oa(s.x,oi)):(N.map=new Hn(s.x,s.y),N.map.depthTexture=new Vi(s.x,s.y,oi)),N.map.depthTexture.name=k.name+".shadowMap",N.map.depthTexture.format=yi,this.type===Ns?(N.map.depthTexture.compareFunction=V?rh:sh,N.map.depthTexture.minFilter=wn,N.map.depthTexture.magFilter=wn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=qe,N.map.depthTexture.magFilter=qe);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let W=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();k.isPointLight!==!0&&N.updateMatrices(k,b);let Z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:b.layers;for(let j=0;j<W;j++){let dt=N.getCamera(j);if(k.isPointLight){let H=N.camera,ut=N.matrix,St=k.distance||H.far;St!==H.far&&(H.far=St,H.updateProjectionMatrix()),Ba.setFromMatrixPosition(k.matrixWorld),H.position.copy(Ba),_h.copy(H.position),_h.add(B1[j]),H.up.copy(z1[j]),H.lookAt(_h),H.updateMatrixWorld(),ut.makeTranslation(-Ba.x,-Ba.y,-Ba.z),Gf.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Gf,H.coordinateSystem,H.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,j),i.clear();else{j===0&&(i.setRenderTarget(N.map),i.clear());let H=N.getViewport(j);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),G.viewport(a)}n=N.getFrustum(j),M(m,b,dt,k,Z,this.type)}N.isPointLightShadow!==!0&&this.type===wr&&x(N,b),N.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(L,R,U)};function x(v,m){let b=t.update(S);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,g.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),v.mapPass===null?v.mapPass=new Hn(s.x,s.y,{format:Ms,type:li}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(m,null,b,f,S,null),g.uniforms.shadow_pass.value=v.mapPass.texture,g.uniforms.resolution.value.set(v.map.width,v.map.height),g.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(m,null,b,g,S,null)}function y(v,m,b,L){let R=null,U=b.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(U!==void 0)R=U;else if(R=b.isPointLight===!0?o:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let G=R.uuid,O=m.uuid,X=h[G];X===void 0&&(X={},h[G]=X);let q=X[O];q===void 0&&(q=R.clone(),X[O]=q,m.addEventListener("dispose",T)),R=q}if(R.visible=m.visible,R.wireframe=m.wireframe,L===wr?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=i.properties.get(R);G.light=b}return R}function M(v,m,b,L,R,U){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&U===wr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,v.matrixWorld);let X=t.update(v),q=v.material;if(Array.isArray(q)){let k=X.groups;for(let N=0,J=k.length;N<J;N++){let V=k[N],W=q[V.materialIndex];if(W&&W.visible){let Z=y(v,W,L,U);v.onBeforeShadow(i,v,m,b,X,Z,V),i.renderBufferDirect(b,null,X,Z,v,V),v.onAfterShadow(i,v,m,b,X,Z,V)}}}else if(q.visible){let k=y(v,q,L,U);v.onBeforeShadow(i,v,m,b,X,k,null),i.renderBufferDirect(b,null,X,k,v,null),v.onAfterShadow(i,v,m,b,X,k,null)}}let O=v.children;for(let X=0,q=O.length;X<q;X++)M(O[X],m,b,L,R,U)}function T(v){v.target.removeEventListener("dispose",T);for(let b in h){let L=h[b],R=v.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function G1(i,t){function e(){let F=!1,pt=new Ge,Pt=null,kt=new Ge(0,0,0,0);return{setMask:function(Yt){Pt!==Yt&&!F&&(i.colorMask(Yt,Yt,Yt,Yt),Pt=Yt)},setLocked:function(Yt){F=Yt},setClear:function(Yt,Kt,fe,Dt,se){se===!0&&(Yt*=Dt,Kt*=Dt,fe*=Dt),pt.set(Yt,Kt,fe,Dt),kt.equals(pt)===!1&&(i.clearColor(Yt,Kt,fe,Dt),kt.copy(pt))},reset:function(){F=!1,Pt=null,kt.set(-1,0,0,0)}}}function n(){let F=!1,pt=!1,Pt=null,kt=null,Yt=null;return{setReversed:function(Kt){if(pt!==Kt){let fe=t.get("EXT_clip_control");Kt?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),pt=Kt;let Dt=Yt;Yt=null,this.setClear(Dt)}},getReversed:function(){return pt},setTest:function(Kt){Kt?ct(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(Kt){Pt!==Kt&&!F&&(i.depthMask(Kt),Pt=Kt)},setFunc:function(Kt){if(pt&&(Kt=hf[Kt]),kt!==Kt){switch(Kt){case bo:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=Kt}},setLocked:function(Kt){F=Kt},setClear:function(Kt){Yt!==Kt&&(Yt=Kt,pt&&(Kt=1-Kt),i.clearDepth(Kt))},reset:function(){F=!1,Pt=null,kt=null,Yt=null,pt=!1}}}function s(){let F=!1,pt=null,Pt=null,kt=null,Yt=null,Kt=null,fe=null,Dt=null,se=null;return{setTest:function(re){F||(re?ct(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(re){pt!==re&&!F&&(i.stencilMask(re),pt=re)},setFunc:function(re,jt,Ee){(Pt!==re||kt!==jt||Yt!==Ee)&&(i.stencilFunc(re,jt,Ee),Pt=re,kt=jt,Yt=Ee)},setOp:function(re,jt,Ee){(Kt!==re||fe!==jt||Dt!==Ee)&&(i.stencilOp(re,jt,Ee),Kt=re,fe=jt,Dt=Ee)},setLocked:function(re){F=re},setClear:function(re){se!==re&&(i.clearStencil(re),se=re)},reset:function(){F=!1,pt=null,Pt=null,kt=null,Yt=null,Kt=null,fe=null,Dt=null,se=null}}}let r=new e,a=new n,l=new s,o={},h=new WeakMap,c={},d={},f={},g=new WeakMap,u=[],S=null,_=!1,p=null,x=null,y=null,M=null,T=null,v=null,m=null,b=new ce(0,0,0),L=0,R=!1,U=null,G=null,O=null,X=null,q=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,J=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=J>=2);let W=null,Z={},j=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),H=new Ge().fromArray(j),ut=new Ge().fromArray(dt);function St(F,pt,Pt,kt){let Yt=new Uint8Array(4),Kt=i.createTexture();i.bindTexture(F,Kt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<Pt;fe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,Yt):i.texImage2D(pt+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Yt);return Kt}let vt={};vt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ct(i.DEPTH_TEST),a.setFunc(lr),le(!1),Me(zc),ct(i.CULL_FACE),Jt(Us);function ct(F){c[F]!==!0&&(i.enable(F),c[F]=!0)}function Xt(F){c[F]!==!1&&(i.disable(F),c[F]=!1)}function et(F,pt){return F===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===pt&&f[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),f[i.DRAW_FRAMEBUFFER]=pt,f[i.READ_FRAMEBUFFER]=pt,!0):f[F]===pt?!1:(i.bindFramebuffer(F,pt),f[F]=pt,!0)}function z(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),f[F]||null}function at(F,pt){let Pt=u,kt=!1;if(F){Pt=g.get(pt),Pt===void 0&&(Pt=[],g.set(pt,Pt));let Yt=F.textures;if(Pt.length!==Yt.length||Pt[0]!==i.COLOR_ATTACHMENT0){for(let Kt=0,fe=Yt.length;Kt<fe;Kt++)Pt[Kt]=i.COLOR_ATTACHMENT0+Kt;Pt.length=Yt.length,kt=!0}}else Pt[0]!==i.BACK&&(Pt[0]=i.BACK,kt=!0);kt&&i.drawBuffers(Pt)}function xt(F){return S!==F?(i.useProgram(F),S=F,!0):!1}let yt={[Fs]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Lu]:i.FUNC_REVERSE_SUBTRACT};yt[Du]=i.MIN,yt[Nu]=i.MAX;let qt={[Uu]:i.ZERO,[Fu]:i.ONE,[Ou]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[Hu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[zu]:i.DST_ALPHA,[Bu]:i.ONE_MINUS_SRC_COLOR,[Hc]:i.ONE_MINUS_SRC_ALPHA,[Vu]:i.ONE_MINUS_DST_COLOR,[ku]:i.ONE_MINUS_DST_ALPHA,[Wu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(F,pt,Pt,kt,Yt,Kt,fe,Dt,se,re){if(F===Us){_===!0&&(Xt(i.BLEND),_=!1);return}if(_===!1&&(ct(i.BLEND),_=!0),F!==Iu){if(F!==p||re!==R){if((x!==Fs||T!==Fs)&&(i.blendEquation(i.FUNC_ADD),x=Fs,T=Fs),re)switch(F){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xe("WebGLState: Invalid blending: ",F);break}else switch(F){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kc:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",F);break}y=null,M=null,v=null,m=null,b.set(0,0,0),L=0,p=F,R=re}return}Yt=Yt||pt,Kt=Kt||Pt,fe=fe||kt,(pt!==x||Yt!==T)&&(i.blendEquationSeparate(yt[pt],yt[Yt]),x=pt,T=Yt),(Pt!==y||kt!==M||Kt!==v||fe!==m)&&(i.blendFuncSeparate(qt[Pt],qt[kt],qt[Kt],qt[fe]),y=Pt,M=kt,v=Kt,m=fe),(Dt.equals(b)===!1||se!==L)&&(i.blendColor(Dt.r,Dt.g,Dt.b,se),b.copy(Dt),L=se),p=F,R=!1}function ue(F,pt){F.side===Ye?Xt(i.CULL_FACE):ct(i.CULL_FACE);let Pt=F.side===on;pt&&(Pt=!Pt),le(Pt),F.blending===Er&&F.transparent===!1?Jt(Us):Jt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let kt=F.stencilWrite;l.setTest(kt),kt&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),me(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(F){U!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),U=F)}function Me(F){F!==Au?(ct(i.CULL_FACE),F!==G&&(F===zc?i.cullFace(i.BACK):F===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),G=F}function be(F){F!==O&&(N&&i.lineWidth(F),O=F)}function me(F,pt,Pt){F?(ct(i.POLYGON_OFFSET_FILL),(X!==pt||q!==Pt)&&(X=pt,q=Pt,a.getReversed()&&(pt=-pt,Pt=-Pt),i.polygonOffset(pt,Pt))):Xt(i.POLYGON_OFFSET_FILL)}function we(F){F?ct(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function wt(F){F===void 0&&(F=i.TEXTURE0+k-1),W!==F&&(i.activeTexture(F),W=F)}function P(F,pt,Pt){Pt===void 0&&(W===null?Pt=i.TEXTURE0+k-1:Pt=W);let kt=Z[Pt];kt===void 0&&(kt={type:void 0,texture:void 0},Z[Pt]=kt),(kt.type!==F||kt.texture!==pt)&&(W!==Pt&&(i.activeTexture(Pt),W=Pt),i.bindTexture(F,pt||vt[F]),kt.type=F,kt.texture=pt)}function Vt(){let F=Z[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(F){xe("WebGLState:",F)}}function Ft(){try{i.compressedTexImage3D(...arguments)}catch(F){xe("WebGLState:",F)}}function mt(){try{i.texSubImage2D(...arguments)}catch(F){xe("WebGLState:",F)}}function ie(){try{i.texSubImage3D(...arguments)}catch(F){xe("WebGLState:",F)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){xe("WebGLState:",F)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){xe("WebGLState:",F)}}function C(){try{i.texStorage2D(...arguments)}catch(F){xe("WebGLState:",F)}}function w(){try{i.texStorage3D(...arguments)}catch(F){xe("WebGLState:",F)}}function Q(){try{i.texImage2D(...arguments)}catch(F){xe("WebGLState:",F)}}function Et(){try{i.texImage3D(...arguments)}catch(F){xe("WebGLState:",F)}}function Mt(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function Nt(F,pt){d[F]!==pt&&(i.pixelStorei(F,pt),d[F]=pt)}function Tt(F){H.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),H.copy(F))}function lt(F){ut.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ut.copy(F))}function ot(F,pt){let Pt=h.get(pt);Pt===void 0&&(Pt=new WeakMap,h.set(pt,Pt));let kt=Pt.get(F);kt===void 0&&(kt=i.getUniformBlockIndex(pt,F.name),i.uniformBlockBinding(pt,kt,kt),Pt.set(F,kt))}function Ot(F,pt,Pt){let Yt=h.get(pt).get(F);o[Yt]!==Pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Yt,Pt),o[Yt]=Pt)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},d={},W=null,Z={},f={},o={},g=new WeakMap,u=[],S=null,_=!1,p=null,x=null,y=null,M=null,T=null,v=null,m=null,b=new ce(0,0,0),L=0,R=!1,U=null,G=null,O=null,X=null,q=null,H.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ct,disable:Xt,bindFramebuffer:et,getBoundFramebuffer:z,drawBuffers:at,useProgram:xt,setBlending:Jt,setMaterial:ue,setFlipSided:le,setCullFace:Me,setLineWidth:be,setPolygonOffset:me,setScissorTest:we,activeTexture:wt,bindTexture:P,unbindTexture:Vt,compressedTexImage2D:It,compressedTexImage3D:Ft,texImage2D:Q,texImage3D:Et,pixelStorei:Nt,getParameter:Mt,updateUBOMapping:ot,uniformBlockBinding:Ot,texStorage2D:C,texStorage3D:w,texSubImage2D:mt,texSubImage3D:ie,compressedTexSubImage2D:bt,compressedTexSubImage3D:Lt,scissor:Tt,viewport:lt,reset:zt}}function V1(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new $t,c=new WeakMap,d=new Set,f,g=new WeakMap,u=new Set,S=new FinalizationRegistry(C=>u.delete(C)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,w){return _?new OffscreenCanvas(C,w):ea("canvas")}function x(C,w,Q){let Et=1,Mt=Lt(C);if((Mt.width>Q||Mt.height>Q)&&(Et=Q/Math.max(Mt.width,Mt.height)),Et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Nt=Math.floor(Et*Mt.width),Tt=Math.floor(Et*Mt.height);f===void 0&&(f=p(Nt,Tt));let lt=w?p(Nt,Tt):f;return lt.width=Nt,lt.height=Tt,lt.getContext("2d").drawImage(C,0,0,Nt,Tt),ye("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+Nt+"x"+Tt+")."),lt}else return"data"in C&&ye("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),C;return C}function y(C){return C.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,w,Q,Et,Mt,Nt=!1){if(C!==null){if(i[C]!==void 0)return i[C];ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Tt;Et&&(Tt=t.get("EXT_texture_norm16"),Tt||ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=w;if(w===i.RED&&(Q===i.FLOAT&&(lt=i.R32F),Q===i.HALF_FLOAT&&(lt=i.R16F),Q===i.UNSIGNED_BYTE&&(lt=i.R8),Q===i.UNSIGNED_SHORT&&Tt&&(lt=Tt.R16_EXT),Q===i.SHORT&&Tt&&(lt=Tt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.R8UI),Q===i.UNSIGNED_SHORT&&(lt=i.R16UI),Q===i.UNSIGNED_INT&&(lt=i.R32UI),Q===i.BYTE&&(lt=i.R8I),Q===i.SHORT&&(lt=i.R16I),Q===i.INT&&(lt=i.R32I)),w===i.RG&&(Q===i.FLOAT&&(lt=i.RG32F),Q===i.HALF_FLOAT&&(lt=i.RG16F),Q===i.UNSIGNED_BYTE&&(lt=i.RG8),Q===i.UNSIGNED_SHORT&&Tt&&(lt=Tt.RG16_EXT),Q===i.SHORT&&Tt&&(lt=Tt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RG16UI),Q===i.UNSIGNED_INT&&(lt=i.RG32UI),Q===i.BYTE&&(lt=i.RG8I),Q===i.SHORT&&(lt=i.RG16I),Q===i.INT&&(lt=i.RG32I)),w===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),Q===i.UNSIGNED_INT&&(lt=i.RGB32UI),Q===i.BYTE&&(lt=i.RGB8I),Q===i.SHORT&&(lt=i.RGB16I),Q===i.INT&&(lt=i.RGB32I)),w===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),Q===i.UNSIGNED_INT&&(lt=i.RGBA32UI),Q===i.BYTE&&(lt=i.RGBA8I),Q===i.SHORT&&(lt=i.RGBA16I),Q===i.INT&&(lt=i.RGBA32I)),w===i.RGB&&(Q===i.UNSIGNED_SHORT&&Tt&&(lt=Tt.RGB16_EXT),Q===i.SHORT&&Tt&&(lt=Tt.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),w===i.RGBA){let ot=Nt?ta:Le.getTransfer(Mt);Q===i.FLOAT&&(lt=i.RGBA32F),Q===i.HALF_FLOAT&&(lt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(lt=ot===Oe?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Tt&&(lt=Tt.RGBA16_EXT),Q===i.SHORT&&Tt&&(lt=Tt.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function m(C,w){let Q;return C?w===null||w===oi||w===Bs?Q=i.DEPTH24_STENCIL8:w===Tn?Q=i.DEPTH32F_STENCIL8:w===Tr&&(Q=i.DEPTH24_STENCIL8,ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===oi||w===Bs?Q=i.DEPTH_COMPONENT24:w===Tn?Q=i.DEPTH_COMPONENT32F:w===Tr&&(Q=i.DEPTH_COMPONENT16),Q}function b(C,w){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==qe&&C.minFilter!==wn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function L(C){let w=new WeakRef(C);n.get(C).__ref=w,u.add(w),S.register(C,w,w)}function R(C){let w=n.get(C).__ref;w!==void 0&&(u.delete(w),S.unregister(w))}function U(C){O(C.target)}function G(C){X(C.target)}function O(C){C.removeEventListener("dispose",U),R(C),k(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&d.delete(C)}function X(C){C.removeEventListener("dispose",G),R(C),J(C)}function q(){for(let C of u){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?X(w):O(w))}u.clear(),d.clear()}function k(C){let w=n.get(C);if(w.__webglInit===void 0)return;let Q=C.source,Et=g.get(Q);if(Et){let Mt=Et[w.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&N(C),Object.keys(Et).length===0&&g.delete(Q)}n.remove(C)}function N(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let Q=C.source,Et=g.get(Q);delete Et[w.__cacheKey],a.memory.textures--}function J(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Q=C.depthTexture;if(Q&&Q.renderTarget===C&&O(Q),C.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(w.__webglFramebuffer[Mt]))for(let Nt=0;Nt<w.__webglFramebuffer[Mt].length;Nt++)i.deleteFramebuffer(w.__webglFramebuffer[Mt][Nt]);else i.deleteFramebuffer(w.__webglFramebuffer[Mt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Mt])}else{if(Array.isArray(w.__webglFramebuffer))for(let Mt=0;Mt<w.__webglFramebuffer.length;Mt++)i.deleteFramebuffer(w.__webglFramebuffer[Mt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Mt=0;Mt<w.__webglColorRenderbuffer.length;Mt++)w.__webglColorRenderbuffer[Mt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Mt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Et=C.textures;for(let Mt=0,Nt=Et.length;Mt<Nt;Mt++){let Tt=n.get(Et[Mt]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(Et[Mt])}n.remove(C)}let V=0;function W(){V=0}function Z(){return V}function j(C){V=C}function dt(){let C=V;return C>=s.maxTextures&&ye("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function H(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function ut(C,w){let Q=n.get(C);if(C.isVideoTexture&&ie(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Q.__version!==C.version){let Et=C.image;if(Et===null)ye("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Jt(Q,C,w);return}}else C.isExternalTexture&&(Q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+w)}function St(C,w){let Q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){Jt(Q,C,w);return}else C.isExternalTexture&&(Q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+w)}function vt(C,w){let Q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){Jt(Q,C,w);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+w)}function ct(C,w){let Q=n.get(C);if(C.version>0&&Q.__version!==C.version){ue(Q,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+w)}let Xt={[zi]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},et={[qe]:i.NEAREST,[il]:i.NEAREST_MIPMAP_NEAREST,[Kc]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Ju]:i.LINEAR_MIPMAP_NEAREST,[Os]:i.LINEAR_MIPMAP_LINEAR},z={[tf]:i.NEVER,[ah]:i.ALWAYS,[ef]:i.LESS,[sh]:i.LEQUAL,[nf]:i.EQUAL,[rh]:i.GEQUAL,[sf]:i.GREATER,[rf]:i.NOTEQUAL};function at(C,w){let Q=w.magFilter,Et=w.minFilter;if(w.type===Tn&&w.format!==yi&&w.format!==Ai&&t.has("OES_texture_float_linear")===!1&&((Q!==qe||Et!==qe&&Et!==il)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=qe,Et=Et!==qe&&Et!==wn&&w.mipmaps.length>0?il:qe),i.texParameteri(C,i.TEXTURE_WRAP_S,Xt[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Xt[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Xt[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,et[Q]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,et[Et]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,z[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qe||w.minFilter!==Kc&&w.minFilter!==Os||w.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function xt(C,w){let Q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",U),L(w));let Et=w.source,Mt=g.get(Et);Mt===void 0&&(Mt={},g.set(Et,Mt));let Nt=H(w);if(Nt!==C.__cacheKey){Mt[Nt]===void 0&&(Mt[Nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),Mt[Nt].usedTimes++;let Tt=Mt[C.__cacheKey];Tt!==void 0&&(Mt[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&N(w)),C.__cacheKey=Nt,C.__webglTexture=Mt[Nt].texture}return Q}function yt(C,w,Q){return Math.floor(Math.floor(C/Q)/w)}function qt(C,w,Q,Et){let Nt=C.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Q,Et,w.data);else{Nt.sort((zt,F)=>zt.start-F.start);let Tt=0;for(let zt=1;zt<Nt.length;zt++){let F=Nt[Tt],pt=Nt[zt],Pt=F.start+F.count,kt=yt(pt.start,w.width,4),Yt=yt(F.start,w.width,4);pt.start<=Pt+1&&kt===Yt&&yt(pt.start+pt.count-1,w.width,4)===kt?F.count=Math.max(F.count,pt.start+pt.count-F.start):(++Tt,Nt[Tt]=pt)}Nt.length=Tt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),Ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let zt=0,F=Nt.length;zt<F;zt++){let pt=Nt[zt],Pt=Math.floor(pt.start/4),kt=Math.ceil(pt.count/4),Yt=Pt%w.width,Kt=Math.floor(Pt/w.width),fe=kt,Dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(i.TEXTURE_2D,0,Yt,Kt,fe,Dt,Q,Et,w.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function Jt(C,w,Q){let Et=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Et=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Et=i.TEXTURE_3D);let Mt=xt(C,w),Nt=w.source;e.bindTexture(Et,C.__webglTexture,i.TEXTURE0+Q);let Tt=n.get(Nt);if(Nt.version!==Tt.__version||Mt===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Dt=Le.getPrimaries(Le.workingColorSpace),se=w.colorSpace===Xi?null:Le.getPrimaries(w.colorSpace),re=w.colorSpace===Xi||Dt===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ot=x(w.image,!1,s.maxTextureSize);ot=bt(w,ot);let Ot=r.convert(w.format,w.colorSpace),zt=r.convert(w.type),F=v(w.internalFormat,Ot,zt,w.normalized,w.colorSpace,w.isVideoTexture);at(Et,w);let pt,Pt=w.mipmaps,kt=w.isVideoTexture!==!0,Yt=Tt.__version===void 0||Mt===!0,Kt=Nt.dataReady,fe=b(w,ot);if(w.isDepthTexture)F=m(w.format===Ai,w.type),Yt&&(kt?e.texStorage2D(i.TEXTURE_2D,1,F,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,F,ot.width,ot.height,0,Ot,zt,null));else if(w.isDataTexture)if(Pt.length>0){kt&&Yt&&e.texStorage2D(i.TEXTURE_2D,fe,F,Pt[0].width,Pt[0].height);for(let Dt=0,se=Pt.length;Dt<se;Dt++)pt=Pt[Dt],kt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,pt.width,pt.height,Ot,zt,pt.data):e.texImage2D(i.TEXTURE_2D,Dt,F,pt.width,pt.height,0,Ot,zt,pt.data);w.generateMipmaps=!1}else kt?(Yt&&e.texStorage2D(i.TEXTURE_2D,fe,F,ot.width,ot.height),Kt&&qt(w,ot,Ot,zt)):e.texImage2D(i.TEXTURE_2D,0,F,ot.width,ot.height,0,Ot,zt,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){kt&&Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,F,Pt[0].width,Pt[0].height,ot.depth);for(let Dt=0,se=Pt.length;Dt<se;Dt++)if(pt=Pt[Dt],w.format!==ci)if(Ot!==null)if(kt){if(Kt)if(w.layerUpdates.size>0){let re=mh(pt.width,pt.height,w.format,w.type);for(let jt of w.layerUpdates){let Ee=pt.data.subarray(jt*re/pt.data.BYTES_PER_ELEMENT,(jt+1)*re/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,jt,pt.width,pt.height,1,Ot,Ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,pt.width,pt.height,ot.depth,Ot,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Dt,F,pt.width,pt.height,ot.depth,0,pt.data,0,0);else ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?Kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,pt.width,pt.height,ot.depth,Ot,zt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Dt,F,pt.width,pt.height,ot.depth,0,Ot,zt,pt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{kt&&Yt&&e.texStorage2D(i.TEXTURE_2D,fe,F,Pt[0].width,Pt[0].height);for(let Dt=0,se=Pt.length;Dt<se;Dt++)pt=Pt[Dt],w.format!==ci?Ot!==null?kt?Kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Dt,0,0,pt.width,pt.height,Ot,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Dt,F,pt.width,pt.height,0,pt.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,pt.width,pt.height,Ot,zt,pt.data):e.texImage2D(i.TEXTURE_2D,Dt,F,pt.width,pt.height,0,Ot,zt,pt.data)}else if(w.isDataArrayTexture)if(kt){if(Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,fe,F,ot.width,ot.height,ot.depth),Kt)if(w.layerUpdates.size>0){let Dt=mh(ot.width,ot.height,w.format,w.type);for(let se of w.layerUpdates){let re=ot.data.subarray(se*Dt/ot.data.BYTES_PER_ELEMENT,(se+1)*Dt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ot.width,ot.height,1,Ot,zt,re)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Ot,zt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ot.width,ot.height,ot.depth,0,Ot,zt,ot.data);else if(w.isData3DTexture)kt?(Yt&&e.texStorage3D(i.TEXTURE_3D,fe,F,ot.width,ot.height,ot.depth),Kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Ot,zt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,F,ot.width,ot.height,ot.depth,0,Ot,zt,ot.data);else if(w.isFramebufferTexture){if(Yt)if(kt)e.texStorage2D(i.TEXTURE_2D,fe,F,ot.width,ot.height);else{let Dt=ot.width,se=ot.height;for(let re=0;re<fe;re++)e.texImage2D(i.TEXTURE_2D,re,F,Dt,se,0,Ot,zt,null),Dt>>=1,se>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Dt=i.canvas;if(Dt.getAttribute("content")!=="drawable"&&Dt.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==Dt){Dt.appendChild(ot),d.add(w),Dt.onpaint=Ee=>{let ke=Ee.changedElements;for(let un of d)ke.includes(un.image)&&(un.needsUpdate=!0)},Dt.requestPaint();return}let se;try{se=Dt.getElementImageDefaultSize(ot)}catch(Ee){if(Ee.name!=="InvalidStateError")throw Ee;Dt.requestPaint();return}let re=Math.ceil(se.width),jt=Math.ceil(se.height);if(re===0||jt===0)return;(Yt||C.__width!==re||C.__height!==jt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,re,jt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=re,C.__height=jt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:re,height:jt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(kt&&Yt){let Dt=Lt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,fe,F,Dt.width,Dt.height)}for(let Dt=0,se=Pt.length;Dt<se;Dt++)pt=Pt[Dt],kt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,Ot,zt,pt):e.texImage2D(i.TEXTURE_2D,Dt,F,Ot,zt,pt);w.generateMipmaps=!1}else if(kt){if(Yt){let Dt=Lt(ot);e.texStorage2D(i.TEXTURE_2D,fe,F,Dt.width,Dt.height)}Kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,zt,ot)}else e.texImage2D(i.TEXTURE_2D,0,F,Ot,zt,ot);y(w)&&w.mipmapsAutoUpdate===!0&&M(Et),Tt.__version=Nt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ue(C,w,Q){if(w.image.length!==6)return;let Et=xt(C,w),Mt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Q);let Nt=n.get(Mt);if(Mt.version!==Nt.__version||Et===!0){e.activeTexture(i.TEXTURE0+Q);let Tt=Le.getPrimaries(Le.workingColorSpace),lt=w.colorSpace===Xi?null:Le.getPrimaries(w.colorSpace),ot=w.colorSpace===Xi||Tt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Ot=w.isCompressedTexture||w.image[0].isCompressedTexture,zt=w.image[0]&&w.image[0].isDataTexture,F=[];for(let jt=0;jt<6;jt++)!Ot&&!zt?F[jt]=x(w.image[jt],!0,s.maxCubemapSize):F[jt]=zt?w.image[jt].image:w.image[jt],F[jt]=bt(w,F[jt]);let pt=F[0],Pt=r.convert(w.format,w.colorSpace),kt=r.convert(w.type),Yt=v(w.internalFormat,Pt,kt,w.normalized,w.colorSpace),Kt=w.isVideoTexture!==!0,fe=Nt.__version===void 0||Et===!0,Dt=Mt.dataReady,se=b(w,pt);at(i.TEXTURE_CUBE_MAP,w);let re;if(w.isDepthTexture){if(Yt=m(w.format===Ai,w.type),fe)if(Kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Yt,pt.width,pt.height);else for(let jt=0;jt<6;jt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Yt,pt.width,pt.height,0,Pt,kt,null)}else if(Ot){Kt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Yt,pt.width,pt.height);for(let jt=0;jt<6;jt++){re=F[jt].mipmaps;for(let Ee=0;Ee<re.length;Ee++){let ke=re[Ee];w.format!==ci?Pt!==null?Kt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee,0,0,ke.width,ke.height,Pt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee,Yt,ke.width,ke.height,0,ke.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee,0,0,ke.width,ke.height,Pt,kt,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee,Yt,ke.width,ke.height,0,Pt,kt,ke.data)}}}else{if(re=w.mipmaps,Kt&&fe){re.length>0&&se++;let jt=Lt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Yt,jt.width,jt.height)}for(let jt=0;jt<6;jt++)if(zt){Kt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,F[jt].width,F[jt].height,Pt,kt,F[jt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Yt,F[jt].width,F[jt].height,0,Pt,kt,F[jt].data);for(let Ee=0;Ee<re.length;Ee++){let un=re[Ee].image[jt].image;Kt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee+1,0,0,un.width,un.height,Pt,kt,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee+1,Yt,un.width,un.height,0,Pt,kt,un.data)}}else{Kt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,Pt,kt,F[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Yt,Pt,kt,F[jt]);for(let Ee=0;Ee<re.length;Ee++){let ke=re[Ee];Kt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee+1,0,0,Pt,kt,ke.image[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ee+1,Yt,Pt,kt,ke.image[jt])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Nt.__version=Mt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function le(C,w,Q,Et,Mt,Nt){let Tt=r.convert(Q.format,Q.colorSpace),lt=r.convert(Q.type),ot=v(Q.internalFormat,Tt,lt,Q.normalized,Q.colorSpace),Ot=n.get(w),zt=n.get(Q);if(zt.__renderTarget=w,!Ot.__hasExternalTextures){let F=Math.max(1,w.width>>Nt),pt=Math.max(1,w.height>>Nt);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,Nt,ot,F,pt,w.depth,0,Tt,lt,null):e.texImage2D(Mt,Nt,ot,F,pt,0,Tt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),mt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,Mt,zt.__webglTexture,0,Ft(w)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Et,Mt,zt.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(C,w,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let Et=w.depthTexture,Mt=Et&&Et.isDepthTexture?Et.type:null,Nt=m(w.stencilBuffer,Mt),Tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(w),Nt,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(w),Nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,C)}else{let Et=w.textures;for(let Mt=0;Mt<Et.length;Mt++){let Nt=Et[Mt],Tt=r.convert(Nt.format,Nt.colorSpace),lt=r.convert(Nt.type),ot=v(Nt.internalFormat,Tt,lt,Nt.normalized,Nt.colorSpace);mt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(w),ot,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(w),ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ot,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(C,w,Q){let Et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Mt=n.get(w.depthTexture);Mt.__renderTarget=w;let Nt=Et?w.depthTexture.image[0]:w.depthTexture.image;(!Mt.__webglTexture||Nt.width!==w.width||Nt.height!==w.height)&&(Nt.width=w.width,Nt.height=w.height,w.depthTexture.needsUpdate=!0),Et?ct(w.depthTexture,0):ut(w.depthTexture,0);let Tt=Mt.__webglTexture,lt=Ft(w),ot=Et?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Ot=w.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===yi)mt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,ot,Tt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,ot,Tt,0);else if(w.depthTexture.format===Ai)mt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,ot,Tt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,ot,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(C){let w=n.get(C),Q=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let Et=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Et){let Mt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Et.removeEventListener("dispose",Mt)};Et.addEventListener("dispose",Mt),w.__depthDisposeCallback=Mt}w.__boundDepthTexture=Et}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let Et=0;Et<6;Et++)be(w.__webglFramebuffer[Et],C,Et);else C.texture.mipmaps.length>0?be(w.__webglFramebuffer[0],C,0):be(w.__webglFramebuffer,C,0);else if(Q){w.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Et]),w.__webglDepthbuffer[Et]===void 0)w.__webglDepthbuffer[Et]=i.createRenderbuffer(),Me(w.__webglDepthbuffer[Et],C,!1);else{let Mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=w.__webglDepthbuffer[Et];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,Nt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Me(w.__webglDepthbuffer,C,!1);else{let Mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function we(C,w,Q){let Et=n.get(C);w!==void 0&&le(Et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&me(C)}function wt(C){let w=C.texture,Q=n.get(C),Et=n.get(w);C.addEventListener("dispose",G),L(C);let Mt=C.textures,Nt=C.isWebGLCubeRenderTarget===!0,Tt=Mt.length>1;if(Tt||(Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture()),Et.__version=w.version,a.memory.textures++),Nt){Q.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(w.mipmaps.length>0){Q.__webglFramebuffer[lt]=[];for(let ot=0;ot<w.mipmaps.length;ot++)Q.__webglFramebuffer[lt][ot]=i.createFramebuffer()}else Q.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let lt=0;lt<w.mipmaps.length;lt++)Q.__webglFramebuffer[lt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let lt=0,ot=Mt.length;lt<ot;lt++){let Ot=n.get(Mt[lt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&mt(C)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let lt=0;lt<Mt.length;lt++){let ot=Mt[lt];Q.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[lt]);let Ot=r.convert(ot.format,ot.colorSpace),zt=r.convert(ot.type),F=v(ot.internalFormat,Ot,zt,ot.normalized,ot.colorSpace,C.isXRRenderTarget===!0),pt=Ft(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,F,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(Q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture),at(i.TEXTURE_CUBE_MAP,w);for(let lt=0;lt<6;lt++)if(w.mipmaps.length>0)for(let ot=0;ot<w.mipmaps.length;ot++)le(Q.__webglFramebuffer[lt][ot],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ot);else le(Q.__webglFramebuffer[lt],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);y(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let lt=0,ot=Mt.length;lt<ot;lt++){let Ot=Mt[lt],zt=n.get(Ot),F=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,zt.__webglTexture),at(F,Ot),le(Q.__webglFramebuffer,C,Ot,i.COLOR_ATTACHMENT0+lt,F,0),y(Ot)&&M(F)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Et.__webglTexture),at(lt,w),w.mipmaps.length>0)for(let ot=0;ot<w.mipmaps.length;ot++)le(Q.__webglFramebuffer[ot],C,w,i.COLOR_ATTACHMENT0,lt,ot);else le(Q.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,lt,0);y(w)?M(lt):w.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&me(C)}function P(C){let w=C.textures;for(let Q=0,Et=w.length;Q<Et;Q++){let Mt=w[Q];if(y(Mt)&&Mt.mipmapsAutoUpdate===!0){let Nt=T(C),Tt=n.get(Mt).__webglTexture;e.bindTexture(Nt,Tt),M(Nt),e.unbindTexture()}}}let Vt=[];function It(C){if(C.samples>0){if(mt(C)===!1){let w=C.textures,Q=C.width,Et=C.height,Mt=i.COLOR_BUFFER_BIT,Nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(C),lt=w.length>1;if(lt)for(let Ot=0;Ot<w.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ot=0;Ot<w.length;Ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ot]);let zt=n.get(w[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,Q,Et,0,0,Q,Et,Mt,i.NEAREST),o===!0&&(Vt.length=0,Vt.push(i.COLOR_ATTACHMENT0+Ot),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Vt.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Ot=0;Ot<w.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ot]);let zt=n.get(w[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ft(C){return Math.min(s.maxSamples,C.samples)}function mt(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ie(C){let w=a.render.frame;c.get(C)!==w&&(c.set(C,w),C.update())}function bt(C,w){let Q=C.colorSpace,Et=C.format,Mt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Q!==Qr&&Q!==Xi&&(Le.getTransfer(Q)===Oe?(Et!==ci||Mt!==Ln)&&ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",Q)),w}function Lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=dt,this.resetTextureUnits=W,this.getTextureUnits=Z,this.setTextureUnits=j,this.setTexture2D=ut,this.setTexture2DArray=St,this.setTexture3D=vt,this.setTextureCube=ct,this.rebindTextures=we,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=le,this.useMultisampledRTT=mt,this.dispose=q}function H1(i,t){function e(n,s=Xi){let r,a=Le.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return i.BYTE;if(n===Qc)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===ci)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Ia||n===Pa||n===La||n===Da)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===_l||n===xl||n===yl||n===Na||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_l)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===Fl||n===Ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ul)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===zl||n===Ua||n===kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var W1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new la(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ei({vertexShader:W1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,h=null,c=null,d=null,f=null,g=null,u=null,S=typeof XRWebGLBinding<"u",_=new Eh,p={},x=e.getContextAttributes(),y=null,M=null,T=[],v=[],m=new $t,b=null,L=null,R=new bn;R.viewport=new Ge;let U=new bn;U.viewport=new Ge;let G=[R,U],O=new el,X=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ut=T[H];return ut===void 0&&(ut=new pr,T[H]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(H){let ut=T[H];return ut===void 0&&(ut=new pr,T[H]=ut),ut.getGripSpace()},this.getHand=function(H){let ut=T[H];return ut===void 0&&(ut=new pr,T[H]=ut),ut.getHandSpace()};function k(H){let ut=v.indexOf(H.inputSource);if(ut===-1)return;let St=T[ut];St!==void 0&&(St.update(H.inputSource,H.frame,h||a),St.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",J);for(let H=0;H<T.length;H++){let ut=v[H];ut!==null&&(v[H]=null,T[H].disconnect(ut))}X=null,q=null,_.reset();for(let H in p)delete p[H];if(t.setRenderTarget(y),g=null,f=null,d=null,s=null,M=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),L!==null){let H=L.camera;H.fov=L.fov,H.zoom=L.zoom,H.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){l=H,n.isPresenting===!0&&ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(H){h=H},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",N),s.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,vt=null,ct=null;x.depth&&(ct=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=x.stencil?Ai:yi,vt=x.stencil?Bs:oi);let Xt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Hn(f.textureWidth,f.textureHeight,{format:ci,type:Ln,depthTexture:new Vi(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Hn(g.framebufferWidth,g.framebufferHeight,{format:ci,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),h=null,a=await s.requestReferenceSpace(l),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(H){for(let ut=0;ut<H.removed.length;ut++){let St=H.removed[ut],vt=v.indexOf(St);vt>=0&&(v[vt]=null,T[vt].disconnect(St))}for(let ut=0;ut<H.added.length;ut++){let St=H.added[ut],vt=v.indexOf(St);if(vt===-1){for(let Xt=0;Xt<T.length;Xt++)if(Xt>=v.length){v.push(St),vt=Xt;break}else if(v[Xt]===null){v[Xt]=St,vt=Xt;break}if(vt===-1)break}let ct=T[vt];ct&&ct.connect(St)}}function V(H,ut){ut===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ut.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ut=H.near,St=H.far;_.texture!==null&&(_.depthNear>0&&(ut=_.depthNear),_.depthFar>0&&(St=_.depthFar)),O.near=U.near=R.near=ut,O.far=U.far=R.far=St,(X!==O.near||q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),X=O.near,q=O.far),O.layers.mask=H.layers.mask|6,R.layers.mask=O.layers.mask&-5,U.layers.mask=O.layers.mask&-3;let vt=H.parent,ct=O.cameras;V(O,vt);for(let Xt=0;Xt<ct.length;Xt++)V(ct[Xt],vt);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&H.isPerspectiveCamera&&(L={camera:H,fov:H.fov,zoom:H.zoom}),W(H,O,vt)};function W(H,ut,St){St===null?H.matrix.copy(ut.matrixWorld):(H.matrix.copy(St.matrixWorld),H.matrix.invert(),H.matrix.multiply(ut.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ut.projectionMatrix),H.projectionMatrixInverse.copy(ut.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ur*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&g===null))return o},this.setFoveation=function(H){o=H,f!==null&&(f.fixedFoveation=H),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=H)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(O)},this.getCameraTexture=function(H){return p[H]};let Z=null;function j(H,ut){if(c=ut.getViewerPose(h||a),u=ut,c!==null){let St=c.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let vt=!1;St.length!==O.cameras.length&&(O.cameras.length=0,vt=!0);for(let z=0;z<St.length;z++){let at=St[z],xt=null;if(g!==null)xt=g.getViewport(at);else{let qt=d.getViewSubImage(f,at);xt=qt.viewport,z===0&&(t.setRenderTargetTextures(M,qt.colorTexture,qt.depthStencilTexture),t.setRenderTarget(M))}let yt=G[z];yt===void 0&&(yt=new bn,yt.layers.enable(z),yt.viewport=new Ge,G[z]=yt),yt.matrix.fromArray(at.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(at.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(xt.x,xt.y,xt.width,xt.height),z===0&&(O.matrix.copy(yt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),vt===!0&&O.cameras.push(yt)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let z=d.getDepthInformation(St[0]);z&&z.isValid&&z.texture&&_.init(z,s.renderState)}if(ct&&ct.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let z=0;z<St.length;z++){let at=St[z].camera;if(at){let xt=p[at];xt||(xt=new la,p[at]=xt);let yt=d.getCameraImage(at);xt.sourceTexture=yt}}}}for(let St=0;St<T.length;St++){let vt=v[St],ct=T[St];vt!==null&&ct!==void 0&&ct.update(vt,ut,h||a)}Z&&Z(H,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),u=null}let dt=new Vf;dt.setAnimationLoop(j),this.setAnimationLoop=function(H){Z=H},this.dispose=function(){}}},q1=new Be,jf=new Se;jf.set(-1,0,0,0,1,0,0,0,1);function Y1(i,t){function e(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,fh(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,x,y,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(_,p):p.isMeshLambertMaterial?(r(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(_,p),d(_,p)):p.isMeshPhongMaterial?(r(_,p),c(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(_,p),f(_,p),p.isMeshPhysicalMaterial&&g(_,p,M)):p.isMeshMatcapMaterial?(r(_,p),u(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),S(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&l(_,p)):p.isPointsMaterial?o(_,p,x,y):p.isSpriteMaterial?h(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,e(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===on&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,e(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===on&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,e(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,e(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let x=t.get(p),y=x.envMap,M=x.envMapRotation;y&&(_.envMap.value=y,_.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(jf),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform))}function l(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function o(_,p,x,y){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*x,_.scale.value=y*.5,p.map&&(_.map.value=p.map,e(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function d(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function g(_,p,x){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=x.texture,_.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,_.specularIntensityMapTransform))}function u(_,p){p.matcap&&(_.matcap.value=p.matcap)}function S(_,p){let x=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(x.matrixWorld),_.nearDistance.value=x.shadow.camera.near,_.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $1(i,t,e,n){let s={},r={};function a(x,y){let M=y.program;n.uniformBlockBinding(x,M,s[x.id])}function l(x,y){let M=s[x.id];M===void 0&&(u(x),M=o(x),s[x.id]=M,x.addEventListener("dispose",_));let T=y.program;n.updateUBOMapping(x,T);let v=t.render.frame;r[x.id]!==v&&(h(x),r[x.id]=v)}function o(x){let y=i.createBuffer(),M=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function h(x){let y=s[x.id],M=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let v=0,m=M.length;v<m;v++){let b=M[v];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)c(b[L],v,L,T);else c(b,v,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(x,y,M,T){if(f(x,y,M,T)===!0){let v=x.__offset,m=x.value;if(Array.isArray(m)){let b=0;for(let L=0;L<m.length;L++){let R=m[L],U=S(R,!0);d(R,x.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function d(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function f(x,y,M,T){let v=x.value,m=y+"_"+M;if(Array.isArray(v)){T[m]===void 0&&(T[m]=[]);let b=T[m],L=!1;for(let R=0;R<v.length;R++)g(v[R],b,R)===!0&&(L=!0);return L}return g(v,T,m)}function g(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{let T=y[M];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function u(x){let y=x.uniforms,M=0,T=16;for(let m=0,b=y.length;m<b;m++){let L=Array.isArray(y[m])?y[m]:[y[m]];for(let R=0,U=L.length;R<U;R++){let G=L[R],O=Array.isArray(G.value)?G.value:[G.value],X=Array.isArray(y[m])||Array.isArray(G.value),q=M;for(let N=0,J=O.length;N<J;N++){let V=O[N],W=S(V,X),Z=M%T,j=Z%W.boundary,dt=Z+j;M+=j,dt!==0&&T-dt<W.storage&&(M+=T-dt),N===0&&(q=M),M+=W.storage}let k=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new k((M-q)/Float32Array.BYTES_PER_ELEMENT),G.__offset=q}}let v=M%T;return v>0&&(M+=T-v),x.__size=M,x.__cache={},this}function S(x,y){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):ye("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(x){let y=x.target;y.removeEventListener("dispose",_),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:l,dispose:p}}var Z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function J1(){return Ri===null&&(Ri=new ra(Z1,16,16,Ms,li),Ri.name="DFG_LUT",Ri.minFilter=wn,Ri.magFilter=wn,Ri.wrapS=_i,Ri.wrapT=_i,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var ql=class{constructor(t={}){let{canvas:e=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:g=Ln}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let S=g,_=new Set([hl,cl,ll]),p=new Set([Ln,oi,Tr,Bs,rl,al]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,m=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,G=null,O=null,X=null,q=null;this._outputColorSpace=rn;let k=0,N=0,J=null,V=-1,W=null,Z=new Ge,j=new Ge,dt=null,H=new ce(0),ut=0,St=e.width,vt=e.height,ct=1,Xt=null,et=null,z=new Ge(0,0,St,vt),at=new Ge(0,0,St,vt),xt=!1,yt=new fs,qt=new Uo,Jt=!1,ue=!1,le=new Be,Me=new Y,be=new Ge,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function wt(){return J===null?ct:1}let P=n;function Vt(E,B){return e.getContext(E,B)}let It,Ft,mt,ie,bt,Lt,C,w,Q,Et,Mt,Nt,Tt,lt,ot,Ot,zt,F,pt,Pt,kt,Yt,Kt;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",jt,!1),P===null){let B="webgl2";if(P=Vt(B,E),P===null)throw Vt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(E){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),xe("WebGLRenderer: "+E.message),E}function fe(){It=new o_(P),It.init(),kt=new H1(P,It),Ft=new Jg(P,It,t,kt),mt=new G1(P,It),Ft.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),O=P.createFramebuffer(),X=P.createFramebuffer(),q=P.createFramebuffer(),ie=new h_(P),bt=new A1,Lt=new V1(P,It,mt,bt,Ft,kt,ie),C=new a_(R),w=new cm(P),Yt=new $g(P,w),Q=new l_(P,w,ie,Yt),Et=new f_(P,Q,w,Yt,ie),F=new u_(P,Ft,Lt),ot=new Kg(bt),Mt=new T1(R,C,It,Ft,Yt,ot),Nt=new Y1(R,bt),Tt=new C1,lt=new U1(It),zt=new Yg(R,C,mt,Et,u,o),Ot=new k1(R,Et,Ft),Kt=new $1(P,ie,Ft,mt),pt=new Zg(P,It,ie),Pt=new c_(P,It,ie),ie.programs=Mt.programs,R.capabilities=Ft,R.extensions=It,R.properties=bt,R.renderLists=Tt,R.shadowMap=Ot,R.state=mt,R.info=ie}S!==Ln&&(L=new p_(S,e.width,e.height,l,s,r));let Dt=new Th(R,P);this.xr=Dt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=It.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=It.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(E){E===void 0||E===ct||(ct=E,this.setSize(St,vt,!1))},this.getSize=function(E){return E.set(St,vt)},this.setSize=function(E,B,rt=!0){if(Dt.isPresenting){ye("WebGLRenderer: Can't change size while VR device is presenting.");return}St=E,vt=B,e.width=Math.floor(E*ct),e.height=Math.floor(B*ct),rt===!0&&(e.style.width=E+"px",e.style.height=B+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(St*ct,vt*ct).floor()},this.setDrawingBufferSize=function(E,B,rt){St=E,vt=B,ct=rt,e.width=Math.floor(E*rt),e.height=Math.floor(B*rt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(S===Ln){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(z)},this.setViewport=function(E,B,rt,it){E.isVector4?z.set(E.x,E.y,E.z,E.w):z.set(E,B,rt,it),mt.viewport(Z.copy(z).multiplyScalar(wt()).round())},this.getScissor=function(E){return E.copy(at)},this.setScissor=function(E,B,rt,it){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,B,rt,it),mt.scissor(j.copy(at).multiplyScalar(wt()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(E){mt.setScissorTest(xt=E)},this.setOpaqueSort=function(E){Xt=E},this.setTransparentSort=function(E){et=E},this.getClearColor=function(E){return E.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,rt=!0){let it=0;if(E){let nt=!1;if(J!==null){let Bt=J.texture.format;nt=_.has(Bt)}if(nt){let Bt=J.texture.type,Qt=p.has(Bt),K=zt.getClearColor(),ft=zt.getClearAlpha(),Rt=K.r,Ht=K.g,A=K.b;Qt?(x[0]=Rt,x[1]=Ht,x[2]=A,x[3]=ft,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=Rt,y[1]=Ht,y[2]=A,y[3]=ft,P.clearBufferiv(P.COLOR,0,y))}else it|=P.COLOR_BUFFER_BIT}B&&(it|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(it|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&P.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),G=E},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),L!==null&&L.dispose(),zt.dispose(),Tt.dispose(),lt.dispose(),Lt.dispose(),bt.dispose(),C.dispose(),Et.dispose(),Q.dispose(),Yt.dispose(),Kt.dispose(),Mt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",bs),Dt.removeEventListener("sessionend",Rn),Cn.stop()};function se(E){E.preventDefault(),lh("WebGLRenderer: Context Lost."),U=!0}function re(){lh("WebGLRenderer: Context Restored."),U=!1;let E=ie.autoReset,B=Ot.enabled,rt=Ot.autoUpdate,it=Ot.needsUpdate,nt=Ot.type;fe(),ie.autoReset=E,Ot.enabled=B,Ot.autoUpdate=rt,Ot.needsUpdate=it,Ot.type=nt}function jt(E){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ee(E){let B=E.target;B.removeEventListener("dispose",Ee),ke(B)}function ke(E){un(E),bt.remove(E)}function un(E){let B=bt.get(E).programs;B!==void 0&&(B.forEach(function(rt){Mt.releaseProgram(rt)}),(E.isShaderMaterial||E.isNodeMaterial)&&Mt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,rt,it,nt,Bt){B===null&&(B=me);let Qt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,K=Gt(E,B,rt,it,nt);mt.setMaterial(it,Qt);let ft=rt.index,Rt=1;if(it.wireframe===!0){if(ft=Q.getWireframeAttribute(rt),ft===void 0)return;Rt=2}let Ht=rt.drawRange,A=rt.attributes.position,I=Ht.start*Rt,$=(Ht.start+Ht.count)*Rt;Bt!==null&&(I=Math.max(I,Bt.start*Rt),$=Math.min($,(Bt.start+Bt.count)*Rt)),ft!==null?(I=Math.max(I,0),$=Math.min($,ft.count)):A!=null&&(I=Math.max(I,0),$=Math.min($,A.count));let st=$-I;if(st<0||st===1/0)return;Yt.setup(nt,it,K,rt,ft);let _t,At=pt;if(ft!==null&&(_t=w.get(ft),At=Pt,At.setIndex(_t)),nt.isMesh)it.wireframe===!0?(mt.setLineWidth(it.wireframeLinewidth*wt()),At.setMode(P.LINES)):At.setMode(P.TRIANGLES);else if(nt.isLine){let Ut=it.linewidth;Ut===void 0&&(Ut=1),mt.setLineWidth(Ut*wt()),nt.isLineSegments?At.setMode(P.LINES):nt.isLineLoop?At.setMode(P.LINE_LOOP):At.setMode(P.LINE_STRIP)}else nt.isPoints?At.setMode(P.POINTS):nt.isSprite&&At.setMode(P.TRIANGLES);if(nt.isBatchedMesh)if(It.get("WEBGL_multi_draw"))At.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Ut=nt._multiDrawStarts,Ct=nt._multiDrawCounts,te=nt._multiDrawCount,Zt=ft?w.get(ft).bytesPerElement:1,ee=bt.get(it).currentProgram.getUniforms();for(let ae=0;ae<te;ae++)ee.setValue(P,"_gl_DrawID",ae),At.render(Ut[ae]/Zt,Ct[ae])}else if(nt.isInstancedMesh)At.renderInstances(I,st,nt.count);else if(rt.isInstancedBufferGeometry){let Ut=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ct=Math.min(rt.instanceCount,Ut);At.renderInstances(I,st,Ct)}else At.render(I,st)};function es(E,B,rt,it){G!==null&&E.isNodeMaterial&&G.setObject(it,E),Jt===!0&&ot.setState(E,rt,!1),E.transparent===!0&&E.side===Ye&&E.forceSinglePass===!1?(E.side=on,E.needsUpdate=!0,di(E,B,it),E.side=ys,E.needsUpdate=!0,di(E,B,it),E.side=Ye):di(E,B,it)}this.compile=function(E,B,rt=null){rt===null&&(rt=E),G!==null&&G.renderStart(E,B,rt),v=lt.get(rt),v.init(B),b.push(v),rt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(B.layers)&&(v.pushLight(nt),nt.castShadow&&v.pushShadow(nt))}),E!==rt&&E.traverseVisible(function(nt){nt.isLight&&nt.layers.test(B.layers)&&(v.pushLight(nt),nt.castShadow&&v.pushShadow(nt))}),v.setupLights(),G!==null&&G.updateLights(v.state.lightsArray),ue=this.localClippingEnabled,Jt=ot.init(this.clippingPlanes,ue),Jt===!0&&ot.setGlobalState(this.clippingPlanes,B),G!==null&&Ot.render(v.state.shadowsArray,rt,B);let it=new Set;return E.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Bt=nt.material;if(Bt)if(Array.isArray(Bt))for(let Qt=0;Qt<Bt.length;Qt++){let K=Bt[Qt];es(K,rt,B,nt),it.add(K)}else es(Bt,rt,B,nt),it.add(Bt)}),v=b.pop(),G!==null&&G.renderEnd(),it},this.compileAsync=function(E,B,rt=null){let it=this.compile(E,B,rt);return new Promise(nt=>{function Bt(){if(it.forEach(function(Qt){let ft=bt.get(Qt).currentProgram;(ft===void 0||ft.isReady())&&it.delete(Qt)}),it.size===0){nt(E);return}setTimeout(Bt,10)}It.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let ns=null;function qs(E){ns&&ns(E)}function bs(){Cn.stop()}function Rn(){Cn.start()}let Cn=new Vf;Cn.setAnimationLoop(qs),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(E){ns=E,Dt.setAnimationLoop(E),E===null?Cn.stop():Cn.start()},Dt.addEventListener("sessionstart",bs),Dt.addEventListener("sessionend",Rn),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(E,B);let rt=Dt.enabled===!0&&Dt.isPresenting===!0,it=L!==null&&(J===null||rt)&&L.begin(R,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(B),B=Dt.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,B,J),v=lt.get(E,b.length),v.init(B),v.state.textureUnits=Lt.getTextureUnits(),b.push(v),le.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?qt.setFromArrayCamera(B):yt.setFromProjectionMatrix(le,Kn,B.reversedDepth),ue=this.localClippingEnabled,Jt=ot.init(this.clippingPlanes,ue),T=Tt.get(E,m.length),T.init(),m.push(T),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let Qt=R.xr.getDepthSensingMesh();Qt!==null&&is(Qt,B,-1/0,R.sortObjects)}is(E,B,0,R.sortObjects),T.finish(),G!==null&&G.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(Xt,et),we=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,we&&zt.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Jt===!0&&ot.beginShadows();let nt=v.state.shadowsArray;if(Ot.render(nt,E,B),Jt===!0&&ot.endShadows(),(it&&L.hasRenderPass())===!1){let Qt=T.opaque,K=T.transmissive;if(v.setupLights(),B.isArrayCamera){let ft=B.cameras;if(K.length>0)for(let Rt=0,Ht=ft.length;Rt<Ht;Rt++){let A=ft[Rt];fi(Qt,K,E,A)}we&&zt.render(E);for(let Rt=0,Ht=ft.length;Rt<Ht;Rt++){let A=ft[Rt];ss(T,E,A,A.viewport)}}else K.length>0&&fi(Qt,K,E,B),we&&zt.render(E),ss(T,E,B)}J!==null&&N===0&&(Lt.updateMultisampleRenderTarget(J),Lt.updateRenderTargetMipmap(J)),it&&L.end(R),E.isScene===!0&&E.onAfterRender(R,E,B),Yt.resetDefaultState(),V=-1,W=null,b.pop(),b.length>0?(v=b[b.length-1],Lt.setTextureUnits(v.state.textureUnits),Jt===!0&&ot.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,G!==null&&G.renderEnd()};function is(E,B,rt,it){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)rt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){let Qt=B.isArrayCamera?qt:yt;if(!E.frustumCulled||E.intersectsFrustum(Qt)){it&&be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(le);let K=Et.update(E),ft=E.material;ft.visible&&T.push(E,K,ft,rt,be.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Qt=B.isArrayCamera?qt:yt;if(!E.frustumCulled||E.intersectsFrustum(Qt)){let K=Et.update(E),ft=E.material;if(it&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),be.copy(E.boundingSphere.center)):(K.boundingSphere===null&&K.computeBoundingSphere(),be.copy(K.boundingSphere.center)),be.applyMatrix4(E.matrixWorld).applyMatrix4(le)),Array.isArray(ft)){let Rt=K.groups;for(let Ht=0,A=Rt.length;Ht<A;Ht++){let I=Rt[Ht],$=ft[I.materialIndex];$&&$.visible&&T.push(E,K,$,rt,be.z,I,B)}}else ft.visible&&T.push(E,K,ft,rt,be.z,null,B)}}}let Bt=E.children;for(let Qt=0,K=Bt.length;Qt<K;Qt++)is(Bt[Qt],B,rt,it)}function ss(E,B,rt,it){let{opaque:nt,transmissive:Bt,transparent:Qt}=E;v.setupLightsView(rt),Jt===!0&&ot.setGlobalState(R.clippingPlanes,rt),it&&mt.viewport(Z.copy(it)),nt.length>0&&On(nt,B,rt),Bt.length>0&&On(Bt,B,rt),Qt.length>0&&On(Qt,B,rt),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function fi(E,B,rt,it){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[it.id]===void 0){let I=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[it.id]=new Hn(1,1,{generateMipmaps:!0,type:I?li:Ln,minFilter:Os,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let Bt=v.state.transmissionRenderTarget[it.id],Qt=it.viewport||Z;Bt.setSize(Qt.z*R.transmissionResolutionScale,Qt.w*R.transmissionResolutionScale);let K=R.getRenderTarget(),ft=R.getActiveCubeFace(),Rt=R.getActiveMipmapLevel();R.setRenderTarget(Bt),R.getClearColor(H),ut=R.getClearAlpha(),ut<1&&R.setClearColor(16777215,.5),R.clear(),we&&zt.render(rt);let Ht=R.toneMapping;R.toneMapping=Ti;let A=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),v.setupLightsView(it),Jt===!0&&ot.setGlobalState(R.clippingPlanes,it),On(E,rt,it),Lt.updateMultisampleRenderTarget(Bt),Lt.updateRenderTargetMipmap(Bt),It.has("WEBGL_multisampled_render_to_texture")===!1){let I=!1;for(let $=0,st=B.length;$<st;$++){let _t=B[$],{object:At,geometry:Ut,material:Ct,group:te}=_t;if(Ct.side===Ye&&At.layers.test(it.layers)){let Zt=Ct.side;Ct.side=on,Ct.needsUpdate=!0,Zn(At,rt,it,Ut,Ct,te),Ct.side=Zt,Ct.needsUpdate=!0,I=!0}}I===!0&&(Lt.updateMultisampleRenderTarget(Bt),Lt.updateRenderTargetMipmap(Bt))}R.setRenderTarget(K,ft,Rt),R.setClearColor(H,ut),A!==void 0&&(it.viewport=A),R.toneMapping=Ht}function On(E,B,rt){let it=B.isScene===!0?B.overrideMaterial:null;for(let nt=0,Bt=E.length;nt<Bt;nt++){let Qt=E[nt],{object:K,geometry:ft,group:Rt}=Qt,Ht=Qt.material;Ht.allowOverride===!0&&it!==null&&(Ht=it),K.layers.test(rt.layers)&&Zn(K,B,rt,ft,Ht,Rt)}}function Zn(E,B,rt,it,nt,Bt){G!==null&&nt.isNodeMaterial&&G.setObject(E,nt),E.onBeforeRender(R,B,rt,it,nt,Bt),E.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),nt.onBeforeRender(R,B,rt,it,E,Bt),nt.transparent===!0&&nt.side===Ye&&nt.forceSinglePass===!1?(nt.side=on,nt.needsUpdate=!0,R.renderBufferDirect(rt,B,it,nt,E,Bt),nt.side=ys,nt.needsUpdate=!0,R.renderBufferDirect(rt,B,it,nt,E,Bt),nt.side=Ye):R.renderBufferDirect(rt,B,it,nt,E,Bt),E.onAfterRender(R,B,rt,it,nt,Bt)}function Li(E){let B=0;for(let rt of E)rt.texture!==null&&B++;return B}function di(E,B,rt){B.isScene!==!0&&(B=me);let it=bt.get(E),nt=v.state.lights,Bt=v.state.shadowsArray,Qt=nt.state.version,K=Mt.getParameters(E,nt.state,Bt,B,rt,v.state.lightProbeGridArray),ft=Mt.getProgramCacheKey(K),Rt=it.programs;it.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,it.fog=B.fog;let Ht=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;it.envMap=C.get(E.envMap||it.environment,Ht),it.envMapRotation=it.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Rt===void 0&&(E.addEventListener("dispose",Ee),Rt=new Map,it.programs=Rt,it.programVariants=new Map);let A=Rt.get(ft);if(A!==void 0){if(it.currentProgram===A&&it.lightsStateVersion===Qt)return ht(E,K),A}else K.uniforms=Mt.getUniforms(E),G!==null&&E.isNodeMaterial&&G.build(E,rt,K),E.onBeforeCompile(K,R),A=Mt.acquireProgram(K,ft),Rt.set(ft,A),it.uniforms=K.uniforms;let I=it.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(I.clippingPlanes=ot.uniform),ht(E,K),it.needsLights=he(E),it.lightsStateVersion=Qt,it.needsLights&&(I.ambientLightColor.value=nt.state.ambient,I.sunLights.value=nt.state.sun,I.sunLightShadows.value=nt.state.sunShadow,I.directionalLights.value=nt.state.directional,I.directionalLightShadows.value=nt.state.directionalShadow,I.spotLights.value=nt.state.spot,I.spotLightShadows.value=nt.state.spotShadow,I.rectAreaLights.value=nt.state.rectArea,I.ltc_1.value=nt.state.rectAreaLTC1,I.ltc_2.value=nt.state.rectAreaLTC2,I.pointLights.value=nt.state.point,I.pointLightShadows.value=nt.state.pointShadow,I.hemisphereLights.value=nt.state.hemi,I.sunShadowMatrix.value=nt.state.sunShadowMatrix,I.sunShadowCascade.value=nt.state.sunShadowCascade,I.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,I.spotLightMatrix.value=nt.state.spotLightMatrix,I.spotLightMap.value=nt.state.spotLightMap,I.pointShadowMatrix.value=nt.state.pointShadowMatrix),it.numLightProbeGrids=Li(v.state.lightProbeGridArray),it.currentProgram=A,it.uniformsList=null,A}function D(E,B,rt,it,nt){let Bt=bt.get(E),Qt=Bt.currentProgram.id+","+it+","+nt,K=Bt.programVariants.get(Qt);return K===void 0?(K=di(E,B,rt),Bt.programVariants.set(Qt,K)):(Bt.currentProgram=K,Bt.uniformsList=null,Bt.outputColorSpace=it,Bt.toneMapping=nt),K}function tt(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Ar.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function ht(E,B){let rt=bt.get(E);rt.outputColorSpace=B.outputColorSpace,rt.batching=B.batching,rt.batchingColor=B.batchingColor,rt.instancing=B.instancing,rt.instancingColor=B.instancingColor,rt.instancingMorph=B.instancingMorph,rt.skinning=B.skinning,rt.morphTargets=B.morphTargets,rt.morphNormals=B.morphNormals,rt.morphColors=B.morphColors,rt.morphTargetsCount=B.morphTargetsCount,rt.numClippingPlanes=B.numClippingPlanes,rt.numIntersection=B.numClipIntersection,rt.vertexAlphas=B.vertexAlphas,rt.vertexTangents=B.vertexTangents,rt.toneMapping=B.toneMapping}function Gt(E,B,rt,it,nt){B.isScene!==!0&&(B=me),Lt.resetTextureUnits();let Bt=B.fog,Qt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?B.environment:null,K=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Le.workingColorSpace,ft=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,Rt=C.get(it.envMap||Qt,ft),Ht=it.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,A=!!rt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),I=!!rt.morphAttributes.position,$=!!rt.morphAttributes.normal,st=!!rt.morphAttributes.color,_t=Ti;it.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_t=R.toneMapping);let At=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ut=At!==void 0?At.length:0,Ct=bt.get(it),te=v.state.lights;if(Jt===!0&&(ue===!0||E!==W)){let ze=E===W&&it.id===V;ot.setState(it,E,ze)}let Zt=!1,ee=!1;it.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==te.state.version||nt.isBatchedMesh&&Ct.batching===!1||!nt.isBatchedMesh&&Ct.batching===!0||nt.isBatchedMesh&&Ct.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Ct.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Ct.instancing===!1||!nt.isInstancedMesh&&Ct.instancing===!0||nt.isSkinnedMesh&&Ct.skinning===!1||!nt.isSkinnedMesh&&Ct.skinning===!0||nt.isInstancedMesh&&Ct.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Ct.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Ct.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Ct.instancingMorph===!1&&nt.morphTexture!==null||Ct.envMap!==Rt||it.fog===!0&&Ct.fog!==Bt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==ot.numPlanes||Ct.numIntersection!==ot.numIntersection)||Ct.vertexAlphas!==Ht||Ct.vertexTangents!==A||Ct.morphTargets!==I||Ct.morphNormals!==$||Ct.morphColors!==st||Ct.morphTargetsCount!==Ut||Ct.numLightProbeGrids!==Li(v.state.lightProbeGridArray)?Zt=!0:(Ct.outputColorSpace!==K||Ct.toneMapping!==_t)&&(ee=!0):(Zt=!0,Ct.__version=it.version);let ae=Ct.currentProgram;(Zt===!0||ee===!0)&&(ae=ee===!0?D(it,B,nt,K,_t):di(it,B,nt),G&&it.isNodeMaterial&&G.onUpdateProgram(it,ae,Ct));let Ne=!1,We=!1,fn=!1,Te=ae.getUniforms(),$e=Ct.uniforms;if(mt.useProgram(ae.program)&&(Ne=!0,We=!0,fn=!0),it.id!==V&&(V=it.id,We=!0),Ne||W!==E){mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Te.setValue(P,"projectionMatrix",E.projectionMatrix),Te.setValue(P,"viewMatrix",E.matrixWorldInverse);let Je=Te.map.cameraPosition;Je!==void 0&&Je.setValue(P,Me.setFromMatrixPosition(E.matrixWorld)),Ft.logarithmicDepthBuffer&&Te.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Te.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,We=!0,fn=!0)}if(Ct.needsLights&&(te.state.sunShadowMap.length>0&&Te.setValue(P,"sunShadowMap",te.state.sunShadowMap,Lt),te.state.directionalShadowMap.length>0&&Te.setValue(P,"directionalShadowMap",te.state.directionalShadowMap,Lt),te.state.spotShadowMap.length>0&&Te.setValue(P,"spotShadowMap",te.state.spotShadowMap,Lt),te.state.pointShadowMap.length>0&&Te.setValue(P,"pointShadowMap",te.state.pointShadowMap,Lt)),nt.isSkinnedMesh){Te.setOptional(P,nt,"bindMatrix"),Te.setOptional(P,nt,"bindMatrixInverse");let ze=nt.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Te.setValue(P,"boneTexture",ze.boneTexture,Lt))}nt.isBatchedMesh&&(Te.setOptional(P,nt,"batchingTexture"),Te.setValue(P,"batchingTexture",nt._matricesTexture,Lt),Te.setOptional(P,nt,"batchingIdTexture"),Te.setValue(P,"batchingIdTexture",nt._indirectTexture,Lt),Te.setOptional(P,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Te.setValue(P,"batchingColorTexture",nt._colorsTexture,Lt));let Sn=rt.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&F.update(nt,rt,ae),(We||Ct.receiveShadow!==nt.receiveShadow)&&(Ct.receiveShadow=nt.receiveShadow,Te.setValue(P,"receiveShadow",nt.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&B.environment!==null&&($e.envMapIntensity.value=B.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=J1()),We){if(Te.setValue(P,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&Wt($e,fn),Bt&&it.fog===!0&&Nt.refreshFogUniforms($e,Bt),Nt.refreshMaterialUniforms($e,it,ct,vt,v.state.transmissionRenderTarget[E.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let ze=M,Je=0;for(let pi of v.state.lightProbeGridArray)pi.texture!==null&&(ze.textures[Je]=pi.texture,ze.min[Je]=pi.boundingBox.min,ze.max[Je]=pi.boundingBox.max,ze.resolution[Je]=pi.resolution,ze.intensity[Je]=pi.intensity,Je++);for(let pi in ze)ze[pi].length=Je;$e.probesSH.value=ze.textures,$e.probesMin.value=ze.min,$e.probesMax.value=ze.max,$e.probesResolution.value=ze.resolution,$e.probesIntensity.value=ze.intensity}Ar.upload(P,tt(Ct),$e,Lt)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Ar.upload(P,tt(Ct),$e,Lt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Te.setValue(P,"center",nt.center),Te.setValue(P,"modelViewMatrix",nt.modelViewMatrix),Te.setValue(P,"normalMatrix",nt.normalMatrix),Te.setValue(P,"modelMatrix",nt.matrixWorld),it.uniformsGroups!==void 0){let ze=it.uniformsGroups;for(let Je=0,pi=ze.length;Je<pi;Je++){let Gh=ze[Je];Kt.update(Gh,ae),Kt.bind(Gh,ae)}}return ae}function Wt(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function he(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,B,rt){let it=bt.get(E);it.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),bt.get(E.texture).__webglTexture=B,bt.get(E.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:rt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let rt=bt.get(E);rt.__webglFramebuffer=B,rt.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,rt=0){J=E,k=B,N=rt;let it=null,nt=!1,Bt=!1;if(E){let K=bt.get(E);if(K.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(P.FRAMEBUFFER,K.__webglFramebuffer),Z.copy(E.viewport),j.copy(E.scissor),dt=E.scissorTest,mt.viewport(Z),mt.scissor(j),mt.setScissorTest(dt),V=-1;return}else if(K.__webglFramebuffer===void 0)Lt.setupRenderTarget(E);else if(K.__hasExternalTextures)Lt.rebindTextures(E,bt.get(E.texture).__webglTexture,bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ht=E.depthTexture;if(K.__boundDepthTexture!==Ht){if(Ht!==null&&bt.has(Ht)&&(E.width!==Ht.image.width||E.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(E)}}let ft=E.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(Bt=!0);let Rt=bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Rt[B])?it=Rt[B][rt]:it=Rt[B],nt=!0):E.samples>0&&Lt.useMultisampledRTT(E)===!1?it=bt.get(E).__webglMultisampledFramebuffer:Array.isArray(Rt)?it=Rt[rt]:it=Rt,Z.copy(E.viewport),j.copy(E.scissor),dt=E.scissorTest}else Z.copy(z).multiplyScalar(ct).round(),j.copy(at).multiplyScalar(ct).round(),dt=xt;if(rt!==0&&(it=O),mt.bindFramebuffer(P.FRAMEBUFFER,it)&&mt.drawBuffers(E,it),mt.viewport(Z),mt.scissor(j),mt.setScissorTest(dt),nt){let K=bt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,K.__webglTexture,rt)}else if(Bt){let K=B;for(let ft=0;ft<E.textures.length;ft++){let Rt=bt.get(E.textures[ft]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ft,Rt.__webglTexture,rt,K)}}else if(E!==null&&rt!==0){let K=bt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,K.__webglTexture,rt)}V=-1};function Ae(E){let B=bt.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=Ft.textureFormatReadable(E.format),B.__typeReadable=Ft.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,rt,it,nt,Bt,Qt,K=0){if(!(E&&E.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Qt!==void 0&&(ft=ft[Qt]),Array.isArray(ft)&&(ft=ft[0]),ft){let Rt=mt.getBoundFramebuffer(P.READ_FRAMEBUFFER);mt.bindFramebuffer(P.READ_FRAMEBUFFER,ft);try{let Ht=E.textures[K],A=Ht.format,I=Ht.type;E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+K);let $=Ae(Ht);if($.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-it&&rt>=0&&rt<=E.height-nt&&P.readPixels(B,rt,it,nt,kt.convert(A),kt.convert(I),Bt)}finally{mt.bindFramebuffer(P.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,B,rt,it,nt,Bt,Qt,K=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Qt!==void 0&&(ft=ft[Qt]),Array.isArray(ft)&&(ft=ft[0]),ft)if(B>=0&&B<=E.width-it&&rt>=0&&rt<=E.height-nt){let Rt=mt.getBoundFramebuffer(P.READ_FRAMEBUFFER);mt.bindFramebuffer(P.READ_FRAMEBUFFER,ft);let Ht=E.textures[K],A=Ht.format,I=Ht.type;E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+K);let $=Ae(Ht);if($.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,st),P.bufferData(P.PIXEL_PACK_BUFFER,Bt.byteLength,P.STREAM_READ),P.readPixels(B,rt,it,nt,kt.convert(A),kt.convert(I),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(P.READ_FRAMEBUFFER,Rt);let _t=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await cf(P,_t,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,st),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Bt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(st),P.deleteSync(_t),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,rt=0){let it=Math.pow(2,-rt),nt=Math.floor(E.image.width*it),Bt=Math.floor(E.image.height*it),Qt=B!==null?B.x:0,K=B!==null?B.y:0;Lt.setTexture2D(E,0),mt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,rt,0,0,Qt,K,nt,Bt),mt.unbindTexture()},this.copyTextureToTexture=function(E,B,rt=null,it=null,nt=0,Bt=0){let Qt,K,ft,Rt,Ht,A,I,$,st,_t=E.isCompressedTexture?E.mipmaps[Bt]:E.image;if(rt!==null)Qt=rt.max.x-rt.min.x,K=rt.max.y-rt.min.y,ft=rt.isBox3?rt.max.z-rt.min.z:1,Rt=rt.min.x,Ht=rt.min.y,A=rt.isBox3?rt.min.z:0;else{let Te=Math.pow(2,-nt);Qt=Math.floor(E.width*Te),K=Math.floor(E.height*Te),E.isDataArrayTexture?ft=_t.depth:E.isData3DTexture?ft=Math.floor(_t.depth*Te):ft=1,Rt=0,Ht=0,A=0}it!==null?(I=it.x,$=it.y,st=it.z):(I=0,$=0,st=0);let At=kt.convert(B.format),Ut=kt.convert(B.type),Ct;B.isData3DTexture?(Lt.setTexture3D(B,0),Ct=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Lt.setTexture2DArray(B,0),Ct=P.TEXTURE_2D_ARRAY):(Lt.setTexture2D(B,0),Ct=P.TEXTURE_2D),mt.activeTexture(P.TEXTURE0),mt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),mt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),mt.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let te=mt.getParameter(P.UNPACK_ROW_LENGTH),Zt=mt.getParameter(P.UNPACK_IMAGE_HEIGHT),ee=mt.getParameter(P.UNPACK_SKIP_PIXELS),ae=mt.getParameter(P.UNPACK_SKIP_ROWS),Ne=mt.getParameter(P.UNPACK_SKIP_IMAGES);mt.pixelStorei(P.UNPACK_ROW_LENGTH,_t.width),mt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_t.height),mt.pixelStorei(P.UNPACK_SKIP_PIXELS,Rt),mt.pixelStorei(P.UNPACK_SKIP_ROWS,Ht),mt.pixelStorei(P.UNPACK_SKIP_IMAGES,A);let We=E.isDataArrayTexture||E.isData3DTexture,fn=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Te=bt.get(E),$e=bt.get(B),Sn=bt.get(Te.__renderTarget),ze=bt.get($e.__renderTarget);mt.bindFramebuffer(P.READ_FRAMEBUFFER,Sn.__webglFramebuffer),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Je=0;Je<ft;Je++)We&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(E).__webglTexture,nt,A+Je),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(B).__webglTexture,Bt,st+Je)),P.blitFramebuffer(Rt,Ht,Rt+Qt,Ht+K,I,$,I+Qt,$+K,P.DEPTH_BUFFER_BIT,P.NEAREST);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(nt!==0||E.isRenderTargetTexture||bt.has(E)){let Te=bt.get(E),$e=bt.get(B);mt.bindFramebuffer(P.READ_FRAMEBUFFER,X),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,q);for(let Sn=0;Sn<ft;Sn++)We?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Te.__webglTexture,nt,A+Sn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Te.__webglTexture,nt),fn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$e.__webglTexture,Bt,st+Sn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$e.__webglTexture,Bt),nt!==0?P.blitFramebuffer(Rt,Ht,Rt+Qt,Ht+K,I,$,I+Qt,$+K,P.COLOR_BUFFER_BIT,P.NEAREST):fn?P.copyTexSubImage3D(Ct,Bt,I,$,st+Sn,Rt,Ht,Qt,K):P.copyTexSubImage2D(Ct,Bt,I,$,Rt,Ht,Qt,K);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else fn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Ct,Bt,I,$,st,Qt,K,ft,At,Ut,_t.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Ct,Bt,I,$,st,_t.width,_t.height,ft,At,_t.data):P.texSubImage3D(Ct,Bt,I,$,st,Qt,K,ft,At,Ut,_t):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Bt,I,$,Qt,K,At,Ut,_t.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Bt,I,$,_t.width,_t.height,At,_t.data):P.texSubImage2D(P.TEXTURE_2D,Bt,I,$,Qt,K,At,Ut,_t);mt.pixelStorei(P.UNPACK_ROW_LENGTH,te),mt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Zt),mt.pixelStorei(P.UNPACK_SKIP_PIXELS,ee),mt.pixelStorei(P.UNPACK_SKIP_ROWS,ae),mt.pixelStorei(P.UNPACK_SKIP_IMAGES,Ne),Bt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&P.generateMipmap(Ct),mt.unbindTexture()},this.initRenderTarget=function(E){bt.get(E).__webglFramebuffer===void 0&&Lt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Lt.setTextureCube(E,0):E.isData3DTexture?Lt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Lt.setTexture2DArray(E,0):Lt.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){k=0,N=0,J=null,mt.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var Qf={type:"change"},Rh={type:"start"},ed={type:"end"},Zl=new us,td=new kn,K1=Math.cos(70*Gl.DEG2RAD),hn=new Y,Dn=2*Math.PI,Ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ah=1e-6,Jl=class extends Ta{constructor(t,e=null){super(t,e),this.state=Ue.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:xs.ROTATE,TWO:xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new Vn,this._lastTargetPosition=new Y,this._quat=new Vn().setFromUnitVectors(t.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new br,this._sphericalDelta=new br,this._scale=1,this._panOffset=new Y,this._rotateStart=new $t,this._rotateEnd=new $t,this._rotateDelta=new $t,this._panStart=new $t,this._panEnd=new $t,this._panDelta=new $t,this._dollyStart=new $t,this._dollyEnd=new $t,this._dollyDelta=new $t,this._dollyDirection=new Y,this._mouse=new $t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Q1.bind(this),this._onPointerDown=j1.bind(this),this._onPointerUp=tx.bind(this),this._onContextMenu=ox.bind(this),this._onMouseWheel=ix.bind(this),this._onKeyDown=sx.bind(this),this._onTouchStart=rx.bind(this),this._onTouchMove=ax.bind(this),this._onMouseDown=ex.bind(this),this._onMouseMove=nx.bind(this),this._interceptControlDown=lx.bind(this),this._interceptControlUp=cx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ue.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Qf),this.update(),this.state=Ue.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;hn.copy(e).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===Ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Dn:n>Math.PI&&(n-=Dn),s<-Math.PI?s+=Dn:s>Math.PI&&(s-=Dn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),e.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=hn.length();a=this._clampDistance(l*this._scale);let o=l-a;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){let l=new Y(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;let h=new Y(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(l),this.object.updateMatrixWorld(),a=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Zl.origin.copy(this.object.position),Zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zl.direction))<K1?this.object.lookAt(this.target):(td.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zl.intersectPlane(td,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ah||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ah||this._lastTargetPosition.distanceToSquared(this.target)>Ah?(this.dispatchEvent(Qf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Dn/60*this.autoRotateSpeed*t:Dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){hn.setFromMatrixColumn(e,0),hn.multiplyScalar(-t),this._panOffset.add(hn)}_panUp(t,e){this.screenSpacePanning===!0?hn.setFromMatrixColumn(e,1):(hn.setFromMatrixColumn(e,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(t),this._panOffset.add(hn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;hn.copy(s).sub(this.target);let r=hn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new $t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function j1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Q1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function tx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ed),this.state=Ue.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ex(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ue.DOLLY;break;case _s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}break;case _s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(Rh)}function nx(i){switch(this.state){case Ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ix(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ue.NONE||(i.preventDefault(),this.dispatchEvent(Rh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ed))}function sx(i){this.enabled!==!1&&this._handleKeyDown(i)}function rx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case xs.ROTATE:if(this.enableRotate===!1){this.state=Ue.NONE;break}this._handleTouchStartRotate(i),this.state=Ue.TOUCH_ROTATE;break;case xs.PAN:if(this.enablePan===!1){this.state=Ue.NONE;break}this._handleTouchStartPan(i),this.state=Ue.TOUCH_PAN;break;default:this.state=Ue.NONE}break;case 2:switch(this.touches.TWO){case xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ue.TOUCH_DOLLY_PAN;break;case xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ue.TOUCH_DOLLY_ROTATE;break;default:this.state=Ue.NONE}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(Rh)}function ax(i){switch(this._trackPointer(i),this.state){case Ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ue.NONE}}function ox(i){this.enabled!==!1&&i.preventDefault()}function lx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new He;o.morphTargetsRelative=l;let h=0;for(let c=0;c<i.length;++c){let d=i[c],f=0,g=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(d.morphAttributes[u]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;o.addGroup(h,u,c),h+=u}}if(e){let c=0,d=[];for(let f=0;f<i.length;++f){let g=i[f].index;for(let u=0;u<g.count;++u)d.push(g.getX(u)+c);c+=i[f].attributes.position.count}o.setIndex(d)}for(let c in r){let d=nd(r[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;o.setAttribute(c,d)}for(let c in a){let d=a[c][0].length;if(d!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[c]=[];for(let f=0;f<d;++f){let g=[];for(let S=0;S<a[c].length;++S)g.push(a[c][S][f]);let u=nd(g);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;o.morphAttributes[c].push(u)}}}return o}function nd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=c.isInterleavedBufferAttribute?Tn:c.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),l=new Gn(a,e,n),o=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let d=o/e;for(let f=0,g=c.count;f<g;f++)for(let u=0;u<e;u++){let S=c.getComponent(f,u);l.setComponent(f+d,u,S)}}else a.set(c.array,o);o+=c.count*e}return s!==void 0&&(l.gpuType=s),l}var hx=new Float64Array(1),IM=new Int32Array(hx.buffer);var ui=i=>{let t=new ce(i);return[t.r,t.g,t.b]};function id(i,t,e,n,s){let r=new t,a=new t,l=[],o=[],h=s?10:18,c=Object.fromEntries(Object.entries({wood:"#b9793f",deck:"#d8b98c",white:"#ffffff",stone:"#e9dfcb",green:"#3f9a4e",blue:"#2f74c4",navy:"#1f5aa5",red:"#d2493a",org:"#f08a2c",yel:"#ffc930",pink:"#f58fae",grass:"#6cc04a",grass2:"#58ad3c",pur:"#8d6bd0",sky:"#4fc3ea",hedge:"#3d7a35",gold:"#d9a441",dark:"#5a4a3f",rub:"#f2b25a",mint:"#6fd0b4"}).map(([y,M])=>[y,ui(M)])),d=ui("#29c3e6"),f=ui("#8deaf2"),g=ui("#3fb8c4");i.forEach(([y,M,T,v,m,b,L],R)=>{let U=b*Math.PI/180,G=Math.cos(U),O=Math.sin(U),X=(et,z)=>[M-e+et*G-z*O,T-n+et*O+z*G],q=(et,z,at,xt)=>{let yt=z.reduce((qt,Jt)=>[qt[0]+Jt[0]/z.length,qt[1]+Jt[1]/z.length],[0,0]);z.forEach((qt,Jt)=>et.cap([yt,qt,z[(Jt+1)%z.length]],at,xt))},k=(et,z,at,xt)=>[X(et-at/2,z-xt/2),X(et+at/2,z-xt/2),X(et+at/2,z+xt/2),X(et-at/2,z+xt/2)],N=(et,z,at,xt,yt,qt,Jt,ue)=>{let le=k(et,z,at,xt);r.ring(le,yt,qt,Jt),r.cap(le,qt,ue||Jt)},J=(et,z,at,xt,yt,qt)=>r.cap(k(et,z,at,xt),yt,qt),V=(et,z,at,xt=at,yt=h)=>Array.from({length:yt},(qt,Jt)=>X(et+Math.cos(Jt/yt*6.283)*at,z+Math.sin(Jt/yt*6.283)*xt)),W=(et,z,at,xt,yt,qt,Jt)=>r.cap(V(et,z,at,qt,Jt),xt,yt),Z=(et,z,at,xt,yt,qt,Jt,ue=6)=>{let le=V(et,z,at,at,ue);r.ring(le,xt,yt,qt),r.cap(le,yt,Jt||qt)},j=(et,z,at,xt,yt,qt,Jt=6)=>{let ue=V(et,z,at,at,Jt),le=X(et,z);ue.forEach((Me,be)=>{let me=ue[(be+1)%Jt],we=r.p.length/3,wt=(Me[0]+me[0])/2-le[0],P=(Me[1]+me[1])/2-le[1],Vt=Math.hypot(wt,P),It=be%2?1:.88;r.p.push(Me[0],xt,Me[1],me[0],xt,me[1],le[0],yt,le[1]);for(let Ft=0;Ft<3;Ft++)r.n.push(wt/Vt*.6,.8,P/Vt*.6),r.c.push(...qt.map(mt=>mt*It)),r.u.push(0,0);r.i.push(we,we+2,we+1)})},dt=(et,z,at)=>{j(et,z,1.05,1.5,2.2,at,6),N(et,z,.14,.14,.3,1.6,c.white)},H=(et,z)=>N(et,z,.6,1.5,.4,.75,c.white),ut=(et,z,at,xt)=>N(et,z,.22,.22,0,at,xt),St=(et,z,at,xt,yt,qt,Jt=.24)=>{J(et,z-xt/2,at,Jt,yt,qt),J(et,z+xt/2,at,Jt,yt,qt),J(et-at/2,z,Jt,xt,yt,qt),J(et+at/2,z,Jt,xt,yt,qt)},vt=(et,z,at)=>{for(let xt of[-1,1])N(0,xt*z/2,et,.12,.2,.95,at),N(xt*et/2,0,.12,z,.2,.95,at)},ct=(et,z,at)=>{let xt=s?16:28;return Array.from({length:xt},(yt,qt)=>{let Jt=qt/xt*6.283,ue=1+.16*Math.sin(2*Jt+R)+.09*Math.sin(3*Jt+R*2);return X(Math.cos(Jt)*et/2*ue*at,Math.sin(Jt)*z/2*ue*at)})},Xt=(et,z)=>{let at=et?xt=>V(0,0,v/2*xt,m/2*xt,s?16:28):xt=>ct(v,m,xt);r.ring(at(1.12),0,.42,z),q(r,at(1.12),.42,z),q(a,at(.94),.5,d),q(a,at(.98),.46,f)};if(y==="pool"||y==="poolr"){Xt(y==="poolr",y==="poolr"?c.wood:c.deck);let et=Math.max(2,Math.min(s?4:7,Math.round((v+m)/5)));for(let z=0;z<et;z++){let at=(z+.5)/et*6.283+R,xt=Math.cos(at)*v*.58,yt=Math.sin(at)*m*.58;dt(xt,yt,z%2?c.white:c.org),v>5&&(H(xt+.9,yt),l.push([...X(Math.cos(at+.4)*(v*.58+2),Math.sin(at+.4)*(m*.58+2)),.62]))}o.push([...X(0,0),1.5])}else if(y==="pond"){Xt(0,c.stone),[[.15,.1],[-.2,-.15]].forEach(([et,z],at)=>at||v>5?Z(et*v,z*m,.5,.5,.9,c.stone):j(et*v,z*m,.5,.5,2.4,c.white,5));for(let et=0;et<3;et++)l.push([...X(Math.cos(et*2.1+R)*(v/2+1.6),Math.sin(et*2.1+R)*(m/2+1.6)),.55])}else if(y==="ten"||y==="bad"){let et=v<m,z=Math.max(v,m),at=Math.min(v,m),xt=(be,me,we,wt,P,Vt)=>et?J(me,be,wt,we,P,Vt):J(be,me,we,wt,P,Vt),yt=y==="ten"?c.green:R%3?c.mint:c.rub,qt=y==="ten"?c.blue:R%3?c.navy:c.red;N(0,0,v,m,0,.3,yt);let Jt=z*.72,ue=at*.66;xt(0,0,Jt,ue,.36,qt);let le=(be,me,we,wt)=>xt(be,me,we,wt,.42,c.white),Me=Math.min(.26,at*.06);le(0,ue/2,Jt,Me),le(0,-ue/2,Jt,Me),le(Jt/2,0,Me,ue),le(-Jt/2,0,Me,ue),at>3&&(le(0,ue*.37,Jt,Me*.8),le(0,-ue*.37,Jt,Me*.8),le(Jt*.26,0,Me*.8,ue*.74),le(-Jt*.26,0,Me*.8,ue*.74),le(0,0,Jt*.52,Me*.8)),et?N(0,0,ue*1.08,.12,.3,1.05,c.white):N(0,0,.12,ue*1.08,.3,1.05,c.white),y==="ten"&&!s&&vt(v,m,c.hedge)}else if(y==="bas"){let et=v<m,z=Math.max(v,m),at=Math.min(v,m),xt=(qt,Jt)=>et?[Jt,qt]:[qt,Jt],yt=(qt,Jt)=>et?[Jt,qt]:[qt,Jt];N(0,0,v,m,0,.3,c.mint),J(0,0,...yt(z*.9,at*.86),.35,c.org),St(0,0,...yt(z*.86,at*.8),.42,c.white),J(0,0,...yt(.22,at*.8),.42,c.white),W(0,0,at*.17,.42,c.white,at*.17,12),W(0,0,at*.13,.46,c.red,at*.13,12);for(let qt of[-1,1])J(...xt(qt*z*.35,0),...yt(z*.16,at*.32),.4,c.red),N(...xt(qt*z*.44,0),.2,.2,.3,2.3,c.white),N(...xt(qt*z*.42,0),...yt(.15,1.3),2,2.9,c.white)}else if(y==="foot"){N(0,0,v,m,0,.3,c.grass2);let et=v<m,z=Math.max(v,m),at=Math.min(v,m);for(let xt=0;xt<6;xt+=2){let yt=-z/2+(xt+.5)*z/6;et?J(0,yt,v,z/6,.34,c.grass):J(yt,0,z/6,m,.34,c.grass)}St(0,0,v*.92,m*.9,.4,c.white,.28),et?J(0,0,v*.92,.28,.4,c.white):J(0,0,.28,m*.9,.4,c.white),W(0,0,at*.17,.4,c.white,at*.17,14),W(0,0,at*.13,.44,c.grass2,at*.13,14);for(let xt of[-1,1])et?N(0,xt*z*.46,at*.3,.3,.3,1.5,c.white):N(xt*z*.46,0,.3,at*.3,.3,1.5,c.white);s||vt(v,m,c.hedge)}else if(y==="play"){let et=Math.min(v,m);q(r,ct(v,m,1),.3,c.rub),q(r,ct(v,m,.66),.36,c.sky),W(-v*.24,m*.2,et*.16,.42,c.pink,et*.16,8),W(v*.25,-m*.2,et*.14,.42,c.yel,et*.14,8);let z=Math.min(1.25,Math.max(.7,et/7));for(let xt of[-1,1])Z(xt*1.3*z,0,.75*z,.3,2.4*z,xt<0?c.red:c.yel),j(xt*1.3*z,0,1.05*z,2.4*z,3.7*z,xt<0?c.blue:c.red);N(0,0,2.2*z,.5*z,1.5*z,1.9*z,c.wood);let at=[X(1.6*z,.6*z),X(1*z,.6*z),X(1*z,3*z),X(1.6*z,3*z)];r.quad([at[0][0],1.9*z,at[0][1]],[at[1][0],1.9*z,at[1][1]],[at[2][0],.4,at[2][1]],[at[3][0],.4,at[3][1]],[0,1,0],[0,0,0,0,0,0,0,0],c.sky),et>5&&(Z(-v*.28,-m*.18,.9,.3,.8,c.pur,c.pink),j(v*.28,m*.2,.9,.3,1.7,c.mint,6))}else if(y==="splash")q(r,ct(v,m,1),.3,c.rub),q(a,ct(v,m,.8),.42,f),W(v*.15,0,Math.min(v,m)*.2,.5,c.sky,Math.min(v,m)*.2,8),[c.red,c.yel,c.pur].forEach((et,z)=>{let at=(z-1)*v*.24,xt=(z%2-.5)*m*.3;ut(at,xt,2,c.white),j(at,xt,1,1.9,2.7,et,6)});else if(y==="lawn"||y==="gard"){if(q(r,ct(v,m,1),.24,c.stone),q(r,ct(v,m,.88),.3,c.grass),y==="gard")J(0,0,v*.8,.8,.36,c.stone),J(0,0,.8,m*.8,.36,c.stone),W(0,0,Math.min(v,m)*.2,.4,c.stone,void 0,10),[c.pink,c.yel,c.pur,c.red].forEach((et,z)=>W((z%2?.22:-.22)*v,(z>1?.22:-.22)*m,Math.min(v,m)*.1,.42,et,void 0,7));else if([c.pink,c.yel].forEach((et,z)=>W((z?.24:-.24)*v,(z?-.2:.2)*m,Math.min(v,m)*.13,.4,et,void 0,7)),L.includes("BBQ"))for(let et=0;et<6;et++){let z=(et%3-1)*v*.24,at=(et>2?.2:-.2)*m;N(z,at,1.5,.8,.3,1,c.wood),et%2&&dt(z,at,c.white)}}else if(y==="plaza"||y==="clock"||y==="bloom"||y==="gazebo"||y==="light"){let et=Math.min(v,m)/2;if(W(0,0,et,.26,c.stone),W(0,0,et*.8,.32,y==="bloom"?c.pink:y==="clock"?c.sky:c.rub),W(0,0,et*.62,.38,c.stone),W(0,0,et*.36,.44,y==="plaza"?f:c.grass),y==="plaza"&&et>2.4){a.cap(V(0,0,et*.33,et*.33,10),.56,d),j(0,0,.45,.5,2.6,c.white,5);for(let z=0;z<6;z++)N(Math.cos(z*1.047)*et*.72,Math.sin(z*1.047)*et*.72,.9,.4,.3,.75,c.wood)}if(y==="gazebo"){for(let z=0;z<4;z++)ut((z%2-.5)*2,((z>>1)-.5)*2,2.2,c.wood);j(0,0,2.1,2.1,3.7,c.red,6)}if(y==="clock"){N(0,0,2.2,2.2,.4,9,ui("#f3e6cf")),N(0,0,2.7,2.7,9,11.6,ui("#e8d3ae"));for(let z of[-1,1])N(z*1.4,0,.1,1.7,9.5,11.2,c.white),N(0,z*1.4,1.7,.1,9.5,11.2,c.white);j(0,0,2.2,11.6,15.6,ui("#a5523c"),4),o.push([...X(0,0),11])}if(y==="light"){for(let z=0;z<5;z++)Z(0,0,1.7-z*.16,.4+z*2,2.4+z*2,z%2?c.white:c.red,c.white,10);Z(0,0,1.5,10.4,10.8,c.white,c.white,10),Z(0,0,.8,10.8,12.2,c.yel,c.yel,8),j(0,0,1.25,12.2,13.7,c.red,8),o.push([...X(0,0),11.6])}if(y==="bloom")for(let z=0;z<5;z++){let at=z*1.257,xt=Math.cos(at)*et*.5,yt=Math.sin(at)*et*.5;ut(xt,yt,2.6,c.white),j(xt,yt,1.2,3.3,2.4,c.pink,7)}}else if(y==="yoga"){Xt(1,c.deck),N(0,0,v*.4,m*.36,.5,.8,c.wood);for(let et=0;et<6;et++){let z=et*1.047;ut(Math.cos(z)*v*.15,Math.sin(z)*v*.15,2.7,c.white)}j(0,0,v*.23,2.6,4.6,ui("#f2d9a8"),s?8:12),N(v*.34,0,v*.34,.9,.5,.75,c.wood);for(let et=0;et<5;et++)dt(Math.cos(et*1.26+.6)*v*.58,Math.sin(et*1.26+.6)*m*.58,et%2?c.gold:c.white),l.push([...X(Math.cos(et*1.26)*v*.72,Math.sin(et*1.26)*m*.72),.62]);o.push([...X(0,0),3])}else if(y==="jap"){Xt(0,ui("#a9b59a"));for(let et=0;et<6;et++){let z=(et-2.5)*v*.19,at=.7+1.7*Math.sin((et+.5)/6*3.14);N(z,0,v*.2,1.5,at-.35,at,c.red);for(let xt of[-1,1])N(z,xt*.75,v*.2,.16,at,at+.55,c.red)}N(-v*.1,m*.3,1.9,1.9,.5,1.9,ui("#f5e9d6")),j(-v*.1,m*.3,2,1.9,3.1,c.dark,4);for(let et=0;et<7;et++){let z=et*.9,at=Math.cos(z)*v*.66,xt=Math.sin(z)*m*.62;ut(at,xt,1.5,c.dark),j(at,xt,1.35,1.2,2.9,c.pink,7),j(at,xt,1,2.1,3.5,ui("#ffb3c8"),7)}o.push([...X(0,0),2])}else if(y==="eiffel"){N(0,0,v,m,0,.3,c.stone),St(0,0,v*.86,m*.8,.36,c.gold,.35),J(0,0,v*.4,m*.5,.36,c.rub);let et=c.dark,z=m*.3;for(let at of[-1,1])for(let xt of[-1,1])for(let yt=0;yt<4;yt++)N(at*z*(.5-yt*.1),xt*z*(.5-yt*.1),.55,.55,.3+yt*1.5,1.9+yt*1.5,et);N(0,0,z,z,3,3.4,et),N(0,0,z*.6,z*.6,6.1,6.5,et),j(0,0,z*.32,6.5,13.5,et,4);for(let at of[-1,1])for(let xt=0;xt<4;xt++)N((xt-1.5)*v*.24,at*m*.46,v*.16,.7,.3,1.1,c.hedge);o.push([...X(0,0),7])}else if(y==="gym"){N(0,0,v,m,0,.28,c.stone),J(0,0,v*.92,m*.82,.33,c.org);let et=v<m,z=Math.max(v,m),at=Math.max(2,Math.round(z/3));for(let xt=0;xt<at;xt++){let yt=((xt+.5)/at-.5)*z*.9,qt=et?[0,yt]:[yt,0],Jt=qt[0],ue=qt[1];ut(Jt-.6,ue,1.9,c.yel),ut(Jt+.6,ue,1.9,c.yel),N(Jt,ue,1.4,.2,1.8,2,c.red)}}else if(y==="bbq"){q(r,ct(v,m,1),.26,c.stone);for(let et=0;et<4;et++){let z=(et%2-.5)*v*.5,at=((et>>1)-.5)*m*.5;N(z,at,1.5,.9,.3,1,c.wood),dt(z,at,et%2?c.white:c.org)}}else if(y==="petal"){q(r,ct(v,m,1.05),.24,c.stone),q(r,ct(v,m,.92),.3,c.grass);for(let et=0;et<6;et++){let z=et*1.047,at=Math.cos(z)*v*.24,xt=Math.sin(z)*m*.24;ut(at,xt,3.2,c.white),j(at,xt,2.1,4.2,3,c.white,9)}W(0,0,2.4,.4,c.rub)}});let u=(y,M)=>{let T=new ge(y.build(),M);return T.receiveShadow=!s,T},S=new sn({vertexColors:!0,side:Ye,emissive:16767392,emissiveIntensity:0}),_=new sn({vertexColors:!0,side:Ye,emissive:1620188,emissiveIntensity:.12}),p=u(r,S),x=u(a,_);return p.castShadow=!0,{meshes:[p,x],palms:l,lamps:o,night:[[_,"emissiveIntensity",.12,1],[S,"emissiveIntensity",0,.16]]}}var sd=19,je=()=>(sd=sd*16807%2147483647)/2147483647,Ih=i=>{let t=new ce(i);return[t.r,t.g,t.b]},Pr=1024,Lr=1696,Ii={A:[0,320],M:[320,80],N:[400,80],S:[480,352],X:[832,352],V:[1184,208],E:[1392,144],R:[1536,160]},Kl=(i,t)=>1-(Ii[i][0]+Ii[i][1]*(1-t))/Lr,Ch=null;function rd(i){if(Ch)return Ch;let t=i?.5:1,e=_=>{let p=document.createElement("canvas");p.width=Pr*_,p.height=Lr*_;let x=p.getContext("2d");return x.scale(_,_),[p,x]},[n,s]=e(t),[r,a]=e(t),[l,o]=e(t*.5),[h,c]=e(t*.5);s.fillStyle="#fff",s.fillRect(0,0,Pr,Lr),c.fillStyle="#00e600",c.fillRect(0,0,Pr,Lr),o.fillStyle="#05070c",o.fillRect(0,0,Pr,Lr),a.fillStyle="#05070c",a.fillRect(0,0,Pr,Lr);for(let _ of["A","S","X","V","E"]){let[p,x]=Ii[_],y=a.createLinearGradient(0,p+x,0,p);y.addColorStop(0,"#5c3c16"),y.addColorStop(.35,"#2c1d0c"),y.addColorStop(1,"#0c0a0c"),a.fillStyle=y,a.fillRect(0,p,Pr,x)}let d=["#ffd98c","#ffc769","#ffe9bd","#ffbf5c","#f6d9a4"],f=(_,p,x,y,M=.42,T)=>{s.save(),s.beginPath(),T?(s.moveTo(_,p+y),s.lineTo(_,p+x/2),s.arc(_+x/2,p+x/2,x/2,Math.PI,0),s.lineTo(_+x,p+y),s.closePath()):s.rect(_,p,x,y),s.lineWidth=4,s.strokeStyle="#fdfbf6",s.stroke();let v=s.createLinearGradient(_,p,_+x,p+y);if(v.addColorStop(0,"#4a5f6e"),v.addColorStop(.5,"#8fa9b8"),v.addColorStop(.56,"#50677a"),v.addColorStop(1,"#2c3a46"),s.fillStyle=v,s.fill(),s.clip(),s.fillStyle="rgba(255,255,255,.75)",s.fillRect(_+x/2-.8,p,1.6,y),s.fillRect(_,p+y*.34,x,1.4),s.restore(),c.fillStyle="#003000",c.fillRect(_,p,x,y),je()<M){let m=d[je()*5|0];a.fillStyle=m,a.fillRect(_,p,x,y),a.fillStyle="rgba(40,24,6,.55)",a.fillRect(_+x/2-1,p,2,y),je()<.35&&(o.fillStyle="#8c6c3e",o.fillRect(_,p,x,y))}else a.fillStyle="#141a26",a.fillRect(_,p,x,y)},g=(_,p,x,y=5,M=.2)=>{s.fillStyle="#fffdf8",s.fillRect(_,p,x,y),s.fillStyle=`rgba(40,34,26,${M})`,s.fillRect(_,p+y,x,3.5)},u=(_,p,x,y)=>{s.fillStyle="rgba(70,64,56,.28)",s.fillRect(_,p,x,y),s.fillStyle="#fffdf7",s.fillRect(_,p,x,2.5),s.fillRect(_,p+y-2.5,x,2.5);for(let M=2;M<x;M+=6)s.fillRect(_+M,p,2.2,y)};for(let _=0;_<8;_++){let p=_*128,x=_%4;{let y=Ii.A[0];s.fillStyle=["#ffffff","#f7f2e9","#fbf8f2","#f2ede4"][x],s.fillRect(p,y,128,320),s.fillStyle="rgba(70,60,48,.3)",s.fillRect(p,y,2,320),s.fillStyle="rgba(255,255,255,.9)",s.fillRect(p+3,y,7,320),s.fillRect(p+118,y,7,320),g(p,y,128,8,.3);for(let M of[86,168,246])g(p,y+M,128,5);x===1?(f(p+22,y+24,84,54,.5),f(p+22,y+104,84,56,.5),u(p+16,y+150,96,17)):x===3?(f(p+40,y+22,48,58,.5,1),f(p+40,y+102,48,60,.5,1),u(p+30,y+150,68,17)):(f(p+20,y+24,34,54),f(p+74,y+24,34,54),f(p+20,y+104,34,56),f(p+74,y+104,34,56),u(p+14,y+150,46,17),u(p+68,y+150,46,17)),f(p+20,y+184,34,54),f(p+74,y+184,34,54),s.fillStyle="#d9d0c0",s.fillRect(p+2,y+251,124,69),f(p+14,y+262,52,56,.6),s.fillStyle=x%2?"#5a4030":"#3f474d",s.fillRect(p+78,y+264,32,56),a.fillStyle="#ffdf9a",a.fillRect(p+70,y+262,5,9),a.fillRect(p+113,y+262,5,9)}for(let[y,M,T]of[["M","#566069","#434c54"],["N","#8f5f4b","#774c3b"]]){let v=Ii[y][0],m=s.createLinearGradient(0,v,0,v+80);m.addColorStop(0,T),m.addColorStop(1,M),s.fillStyle=m,s.fillRect(p,v,128,80),s.fillStyle="rgba(0,0,0,.14)";for(let b=8;b<80;b+=9)s.fillRect(p,v+b,128,1.6);s.fillStyle="#e9e5dc",s.fillRect(p,v,128,4),s.fillStyle="rgba(20,20,20,.35)",s.fillRect(p,v,2,80);for(let b of x===1?[64]:[37,91])s.fillStyle="#f6f3ec",s.fillRect(p+b-15,v+20,30,54),f(p+b-9,v+30,18,40,.35)}{let y=Ii.S[0],M=["#e9e3d8","#9c7360","#6f7276","#f4f1ea","#b08a72","#dcd6cb","#585c61","#c9a98c"][_];s.fillStyle=M,s.fillRect(p,y,128,352),s.fillStyle="rgba(0,0,0,.35)",s.fillRect(p,y,2,352);for(let v of[0,66,132,198,264])s.fillStyle="rgba(0,0,0,.28)",s.fillRect(p,y+v,128,4);for(let v of[14,80,146,212])if(f(p+14,y+v,x%2?100:60,46,.55),x%2===0){s.fillStyle="rgba(60,40,28,.55)";for(let m=0;m<6;m++)s.fillRect(p+84+m*6,y+v-4,3,54)}s.fillStyle="#2e3236",s.fillRect(p,y+268,128,84),f(p+8,y+296,112,54,.95);let T=["#c23b32","#e0a12c","#2f7d6b","#3b5f93","#b5482f","#7a4a8a","#d06a3a","#2f6f8f"][_];s.fillStyle=T,s.fillRect(p+10,y+276,108,15),a.fillStyle=T,a.fillRect(p+10,y+276,108,15),o.fillStyle=T,o.globalAlpha=.6,o.fillRect(p+10,y+276,108,15),o.globalAlpha=1}{let y=Ii.X[0];s.fillStyle="#ffffff",s.fillRect(p,y,128,352),s.fillStyle="rgba(70,50,30,.35)",s.fillRect(p,y,2,352),g(p,y,128,10,.3);for(let M of[76,146,214])g(p,y+M,128,5);for(let M of[20,88,156])for(let T of x===2?[20,52,84]:[24,74])f(p+T,y+M,x===2?24:30,50,.5,1);u(p+12,y+130,104,15),s.fillStyle="#efe6d6",s.fillRect(p,y+222,128,130);for(let M of[12,70])f(p+M,y+238,46,112,.95,1)}{let y=Ii.R[0];s.fillStyle=["#b9b5ab","#aaa79f","#c4bfb3","#b1aca2"][x],s.fillRect(p,y,128,160),s.strokeStyle="#ece8df",s.lineWidth=7,s.strokeRect(p+2,y+2,124,156),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(p+24,y+74,58,62),s.fillStyle="#e4dfd4",s.fillRect(p+18,y+66,56,60),_%3===0&&(s.fillStyle="#6f9a55",s.fillRect(p+84,y+14,32,50)),s.fillStyle="#d7dde0",s.beginPath(),s.arc(p+100,y+104,11,0,7),s.fill(),s.fillStyle="#8d9296",s.fillRect(p+90,y+132,20,12),s.fillRect(p+24,y+22,22,13)}}for(let _=0;_<4;_++){let p=_*256;{let x=Ii.V[0];s.fillStyle=["#ffffff","#faf6ee","#fdfbf6","#f5f0e6"][_],s.fillRect(p,x,256,208),g(p,x,256,7,.28),g(p,x+74,256),g(p,x+140,256);for(let y of[18,74,148,204])f(p+y,x+20,34,46),f(p+y,x+86,34,48);f(p+18,x+152,78,54,.6),f(p+160,x+152,78,54,.6),s.fillStyle="#4c3a2e",s.fillRect(p+112,x+150,32,58),s.fillStyle="#fff";for(let y of[104,146])s.fillRect(p+y,x+142,6,66);u(p+104,x+124,48,16),a.fillStyle="#ffdf9a",a.fillRect(p+98,x+156,5,9),a.fillRect(p+153,x+156,5,9)}{let x=Ii.E[0];s.fillStyle="#fbf8f1",s.fillRect(p,x,256,144),g(p,x,256,5,.2),g(p,x+50,256,4,.12),g(p,x+98,256,4,.12);for(let y of[40,116,192])for(let M of[14,62,108])je()<.7&&f(p+y,x+M,24,30,.4)}}let S=(_,p)=>{let x=new wi(_);return x.wrapS=zi,p&&(x.colorSpace=rn),x.anisotropy=8,x};return Ch={map:S(n,1),rough:S(h),lit:S(r,1),dim:S(l,1)}}var ux={"san-ho":{w:["#ffffff","#f8f6f2","#f3f4f4"],m:"M",r:["#59646d","#4d5860"]},"ngoc-trai":{w:["#ffffff","#faf7f0"],m:"M",r:["#4b5660","#566069"]},"hai-au":{w:["#f6e3d2","#f3d8c4","#f8ebdd"],m:"N",r:["#8f5f4b","#7f5342"]},"dao-dua":{w:["#f2e2c8","#eed9b8","#f6ead6"],m:"N",r:["#96644c","#85573f"]},"co-xanh":{w:["#f9f2e2","#f4ead4","#fbf7ec"],m:"M",r:["#5d6870","#6b7478"]},"cha-la":{w:["#f7efe0","#fbf6ec","#f0e4cf"],m:"N",r:["#8c6450","#a07058"]},"sao-bien":{w:["#fbf6ea","#f3ecdc","#ffffff"],m:"M",r:["#55616b","#64707a"]},"kinh-do":{w:["#f5ecd8","#efe2c6","#faf4e6"],m:"M",r:["#4a545c","#566068"]},"pho-bien":{w:["#ffffff","#f6f1e6"],m:"M",r:["#59646d"]},kt:{w:["#f6e6d2","#ecd5ba","#fbf1e2","#e2c8aa"],s:"S",h:6.5},lhk:{w:["#fbf1dc","#f6e7ca","#fff8ea"],m:"M",r:["#4d565e","#5a646c"]},ven:{w:["#f3d27a","#e9a06c","#f4e7c8","#a9cfe0","#e7b9a4","#f0c987","#c9dcc4","#f6efe0","#d98f78","#9fc1d9"],s:"X",h:6.4},"vinh-xanh":{w:["#ffffff","#faf7f0","#f4f1ea"],m:"M",r:["#5a656e","#6a747c"]},"dao-ngoc":{lw:3.3,ld:4.6,w:["#fbf6ea","#ffffff","#f3ecdc"],m:"M",r:["#5b6a78","#6d7a86"]},"vinh-tay":{w:["#f5e3b8","#f0d8a4","#f8eccf"],m:"M",r:["#4f5a62"]},"thoi-dai":{w:["#f3dcae","#efe0c0","#f7ead0"],m:"N",r:["#85573f","#96644c"]},"anh-duong":{w:["#ffffff","#f2efe9","#e9e2d6","#dfe3e5"],m:"M",f:1,h:5.5,r:["#454f57","#525c64"]},"thien-duong":{w:["#ffffff","#efe9df","#e6ddcf","#f6f3ee"],m:"M",f:1,h:5.5,r:["#4b555d"]},bien:{w:["#ffffff","#eef1f2","#e4e0d8","#f4efe6"],m:"M",f:1,h:5.3,r:["#4b555d"]},"fullton-edition":{w:["#efe8dc","#e3d8c8","#f7f2ea"],m:"M",r:["#4a4f54","#5a5f64"]},"fullton-regal":{w:["#e9dfce","#f3ecdf","#dccfbb"],m:"M",r:["#4c443e","#5d544c"]}};function ad(i,t,e,n){let s=new Ze,r=new Ze,a=ux[i],l=a.w.map(Ih),o=(a.r||["#555"]).map(Ih),h=e?3:1,c=(f,g,u,S,_,p,x,y,M,T,v,m)=>{if(s.quad(f,g,u,S,_,[x,Kl(p,M),y,Kl(p,M),y,Kl(p,T),x,Kl(p,T)],v),m){let b=s.c.length;for(let L=b-12;L<b-6;L++)s.c[L]*=m}},d=(f,g,u,S,_)=>{let p=r.p.length/3;for(let x of[f,g,u])r.p.push(...x),r.n.push(...S),r.c.push(..._),r.u.push(0,0);r.i.push(p,p+1,p+2)};return t.forEach(([f,g,u,S,_,p,x])=>{let y=_*Math.PI/180,M=Math.cos(y),T=Math.sin(y),v=-T,m=M,b=f-Qe,L=g-tn,R=p&&x,U=(G,O,X)=>[b+M*G+v*O,X,L+T*G+m*O];[[p,1],[x,-1]].forEach(([G,O])=>{if(!G)return;let X=a.s?.55:.75,q=O*(S/2-X),k=R?0:-O*(S/2-.5),N=[v*O,0,m*O],J=[-v*O,0,-m*O],V=G.reduce((dt,H)=>dt+H[1],0),W=(dt,H,ut,St,vt,ct=ut)=>O>0?[U(dt,ut,St),U(H,ut,St),U(H,ct,vt),U(dt,ct,vt)]:[U(H,ut,St),U(dt,ut,St),U(dt,ct,vt),U(H,ct,vt)],Z=-u/2;G.forEach(([dt,H])=>{let ut=H*u/V,St=Z;if(Z+=ut,dt===0||a.s){let vt=a.s==="X"?2.5:a.s?2:i==="kinh-do"?2.3:2.03,ct=Math.max(1,Math.round(ut/vt)),Xt=ut/ct,et=a.h||(i==="kinh-do"?5.3:4.9);for(let z=0;z<ct;z+=h){let at=Math.min(h,ct-z),xt=St+z*Xt,yt=xt+at*Xt,qt=et+(a.s?(je()*3|0)*.45-.4:(z%7===3||z===0||z+at>=ct?.32:0)+(je()-.5)*.16),Jt=l[a.s==="X"?(z/2|0)*7%l.length:je()*l.length|0],ue=.93+je()*.1,le=Jt.map(wt=>Math.min(1,wt*ue)),Me=je()*8|0,be=a.s||"A";c(...W(xt,yt,q,.1,qt),N,be,Me/8,(Me+at)/8,0,1,le,.7),R||c(...W(yt,xt,k,.1,qt),J,be,Me/8,(Me+at)/8,0,1,le,.7);let me=q,we=qt;if(!a.s&&!a.f){me=q-O*.62,we=qt+1.2;let wt=[v*O*.88,.47,m*O*.88];c(...W(xt,yt,q,qt,we,me),wt,a.m,Me/8,(Me+at)/8,0,1,[1,1,1])}if(c(...W(xt,yt,me,we,we,k),[0,1,0],"R",Me/8,(Me+at)/8,0,1,[1,1,1]),!e&&!a.s&&je()<.3){let wt=(xt+yt)/2,P=k+(me-k)*.35,Vt=we+.75,It=.42,Ft=[[wt-It,P-It],[wt+It,P-It],[wt+It,P+It],[wt-It,P+It]].map(mt=>{let ie=U(mt[0],mt[1],0);return[ie[0],ie[2]]});r.ring(Ft,we,Vt,[.86,.84,.8]),r.cap(Ft,Vt,[.62,.6,.57])}for(let[wt,P]of[[xt,-1],[yt,1]]){if(!(P<0&&z===0)&&!(P>0&&z+at>=ct))continue;let Vt=[M*P,0,T*P],It=U(wt,q,.1),Ft=U(wt,k,.1),mt=U(wt,q,qt),ie=U(wt,k,qt),bt=U(wt,me,we),Lt=U(wt,k,we),C=O*P>0;c(...C?[It,Ft,ie,mt]:[Ft,It,mt,ie],Vt,"E",0,.5,0,1,le,.72),we>qt&&c(...C?[mt,ie,Lt,bt]:[ie,mt,bt,Lt],Vt,"E",0,.1,.9,1,[.5,.5,.52].map((w,Q)=>a.m==="N"?[.56,.4,.33][Q]:w))}}}else{let vt=dt===2,ct=Math.max(1,Math.round(ut/(vt?4.9:6.2))),Xt=ut/ct,et=Math.min(vt?3.9:5.3,Xt-.75),z=Math.min(vt?3.6:3.3,Math.abs(q-k)-.6);for(let at=0;at<ct;at++){let xt=St+(at+.5)*Xt,yt=q-O*.25,qt=yt-O*z,Jt=(vt?4.3:4.15)+je()*.25;j(xt,yt,qt,et,Jt,O,vt)}}});function j(dt,H,ut,St,vt,ct,Xt){let et=l[je()*l.length|0].map(C=>C*(.95+je()*.05)),z=o[je()*o.length|0].map(C=>C*(.9+je()*.2)),at=dt-St/2,xt=dt+St/2,yt=(je()*4|0)/4,qt=[M,0,T],Jt=[-M,0,-T];c(...W(at,xt,H,.1,vt),N,"V",yt,yt+.25,0,1,et,.74),c(...W(xt,at,ut,.1,vt),J,"E",yt,yt+.25,0,1,et,.7);for(let[C,w,Q]of[[at,-1,Jt],[xt,1,qt]])c(...ct*w>0?[U(C,H,.1),U(C,ut,.1),U(C,ut,vt),U(C,H,vt)]:[U(C,ut,.1),U(C,H,.1),U(C,H,vt),U(C,ut,vt)],Q,"E",.3,.5,0,1,et,.7);let ue=.22,le=vt+(Xt?1.7:1.55),Me=Math.abs(H-ut)/2,be=(H+ut)/2,me=Math.max(.25,St/2-Me*.8),we=U(at-ue,H+ct*ue,vt),wt=U(xt+ue,H+ct*ue,vt),P=U(xt+ue,ut-ct*ue,vt),Vt=U(at-ue,ut-ct*ue,vt),It=U(dt-me,be,le),Ft=U(dt+me,be,le),mt=Me/Math.hypot(Me,le-vt),ie=[v*ct*.75,.66,m*ct*.75],bt=[-v*ct*.75,.66,-m*ct*.75],Lt=(C,w,Q,Et,Mt)=>r.quad(...ct>0?[C,w,Q,Et]:[w,C,Et,Q],Mt,[0,0,0,0,0,0,0,0],z);if(Lt(we,wt,Ft,It,ie),Lt(P,Vt,It,Ft,bt),ct>0?(d(wt,P,Ft,[M*.75,.66,T*.75],z),d(Vt,we,It,[-M*.75,.66,-T*.75],z)):(d(P,wt,Ft,[M*.75,.66,T*.75],z),d(we,Vt,It,[-M*.75,.66,-T*.75],z)),!e){let w=H+ct*.32,Q=vt+.25,Et=et.map(zt=>Math.min(1,zt*1.03));c(...W(dt-.75,dt+.75,w,.1,Q),N,"V",yt+.0977,yt+.1523,0,1,Et,.8);for(let zt of[-1,1]){let F=dt+zt*.75;c(...ct*zt>0?[U(F,w,.1),U(F,H,.1),U(F,H,Q),U(F,w,Q)]:[U(F,H,.1),U(F,w,.1),U(F,w,Q),U(F,H,Q)],zt>0?qt:Jt,"E",.02,.08,.5,.8,Et)}let Mt=U(dt-.75-.1,w,Q),Nt=U(dt+.75+.1,w,Q),Tt=U(dt,w,Q+.75),lt=U(dt,be,Q+.75),ot=U(dt-.75-.1,H-ct*.5,Q),Ot=U(dt+.75+.1,H-ct*.5,Q);ct>0?d(Mt,Nt,Tt,N,Et):d(Nt,Mt,Tt,N,Et),Lt(Nt,Ot,lt,Tt,[M*.6,.8,T*.6]),Lt(ot,Mt,Tt,lt,[-M*.6,.8,-T*.6])}}})}),(n||[]).forEach(([f,g,u])=>{let S=u*Math.PI/180,_=Math.cos(S),p=Math.sin(S),x=-p,y=_,M=f-Qe,T=g-tn,v=a.lw||4.3,m=a.ld||3.7,b=4.2+je()*.3,L=l[je()*l.length|0],R=o[je()*o.length|0].map(j=>j*(.9+je()*.2)),U=(j,dt,H)=>[M+_*j+x*dt,H,T+p*j+y*dt],G=(je()*4|0)/4,O=[[-v/2,m/2],[v/2,m/2],[v/2,-m/2],[-v/2,-m/2]],X=[[x,0,y],[_,0,p],[-x,0,-y],[-_,0,-p]];for(let j=0;j<4;j++){let dt=O[j],H=O[(j+1)%4];c(U(...dt,.1),U(...H,.1),U(...H,b),U(...dt,b),X[j],j%2?"E":"V",G,G+.25,0,1,L,.74)}let q=.25,k=b+1.8,N=.5,J=O.map(([j,dt])=>U(j+Math.sign(j)*q,dt+Math.sign(dt)*q,b)),V=U(-N,0,k),W=U(N,0,k),Z=[0,0,0,0,0,0,0,0];if(r.quad(J[0],J[1],W,V,[x*.7,.7,y*.7],Z,R),r.quad(J[2],J[3],V,W,[-x*.7,.7,-y*.7],Z,R),d(J[1],J[2],W,[_*.7,.7,p*.7],R),d(J[3],J[0],V,[-_*.7,.7,-p*.7],R),!e&&!a.lw){let j=(H,ut,St,vt)=>[[H,vt],[ut,vt],[ut,St],[H,St]].map(ct=>{let Xt=U(ct[0],ct[1],0);return[Xt[0],Xt[2]]}),dt=j(v/2,v/2+1.1,-m/2+.3,m/2-.6);r.ring(dt,.1,1.9,L),r.cap(dt,1.9,[.8,.78,.73])}}),[s.build(),r.build()]}function od(i){let t=i.map(r=>[r[0]-Qe,r[1]-tn]),e=new Ze,n=new Ze,s=t.reduce((r,a,l)=>{let o=t[(l+1)%t.length];return r+a[0]*o[1]-o[0]*a[1]},0);e.ring(t,0,5);{let r=e.p.length/3;t.forEach(a=>{e.p.push(a[0],5,a[1]),e.n.push(0,1,0),e.c.push(1,1,1),e.u.push(0,0)}),cs.triangulateShape(t.map(a=>new $t(...a)),[]).forEach(a=>{let[l,o,h]=a.map(d=>t[d]),c=(o[1]-l[1])*(h[0]-l[0])-(o[0]-l[0])*(h[1]-l[1])>0;e.i.push(...(c?a:[a[0],a[2],a[1]]).map(d=>r+d))})}return t.forEach((r,a)=>{let l=t[(a+1)%t.length],o=l[0]-r[0],h=l[1]-r[1],c=Math.hypot(o,h),d=-h/c,f=o/c,g=s>0?1.5:-1.5;n.quad([r[0],.55,r[1]],[l[0],.55,l[1]],[l[0]+d*g,.55,l[1]+f*g],[r[0]+d*g,.55,r[1]+f*g],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1]),n.quad([r[0],.1,r[1]],[l[0],.1,l[1]],[l[0],2.2,l[1]],[r[0],2.2,r[1]],[d,0,f],[0,0,0,0,0,0,0,0],[1,1,1])}),[e.build(),n.build()]}function ld({S:i,low:t,night:e,mat:n,box:s},[r,a]){let l=a[0]-r[0],o=a[1]-r[1],h=Math.hypot(l,o),c=Math.atan2(o,l),d=l/h,f=o/h,g=3.5,u=2.9,S=3.85,_=new Ze,p={},x="#f0e8d8",y="#b5382f",M="#d3cab9",T=N=>p[N]||(p[N]=Ih(N)),v=(N,J)=>[r[0]+d*N-f*J-Qe,r[1]+f*N+d*J-tn],m=N=>u+.7*Math.sin(Math.PI*Math.max(0,Math.min(1,N/h))),b=(N,J,V,W,Z,j,dt,H)=>s(_,_,...v(N,J),c,V,W,Z,j,T(dt),T(H||dt)),L=(N,J,V,W,Z)=>{let j=N.map(dt=>v(...dt));_.ring(j,J,V,T(W)),_.cap(j,V,T(Z||W))},R=(N,J,V,W=8)=>Array.from({length:W},(Z,j)=>[N+V*Math.cos((j+.5)/W*6.2832),J+V*Math.sin((j+.5)/W*6.2832)]),U=t?7:12,G=N=>m(h/2)+.9+(u+4.9-m(h/2)-.9)*(2*N/h-1)**2;for(let N=0;N<U;N++){let J=(N+.5)/U*h,V=m(J),W=h/U+.06;b(J,0,W,g*2,V-.7,V,y,M);for(let Z of[-1,1])b(J,Z*(g-.12),W,.24,V,V+.6,x),b(J,Z*(g+.05),W,.14,V-.5,V-.08,["#d8463a","#efb73a","#3d8cc0","#5aa75c","#e0793a"][N%5]),J>2&&J<h-2&&b(J,Z*(g+.22),.1,.1,V,G(J),y);N&&N<U-1&&b(J,0,W*.72,1.7,V,V+.5,x,"#6f8f45")}b(h/2,0,1.5,3.2,0,u,M);let O=[],X=[];for(let N of[0,h]){for(let dt of[-1,1]){let H=dt*(S+1.4);b(N,H,3.5,3.5,0,u,x),b(N,H,2.8,2.8,u,u+5,y);for(let vt of[-1,1])for(let ct of[-1,1])b(N+vt*1.25,H+ct*1.25,.8,.8,u,u+5,x);for(let vt of[-1,1])for(let[ct,Xt,et,z]of[[N+vt*1.42,H,.1,1],[N,H+vt*1.42,1,.1]])b(ct,Xt,et,z,u+.2,u+2.1,x),b(ct+(et<z?vt*.05:0),Xt+(et<z?0:vt*.05),et*.64,z*.64,u+.2,u+1.9,"#3a4a52"),b(ct,Xt,et,z*.9+.01,u+3.35,u+4.45,x);if(b(N,H,3.5,3.5,u+2.5,u+2.9,x),b(N,H,3.8,3.8,u+5,u+5.4,x),b(N,H,3.5,3.5,u+5.4,u+5.9,x,M),L(R(N,H,1.25),u+5.9,u+6.3,x),L(R(N,H,.98),u+6.3,u+7.7,y),L(R(N,H,1.22),u+7.7,u+8,x),L(R(N,H,.82),u+8,u+9.1,x),L(R(N,H,1.02),u+9.1,u+9.35,x),!t)for(let[vt,ct]of R(N,H,1.02))L(R(vt,ct,.16,4),u+6.3,u+7.7,x);let[ut,St]=v(N,H);O.push(new Ls(.92,t?8:14,t?4:7,0,6.2832,0,1.5708).scale(1,1.3,1).translate(ut,u+9.35,St)),X.push(new Pn(.13,1.9,5).translate(ut,u+11.4,St))}let J=t?8:16,V=Array.from({length:J+1},(dt,H)=>[S*Math.cos(Math.PI*H/J),u+.9+3.4*Math.sin(Math.PI*H/J)]),W=1.1,Z=[0,0,0,0,0,0,0,0],j=(dt,H,ut)=>{let[St,vt]=v(dt,H);return[St,ut,vt]};for(let dt=0;dt<J;dt++){let[H,ut]=V[dt],[St,vt]=V[dt+1];for(let Xt of[-1,1])_.quad(j(N+Xt*W,H,ut),j(N+Xt*W,St,vt),j(N+Xt*W,St,u+5),j(N+Xt*W,H,u+5),[d*Xt,0,f*Xt],Z,T(y));let ct=Math.hypot(H+St,ut+vt-2*u-1.8)||1;_.quad(j(N-W,H,ut),j(N-W,St,vt),j(N+W,St,vt),j(N+W,H,ut),[f*(H+St)/ct,-(ut+vt-2*u-1.8)/ct,-d*(H+St)/ct],Z,T("#8f2822"))}b(N,0,2.5,S*2,u+5,u+5.4,x);for(let dt of[-1,1])b(N+dt*1.1,0,.2,S*2,u+5.4,u+5.9,x)}let q=N=>Array.from({length:15},(J,V)=>[h+1+N*Math.cos((V/14-.5)*Math.PI),N*Math.sin((V/14-.5)*Math.PI)]);L(q(5.2),0,u-.5,y),L(q(6.9),u-.5,u,x,M),_.ring(q(6.8).map(N=>v(...N)),u,u+.6,T(x)),q(6.4).forEach((N,J)=>J%2||L(R(...N,.3,6),0,u-.5,x)),b(-2.7,0,2.6,12.6,0,u,y,M),b(-3.9,0,.2,12.6,u,u+.6,x);for(let[N,J]of[[-2.7,6.3],[h+2.2,6.9]])for(let V of[-1,1])for(let W=0;W<5;W++)b(N,V*(J+.35+W*.7),2,.74,0,u*(1-(W+1)/6),x);let k=(N,J,V)=>{let W=n(t,{roughness:.7,emissive:16758903,emissiveIntensity:0,...J}),Z=new ge(N,W);e.push([W,"emissiveIntensity",0,V]),Z.castShadow=Z.receiveShadow=!0,i.add(Z)};k(_.build(),{vertexColors:!0,side:Ye},.11),k(hi(O),{color:2574187,roughness:.4},.03),k(hi(X),{color:14727258},.3);for(let N of[-1,1])k(new Ds(new ds(Array.from({length:13},(J,V)=>{let W=V/12*h,[Z,j]=v(W,N*(g+.22));return new Y(Z,G(W),j)})),t?16:30,.15,5),{color:12595243},.1)}var jl=[[486.2,1247.9,85.1,10.2,157],[491.8,1261.2,85.2,9.7,157],[508.8,1300.9,84.8,9.6,157],[480.9,1235.5,85,8.5,157],[560.5,1216.1,62.4,10.3,158],[424.9,1305.1,63.7,9.7,157],[419.4,1291.8,63.6,9.7,157],[413.9,1278.6,63.3,9.7,157],[431.6,1318,61.5,9.9,157],[564.4,1230.4,58.3,9.7,157],[567.9,1244.8,54.4,10.1,157],[408.6,1266.2,63.8,8.3,157],[571.7,1258.7,49.8,9.9,157],[575.3,1272.8,45.8,9.7,157],[578.9,1286.9,41.6,9.9,156],[441.2,1329.2,50.3,9.1,159],[463.4,1337.1,22.9,9.7,155],[513.3,1315.8,85.7,9.7,157],[523.1,1327.4,77.5,9.7,158],[583,1301.2,34.9,9.7,158],[441.8,1342,19.1,4.9,158],[473.8,1343.5,26,4.9,159],[533.4,1333.8,65.8,4.9,158],[586.7,1311.9,36.3,4.9,157],[489,1295.2,52.4,4.9,158],[602.5,1241.3,119.5,9.7,83],[595.4,972.7,86.2,8.9,66],[444.1,854.5,74.6,9.9,67],[416.9,864.4,73,9.8,67],[570.7,981.1,81.7,8.6,67],[430.2,858.9,73.2,9.5,67],[558.5,986.2,81.8,8.5,67],[403.4,869.7,72.3,9.5,67],[546.5,991.3,81.7,8.4,67],[582.6,976,81.8,8.3,67],[580.4,1071.2,77.7,8.5,67],[625.9,1043,65.6,9.8,67],[616.5,1055.9,77.6,8.3,67],[390.4,873.8,72.2,7.9,67],[630.9,1123.2,43.2,8.5,67],[606.7,1133.4,43,8.5,67],[642.9,1118.4,43.6,8.3,67],[618.7,1128.3,43,8.3,67],[658.1,1118.1,32.9,10.3,67],[536.5,1000.3,40.2,7.7,67],[595.8,1140.1,38.1,8,67],[566.1,1070.3,38.1,7.7,67],[524.9,972.7,20.2,8,67],[577.2,1096.5,19.2,7.5,67],[650.1,1099.4,10.3,8.3,157],[640.7,1076.7,9.5,8.3,157],[557,1048.5,9.7,7.7,67],[545.8,1022.3,9.7,7.7,67],[457,847.8,71.6,9.1,64],[471,849,49.8,5.5,65],[537.1,826.5,55.2,6.1,68],[503.6,921.2,65.9,5.5,66],[513.6,915.7,67.3,8.5,66],[549.8,897.7,73.7,8.5,68],[561.1,893.8,72.4,6.7,69],[483.2,844.9,56.7,9.1,68],[495.3,840.4,56.3,9.1,68],[509.9,834.9,56.2,9.1,68],[522.7,830,56.1,9.1,68],[490.5,923.6,69.7,5.5,69],[523.4,1000.9,79.4,5.5,68],[557.4,1081.8,74.5,5.5,67],[394.3,1048.1,71.1,9.7,157],[405.8,1074.4,71.6,9.5,157],[400,1061.2,71.6,9.4,157],[376.8,1006.1,71.5,9.1,157],[323.6,881.4,71.8,9,157],[351.4,946.8,71.7,9,157],[329,894,71.4,9,157],[333.8,1089.2,64,9.7,157],[339.3,1102.7,63.5,9.7,157],[316.8,1049.5,63.7,9.6,157],[328,1076.1,63.5,9.6,157],[334.6,906.7,71,8.5,157],[322.3,1062.8,63.2,9.6,157],[410.8,1086.9,71.9,7.9,157],[371.3,994.1,71.5,7.9,157],[310.5,1034.5,63.5,8.9,157],[356.6,959,71.1,7.9,157],[361.4,970.6,71.4,7.8,157],[366.6,982.4,71.3,7.7,157],[286.3,974.4,60.7,8.9,157],[275.1,946.6,59.5,9,157],[280.2,959.4,60.1,8.8,157],[265.1,921.2,58.7,9,157],[260,908.4,57.9,9.1,157],[344.6,1115.1,63.7,8.3,157],[270.1,934.1,59.1,8.6,157],[305.3,1022.2,63.2,8,157],[300.6,1010.4,62.7,8,157],[296.4,998.3,61,8.1,157],[291.5,986.5,60.6,8,157],[337.3,937.2,52.3,5.4,157],[410.3,976.9,36.9,5,67],[396.1,943,36.9,4.9,67],[392.9,1035.2,26.4,5.2,157],[445.6,1060,30.4,4.5,67],[374.9,1042.9,13.3,5.2,157],[369.4,878,37.9,5.5,66],[433.2,1139.7,71.4,8.9,157],[450.6,1181,71.8,8.9,157],[461.5,1206.3,71.4,8.8,157],[456.1,1193.7,71.2,8.7,157],[417.9,1103.1,71.5,8.5,157],[372.5,1180.7,63.2,9.6,157],[377.8,1194.1,63.7,9.4,157],[466.5,1218.7,71.9,8.3,157],[384.7,1209,63.5,9.4,158],[395.3,1234.4,63.5,9.2,157],[422.9,1115.2,71.3,8.1,157],[427.9,1127.3,71.3,8.1,157],[366.7,1167.8,63.6,9.1,157],[389.8,1221.8,63.4,9.1,157],[361.5,1155.4,64,8.6,157],[356.8,1143.5,63.2,8.6,157],[400.2,1246.7,64.3,8.3,157],[351.7,1131.4,63.4,8.4,157],[436.6,1171.4,52.2,5.3,157],[463.1,1095.5,27.6,4.9,68],[497.8,1182.9,46.2,5.5,69],[713.2,881.6,60.9,10.4,157],[718.7,894.9,61,10.3,157],[780.8,1041.4,61,10.3,157],[730,921.3,61.1,10.3,157],[724.5,908.1,61,10.3,157],[735.6,934.7,61,10.2,157],[741.1,947.8,60.9,9.9,157],[747.9,963.4,60.3,9.7,157],[753.2,976.1,60.8,9.3,157],[758.4,988.4,60.7,9.2,157],[706.8,866.6,61,9.1,157],[837.2,1017.8,53.4,10.2,156],[763.6,1000.8,60.4,8.8,157],[786.1,1054.2,60.9,8.7,157],[830.6,1002.1,53.3,9.9,157],[791.3,1066.2,61,8.6,157],[804.3,939.4,53.1,9.8,157],[797.8,924,53,9.6,157],[825.2,989.4,53.1,9.4,158],[814.7,964.7,52.9,9.2,157],[809.4,952.3,52.9,9.1,157],[819.9,977,52.8,9.1,157],[842.6,1030.2,53.6,8.8,157],[847.7,1042.3,53.2,8.7,157],[795.9,1077.5,61.5,7.2,157],[852.7,1053.5,53.6,7.7,157],[693.6,928.8,81.7,3.5,67],[785.4,1023.2,37.7,6.1,157],[722.1,996,49.6,3.5,67],[752.3,1067.5,12.2,3.5,68],[757,1078.4,12.3,3.4,67],[738.5,783,48.4,8.5,159],[743.4,795.8,52.7,9.7,158],[748.5,808.9,50.3,5.5,159],[753.4,820.4,50.7,5.5,157],[757.7,831.1,50.5,9.7,158],[762.8,843.3,51.1,9.7,158],[770.5,855.7,52.6,9.1,160],[687.4,833.5,70.7,5.5,158],[697.4,843.6,60,4.9,157],[701.7,853.6,60.9,9.7,158],[668.2,874.9,34.7,5.5,68],[691.9,800.1,37.4,4.9,158],[892.4,1336.1,64.1,9.4,111],[879.9,1331.4,64,9.4,111],[867,1326.6,64.1,9.3,111],[918.3,1346.1,64,9.2,111],[828.4,1311.6,64.5,9.1,111],[931.1,1350.8,64.1,9.1,111],[905.6,1341.2,64,9.1,111],[877.3,1260.9,56.8,9.5,111],[902.8,1270.8,56.9,9.4,111],[890.1,1266.1,56.8,9.4,111],[941.7,1285.8,56.4,9.4,111],[864.5,1256.1,56.8,9.3,111],[954.3,1290.7,57.1,9.2,111],[851.7,1251.2,56.5,9.3,111],[961.8,1233.3,46.9,9.6,111],[943,1355.5,63.7,6.9,111],[884.7,1203.6,47.1,9.3,111],[974.5,1238.2,46.9,9.3,111],[910.2,1213.5,47,9.3,111],[948.8,1228.3,46.7,9.3,111],[936.1,1223.5,46.9,9.2,111],[897.5,1208.8,46.7,9.2,111],[923.2,1218.2,46.9,9.1,111],[817.2,1307.5,64.3,6.1,111],[971.2,1203.7,61.1,6.4,21],[965.9,1295.2,56.5,6.6,111],[985.9,1242.5,46.9,6.3,111],[915,1182.3,50.8,5.8,21],[856,1202.5,28.4,3.7,111],[872.9,1167.4,10.1,7.2,21],[882.3,1170.4,10.2,6.3,22],[863.6,1182.7,14.3,3.9,110],[681.2,1101.6,45.2,8.9,67],[716.9,1086.2,44.6,8.7,67],[728.8,1081.4,45.1,8.1,67],[648.4,924.5,38,8.9,67],[665.3,964.6,38,8.8,66],[612.8,939.5,37.9,8.8,68],[629.8,979.8,38.1,8.7,67],[669.6,1106.1,44.7,7.4,67],[660.5,919.3,38.2,8.5,67],[631.4,884.4,34.5,8.7,67],[595.7,899.4,34.6,8.6,67],[643.3,879.4,34.6,8.3,67],[617.9,984.7,37.9,7.5,67],[584.3,904.4,34.5,7.4,67],[701.9,1050.2,24.6,8.9,67],[582.4,867.9,24.8,8.6,67],[666.1,1065.3,24.3,8.7,67],[618.1,853,24.6,8.6,67],[713.6,1045.1,24.3,8.3,68],[630,848,24.7,8,68],[570.8,873,24.9,7.4,68],[673.6,950.7,19.2,8.5,69],[680.8,968.2,19.4,8.5,65],[604.7,953.2,19.1,7.5,68],[597.5,935.9,19.2,7.4,65],[656.8,1075.8,12.4,7,68],[602,859.4,26.7,4.9,65],[588.2,865.8,26.7,4.9,65],[616.5,890.5,36.1,4.9,65],[602.8,896.9,36.1,4.9,65],[635,929.9,39.4,4.9,65],[621.2,936.4,39.4,4.9,65],[653.5,969.4,39.3,4.9,65],[639.7,975.8,39.3,4.9,65],[692.9,1053.6,25.9,4.9,65],[679.2,1060.1,25.9,4.9,65],[709.4,1088.9,46.1,4.9,65],[695.7,1095.3,46.1,4.9,65],[956.4,808,116,5.5,65],[988,881.3,38.2,5.5,68],[624.9,760.9,13.6,5,67],[646,753.4,36.6,5.7,-16],[642.4,760.7,23.3,4.6,-22],[661.2,755.6,11.4,5.5,-22],[668.7,748.1,13.6,6.4,67],[638.4,792.4,34.3,5.2,67],[642.3,790.7,34.3,3.9,67],[650.4,787.3,34.3,3.6,67],[655.6,785.1,34.3,3.6,67],[664.8,783.6,29.8,4.1,67],[670,781.4,29.8,4.1,67],[676.8,769.2,13.4,7.5,67],[688.1,779.6,20.4,6.1,-23],[691,786.3,20.4,4.8,-23],[707.3,736.7,13.1,6.1,67],[714.3,753.4,12.8,6.1,67],[725.4,726.8,31.1,5.2,-18],[728,732.9,30.9,4.6,-23],[731.8,741.8,30.9,5.5,-23],[734.7,748.7,30.9,5.2,-23],[714.8,768.3,20.4,6.1,-23],[718,774.8,19.6,4.8,-23],[741,756.9,27,5.7,-23],[743.9,763.7,27,5,-23],[762,734.8,43.2,4.6,67],[650.3,828.1,20.2,5.7,67],[659.7,824.1,20.2,3.9,67],[665.2,821.8,20.2,3.9,67],[672.5,818.7,20.2,5.7,67],[774.7,870.5,46.8,5,-21],[778.4,878.6,47.7,5,-22],[782,886.3,48.6,5,-22],[785.7,894.3,49.6,5,-22],[789.3,902,50.5,5,-22],[793,910,51.5,5,-22]],cd=[[784.8,772,39,2.11],[784.2,783.6,39,1.21],[798.8,759,39,-.42],[809.1,752.9,39,-.46],[828.3,745.3,39,-.35],[839.2,739.8,39,-.17],[857.8,741.3,39,.09],[867.5,749.5,39,1.19],[915.6,760.5,39,.22],[925,769.6,39,1.22],[913.8,797.6,39,-.65],[920.8,792.1,39,-.43],[941.5,811.6,39,1.16],[941.5,823.5,39,2.03],[939.6,857,39,-.74],[946,850.9,39,-.55],[965.8,880.1,39,.27],[975,888.6,39,1.18],[962.8,911.8,39,-.74],[969.8,905.6,39,-.47],[988,919.3,39,1.23],[987.1,932.1,39,2.09],[959.8,973.2,39,1.26],[958.8,985.4,39,2.08],[943.3,1016.8,39,-.37],[951.5,1007.6,39,-1.39],[878.8,1006.7,39,1.14],[887.9,1015.2,39,.2],[909.8,1025.8,39,.48],[922.3,1025.2,39,-.57],[424.1,922.7,39,-1.26],[433.3,913.5,39,-.34],[444.9,971.3,39,.53],[455.8,972.6,39,-.3],[424.8,951.2,39,1.22],[447,1005.2,39,.98],[479.2,1019.5,39,1.06],[467.9,1053.8,39,1.22],[489.6,1078.8,39,-1.48],[496.3,1069.7,39,-.42],[512.4,1130.5,39,.52],[525.5,1131.2,39,-.36],[491.1,1107.4,39,1.23],[735,1247,51,-.09],[752.8,1262.9,51,1.45],[725.1,1271.1,51,1.45],[740.2,1290,51,-.26],[699.6,1319.8,51,-.22],[704.6,1342.9,51,-.22],[780.7,1312.8,51,.77],[760.8,1329.4,51,-.2],[733.1,1321.2,51,1.35]],hd=[[[801.2,810.7],[811.5,800.4],[843.2,786.4],[861.4,782.7],[868.7,786.4],[900.4,837.5],[934.5,910.5],[940.6,942.8],[931.4,956.8],[887.6,975],[868.1,973.8],[861.4,967.1],[834.7,908.1],[824.9,864.9],[802.4,821.1]],[[849.9,871],[859,863.7],[882.7,858.8],[886.4,867.9],[883.3,888],[891.9,900.2],[875.4,904.4],[873.6,897.1],[855.4,886.2]],[[869.4,900.2],[881.5,920.3],[873.6,931.8],[868.7,908.1]],[[873.6,934.9],[893.7,924.5],[912,920.3],[904,934.9],[893.7,940.9],[875.4,939.7]],[[893.7,895.3],[898.6,895.9],[904.7,915.4],[893.7,902]],[[1079.6,1141.9],[1057.9,1103],[1044.3,1093.9],[1037.3,1102.8],[1011.6,1111.2],[978,1112.3],[975.6,1116.5],[1010.5,1121.2],[1047.1,1108.6],[1055.9,1116.7],[1050.7,1131],[1013.4,1142.2],[969.6,1137.8],[967.3,1142.5],[1016.6,1155.3],[1061.7,1139],[1073.2,1147.4],[1070,1161.7],[1016.2,1176.3],[960.8,1163.2],[955.5,1171.5],[1027.9,1197.8],[1037,1183.2],[1076.1,1162.9]],[[1023.6,1003.5],[859.2,1068.6],[862,1101.9],[879.4,1131.9],[879.1,1144.7],[947.7,1167.6],[949.1,1159.3],[897.5,1131.9],[866.8,1085.2],[872.4,1073],[885.9,1072.9],[910.3,1115.9],[959,1139.5],[959.3,1134.6],[925.6,1111.2],[913.2,1096.9],[900.1,1067.1],[906.2,1057.9],[916.7,1057.8],[934.8,1091.9],[966.4,1114.2],[967.8,1108.5],[941.9,1083.4],[928.1,1060.7],[928.7,1054],[933.1,1046.4],[949.1,1048.2],[959.4,1073],[976.3,1087.3],[978.4,1080.3],[964.4,1052.3],[970.4,1035.7],[982.6,1026.3],[1009.9,1027.7],[1020.4,1054.3],[1018,1070.3],[1008.3,1078],[987.6,1083.7],[985.4,1091.4],[1007,1090.8],[1030.6,1078.6],[1041.4,1084]],[[179.2,872.8],[394.6,1369.4],[592.4,1357.8],[616.8,1397.4],[629,1397.4],[617.4,1381],[615,1353],[596.7,1334.7],[529.8,1357.2],[461.6,1361.5],[423.9,1357.2],[395.3,1343.8],[375.8,1322.5],[187.7,872.8]],[[703.4,1363.9],[712.2,1360.8],[723.8,1366.5],[723.7,1384.8],[733.7,1395.9],[735.4,1405.2],[726.4,1415.8],[699.7,1403.5],[699,1397.2],[715.6,1390],[717,1384.3]]],Ph=[[[523.7,772.4],[593.7,758.4],[618.6,818],[552.9,845.4],6],[[207.2,846.6],[302.1,826.5],[319.2,868.5],[226.7,907.5],4],[[1100.6,1253.2],[1155.4,1274.5],[1142,1299.4],[1086,1277.5],7]];var[qi,Yi]=[600,480],Lh=[-874,372],dx=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e);return[[-n/2,s/2],[n/2,s/2],[n/2,-s/2],[-n/2,-s/2]].map(([l,o])=>[i+l*r-o*a,t+l*a+o*r])},ud=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},px=(i,t)=>{let e=i.reduce((n,s)=>[n[0]+s[0]/i.length,n[1]+s[1]/i.length],[0,0]);return i.map(n=>{let s=Math.hypot(n[0]-e[0],n[1]-e[1]);return[e[0]+(n[0]-e[0])*(1+t/s),e[1]+(n[1]-e[1])*(1+t/s)]})},pn=Math.PI/180,fd=(i,t)=>t>745&&i>40&&i<1240&&t<1440,_e={O:[qi,Yi],R:[150,-290,900,1086],eco:Lh,STYLE:{mel:["#d9cfc2","#5b4b41","#41505b","#f0e8dc","#8a5f45"],cty:["#e6e4de","#56626a","#4a6472","#f6f4ee","#3a7ca5"],"vinh-xanh":["","","","#fff","#2f9a72"],"dao-ngoc":["","","","#fff","#2f8fa8"],"vinh-tay":["","","","#fff","#c98a3a"],"thoi-dai":["","","","#fff","#b0603c"],"anh-duong":["","","","#fff","#dba12c"],"thien-duong":["","","","#fff","#3f7fc0"],bien:["","","","#fff","#4a9ab5"],ven:["","","","#fff","#c2547a"],"fullton-edition":["","","","#fff","#7a5c8f"],"fullton-regal":["","","","#fff","#5c4a78"]},FIN:{mel:2,cty:2},SITE:[[172,420],[172,212],[176,140],[420,128],[545,96],[604,-44],[640,-150],[716,-262],[930,-262],[958,-70],[990,140],[1022,300],[1024,520],[960,630],[800,722],[700,760],[600,772],[400,774],[262,650],[200,520]],cl:[],thuyen:[[250,375],[226,408],[322,350],[400,345],[600,480],[622,520],[690,674],[760,648],[835,600],[560,250],[640,236]],nen({g:i,k:t,X:e,Y:n,path:s,fill:r,spline:a,rect:l,E:o}){let h=(c,d,f)=>{s(i,c),i.strokeStyle=f,i.lineWidth=d*t,i.stroke()};o.dx.forEach(c=>{h(c,3.4,"#a8a795"),h(c,2,"#8d8f8a")}),o.bl.forEach(([,,,c])=>r(px(c,7),"#cfc9bb")),r([[367,447],[402,531],[352,553],[316,470]].map(c=>c),"#8aa86a"),r([[443,614],[477,695],[430,715],[394,634]],"#8aa86a"),r([[403,534],[438,612],[366,642],[331,563]],"#8aa86a"),r(o.ttdat,"#a7a884"),s(i,o.ttdat,1),i.strokeStyle="#d6cfbf",i.lineWidth=2*t,i.stroke(),r([[719,436],[795,402],[812,440],[736,474]],"#8fae70"),Object.entries(o.ranh).forEach(([c,d])=>{r(d,{ven:"#d9cdb6","dao-ngoc":"#8fa873"}[c]||"#b9b5a4"),s(i,d,1),i.strokeStyle="#d3ccbc",i.lineWidth=2*t,i.stroke()}),o.dno.forEach(([c,d])=>h(d,c+2.2,"#d3ccbc")),o.dno.forEach(([c,d])=>h(d,c,"#7f8386"));for(let[c,d]of Object.entries(o.kn)){let f=c==="ven";f||d.forEach(g=>r(l(g[0],g[1],g[4]*pn,g[2]+2.6,g[3]+2.6),"#d0cabb")),d.forEach(g=>r(l(g[0],g[1],g[4]*pn,g[2]+.8,g[3]+.6),f?"#c8bfae":"#86a065"))}Object.values(o.nt).forEach(c=>c.forEach(([d,f,g])=>r(l(d,f,g*pn,5.2,7),"#86a86a"))),o.cv.forEach(c=>{r(c,"#7fa65a"),s(i,c,1),i.strokeStyle="#e6dfcf",i.lineWidth=1.4*t,i.stroke();let d=c.reduce((f,g)=>[f[0]+g[0]/c.length,f[1]+g[1]/c.length],[0,0]);s(i,a(c.map(f=>[d[0]+(f[0]-d[0])*.62,d[1]+(f[1]-d[1])*.62])),1),i.strokeStyle="#ece5d4",i.lineWidth=1.2*t,i.stroke()}),r(o.pb,"#6f9a52");{let c=o.water.find(f=>f[0]==="lake")[1],d=a(c);s(i,d,1),i.strokeStyle="#eadfc4",i.lineWidth=26*t,i.stroke(),i.strokeStyle="#f4ead0",i.lineWidth=20*t,i.stroke()}r(l(634,592,-23*pn,62,54),"#dcd0b6"),[[655,575,14],[610,575,9],[650,545,8]].forEach(([c,d,f])=>{i.beginPath(),i.arc(e(c),n(d),f*t,0,7),i.fillStyle="#6f9a52",i.fill()}),i.beginPath(),i.arc(e(o.vom[0]),n(o.vom[1]),17*t,0,7),i.fillStyle="#e9dfc9",i.fill(),r(o.qtv,"#e6dac4"),r(o.baixe,"#8b8f90");{let[c,d,f,g]=o.baixe;for(let u=1;u<9;u++){let S=u/9,_=(p,x)=>[p[0]+(x[0]-p[0])*S,p[1]+(x[1]-p[1])*S];h([_(c,d),_(g,f)],.4,"#dfe2e0")}}},nen2({g:i,k:t,X:e,Y:n,E:s}){{let[r,a]=s.vx;for(let[l,o]of[[14,"#d3ccbc"],[12.4,"#62676b"],[7.6,"#d3ccbc"],[6.8,"#6f9d4d"],[2.6,"#d9a441"]])i.beginPath(),i.arc(e(r),n(a),l*t,0,7),i.fillStyle=o,i.fill()}{let[r,a]=s.hoa,l=8;i.save(),i.translate(e(r),n(a)),i.beginPath(),i.arc(0,0,l*t,0,7),i.fillStyle="#efe6d2",i.fill();for(let o=0;o<12;o++)i.save(),i.rotate(o/12*6.283),i.beginPath(),i.ellipse(0,-l*.55*t,l*.2*t,l*.42*t,0,0,7),i.fillStyle=o%2?"#b9a27e":"#d7c6a4",i.fill(),i.restore();i.restore()}},dem({n:i,nk:t,RX:e,RY:n,E:s}){i.shadowBlur=0;let r=(l,o)=>{i.beginPath(),l.forEach((h,c)=>i[c?"lineTo":"moveTo"]((h[0]-e)*t,(h[1]-n)*t)),i.closePath(),i.fillStyle=o,i.fill()},a=(l,o,h)=>{i.beginPath(),l.forEach((c,d)=>i[d?"lineTo":"moveTo"]((c[0]-e)*t,(c[1]-n)*t)),i.strokeStyle=h,i.lineWidth=o*t,i.stroke()};Object.entries(s.ranh).forEach(([l,o])=>r(o,l==="ven"?"#9a5f26":l==="dao-ngoc"?"#17200f":"#2a210f")),s.dno.forEach(([l,o])=>a(o,l+2,"#7d4d1e"));for(let l of Object.values(s.kn))l.forEach(o=>r(dx(o[0],o[1],o[4]*pn,o[2],o[3]),"#1c1108"));s.cv.forEach(l=>r(l,"#3c2c12")),r(s.pb,"#3a2c14"),r(s.qtv,"#8a5a24")},chiem({op:i,o:t,rect:e,E:n}){Object.entries(n.ranh).forEach(([s,r])=>{s!=="dao-ngoc"&&(i(r,1),t.fill())}),Object.values(n.nt).forEach(s=>s.forEach(([r,a,l])=>{i(e(r,a,l*pn,6.4,7),1),t.fill()})),n.kn["dao-ngoc"].forEach(s=>{i(e(s[0],s[1],s[4]*pn,s[2]+2,s[3]+2),1),t.fill()}),n.dno.forEach(([s,r])=>{i(r),t.lineWidth=s+1.6,t.stroke()}),n.dx.forEach(s=>{i(s),t.lineWidth=4,t.stroke()}),i(n.pb,1),t.fill(),i(n.baixe,1),t.fill(),i(n.qtv,1),t.fill(),n.xuong.forEach(s=>{i(s,1),t.fill()}),i(e(...n.sanh.slice(0,2),n.sanh[4]*pn,n.sanh[2]+8,n.sanh[3]+8),1),t.fill(),t.beginPath(),t.arc(n.vx[0]-_e.R[0],n.vx[1]-_e.R[1],14,0,7),t.fill();{let[s,r]=n.cauDT,a=Math.hypot(r[0]-s[0],r[1]-s[1]);i(e((s[0]+r[0])/2,(s[1]+r[1])/2,Math.atan2(r[1]-s[1],r[0]-s[0]),a+17,17),1),t.fill()}},cay({add:i,scat:t,inP:e,rnd:n,low:s,tp:r,pp:a,free:l,along:o,E:h}){let c=s?.55:1,d=(S,_,p=r,x=.7,y=()=>!0)=>{let M=S.map(U=>U[0]),T=S.map(U=>U[1]),v=Math.min(...M),m=Math.max(...M),b=Math.min(...T),L=Math.max(...T),R=(m-v)*(L-b)*_*c;for(let U=0;U<R;U++){let G=v+n()*(m-v),O=b+n()*(L-b);e(S,G,O)&&y(G,O)&&p.push([G,O,x+n()*.55])}},f=(S,_)=>!h.nk.some(p=>Math.hypot(p[1]-S,p[2]-_)<Math.max(p[3],p[4])*.62+1.5),g=h.water.find(S=>S[0]==="lake")[1],u=(S,_)=>f(S,_)&&!e(g,S,_)&&!g.some(p=>Math.hypot(p[0]-S,p[1]-_)<11)&&Math.hypot(S-h.vom[0],_-h.vom[1])>17;h.cv.forEach(S=>d(S,.05,r,.65,f)),d(h.pb,.034,r,.8,u),d(h.pb,.016,a,.95,(S,_)=>f(S,_)&&!e(g,S,_)&&Math.hypot(S-h.vom[0],_-h.vom[1])>17),h.xanh.forEach(([S,_])=>_&&t(S,_)),h.lang.forEach(S=>t(S,.03)),h.lots.forEach(S=>t(S,.012)),o(h.roads[0][1],0,s?9:5,(S,_)=>Math.hypot(S-h.vx[0],_-h.vx[1])>15&&r.push([S,_,.75+n()*.3])),o([[462,375],[500,359],[541,341],[568,329]],1.6,s?7:3.4,(S,_)=>r.push([S,_+n()*2,.9+n()*.4]));for(let S=0;S<10;S++){let _=S*.628;a.push([h.vx[0]+Math.cos(_)*4.6,h.vx[1]+Math.sin(_)*4.6,.9])}},rieng({S:i,mat:t,low:e,night:n,Geo:s,col:r,box:a,rnd:l,E:o,inst:h,vm:c,o3:d,cT:f}){let g=(x,y,M,T,v=0)=>(x.position.set(y-qi,M,T-Yi),x.rotation.y=v,x.castShadow=!0,x.receiveShadow=!0,i.add(x),x),u=new s,S=(x,y,M,T,v,m,b,L,R)=>a(u,u,x-qi,y-Yi,M,T,v,m,b,r(L),r(R||L));{let x=[];for(let[v,m]of Object.entries(o.kn)){let b=e?15:v==="ven"?6.4:5.6;m.forEach(L=>{let R=L[4]*pn,U=Math.cos(R),G=Math.sin(R);[[L[5],1],[L[6],-1]].forEach(([O,X])=>{if(!O)return;let q=X*(L[3]/2+.75);for(let k=-L[2]/2+1.2+l()*2;k<L[2]/2-.6;k+=b*(.8+l()*.4))x.push([L[0]+k*U-q*G,L[1]+k*G+q*U,.55+l()*.35])})})}let y=new Hi(1.15,0),M=y.attributes.position,T=[];for(let v=0;v<M.count;v++){let m=(M.getY(v)+1.15)/2.3;T.push(.13+m*.24,.24+m*.27,.1+m*.1)}y.setAttribute("color",new ve(T,3)),h(y,c,x,(v,m,b)=>{d.position.set(v[0]-qi,v[2]*1.9,v[1]-Yi),d.rotation.set(0,l()*6.28,0),d.scale.set(v[2],v[2]*1.25,v[2]),b.setColorAt(m,f.setHSL(.19+l()*.11,.2+l()*.25,.66+l()*.3))})}if(!e){let x=[];for(let[y,M]of Object.entries(o.kn))y!=="ven"&&y!=="fullton-regal"&&y!=="dao-ngoc"&&M.forEach(T=>{let v=T[4]*pn,m=Math.cos(v),b=Math.sin(v);[[T[5],1],[T[6],-1]].forEach(([L,R])=>{if(!L)return;let U=R*(T[3]/2+1.9);for(let G=-T[2]/2+2;G<T[2]/2-2;G+=2.1)l()<.09&&x.push([T[0]+G*m-U*b,T[1]+G*b+U*m,v])})});{let[y,M,,T]=o.baixe;for(let v=0;v<60;v++){let m=(v%12+.5)/12,b=(Math.floor(v/12)+.5)/5;l()<.6&&x.push([y[0]+(M[0]-y[0])*m+(T[0]-y[0])*b,y[1]+(M[1]-y[1])*m+(T[1]-y[1])*b,2.2])}}h(hi([new dn(1.55,.42,.72).translate(0,.36,0),new dn(.85,.32,.64).translate(-.08,.72,0)]),t(e,{roughness:.4}),x,(y,M,T)=>{d.position.set(y[0]-qi,0,y[1]-Yi),d.rotation.set(0,-y[2],0),d.scale.setScalar(1),T.setColorAt(M,f.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][l()*6|0]))})}{let[x,y,M]=o.vom,T=t(e,{color:16184298,roughness:.55,emissive:16769192,emissiveIntensity:0}),v=t(e,{color:14275266,roughness:.7});n.push([T,"emissiveIntensity",0,.35]),g(new ge(new an(M*.96,M*.96,2.4,28,1,!0),v),x,1.2,y);let m=g(new ge(new Pn(M+1.2,4.6,32),T),x,4.6,y);m.scale.y=1,g(new ge(new an(1.6,2,1.4,12),T),x,7.2,y);let b=t(e,{color:10119999,roughness:.9}),L=t(e,{color:15182140,roughness:.7});[[612,583,618,592,6],[617,579,606,590,7.5],[661,556,652,560,6],[664,584,655,579,7],[652,585,648,578,5]].forEach(([G,O,X,q,k],N)=>{let J=[X-G,q-O],V=[-J[1]*.45,J[0]*.45],W=[0,.12,.28,.44,.6,.78,1].map(j=>{let dt=Math.sin(j*9)*(N%2?1:-1);return new Y(G+J[0]*j+V[0]*dt-qi,k*(1-j)**1.15+.6,O+J[1]*j+V[1]*dt-Yi)}),Z=new ge(new Ds(new ds(W),e?14:30,.6,5),t(e,{color:["#f2c32f","#2f74c9","#e23b34","#2aa57a","#e8772e"][N],roughness:.35}));Z.castShadow=!0,i.add(Z),g(new ge(new dn(2.2,k,2.2),b),G,k/2,O,.4),g(new ge(new Pn(2.2,1.8,4),L),G,k+1.1,O,.4+Math.PI/4)});let R=o.water.find(G=>G[0]==="lake")[1],U=[];R.forEach((G,O)=>{let X=R[(O+1)%R.length],q=Math.hypot(X[0]-G[0],X[1]-G[1]);for(let k=0;k<q;k+=e?7:3.4){let N=-(X[1]-G[1])/q,J=(X[0]-G[0])/q,V=G[0]+(X[0]-G[0])*k/q,W=G[1]+(X[1]-G[1])*k/q;for(let Z of[-7.5,7.5]){let j=V+N*Z,dt=W+J*Z;!ud(R,j,dt)&&l()<.8&&U.push([j+l()*2-1,dt+l()*2-1])}}}),h(new Pn(1.15,.6,8).translate(0,1.5,0),t(e,{roughness:.8}),U,(G,O,X)=>{d.position.set(G[0]-qi,0,G[1]-Yi),d.rotation.set(0,l()*6,0),d.scale.setScalar(.9+l()*.4),X.setColorAt(O,f.set(["#c98f4e","#b87d3f","#ffffff","#d8a765"][O%4]))})}let _=(x,y,M,T,v,m)=>{let b=y[0]-x[0],L=y[1]-x[1],R=Math.hypot(b,L),U=Math.atan2(L,b),G=m?14:8;for(let O=0;O<G;O++){let X=(O+.5)/G,q=M*(m?Math.min(1,Math.sin(Math.PI*X)*1.9):Math.sin(Math.PI*X))+.9,k=x[0]+b*X,N=x[1]+L*X;S(k,N,U,R/G+.25,T,q-.6,q,v,m===2?"#6a6f72":"#efe9dc");for(let J of[-1,1])S(k-Math.sin(U)*J*(T/2-.15),N+Math.cos(U)*J*(T/2-.15),U,R/G+.25,.25,q,q+.8,"#f3eddf");m&&O%3===1&&S(k,N,U,.9,T*.7,0,q-.6,"#cfc8b8")}};o.cauV.forEach(([x,y])=>_(x,y,1.5,2.2,"#e8dcc4")),ld({S:i,low:e,night:n,mat:t,box:a},o.cauDT),_(...o.cauS,2.2,8,"#b9b5aa",2);{let[x,y]=o.dong,M=t(e,{color:11818298,roughness:.8,emissive:16751178,emissiveIntensity:0}),T=t(e,{color:15918799,roughness:.7,emissive:16760938,emissiveIntensity:0});n.push([M,"emissiveIntensity",0,.28],[T,"emissiveIntensity",0,.6]),g(new ge(new dn(3.6,17,3.6),M),x,8.5,y,.4),g(new ge(new dn(4.2,4,4.2),T),x,19,y,.4),g(new ge(new dn(4.8,.6,4.8),T),x,21.2,y,.4),g(new ge(new Pn(3,6,4),t(e,{color:4161394,roughness:.7})),x,24.5,y,.4+Math.PI/4)}for(let[x,y,M]of[[787,380,8.5],[803,380,10]]){let T=t(e,{color:15722973,roughness:.7,emissive:16763514,emissiveIntensity:0});n.push([T,"emissiveIntensity",0,.25]),g(new ge(new an(M,M,4.6,26),T),x,2.3,y),g(new ge(new an(M-.5,M-.5,.3,26),t(e,{color:13219517})),x,4.75,y),g(new ge(new an(M*.34,M*.34,.4,16),t(e,{color:7314002})),x,4.95,y)}o.xuong.forEach(()=>{[[309,478,66,30,13],[303,497,66,24,12],[318,528,66,34,16],[303,538,66,24,10]].forEach(([x,y,M,T,v])=>S(x,y,M*pn,T,v,0,3.4,"#b9bec4","#5f6fa0"))});{let[x,y,M,T,v]=o.sanh;S(x,y,v*pn,M-3,T-3,0,3.6,"#dfe3e4"),S(x,y,v*pn,M,T,3.6,4.4,"#f6f6f2","#ffffff")}{let x=[];o.lang.forEach(M=>{let T=M.map(G=>G[0]),v=M.map(G=>G[1]),m=Math.min(...T),b=Math.max(...T),L=Math.min(...v),R=Math.max(...v),U=(b-m)*(R-L)/(e?90:40);for(let G=0;G<U;G++){let O=m+l()*(b-m),X=L+l()*(R-L);ud(M,O,X)&&x.push([O,X,l()<.6?.25:1.8])}});let y=new xn(new dn(1,1,1).translate(0,.5,0),new sn,x.length);x.forEach((M,T)=>{d.position.set(M[0]-qi,0,M[1]-Yi),d.rotation.set(0,M[2]+l()*.3,0),d.scale.set(2.6+l()*2.2,2+l()*2.6,2+l()*1.4),d.updateMatrix(),y.setMatrixAt(T,d.matrix),y.setColorAt(T,f.set(["#c6bda9","#b5ab98","#a5695a","#cfc6b6","#98a0a4","#b08a74","#8b5d50"][l()*7|0]))}),y.castShadow=y.receiveShadow=!0,i.add(y)}let p=new ge(u.build(),t(e,{vertexColors:!0,roughness:.8}));p.castShadow=p.receiveShadow=!0,i.add(p)},xq:{tam:[600,480],vanh:[560,640],mep:()=>!1,tranh:(i,t)=>fd(i,t),out:i=>[[14,i([[-1382,1126],[-630,1033],[60,842],[162,833],[215,828]],2600).slice(0,-1)],[14,[[985,500],[1060,430],[1159,361],[1262,268]]],[13,[[600,742],[625,799],[700,980],[755,1106]]],[7,[[884,-252],[893,-262]]],[14,[[-3200,-3300],[-1229,-2060],[-686,-1830],[424,-980],[766,-455],[990,-279],[1023,-237],[1083,-106],[1273,291],[1353,444],[1700,820],[2211,1150],[3226,1596],[4700,2300]]]],river:[[-4634,-3978],[-3502,-2719],[-2873,-1551],[-2156,-1013],[-1574,-474],[-2247,694],[-2516,1320],[-2234,2522],[-1975,4101],[-1834,5522]],canal:[[-1850,30],[-1354,27],[-1236,46],[-1110,110],[-987,167],[-851,186],[-782,192],[-649,171],[-508,144],[-378,120],[-254,80],[-189,52],[-115,60],[-93,128],[-64,174],[73,155],[146,170],[282,173],[351,176],[420,190],[491,206],[559,217],[624,215],[681,181],[746,155],[813,180],[871,225],[921,274],[971,319],[1026,369],[1073,420],[1110,479],[1204,580],[1305,676],[1388,792],[1419,928],[1455,1057],[1522,1173],[1595,1284],[1750,1550],[2166,2222],[3066,3722]],lanes:[[[-709,765],[-630,1033],[-497,1375],[-234,2222],[-134,3922]],[[-1194,-96],[-1034,622],[-834,1082]],[[1106,1064],[1366,1022],[1640,830]],[[655,-544],[702,-458],[851,-287],[952,-222],[1046,-177],[1619,-129],[2400,-140]]],lang:[[-60,320,110],[30,30,105],[-150,440,120],[140,20,110],[300,-60,120],[440,10,110],[420,-180,120],[520,-330,80],[610,-370,70],[1070,60,75],[1110,260,100],[1195,400,80],[1240,700,75],[1e3,-420,90],[-40,960,120],[-180,1080,125],[1246,1432,105],[1196,1082,90]],thua:fd,ecoCum:[[-250,-170,6],[-120,-250,5],[40,-190,6],[170,-80,6],[250,60,5],[120,110,5],[-40,20,5],[-190,60,5],[60,230,5],[200,240,4],[-120,210,4]],den:[60,1100,780,620],quang:[[Lh[0]-200,Lh[1],1150,160],[-1834,-1878,3e3,460]],cum:cd,ve({g:i,k:t,X:e,Y:n,P:s,ln:r,det:a}){{let o=[[-3200,-3250],[-1229,-2032],[-686,-1792],[424,-942],[715,-432],[864,-272],[1030,-177],[1638,-121],[2840,-487],[3904,-476],[4673,-101]];r(o,7,"#9a9482"),r(o,2,"#5d5851")}let l=(o,h)=>{s(o,1),i.fillStyle=h,i.fill()};l([[80,822],[330,772],[600,752],[760,700],[900,610],[950,690],[985,694],[1028,792],[1064,942],[1106,1064],[1138,1194],[1226,1286],[1056,1382],[946,1420],[411,1412],[328,1322],[184,1012]],"#8f9484"),hd.forEach(o=>l(o,"#4f97a5")),Ph.forEach(o=>l(o.slice(0,4),"#d8d2c4")),a&&jl.forEach(([o,h,c,d,f])=>{i.save(),i.translate(e(o),n(h)),i.rotate(f*pn),i.fillStyle="#c9c2b2",i.fillRect(-(c/2+1.2)*t,-(d/2+1.2)*t,(c+2.4)*t,(d+2.4)*t),i.restore()})},veDem({g:i,k:t,X:e,Y:n,rnd:s,pick:r}){jl.forEach(([a,l,o,h,c])=>{let d=c*pn,f=Math.cos(d),g=Math.sin(d);for(let u=-o/2;u<o/2;u+=5)for(let S of[-6,6])s()<.45||(i.globalAlpha=.4+s()*.5,i.fillStyle=r(["#ffca7a","#ffb65c","#ffe2b0"]),i.fillRect(e(a+u*f-S*g),n(l+u*g+S*f),Math.max(1,1.5*t),Math.max(1,1.5*t)))}),i.globalAlpha=1},them({S:i,night:t,low:e,rnd:n,o3:s,cT:r}){let a=[...jl.map(f=>[...f,0]),...Ph.map(f=>{let[g,u,S,_,p]=f;return[(g[0]+S[0])/2,(g[1]+S[1])/2,Math.hypot(u[0]-g[0],u[1]-g[1]),Math.hypot(_[0]-g[0],_[1]-g[1]),Math.atan2(u[1]-g[1],u[0]-g[0])/pn,p]})],l=new dn(1,1,1).translate(0,.5,0),o=l.attributes.normal,h=[];for(let f=0;f<o.count;f++)h.push(...o.getY(f)>.5?[.42,.44,.47]:[.95,.92,.86]);l.setAttribute("color",new ve(h,3));let c=new sn({vertexColors:!0,emissive:16754784,emissiveIntensity:0});t.push([c,"emissiveIntensity",0,.03]);let d=new xn(l,c,a.length);a.forEach(([f,g,u,S,_,p],x)=>{s.position.set(f-qi,-.6,g-Yi),s.rotation.set(0,-_*pn,0),s.scale.set(u,p?p*1.6:5.6+n()*.8,S),s.updateMatrix(),d.setMatrixAt(x,s.matrix),d.setColorAt(x,r.set(["#ffffff","#fbf3e6","#f4eadc","#eef0f0"][n()*4|0]))}),d.castShadow=!e,i.add(d)}},TYPES:{a:"m\u1ECDi lo\u1EA1i",0:"Studio",1:"1PN+",2:"2PN v\xE0 2PN+",3:"3PN tr\u1EDF l\xEAn",lk:"li\u1EC1n k\u1EC1",sh:"shophouse",bt:"bi\u1EC7t th\u1EF1"},HANG:[["a","M\u1ECDi lo\u1EA1i"],["0","Studio"],["1","1PN+"],["2","2PN, 2PN+"],["3","3PN tr\u1EDF l\xEAn"]],HANGTT:[["lk","Li\u1EC1n k\u1EC1"],["sh","Shophouse"],["bt","Bi\u1EC7t th\u1EF1"]],gia:"gi\xE1 tham kh\u1EA3o",dv:"n\u01A1i",khu2:!0,chung:()=>"c\u1EA3 d\u1EF1 \xE1n",ten:(i,t)=>i.replace(/^The /,"").replace("Masteri ",""),bong:[560,560],gh:[430,640],toaEco:"ME-V1",nha:(i,t)=>i?[1480,[600,440],[.12,.66,.74]]:[t>1.6?860:930,[590,480],[-.12,.52,.84]],tam:{am:[[590,470],[600,470]],nk:[[560,500],[540,520]]},goc:{song:[[612,760,105],[610,520,4]],dao:[[300,560,120],[300,340,2]],masteri:[[235,640,110],[410,570,24]],venice:[[610,800,78],[730,655,4]],fullton:[[905,70,130],[800,-80,4]]},land:["paradise-bay","the-venice","ho-dao-ngoc","vinschool","k-town"],nkz:{},marks:i=>[["Ecopark, c\xE1ch kho\u1EA3ng 4 km",i[0],i[1],74,2],["Paradise Bay",612,512,14,1],["H\u1ED3 \u0110\u1EA3o Ng\u1ECDc",262,352,3],["The Venice",735,655,9,1],["C\u1EA7u \u0111i b\u1ED9 \u0110\xF4ng T\xE2y",682,716,17],["Vinschool",778,394,10],["Ocean Park 2",800,900,30,1],["V\xE0nh \u0111ai 3.5",860,618,3,1],["\u0110\u1EA1i l\u1ED9 B\u1ED1n M\xF9a",515,548,3,1],["\u0110\u1EA1i l\u1ED9 H\u1EEBng \u0110\xF4ng",520,344,3],["S\xF4ng B\u1EAFc H\u01B0ng H\u1EA3i",480,212,3,1],["The CityOn, c\xE1c giai \u0111o\u1EA1n sau",830,500,3],["C\u1EA7u H\u1EEBng \u0110\xF4ng",731,152,6],["Qu\u1ED1c l\u1ED9 5",1e3,-265,3,1],["\u0110\u01B0\u1EDDng s\u1EAFt H\xE0 N\u1ED9i \u2013 H\u1EA3i Ph\xF2ng",905,-249,3]],matnha:(i,t)=>rd(t),khoinha(i,t,e){let n=t.env,s=i.z,[r,a]=ad(s,n.kn[s]||[],e,n.nt[s]),[l,o]=od(n.ranh[s]);return[r,a,7.5,[],l,o]}};var[$i,Zi]=_e.O,mx=1.45,en=_e.xq,Yn=_e.eco,Dr=11,pe=()=>(Dr=Dr*16807%2147483647)/2147483647,Ss=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},Gs=i=>{let t=new wi(i);return t.colorSpace=rn,t.anisotropy=8,t},Pi=i=>i[pe()*i.length|0];async function dd(i,t,e,n,s,r,a,l,o){let d=en.tam,f=(wt,P)=>{let Vt=wt.length,It=wt[0],Ft=wt[Math.min(3,Vt-1)],mt=wt[Vt-1],ie=wt[Math.max(0,Vt-4)],bt=(Lt,C)=>{let w=Lt[0]-C[0],Q=Lt[1]-C[1],Et=Math.hypot(w,Q);return[Lt[0]+w/Et*P,Lt[1]+Q/Et*P]};return[bt(It,Ft),...wt,bt(mt,ie)]},g=f(s,5200),u=en.mep,S=en.out?en.out(f):r.filter(wt=>wt[0]>=6&&(u(wt[1][0])||u(wt[1][wt[1].length-1]))).map(([wt,P])=>[wt,f(P,2600)]),{river:_,canal:p,lanes:x,thua:y=(wt,P)=>wt>d[0]+200&&P>d[1]}=en,M=[],T=(wt,P,Vt)=>{a(l,wt,P)||Math.hypot(wt-Yn[0],(P-Yn[1])*1.3)<430||M.push([wt,P,Vt,pe()*3])};en.lang.forEach(wt=>T(...wt));for(let wt=0;wt<260;wt++){let P=pe()*6.283,Vt=900+pe()*3500,It=d[0]+Math.cos(P)*Vt,Ft=d[1]+Math.sin(P)*Vt;y(It,Ft)&&pe()<.45||T(It,Ft,90+pe()*190*(It<d[0]?1.35:1))}let v=["#97917f","#8a6354","#7f8280","#a39d8d","#737d82","#956f60","#aaa493"],m=(wt,P,Vt)=>{let It=wt/(P*2),Ft=d[0]-P,mt=d[1]-P,[ie,bt]=Ss(wt,wt),Lt=Tt=>(Tt-Ft)*It,C=Tt=>(Tt-mt)*It,w=(Tt,lt)=>{bt.beginPath(),Tt.forEach((ot,Ot)=>bt[Ot?"lineTo":"moveTo"](Lt(ot[0]),C(ot[1]))),lt&&bt.closePath()},Q=(Tt,lt,ot)=>Tt+ot>Ft&&Tt-ot<Ft+2*P&&lt+ot>mt&&lt-ot<mt+2*P;bt.fillStyle="#73834f",bt.fillRect(0,0,wt,wt),bt.lineCap=bt.lineJoin="round",Dr=23;let Et=Vt?62:190,Mt=["#7f8d56","#8d9560","#6c7f49","#9a9a69","#5f7443","#87935a","#a19c72"];for(let Tt=mt-Et;Tt<mt+2*P+Et;Tt+=Et)for(let lt=Ft-Et;lt<Ft+2*P+Et;lt+=Et*1.25){let ot=lt+pe()*Et*.4,Ot=Tt+pe()*Et*.4,zt=Math.sin(ot*.0017+Ot*.0011)*1.2+(pe()-.5)*.25;bt.save(),bt.translate(Lt(ot),C(Ot)),bt.rotate(zt);let F=Et*(1+pe()*.5)*It,pt=Et*(.8+pe()*.4)*It,Pt=2+(pe()*4|0),kt=Pi(Mt);for(let Yt=0;Yt<Pt;Yt++)bt.globalAlpha=.55+pe()*.35,bt.fillStyle=pe()<.55?kt:Pi(Mt),bt.fillRect(-F/2,-pt/2+pt*Yt/Pt,F,pt/Pt-(Vt?.8:.4));bt.restore()}bt.globalAlpha=1,[[_,270,"#8f8b72"],[_,225,"#8a7f66"],[p,34,"#71805a"],[p,22,"#5f7a74"]].forEach(([Tt,lt,ot])=>{w(Tt),bt.strokeStyle=ot,bt.lineWidth=lt*It,bt.stroke()});{let[Tt,lt]=Yn;bt.save(),bt.translate(Lt(Tt),C(lt)),bt.scale(1,.8);let ot=bt.createRadialGradient(0,0,60*It,0,0,420*It);ot.addColorStop(0,"#5a7646"),ot.addColorStop(.75,"rgba(96,122,74,.85)"),ot.addColorStop(1,"rgba(96,122,74,0)"),bt.fillStyle=ot,bt.beginPath(),bt.arc(0,0,420*It,0,7),bt.fill(),bt.restore(),[[-120,30,90,34],[90,-60,70,26],[140,110,100,30]].forEach(([Ot,zt,F,pt])=>{bt.fillStyle="#50828a",bt.beginPath(),bt.ellipse(Lt(Tt+Ot),C(lt+zt),F*It,pt*It,.3,0,7),bt.fill()})}M.forEach(([Tt,lt,ot])=>{if(!Q(Tt,lt,ot*1.4))return;for(let F=0;F<5;F++)bt.globalAlpha=.5,bt.fillStyle=Pi(["#5b6d43","#66754b","#7c7f60"]),bt.beginPath(),bt.ellipse(Lt(Tt+(pe()-.5)*ot),C(lt+(pe()-.5)*ot*.8),ot*(.5+pe()*.3)*It,ot*(.4+pe()*.3)*It,pe()*3,0,7),bt.fill();bt.globalAlpha=1;let Ot=ot*ot/(Vt?40:420),zt=Vt?1:2.8;for(let F=0;F<Ot;F++){let pt=pe()*6.283,Pt=Math.sqrt(pe())*ot*(.8+.25*Math.sin(pt*3+Tt)),kt=Math.sin(pt)>0?.3:1.2;bt.save(),bt.translate(Lt(Tt+Math.cos(pt)*Pt),C(lt+Math.sin(pt)*Pt*.82)),bt.rotate(kt),bt.fillStyle=Pi(v),bt.fillRect(-2.4*zt*It,-1.5*zt*It,4.8*zt*It,3*zt*It),bt.restore(),F%3===0&&(bt.fillStyle="#4c613a",bt.beginPath(),bt.arc(Lt(Tt+Math.cos(pt+.4)*Pt),C(lt+Math.sin(pt+.4)*Pt*.8),2.2*zt*It,0,7),bt.fill())}});let Nt=(Tt,lt,ot)=>{w(Tt),bt.strokeStyle=ot,bt.lineWidth=Math.max(Vt?.8:.9,lt*It),bt.stroke()};return x.forEach(Tt=>{Nt(Tt,11,"#8f8f7c"),Nt(Tt,7,"#85857f")}),S.forEach(([Tt,lt])=>{Nt(lt,Tt+4,"#a5a290"),Nt(lt,Tt,"#75787a")}),en.ve&&en.ve({g:bt,k:It,X:Lt,Y:C,P:w,ln:Nt,det:Vt,rnd:pe,pick:Pi}),Nt(g,24,"#8a8f72"),Nt(g,17,"#74787a"),Nt(g,1.6,"#a9ada6"),ie},b=(wt,P)=>{let Vt=wt/(P*2),It=d[0]-P,Ft=d[1]-P,[mt,ie]=Ss(wt,wt),bt=w=>(w-It)*Vt,Lt=w=>(w-Ft)*Vt;Dr=41,ie.fillStyle="#000",ie.fillRect(0,0,wt,wt),ie.lineCap="round";let C=(w,Q,Et)=>{ie.beginPath(),w.forEach((Mt,Nt)=>ie[Nt?"lineTo":"moveTo"](bt(Mt[0]),Lt(Mt[1]))),ie.strokeStyle=Et,ie.lineWidth=Math.max(1,Q*Vt),ie.shadowColor="#ff9a3c",ie.shadowBlur=16*Vt,ie.stroke()};return x.forEach(w=>C(w,5,"#6e4a22")),S.forEach(([w,Q])=>C(Q,w*.7,"#8f5e28")),C(g,13,"#a96a2c"),ie.shadowBlur=0,en.veDem&&en.veDem({g:ie,k:Vt,X:bt,Y:Lt,rnd:pe,pick:Pi}),M.forEach(([w,Q,Et])=>{for(let Mt=0;Mt<Et*Et/150;Mt++){let Nt=pe()*6.283,Tt=Math.sqrt(pe())*Et;ie.globalAlpha=.35+pe()*.65,ie.fillStyle=Pi(["#ffca7a","#ffb65c","#fff0cf","#cfe0ff"]);let lt=Math.max(1,(1+pe()*1.6)*Vt);ie.fillRect(bt(w+Math.cos(Nt)*Tt),Lt(Q+Math.sin(Nt)*Tt*.82),lt,lt)}}),ie.globalAlpha=1,mt},L=async(wt,P,Vt,It,Ft)=>{let mt=m(wt,P,Vt);await o();let ie=b(Ft,P);await o();let bt=new sn({map:Gs(mt),emissive:16777215,emissiveMap:Gs(ie),emissiveIntensity:0});n.push([bt,"emissiveIntensity",0,.85]);let Lt=new ge(new Xn(P*2,P*2),bt);return Lt.rotation.x=-Math.PI/2,Lt.position.set(d[0]-$i,It,d[1]-Zi),Lt.renderOrder=Vt?-.5:-1,i.add(Lt),bt};await L(e?1024:2048,4600,0,-2.2,e?1024:2048);{let wt=await L(e?2048:3072,1350,1,-.7,e?1024:2048),[P,Vt]=Ss(128,128);Vt.fillStyle="#000",Vt.fillRect(0,0,128,128),Vt.filter="blur(7px)",Vt.fillStyle="#fff",Vt.fillRect(16,16,96,96),wt.alphaMap=new wi(P),wt.transparent=!0,wt.depthWrite=!1}let R=new Ke,U=new ce,G=(wt,P)=>!a(l,wt,P)&&!(en.tranh&&en.tranh(wt,P)),O=(wt,P,Vt)=>g.some((It,Ft)=>{let mt=g[Ft+1];if(!mt)return!1;let ie=mt[0]-It[0],bt=mt[1]-It[1],Lt=Math.max(0,Math.min(1,((wt-It[0])*ie+(P-It[1])*bt)/(ie*ie+bt*bt)));return Math.hypot(It[0]+ie*Lt-wt,It[1]+bt*Lt-P)<Vt})||S.some(([It,Ft])=>Ft.some((mt,ie)=>{let bt=Ft[ie+1];if(!bt)return!1;let Lt=bt[0]-mt[0],C=bt[1]-mt[1],w=Math.max(0,Math.min(1,((wt-mt[0])*Lt+(P-mt[1])*C)/(Lt*Lt+C*C)));return Math.hypot(mt[0]+Lt*w-wt,mt[1]+C*w-P)<Vt}));Dr=77;let X=[],q=[];M.slice(0,en.lang.length).forEach(([wt,P,Vt])=>{let It=Vt*Vt/(e?260:95);for(let Ft=0;Ft<It;Ft++){let mt=pe()*6.283,ie=Math.sqrt(pe())*Vt*(.8+.25*Math.sin(mt*3+wt)),bt=wt+Math.cos(mt)*ie,Lt=P+Math.sin(mt)*ie*.82;G(bt,Lt)&&!O(bt,Lt,19)&&(Ft%3?X:q).push([bt,Lt,Math.sin(mt)>0?.3:1.2])}});for(let wt=0;wt<(e?420:1700);wt++){let P=pe()*6.283,Vt=1+pe()*.5,It=d[0]+Math.cos(P)*en.vanh[0]*Vt,Ft=d[1]+Math.sin(P)*en.vanh[1]*Vt;if(G(It,Ft)&&!O(It,Ft,14))for(let mt=0;mt<3;mt++)q.push([It+(pe()-.5)*26,Ft+(pe()-.5)*20,0])}let k=new dn(1,1,1).translate(0,.5,0),N=new xn(k,new sn,X.length);X.forEach(([wt,P,Vt],It)=>{R.position.set(wt-$i,-.7,P-Zi),R.rotation.set(0,-Vt,0),R.scale.set(4+pe()*3,2.4+pe()*3.6,3+pe()*1.6),R.updateMatrix(),N.setMatrixAt(It,R.matrix),N.setColorAt(It,U.set(Pi(["#bdb5a5","#aea797","#9c7463","#c6bfb0","#94979a","#ab9a81"])))}),i.add(N);let J=new xn(new Hi(1,0),new sn,q.length);q.forEach(([wt,P],Vt)=>{let It=1.7+pe()*1.9;R.position.set(wt-$i,It*.35,P-Zi),R.rotation.set(0,pe()*6,0),R.scale.set(It,It*.85,It),R.updateMatrix(),J.setMatrixAt(Vt,R.matrix),J.setColorAt(Vt,U.setHSL(.2+pe()*.08,.24+pe()*.12,.2+pe()*.1))}),i.add(J),Dr=5;let V=[];(en.ecoCum||[[-210,-70,6],[-120,60,5],[-30,-90,6],[40,40,5],[130,-50,5],[200,70,5],[-10,150,4],[-190,160,3]]).forEach(([wt,P,Vt])=>{let It=20+pe()*17,Ft=pe()*1.5;for(let mt=0;mt<Vt;mt++)V.push([Yn[0]+wt+Math.cos(Ft)*(mt-Vt/2)*21+(pe()-.5)*12,Yn[1]+P+Math.sin(Ft)*(mt-Vt/2)*21+(pe()-.5)*12,Math.max(16,Math.min(41,It+(pe()-.5)*13))*mx,Ft+(pe()<.4?1.57:0)])}),(en.cum||[]).forEach(wt=>V.push(wt));let[Z,j]=Ss(64,128),[dt,H]=Ss(64,128);j.fillStyle="#bdb6aa",j.fillRect(0,0,64,128),H.fillStyle="#3d2a17",H.fillRect(0,0,64,128);for(let wt=0;wt<32;wt++)for(let P=0;P<10;P++)j.fillStyle=P%5===2?"#a39a8c":"#6f7d86",j.fillRect(P*6.4+1,wt*4+1,4,2.2),pe()<.5&&(H.fillStyle=Pi(["#ffb14a","#ff9e35","#ffc56e","#d98428","#ffd9a0"]),H.fillRect(P*6.4+1,wt*4+1,4,2));let ut=new sn({map:Gs(Z),emissive:16777215,emissiveMap:Gs(dt),emissiveIntensity:0}),St=new xn(k,ut,V.length);n.push([ut,"emissiveIntensity",0,1.1]),n.push([ut.color,"r",1,.62],[ut.color,"g",1,.6],[ut.color,"b",1,.74]),V.forEach(([wt,P,Vt,It],Ft)=>{R.position.set(wt-$i,-2,P-Zi),R.rotation.set(0,-It,0),R.scale.set(17,Vt,9.5),R.updateMatrix(),St.setMatrixAt(Ft,R.matrix)}),i.add(St);let[vt,ct]=Ss(128,64),Xt=ct.createRadialGradient(64,64,0,64,64,64);[[0,"rgba(255,190,110,.8)"],[.5,"rgba(255,150,80,.25)"],[1,"rgba(255,130,70,0)"]].forEach(wt=>Xt.addColorStop(...wt)),ct.fillStyle=Xt,ct.fillRect(0,0,128,64);let et=new In({map:Gs(vt),transparent:!0,opacity:0,depthWrite:!1,blending:ai,fog:!1});n.push([et,"opacity",0,.5]),(en.quang||[[Yn[0],Yn[1]+260,1e3,150],[-2300,-500,2600,420]]).forEach(([wt,P,Vt,It])=>{let Ft=new ge(new Xn(Vt,It),et);Ft.position.set(wt-$i,It/2-12,P-Zi),Ft.lookAt(0,It/2-12,0),Ft.renderOrder=1,i.add(Ft)});let z=[],[at,xt,yt,qt]=en.den||[Yn[0]-520,1040,1010,560],Jt=(wt,P,Vt)=>{let It=0;for(let Ft=1;Ft<wt.length;Ft++){let mt=wt[Ft-1],ie=wt[Ft],bt=Math.hypot(ie[0]-mt[0],ie[1]-mt[1]);for(It+=bt;It>=P;It-=P){let Lt=1-(It-P)/bt,C=mt[0]+(ie[0]-mt[0])*Lt,w=mt[1]+(ie[1]-mt[1])*Lt;Math.hypot(C-d[0],w-d[1])<3300&&!a(l,C,w)&&z.push(C-$i,Vt,w-Zi)}}};Jt(g,e?34:20,4),x.forEach(wt=>Jt(wt,e?60:34,3)),M.forEach(([wt,P,Vt])=>{for(let It=0;It<(e?5:12);It++){let Ft=pe()*6.283,mt=pe()*Vt;z.push(wt+Math.cos(Ft)*mt-$i,3,P+Math.sin(Ft)*mt-Zi)}});for(let wt=0;wt<170;wt++)z.push(Yn[0]+(pe()-.5)*640-$i,2+pe()*3,Yn[1]-190+pe()*380-Zi);for(let wt=0;wt<(e?90:170);wt++)z.push(at+pe()*xt-$i,2.5,yt+pe()*qt-Zi);let[ue,le]=Ss(32,32),Me=le.createRadialGradient(16,16,0,16,16,16);[[0,"rgba(255,236,196,1)"],[.25,"rgba(255,200,120,.7)"],[1,"rgba(255,150,60,0)"]].forEach(wt=>Me.addColorStop(...wt)),le.fillStyle=Me,le.fillRect(0,0,32,32);let be=new He;be.setAttribute("position",new ve(z,3));let me=new bi({map:Gs(ue),size:e?30:24,transparent:!0,opacity:0,depthWrite:!1,blending:ai,fog:!0});n.push([me,"opacity",0,.8]);let we=new Gi(be,me);we.renderOrder=6,we.frustumCulled=!1,i.add(we),en.them&&en.them({S:i,night:n,low:e,rnd:pe,o3:R,cT:U,box:k,em:ut,tex:Gs,mkc:Ss,pick:Pi})}var[Qe,tn]=_e.O,ji=1.45,Ql=8.2,[Ji,Ki,Nn,Qn]=_e.R,pd=7,de=()=>(pd=pd*16807%2147483647)/2147483647,$n=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]},An=(i,t,e=!0)=>{let n=new wi(i);return t&&(n.wrapS=n.wrapT=zi),e&&(n.colorSpace=rn),n.anisotropy=8,n},Nr=_e.STYLE,Vs=_e.SITE,Ze=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(t,e,n,s,r,a,l){let o=this.p.length/3;for(let h of[t,e,n,s])this.p.push(...h);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(...l);this.u.push(...a),this.i.push(o,o+1,o+2,o,o+2,o+3)}ring(t,e,n,s=[1,1,1],r=12.8,a=8*ji,l){let o=0;t.forEach((h,c)=>{let d=t[(c+1)%t.length];o+=h[0]*d[1]-d[0]*h[1]}),o>0&&(t=[...t].reverse()),t.forEach((h,c)=>{let d=t[(c+1)%t.length],f=d[0]-h[0],g=d[1]-h[1],u=Math.hypot(f,g);if(u<.01)return;let S=Math.max(.25,Math.round(u/r*4)/4);if(this.quad([h[0],e,h[1]],[d[0],e,d[1]],[d[0],n,d[1]],[h[0],n,h[1]],[-g/u,0,f/u],[0,e/a,S,e/a,S,n/a,0,n/a],s),l){let _=this.c.length,p=x=>.5+.5*Math.min(1,x/22);[e,e,n,n].forEach((x,y)=>{for(let M=0;M<3;M++)this.c[_-12+y*3+M]*=p(x)})}})}cap(t,e,n=[1,1,1]){let s=0;t.forEach((a,l)=>{let o=t[(l+1)%t.length];s+=a[0]*o[1]-o[0]*a[1]}),s>0&&(t=[...t].reverse());let r=this.p.length/3;t.forEach(a=>{this.p.push(a[0],e,a[1]),this.n.push(0,1,0),this.c.push(...n),this.u.push(0,0)});for(let a=1;a<t.length-1;a++)this.i.push(r,r+a,r+a+1)}build(){let t=new He;return t.setAttribute("position",new ve(this.p,3)),t.setAttribute("normal",new ve(this.n,3)),t.setAttribute("uv",new ve(this.u,2)),t.setAttribute("color",new ve(this.c,3)),t.setIndex(this.i),t}},jn=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},vn=(i,t,e,n,s)=>{let r=Math.cos(e),a=Math.sin(e),l=n/2,o=s/2;return[[-l,o],[l,o],[l,-o],[-l,-o]].map(([h,c])=>[i+h*r-c*a,t+h*a+c*r])},Ce=i=>{let t=new ce(i);return[t.r,t.g,t.b]},Mn=(i,t,e,n,s,r,a,l,o,h,c)=>{let d=vn(e,n,s,r,a);i!==t&&o>24?(i.ring(d,l,23.2,h,void 0,void 0,1),i.ring(d,23.2,o,h)):i.ring(d,l,o,h),t.cap(d,o,c||h)},md=()=>{let i=new Ze,t=[1,1,1],e=[.8,.8,.8];return i.quad([-.5,0,1],[.5,0,1],[.5,.42,1],[-.5,.42,1],[0,0,1],new Array(8).fill(0),t),i.quad([-.5,.42,1],[.5,.42,1],[.5,.42,0],[-.5,.42,0],[0,1,0],new Array(8).fill(0),e),i.quad([-.5,0,0],[-.5,0,1],[-.5,.42,1],[-.5,.42,0],[-1,0,0],new Array(8).fill(0),e),i.quad([.5,0,1],[.5,0,0],[.5,.42,0],[.5,.42,1],[1,0,0],new Array(8).fill(0),e),i.build()};function Uh([i,t,e,n],s,r){let h=M=>{let T=$n(512*M,512*M);return T[1].scale(M,M),T},c=r?1:2,[d,f]=h(2),[g,u]=h(c),[S,_]=h(c),[p,x]=h(c);f.fillStyle=i,f.fillRect(0,0,512,512),u.fillStyle="#00e800",u.fillRect(0,0,512,512),_.fillStyle="#2b1905",_.fillRect(0,0,512,512),x.fillStyle="#05070d",x.fillRect(0,0,512,512);let y=(M,T,v,m)=>{let b=f.createLinearGradient(M,T,M+v,T+m);b.addColorStop(0,e),b.addColorStop(.45,"#86a3b5"),b.addColorStop(.52,e),b.addColorStop(1,"#222d35"),f.fillStyle=b,f.fillRect(M,T,v,m),f.fillStyle="rgba(255,255,255,.65)",f.fillRect(M+v/2-.7,T,1.4,m),u.fillStyle="#002400",u.fillRect(M,T,v,m);let L=de();_.fillStyle=L<.78?["#ffd98c","#ffc25a","#ffeec4","#ffcf78"][L*40%4|0]:"#2a1a08",_.fillRect(M,T,v,m),de()<.4&&(x.fillStyle=["#d9a65c","#ffd592","#a87a3c","#c7d3dc"][de()*4|0],x.fillRect(M,T,v,m))};for(let M=0;M<8;M++)for(let T=0;T<4;T++){let v=T*128,m=M*64;if(T===1&&(f.fillStyle=t,f.fillRect(v,m,60,64)),T===3&&(f.fillStyle=t,f.fillRect(v+116,m,12,64)),s&&T%2?y(v+4,m+6,54,56):y(v+14,m+15,34,36),f.fillStyle="rgba(22,28,34,.72)",f.fillRect(v+60,m+9,56,55),y(v+64,m+13,48,42),f.fillStyle=s?"rgba(190,220,235,.75)":n,f.fillRect(v+57,m+44,62,14),!s){f.fillStyle="rgba(60,70,78,.4)";for(let b=0;b<14;b++)f.fillRect(v+59+b*4.4,m+47,1.3,9)}_.fillStyle="rgba(96,56,14,.75)",_.fillRect(v+57,m+44,62,14),x.fillStyle="rgba(8,10,16,.8)",x.fillRect(v+57,m+44,62,14),T%2===0&&(f.fillStyle=t,f.fillRect(v,m,5,64)),f.fillStyle="rgba(255,255,255,.6)",f.fillRect(v,m,128,3),f.fillStyle="rgba(0,0,0,.26)",f.fillRect(v,m+3,128,3)}return{map:An(d,1),rough:An(g,1,!1),lit:An(S,1),dim:An(p,1)}}var Dh=_e.FIN;function gd(i){let t=new Ze,e=new Ze,n=[],s=i.f*ji,r=Nr[i.z],a=Ce(r[0]),l=Ce(r[1]),o=Ce(i.z==="zen"?"#dcd9d2":r[4]),h=Ce(r[4]),c=Ce("#b9b6ae"),d=Ce("#d8cdba"),f=[1,1,1],g=i.b.length>1;return i.b.forEach((u,S)=>{let _=(u[0]+u[2])/2-Qe,p=(u[1]+u[3])/2-tn,x=u[2]-u[0],y=u[3]-u[1],M=Math.atan2(y,x),T=u[4]||Ql+1.5,v=Math.hypot(x,y)+(u[4]?-.1*S:g?Ql*.8:0),m=Math.cos(M),b=Math.sin(M),L=s-(S%2?2*ji:0);Mn(t,e,_,p,M,v,T-2.9*Math.min(1,T/9.7),0,L,f,c),Mn(e,e,_,p,M,v+.1,T-2.8*Math.min(1,T/9.7),L,L+.9,o,c);let R=Math.max(2,Math.round(v/8.5)),U=v/R;for(let G=0;G<R;G++){let O=(G+.5)*U-v/2,X=L+((G+S)%2?1.2:3.4),q=_+m*O,k=p+b*O,N=U*.62;Mn(t,e,q,k,M,N,T,0,X-1.1,f,c);{let J=Math.max(1,Math.round(N/12.8*4));for(let V of[-1,1])for(let W=0;W<J;W++){let Z=((W+.6875)/J-.5)*N*V,j=V*T/2,dt=q+m*Z-b*j,H=k+b*Z+m*j;for(let ut=4*ji;ut<X-2;ut+=ji)n.push(dt,ut+ji*.2,H,M,V,N/J*.5)}}if(Mn(e,e,q,k,M,N+.5,T+.5,X-1.1,X,o,c),G%2===0&&Mn(e,e,q,k,M,N*.45,3,X,X+2.6,a,c),Dh[i.z]&&G%2===0)for(let J of[-1,1])Mn(e,e,q+m*J*N/2,k+b*J*N/2,M,.55,T+1.2,3,X+(Dh[i.z]>1?3:.6),i.z==="zen"&&G%4===0?h:l,c);Dh[i.z]>1&&Mn(e,e,q,k,M,N+.6,T+1.2,X+3,X+3.6,o,Ce("#8b8680"))}for(let G of[-1,1])Mn(e,e,_+m*G*v/2,p+b*G*v/2,M,.7,2.6,0,L+1.6,i.z==="zen"?h:l,c);Mn(e,e,_,p,M,v+2.4,T+2.5,0,2.7,d,Ce("#a9b48f")),Mn(e,e,_,p,M,v+3,T+3.1,2.7,3.1,o,Ce("#9aa87f"))}),[t.build(),e.build(),s,n]}var Nh={river:1,silk:1},Hs=(i,t=!0,e=6)=>{let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let a=f=>t?i[(f+s)%s]:i[Math.max(0,Math.min(s-1,f))],l=a(r-1),o=a(r),h=a(r+1),c=a(r+2),d=.32;for(let f=0;f<e;f++){let g=f/e,u=g*g,S=u*g;n.push([0,1].map(_=>(2*S-3*u+1)*o[_]+(S-2*u+g)*(h[_]-l[_])*d+(-2*S+3*u)*h[_]+(S-u)*(c[_]-o[_])*d))}}return t||n.push(i[s-1]),n},gx=["roughness","metalness","roughnessMap","normalMap","envMapIntensity"],mn=(i,t)=>{if(!i)return new ya(t);let e={...t};return gx.forEach(n=>delete e[n]),new sn(e)};function _x(i){let t=new Ze,e=new Ze,n=new Ze,s=new Ze,r=Ce("#f4f2ea"),a=1.75,l=5,o=a*l,h=["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"].map(Ce),c=(g,u)=>{let S=u.includes("H\u1EA3i \xC2u"),_=S||u.includes("S1")||u.includes("CCTP"),p=Math.atan2(g[1][1]-g[0][1],g[1][0]-g[0][0]),x=Math.hypot(g[1][0]-g[0][0],g[1][1]-g[0][1]),y=Math.hypot(g[3][0]-g[0][0],g[3][1]-g[0][1]),M=(g[0][0]+g[2][0])/2,T=(g[0][1]+g[2][1])/2,v=Math.cos(p),m=Math.sin(p),b=(V,W)=>[M+V*v-W*m,T+V*m+W*v],L=["#1f5f4c","#2f9a5b","#54b04f","#a4cf3f","#f4b62c"],R=(V,W)=>{let Z=x/2-V,j=y/2-V,dt=[],H=i?3:5;return[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([ut,St,vt])=>{for(let ct=0;ct<=H;ct++){let Xt=(vt+ct/H)*Math.PI/2;dt.push(b(ut*(Z-W)+Math.cos(Xt)*W,St*(j-W)+Math.sin(Xt)*W))}}),dt},U=R(0,3),G=R(1.1,2.2),O=(V,W,Z,j,dt,H,ut,St,vt)=>Mn(V,V,b(W,Z)[0],b(W,Z)[1],p,j,dt,H,ut,St,vt||St),X=(V,W,Z,j,dt,H,ut)=>V.cap(vn(...b(W,Z),p,j,dt),H,ut);for(let V=0;V<l;V++){let W=V*a;V&&t.cap(U,W+.1,r),e.ring(G,W,W+a,[1,1,1]),t.ring(U,W+(V?.05:0),W+.9,Ce(L[V])),t.ring(U,W+.9,W+1.02,r)}let q=(V,W)=>{for(let j=0;j<V;j++){let dt=(j+.5)/V-.5;W(dt*(x-6),y/2,0),W(dt*(x-6),-y/2,0)}let Z=Math.max(2,Math.round(V*y/x));for(let j=0;j<Z;j++){let dt=(j+.5)/Z-.5;W(x/2,dt*(y-6),1),W(-x/2,dt*(y-6),1)}};q(Math.round(x/4.2),(V,W)=>{let Z=(j,dt)=>j-Math.sign(j)*(Math.abs(Math.abs(j)-dt)<.01?.35:0);O(t,Z(V,x/2),Z(W,y/2),.5,.5,0,o,r)});for(let V=1;V<l;V++)q(Math.round(x/(i?4.4:2.3)),(W,Z,j)=>{if(de()<.3)return;let dt=j?[W-Math.sign(W)*.95,Z]:[W,Z-Math.sign(Z)*.95];O(s,dt[0],dt[1],j?1:1.7,j?1.7:1,V*a+.55,V*a+1.45,h[de()*6|0])});t.ring(U,o,o+.55,Ce(L[4])),t.cap(R(.25,2.8),o+.3,Ce(_?"#8fcf78":"#d9d5ca"));let k=(V,W,Z)=>Array.from({length:i?14:22},(j,dt)=>b(V+Math.cos(dt/(i?14:22)*6.283)*Z,W+Math.sin(dt/(i?14:22)*6.283)*Z)),N=(V,W)=>{for(let Z=0;Z<l;Z++){let j=k(V,W,4.6),dt=Z*a;t.ring(j,dt,dt+.95,Ce(L[Z])),e.ring(k(V,W,3.9),dt+.95,dt+a,[1,1,1]),t.cap(j,dt+.5,r)}t.ring(k(V,W,4.6),o,o+.7,Ce(L[4])),t.cap(k(V,W,4.6),o+.35,Ce("#cfc9bb")),t.ring(k(V,W,1.5),o+.35,o+.9,r),t.cap(k(V,W,1.5),o+.9,Ce("#8f958f"))};if(_?S&&[-1,1].forEach(V=>N(V*(x/2-1.5),-y/2+1.5)):N(x/2-1.5,-y/2+1.5),_){let V=(Z,j,dt)=>{X(t,-1,Z,dt,3.3,o+.36,Ce("#5fae4b"));for(let H=0;H<=j;H++)X(t,-1-dt/2+H*dt/j,Z,.2,3.1,o+.42,r);for(let H=0;H<j;H++)!S&&de()<.55&&O(s,-1-dt/2+(H+.5)*dt/j,Z,.95,1.9,o+.42,o+1.2,h[de()*6|0])},W=Math.round((x-7)/1.5);[-y/2+2.4,-y*.14,y*.14,y/2-2.4].forEach((Z,j)=>V(Z,j%3?W-3:W,(j%3?W-3:W)*1.5)),O(t,x/2-2.2,1,2.6,y*.42,o+.3,o+2.6,r,Ce("#7fa7cf"))}else{let V=x*.62,W=y*.46,Z=-x*.06,j=-y*.1,dt=i?8:14,H=W/2;O(t,Z,j,V,W,o+.3,o+1.9,r),n.cap(vn(...b(Z,j),p,V*.86,W*.6),o+1.95,[.35,.85,.95]);for(let ut=0;ut<dt;ut++){let St=Math.PI*ut/dt,vt=Math.PI*(ut+1)/dt,ct=(z,at)=>{let xt=b(Z+at*V/2,j+Math.cos(z)*H);return[xt[0],o+1.9+Math.sin(z)*H*.62,xt[1]]},Xt=(St+vt)/2,et=[-m*Math.cos(Xt),Math.sin(Xt),v*Math.cos(Xt)];n.quad(ct(St,-1),ct(St,1),ct(vt,1),ct(vt,-1),et,new Array(8).fill(0),ut%2?[.42,.8,.84]:[.33,.7,.76])}for(let ut of[-1,1]){let St=[];for(let ct=0;ct<=dt;ct++){let Xt=Math.PI*ct/dt,et=b(Z+ut*V/2,j+Math.cos(Xt)*H);St.push([et[0],o+1.9+Math.sin(Xt)*H*.62,et[1]])}let vt=b(Z+ut*V/2,j);for(let ct=0;ct<dt;ct++)n.quad([vt[0],o+1.9,vt[1]],St[ct],St[ct+1],St[ct+1],[ut*v,0,ut*m],new Array(8).fill(0),[.5,.8,.84])}for(let ut=0;ut<=7;ut++){let St=Z+(ut/7-.5)*V;for(let vt=0;vt<dt;vt++){let ct=Math.PI*vt/dt,Xt=Math.PI*(vt+1)/dt,et=(z,at)=>{let xt=b(St+at,j+Math.cos(z)*(H+.12));return[xt[0],o+1.95+Math.sin(z)*(H+.12)*.62,xt[1]]};t.quad(et(ct,-.16),et(ct,.16),et(Xt,.16),et(Xt,-.16),[0,1,0],new Array(8).fill(0),r)}}X(t,Z-1,y*.32,x*.72,y*.24,o+.36,Ce("#62a84a")),[["#e8503a",-.3],["#ffd23f",-.12],["#3fa3d8",.08],["#f58fae",.24]].forEach(([ut,St])=>{O(t,St*x,y*.32,1.5,1.5,o+.4,o+1.5,Ce(ut))}),O(t,x*.36,y*.28,x*.14,y*.26,o+.3,o+2,r)}let J=_?[-x/2+2,y/2-.4]:[-x/2+3.2,y/2-.2];O(t,J[0],J[1],.5,.5,o,o+2,Ce("#d8dbe0")),d.push([...b(...J),o+4.4,p])},d=[],f=[];return{add:c,night:f,build(){let g=mn(i,{vertexColors:!0,roughness:.75,side:Ye}),u=mn(i,{color:3095101,roughness:.9,side:Ye,emissive:16768926,emissiveIntensity:0}),S=mn(i,{vertexColors:!0,roughness:.12,metalness:.25,side:Ye,emissive:3126985,emissiveIntensity:0}),_=mn(i,{vertexColors:!0,roughness:.35}),[p,x]=$n(128,128);x.fillStyle="#1463c8",x.beginPath(),x.roundRect(2,2,124,124,22),x.fill(),x.lineWidth=7,x.strokeStyle="#fff",x.stroke(),x.fillStyle="#fff",x.font="800 92px Arial, sans-serif",x.textAlign="center",x.textBaseline="middle",x.fillText("P",66,69);let y=new In({map:An(p),transparent:!0,side:Ye,toneMapped:!1});f.push([u,"emissiveIntensity",0,.8],[S,"emissiveIntensity",0,.55]);let M=[[t,g],[e,u],[n,S],[s,_]].map(([T,v])=>{let m=new ge(T.build(),v);return m.castShadow=T!==e,m.receiveShadow=!0,m});for(let[T,v,m,b]of d)for(let L of[0,Math.PI]){let R=new ge(new Xn(5,5),y);y.side=0,R.position.set(T,m,v),R.rotation.y=-b+L,M.push(R)}return M}}}async function _d(i,t,e,n,s){let r=e.env,a=r.water.map(([A,I,$])=>[A,Hs(I),($||[]).map(st=>Hs(st))]),l=r.roads.map(([A,I])=>[A,Hs(I,!1)]).sort((A,I)=>A[0]-I[0]),o=Hs(r.hw,!1),h=[],c=Math.round(Math.min(n?2048:4096,Math.sqrt((n?338e4:135e5)*Nn/Qn))),d=c/Nn,f=Math.round(Qn*d),[g,u]=$n(c,f),S=A=>(A-Ji)*d,_=A=>(A-Ki)*d,p=(A,I,$)=>{A.beginPath(),I.forEach((st,_t)=>A[_t?"lineTo":"moveTo"](S(st[0]),_(st[1]))),$&&A.closePath()},x=(A,I,$,st,_t,At)=>{for(let Ut=0;Ut<I;Ut++)A.globalAlpha=st*(.4+de()*.6),A.fillStyle=$[de()*$.length|0],A.beginPath(),A.ellipse(de()*c,de()*f,(_t+de()*(At-_t))*d,(_t+de()*(At-_t))*d*.6,de()*3,0,7),A.fill();A.globalAlpha=1};u.fillStyle="#71864f",u.fillRect(0,0,c,f),x(u,900,["#5f7745","#84925f","#9c9a70","#53703f","#8b9163"],.16,5,26),x(u,7e3,["#4c6638","#8b9a64","#5c7642"],.28,.4,1.6),u.lineJoin=u.lineCap="round";let y=(A,I)=>{p(u,A,1),u.fillStyle=I,u.fill()};r.lots.forEach(A=>{y(A,"#8f9c70"),p(u,A,1),u.strokeStyle="#d6cfbf",u.lineWidth=2.2*d,u.stroke()});let M={g:u,k:d,X:S,Y:_,path:p,fill:y,spline:Hs,rect:vn,E:r,D:e,rnd:de,low:n};_e.nen&&_e.nen(M);let T={river:["#8c9a68",5,"#7c8f58"],lagoon:["#f6ead0",24,"#c9c08f"],canal:["#f6ead0",6,"#c9c08f"],pearl:["#d9dcc4",2.4,"#8fa46a"],silk:["#93a873",3,"#7d9460"],wave:["#f3e2bd",3.5,"#e8d6ae"]};a.forEach(([A,I,$])=>[I,...$].forEach((st,_t)=>{p(u,st,1);let At=T[A]||["#f6ead0",11,"#c9c08f"];_t&&(u.fillStyle=A==="lagoon"?"#efe3c6":"#7d9a58",u.fill()),u.strokeStyle=At[2],u.lineWidth=(At[1]+3)*d,u.stroke(),u.strokeStyle=At[0],u.lineWidth=At[1]*d,u.stroke(),u.strokeStyle="rgba(120,150,130,.55)",u.lineWidth=2*d,u.stroke()})),r.house.forEach(A=>{p(u,vn(A[0],A[1],A[4]*Math.PI/180,A[2]+2.6,A[3]+3.4),1),u.fillStyle="#c4bdab",u.fill()}),r.house.forEach(A=>{p(u,vn(A[0],A[1],A[4]*Math.PI/180,A[2]+1.2,A[3]+1.8),1),u.fillStyle="#7d9460",u.fill()});let v=Object.fromEntries(e.t.map(A=>[A.k,A.c])),m=A=>A.reduce((I,$)=>[I[0]+v[$][0]/A.length,I[1]+v[$][1]/A.length],[0,0]);_e.cl.forEach((A,I)=>{let[$,st]=m(A),_t=I%2?-.6:.55;p(u,vn($,st,_t,26,20),1),u.fillStyle="#789c57",u.fill()});let L=r.nk;L.forEach(A=>{p(u,vn(A[1],A[2],A[5]*Math.PI/180,A[3]+6,A[4]+6),1),u.strokeStyle=u.fillStyle="#789c57",u.lineWidth=3*d,u.stroke(),u.fill()}),u.strokeStyle="#ece3d0",u.lineWidth=1.5*d,L.forEach((A,I)=>L.map(($,st)=>[Math.hypot($[1]-A[1],$[2]-A[2]),st]).filter($=>$[1]!==I&&L[$[1]][7]===A[7]&&$[0]<34).sort(($,st)=>$[0]-st[0]).slice(0,2).forEach(([$,st])=>{let _t=L[st],At=I%2?.16:-.16;u.beginPath(),u.moveTo(S(A[1]),_(A[2])),u.quadraticCurveTo(S((A[1]+_t[1])/2+(_t[2]-A[2])*At),_((A[2]+_t[2])/2-(_t[1]-A[1])*At),S(_t[1]),_(_t[2])),u.stroke()}));let R=(A,I,$,st)=>{p(u,A),u.strokeStyle=$,u.lineWidth=I*d,u.setLineDash(st?st.map(_t=>_t*d):[]),u.lineCap=st?"butt":"round",u.stroke(),u.setLineDash([])};l.forEach(([A,I])=>R(I,A+3.6,"#d3ccbc")),R(o,21,"#9aa07f"),l.forEach(([A,I])=>R(I,A,"#62676b")),l.forEach(([A,I])=>{A>=7?(R(I,1.5,"#6b8449"),R(I,A*.55,"rgba(0,0,0,0)")):A>=4&&R(I,.35,"#eceae2",[2.4,2.8])}),R(o,17,"#74797c"),R(o,15.6,"#63686c"),R(o,1.4,"#b9bdb8"),[-3.9,3.9,-7,7].forEach(A=>{let I=o.map(($,st)=>{let _t=o[Math.max(0,st-1)],At=o[Math.min(o.length-1,st+1)],Ut=Math.hypot(At[0]-_t[0],At[1]-_t[1]);return[$[0]-(At[1]-_t[1])/Ut*A,$[1]+(At[0]-_t[0])/Ut*A]});R(I,.35,"#eceae2",Math.abs(A)<5?[4,5]:null)}),_e.nen2&&_e.nen2(M),u.shadowColor="rgba(20,28,24,.75)",u.shadowBlur=5*d,u.fillStyle="#8d8877",e.t.forEach(A=>A.b.forEach(I=>{p(u,vn((I[0]+I[2])/2,(I[1]+I[3])/2,Math.atan2(I[3]-I[1],I[2]-I[0]),Math.hypot(I[2]-I[0],I[3]-I[1])+(I[4]?4:9),I[4]?I[4]+4:Ql+5),1),u.fill()})),u.shadowBlur=0,u.shadowColor="transparent";let U=Hs(Vs,!0,5);u.globalCompositeOperation="destination-in",u.shadowColor="#000",u.shadowBlur=16*d,p(u,U,1),u.fillStyle="#000",u.fill(),u.shadowBlur=0,u.shadowColor="transparent",u.globalCompositeOperation="source-over";let G=1024,O=G/Nn,[X,q]=$n(G,Math.round(Qn*O)),k=(A,I,$,st)=>{q.beginPath(),A.forEach((_t,At)=>q[At?"lineTo":"moveTo"]((_t[0]-Ji)*O,(_t[1]-Ki)*O)),q.strokeStyle=$,q.lineWidth=I*O,q.shadowColor="#ff9a3c",q.shadowBlur=st*O,q.stroke()};q.fillStyle="#000",q.fillRect(0,0,G,X.height),q.lineCap="round",l.forEach(([A,I])=>k(I,A*.7,A>6?"#b8732c":"#6e4218",14)),k(o,12,"#b0702f",18),L.forEach(A=>{let I=/pool|pond|yoga|splash|jap/.test(A[0]);q.fillStyle=q.shadowColor=I?"#1f8fa8":"#7a5a2a",q.shadowBlur=5*O,q.beginPath(),q.arc((A[1]-Ji)*O,(A[2]-Ki)*O,Math.min(A[3],A[4])*.5*O,0,7),q.fill()}),_e.dem&&_e.dem({n:q,nk:O,RX:Ji,RY:Ki,E:r});let N=mn(n,{map:An(g),roughness:.95,transparent:!0,emissive:16777215,emissiveMap:An(X),emissiveIntensity:0});h.push([N,"emissiveIntensity",0,.62]);let J=new ge(new Xn(Nn,Qn),N);J.rotation.x=-Math.PI/2,J.position.set(Ji+Nn/2-Qe,0,Ki+Qn/2-tn),J.receiveShadow=!0,i.add(J),await s(),await dd(i,e,n,h,o,l,jn,Vs,s),await s();let[V,W]=$n(256,256),Z=W.createImageData(256,256),j=(A,I)=>{let $=0;for(let[st,_t,At,Ut]of[[2,3,1,0],[5,-2,.7,1],[-3,7,.5,2],[9,5,.35,3],[-11,8,.25,4],[6,-14,.2,5]])$+=At*Math.sin((st*A+_t*I)/256*Math.PI*2+Ut);return $},dt=new Float64Array(65536),H=(A,I)=>dt[(I&255)*256+(A&255)];for(let A=0;A<65536;A++)dt[A]=j(A&255,A>>8);for(let A=0;A<256;A++)for(let I=0;I<256;I++){let $=H(I-1,A)-H(I+1,A),st=H(I,A-1)-H(I,A+1),_t=(A*256+I)*4;Z.data[_t]=128+$*150,Z.data[_t+1]=128+st*150,Z.data[_t+2]=235,Z.data[_t+3]=255}W.putImageData(Z,0,0);let ut=An(V,1,!1);ut.repeat.set(1/75,1/75);let[St,vt]=$n(1024,Math.round(1024*Qn/Nn)),ct=1024/Nn,Xt={lake:["#1d6480","#2f8696","#8fc4bd"],canal:["#246f83","#38909a","#8fc4bd"],sanho:["#25727a","#3b9190","#93c6b8"],river:["#3a6f66","#517f6f","#87a88d"],lagoon:["#1787a3","#2fadba","#a4ddd6"],pearl:["#237e97","#3f9fae","#9ad3cc"],silk:["#33808c","#4f9c9e","#a2cdbd"],wave:["#27b6cf","#5fd0dc","#d5f3f0"]};a.forEach(([A,I])=>{let $=()=>{vt.beginPath(),I.forEach((_t,At)=>vt[At?"lineTo":"moveTo"]((_t[0]-Ji)*ct,(_t[1]-Ki)*ct)),vt.closePath()};vt.save(),vt.lineJoin="round",$(),vt.fillStyle=Xt[A][0],vt.lineWidth=4,vt.strokeStyle=Xt[A][2],vt.stroke(),vt.fill(),vt.clip();let st=A==="lagoon"?34:18;for(let _t=0;_t<9;_t++)vt.globalAlpha=.16,vt.strokeStyle=Xt[A][_t<5?1:2],vt.lineWidth=st*(1-_t/9.5)*2*ct,$(),vt.stroke();vt.restore()});let et=An(St);et.repeat.set(1/Nn,1/Qn),et.offset.set((Qe-Ji)/Nn,1-(tn-Ki)/Qn);let z=A=>{let I=mn(n,{color:A,map:et,roughness:.1,metalness:.1,normalMap:ut,envMapIntensity:1});return n||I.normalScale.set(.13,.13),I},at=z(16777215);at.emissive=new ce(11561612),h.push(...n?[]:[[at,"envMapIntensity",.9,2.4]],[at,"emissiveIntensity",0,.05]),a.forEach(([,A,I])=>{let $=(At,Ut)=>(Ut.forEach((Ct,te)=>At[te?"lineTo":"moveTo"](Ct[0]-Qe,-(Ct[1]-tn))),At),st=$(new yr,A);st.holes=I.map(At=>$(new Is,At));let _t=new ge(new xa(st),at);_t.rotation.x=-Math.PI/2,_t.position.y=.22,_t.receiveShadow=!0,i.add(_t)}),await s();let[xt,yt]=$n(Nn,Qn);yt.fillStyle="#fff",yt.strokeStyle="#fff";let qt=(A,I)=>{yt.beginPath(),A.forEach(($,st)=>yt[st?"lineTo":"moveTo"]($[0]-Ji,$[1]-Ki)),I&&yt.closePath()};yt.fillRect(0,0,Nn,Qn),yt.globalCompositeOperation="destination-out",qt(U,1),yt.fill(),yt.globalCompositeOperation="source-over",yt.lineWidth=8,yt.stroke(),a.forEach(([,A,I])=>{qt(A,1),yt.fill(),I.forEach($=>{yt.globalCompositeOperation="destination-out",qt($,1),yt.fill(),yt.globalCompositeOperation="source-over",yt.lineWidth=3,yt.stroke()}),qt(A,1),yt.lineWidth=3,yt.stroke()}),l.forEach(([A,I])=>{qt(I),yt.lineWidth=A+2.2,yt.stroke()}),qt(o),yt.lineWidth=21,yt.stroke(),e.t.forEach(A=>A.b.forEach(I=>{qt(vn((I[0]+I[2])/2,(I[1]+I[3])/2,Math.atan2(I[3]-I[1],I[2]-I[0]),Math.hypot(I[2]-I[0],I[3]-I[1])+(I[4]?7:14),I[4]?I[4]+7:Ql+8),1),yt.fill()})),r.bl.forEach(A=>{qt(A[3],1),yt.fill(),yt.lineWidth=4,yt.stroke()}),r.house.forEach(A=>{qt(vn(A[0],A[1],A[4]*Math.PI/180,A[2]+1.6,A[3]+1.6),1),yt.fill()}),L.forEach(A=>{qt(vn(A[1],A[2],A[5]*Math.PI/180,A[3]+4.5,A[4]+4.5),1),yt.fill()}),_e.chiem&&_e.chiem({op:qt,o:yt,rect:vn,E:r});let Jt=yt.getImageData(0,0,Nn,Qn).data,ue=(A,I)=>{if(!jn(Vs,A,I))return!1;let $=Math.round(A-Ji),st=Math.round(I-Ki);return $<0||st<0||$>=Nn||st>=Qn||Jt[(st*Nn+$)*4+3]<60};await s();let le=(A,I,$)=>{let st=A.attributes.position,_t=new ce(I),At=new ce($||I),Ut=[];A.computeBoundingBox();let Ct=A.boundingBox.min.y,te=A.boundingBox.max.y;for(let Zt=0;Zt<st.count;Zt++){let ee=_t.clone().lerp(At,(st.getY(Zt)-Ct)/(te-Ct||1));Ut.push(ee.r,ee.g,ee.b)}return A.setAttribute("color",new ve(Ut,3)),A.index?A.toNonIndexed():A},Me=n?0:1,be=(A,I,$,st)=>{let _t=new Hi(A,Me),At=_t.attributes.position;for(let Ut=0;Ut<At.count;Ut++){let Ct=Math.sin(At.getX(Ut)*9+At.getZ(Ut)*7)*.09+1;At.setXYZ(Ut,At.getX(Ut)*Ct+I,At.getY(Ut)*.85*Ct+$,At.getZ(Ut)*Ct+st)}return le(_t,"#1d351c","#6c8a45")},me=hi(n?[le(new an(.12,.2,1.3,3,1,!0).translate(0,.6,0),"#6b5540"),be(1.5,0,2,0)]:[le(new an(.12,.2,1.3,5).translate(0,.6,0),"#6b5540"),be(1.15,0,2.2,0),be(.85,.7,1.75,.35),be(.8,-.55,1.8,-.5)]);me.computeVertexNormals();let we=[];for(let A=0;A<7;A++){let I=A/7*6.283,$=Math.cos(I),st=Math.sin(I),_t=new He,At=.28;_t.setAttribute("position",new ve([0,3.9,0,$*1.1-st*At,4.15,st*1.1+$*At,$*1.1+st*At,4.15,st*1.1-$*At,$*1.1-st*At,4.15,st*1.1+$*At,$*2,3.3,st*2,$*1.1+st*At,4.15,st*1.1-$*At],3)),_t.setAttribute("uv",new ve(new Array(12).fill(0),2)),_t.computeVertexNormals(),we.push(le(_t,"#3a6330","#7f9d50"))}let wt=hi([le(new an(.11,.19,4,5).translate(0,2,0),"#8a745a"),...we]),P=[],Vt=[],It=(A,I,$)=>{ue(A,I)&&P.push([A,I,$])},Ft=(A,I,$,st)=>{let _t=0;for(let At=1;At<A.length;At++){let Ut=A[At-1],Ct=A[At],te=Math.hypot(Ct[0]-Ut[0],Ct[1]-Ut[1]);if(te)for(_t+=te;_t>=$;_t-=$){let Zt=1-(_t-$)/te,ee=-(Ct[1]-Ut[1])/te,ae=(Ct[0]-Ut[0])/te;st(Ut[0]+(Ct[0]-Ut[0])*Zt+ee*I,Ut[1]+(Ct[1]-Ut[1])*Zt+ae*I,Math.atan2(Ct[1]-Ut[1],Ct[0]-Ut[0]))}}},mt=n?1.7:1;l.forEach(([A,I])=>[-1,1].forEach($=>Ft(I,$*(A/2+2.7),5.4*mt,(st,_t)=>It(st+de()-.5,_t+de()-.5,.95+de()*.55)))),Ft(o,13,6*mt,(A,I)=>It(A,I,1.1+de()*.5)),Ft(o,-13,6*mt,(A,I)=>It(A,I,1.1+de()*.5)),a.forEach(([A,I])=>{let $=[...I,I[0]];[-1,1].forEach(st=>Ft($,st*(A==="canal"?5:A==="lagoon"?9:6),8.5*mt,(_t,At)=>{ue(_t,At)&&(Nh[A]?P:Vt).push([_t,At,.95+de()*.5])}))});let ie=(A,I)=>{let $=A.map(Zt=>Zt[0]),st=A.map(Zt=>Zt[1]),_t=Math.min(...$),At=Math.max(...$),Ut=Math.min(...st),Ct=Math.max(...st),te=(At-_t)*(Ct-Ut)*I/mt;for(let Zt=0;Zt<te;Zt++){let ee=_t+de()*(At-_t),ae=Ut+de()*(Ct-Ut);jn(A,ee,ae)&&It(ee,ae,.8+de()*.7)}};r.lots.forEach(A=>ie(A,.017)),r.uni&&ie(r.uni,.03),r.house.forEach(A=>{de()<.7/mt&&It(A[0]+(de()-.5)*7,A[1]+(de()-.5)*7,.5+de()*.35)});let bt=[];_e.cay({add:It,scat:ie,inP:jn,rnd:de,low:n,tp:P,pp:Vt,free:ue,along:Ft,roads:l,E:r});let Lt=new Ke,C=new ce,w=(A,I,$,st)=>{let _t=new xn(A,I,$.length);return $.forEach((At,Ut)=>{st(At,Ut,_t),Lt.updateMatrix(),_t.setMatrixAt(Ut,Lt.matrix)}),_t.castShadow=!0,_t.receiveShadow=!n,i.add(_t),_t},Q=new sn({vertexColors:!0,side:Ye}),Et=new sn({vertexColors:!0}),Mt=(A,I,$)=>{Lt.position.set(A[0]-Qe,0,A[1]-tn),Lt.rotation.set(0,de()*6.28,0),Lt.scale.setScalar(A[2]*1.25),$.setColorAt(I,C.setHSL(.17+de()*.13,.16+de()*.26,.62+de()*.32))},Nt=id(L,Ze,Qe,tn,n);Nt.meshes.forEach(A=>i.add(A)),h.push(...Nt.night),Nt.palms.forEach(([A,I,$])=>{(!n||de()<.6)&&Vt.push([A+Qe,I+tn,$])}),w(me,Et,P,Mt),w(wt,Q,Vt,Mt),await s();let Tt=new Ze,lt=vn(0,0,0,1,1),ot=Ce("#f1e9dc");Tt.ring(lt,0,.62,ot);let Ot=vn(0,0,0,1.12,1.16),zt=Ce("#ffffff");[[0,1],[1,2],[2,3],[3,0]].forEach(([A,I])=>{let $=Ot[A],st=Ot[I],_t=[[-.22,0],[.22,0],[.22,0],[-.22,0]],At=_t[I],Ut=_t[A],Ct=st[0]-$[0],te=st[1]-$[1],Zt=Math.hypot(Ct,te),ee=[-te/Zt*.6,.8,Ct/Zt*.6];Tt.quad([$[0],.6,$[1]],[st[0],.6,st[1]],[At[0],1,At[1]],[Ut[0],1,Ut[1]],ee,[0,0,0,0,0,0,0,0],[.999,.999,.999])});let F=Tt.build(),pt=["#9aa3aa","#8b949c","#a9a59d","#b98a72","#7f8a94"],Pt=new Ze;Pt.ring(lt,0,.62,ot);let kt=F.clone();kt.setIndex([...F.index.array].slice(24));let Yt=new sn({vertexColors:!0,side:Ye}),Kt=(A,I,$)=>{Lt.position.set(A[0]-Qe,0,A[1]-tn),Lt.rotation.set(0,-A[4]*Math.PI/180,0),Lt.scale.set(A[2],5.4*(A[5]||1),A[3]),$.setColorAt(I,C.set($.userData.r?A[5]?["#b0674c","#a35a44","#8b949c","#c0b7a8"][de()*4|0]:pt[(A[0]/90+A[1]/120|0)%5]:"#ffffff").multiplyScalar(.92+de()*.14))};if(r.house.length){let A=[...r.house,...bt],I=new xn(Pt.build(),Yt,A.length),$=new xn(kt,Yt,A.length);$.userData.r=1;for(let st of[I,$])A.forEach((_t,At)=>{Kt(_t,At,st),Lt.updateMatrix(),st.setMatrixAt(At,Lt.matrix)}),st.castShadow=!0,st.receiveShadow=!n,i.add(st)}await s();let fe=Uh(["#f3efe6","#cfc8ba","#4f6473","#f3efe6"]),Dt=new Ze,se=new Ze,re=new Ze,jt=[1,1,1],Ee=A=>A.map(I=>[I[0]-Qe,I[1]-tn]),ke=(A,I)=>{let $=A.reduce((st,_t)=>[st[0]+_t[0]/A.length,st[1]+_t[1]/A.length],[0,0]);return A.map(st=>{let _t=Math.hypot(st[0]-$[0],st[1]-$[1]);return[$[0]+(st[0]-$[0])*(1-I/_t),$[1]+(st[1]-$[1])*(1-I/_t)]})},un=[],es=_x(n);r.bl.forEach(([A,I,$,st,_t=-.72])=>{let At=Ee(st),Ut=$*ji*1.15;if(I==="school"||I==="uni"){let Ct=I==="uni"?Ce("#b9bcbb"):[Ce("#e07b3a"),Ce("#4a7fb5"),Ce("#d9d4c8")][A.length%3],te=At.reduce((Zt,ee)=>[Zt[0]+ee[0]/4,Zt[1]+ee[1]/4],[0,0]);if(At.forEach((Zt,ee)=>{if(ee===3&&I==="school")return;let ae=At[(ee+1)%4],Ne=ae[0]-Zt[0],We=ae[1]-Zt[1],fn=Math.hypot(Ne,We),Te=Math.atan2(We,Ne),$e=(Zt[0]+ae[0])/2,Sn=(Zt[1]+ae[1])/2,ze=Math.hypot(te[0]-$e,te[1]-Sn),Je=Math.min(6.5,fn*.3);Mn(Dt,se,$e+(te[0]-$e)/ze*3.6,Sn+(te[1]-Sn)/ze*3.6,Te,fn-5,Je,0,Ut,jt,Ct)}),A==="VinUni"){let Zt=Ce("#f7f3ea"),ee=Ce("#cfd0cb");[[17,0,11],[13,11,15],[9.5,15,23],[7,23,29],[4.6,29,34]].forEach(([ae,Ne,We])=>{Mn(ae>9?Dt:se,se,te[0],te[1],.5,ae,ae,Ne,We,ae>9?jt:Zt,ee),Mn(se,se,te[0],te[1],.5,ae+.8,ae+.8,We-.5,We,Zt,ee)}),un.push(["cone",te[0],39,te[1],2.2,10,"#f3ead6"],["cone",te[0],45.5,te[1],.7,5,"#e0b04a"])}}else if(I==="park")es.add(At,A);else if(I==="office"){let Ct=(ee,ae,Ne)=>[ee[0]+(ae[0]-ee[0])*Ne,ee[1]+(ae[1]-ee[1])*Ne],te=[At[0],Ct(At[0],At[1],.5),Ct(At[3],At[2],.5),At[3]],Zt=[Ct(At[0],At[1],.56),At[1],At[2],Ct(At[3],At[2],.56)];[[te,Ut],[Zt,Ut*.8]].forEach(([ee,ae])=>{re.ring(ee,0,ae,jt,12,12),se.cap(ee,ae,Ce("#8fa6b5")),re.ring(ke(ee,1.6),ae,ae+3.5,jt,12,12),se.cap(ke(ee,1.6),ae+3.5,Ce("#b9cbd6"))})}else if(I==="mall")se.ring(At,0,Ut*.72,Ce("#f6f3ec")),re.ring(ke(At,2.5),Ut*.72,Ut,jt),se.cap(At,Ut*.72,Ce("#dcd8cd")),se.cap(ke(At,2.5),Ut,Ce("#e9ecec")),un.push(["vault",(At[0][0]+At[2][0])/2,Ut,(At[0][1]+At[2][1])/2,50,12,_t]);else{if(I==="shop"||I==="med"){let Ct=At,te=(ee,ae)=>[0,1].map(Ne=>(Ct[0][Ne]*(1-ee)+Ct[1][Ne]*ee)*(1-ae)+(Ct[3][Ne]*(1-ee)+Ct[2][Ne]*ee)*ae),Zt=Math.atan2(Ct[1][1]-Ct[0][1],Ct[1][0]-Ct[0][0]);for(let ee=0;ee<9;ee++){let ae=te(.16+ee%3*.34,.18+(ee/3|0)*.32),Ne=ee%4===1;Mn(se,se,ae[0],ae[1],Zt,6+de()*5,4+de()*3,Ut,Ut+(Ne?.5:1.8),Ce(Ne?"#7fb35a":"#e9e6de"),Ce(Ne?"#7fb35a":ee%3?"#4f86ad":"#f3f1ea"))}}Dt.ring(At,0,Ut),se.cap(At,Ut,Ce(I==="shop"?"#a9b0b3":"#d9d4c8"))}});let ns=mn(n,{map:fe.map,roughnessMap:fe.rough,roughness:1,vertexColors:!0,emissive:16777215,emissiveMap:fe.dim,emissiveIntensity:0}),qs=mn(n,{vertexColors:!0,roughness:.8}),[bs,Rn]=$n(128,128),Cn=mn(n,{map:(()=>{for(let A=0;A<8;A++)for(let I=0;I<8;I++)Rn.fillStyle=["#3f78a6","#2f6592","#5590bb","#285a86"][de()*4|0],Rn.fillRect(A*16,I*16,16,16),Rn.fillStyle="rgba(205,225,238,.5)",Rn.fillRect(A*16,I*16,16,2),Rn.fillRect(A*16,I*16,1.5,16);return An(bs,1)})(),roughness:.1,metalness:.5,emissive:16777215,emissiveMap:(()=>{let[A,I]=$n(128,128);I.fillStyle="#0b1626",I.fillRect(0,0,128,128);for(let $=0;$<64;$++)de()<.3&&(I.fillStyle=de()<.7?"#ffcf86":"#cfe3ff",I.fillRect($%8*16+2,($>>3)*16+4,12,8));return An(A,1)})(),emissiveIntensity:0});h.push([ns,"emissiveIntensity",0,1.2],[Cn,"emissiveIntensity",0,.8]),[[Dt,ns],[se,qs],[re,Cn]].forEach(([A,I])=>{let $=new ge(A.build(),I);$.castShadow=$.receiveShadow=!0,i.add($)}),es.build().forEach(A=>i.add(A)),h.push(...es.night);let is=mn(n,{color:6737872,roughness:.12,metalness:.3,side:Ye});un.forEach(A=>{let I;A[0]==="cone"?(I=new ge(new Pn(A[4],A[5],4),new sn({color:A[6]})),I.position.set(A[1],A[2],A[3]),I.rotation.y=.5+Math.PI/4):(I=new ge(new an(1,1,1,18,1,!1,0,Math.PI),is),I.scale.set(A[5]*.35,A[4],A[5]/2),I.rotation.set(0,A[6],Math.PI/2,"YXZ"),I.position.set(A[1],A[2],A[3])),I.castShadow=!0,i.add(I)}),await s();let ss=[];[...l.filter(A=>A[0]>=5),[16,o],[16,o]].forEach(([A,I])=>[-1,1].forEach($=>Ft(I,$*A*.27,13,(st,_t,At)=>{de()<.55&&jn(Vs,st,_t)&&ss.push([st,_t,At])})));let fi=hi([new an(.71,.71,.5,4,1).rotateY(Math.PI/4).scale(1.6,1,.75).translate(0,.45,0),new an(.5,.66,.42,4,1).rotateY(Math.PI/4).scale(1,1,.75).translate(-.1,.9,0)]);w(fi,mn(n,{roughness:.4}),ss,(A,I,$)=>{Lt.position.set(A[0]-Qe,0,A[1]-tn),Lt.rotation.set(0,-A[2],0),Lt.scale.setScalar(1),$.setColorAt(I,C.set(["#f4f4f2","#2b2f33","#a8adb0","#b23a32","#2f5f93","#e8e6df"][de()*6|0]))});{let A=_e.thuyen.map((I,$)=>[...I,$*1.7]);w(hi([new an(.9,.5,.8,6).scale(2.2,1,1),new Pn(1.5,5,3).scale(1,1,.12).translate(0,3,0)]),mn(n,{roughness:.5}),A,(I,$,st)=>{Lt.position.set(I[0]-Qe,.5,I[1]-tn),Lt.rotation.set(0,I[2],0),Lt.scale.setScalar(1.15),st.setColorAt($,C.set(["#ffffff","#ffd23f","#ff7f50","#ffffff"][$%4]))})}let On=[];a.forEach(([A,I])=>{Nh[A]||A==="pearl"||(Ft([...I,I[0]],A==="lagoon"?5.5:3,A==="lagoon"?8:16,($,st)=>{!jn(I,$,st)&&jn(Vs,$,st)&&On.push([$,st])}),Ft([...I,I[0]],A==="lagoon"?-5.5:-3,A==="lagoon"?8:16,($,st)=>{!jn(I,$,st)&&jn(Vs,$,st)&&On.push([$,st])}))}),w(hi([le(new Pn(1.35,.9,8).translate(0,1.9,0),"#8a6a40","#c79f62"),le(new an(.09,.09,1.6,4).translate(0,.8,0),"#7a5f40")]),Et,On,(A,I,$)=>{Lt.position.set(A[0]-Qe,.15,A[1]-tn),Lt.rotation.set(0,de()*6,0),Lt.scale.setScalar(.9+de()*.35),$.setColorAt(I,C.set("#ffffff"))}),_e.rieng&&_e.rieng({S:i,water:a,mat:mn,low:n,night:h,Geo:Ze,col:Ce,box:Mn,rect:vn,tex:An,mkc:$n,rnd:de,E:r,along:Ft,inst:w,spline:Hs,vm:Et,o3:Lt,cT:C,free:ue,tree:me});let Zn=[],Li=(A,I,$)=>jn(Vs,A,I)&&Zn.push(A-Qe,$,I-tn);l.forEach(([A,I])=>Ft(I,A/2+1.4,n?13:8.5,($,st)=>Li($,st,3.2))),[-10,10].forEach(A=>Ft(o,A,13,(I,$)=>Li(I,$,4))),a.forEach(([A,I])=>{Nh[A]||[-7,7].forEach($=>Ft([...I,I[0]],$,A==="lagoon"?7:10,(st,_t)=>{jn(I,st,_t)||Li(st,_t,1.6)}))}),Nt.lamps.forEach(([A,I,$])=>Zn.push(A,$,I));let[di,D]=$n(64,64),tt=D.createRadialGradient(32,32,0,32,32,32);[[0,"rgba(255,244,214,1)"],[.14,"rgba(255,214,140,.9)"],[.4,"rgba(255,160,60,.28)"],[1,"rgba(255,140,40,0)"]].forEach(A=>tt.addColorStop(...A)),D.fillStyle=tt,D.fillRect(0,0,64,64);let ht=new He;ht.setAttribute("position",new ve(Zn,3));let Gt=new bi({map:An(di),size:n?40:30,transparent:!0,opacity:0,depthWrite:!1,blending:ai,fog:!1}),Wt=new Gi(ht,Gt);Wt.renderOrder=6,Wt.frustumCulled=!1,i.add(Wt),h.push([Gt,"opacity",0,.85]),await s();let he=(A,I)=>{let[$,st]=$n(2048,1024),_t=st.createLinearGradient(0,0,0,1024);A.forEach(([te,Zt])=>_t.addColorStop(te,Zt)),st.fillStyle=_t,st.fillRect(0,0,2048,1024);let At=(te,Zt,ee,ae,Ne,We)=>{for(let fn of[te,te-2048,te+2048]){if(fn+ee<0||fn-ee>2048)continue;st.save(),st.translate(fn,Zt),st.scale(1,ae);let Te=st.createRadialGradient(0,0,0,0,0,ee);Te.addColorStop(0,`rgba(${Ne},${We})`),Te.addColorStop(1,`rgba(${Ne},0)`),st.fillStyle=Te,st.fillRect(-ee,-ee,2*ee,2*ee),st.restore()}};if(((te,Zt,ee,ae)=>At(te,Zt,ee,.7,I?"255,244,214":"255,170,90",ae))(600,I?380:505,420,I?.5:.45),I)for(let te=0;te<44;te++){let Zt=de()*2048,ee=395+de()*88,ae=.35+(490-ee)/130;for(let Ne=0;Ne<16;Ne++){let We=de()-.5;At(Zt+We*150*ae,ee-(1-We*We*4)*de()*26*ae,(9+de()*17)*ae,.75,"255,255,255",.3)}At(Zt,ee+5*ae,62*ae,.16,"150,172,196",.22)}else for(let te=0;te<70;te++){let Zt=de()*2048,ee=300+de()*190;for(let ae=0;ae<7;ae++)At(Zt+(de()-.5)*260,ee+(de()-.5)*16,60+de()*90,.13,["120,130,175","170,140,160","90,105,155","210,160,140"][de()*4|0],.1)}let Ct=An($);return Ct.wrapS=zi,Ct},Ae=new Ls(4200,32,24),E=new ge(Ae,new In({map:he([[0,"#1f66b4"],[.34,"#3f8fd6"],[.43,"#7fbbea"],[.485,"#d6e8f2"],[.5,"#f3ead8"],[1,"#b9c7a6"]],1),side:on,fog:!1,toneMapped:!1,depthWrite:!1})),B=new ge(Ae,new In({map:he([[0,"#0a1230"],[.25,"#14234c"],[.4,"#16254e"],[.455,"#243566"],[.482,"#4d5682"],[.499,"#bd8870"],[.506,"#46506f"],[1,"#141d38"]]),side:on,fog:!1,toneMapped:!1,transparent:!0,opacity:0,depthWrite:!1}));E.renderOrder=-2,B.renderOrder=-1,i.add(E,B),h.push([B.material,"opacity",0,1]);let rt=new hs;rt.add(new ge(Ae,E.material));let it=new Rr(t),nt=it.fromScene(rt,0,1,9e3).texture,Bt=new hs,Qt=new In({map:B.material.map,side:on});Bt.add(new ge(Ae,Qt));let K=it.fromScene(Bt,0,1,9e3).texture;it.dispose(),i.environment=nt;let[ft,Rt]=$n(128,128),Ht=Rt.createRadialGradient(64,64,0,64,64,64);return[[0,"rgba(255,190,80,.95)"],[.45,"rgba(255,170,60,.5)"],[1,"rgba(255,150,40,0)"]].forEach(A=>Ht.addColorStop(...A)),Rt.fillStyle=Ht,Rt.fillRect(0,0,128,128),{night:h,halo:An(ft),e1:nt,e2:K,water:ut,trees:P.length+Vt.length}}var oe=i=>document.querySelector(i),Br=i=>[...document.querySelectorAll(i)],Fn=(i,t=1)=>i.toFixed(t).replace(".",","),Fe=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ur=_e.TYPES,xx=Object.keys(Ur).filter(i=>i!=="a"),xd=i=>{let t=i.filter(n=>n.th).length,e=i.length-t;return[e||!t?e+" t\xF2a":"",t?t+" khu th\u1EA5p t\u1EA7ng":""].filter(Boolean).join(" v\xE0 ")},Ga=()=>new Promise(i=>setTimeout(i)),ti=matchMedia("(prefers-reduced-motion: reduce)").matches,gt={type:"a",lo:null,hi:null,view:!1,vc:[],sel:null,dusk:null},De,Pe=null;fetch("data.json").then(i=>{if(!i.ok)throw 0;return i.json()}).then(async i=>{De=i,De.by=Object.fromEntries(De.t.map(s=>[s.k,s])),wx(),Qi();try{Pe=await Ax(),oe("#stage").classList.add("ready"),Pe.sync()}catch{oe("#stage").classList.add("nogl"),oe("#stage-msg").textContent="Tr\xECnh duy\u1EC7t n\xE0y kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c b\u1EA3n \u0111\u1ED3 3D. B\u1ED9 l\u1ECDc v\xE0 danh s\xE1ch t\xF2a b\xEAn d\u01B0\u1EDBi v\u1EABn d\xF9ng b\xECnh th\u01B0\u1EDDng."}let t=new URLSearchParams(location.search),e=t.get("toa"),n=t.get("goc");e&&De.by[e]&&Ha(e,!0),n&&Pe?Pe.view(n):e&&De.by[e]&&Pe&&Pe.canh(e,t.get("canh"))}).catch(()=>{oe("#stage-msg").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u b\u1EA3n \u0111\u1ED3. Anh/Ch\u1ECB th\u1EED t\u1EA3i l\u1EA1i trang, ho\u1EB7c xem b\u1EA3ng gi\xE1 theo t\xF2a b\xEAn d\u01B0\u1EDBi."});var Xs=i=>i.p[gt.type],Un=()=>gt.lo!=null||gt.hi!=null||gt.view,Ws=()=>gt.dusk??Un(),vd=i=>(gt.lo==null||i>=gt.lo)&&(gt.hi==null||i<=gt.hi),Md=i=>i[1]==="k"?(gt.lo==null||i[4]>=gt.lo)&&(gt.hi==null||i[3]<=gt.hi):vd(i[0]),kr=["b\u1EAFc","\u0111\xF4ng b\u1EAFc","\u0111\xF4ng","\u0111\xF4ng nam","nam","t\xE2y nam","t\xE2y","t\xE2y b\u1EAFc"],Sd=["","nh\xECn xa","nh\xECn r\xF5","nh\xECn g\u1EA7n"],bd=["eco","boi","cv"],zr=(i,t)=>i.vl.find(e=>e[0]===t),Va=i=>De.vc.find(t=>t[0]===i),tc=i=>i.length>1?i.slice(0,-1).join(", ")+" v\xE0 "+i[i.length-1]:i[0]||"",yx=i=>/^(Hồ|Công|Pháo|Bể|Nhánh|Biển|Kênh|Sông|Vườn|Khuôn|Điểm) /.test(i)?i[0].toLowerCase()+i.slice(1):i,wd=i=>i[0].toUpperCase()+i.slice(1),Bh=i=>yx(Va(i)[2]||Va(i)[1]),zh=i=>i<5?"g\u1EA7n nh\u01B0 m\u1ECDi t\u1EA7ng":"t\u1EEB kho\u1EA3ng t\u1EA7ng "+i,Ed=i=>i?i<15?", ngay s\xE1t":`, c\xE1ch kho\u1EA3ng ${i<995?Math.round(i/10)*10+" m":Fn(i/1e3)+" km"}`:"",vx=i=>i?". T\u1EEB xa th\u1EA5y th\xE1p tr\u01B0\u1EE3t, m\xE1i v\xF2m tr\u01B0\u1EDBc; m\u1EB7t h\u1ED3 "+(i>90?"g\u1EA7n nh\u01B0 b\u1ECB m\xE1i nh\xE0 ph\xEDa tr\u01B0\u1EDBc che":"ch\u1EC9 l\u1ED9 m\u1ED9t ph\u1EA7n, t\u1EEB kho\u1EA3ng t\u1EA7ng "+i):"",Td=i=>(typeof i[3]=="string"?i[3]:i[3].map(([t,e])=>`m\u1EB7t ${tc(t.map(n=>kr[n]))} ${zh(e)}`).join("; "))+Ed(i[2])+vx(i[5]),Mx={eco:" \u0110\u1EB9p nh\u1EA5t l\xFAc l\xEAn \u0111\xE8n, tr\u1EDDi m\xF9 th\xEC kh\xF3 th\u1EA5y.",phao:" Ch\u1EC9 c\xF3 v\xE0o d\u1ECBp l\u1EC5, s\u1EF1 ki\u1EC7n."},Fh=(i,t,e)=>{let n=zr(i,t),s=n&&typeof n[3]!="string"&&n[3].find(r=>r[0].includes(e));return s?s[1]:99},Ad=(i,t)=>kr.map((e,n)=>[n,Math.max(...t.map(s=>Fh(i,s,n)))]).sort((e,n)=>e[1]-n[1]).find(e=>e[1]<99),Sx=i=>{let t=i.vl.map(e=>e[0]).filter(e=>!bd.includes(e));return kr.map((e,n)=>{let s=t.filter(r=>Fh(i,r,n)<99);return{i:n,L:s,n:Math.max(0,...s.map(r=>Fh(i,r,n)))}}).sort((e,n)=>n.L.length-e.L.length||e.n-n.n)[0]},Rd=i=>!gt.view||(gt.vc.length?gt.vc.every(t=>zr(i,t)):i.vr===2),Cd=i=>{let t=Xs(i);return t?Md(t):gt.lo==null&&gt.hi==null&&(!i.th||gt.type==="a")},Id=i=>Cd(i)&&Rd(i),bx=i=>i.l.filter(([t,e])=>(gt.type==="a"||String(e)===gt.type)&&vd(t)).length,yd=i=>Fn(i,i%1?1:0),ts=i=>i?i[1]==="k"?(i[3]===i[4]?"":yd(i[3])+"\u2013")+yd(i[4])+" t\u1EF7":(i[1]==="o"?"":"\u2248")+Fn(i[0])+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1";function Oh(){let i=gt.lo,t=gt.hi,e=n=>Fn(n,n%1?1:0);return i==null&&t==null?"":i==null?`d\u01B0\u1EDBi ${e(t)} t\u1EF7`:t==null?`t\u1EEB ${e(i)} t\u1EF7`:`${e(i)}\u2013${e(t)} t\u1EF7`}function wx(){let i=oe("#amdlg");oe("#amx").onclick=()=>i.close(),i.addEventListener("click",s=>{s.target===i&&i.close()}),i.addEventListener("click",s=>{performance.now()-Ld<450&&(s.stopPropagation(),s.preventDefault())},!0),oe("#amprev").onclick=()=>Or(Fr-1),oe("#amnext").onclick=()=>Or(Fr+1),oe("#amsee").onclick=()=>{i.close(),oe("#stage").scrollIntoView({block:"center",behavior:ti?"auto":"smooth"}),gt.amk=Fr,Pe.mode("am"),Pe.see(Fr)},Br("[data-type]").forEach(s=>s.onclick=()=>{gt.type=s.dataset.type,Qi()}),Br("[data-r]").forEach(s=>s.onclick=()=>{let r=s.getAttribute("aria-pressed")==="true",[a,l]=s.dataset.r.split("-");gt.lo=r||!a?null:+a,gt.hi=r||!l?null:+l,oe("#lo").value=gt.lo??"",oe("#hi").value=gt.hi??"",Qi()});let t=s=>{let r=parseFloat(String(s).replace(",","."));return r>0?r:null},e=()=>{gt.lo=t(oe("#lo").value),gt.hi=t(oe("#hi").value),gt.lo!=null&&gt.hi!=null&&gt.lo>gt.hi&&([gt.lo,gt.hi]=[gt.hi,gt.lo]),Qi()},n;["lo","hi"].forEach(s=>oe("#"+s).oninput=()=>{clearTimeout(n),n=setTimeout(e,350)}),oe("#fview").onchange=s=>{gt.view=s.target.checked,gt.vc=[],Qi()},oe("#vcs").innerHTML=De.vc.map(([s,r,a])=>`<button type="button" class="fc" data-vc="${s}">${Fe(a||r)} <small></small></button>`).join(""),Br("[data-vc]").forEach(s=>s.onclick=()=>{let r=s.dataset.vc;gt.vc=gt.vc.includes(r)?gt.vc.filter(a=>a!==r):[...gt.vc,r],Qi()}),oe("#reset").onclick=()=>{gt.type="a",gt.lo=gt.hi=gt.dusk=null,gt.view=!1,gt.vc=[],oe("#lo").value=oe("#hi").value="",oe("#fview").checked=!1,Qi(),Pe&&Pe.home()},document.addEventListener("click",s=>{let r=s.target.closest("[data-am]");if(r){Or(+r.dataset.am);return}let a=s.target.closest("[data-toa]");if(a){oe("#amdlg").open&&oe("#amdlg").close(),s.preventDefault(),Ha(a.dataset.toa,!0),a.closest(".belowmap")&&oe("#ban-do").scrollIntoView({behavior:ti?"auto":"smooth"});return}let l=s.target.closest("[data-goc]");if(l&&Pe){Pe.view(l.dataset.goc);let g=oe("#stage").getBoundingClientRect();(g.top<0||g.bottom>innerHeight)&&oe("#stage").scrollIntoView({block:"center",behavior:ti?"auto":"smooth"});return}let o=s.target.closest("[data-canh]");if(o&&Pe){o.dataset.tu!==gt.sel&&Ha(o.dataset.tu,!1),Pe.canh(o.dataset.tu,o.dataset.canh);let g=oe("#stage").getBoundingClientRect();(g.top<0||g.bottom>innerHeight)&&oe("#stage").scrollIntoView({block:"center",behavior:ti?"auto":"smooth"});return}let h=s.target.closest("[data-loc]");if(h){gt.view=!0,gt.vc=[h.dataset.loc],oe("#fview").checked=!0,gt.sel&&(gt.sel=null),Qi(),Pe&&Pe.home(),oe("#ban-do").scrollIntoView({behavior:ti?"auto":"smooth"});return}let c=s.target.closest("[data-settype]");if(c){gt.type=c.dataset.settype,Qi();return}let d=s.target.closest("[data-xe]");if(d){Or(+d.dataset.xe);return}let f=s.target.closest("[data-ask]");if(f){let g=document.querySelector('[name="ghi-chu"]');g&&(g.value="Quan t\xE2m "+(De.by[f.dataset.ask].th?"":"t\xF2a ")+De.by[f.dataset.ask].n+(Oh()?", t\u1EA7m ti\u1EC1n "+Oh():"")+(gt.type!=="a"?", "+Ur[gt.type]:""))}s.target.closest("#pclose")&&(gt.sel=null,kh(),Pe&&Pe.sync(),matchMedia("(max-width: 1000px)").matches&&oe("#stage").scrollIntoView({block:"center",behavior:ti?"auto":"smooth"}))}),oe("#mini").onclick=()=>oe("#panel").scrollIntoView({behavior:ti?"auto":"smooth",block:"start"})}function Qi(){Br("[data-type]").forEach(l=>l.setAttribute("aria-pressed",l.dataset.type===gt.type)),Br("[data-r]").forEach(l=>{let[o,h]=l.dataset.r.split("-");l.setAttribute("aria-pressed",(o?+o:null)===gt.lo&&(h?+h:null)===gt.hi)});let i=l=>{let o=Xs(l);return o?o[1]==="k"?o[3]:o[0]:99},t=l=>Math.min(...gt.vc.map(o=>zr(l,o)[1]))+(gt.vc.length>1&&Ad(l,gt.vc)?9:0),e=De.t.filter(Id).sort((l,o)=>(gt.vc.length?t(o)-t(l):0)||i(l)-i(o));oe("#fvc").hidden=!gt.view,gt.view&&Br("[data-vc]").forEach(l=>{let o=l.dataset.vc,h=gt.vc.includes(o),c=h?gt.vc:[...gt.vc,o],d=De.t.filter(f=>Cd(f)&&c.every(g=>zr(f,g))).length;l.setAttribute("aria-pressed",h),l.disabled=!d&&!h,l.lastElementChild.textContent=d});let n=Un(),s=Oh();n&&(gt.nk||gt.am)&&Pe&&Pe.mode("apt");let r=De.t.filter(l=>l.p[gt.type]||gt.type==="a");oe("#count").innerHTML=n?`<b>${_e.khu2?xd(e):e.length+"/"+De.t.length+" t\xF2a"}</b> ph\xF9 h\u1EE3p: ${[s&&_e.gia+" "+Ur[gt.type]+" "+s,gt.vc.length?"nh\xECn ra "+tc(gt.vc.map(Bh)):gt.view&&"c\xF3 m\u1EB7t nh\xECn g\u1EA7n ho\u1EB7c nh\xECn r\xF5 c\u1EA3nh \u0111\u1EB9p"].filter(Boolean).join(", ")}${gt.view&&!gt.vc.length?". Ch\u1ECDn c\u1EA3nh \u1EDF tr\xEAn \u0111\u1EC3 l\u1ECDc k\u1EF9 h\u01A1n, t\xEDnh c\u1EA3 n\u01A1i nh\xECn xa.":""}`:`<b>${xd(_e.khu2?r:De.t)}</b>, \u0111ang xem ${_e.gia} ${Ur[gt.type]}`;let a="";if(s&&e.length<8){let l=xx.filter(o=>o!==gt.type).map(o=>[o,De.t.filter(h=>h.p[o]&&Md(h.p[o])&&Rd(h)).length]).filter(o=>o[1]);l.length?a=(e.length?"Mu\u1ED1n th\xEAm l\u1EF1a ch\u1ECDn? ":`Kh\xF4ng ${_e.dv} n\xE0o c\xF3 ${_e.gia} ${Ur[gt.type]} ${s}. `)+`V\u1EDBi t\u1EA7m n\xE0y, th\u1EED xem: ${l.map(([o,h])=>`<button type="button" class="lk" data-settype="${o}">${Ur[o]} (${h} ${_e.dv})</button>`).join(" ")}`:e.length||(a="Ch\u01B0a c\xF3 t\xF2a n\xE0o kh\u1EDBp. Anh/Ch\u1ECB n\u1EDBi kho\u1EA3ng gi\xE1 ho\u1EB7c b\u1ECF l\u1ECDc h\u01B0\u1EDBng nh\xECn.")}oe("#hint").innerHTML=a,oe("#hint").hidden=!a,oe("#list").innerHTML=n?e.map(l=>{let o=Xs(l),h=s?bx(l):0;return`<li><button type="button" data-toa="${l.k}"><b>${Fe(l.n)}</b><span class="lp">${ts(o)}</span><small>${Fe(De.z[l.z].e||De.z[l.z].n)}${s?` \xB7 ${l.l.length?h+" tin rao trong t\u1EA7m":o&&o[1]==="k"?"kho\u1EA3ng tham kh\u1EA3o":"ch\u01B0a c\xF3 tin ri\xEAng"}`:""}</small>${gt.view?`<small class="lv">${Fe(Ex(l))}</small>`:""}</button></li>`}).join(""):"",oe("#listbox h2").textContent=`${_e.khu2?"N\u01A1i":"T\xF2a"} ph\xF9 h\u1EE3p, ${gt.vc.length?"nh\xECn g\u1EA7n x\u1EBFp tr\u01B0\u1EDBc":"gi\xE1 t\u1EEB th\u1EA5p \u0111\u1EBFn cao"}`,oe("#listbox").hidden=!n||!e.length,kh(),Pe&&Pe.sync()}function Ex(i){if(gt.vc.length>1){let e=Ad(i,gt.vc);return e?`M\u1EB7t ${kr[e[0]]} th\u1EA5y c\u1EA3 ${gt.vc.length} c\u1EA3nh, ${zh(e[1])}`:i.th?"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t d\xE3y kh\xE1c nhau":"M\u1ED7i c\u1EA3nh \u1EDF m\u1ED9t m\u1EB7t kh\xE1c nhau c\u1EE7a t\xF2a"}let t=gt.vc.length&&zr(i,gt.vc[0]);return t?wd((t[1]?Sd[t[1]]+", ":"")+Td(t)):"Th\u1EA5y "+tc(i.vl.filter(e=>e[1]>1&&!bd.includes(e[0])).map(e=>Bh(e[0])))}function Ha(i,t){gt.sel=i,kh(),Pe&&(Pe.sync(),t&&Pe.fly(i))}function kh(){let i=oe("#panel"),t=De.by[gt.sel],e=oe("#mini");if(e.hidden=!t,i.parentNode.classList.toggle("co-toa",!!t),!t){i.innerHTML=oe("#ptpl").innerHTML;return}let n=De.z[t.z],s=Xs(t);e.innerHTML=`<b>${Fe(t.n)}</b> ${ts(s)} <span>Xem \u01B0u, nh\u01B0\u1EE3c \u0111i\u1EC3m \u2193</span>`;let r=_e.chung(n),a=(S,_)=>{let p=t.p[S];return p?p[1]==="k"?`<tr${S===gt.type?' class="on"':""}><th>${_}</th><td><b>${ts(p)}</b></td><td><small>${Fe(p[5]||"kho\u1EA3ng tham kh\u1EA3o")}</small></td></tr>`:`<tr${S===gt.type?' class="on"':""}><th>${_}</th><td><b>${ts(p)}</b></td><td>${Fn(p[3])===Fn(p[4])?Fn(p[3]):Fn(p[3])+"\u2013"+Fn(p[4])} t\u1EF7<small>${p[1]==="o"?p[2]+" tin c\u1EE7a t\xF2a":p[2]+" tin "+r}</small></td></tr>`:`<tr><th>${_}</th><td colspan="2">Ch\u01B0a c\xF3 d\u1EEF li\u1EC7u</td></tr>`},l=(S,_)=>{let p=t.p[S];return p?`<tr${S===gt.type?' class="on"':""}><th>${_}</th><td colspan="2"><b>${ts(p)}</b><small>${Fe(p[5]||"")}</small></td></tr>`:""},o=S=>"<ul>"+S.map(_=>`<li>${Fe(_)}</li>`).join("")+"</ul>",h=S=>Math.max(1,Math.round(S*75/1e3/20*60)),c=Object.entries(t.w).sort((S,_)=>S[1]-_[1]).map(([S,_])=>`<li><span>${S}</span><b>${_<=15?`${_} ph\xFAt \u0111i b\u1ED9`:`${h(_)} ph\xFAt \u0111i xe`}</b></li>`).join(""),d=t.th?null:Sx(t),f=d&&d.L.length>1?`M\u1EB7t ${kr[d.i]}, ${zh(d.n)}, th\u1EA5y c\xF9ng l\xFAc ${Fe(tc(d.L.map(Bh)))}.`:"",g=t.p.a&&t.p.a[1]==="o",u=De.am.map((S,_)=>[_,S.xe&&!S.cho?Pd(t,S):1e9]).sort((S,_)=>S[1]-_[1])[0];i.innerHTML=`<div class="ph1"><div><p class="eyebrow">${Fe(n.e||n.n)}</p><h2>${Fe(t.n)}</h2></div><button type="button" id="pclose" aria-label="\u0110\xF3ng">\xD7</button></div>
  <p class="pmeta">${t.mo?Fe(t.mo):`${t.f} t\u1EA7ng${t.u?` \xB7 ${t.u.toLocaleString("vi-VN")} c\u0103n`:""}`} \xB7 ${Fe(n.h)}</p>
  ${t.ap?`<p class="warn">${Fe(typeof t.ap=="string"?t.ap:"V\u1ECB tr\xED t\xF2a n\xE0y tr\xEAn b\u1EA3n \u0111\u1ED3 l\xE0 g\u1EA7n \u0111\xFAng: t\xE0i li\u1EC7u em c\xF3 ch\u1EC9 r\xF5 l\xF4 \u0111\u1EA5t, ch\u01B0a r\xF5 t\xF2a n\xE0o \u0111\u1EE9ng tr\u01B0\u1EDBc, t\xF2a n\xE0o \u0111\u1EE9ng sau.")}</p>`:""}
  ${t.th?`<table class="ptab ptk"><caption>Kho\u1EA3ng ${_e.gia}</caption><tbody>${_e.HANGTT.map(S=>l(...S)).join("")}</tbody></table>`:`<table class="ptab"><caption>${t.p.a&&t.p.a[1]==="k"?"M\u1EE9c gi\xE1 d\u1EF1 ki\u1EBFn":"Gi\xE1 rao trung b\xECnh"}</caption><tbody>${_e.HANG.map(S=>a(...S)).join("")}</tbody></table>`}
  ${n.gia?`<p class="warn">${Fe(n.gia)}</p>`:g||t.th?"":t.p.a?`<p class="warn">D\u1EA5u \u2248: t\xF2a n\xE0y qu\xE1 \xEDt tin rao n\xEAn d\xF9ng s\u1ED1 c\u1EE7a ${r}.</p>`:'<p class="warn">Ch\u1EE7 \u0111\u1EA7u t\u01B0 ch\u01B0a c\xF4ng b\u1ED1 t\xEAn t\xF2a n\xE0y n\xEAn em ch\u01B0a g\u1EAFn gi\xE1.</p>'}
  <h3>${t.th?"V\u1ECB tr\xED":"H\u01B0\u1EDBng nh\xECn"} ${t.vr===2?'<span class="tag2">H\u01B0\u1EDBng \u0111\u1EB9p</span>':""}</h3><p>${Fe(t.v)}${t.th?"":` <small>${t.vs==="r"?"Theo ghi ch\xFA trong tin rao.":"Suy t\u1EEB v\u1ECB tr\xED tr\xEAn b\u1EA3n \u0111\u1ED3, ch\u01B0a ki\u1EC3m t\u1EA1i c\u0103n."}</small>`}</p>
  ${t.vl.length?`<h3>C\u1EA3nh nh\xECn th\u1EA5y${t.th?"":", theo m\u1EB7t v\xE0 t\u1EA7ng"}</h3>${f?`<p class="nc">${f}</p>`:""}<ul class="vls">${t.vl.map(S=>`<li><b>${Fe(Va(S[0])[1])}</b>${S[1]?` <span class="muc m${S[1]}">${Sd[S[1]]}</span>`:""}<span class="vx">${Fe(wd(Td(S)))}.${Mx[S[0]]||""}${S[4]?` <button type="button" class="lk" data-canh="${S[0]}" data-tu="${t.k}" aria-label="Xem th\u1EED t\u1EEB ban c\xF4ng: ${Fe(Va(S[0])[1])}">Xem th\u1EED</button>`:""}</span></li>`).join("")}</ul><p class="tiny">Em t\xEDnh t\u1EEB v\u1ECB tr\xED v\xE0 chi\u1EC1u cao nh\xE0 tr\xEAn b\u1EA3n \u0111\u1ED3, c\xF3 th\u1EC3 l\u1EC7ch v\xE0i t\u1EA7ng. C\xE2y l\u1EDBn ho\u1EB7c nh\xE0 x\xE2y sau c\xF3 th\u1EC3 che b\u1EDBt, n\xEAn l\xEAn \u0111\xFAng c\u0103n \u0111\u1EC3 xem.</p>`:""}
  <h3>V\xEC sao c\xF3 gi\xE1 n\xE0y</h3><p>${Fe(n.why)}</p>
  <div class="pc"><div class="pro"><h3>\u01AFu \u0111i\u1EC3m</h3>${o(n.pro)}</div><div class="con"><h3>Nh\u01B0\u1EE3c \u0111i\u1EC3m</h3>${o(n.con)}</div></div>
  <h3>Ch\u1ED7 \u0111\u1EC3 \xF4 t\xF4</h3><p class="oto">${n.xe?Fe(n.xe):`${n.ham?`<b>${n.ham} t\u1EA7ng h\u1EA7m.</b>`:"<b>Em ch\u01B0a c\xF3 t\xE0i li\u1EC7u ghi s\u1ED1 t\u1EA7ng h\u1EA7m.</b>"} Nh\xE0 \u0111\u1EC3 xe nhi\u1EC1u t\u1EA7ng g\u1EA7n nh\u1EA5t: <button type="button" class="lk" data-xe="${u[0]}">${Fe(De.am[u[0]].n)}</button>, kho\u1EA3ng ${u[1]} ph\xFAt \u0111i b\u1ED9. ${n.ham===1?"Nh\xE0 c\xF3 \xF4 t\xF4 n\xEAn h\u1ECFi ban qu\u1EA3n l\xFD c\xF2n su\u1EA5t g\u1EEDi th\xE1ng kh\xF4ng, r\u1ED3i m\u1EDBi \u0111\u1EB7t c\u1ECDc.":"Su\u1EA5t g\u1EEDi th\xE1ng v\xE0 m\u1EE9c ph\xED c\u1EA7n h\u1ECFi ban qu\u1EA3n l\xFD t\u1EA1i th\u1EDDi \u0111i\u1EC3m mua."}${n.xeq?" "+Fe(n.xeq):""}`}</p>
  <h3>C\u01B0 d\xE2n \u0111\u01B0\u1EE3c d\xF9ng</h3>${o(n.am)}
  <h3>\u0110i l\u1EA1i trong khu</h3><ul class="walk">${c}</ul><p class="tiny">\u01AF\u1EDBc t\xEDnh t\u1EEB b\u1EA3n \u0111\u1ED3: \u0111i b\u1ED9 4,5 km/gi\u1EDD, xe 20 km/gi\u1EDD, ch\u01B0a t\xEDnh th\u1EDDi gian ch\u1EDD thang m\xE1y v\xE0 g\u1EEDi xe.</p>
  <div class="pcta"><a class="btn btn-primary" href="#lien-he" data-ask="${t.k}">H\u1ECFi c\u0103n ${t.th?"":"t\xF2a "}${Fe(t.n)}</a>${n.u?`<a class="btn btn-ghost" href="${n.u}">Trang ${Fe(n.n)}</a>`:""}</div>`,i.scrollTop=0}var Pd=(i,t)=>Math.max(1,Math.round(Math.hypot(i.c[0]-t.x,i.c[1]-t.y)*2.95*1.35/75)),Tx=i=>De.t.map(t=>[t,Pd(t,i)]).sort((t,e)=>t[1]-e[1]).slice(0,4),Fr=0,Ld=-999,Dd=".webp?v=2";function Or(i){Fr=(i+De.am.length)%De.am.length;let t=De.am[Fr],e=oe("#amdlg");oe("#amimg").src=`ti/${t.k}${Dd}`,oe("#amimg").alt=t.n,oe("#amname").textContent=t.n,oe("#amkind").textContent={c:"\u1EA2nh ch\u1EE5p",p:"\u1EA2nh ph\u1ED1i c\u1EA3nh",m:"\u1EA2nh minh h\u1ECDa",b:"H\xECnh d\u1EF1ng tr\xEAn b\u1EA3n \u0111\u1ED3 n\xE0y"}[t.l]+(t.ng?" \xB7 "+t.ng:""),oe("#amtext").textContent=t.d,oe("#amnear").innerHTML=Tx(t).map(([n,s])=>`<button type="button" class="fc" data-toa="${n.k}">${Fe(n.s||n.n)} <small>${s} ph\xFAt</small></button>`).join(""),oe("#amsee").hidden=!Pe,e.open||e.showModal(),e.scrollTop=0}async function Ax(){let i=oe("#stage"),t=oe("#gl"),e=oe("#labels"),n=oe("#lines"),s=i.clientWidth<700||matchMedia("(pointer: coarse)").matches,r=new ql({canvas:t,antialias:!0,powerPreference:"high-performance"}),a=Math.min(devicePixelRatio||1,s?1.75:2);r.setPixelRatio(a),r.toneMapping=Aa,r.toneMappingExposure=1.06,r.shadowMap.enabled=!0,r.shadowMap.type=Ns,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;let l=new hs,o=new bn(34,1,6,9500);l.fog=new ia(14674150,1100,4700);let h=new Sa(13624309,9212528,1),c=new Ea(16770751,3.6);c.position.set(-560,470,330),c.castShadow=!0;{let D=c.shadow.camera;[D.right,D.top]=_e.bong,D.left=-D.right,D.bottom=-D.top,D.near=50,D.far=1700,c.shadow.mapSize.setScalar(s?2048:4096),c.shadow.bias=-6e-4,c.shadow.normalBias=.9}l.add(h,c);let d=(D,tt,ht=0)=>new Y(D-Qe,ht,tt-tn);await Ga();let f=await _d(l,r,De,s,Ga),g={},u=[],S=[],_={},p=md(),x=new Xn(1,1).rotateX(-Math.PI/2),y=new Ke,M=new In({color:14042437,side:2,transparent:!0,opacity:.9});for(let D of De.t){(!_[D.z]||D.th)&&await Ga();let tt=_[D.z]||(_[D.z]=D.th?_e.matnha(D,s):Uh(Nr[D.z],D.z==="lop",s)),[ht,Gt,Wt,he,Ae,E]=D.th?_e.khoinha(D,De,s):gd(D),B=mn(s,{map:tt.map,roughnessMap:tt.rough,roughness:1,metalness:.05,vertexColors:!0,emissive:16777215,emissiveMap:tt.dim,emissiveIntensity:0}),rt=mn(s,{vertexColors:!0,roughness:.85,emissive:16755002,emissiveIntensity:0});[[ht,B],[Gt,rt]].forEach(([K,ft])=>{let Rt=new ge(K,ft);Rt.castShadow=Rt.receiveShadow=!0,Rt.userData.k=D.k,l.add(Rt),D.th||(u.push(Rt),S.push(Rt))});let it=null;if(D.th){let K=new ge(Ae,M);K.visible=!1,K.userData.k=D.k,l.add(K),u.push(K),it=new ge(E,M),it.visible=!1,l.add(it)}let nt=mn(s,{color:Nr[D.z][3],vertexColors:!0,roughness:.8,emissive:16755002,emissiveIntensity:0});if(!s&&!D.th){let K=new xn(p,nt,he.length/6);for(let ft=0;ft<he.length;ft+=6)y.position.set(he[ft],he[ft+1],he[ft+2]),y.rotation.y=-he[ft+3]+(he[ft+4]<0?Math.PI:0),y.scale.set(he[ft+5],ji,.95),y.updateMatrix(),K.setMatrixAt(ft/6,y.matrix);K.receiveShadow=!0,l.add(K),S.push(K)}let Bt=new ge(x,new In({map:f.halo,transparent:!0,opacity:0,depthWrite:!1,blending:ai,fog:!1}));Bt.position.set(D.c[0]-Qe,.9,D.c[1]-tn),Bt.scale.set(78,1,78),Bt.renderOrder=5,Bt.visible=!1,l.add(Bt);let Qt=document.createElement("button");Qt.type="button",Qt.className="gtag",Qt.tabIndex=-1,Qt.dataset.toa=D.k,e.appendChild(Qt),g[D.k]={t:D,m:B,top:rt,bm:nt,bc:new ce(Nr[D.z][3]),halo:Bt,fx:tt,e:Qt,vien:it,a:d(D.c[0],D.c[1],Wt+7),hy:Wt,cur:0,dim:0,w:0}}await Ga();let T=new ge(new _a(24,28,48),M);T.rotation.x=-Math.PI/2,T.visible=!1,l.add(T);let v=!1,m=_e.marks(Yn).map(([D,tt,ht,Gt=3,Wt=0])=>{let he=document.createElement("span");return he.className="mk",he.textContent=D,e.appendChild(he),{e:he,n:D,k:Wt,a:d(tt,ht,Gt)}}),b={e:document.createElement("span"),n:"",k:3,a:new Y};b.e.className="mk mkc",e.appendChild(b.e),m.push(b);let L=oe("#cap"),R=null,U=null,G=(()=>{let D=[],tt=[],ht=new ce,Gt=52;[[-27,27,4,16761946],[-10,39,-6,16738908],[8,30,6,7326719],[25,37,-3,16770976],[0,21,9,13208575]].forEach(([Ae,E,B,rt],it)=>{let nt=9+it%3*2.4;for(let Bt=0;Bt<Gt;Bt++){let Qt=1-2*(Bt+.5)/Gt,K=Bt*2.39996,ft=Math.sqrt(1-Qt*Qt);for(let Rt=3;Rt<10;Rt++){let Ht=Rt/9;D.push(Ae+Math.cos(K)*ft*nt*Ht,E+Qt*nt*Ht-Ht*Ht*2,B+Math.sin(K)*ft*nt*Ht),ht.set(rt).multiplyScalar(.2+Ht*.8),tt.push(ht.r,ht.g,ht.b)}}});let Wt=new He;Wt.setAttribute("position",new ve(D,3)),Wt.setAttribute("color",new ve(tt,3));let he=new Gi(Wt,new bi({size:2.1,map:f.halo,vertexColors:!0,transparent:!0,depthWrite:!1,blending:ai,fog:!1}));return he.visible=!1,he.frustumCulled=!1,he.renderOrder=6,l.add(he),he})(),O=De.am.map((D,tt)=>{let ht=document.createElement("button");return ht.type="button",ht.className="am",ht.tabIndex=-1,ht.innerHTML=`<img src="ti/${D.k}-nho${Dd}" width="228" height="152" alt="" decoding="async"><span>${Fe(D.n)}</span>`,ht.onclick=()=>Or(tt),e.appendChild(ht),{e:ht,q:D,a:d(D.x,D.y,D.h)}}),X=De.env.nk.filter(D=>D[6]).map(D=>{let tt=document.createElement("span");return tt.className="nk nk-"+({ten:"s",bad:"s",bas:"s",foot:"s",gym:"s",pool:"w",poolr:"w",pond:"w",splash:"w",jap:"g",yoga:"g",play:"k",gard:"g",lawn:"g",gazebo:"g",petal:"g",bbq:"k"}[D[0]]||"p"),tt.textContent=D[6],e.appendChild(tt),{e:tt,z:_e.nkz[D[7]]||D[7],a:d(D[1],D[2],{light:13,clock:15,eiffel:13}[D[0]]||3.5)}}),q=De.am.map((D,tt)=>({q:D,i:tt})).filter(D=>D.q.xe).map(({q:D,i:tt})=>{let ht=document.createElement("button");return ht.type="button",ht.className=D.cho?"xe cho":"xe",ht.tabIndex=-1,ht.innerHTML=`<b>P</b><span>${Fe(D.n)}</span>`,ht.setAttribute("aria-label",D.n),ht.title=D.n,ht.onclick=()=>Or(tt),e.appendChild(ht),{e:ht,q:D,a:d(D.x,D.y,D.h)}}),k=new Jl(o,t);t.style.touchAction="pan-y";let N=0;t.addEventListener("touchend",()=>{N=0}),t.addEventListener("touchmove",D=>{if(D.touches.length<2||(D.cancelable&&D.preventDefault(),!R))return;let[tt,ht]=D.touches,Gt=Math.hypot(tt.clientX-ht.clientX,tt.clientY-ht.clientY);N&&qt(N/Gt),N=Gt},{passive:!1}),t.addEventListener("pointercancel",()=>{It=null,k.enableDamping=!1,k.update(),k.enableDamping=!ti}),k.enableDamping=!ti,k.dampingFactor=s?.09:.12;let J=k.rotateSpeed=s?.75:1;k.maxPolarAngle=1.5,k.minPolarAngle=.12,k.minDistance=130,k.maxDistance=1900,k.enableZoom=!0,k.zoomSpeed=.9;let V=!1;t.addEventListener("pointerdown",()=>{V=!0}),i.addEventListener("pointerleave",D=>{D.pointerType==="mouse"&&(V=!1)}),t.addEventListener("wheel",D=>{let tt=V||D.ctrlKey;R&&tt&&(D.preventDefault(),qt(D.deltaY>0?1.07:.93)),(R||!tt)&&D.stopImmediatePropagation()},{capture:!0,passive:!1});let W=0,Z=0,j=0,dt=0,H=!0,ut=0,St=null,vt=0,ct=()=>{let[D,tt,ht]=_e.nha(Z<700,Z/j),Gt=d(...tt);return[Gt.clone().add(new Y(...ht).multiplyScalar(D)),Gt]},Xt=[130,1.5],et=D=>{[k.minDistance,k.maxPolarAngle]=D},z=D=>{D!==o.fov&&(o.fov=D,o.updateProjectionMatrix())},at=[0,0],xt=-1,yt=()=>{k.rotateSpeed=-o.fov/250},qt=D=>{z(Math.max(16,Math.min(72,o.fov*D))),yt(),H=!0},Jt=D=>{o.near=D,o.updateProjectionMatrix()},ue=()=>{let D=k.target.clone().sub(o.position).setLength(.1);k.target.copy(o.position).add(D),k.minDistance=.09,k.maxDistance=.11,k.minPolarAngle=.5,k.maxPolarAngle=2.1,[k.minAzimuthAngle,k.maxAzimuthAngle]=at,k.enablePan=!1,yt(),Jt(1.5),H=!0},le=()=>{if(k.maxDistance>1)return;let D=k.target.clone().sub(o.position).setLength(150);k.target.copy(o.position).add(D),k.maxDistance=1900,k.minPolarAngle=.12,k.minAzimuthAngle=-1/0,k.maxAzimuthAngle=1/0,k.enablePan=!0,k.rotateSpeed=J,Jt(6)},Me=()=>{let D=k.target.clone().sub(o.position).normalize(),[tt,ht]=at,Gt=(tt+ht)/2,Wt=Math.atan2(-D.x,-D.z)-Gt,he=Gt+Math.atan2(Math.sin(Wt),Math.cos(Wt)),Ae=Math.hypot(D.x,D.z);(he+xt*.2<tt||he+xt*.2>ht)&&(xt=-xt);let E=Math.max(tt,Math.min(ht,he+xt*Math.PI/4));me(o.position.clone(),o.position.clone().add(new Y(-Math.sin(E)*Ae,D.y,-Math.cos(E)*Ae).multiplyScalar(150)),o.fov,be)},be=[20,2.1],me=(D,tt,ht=34,Gt)=>{if(le(),Gt||(R=null),Gt=Gt||Xt,ti){et(Gt),z(ht),o.position.copy(D),k.target.copy(tt),k.update(),Gt===be&&ue(),H=!0;return}Gt[0]<k.minDistance&&et(Gt),St={t0:performance.now(),a:o.position.clone(),b:D,c:k.target.clone(),d:tt,f:[o.fov,ht],l:Gt},H=!0},we=()=>{let D=i.getBoundingClientRect();if(!D.width)return;let tt=!Z;Z=D.width,j=D.height;let ht=innerWidth>1e3&&oe(".qc-dock")?.getBoundingClientRect();if(dt=ht&&ht.width?Math.max(0,D.right-ht.left+8):0,r.setSize(Z,j,!1),o.aspect=Z/j,o.updateProjectionMatrix(),tt){let[Gt,Wt]=ct();o.position.copy(Gt),k.target.copy(Wt),k.update()}H=!0};new ResizeObserver(we).observe(i),we(),k.addEventListener("change",()=>{H=!0;let D=k.target,[tt,ht]=_e.gh;D.x=Math.max(-tt,Math.min(tt,D.x)),D.z=Math.max(-ht,Math.min(ht,D.z))}),k.addEventListener("start",()=>{if(R){St&&(o.position.copy(St.b),k.target.copy(St.d),z(St.f[1]),St=null,ue());return}St=null,F=!1}),k.addEventListener("end",()=>{let D=Tt[zt];D&&(Math.hypot(k.target.x-D.a.x,k.target.z-D.a.z)>D.r*1.7+20||o.position.distanceTo(k.target)>760)&&(zt=null,H=!0)}),s&&e.classList.add("touch");let wt=D=>{if(!s)return null;let tt=t.getBoundingClientRect(),ht=D.clientX-tt.left,Gt=D.clientY-tt.top,Wt=null;for(let he of fe)if(he.e.onclick||he.e.dataset.toa){let Ae=he.x-5,E=he.y-5;if(ht>=Ae&&ht<=Ae+he.w+10&&Gt>=E&&Gt<=E+he.h+10){let B=Math.hypot(ht-he.x-he.w/2,Gt-he.y-he.h/2);(!Wt||B<Wt.d)&&(Wt={e:he.e,d:B})}}return Wt&&Wt.e},P=new Sr,Vt=new $t,It=null,Ft=D=>{let tt=t.getBoundingClientRect();Vt.set((D.clientX-tt.left)/tt.width*2-1,-(D.clientY-tt.top)/tt.height*2+1),P.setFromCamera(Vt,o);let ht=P.intersectObjects(u)[0];return ht&&ht.object.userData.k};t.addEventListener("pointerdown",D=>It=[D.clientX,D.clientY]),t.addEventListener("pointerup",D=>{if(It&&Math.hypot(D.clientX-It[0],D.clientY-It[1])<(s?10:6)){let tt=wt(D);if(tt){Ld=performance.now(),tt.click(),It=null;return}let ht=Ft(D);ht&&Ha(ht,!1)}It=null}),t.addEventListener("pointermove",D=>{D.pointerType==="mouse"&&!D.buttons&&(t.style.cursor=Ft(D)?"pointer":"grab")});let mt=D=>{if(R){qt(D);return}let tt=o.position.clone().sub(k.target).multiplyScalar(D),ht=tt.length();tt.setLength(Math.max(k.minDistance,Math.min(k.maxDistance,ht))),F=!1,me(k.target.clone().add(tt),k.target.clone())};oe("#zin").onclick=()=>mt(.7),oe("#zout").onclick=()=>mt(1.4),oe("#rot").onclick=()=>{if(R){St||Me();return}let D=o.position.clone().sub(k.target).applyAxisAngle(new Y(0,1,0),Math.PI/4);F=!1,me(k.target.clone().add(D),k.target.clone())},oe("#capx").onclick=()=>Pe.fly(U),oe("#sun").onclick=()=>{let D=!Ws();ot=!1,gt.dusk=D===Un()?null:D,Pe&&Pe.sync()},oe("#apt").onclick=()=>Pe.mode("apt"),oe("#amb").onclick=()=>{gt.amk=null,Pe.mode("am")},oe("#nkb").onclick=()=>Pe.mode("nk"),oe("#home").onclick=()=>{zt=null,F=!1,Ot();let[D,tt]=ct();me(D,tt)};let ie=new ce(14411240),bt=new ce(1780560),Lt=new ce(16768948),C=new ce(10335487),w=new ce(14083829),Q=new ce(7637172),Et=new ce(16777215),Mt=new ce(5988224),Nt=new ce(16767428),Tt={};Object.values(g).forEach(D=>{(Tt[D.t.z]||(Tt[D.t.z]={z:D.t.z,L:[],a:new Y})).L.push(D)}),Object.values(Tt).forEach(D=>{D.L.forEach(ht=>D.a.add(ht.a)),D.a.divideScalar(D.L.length),D.r=Math.max(26,...D.L.map(ht=>Math.hypot(ht.a.x-D.a.x,ht.a.z-D.a.z)+(ht.t.r||12))),D.hy=Math.max(...D.L.map(ht=>ht.hy)),D.a.y=D.hy+7;let tt=D.e=document.createElement("button");tt.type="button",tt.className="gz",tt.tabIndex=-1,e.appendChild(tt),tt.onclick=()=>{if(D.L[0].t.th&&!gt.nk){zt=D.z,Ha(D.L[0].t.k,!0);return}zt=D.z;let ht=lt(gt.nk||gt.am?1.15:.8).setLength(gt.nk?Math.min(Z<700?480:340,Math.max(150,D.r*(Z<700?5.4:3.9))):Z<700?600:500),Gt=D.a.clone();Gt.y=gt.nk?0:20,me(Gt.clone().add(ht),Gt)}});let lt=D=>{let tt=o.position.clone().sub(k.target),ht=Math.hypot(tt.x,tt.z)||1;return tt.y=Math.max(tt.y,ht*D),tt},ot=!1,Ot=()=>{ot&&(ot=!1,gt.dusk=null,Pe.sync())},zt=null,F=!1,pt=(D,tt)=>D.flatMap(ht=>tt.map(Gt=>[Gt,ht])).sort((ht,Gt)=>Math.hypot(ht[0],ht[1]*1.2)-Math.hypot(Gt[0],Gt[1]*1.2)),Pt=[[0,6],[0,24],[0,42],[0,60]],kt=pt([-26,-14,-5,4,14,24,34],[0,-14,14,-26,26,-38,38]),Yt=pt([6,28,50,72,94,116],[0,-40,40,-80,80]),Kt=[];for(let D of[6,24,42,60,80,105,130])for(let tt of[0,-35,35,-65,65,-95,95])Kt.push([tt,D]);for(let D of[-14,-36])for(let tt of[-60,60,-95,95])Kt.push([tt,D]);Kt.sort((D,tt)=>Math.hypot(D[0],D[1])-Math.hypot(tt[0],tt[1]));for(let D of[-140,140,-185,185])for(let tt of[0,30,60,-30])Kt.push([D,tt]);for(let D of[-16,-38,-60])for(let tt of[0,30,-30,55,-55,80,-80,110,-110])Kt.push([tt,D]);let fe=[],Dt=(D,tt,ht,Gt,Wt,he,Ae,E)=>{D.style.transform=`translate3d(${tt.toFixed(1)}px,${ht.toFixed(1)}px,0)`,fe.push({e:D,x:tt,y:ht,a:Gt,dx:tt-Wt,dy:ht-he,w:Ae,h:E})},se=(D,tt)=>{D._v!==tt&&(D._v=tt,D.style.visibility=tt?"visible":"hidden")},re=new Y;function jt(){for(let D of fe){re.copy(D.a).project(o),D.x=(re.x+1)/2*Z+D.dx,D.y=(1-re.y)/2*j+D.dy;let tt=re.z<1&&D.x>-D.w*.5&&D.x<Z-D.w*.5&&D.y>(Z<700?58:0)&&D.y<j-8;se(D.e,tt),tt&&(D.e.style.transform=`translate3d(${D.x.toFixed(1)}px,${D.y.toFixed(1)}px,0)`)}}let Ee=_e.land,ke=oe(".mctl").offsetWidth+22;function un(){fe.length=0;let D="",tt=new Y,ht=[[0,0,Z<=700?Z:ke,62]],Gt=(K,ft,Rt,Ht)=>ht.some(A=>K<A[2]&&Rt>A[0]&&ft<A[3]&&Ht>A[1])?!1:(ht.push([K,ft,Rt,Ht]),!0),Wt=()=>{let K=Z<700,ft=K?40:58,Rt=K?26:34,Ht=K?76:96,A=K?23:27,I=gt.amk==null?O:[O[gt.amk],...O.filter((Ut,Ct)=>Ct!==gt.amk)],$=[];for(let Ut of I){if(Ut.on=!1,!gt.am){se(Ut.e,!1);continue}tt.copy(Ut.a).project(o);let Ct=(tt.x+1)/2*Z,te=(1-tt.y)/2*j;if(tt.z>1||Ct<14||Ct>Z-14||te<60||te>j-6){se(Ut.e,!1);continue}$.push([Ut,Ct,te])}let st=(Ut,Ct,te,Zt)=>{let ee=Zt===1?Ht:Zt===2?Rt:14,ae=Zt===1?ft+7:Zt===2?Rt+6:7,Ne=Zt===1?ae+A:Zt===2?ae:14;return Zt===1&&(Ct<ee/2||Ct>Z-ee/2||te+A>j)||Zt<3&&!Ee.includes(Ut.q.k)&&$.some(([We,fn,Te])=>We!==Ut&&fn>Ct-ee/2-6&&fn<Ct+ee/2+6&&Te>te-ae-6&&Te<te-ae+Ne+6)||!Gt(Ct-ee/2-2,te-ae-2,Ct+ee/2+2,te-ae+Ne+1)?!1:(Ut.on=!0,Ut.lv=Zt,Ut.e.dataset.lv=Zt,Dt(Ut.e,Ct-ee/2,te-ae,Ut.a,Ct,te,ee,Ne),se(Ut.e,!0),!0)};$.filter(([Ut,Ct,te])=>!st(Ut,Ct,te,1)).filter(([Ut,Ct,te])=>!st(Ut,Ct,te,2)).forEach(([Ut,Ct,te])=>[[0,0],[18,0],[-18,0],[0,18],[0,-18],[30,14],[-30,14]].some(([Zt,ee])=>st(Ut,Ct+Zt,te+ee,3))||se(Ut.e,!1))},he=[];for(let K of q){if(F||gt.am){se(K.e,!1);continue}K.ws||(K.ws=[0,1].map(I=>(K.e.classList.toggle("gon",!I),K.e.offsetWidth)),K.k=1),tt.copy(K.a).project(o);let ft=(tt.x+1)/2*Z,Rt=(1-tt.y)/2*j,Ht=K.ws[0]/2+1,A=tt.z<1&&ft>Ht&&ft<Z-Ht&&Rt>84&&Rt<j+4?[4,16,30].find(I=>Gt(ft-Ht,Rt-I-22,ft+Ht,Rt-I)):0;A?he.push([K,ft,Rt,A,ht[ht.length-1]]):se(K.e,!1)}let Ae=Z>=700||o.position.distanceTo(k.target)<620;for(let[K,ft,Rt,Ht,A]of he){let I=K.ws[1]/2+1,$=Ae&&ft>I&&ft<Z-I&&!ht.some(st=>st!==A&&ft-I<st[2]&&ft+I>st[0]&&Rt-Ht-22<st[3]&&Rt-Ht>st[1])?1:0;$&&(A[0]=ft-I,A[2]=ft+I),K.k!==$&&(K.k=$,K.e.classList.toggle("gon",!$)),Dt(K.e,ft-K.ws[$]/2,Rt-Ht-22,K.a,ft,Rt,K.ws[$],22),se(K.e,!0)}gt.am&&Wt();let E=o.position.distanceTo(k.target)>(Z<700?760:660),B=Object.values(g).filter(K=>K.on).length,rt=Object.values(Tt);for(let K of rt)K.on=!1;let it=()=>{if(E)for(let K of rt.filter(ft=>!Un()||ft.n).map(ft=>(tt.copy(ft.a).project(o),ft.sy=-tt.y,ft)).sort((ft,Rt)=>ft.sy-Rt.sy)){tt.copy(K.a).project(o);let ft=(tt.x+1)/2*Z,Rt=(1-tt.y)/2*j;if(tt.z>1||ft<0||ft>Z||Rt<0||Rt>j)continue;let Ht=!1;for(let[A,I]of Kt){if(Z<700&&Math.abs(A)>130)continue;let $=Math.max(K.w/2+3,Math.min(Z-K.w/2-3-dt,ft+A));if(Rt-I-K.h>1&&Gt($-K.w/2-3,Rt-I-K.h-1,$+K.w/2+3,Rt-I+1)&&(Ht=!0,K.on=!0,Dt(K.e,$-K.w/2,Rt-I-K.h,K.a,ft,Rt,K.w,K.h),I>0&&(D+=`M${$.toFixed(1)} ${(Rt-I).toFixed(1)}L${ft.toFixed(1)} ${(Rt+6).toFixed(1)}`)),Ht)break}}},nt=()=>{let K=X.filter(Rt=>{let Ht=!zt||Rt.z===zt;return Ht||se(Rt.e,!1),Ht}),ft=o.position.distanceTo(k.target);for(let Rt of K){let Ht=!1;if(gt.nk&&ft<(Z<700?560:640)){let A=Rt.w||(Rt.w=Rt.e.offsetWidth),I=19;tt.copy(Rt.a).project(o);let $=(tt.x+1)/2*Z,st=(1-tt.y)/2*j;if(tt.z<1&&$>A/2&&$<Z-A/2&&st>60&&st<j-4){for(let _t of[4,16,28])if(Gt($-A/2-1,st-_t-I,$+A/2+1,st-_t)){Ht=!0,Dt(Rt.e,$-A/2,st-_t-I,Rt.a,$,st,A,I);break}}}se(Rt.e,Ht)}},Bt=!0;Z<700&&Bt&&it(),gt.nk&&nt();let Qt=Object.values(g).map(K=>(tt.copy(K.a).project(o),{o:K,x:(tt.x+1)/2*Z,y:(1-tt.y)/2*j,z:tt.z,pr:(K.t.k===gt.sel?100:0)+(K.on&&Un()?10:0)+(K.t.z===zt?5:0)+(K.t.vr===2?.3:0)-tt.z})).sort((K,ft)=>ft.pr-K.pr);for(let K of Qt){let{o:ft}=K,Rt=ft.t.k===gt.sel,Ht=(E||gt.nk||zt&&ft.t.z!==zt&&!Un())&&!Rt,A=(Ht?ft.wm:ft.w)||60,I=Rt?32:Ht?16:21,$=!1,st=0,_t=0,At=!F&&!(E&&!Rt&&(!Un()||B>12))&&!(gt.am&&!Rt)&&!(gt.nk&&!Rt&&(E||zt&&ft.t.z!==zt))&&K.z<1&&K.x>A/2&&K.x<Z-A/2&&K.y>40&&K.y<j+10;if(ft.e.classList.toggle("nm",Ht),ft.e.classList.toggle("gt-cur",!E&&!gt.nk&&ft.t.z===zt),At&&!(Un()&&!ft.on&&!Rt))for([_t,st]of Ht?kt:ft.t.z===zt?Yt:Pt){let Ut=K.x+_t;if(Ut>A/2&&Ut<Z-A/2&&K.y-st-I>1&&Gt(Ut-A/2-1,K.y-st-I,Ut+A/2+1,K.y-st)){$=!0;break}}se(ft.e,$),$&&(Dt(ft.e,K.x+_t-A/2,K.y-st-I,ft.a,K.x,K.y,A,I),st>0&&(D+=`M${(K.x+_t).toFixed(1)} ${(K.y-st-2).toFixed(1)}L${K.x.toFixed(1)} ${K.y.toFixed(1)}`))}Z>=700&&Bt&&it(),gt.nk||nt(),gt.am||Wt();for(let K of rt)se(K.e,K.on);n.setAttribute("d",D),L.hidden=!F||!R;for(let K of m){if(F?K.k!==F:K.k===3||E&&!K.k||O.some(I=>I.on&&I.q.n.includes(K.n))){se(K.e,!1);continue}tt.copy(K.a).project(o);let ft=(tt.x+1)/2*Z,Rt=(1-tt.y)/2*j,Ht=K.w||(K.w=K.e.offsetWidth),A=tt.z<1&&ft>Ht/2&&ft<Z-Ht/2&&Rt>20&&Rt<j-10&&Gt(ft-Ht/2,Rt-9,ft+Ht/2,Rt+9);se(K.e,A),A&&Dt(K.e,ft-Ht/2,Rt-9,K.a,ft,Rt,Ht,18)}}function es(){let D=ut;l.fog.color.copy(ie).lerp(bt,D),c.color.copy(Lt).lerp(C,D),c.intensity=4.1-D*3.2,h.color.copy(w).lerp(Q,D),h.intensity=s?1.75-D*.75:.8+D*.05,l.environmentIntensity=.55-D*.3,l.environment=D>.5?f.e2:f.e1;let tt=!Un();f.night.forEach(([ht,Gt,Wt,he])=>{ht[Gt]=Wt+(he-Wt)*D});for(let ht of Object.values(g)){let Gt=ht.cur>.02,Wt=ht.t.k===gt.sel;ht.m.emissiveMap=Gt||tt?ht.fx.lit:ht.fx.dim,ht.m.emissiveIntensity=Gt?Math.max(D*.8,ht.cur*(.5+D*1.5)):D*(tt?.8:.4),ht.top.emissiveIntensity=ht.cur*.3,ht.m.color.copy(Et).lerp(Mt,ht.dim),Wt&&!Gt&&ht.m.color.copy(Nt),ht.top.color.copy(ht.m.color),ht.bm.color.copy(ht.bc).multiply(ht.m.color),ht.bm.emissiveIntensity=Gt?ht.cur*.3:0,ht.halo.visible=Gt&&!ht.t.th,ht.halo.material.opacity=ht.cur*.85}}let ns=!s&&!ti,qs=0,bs=!0,Rn=!1,Cn=0,is=0,ss=0,fi=0,On=0,Zn=null,Li=!1;new IntersectionObserver(D=>{let tt=D[D.length-1];bs=tt.isIntersecting,document.body.classList.toggle("xem-bd",tt.intersectionRatio>.5)},{threshold:[0,.02,.5,.55]}).observe(i);function di(D){if(requestAnimationFrame(di),!bs)return;let tt=Math.min(.05,(D-vt)/1e3||.016);if(vt=D,St){let E=Math.min(1,(D-St.t0)/700),B=1-Math.pow(1-E,3);if(o.position.lerpVectors(St.a,St.b,B),k.target.lerpVectors(St.c,St.d,B),z(St.f[0]+(St.f[1]-St.f[0])*B),E>=1){let rt=St.l;et(rt),St=null,rt===be&&ue()}H=!0}k.update();let ht=Un()?1:0,Gt=(E,B)=>ti||Math.abs(E-B)<.01?B:E+(B-E)*Math.min(1,tt*7),Wt=Gt(ut,Ws()?1:0);Wt!==ut&&(ut=Wt,H=!0);let he=Gt(W,gt.nk?1:0);if(he!==W){W=he;let E=1-W*.93;S.forEach(B=>B.scale.y=E);for(let B of Object.values(g))B.a.y=B.hy*E+7-W*4;for(let B of Object.values(Tt))B.a.y=B.hy*E+7;(!s||W===0||W===1)&&(r.shadowMap.needsUpdate=!0),H=!0}for(let E of Object.values(g)){let B=Gt(E.cur,ht&&E.on?1:0),rt=Gt(E.dim,ht&&!E.on?1:0);(B!==E.cur||rt!==E.dim)&&(E.cur=B,E.dim=rt,H=!0)}if(!H&&Rn&&D-Cn>140&&(Rn=!1,e.classList.remove("mv"),un()),!H){On=0,fi=0,ns&&D-qs>50&&(qs=D,f.water.offset.set(D*6e-6,D*4e-6),r.render(l,o));return}H=!1;let Ae=D-Cn<500;if(Cn=D,es(),G.visible=R==="phao"&&Ws(),T.visible=v&&!R,r.render(l,o),Ae&&(fi++,On+=Math.min(120,D-ss),fi>=14)){let E=On/fi,B=rt=>{a=rt,r.setPixelRatio(rt),r.setSize(Z,j,!1),r.render(l,o)};fi=On=0,Zn&&E>Zn[0]*.88?(B(Zn[1]),Li=!0):!Li&&E>23&&a>1?(Zn=[E,a],B(Math.max(1,a-(E>40?.5:.25)))):Zn=null}ss=D,Ae&&!Rn&&(Rn=!0,e.classList.add("mv")),Rn&&D-is<330?jt():(is=D,un())}{let D=new Set;l.traverse(tt=>{let ht=tt.material;if(ht)for(let Gt of["map","emissiveMap"])ht[Gt]&&D.add(ht[Gt])}),Object.values(_).forEach(tt=>D.add(tt.lit));for(let tt of D)r.initTexture(tt),await Ga()}t.addEventListener("webglcontextrestored",()=>{r.shadowMap.needsUpdate=!0,H=!0});{let D=Object.values(g);D.forEach(tt=>tt.halo.visible=!tt.t.th),T.visible=!0,await Promise.race([r.compileAsync(l,o),new Promise(tt=>setTimeout(tt,5e3))]),D.forEach(tt=>tt.halo.visible=!1),T.visible=!1}return requestAnimationFrame(di),typeof THU<"u"&&THU&&(window.__m={cam(D,tt,ht,Gt,Wt,he){gt.dusk=he,Pe.sync();let Ae=d(D,tt);me(Ae.clone().add(new Y(Math.sin(Wt)*Math.cos(Gt),Math.sin(Gt),Math.cos(Wt)*Math.cos(Gt)).multiplyScalar(ht)),Ae)}}),{sync(){let D=Ws(),tt=oe("#sun");i.classList.toggle("dusk",D),tt.setAttribute("aria-pressed",D),tt.setAttribute("aria-label",D?"T\u1EAFt \u0111\xE8n, v\u1EC1 c\u1EA3nh ban ng\xE0y":"L\xEAn \u0111\xE8n, xem c\u1EA3nh ban \u0111\xEAm"),tt.querySelector("span").textContent=D?"T\u1EAFt \u0111\xE8n":"L\xEAn \u0111\xE8n";for(let Wt of Object.values(g)){Wt.on=Id(Wt.t);let he=Xs(Wt.t);Wt.e.innerHTML=`<b>${Fe(Wt.t.s||Wt.t.n)}</b><s>${Fe(Wt.t.s||Wt.t.k)}</s> <i>${he?ts(he):"ch\u01B0a c\xF3 gi\xE1"}</i>`,Wt.e.className="gtag"+(Un()&&Wt.on?" lit":"")+(Wt.t.k===gt.sel?" sel":""),Wt.e.setAttribute("aria-label",`${Wt.t.n}, ${ts(he)}`)}let ht=Object.values(g);ht.forEach(Wt=>{Wt.w=Wt.e.offsetWidth}),ht.forEach(Wt=>Wt.e.classList.add("nm")),ht.forEach(Wt=>{Wt.wm=Wt.e.offsetWidth}),ht.forEach(Wt=>Wt.e.classList.remove("nm"));for(let Wt of Object.values(Tt)){let he=Un()?Wt.L.filter(nt=>nt.on):Wt.L,Ae=he.map(nt=>Xs(nt.t)).filter(Boolean),E=Ae.map(nt=>nt[0]),B=Math.min(...E),rt=Math.max(...E),it=Ae.length&&Ae.every(nt=>nt[1]!=="o")?"\u2248":"";Wt.n=he.length,Wt.e.className="gz"+(Un()?" lit":""),Wt.e.innerHTML=`<u style="background:${Nr[Wt.z][4]}"></u><i>${Fe(_e.ten(De.z[Wt.z].n,Z<700))}</i><b>${Wt.L[0].t.th?ts(Xs(Wt.L[0].t)):Ae.length&&Ae.every(nt=>nt[1]==="k")?ts(["","k",0,Math.min(...Ae.map(nt=>nt[3])),Math.max(...Ae.map(nt=>nt[4]))]):Ae.length?it+(Fn(B)===Fn(rt)?Fn(B):Fn(B)+"\u2013"+Fn(rt))+" t\u1EF7":"ch\u01B0a c\xF3 gi\xE1"}</b>${Un()&&!Wt.L[0].t.th?`<small>${he.length} t\xF2a</small>`:""}`}for(let Wt of Object.values(Tt))Wt.w=Wt.e.offsetWidth,Wt.h=Wt.e.offsetHeight;let Gt=g[gt.sel];v=!!Gt&&!Gt.t.th,Gt&&T.position.set(Gt.a.x,2,Gt.a.z);for(let Wt of Object.values(g))Wt.vien&&(Wt.vien.visible=Wt===Gt);H=!0},view(D){if((gt.am||gt.nk)&&Pe.mode("apt"),zt=null,F=!1,D==="ecopark"){let Wt=g[_e.toaEco],he=d(...Yn),Ae=he.sub(Wt.a).setY(0).normalize(),E=new Y(Wt.a.x,Wt.hy*.86,Wt.a.z).addScaledVector(Ae,30),B=E.clone().addScaledVector(Ae,150);B.y-=13,Ws()||(gt.dusk=ot=!0,Pe.sync()),me(E,B),F=2;return}Ot();let tt=_e.goc[D];if(!tt){Pe.home();return}let[ht,Gt]=tt.map(Wt=>d(...Wt));Z<700&&(ht=Gt.clone().add(ht.sub(Gt).multiplyScalar(1.25))),me(ht,Gt),F=1,H=!0},canh(D,tt){let ht=De.by[D],Gt=ht&&zr(ht,tt),Wt=Gt&&Gt[4];if(!Wt)return;let[he,Ae,E,B,rt,it]=Wt,nt=tt==="phao"||tt==="eco",[,Bt,Qt]=Va(tt);(gt.am||gt.nk)&&Pe.mode("apt"),zt=null,(nt?!Ws():Ws()&&(ot||gt.dusk===null))&&(gt.dusk=nt,ot=!0,Pe.sync());let K=d(he,Ae,(6+(E-2)*3.25)/2.95),ft=d(rt,it,tt==="phao"?38:2),Rt=ft.clone().sub(K).setY(0).normalize();K.addScaledVector(Rt,1.5);let Ht=Math.atan2(-Rt.x,-Rt.z),A=u.filter(st=>st.userData.k===D).map(st=>new ge(st.geometry,st.material)),I=new Sr;I.far=9;let $=st=>(I.set(K,new Y(-Math.sin(st),0,-Math.cos(st))),!I.intersectObjects(A).length);if(at=[-1,1].map(st=>{let _t=.12;for(;_t<2.6&&$(Ht+st*_t);)_t+=.12;return Ht+st*(_t-.12)}),tt==="eco"){let[st,_t]=_e.gh,At=150;do ft.copy(K).addScaledVector(Rt,At);while((Math.abs(ft.x)>st||Math.abs(ft.z)>_t)&&(At-=15)>30);ft.y=K.y-At*.07}xt=-1,U=D,me(K,ft,Z<j*1.1?62:50,be),R=tt,F=tt==="eco"?2:3,b.e.textContent=(Qt||Bt)+Ed(Gt[2]),b.w=0,b.a.copy(d(rt,it,tt==="phao"?51+Math.hypot(ft.x-K.x,ft.z-K.z)*.036:tt==="song"?17:8)),G.position.copy(d(rt,it)),L.firstChild.textContent=`\u0110\u1EE9ng \u1EDF t\u1EA7ng ${E}, m\u1EB7t ${kr[B]}, t\xF2a ${ht.s||ht.n}.${tt==="phao"?" Ph\xE1o hoa v\u1EBD minh h\u1ECDa.":""} K\xE9o \u0111\u1EC3 nh\xECn quanh.`},fly(D){F=!1,Ot();let tt=g[D],ht=(R?lt(.62):o.position.clone().sub(k.target)).setLength(tt.t.r?Math.max(Z<700?420:330,tt.t.r*(Z<700?4.6:3.1)):Z<700?420:380);tt.t.r&&ht.copy(lt(.75).setLength(ht.length()));let Gt=tt.a.clone();Gt.y=gt.nk?0:tt.a.y*.5,me(Gt.clone().add(ht),Gt)},mode(D){gt.am=D==="am",gt.nk=D==="nk",[["#apt",D==="apt"],["#amb",gt.am],["#nkb",gt.nk]].forEach(([tt,ht])=>oe(tt).setAttribute("aria-pressed",ht)),e.classList.toggle("noi",gt.nk),e.classList.toggle("amon",gt.am);for(let tt of Object.values(g).filter(ht=>!ht.t.th))for(let[ht,Gt]of[[tt.m,.34],[tt.top,.5],[tt.bm,.12]])ht.transparent=gt.am,ht.opacity=gt.am?Gt:1,ht.needsUpdate=!0;if(r.shadowMap.needsUpdate=!0,Pe.sync(),gt.am&&!zt&&gt.amk==null&&o.position.distanceTo(k.target)>700){let tt=d(..._e.tam.am[Z<700?0:1]);me(tt.clone().add(lt(1.05).setLength(Z<700?1640:1180)),tt)}if(gt.nk){F=!1;let tt=o.position.distanceTo(k.target)>700,ht=tt?d(..._e.tam.nk[Z<700?0:1]):k.target.clone();ht.y=0;let Gt=lt(1.15);tt?Gt.setLength(Z<700?900:700):R&&Gt.setLength(Z<700?480:340),me(ht.clone().add(Gt),ht)}},home(){zt=null,F=!1,ot=!1;let[D,tt]=ct();me(D,tt)},see(D){F=!1;let tt=O[D],ht=o.position.clone().sub(k.target);ht.y=Math.max(ht.y,ht.length()*.55),ht.setLength(Z<700?470:430),me(tt.a.clone().add(ht),tt.a.clone())}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
