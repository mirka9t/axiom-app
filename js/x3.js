(()=>{var Ju=0,Yc=1,Zu=2;var Jr=1,$u=2,Ws=3,_i=0,Zt=1,Ct=2,as=0,qs=1,Xt=2,Jc=3,Zc=4,Xs=5;var os=100,Qu=101,ef=102,tf=103,nf=104,sf=200,Ks=201,rf=202,af=203,$c=204,ls=205,of=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,fo=0,po=1,mo=2,Ps=3,go=4,vo=5,xo=6,bo=7,Qc=0,gf=1,vf=2,Fi=0,eh=1,th=2,ih=3,nh=4,sh=5,rh=6,ah=7,kc="attached",xf="detached",oh=300,Sn=301,kn=302,Zr=303,$r=304,vi=1e3,tn=1001,yo=1002,Nt=1003,Zo=1004;var lh=1005;var Ut=1006,bf=1007;var Ni=1008;var hi=1009,ch=1010,hh=1011,js=1012,$o=1013,ji=1014,Mi=1015,ui=1016,Qo=1017,el=1018,cs=1020,uh=35902,fh=35899,dh=1021,ph=1022,Ui=1023,sn=1026,on=1027,Qr=1028,tl=1029,Bn=1030,il=1031;var nl=1033,ea=33776,ta=33777,ia=33778,na=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37488,fl=37489,sa=37490,dl=37491,pl=37808,ml=37809,gl=37810,vl=37811,xl=37812,bl=37813,yl=37814,_l=37815,Ml=37816,Sl=37817,wl=37818,El=37819,Tl=37820,Al=37821,Rl=36492,Cl=36494,Pl=36495,Il=36283,Ll=36284,ra=36285,Dl=36286;var vr=2300,_o=2301,co=2302,Bc=2303,zc=2400,Hc=2401,Gc=2402;var yf=3200;var mh=0,_f=1,Si="",gi="srgb",es="srgb-linear",xr="linear",St="srgb";var ho=7680;var Mf=519,Sf=512,wf=513,Ef=514,gh=515,Tf=516,Af=517,vh=518,xh=519,Rf=35044,aa=35048;var Ze="300 es",Ci=2e3,br=2001;function tp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ip.Float16Array=Float16Array);function np(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cf(){let n=yr("canvas");return n.style.display="block",n}var cu={},Is=null;function bh(...n){let e="THREE."+n.shift();Is?Is("log",e,...n):console.log(e,...n)}function Pf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=Pf(n);let e="THREE."+n.shift();if(Is)Is("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=Pf(n);let e="THREE."+n.shift();if(Is)Is("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function nn(...n){let e=n.join(" ");e in cu||(cu[e]=!0,ze(...n))}function If(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Lf={[fo]:fo,[mo]:xo,[go]:go,[Ps]:vo,[po]:po,[xo]:mo,[bo]:bo,[vo]:Ps},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,Mo=180/Math.PI;function hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]+"-"+ri[e&255]+ri[e>>8&255]+"-"+ri[e>>16&15|64]+ri[e>>24&255]+"-"+ri[t&63|128]+ri[t>>8&255]+"-"+ri[t>>16&255]+ri[t>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function sp(n,e){return(n%e+e)%e}function cc(n,e,t){return(1-t)*n+t*e}function Fl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function yh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ap(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Th=class Th{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Th.prototype.isVector2=!0;var ne=Th,Pi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*v;p<0&&(f=-f,d=-d,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let b=Math.acos(p),_=Math.sin(b);m=Math.sin(m*b)/_,o=Math.sin(o*b)/_,l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+v*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ah=class Ah{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ah.prototype.isVector3=!0;var D=Ah,hc=new D,hu=new Pi,Rh=class Rh{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],p=s[3],m=s[6],b=s[1],_=s[4],y=s[7],E=s[2],M=s[5],x=s[8];return r[0]=a*v+o*b+l*E,r[3]=a*p+o*_+l*M,r[6]=a*m+o*y+l*x,r[1]=c*v+h*b+u*E,r[4]=c*p+h*_+u*M,r[7]=c*m+h*y+u*x,r[2]=f*v+d*b+g*E,r[5]=f*p+d*_+g*M,r[8]=f*m+d*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(e,t)),this}rotate(e){return nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;var Je=Rh,uc=new Je,uu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function op(){let n={enabled:!0,workingColorSpace:es,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=vn(s.r),s.g=vn(s.g),s.b=vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[es]:{primaries:e,whitePoint:i,transfer:xr,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:e,whitePoint:i,transfer:St,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),n}var dt=op();function vn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gs,So=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gs===void 0&&(gs=yr("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vn(t[i]/255)*255):t[i]=vn(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lp=0,Ls=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fc(s[a].image)):r.push(fc(s[a]))}else r=fc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?So.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var cp=0,dc=new D,Qt=class n extends rn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=tn,s=tn,r=Ut,a=Ni,o=Ui,l=hi,c=n.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=hs(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case tn:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case tn:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=oh;Qt.DEFAULT_ANISOTROPY=1;var Ch=class Ch{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(d+1)/2,E=(m+1)/2,M=(h+f)/4,x=(u+v)/4,S=(g+p)/4;return _>y&&_>E?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=x/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=S/r),this.set(i,s,r,t),this}let b=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ch.prototype.isVector4=!0;var mt=Ch,wo=class extends rn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ot=class extends wo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_r=class extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ds=class extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Jo=class Jo{constructor(e,t,i,s,r,a,o,l,c,h,u,f,d,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,d,g,v,p)}set(e,t,i,s,r,a,o,l,c,h,u,f,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hp,e,up)}lookAt(e,t,i){let s=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Rn.crossVectors(i,pi),Rn.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Rn.crossVectors(i,pi)),Rn.normalize(),Ra.crossVectors(pi,Rn),s[0]=Rn.x,s[4]=Ra.x,s[8]=pi.x,s[1]=Rn.y,s[5]=Ra.y,s[9]=pi.y,s[2]=Rn.z,s[6]=Ra.z,s[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],b=i[3],_=i[7],y=i[11],E=i[15],M=s[0],x=s[4],S=s[8],R=s[12],A=s[1],C=s[5],I=s[9],L=s[13],O=s[2],k=s[6],q=s[10],H=s[14],Z=s[3],V=s[7],$=s[11],he=s[15];return r[0]=a*M+o*A+l*O+c*Z,r[4]=a*x+o*C+l*k+c*V,r[8]=a*S+o*I+l*q+c*$,r[12]=a*R+o*L+l*H+c*he,r[1]=h*M+u*A+f*O+d*Z,r[5]=h*x+u*C+f*k+d*V,r[9]=h*S+u*I+f*q+d*$,r[13]=h*R+u*L+f*H+d*he,r[2]=g*M+v*A+p*O+m*Z,r[6]=g*x+v*C+p*k+m*V,r[10]=g*S+v*I+p*q+m*$,r[14]=g*R+v*L+p*H+m*he,r[3]=b*M+_*A+y*O+E*Z,r[7]=b*x+_*C+y*k+E*V,r[11]=b*S+_*I+y*q+E*$,r[15]=b*R+_*L+y*H+E*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15],b=l*d-c*f,_=o*d-c*u,y=o*f-l*u,E=a*d-c*h,M=a*f-l*h,x=a*u-o*h;return t*(v*b-p*_+m*y)-i*(g*b-p*E+m*M)+s*(g*_-v*E+m*x)-r*(g*y-v*M+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],b=t*o-i*a,_=t*l-s*a,y=t*c-r*a,E=i*l-s*o,M=i*c-r*o,x=s*c-r*l,S=h*v-u*g,R=h*p-f*g,A=h*m-d*g,C=u*p-f*v,I=u*m-d*v,L=f*m-d*p,O=b*L-_*I+y*C+E*A-M*R+x*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*L-l*I+c*C)*k,e[1]=(s*I-i*L-r*C)*k,e[2]=(v*x-p*M+m*E)*k,e[3]=(f*M-u*x-d*E)*k,e[4]=(l*A-a*L-c*R)*k,e[5]=(t*L-s*A+r*R)*k,e[6]=(p*y-g*x-m*_)*k,e[7]=(h*x-f*y+d*_)*k,e[8]=(a*I-o*A+c*S)*k,e[9]=(i*A-t*I-r*S)*k,e[10]=(g*M-v*y+m*b)*k,e[11]=(u*y-h*M-d*b)*k,e[12]=(o*R-a*C-l*S)*k,e[13]=(t*C-i*R+s*S)*k,e[14]=(v*_-g*E-p*b)*k,e[15]=(h*E-u*_+f*b)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,p=a*u,m=o*u,b=l*c,_=l*h,y=l*u,E=i.x,M=i.y,x=i.z;return s[0]=(1-(v+m))*E,s[1]=(d+y)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+m))*M,s[6]=(p+b)*M,s[7]=0,s[8]=(g+_)*x,s[9]=(p-b)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gi.copy(this);let c=1/a,h=1/o,u=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=u,Gi.elements[9]*=u,Gi.elements[10]*=u,t.setFromRotationMatrix(Gi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ci,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Ci)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===br)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ci,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Ci)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===br)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Jo.prototype.isMatrix4=!0;var tt=Jo,vs=new D,Gi=new tt,hp=new D(0,0,0),up=new D(1,1,1),Rn=new D,Ra=new D,pi=new D,du=new tt,pu=new Pi,Ln=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(du,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pu.setFromEuler(this),this.setFromQuaternion(pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fp=0,mu=new D,xs=new Pi,fn=new tt,Ca=new D,or=new D,dp=new D,pp=new Pi,gu=new D(1,0,0),vu=new D(0,1,0),xu=new D(0,0,1),bu={type:"added"},mp={type:"removed"},bs={type:"childadded",child:null},pc={type:"childremoved",child:null},mc=!0,gc=!0,xi=class n extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Ln,i=new Pi,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Je}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=mc,this.matrixWorldAutoUpdate=gc,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return mu.copy(e).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ca.copy(e):Ca.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(or,Ca,this.up):fn.lookAt(Ca,or,this.up),this.quaternion.setFromRotationMatrix(fn),s&&(fn.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(fn),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),bs.child=e,this.dispatchEvent(bs),bs.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mp),pc.child=e,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,pp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc=e}};xi.DEFAULT_UP=new D(0,1,0);var st=class extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new st;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},jn={h:0,s:0,l:0};function vc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=sp(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=vc(a,r,e+1/3),this.g=vc(a,r,e),this.b=vc(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=gi){function i(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gi){let i=Df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gi){return dt.workingToColorSpace(ai.copy(this),e),Math.round(at(ai.r*255,0,255))*65536+Math.round(at(ai.g*255,0,255))*256+Math.round(at(ai.b*255,0,255))}getHexString(e=gi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(ai.copy(this),t);let i=ai.r,s=ai.g,r=ai.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=gi){dt.workingToColorSpace(ai.copy(this),e);let t=ai.r,i=ai.g,s=ai.b;return e!==gi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(jn),Vi.s===0&&(Vi.h=jn.h),jn.s===0&&(jn.h=Vi.h);let i=cc(Vi.h,jn.h,t),s=cc(Vi.s,jn.s,t),r=cc(Vi.l,jn.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Ge;Ge.NAMES=Df;var Ii=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wi=new D,dn=new D,xc=new D,pn=new D,ys=new D,_s=new D,yu=new D,bc=new D,yc=new D,_c=new D,Mc=new mt,Sc=new mt,wc=new mt,Ns=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wi.subVectors(e,t),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wi.subVectors(s,t),dn.subVectors(i,t),xc.subVectors(e,t);let a=Wi.dot(Wi),o=Wi.dot(dn),l=Wi.dot(xc),c=dn.dot(dn),h=dn.dot(xc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pn.x),l.addScaledVector(a,pn.y),l.addScaledVector(o,pn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Mc.setScalar(0),Sc.setScalar(0),wc.setScalar(0),Mc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,i),wc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(Sc,r.y),a.addScaledVector(wc,r.z),a}static isFrontFacing(e,t,i,s){return Wi.subVectors(i,t),dn.subVectors(e,t),Wi.cross(dn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),Wi.cross(dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,i),_s.subVectors(r,i),bc.subVectors(e,i);let l=ys.dot(bc),c=_s.dot(bc);if(l<=0&&c<=0)return t.copy(i);yc.subVectors(e,s);let h=ys.dot(yc),u=_s.dot(yc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(ys,a);_c.subVectors(e,r);let d=ys.dot(_c),g=_s.dot(_c);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(_s,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return yu.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(yu,o);let m=1/(p+v+f);return a=v*m,o=f*m,t.copy(i).addScaledVector(ys,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ki=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pa.copy(i.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(lr),Ia.subVectors(this.max,lr),Ms.subVectors(e.a,lr),Ss.subVectors(e.b,lr),ws.subVectors(e.c,lr),!Ec(vp,Ms,Ss,ws,Ia)))return!1;Cn.subVectors(Ss,Ms),Pn.subVectors(ws,Ss),Yn.subVectors(Ms,ws);let t=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-Yn.z,Yn.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,Yn.z,0,-Yn.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-Yn.y,Yn.x,0];return Ec(t,Ms,Ss,ws,Ia)?(La.crossVectors(Cn,Pn),t=[La.x,La.y,La.z],Ec(t,Ms,Ss,ws,Ia)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mn=[new D,new D,new D,new D,new D,new D,new D,new D],qi=new D,Pa=new Ki,Ms=new D,Ss=new D,ws=new D,Cn=new D,Pn=new D,Yn=new D,lr=new D,Ia=new D,La=new D,Jn=new D,vp=[1,0,0,0,1,0,0,0,1];function Ec(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Jn.fromArray(n,r);let o=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),l=e.dot(Jn),c=t.dot(Jn),h=i.dot(Jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Gt=new D,Da=new ne,xp=0,bt=class extends rn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=e!==void 0?yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ap(e,this.array)}};var Sr=class extends bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var wr=class extends bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends bt{constructor(e,t,i){super(new Float32Array(e),t,i)}},bp=new Ki,cr=new D,Tc=new D,Li=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(cr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(Tc)),this.expandByPoint(cr.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yp=0,Ri=new tt,Ac=new xi,Es=new D,mi=new Ki,hr=new Ki,Qi=new D,Fa=new D,Na=new D,_t=class n extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tp(e)?wr:Sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,i){return Ri.makeTranslation(e,t,i),this.applyMatrix4(Ri),this}scale(e,t,i){return Ri.makeScale(e,t,i),this.applyMatrix4(Ri),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Fa.addVectors(this.boundingBox.min,mi.min),Na.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Fa),this.boundingBox.expandByPoint(Na)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Fa.addVectors(mi.min,hr.min),Na.addVectors(mi.max,hr.max),mi.expandByPoint(Fa),mi.expandByPoint(Na)):(mi.expandByPoint(hr.min),mi.expandByPoint(hr.max))}mi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Qi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qi.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(e,c),Qi.add(Es)),s=Math.max(s,i.distanceToSquared(Qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new bt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new D,l[R]=new D;let h=new D,u=new D,f=new D,d=new ne,g=new ne,v=new ne,p=new D,m=new D;function b(R,A,C){c[R]=c[A]=c[C]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,C),d.fromBufferAttribute(r,R),g.fromBufferAttribute(r,A),v.fromBufferAttribute(r,C),u.sub(h),f.sub(h),g.sub(d),v.sub(d);let I=1/(g.x*v.y-v.x*g.y);isFinite(I)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(I),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(I),o[R].add(p),o[A].add(p),o[C].add(p),l[R].add(m),l[A].add(m),l[C].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,A=_.length;R<A;++R){let C=_[R],I=C.start,L=C.count;for(let O=I,k=Math.min(e.count,I+L);O<k;O+=3)b(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new D,E=new D,M=new D,x=new D;function S(R){M.fromBufferAttribute(s,R),x.copy(M);let A=o[R];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),E.crossVectors(x,A);let I=E.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,A=i.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qi.fromBufferAttribute(e,t),Qi.normalize(),e.setXYZ(t,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new bt(f,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rc=new D,_p=new D,Mp=new Je,Xi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Rc.subVectors(i,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mp.getNormalMatrix(e),s=this.coplanarPoint(Rc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sp=0,xn=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=qs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=ls,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Xi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gn=new D,Cc=new D,Ua=new D,Oa=new D,ts=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Cc.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),Oa.copy(this.origin).sub(Cc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ua),o=Oa.dot(this.direction),l=-Oa.dot(Ua),c=Oa.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cc).addScaledVector(Ua,f),d}intersectSphere(e,t){if(e.radius<0)return null;gn.subVectors(e.center,this.origin);let i=gn.dot(this.direction),s=gn.dot(gn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=i.x-a.x,b=i.y-a.y,_=i.z-a.z,y=Math.abs(l),E=Math.abs(c),M=Math.abs(h),x,S,R,A,C,I,L,O,k,q,H,Z;if(y>=E&&y>=M?(R=l,I=u,k=g,Z=m,l>=0?(x=c,S=h,A=f,C=d,L=v,O=p,q=b,H=_):(x=h,S=c,A=d,C=f,L=p,O=v,q=_,H=b)):E>=M?(R=c,I=f,k=v,Z=b,c>=0?(x=h,S=l,A=d,C=u,L=p,O=g,q=_,H=m):(x=l,S=h,A=u,C=d,L=g,O=p,q=m,H=_)):(R=h,I=d,k=p,Z=_,h>=0?(x=l,S=c,A=u,C=f,L=g,O=v,q=m,H=b):(x=c,S=l,A=f,C=u,L=v,O=g,q=b,H=m)),R===0)return null;let V=x/R,$=S/R,he=1/R,Se=A-V*I,He=C-$*I,K=L-V*k,ue=O-$*k,Te=q-V*Z,Ne=H-$*Z,ve=Te*ue-Ne*K,Oe=Se*Ne-He*Te,Et=K*He-ue*Se;if(s){if(ve<0||Oe<0||Et<0)return null}else if((ve<0||Oe<0||Et<0)&&(ve>0||Oe>0||Et>0))return null;let ke=ve+Oe+Et;if(ke===0)return null;let et=he*(ve*I+Oe*k+Et*Z);return(ke>0?et<0:et>0)?null:this.at(et/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_u=new tt,Zn=new ts,ka=new Li,Mu=new D,Ba=new D,za=new D,Ha=new D,Su=new D,wu=new D,Eu=new D,Ga=new ne,Va=new ne,Wa=new ne,Pc=new mt,qa=new mt,Tu=new D,Xa=new D,ae=class extends xi{constructor(e=new _t,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){qa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Pc.fromBufferAttribute(a[c],t),o?qa.addScaledVector(Pc,u):qa.addScaledVector(Pc.sub(i),u))}i.add(qa)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(r),Zn.copy(e.ray).recast(e.near),!(ka.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(ka,Mu)===null||Zn.origin.distanceToSquared(Mu)>(e.far-e.near)**2))&&(_u.copy(r).invert(),Zn.copy(e.ray).applyMatrix4(_u),!(i.boundingBox!==null&&Zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zn)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],b=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=b,E=_;y<E;y+=3){let M=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);s=Ka(this,m,e,i,c,h,u,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let b=o.getX(p),_=o.getX(p+1),y=o.getX(p+2);s=Ka(this,a,e,i,c,h,u,b,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],b=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=b,E=_;y<E;y+=3){let M=y,x=y+1,S=y+2;s=Ka(this,m,e,i,c,h,u,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let b=p,_=p+1,y=p+2;s=Ka(this,a,e,i,c,h,u,b,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function wp(n,e,t,i,s,r,a,o){let l;if(e.side===Zt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===_i,o),l===null)return null;Xa.copy(o),Xa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xa);return c<t.near||c>t.far?null:{distance:c,point:Xa.clone(),object:n}}function Ka(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ba),n.getVertexAttribute("position",l,za),n.getVertexAttribute("position",c,Ha);let h=wp(n,e,t,i,Ba,za,Ha,Tu);if(h){let u=new D;Ns.getBarycoord(Tu,Ba,za,Ha,u),s&&(n.getVertexAttribute("uv",o,Ga),n.getVertexAttribute("uv",l,Va),n.getVertexAttribute("uv",c,Wa),h.uv=new ne().addScaledVector(Ga,u.x).addScaledVector(Va,u.y).addScaledVector(Wa,u.z)),r&&(n.getVertexAttribute("uv1",o,Ga),n.getVertexAttribute("uv1",l,Va),n.getVertexAttribute("uv1",c,Wa),h.uv1=new ne().addScaledVector(Ga,u.x).addScaledVector(Va,u.y).addScaledVector(Wa,u.z)),a&&(n.getVertexAttribute("normal",o,Su),n.getVertexAttribute("normal",l,wu),n.getVertexAttribute("normal",c,Eu),h.normal=new D().addScaledVector(Su,u.x).addScaledVector(wu,u.y).addScaledVector(Eu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};Ns.getNormal(Ba,za,Ha,f.normal),h.face=f,h.barycoord=u}return h}var ur=new mt,Au=new mt,Ru=new mt,Cu=new mt,fr=new mt,ja=new D,Ic=new Li,Pu=new tt,Lc=new ts,Er=class extends ae{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kc,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ki),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ja),this.boundingBox.expandByPoint(ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Li),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ja),this.boundingSphere.expandByPoint(ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ic.copy(this.boundingSphere),Ic.applyMatrix4(s),e.ray.intersectsSphere(Ic)!==!1&&(Pu.copy(s).invert(),Lc.copy(e.ray).applyMatrix4(Pu),!(this.boundingBox!==null&&Lc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Lc)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(fr.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,fr),i.x=fr.x,i.y=fr.y,i.z=fr.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xf?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Au.fromBufferAttribute(s.attributes.skinIndex,e),Ru.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ur.copy(t),t.set(0,0,0,0)):(ur.set(t.x,t.y,t.z,1),t.set(0,0,0)),ur.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ru.getComponent(r);if(a!==0){let o=Au.getComponent(r);Cu.copy(ur).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(Cu,a)}}return t.isVector4&&(t.w=ur.w),t.applyMatrix4(this.bindMatrixInverse)}},Us=class extends xi{constructor(){super(),this.isBone=!0,this.type="Bone"}},Tr=class extends Qt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Nt,h=Nt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Iu=new tt,Ep=new tt,Ar=class n{constructor(e=[],t=[]){this.uuid=hs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new tt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ep;Iu.multiplyMatrices(o,t[r]),Iu.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Tr(t,e,e,Ui,Mi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(ze("Skeleton: No bone found with UUID:",r),a=new Us),this.bones.push(a),this.boneInverses.push(new tt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Os=class extends bt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var $n=new Li,Tp=new ne(.5,.5),Ya=new D,is=class{constructor(e=new Xi,t=new Xi,i=new Xi,s=new Xi,r=new Xi,a=new Xi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],p=r[10],m=r[11],b=r[12],_=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,m-g,E-b).normalize(),s[1].setComponents(c+a,d+h,m+g,E+b).normalize(),s[2].setComponents(c+o,d+u,m+v,E+_).normalize(),s[3].setComponents(c-o,d-u,m-v,E-_).normalize(),i)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(c-l,d-f,m-p,E-y).normalize();else if(s[4].setComponents(c-l,d-f,m-p,E-y).normalize(),t===Ci)s[5].setComponents(c+l,d+f,m+p,E+y).normalize();else if(t===br)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(e){$n.center.set(0,0,0);let t=Tp.distanceTo(e.center);return $n.radius=.7071067811865476+t,$n.applyMatrix4(e.matrixWorld),this.intersectsSphere($n)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ya.x=s.normal.x>0?e.max.x:e.min.x,Ya.y=s.normal.y>0?e.max.y:e.min.y,Ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new tt,Eo=class n{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new is),i[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new is),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ks=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},To=new D,Ao=new D,Du=new tt,dr=new ts,Ja=new Li,Dc=new D,Fu=new D,Ro=class extends xi{constructor(e=new _t,t=new ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)To.fromBufferAttribute(t,s-1),Ao.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=To.distanceTo(Ao);e.setAttribute("lineDistance",new Qe(i,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;Du.copy(s).invert(),dr.copy(e.ray).applyMatrix4(Du);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=c){let m=h.getX(v),b=h.getX(v+1),_=Za(this,e,dr,l,m,b,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(d),m=Za(this,e,dr,l,v,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=c){let m=Za(this,e,dr,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Za(this,e,dr,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Za(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(To.fromBufferAttribute(o,s),Ao.fromBufferAttribute(o,r),t.distanceSqToSegment(To,Ao,Dc,Fu)>i)return;Dc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Dc);if(!(c<e.near||c>e.far))return{distance:c,point:Fu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Nu=new D,Uu=new D,ns=class extends Ro{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Nu.fromBufferAttribute(t,s),Uu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Nu.distanceTo(Uu);e.setAttribute("lineDistance",new Qe(i,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Co=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ou=new tt,Vc=new ts,$a=new Li,Qa=new D,bn=class extends xi{constructor(e=new _t,t=new Co){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,e.ray.intersectsSphere($a)===!1)return;Ou.copy(s).invert(),Vc.copy(e.ray).applyMatrix4(Ou);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let p=c.getX(g);Qa.fromBufferAttribute(u,p),ku(Qa,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)Qa.fromBufferAttribute(u,g),ku(Qa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ku(n,e,t,i,s,r,a){let o=Vc.distanceSqToPoint(n);if(o<t){let l=new D;Vc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Rr=class extends Qt{constructor(e=[],t=Sn,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cr=class extends Qt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yn=class extends Qt{constructor(e,t,i=ji,s,r,a,o=Nt,l=Nt,c,h=sn,u=1){if(h!==sn&&h!==on)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pr=class extends yn{constructor(e,t=ji,i=Sn,s,r,a=Nt,o=Nt,l,c=sn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fi=class n extends _t{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(v,p,m,b,_,y,E,M,x,S,R){let A=y/x,C=E/S,I=y/2,L=E/2,O=M/2,k=x+1,q=S+1,H=0,Z=0,V=new D;for(let $=0;$<q;$++){let he=$*C-L;for(let Se=0;Se<k;Se++){let He=Se*A-I;V[v]=He*b,V[p]=he*_,V[m]=O,c.push(V.x,V.y,V.z),V[v]=0,V[p]=0,V[m]=M>0?1:-1,h.push(V.x,V.y,V.z),u.push(Se/x),u.push(1-$/S),H+=1}}for(let $=0;$<S;$++)for(let he=0;he<x;he++){let Se=f+he+k*$,He=f+he+k*($+1),K=f+(he+1)+k*($+1),ue=f+(he+1)+k*$;l.push(Se,He,ue),l.push(He,K,ue),Z+=6}o.addGroup(d,Z,R),d+=Z,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Lr=class n extends _t{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=i*2+r,v=s+1,p=new D,m=new D;for(let b=0;b<=g;b++){let _=0,y=0,E=0,M=0;if(b<=i){let R=b/i,A=R*Math.PI/2;y=-h-e*Math.cos(A),E=e*Math.sin(A),M=-e*Math.cos(A),_=R*u}else if(b<=i+r){let R=(b-i)/r;y=-h+R*t,E=e,M=0,_=u+R*f}else{let R=(b-i-r)/i,A=R*Math.PI/2;y=h+e*Math.sin(A),E=e*Math.cos(A),M=e*Math.sin(A),_=u+f+R*u}let x=Math.max(0,Math.min(1,_/d)),S=0;b===0?S=-.5/s:b===g&&(S=.5/s);for(let R=0;R<=s;R++){let A=R/s,C=A*Math.PI*2,I=Math.sin(C),L=Math.cos(C);m.x=-E*L,m.y=y,m.z=E*I,o.push(m.x,m.y,m.z),p.set(-E*L,M,E*I),p.normalize(),l.push(p.x,p.y,p.z),c.push(A+S,x)}if(b>0){let R=(b-1)*v;for(let A=0;A<s;A++){let C=R+A,I=R+A+1,L=b*v+A,O=b*v+A+1;a.push(C,I,L),a.push(I,O,L)}}}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Dr=class n extends _t{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ei=class n extends _t{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],p=i/2,m=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(d,2));function b(){let y=new D,E=new D,M=0,x=(t-e)/i;for(let S=0;S<=r;S++){let R=[],A=S/r,C=A*(t-e)+e;for(let I=0;I<=s;I++){let L=I/s,O=L*l+o,k=Math.sin(O),q=Math.cos(O);E.x=C*k,E.y=-A*i+p,E.z=C*q,u.push(E.x,E.y,E.z),y.set(k,x,q).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-A),R.push(g++)}v.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let A=v[R][S],C=v[R+1][S],I=v[R+1][S+1],L=v[R][S+1];(e>0||R!==0)&&(h.push(A,C,L),M+=3),(t>0||R!==r-1)&&(h.push(C,I,L),M+=3)}c.addGroup(m,M,0),m+=M}function _(y){let E=g,M=new ne,x=new D,S=0,R=y===!0?e:t,A=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let O=I/s*l+o,k=Math.cos(O),q=Math.sin(O);x.x=R*q,x.y=p*A,x.z=R*k,u.push(x.x,x.y,x.z),f.push(0,A,0),M.x=k*.5+.5,M.y=q*.5*A+.5,d.push(M.x,M.y),g++}for(let I=0;I<s;I++){let L=E+I,O=C+I;y===!0?h.push(O,O+1,L):h.push(O+1,O,L),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class n extends ei{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ss=class n extends _t{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new D,y=new D,E=new D;for(let M=0;M<t.length;M+=3)d(t[M+0],_),d(t[M+1],y),d(t[M+2],E),l(_,y,E,b)}function l(b,_,y,E){let M=E+1,x=[];for(let S=0;S<=M;S++){x[S]=[];let R=b.clone().lerp(y,S/M),A=_.clone().lerp(y,S/M),C=M-S;for(let I=0;I<=C;I++)I===0&&S===M?x[S][I]=R:x[S][I]=R.clone().lerp(A,I/C)}for(let S=0;S<M;S++)for(let R=0;R<2*(M-S)-1;R++){let A=Math.floor(R/2);R%2===0?(f(x[S][A+1]),f(x[S+1][A]),f(x[S][A])):(f(x[S][A+1]),f(x[S+1][A+1]),f(x[S+1][A]))}}function c(b){let _=new D;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(b),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let b=new D;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let y=p(b)/2/Math.PI+.5,E=m(b)/Math.PI+.5;a.push(y,1-E)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){let _=a[b+0],y=a[b+2],E=a[b+4],M=Math.max(_,y,E),x=Math.min(_,y,E);M>.9&&x<.1&&(_<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,_){let y=b*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let b=new D,_=new D,y=new D,E=new D,M=new ne,x=new ne,S=new ne;for(let R=0,A=0;R<r.length;R+=9,A+=6){b.set(r[R+0],r[R+1],r[R+2]),_.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),M.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),E.copy(b).add(_).add(y).divideScalar(3);let C=p(E);v(M,A+0,b,C),v(x,A+2,_,C),v(S,A+4,y,C)}}function v(b,_,y,E){E<0&&b.x===1&&(a[_]=b.x-1),y.x===0&&y.z===0&&(a[_]=E/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Fr=class n extends ss{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},eo=new D,to=new D,Fc=new D,io=new Ns,Nr=class extends _t{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(uo*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:p,c:m}=io;if(v.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),io.getNormal(Fc),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let _=(b+1)%3,y=u[b],E=u[_],M=io[h[b]],x=io[h[_]],S=`${y}_${E}`,R=`${E}_${y}`,A=f.get(R);A?(Fc.dot(A.normal)<=r&&(d.push(M.x,M.y,M.z),d.push(x.x,x.y,x.z)),f.set(R,null)):f.has(S)||f.set(S,{index0:c[b],index1:c[_],normal:Fc.clone()})}}for(let g of f.values())if(g){let{index0:v,index1:p}=g;eo.fromBufferAttribute(o,v),to.fromBufferAttribute(o,p),d.push(eo.x,eo.y,eo.z),d.push(to.x,to.y,to.z)}this.setAttribute("position",new Qe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ne:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new tt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends bi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Po=class extends zs{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _h(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Bu=new D,zu=new D,Nc=new _h,Uc=new _h,Oc=new _h,an=class extends bi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(zu.subVectors(s[0],s[1]).add(s[0]),c=zu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Nc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,p),Uc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,p),Oc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Uc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Oc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Nc.calc(l),Uc.calc(l),Oc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hu(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Ap(n,e){let t=1-n;return t*t*e}function Rp(n,e){return 2*(1-n)*n*e}function Cp(n,e){return n*n*e}function mr(n,e,t,i){return Ap(n,e)+Rp(n,t)+Cp(n,i)}function Pp(n,e){let t=1-n;return t*t*t*e}function Ip(n,e){let t=1-n;return 3*t*t*n*e}function Lp(n,e){return 3*(1-n)*n*n*e}function Dp(n,e){return n*n*n*e}function gr(n,e,t,i,s){return Pp(n,e)+Ip(n,t)+Lp(n,i)+Dp(n,s)}var Ur=class extends bi{constructor(e=new ne,t=new ne,i=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ne){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gr(e,s.x,r.x,a.x,o.x),gr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends bi{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gr(e,s.x,r.x,a.x,o.x),gr(e,s.y,r.y,a.y,o.y),gr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Or=class extends bi{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends bi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends bi{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(mr(e,s.x,r.x,a.x),mr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends bi{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(mr(e,s.x,r.x,a.x),mr(e,s.y,r.y,a.y),mr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Hu(o,l.x,c.x,h.x,u.x),Hu(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},Do=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:an,CubicBezierCurve:Ur,CubicBezierCurve3:Io,EllipseCurve:zs,LineCurve:Or,LineCurve3:Lo,QuadraticBezierCurve:kr,QuadraticBezierCurve3:Br,SplineCurve:zr}),Fo=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Do[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Do[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Dn=class extends Fo{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Or(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new kr(this.currentPoint.clone(),new ne(e,t),new ne(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ur(this.currentPoint.clone(),new ne(e,t),new ne(i,s),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new zr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new zs(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_n=class extends Dn{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Dn().fromJSON(s))}return this}};function Fp(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Ff(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Bp(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=n[f],g=n[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Hr(r,a,t,o,l,c,0),a}function Ff(n,e,t,i,s){let r;if(s===Jp(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Gu(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Gu(a/i|0,n[a],n[a+1],r);return r&&Hs(r,r.next)&&(Vr(r),r=r.next),r}function rs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Hs(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Vr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Hr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Wp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Up(n,i,s,r):Np(n)){e.push(l.i,n.i,c.i),Vr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Op(rs(n),e),Hr(n,e,t,i,s,r,2)):a===2&&kp(n,e,t,i,s,r):Hr(rs(n),e,t,i,s,r,1);break}}}function Np(n){let e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&pr(s,o,r,l,a,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Up(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ft(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),v=Math.max(o,l,c),p=Math.max(h,u,f),m=Wc(d,g,e,t,i),b=Wc(v,p,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=m&&y&&y.z<=b;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&pr(o,h,l,u,c,f,_.x,_.y)&&Ft(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&pr(o,h,l,u,c,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&pr(o,h,l,u,c,f,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&pr(o,h,l,u,c,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Op(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Hs(i,s)&&Uf(i,t,t.next,s)&&Gr(i,s)&&Gr(s,i)&&(e.push(i.i,t.i,s.i),Vr(t),Vr(t.next),t=n=s),t=t.next}while(t!==n);return rs(t)}function kp(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kp(a,o)){let l=Of(a,o);a=rs(a,a.next),l=rs(l,l.next),Hr(a,e,t,i,s,r,0),Hr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Bp(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Ff(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Xp(c))}s.sort(zp);for(let r=0;r<s.length;r++)t=Hp(s[r],t);return t}function zp(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Hp(n,e){let t=Gp(n,e);if(!t)return e;let i=Of(t,n);return rs(i,i.next),rs(t,t.next)}function Gp(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Hs(n,t))return t;do{if(Hs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Nf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Gr(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Vp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Vp(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function Wp(n,e,t,i){let s=n;do s.z===0&&(s.z=Wc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,qp(s)}function qp(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Wc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Xp(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Nf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function pr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Nf(n,e,t,i,s,r,a,o)}function Kp(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!jp(n,e)&&(Gr(n,e)&&Gr(e,n)&&Yp(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||Hs(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Hs(n,e){return n.x===e.x&&n.y===e.y}function Uf(n,e,t,i){let s=so(Ft(n,e,t)),r=so(Ft(n,e,i)),a=so(Ft(t,i,n)),o=so(Ft(t,i,e));return!!(s!==r&&a!==o||s===0&&no(n,t,e)||r===0&&no(n,i,e)||a===0&&no(t,n,i)||o===0&&no(t,e,i))}function no(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function so(n){return n>0?1:n<0?-1:0}function jp(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Uf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Gr(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function Yp(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Of(n,e){let t=qc(n.i,n.x,n.y),i=qc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Gu(n,e,t,i){let s=qc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Vr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jp(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Xc=class{static triangulate(e,t,i=2){return Fp(e,t,i)}},Qn=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Vu(e),Wu(i,e);let a=e.length;t.forEach(Vu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Wu(i,t[l]);let o=Xc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Wu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Fn=class n extends _t{constructor(e=new _n([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Zp,_,y=!1,E,M,x,S;if(m){_=m.getSpacedPoints(h),y=!0,f=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,Q),M=new D,x=new D,S=new D}f||(p=0,d=0,g=0,v=0);let R=o.extractPoints(c),A=R.shape,C=R.holes;!Qn.isClockWise(A)&&(A=A.reverse());for(let Q=0,fe=C.length;Q<fe;Q++){let re=C[Q];Qn.isClockWise(re)&&(C[Q]=re.reverse())}function L(Q){let re=10000000000000001e-36,Ae=Q[0];for(let xe=1;xe<=Q.length;xe++){let $e=xe%Q.length,Ue=Q[$e],ot=Ue.x-Ae.x,ut=Ue.y-Ae.y,xt=ot*ot+ut*ut,U=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Ae.x),Math.abs(Ae.y)),zt=re*U*U;if(xt<=zt){Q.splice($e,1),xe--;continue}Ae=Ue}}L(A),C.forEach(L);let O=C.length,k=A;for(let Q=0;Q<O;Q++){let fe=C[Q];A=A.concat(fe)}function q(Q,fe,re){return fe||qe("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(fe,re)}let H=A.length;function Z(Q,fe,re){let Ae,xe,$e,Ue=Q.x-fe.x,ot=Q.y-fe.y,ut=re.x-Q.x,xt=re.y-Q.y,U=Ue*Ue+ot*ot,zt=Ue*xt-ot*ut;if(Math.abs(zt)>Number.EPSILON){let lt=Math.sqrt(U),Tt=Math.sqrt(ut*ut+xt*xt),le=fe.x-ot/lt,kt=fe.y+Ue/lt,We=re.x-xt/Tt,Ye=re.y+ut/Tt,P=((We-le)*xt-(Ye-kt)*ut)/(Ue*xt-ot*ut);Ae=le+Ue*P-Q.x,xe=kt+ot*P-Q.y;let w=Ae*Ae+xe*xe;if(w<=2)return new ne(Ae,xe);$e=Math.sqrt(w/2)}else{let lt=!1;Ue>Number.EPSILON?ut>Number.EPSILON&&(lt=!0):Ue<-Number.EPSILON?ut<-Number.EPSILON&&(lt=!0):Math.sign(ot)===Math.sign(xt)&&(lt=!0),lt?(Ae=-ot,xe=Ue,$e=Math.sqrt(U)):(Ae=Ue,xe=ot,$e=Math.sqrt(U/2))}return new ne(Ae/$e,xe/$e)}let V=[];for(let Q=0,fe=k.length,re=fe-1,Ae=Q+1;Q<fe;Q++,re++,Ae++)re===fe&&(re=0),Ae===fe&&(Ae=0),V[Q]=Z(k[Q],k[re],k[Ae]);let $=[],he,Se=V.concat();for(let Q=0,fe=O;Q<fe;Q++){let re=C[Q];he=[];for(let Ae=0,xe=re.length,$e=xe-1,Ue=Ae+1;Ae<xe;Ae++,$e++,Ue++)$e===xe&&($e=0),Ue===xe&&(Ue=0),he[Ae]=Z(re[Ae],re[$e],re[Ue]);$.push(he),Se=Se.concat(he)}let He;if(p===0)He=Qn.triangulateShape(k,C);else{let Q=[],fe=[];for(let re=0;re<p;re++){let Ae=re/p,xe=d*Math.cos(Ae*Math.PI/2),$e=g*Math.sin(Ae*Math.PI/2)+v;for(let Ue=0,ot=k.length;Ue<ot;Ue++){let ut=q(k[Ue],V[Ue],$e);Oe(ut.x,ut.y,-xe),Ae===0&&Q.push(ut)}for(let Ue=0,ot=O;Ue<ot;Ue++){let ut=C[Ue];he=$[Ue];let xt=[];for(let U=0,zt=ut.length;U<zt;U++){let lt=q(ut[U],he[U],$e);Oe(lt.x,lt.y,-xe),Ae===0&&xt.push(lt)}Ae===0&&fe.push(xt)}}He=Qn.triangulateShape(Q,fe)}let K=He.length,ue=g+v;for(let Q=0;Q<H;Q++){let fe=f?q(A[Q],Se[Q],ue):A[Q];y?(x.copy(E.normals[0]).multiplyScalar(fe.x),M.copy(E.binormals[0]).multiplyScalar(fe.y),S.copy(_[0]).add(x).add(M),Oe(S.x,S.y,S.z)):Oe(fe.x,fe.y,0)}for(let Q=1;Q<=h;Q++)for(let fe=0;fe<H;fe++){let re=f?q(A[fe],Se[fe],ue):A[fe];y?(x.copy(E.normals[Q]).multiplyScalar(re.x),M.copy(E.binormals[Q]).multiplyScalar(re.y),S.copy(_[Q]).add(x).add(M),Oe(S.x,S.y,S.z)):Oe(re.x,re.y,u/h*Q)}for(let Q=p-1;Q>=0;Q--){let fe=Q/p,re=d*Math.cos(fe*Math.PI/2),Ae=g*Math.sin(fe*Math.PI/2)+v;for(let xe=0,$e=k.length;xe<$e;xe++){let Ue=q(k[xe],V[xe],Ae);Oe(Ue.x,Ue.y,u+re)}for(let xe=0,$e=C.length;xe<$e;xe++){let Ue=C[xe];he=$[xe];for(let ot=0,ut=Ue.length;ot<ut;ot++){let xt=q(Ue[ot],he[ot],Ae);y?Oe(xt.x,xt.y+_[h-1].y,_[h-1].x+re):Oe(xt.x,xt.y,u+re)}}}Te(),Ne();function Te(){let Q=s.length/3;if(f){let fe=0,re=H*fe;for(let Ae=0;Ae<K;Ae++){let xe=He[Ae];Et(xe[2]+re,xe[1]+re,xe[0]+re)}fe=h+p*2,re=H*fe;for(let Ae=0;Ae<K;Ae++){let xe=He[Ae];Et(xe[0]+re,xe[1]+re,xe[2]+re)}}else{for(let fe=0;fe<K;fe++){let re=He[fe];Et(re[2],re[1],re[0])}for(let fe=0;fe<K;fe++){let re=He[fe];Et(re[0]+H*h,re[1]+H*h,re[2]+H*h)}}i.addGroup(Q,s.length/3-Q,0)}function Ne(){let Q=s.length/3,fe=0;ve(k,fe),fe+=k.length;for(let re=0,Ae=C.length;re<Ae;re++){let xe=C[re];ve(xe,fe),fe+=xe.length}i.addGroup(Q,s.length/3-Q,1)}function ve(Q,fe){let re=Q.length;for(;--re>=0;){let Ae=re,xe=re-1;xe<0&&(xe=Q.length-1);for(let $e=0,Ue=h+p*2;$e<Ue;$e++){let ot=H*$e,ut=H*($e+1),xt=fe+Ae+ot,U=fe+xe+ot,zt=fe+xe+ut,lt=fe+Ae+ut;ke(xt,U,zt,lt)}}}function Oe(Q,fe,re){l.push(Q),l.push(fe),l.push(re)}function Et(Q,fe,re){et(Q),et(fe),et(re);let Ae=s.length/3,xe=b.generateTopUV(i,s,Ae-3,Ae-2,Ae-1);ht(xe[0]),ht(xe[1]),ht(xe[2])}function ke(Q,fe,re,Ae){et(Q),et(fe),et(Ae),et(fe),et(re),et(Ae);let xe=s.length/3,$e=b.generateSideWallUV(i,s,xe-6,xe-3,xe-2,xe-1);ht($e[0]),ht($e[1]),ht($e[3]),ht($e[1]),ht($e[2]),ht($e[3])}function et(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function ht(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $p(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Do[s.type]().fromJSON(s)),new n(i,e.options)}},Zp={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ne(r,a),new ne(o,l),new ne(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ne(a,1-l),new ne(c,1-u),new ne(f,1-g),new ne(v,1-m)]:[new ne(o,1-l),new ne(h,1-u),new ne(d,1-g),new ne(p,1-m)]}};function $p(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wr=class n extends ss{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},qr=class n extends _t{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new D,f=new ne,d=new D,g=new D,v=new D,p=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let b=0;b<=t;b++){let _=i+b*h*s,y=Math.sin(_),E=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*E,a.push(u.x,u.y,u.z),f.x=b/t,f.y=M/(e.length-1),o.push(f.x,f.y);let x=l[3*M+0]*y,S=l[3*M+1],R=l[3*M+0]*E;c.push(x,S,R)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let y=_+b*e.length,E=y,M=y+e.length,x=y+e.length+1,S=y+1;r.push(E,M,S),r.push(x,S,M)}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(o,2)),this.setAttribute("normal",new Qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Gs=class n extends ss{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Vt=class n extends _t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let b=m*f-a;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-b,0),v.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let _=b+c*m,y=b+c*(m+1),E=b+1+c*(m+1),M=b+1+c*m;d.push(_,y,M),d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xr=class n extends _t{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new D,g=new ne;for(let v=0;v<=s;v++){for(let p=0;p<=i;p++){let m=r+p/i*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let p=v*(i+1);for(let m=0;m<i;m++){let b=m+p,_=b,y=b+i+1,E=b+i+2,M=b+1;o.push(_,y,M),o.push(y,E,M)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ti=class n extends _t{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let b=[],_=m/i,y=a+_*o,E=e*Math.cos(y),M=Math.sqrt(e*e-E*E),x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let R=S/t,A=s+R*r;u.x=-M*Math.cos(A),u.y=E,u.z=M*Math.sin(A),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(R+x,1-_),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let _=h[m][b+1],y=h[m][b],E=h[m+1][b],M=h[m+1][b+1];(m!==0||a>0)&&d.push(_,y,M),(m!==i-1||l<Math.PI)&&d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Kr=class n extends ss{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Jt=class n extends _t{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new D,d=new D,g=new D;for(let v=0;v<=i;v++){let p=a+v/i*o;for(let m=0;m<=s;m++){let b=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(b),d.y=(e+t*Math.cos(p))*Math.sin(b),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,b=(s+1)*(v-1)+p-1,_=(s+1)*(v-1)+p,y=(s+1)*v+p;l.push(m,b,y),l.push(b,_,y)}this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Mn=class n extends _t{constructor(e=new Br(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new ne,h=new D,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(d,2));function v(){for(let _=0;_<t;_++)p(_);p(r===!1?t:0),b(),m()}function p(_){h=e.getPointAt(_/t,h);let y=a.normals[_],E=a.binormals[_];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*y.x+S*E.x,l.y=R*y.y+S*E.y,l.z=R*y.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let E=(s+1)*(_-1)+(y-1),M=(s+1)*_+(y-1),x=(s+1)*_+y,S=(s+1)*(_-1)+y;g.push(E,M,S),g.push(M,x,S)}}function b(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)c.x=_/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Do[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function us(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(qu(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(qu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function li(n){let e={};for(let t=0;t<n.length;t++){let i=us(n[t]);for(let s in i)e[s]=i[s]}return e}function qu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var kf={clone:us,merge:li},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new tt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},No=class extends Ve{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Uo=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oo=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ts(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ro(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Nn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends Nn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,o=2*t-i;break;case Gc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:a=e,l=2*i-t;break;case Gc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,b=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*v+.5*g,y=d*p-d*v;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+b*a[c+E]+_*a[l+E]+y*a[u+E];return r}},Bo=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},zo=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ho=class extends Nn{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-t)/(s-t),v=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let v=a[c+g],p=a[l+g],m=d*f+g*2,b=u[m],_=u[m+1],y=e*f+g*2,E=h[y],M=h[y+1],x=nm(i,t,b,E,s);r[g]=Bf(x,v,_,M,p)}return r}};function Bf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function im(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function nm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Bf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=im(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ro(e.settings)&&(i.settings={inTangents:Ts(e.settings.inTangents,Array),outTangents:Ts(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vr:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break;case Bc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return co;case this.InterpolantFactoryMethodBezier:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ro(this.settings)&&(Xu(this.settings.inTangents,e),Xu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ro(this.settings)&&(Ku(this.settings.inTangents,e),Ku(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&np(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===co,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ku(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=_o;var Un=class extends yi{constructor(e,t,i){super(e,t,i)}};Un.prototype.ValueTypeName="bool";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=vr;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};Go.prototype.ValueTypeName="color";var Vo=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};Vo.prototype.ValueTypeName="number";var Wo=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},jr=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var On=class extends yi{constructor(e,t,i){super(e,t,i)}};On.prototype.ValueTypeName="string";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=vr;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};qo.prototype.ValueTypeName="vector";var Xo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zf=new Xo,Ko=class{constructor(e){this.manager=e!==void 0?e:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=new D,oo=new Pi,en=new D,Di=class extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ao,oo,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,en.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ao,oo,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,en.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},In=new D,ju=new ne,Yu=new ne,$t=class extends Di{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(In.x,In.y).multiplyScalar(-e/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-e/In.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Yu),t.subVectors(Yu,ju)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var jo=class extends Di{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Yr=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var As=-90,Rs=1,Vs=class extends xi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(As,Rs,e,t);s.layers=this.layers,this.add(s);let r=new $t(As,Rs,e,t);r.layers=this.layers,this.add(r);let a=new $t(As,Rs,e,t);a.layers=this.layers,this.add(a);let o=new $t(As,Rs,e,t);o.layers=this.layers,this.add(o);let l=new $t(As,Rs,e,t);l.layers=this.layers,this.add(l);let c=new $t(As,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Yo=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Sh="\\[\\]\\.:\\/",sm=new RegExp("["+Sh+"]","g"),wh="[^"+Sh+"]",rm="[^"+Sh.replace("\\.","")+"]",am=/((?:WC+[\/:])*)/.source.replace("WC",wh),om=/(WCOD+)?/.source.replace("WCOD",rm),lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),hm=new RegExp("^"+am+om+lm+cm+"$"),um=["material","materials","bones","map"],lo=["__proto__","constructor","prototype"],Kc=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sm,"")}static parseTrackName(e){let t=hm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);um.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(lo.includes(i)||lo.includes(t.objectIndex)||lo.includes(s)||lo.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Kc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hb=new Float32Array(1);var Ph=class Ph{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ph.prototype.isMatrix2=!0;var jc=Ph;function Eh(n,e,t,i){let s=fm(i);switch(t){case dh:return n*e;case Qr:return n*e/s.components*s.byteLength;case tl:return n*e/s.components*s.byteLength;case Bn:return n*e*2/s.components*s.byteLength;case il:return n*e*2/s.components*s.byteLength;case ph:return n*e*3/s.components*s.byteLength;case Ui:return n*e*4/s.components*s.byteLength;case nl:return n*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ia:case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rl:case ol:return Math.max(n,16)*Math.max(e,8)/4;case sl:case al:return Math.max(n,8)*Math.max(e,8)/2;case ll:case cl:case ul:case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hl:case sa:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Cl:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Il:case Ll:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ra:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fm(n){switch(n){case hi:case ch:return{byteLength:1,components:1};case js:case hh:case ui:return{byteLength:2,components:1};case Qo:case el:return{byteLength:2,components:4};case ji:case $o:case Mi:return{byteLength:4,components:1};case uh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ld(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function pm(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let v=f[d],p=f[g];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,v=f.length;g<v;g++){let p=f[g];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ag=`#ifdef USE_ANISOTROPY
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,fg=`uniform sampler2D dfgLUT;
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
}`,dg=`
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qg=`float getShadowMask() {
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
}`,e0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,_0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,D0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,U0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,k0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,H0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:vm,alphamap_pars_fragment:xm,alphatest_fragment:bm,alphatest_pars_fragment:ym,aomap_fragment:_m,aomap_pars_fragment:Mm,batching_pars_vertex:Sm,batching_vertex:wm,begin_vertex:Em,beginnormal_vertex:Tm,bsdfs:Am,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Dm,color_fragment:Fm,color_pars_fragment:Nm,color_pars_vertex:Um,color_vertex:Om,common:km,defaultnormal_vertex:Bm,displacementmap_pars_vertex:zm,displacementmap_vertex:Hm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Vm,colorspace_fragment:Wm,colorspace_pars_fragment:qm,envmap_fragment:Xm,envmap_common_pars_fragment:Km,envmap_pars_fragment:jm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:ag,envmap_vertex:Jm,fog_vertex:Zm,fog_pars_vertex:$m,fog_fragment:Qm,fog_pars_fragment:eg,gradientmap_pars_fragment:tg,lightmap_pars_fragment:ig,lights_lambert_fragment:ng,lights_lambert_pars_fragment:sg,lights_pars_begin:rg,lights_toon_fragment:og,lights_toon_pars_fragment:lg,lights_phong_fragment:cg,lights_phong_pars_fragment:hg,lights_physical_fragment:ug,lights_physical_pars_fragment:fg,lights_fragment_begin:dg,lights_fragment_maps:pg,lights_fragment_end:mg,lightprobes_pars_fragment:gg,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:yg,map_fragment:_g,map_pars_fragment:Mg,map_particle_fragment:Sg,map_particle_pars_fragment:wg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:Ag,morphcolor_vertex:Rg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Pg,morphtarget_vertex:Ig,normal_fragment_begin:Lg,normal_fragment_maps:Dg,normal_pars_fragment:Fg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:Hg,opaque_fragment:Gg,packing:Vg,premultiplied_alpha_fragment:Wg,project_vertex:qg,dithering_fragment:Xg,dithering_pars_fragment:Kg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:Zg,shadowmap_vertex:$g,shadowmask_pars_fragment:Qg,skinbase_vertex:e0,skinning_pars_vertex:t0,skinning_vertex:i0,skinnormal_vertex:n0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:a0,tonemapping_pars_fragment:o0,transmission_fragment:l0,transmission_pars_fragment:c0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:f0,worldpos_vertex:d0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:v0,cube_vert:x0,cube_frag:b0,depth_vert:y0,depth_frag:_0,distance_vert:M0,distance_frag:S0,equirect_vert:w0,equirect_frag:E0,linedashed_vert:T0,linedashed_frag:A0,meshbasic_vert:R0,meshbasic_frag:C0,meshlambert_vert:P0,meshlambert_frag:I0,meshmatcap_vert:L0,meshmatcap_frag:D0,meshnormal_vert:F0,meshnormal_frag:N0,meshphong_vert:U0,meshphong_frag:O0,meshphysical_vert:k0,meshphysical_frag:B0,meshtoon_vert:z0,meshtoon_frag:H0,points_vert:G0,points_frag:V0,shadow_vert:W0,shadow_frag:q0,sprite_vert:X0,sprite_frag:K0},ca=class extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Rr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:as});r.uniforms.tEquirect.value=t;let a=new ae(s,r),o=t.minFilter;return t.minFilter===Ni&&(t.minFilter=Ut),new Vs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ol=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new ae(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Sn||e.mapping===kn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kl(n,e,t){return new ca(n,{minFilter:Ni,generateMipmaps:e,type:ui,colorSpace:es,depthBuffer:t})}function Js(n,e,t){return new Ve({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Zt,blending:as,depthTest:!1,depthWrite:!1})}function Hf(n){return Js(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gf(n){return Js(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var j0=256,Vf=256,Y0=512,Dh=class{constructor(e){this._cubeMapGenerator=new Ol(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fl(6/r),16),j0),o=Math.min(2*a,Vf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=kl(a,!1,!1),i.texture.minFilter=Ut);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=J0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Sn||e.mapping===kn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Fl(s),Vf),Y0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function J0(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},cn={basic:{uniforms:li([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:li([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:li([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:li([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:li([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:li([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:li([Me.points,Me.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:li([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:li([Me.common,Me.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:li([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:li([Me.sprite,Me.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:li([Me.common,Me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:li([Me.lights,Me.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};cn.physical={uniforms:li([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Nl={r:0,b:0,g:0},Z0=new tt,cd=new Je;cd.set(-1,0,0,0,1,0,0,0,1);function $0(n,e,t,i,s,r){let a=new Ge(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function v(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Sn||x===kn||x===Zr||x===$r)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(E):M=e.get(M)}return M}function p(E){let M=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Dh(n)),x.renderTarget=g.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(E){let M=!1,x=v(E);x===null?_(a,o):x&&x.isColor&&(_(x,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(E,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new ae(new fi(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:us(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cd),c.material.toneMapped=dt.getTransfer(x.colorSpace)!==St,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ae(new Vt(2,2),new Ve({name:"BackgroundMaterial",uniforms:us(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=dt.getTransfer(x.colorSpace)!==St,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function _(E,M){E.getRGB(Nl,Mh(n)),t.buffers.color.setClear(Nl.r,Nl.g,Nl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,_(a,o)},render:m,addToRenderList:b,dispose:y}}function Q0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(C,I,L,O,k){let q=!1,H=u(C,O,L,I);r!==H&&(r=H,c(r.object)),q=d(C,O,L,k),q&&g(C,O,L,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(C,I,L,O),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,I,L,O){let k=O.wireframe===!0,q=i[I.id];q===void 0&&(q={},i[I.id]=q);let H=C.isInstancedMesh===!0?C.id:0,Z=q[H];Z===void 0&&(Z={},q[H]=Z);let V=Z[L.id];V===void 0&&(V={},Z[L.id]=V);let $=V[k];return $===void 0&&($=f(l()),V[k]=$),$}function f(C){let I=[],L=[],O=[];for(let k=0;k<t;k++)I[k]=0,L[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:O,object:C,attributes:{},index:null}}function d(C,I,L,O){let k=r.attributes,q=I.attributes,H=0,Z=L.getAttributes();for(let V in Z)if(Z[V].location>=0){let he=k[V],Se=q[V];if(Se===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(Se=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(Se=C.instanceColor)),he===void 0||he.attribute!==Se||Se&&he.data!==Se.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(C,I,L,O){let k={},q=I.attributes,H=0,Z=L.getAttributes();for(let V in Z)if(Z[V].location>=0){let he=q[V];he===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(he=C.instanceColor));let Se={};Se.attribute=he,he&&he.data&&(Se.data=he.data),k[V]=Se,H++}r.attributes=k,r.attributesNum=H,r.index=O}function v(){let C=r.newAttributes;for(let I=0,L=C.length;I<L;I++)C[I]=0}function p(C){m(C,0)}function m(C,I){let L=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;L[C]=1,O[C]===0&&(n.enableVertexAttribArray(C),O[C]=1),k[C]!==I&&(n.vertexAttribDivisor(C,I),k[C]=I)}function b(){let C=r.newAttributes,I=r.enabledAttributes;for(let L=0,O=I.length;L<O;L++)I[L]!==C[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function _(C,I,L,O,k,q,H){H===!0?n.vertexAttribIPointer(C,I,L,k,q):n.vertexAttribPointer(C,I,L,O,k,q)}function y(C,I,L,O){v();let k=O.attributes,q=L.getAttributes(),H=I.defaultAttributeValues;for(let Z in q){let V=q[Z];if(V.location>=0){let $=k[Z];if($===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){let he=$.normalized,Se=$.itemSize,He=e.get($);if(He===void 0)continue;let K=He.buffer,ue=He.type,Te=He.bytesPerElement,Ne=ue===n.INT||ue===n.UNSIGNED_INT||$.gpuType===$o;if($.isInterleavedBufferAttribute){let ve=$.data,Oe=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Et=$.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ke=0;ke<V.locationSize;ke++)m(V.location+ke,ve.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ke=0;ke<V.locationSize;ke++)p(V.location+ke);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ke=0;ke<V.locationSize;ke++)_(V.location+ke,Se/V.locationSize,ue,he,Oe*Te,(Et+Se/V.locationSize*ke)*Te,Ne)}else{if($.isInstancedBufferAttribute){for(let ve=0;ve<V.locationSize;ve++)m(V.location+ve,$.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ve=0;ve<V.locationSize;ve++)p(V.location+ve);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ve=0;ve<V.locationSize;ve++)_(V.location+ve,Se/V.locationSize,ue,he,Se*Te,Se/V.locationSize*ve*Te,Ne)}}else if(H!==void 0){let he=H[Z];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(V.location,he);break;case 3:n.vertexAttrib3fv(V.location,he);break;case 4:n.vertexAttrib4fv(V.location,he);break;default:n.vertexAttrib1fv(V.location,he)}}}}b()}function E(){R();for(let C in i){let I=i[C];for(let L in I){let O=I[L];for(let k in O){let q=O[k];for(let H in q)h(q[H].object),delete q[H];delete O[k]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let I=i[C.id];for(let L in I){let O=I[L];for(let k in O){let q=O[k];for(let H in q)h(q[H].object),delete q[H];delete O[k]}}delete i[C.id]}function x(C){for(let I in i){let L=i[I];for(let O in L){let k=L[O];if(k[C.id]===void 0)continue;let q=k[C.id];for(let H in q)h(q[H].object),delete q[H];delete k[C.id]}}}function S(C){for(let I in i){let L=i[I],O=C.isInstancedMesh===!0?C.id:0,k=L[O];if(k!==void 0){for(let q in k){let H=k[q];for(let Z in H)h(H[Z].object),delete H[Z];delete k[q]}delete L[O],Object.keys(L).length===0&&delete i[I]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function ev(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ui&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==hi&&x!==Mi&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,maxSamples:E,samples:M}}function iv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Xi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let b=r?0:i,_=b*4,y=m.clippingState||null;l.value=y,y=h(g,f,_,d);for(let E=0;E!==_;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=d+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,y=d;_!==v;++_,y+=4)a.copy(u[_]).applyMatrix4(b,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Wf=256,nv=3,sv=20,hd=256,ud=16,rv=3,av=new D,ov=new Ge,Bl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ol(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=av}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(ov));let p=new Vs(i,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wf,Fl(e))}_fromTexture(e,t){e.mapping===Sn||e.mapping===kn?this._setSize(e.image.length===0?Wf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=kl(e,!1,!1),i=Math.log2(e)-nv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lv(),this._integrationMaterial=cv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ud);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-rv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(hd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function lv(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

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
	`)}function cv(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ud}},`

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
	`)}function hv(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sv}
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
	`)}function uv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Zr||d===$r)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new ca(g.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Zr||d===$r,v=d===Sn||d===kn;if(g||v){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Bl(n)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let b=f.image;return g&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new Bl(n)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Zr?f.mapping=Sn:d===$r&&(f.mapping=kn),f}function l(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function fv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&nn("WebGLRenderer: "+i+" extension not supported."),s}}}function dv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],n.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let b=v!==null?v.count:p.count-1,_=p.count>=65535?wr:Sr,y=new _(Math.ceil(b/3)*6,1),E=y.array;if(v!==null){let x=v.array;m=v.version;for(let S=0,R=0;S<b;S+=3){let A=x[S+0],C=x[S+1],I=x[S+2];E[R++]=A,E[R++]=C,E[R++]=C,E[R++]=I,E[R++]=I,E[R++]=A}}else{m=p.version;for(let x=0,S=0;x<b;x+=3){let R=x+0,A=x+1,C=x+2;E[S++]=R,E[S++]=A,E[S++]=A,E[S++]=C,E[S++]=C,E[S++]=R}}y.version=m;let M=r.get(g);M&&e.remove(M),r.set(g,y)}function f(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function pv(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function mv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function gv(n,e,t){let i=new WeakMap,s=new mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let R=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*E*4*u),x=new _r(M,y,E,u);x.type=Mi,x.needsUpdate=!0;let S=_*4;for(let A=0;A<u;A++){let C=p[A],I=m[A],L=b[A],O=y*E*4*A;for(let k=0;k<C.count;k++){let q=k*S;d===!0&&(s.fromBufferAttribute(C,k),M[O+q+0]=s.x,M[O+q+1]=s.y,M[O+q+2]=s.z,M[O+q+3]=0),g===!0&&(s.fromBufferAttribute(I,k),M[O+q+4]=s.x,M[O+q+5]=s.y,M[O+q+6]=s.z,M[O+q+7]=0),v===!0&&(s.fromBufferAttribute(L,k),M[O+q+8]=s.x,M[O+q+9]=s.y,M[O+q+10]=s.z,M[O+q+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new ne(y,E)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function vv(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var xv={[eh]:"LINEAR_TONE_MAPPING",[th]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[nh]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};function bv(n,e,t,i,s,r){let a=new Ot(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _t;h.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let u=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ae(h,u),d=new jo(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,b=null,_=[],y=!1,E=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<_.length;S++){let R=_[S];R.setSize&&R.setSize(M,x)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let x=a.width,S=a.height;_.length>0&&o===null&&(o=new Ot(x,S,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new Ot(x,S,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&_.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new yn(x,S),r===!0&&(c.format=on,c.type=cs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<_.length;A++){let C=_[A];C.setSize&&C.setSize(x,S),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,x){if(p||M.toneMapping===Fi&&_.length===0)return!1;if(b=x,x!==null){let S=x.width,R=x.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Fi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,p=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let R=a,A=o;for(let C=0;C<_.length;C++){let I=_[C];I.enabled!==!1&&(I.render(M,A,R,S),I.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,u.defines={},dt.getTransfer(g)===St&&(u.defines.SRGB_TRANSFER="");let C=xv[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(b),M.render(f,d),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var fd=new Qt,dd=new yn(1,1),pd=new Pr(1),md=new _r,gd=new Ds,vd=new Rr,qf=[],Xf=[],Kf=new Float32Array(16),jf=new Float32Array(9),Yf=new Float32Array(4);function Zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=qf[s];if(r===void 0&&(r=new Float32Array(s),qf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hl(n,e){let t=Xf[e];t===void 0&&(t=new Int32Array(e),Xf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function wv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;Yf.set(i),n.uniformMatrix2fv(this.addr,!1,Yf),jt(t,i)}}function Ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;jf.set(i),n.uniformMatrix3fv(this.addr,!1,jf),jt(t,i)}}function Tv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;Kf.set(i),n.uniformMatrix4fv(this.addr,!1,Kf),jt(t,i)}}function Av(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function Iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Gl(n){return n.version===0&&(n.compareFunction=xh,n.needsUpdate=!0),n}function Nv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Gl(dd):r=fd,t.setTexture2D(e||r,s)}function Uv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gd,s)}function Ov(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Gl(pd):r=vd,t.setTextureCube(e||r,s)}function kv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||md,s)}function Bv(n){switch(n){case 5126:return yv;case 35664:return _v;case 35665:return Mv;case 35666:return Sv;case 35674:return wv;case 35675:return Ev;case 35676:return Tv;case 5124:case 35670:return Av;case 35667:case 35671:return Rv;case 35668:case 35672:return Cv;case 35669:case 35673:return Pv;case 5125:return Iv;case 36294:return Lv;case 36295:return Dv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return kv}}function zv(n,e){n.uniform1fv(this.addr,e)}function Hv(n,e){let t=Zs(e,this.size,2);n.uniform2fv(this.addr,t)}function Gv(n,e){let t=Zs(e,this.size,3);n.uniform3fv(this.addr,t)}function Vv(n,e){let t=Zs(e,this.size,4);n.uniform4fv(this.addr,t)}function Wv(n,e){let t=Zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qv(n,e){let t=Zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xv(n,e){let t=Zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Kv(n,e){n.uniform1iv(this.addr,e)}function jv(n,e){n.uniform2iv(this.addr,e)}function Yv(n,e){n.uniform3iv(this.addr,e)}function Jv(n,e){n.uniform4iv(this.addr,e)}function Zv(n,e){n.uniform1uiv(this.addr,e)}function $v(n,e){n.uniform2uiv(this.addr,e)}function Qv(n,e){n.uniform3uiv(this.addr,e)}function ex(n,e){n.uniform4uiv(this.addr,e)}function tx(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Gl(dd):a=fd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ix(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gd,r[a])}function nx(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Gl(pd):a=vd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function sx(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||md,r[a])}function rx(n){switch(n){case 5126:return zv;case 35664:return Hv;case 35665:return Gv;case 35666:return Vv;case 35674:return Wv;case 35675:return qv;case 35676:return Xv;case 5124:case 35670:return Kv;case 35667:case 35671:return jv;case 35668:case 35672:return Yv;case 35669:case 35673:return Jv;case 5125:return Zv;case 36294:return $v;case 36295:return Qv;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return sx}}var Fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Bv(t.type)}},Nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rx(t.type)}},Uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function Jf(n,e){n.seq.push(e),n.map[e.id]=e}function ax(n,e,t){let i=n.name,s=i.length;for(Ih.lastIndex=0;;){let r=Ih.exec(i),a=Ih.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jf(t,c===void 0?new Fh(o,n,e):new Nh(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Uh(o),Jf(t,u)),t=u}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ax(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Zf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ox=37297,lx=0;function cx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var $f=new Je;function hx(n){dt._getMatrix($f,dt.workingColorSpace,n);let e=`mat3( ${$f.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case xr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+cx(n.getShaderSource(e),o)}else return r}function ux(n,e){let t=hx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fx={[eh]:"Linear",[th]:"Reinhard",[ih]:"Cineon",[nh]:"ACESFilmic",[rh]:"AgX",[ah]:"Neutral",[sh]:"Custom"};function dx(n,e){let t=fx[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ul=new D;function px(){dt.getLuminanceCoefficients(Ul);let n=Ul.x.toFixed(4),e=Ul.y.toFixed(4),t=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function gx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function la(n){return n!==""}function ed(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function td(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(n){return n.replace(xx,bx)}function bx(n,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oh(t)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(n){return n.replace(yx,_x)}function _x(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Mx={[Jr]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function Sx(n){return Mx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wx={[kn]:"ENVMAP_MODE_REFRACTION"};function Ex(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":wx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tx={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[gf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function Ax(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[n.combine]||"ENVMAP_BLENDING_NONE"}function Rx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Sx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ex(t),u=Ax(t),f=mx(t),d=gx(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(la).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(la).join(`
`),p.length>0&&(p+=`
`)):(v=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),p=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,ux("linearToOutputTexel",t.outputColorSpace),px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),a=Oh(a),a=ed(a,t),a=td(a,t),o=Oh(o),o=ed(o,t),o=td(o,t),a=id(a),o=id(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Ze?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ze?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=m+v+a,_=m+p+o,y=Zf(s,s.VERTEX_SHADER,b),E=Zf(s,s.FRAGMENT_SHADER,_);s.attachShader(g,y),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(A){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(E)||"",O=C.trim(),k=I.trim(),q=L.trim(),H=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,E);else{let V=Qf(s,y,"vertex"),$=Qf(s,E,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+V+`
`+$)}else O!==""?ze("WebGLProgram: Program Info Log:",O):(k===""||q==="")&&(Z=!1);Z&&(A.diagnostics={runnable:H,programLog:O,vertexShader:{log:k,prefix:v},fragmentShader:{log:q,prefix:p}})}s.deleteShader(y),s.deleteShader(E),x=new Ys(s,g),S=vx(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,ox)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var Cx=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bh(e),t.set(e,i)),i}},Bh=class{constructor(e){this.id=Cx++,this.code=e,this.usedTimes=0}};function Px(n){return n===Bn||n===sa||n===ra}function Ix(n,e,t,i,s,r){let a=new Mr,o=new kh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,R,A,C,I){let L=A.fog,O=C.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||k,q),Z=f[x.type],V=i.precision;x.precision!==null&&(V=i.getMaxPrecision(x.precision),V!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let $=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,he=$!==void 0?$.length:0,Se=0;O.morphAttributes.position!==void 0&&(Se=1),O.morphAttributes.normal!==void 0&&(Se=2),O.morphAttributes.color!==void 0&&(Se=3);let He,K,ue,Te;if(Z){let _e=cn[Z];He=_e.vertexShader,K=_e.fragmentShader}else{He=x.vertexShader,K=x.fragmentShader;let _e=o.getVertexShaderStage(x),nt=o.getFragmentShaderStage(x);o.update(x,_e,nt),ue=_e.id,Te=nt.id}let Ne=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Oe=C.isInstancedMesh===!0,Et=C.isBatchedMesh===!0,ke=!!x.map,et=!!x.matcap,ht=!!H,Q=ht&&H.isPMREMTexture===!0,fe=!!x.aoMap,re=!!x.lightMap,Ae=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,$e=!!x.displacementMap,Ue=!!x.emissiveMap,ot=!!x.metalnessMap,ut=!!x.roughnessMap,xt=x.anisotropy>0,U=x.clearcoat>0,zt=x.diffuseRoughness>0,lt=x.dispersion>0,Tt=x.retroreflectivity>0,le=x.iridescence>0,kt=x.sheen>0,We=x.transmission>0,Ye=xt&&!!x.anisotropyMap,P=U&&!!x.clearcoatMap,w=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,ee=zt&&!!x.diffuseRoughnessMap,J=le&&!!x.iridescenceMap,ce=le&&!!x.iridescenceThicknessMap,pe=kt&&!!x.sheenColorMap,j=kt&&!!x.sheenRoughnessMap,Y=!!x.specularMap,de=!!x.specularColorMap,Re=!!x.specularIntensityMap,F=We&&!!x.transmissionMap,X=We&&!!x.thicknessMap,te=!!x.gradientMap,se=!!x.alphaMap,be=x.alphaTest>0,ye=!!x.alphaHash,Ke=!!x.extensions,ie=Fi;x.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ie=n.toneMapping);let it=Q?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,De={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:He,fragmentShader:K,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:Et,batchingColor:Et&&C._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&C.instanceColor!==null,instancingMorph:Oe&&C.morphTexture!==null,outputColorSpace:Ne===null?n.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:et,envMap:ht,envMapMode:ht&&H.mapping,envMapPMREM:Q,envMapMaxLod:Q?it.length-1:null,envMapSize:Q?it[0].width:null,aoMap:fe,lightMap:re,bumpMap:Ae,normalMap:xe,displacementMap:$e,emissiveMap:Ue,normalMapObjectSpace:xe&&x.normalMapType===_f,normalMapTangentSpace:xe&&x.normalMapType===mh,packedNormalMap:xe&&x.normalMapType===mh&&Px(x.normalMap.format),metalnessMap:ot,roughnessMap:ut,anisotropy:xt,anisotropyMap:Ye,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:B,diffuseRoughness:zt,diffuseRoughnessMap:ee,dispersion:lt,retroreflection:Tt,iridescence:le,iridescenceMap:J,iridescenceThicknessMap:ce,sheen:kt,sheenColorMap:pe,sheenRoughnessMap:j,specularMap:Y,specularColorMap:de,specularIntensityMap:Re,transmission:We,transmissionMap:F,thicknessMap:X,gradientMap:te,opaque:x.transparent===!1&&x.blending===qs&&x.alphaToCoverage===!1,alphaMap:se,alphaTest:be,alphaHash:ye,combine:x.combine,mapUv:ke&&d(x.map.channel),aoMapUv:fe&&d(x.aoMap.channel),lightMapUv:re&&d(x.lightMap.channel),bumpMapUv:Ae&&d(x.bumpMap.channel),normalMapUv:xe&&d(x.normalMap.channel),displacementMapUv:$e&&d(x.displacementMap.channel),emissiveMapUv:Ue&&d(x.emissiveMap.channel),metalnessMapUv:ot&&d(x.metalnessMap.channel),roughnessMapUv:ut&&d(x.roughnessMap.channel),anisotropyMapUv:Ye&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:Y&&d(x.specularMap.channel),specularColorMapUv:de&&d(x.specularColorMap.channel),specularIntensityMapUv:Re&&d(x.specularIntensityMap.channel),transmissionMapUv:F&&d(x.transmissionMap.channel),thicknessMapUv:X&&d(x.thicknessMap.channel),alphaMapUv:se&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(xe||xt),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(ke||se),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:Ue&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ct,flipSided:x.side===Zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&x.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let S=f[x.type],R;if(S){let A=cn[S];R=kf.clone(A.uniforms)}else R=x.uniforms;return R}function _(x,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new Rx(n,S,x,s),c.push(R),h.set(S,R)),R}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:b,acquireProgram:_,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:M}}function Lx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Dx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function sd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,v,p,m){let b=n[e];return b===void 0?(b={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},n[e]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=g,b.materialVariant=a(f),b.groupOrder=v,b.renderOrder=f.renderOrder,b.z=p,b.group=m),e++,b}function l(f,d,g,v,p,m,b){b.reversedDepth===!0&&(p=-p);let _=o(f,d,g,v,p,m);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(f,d,g,v,p,m){let b=o(f,d,g,v,p,m);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function h(f,d){t.length>1&&t.sort(f||Dx),i.length>1&&i.sort(d||sd),s.length>1&&s.sort(d||sd)}function u(){for(let f=e,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Fx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new rd,n.set(i,[a])):s>=r.length?(a=new rd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Nx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ge};break;case"SpotLight":t={position:new D,direction:new D,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Ux(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ox=0;function kx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Bx(n){let e=new Nx,t=Ux(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new tt,a=new tt;function o(c){let h=0,u=0,f=0,d=0,g=0,v=0,p=0,m=0,b=0,_=0,y=0,E=0,M=0,x=0,S=0,R=0;c.sort(kx);for(let C=0,I=c.length;C<I;C++){let L=c[C],O=L.color,k=L.intensity,q=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Bn?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*k,u+=O.g*k,f+=O.b*k;else if(L.isSunLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=$,i.sunShadowMap[g]=H;let he=V.getViewportCount();for(let Se=0;Se<he;Se++)i.sunShadowMatrix[v+Se]=V.getMatrix(Se),i.sunShadowCascade[v+Se]=V._cascadeData[Se];v+=he,g++}i.sun[d]=Z,d++}else if(L.isDirectionalLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=Z,p++}else if(L.isSpotLight){let Z=e.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(O).multiplyScalar(k),Z.distance=q,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,i.spot[b]=Z;let V=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,V.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[b]=V.matrix,L.castShadow){let $=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.spotShadow[b]=$,i.spotShadowMap[b]=H,x++}b++}else if(L.isRectAreaLight){let Z=e.get(L);Z.color.copy(O).multiplyScalar(k),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=Z,_++}else if(L.isPointLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=L.shadow.matrix,M++}i.point[m]=Z,m++}else if(L.isHemisphereLight){let Z=e.get(L);Z.skyColor.copy(L.color).multiplyScalar(k),Z.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[y]=Z,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==b||A.rectAreaLength!==_||A.hemiLength!==y||A.numSunShadows!==g||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=p,i.spot.length=b,i.rectArea.length=_,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=p,A.pointLength=m,A.spotLength=b,A.rectAreaLength=_,A.hemiLength=y,A.numSunShadows=g,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=S,i.version=Ox++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let b=0,_=c.length;b<_;b++){let y=c[b];if(y.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(y.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function ad(n){let e=new Bx(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ad(n),e.set(s,[o])):r>=a.length?(o=new ad(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,Vx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Wx=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],od=new tt,oa=new D,Lh=new D;function qx(n,e,t){let i=new is,s=new ne,r=new ne,a=new mt,o=new Uo,l=new Oo,c={},h=t.maxTextureSize,u={[_i]:Zt,[Zt]:_i,[Ct]:Ct},f=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Hx,fragmentShader:Gx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ae(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let m=this.type;this.render=function(M,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===$u&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(as),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=M.length;O<k;O++){let q=M[O],H=q.shadow;if(H===void 0){ze("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Z=H.getFrameExtents();s.multiply(Z),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,H.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ws){if(q.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ot(s.x,s.y,{format:Bn,type:ui,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new yn(s.x,s.y,Mi),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=sn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt}else q.isPointLight?(H.map=new ca(s.x),H.map.depthTexture=new Pr(s.x,ji)):(H.map=new Ot(s.x,s.y),H.map.depthTexture=new yn(s.x,s.y,ji)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=sn,this.type===Jr?(H.map.depthTexture.compareFunction=V?vh:gh,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let $=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,S);let he=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Se=0;Se<$;Se++){let He=H.getCamera(Se);if(q.isPointLight){let K=H.camera,ue=H.matrix,Te=q.distance||K.far;Te!==K.far&&(K.far=Te,K.updateProjectionMatrix()),oa.setFromMatrixPosition(q.matrixWorld),K.position.copy(oa),Lh.copy(K.position),Lh.add(Vx[Se]),K.up.copy(Wx[Se]),K.lookAt(Lh),K.updateMatrixWorld(),ue.makeTranslation(-oa.x,-oa.y,-oa.z),od.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(od,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(H.map),n.clear());let K=H.getViewport(Se);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),I.viewport(a)}i=H.getFrustum(Se),y(x,S,He,q,he,this.type)}H.isPointLightShadow!==!0&&this.type===Ws&&b(H,S),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(R,A,C)};function b(M,x){let S=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ot(s.x,s.y,{format:Bn,type:ui}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,S,d,v,null)}function _(M,x,S,R){let A=null,C=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)A=C;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=A.uuid,L=x.uuid,O=c[I];O===void 0&&(O={},c[I]=O);let k=O[L];k===void 0&&(k=A.clone(),O[L]=k,x.addEventListener("dispose",E)),A=k}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Ws?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=n.properties.get(A);I.light=S}return A}function y(M,x,S,R,A,C){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Ws)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let O=e.update(M),k=M.material;if(Array.isArray(k)){let q=O.groups;for(let H=0,Z=q.length;H<Z;H++){let V=q[H],$=k[V.materialIndex];if($&&$.visible){let he=_(M,$,R,C);M.onBeforeShadow(n,M,x,S,O,he,V),n.renderBufferDirect(S,null,O,he,M,V),M.onAfterShadow(n,M,x,S,O,he,V)}}}else if(k.visible){let q=_(M,k,R,C);M.onBeforeShadow(n,M,x,S,O,q,null),n.renderBufferDirect(S,null,O,q,M,null),M.onAfterShadow(n,M,x,S,O,q,null)}}let L=M.children;for(let O=0,k=L.length;O<k;O++)y(L[O],x,S,R,A,C)}function E(M){M.target.removeEventListener("dispose",E);for(let S in c){let R=c[S],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Xx(n,e){function t(){let F=!1,X=new mt,te=null,se=new mt(0,0,0,0);return{setMask:function(be){te!==be&&!F&&(n.colorMask(be,be,be,be),te=be)},setLocked:function(be){F=be},setClear:function(be,ye,Ke,ie,it){it===!0&&(be*=ie,ye*=ie,Ke*=ie),X.set(be,ye,Ke,ie),se.equals(X)===!1&&(n.clearColor(be,ye,Ke,ie),se.copy(X))},reset:function(){F=!1,te=null,se.set(-1,0,0,0)}}}function i(){let F=!1,X=!1,te=null,se=null,be=null;return{setReversed:function(ye){if(X!==ye){let Ke=e.get("EXT_clip_control");ye?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),X=ye;let ie=be;be=null,this.setClear(ie)}},getReversed:function(){return X},setTest:function(ye){ye?ve(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(ye){te!==ye&&!F&&(n.depthMask(ye),te=ye)},setFunc:function(ye){if(X&&(ye=Lf[ye]),se!==ye){switch(ye){case fo:n.depthFunc(n.NEVER);break;case po:n.depthFunc(n.ALWAYS);break;case mo:n.depthFunc(n.LESS);break;case Ps:n.depthFunc(n.LEQUAL);break;case go:n.depthFunc(n.EQUAL);break;case vo:n.depthFunc(n.GEQUAL);break;case xo:n.depthFunc(n.GREATER);break;case bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=ye}},setLocked:function(ye){F=ye},setClear:function(ye){be!==ye&&(be=ye,X&&(ye=1-ye),n.clearDepth(ye))},reset:function(){F=!1,te=null,se=null,be=null,X=!1}}}function s(){let F=!1,X=null,te=null,se=null,be=null,ye=null,Ke=null,ie=null,it=null;return{setTest:function(De){F||(De?ve(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(De){X!==De&&!F&&(n.stencilMask(De),X=De)},setFunc:function(De,_e,nt){(te!==De||se!==_e||be!==nt)&&(n.stencilFunc(De,_e,nt),te=De,se=_e,be=nt)},setOp:function(De,_e,nt){(ye!==De||Ke!==_e||ie!==nt)&&(n.stencilOp(De,_e,nt),ye=De,Ke=_e,ie=nt)},setLocked:function(De){F=De},setClear:function(De){it!==De&&(n.clearStencil(De),it=De)},reset:function(){F=!1,X=null,te=null,se=null,be=null,ye=null,Ke=null,ie=null,it=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],v=null,p=!1,m=null,b=null,_=null,y=null,E=null,M=null,x=null,S=new Ge(0,0,0),R=0,A=!1,C=null,I=null,L=null,O=null,k=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Z>=2);let $=null,he={},Se=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),K=new mt().fromArray(Se),ue=new mt().fromArray(He);function Te(F,X,te,se){let be=new Uint8Array(4),ye=n.createTexture();n.bindTexture(F,ye),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<te;Ke++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(X+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return ye}let Ne={};Ne[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),Ne[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ne[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(Ps),xe(!1),$e(Yc),ve(n.CULL_FACE),re(as);function ve(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Oe(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Et(F,X){return F===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===X&&f[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),f[n.DRAW_FRAMEBUFFER]=X,f[n.READ_FRAMEBUFFER]=X,!0):f[F]===X?!1:(n.bindFramebuffer(F,X),f[F]=X,!0)}function ke(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),f[F]||null}function et(F,X){let te=g,se=!1;if(F){te=d.get(X),te===void 0&&(te=[],d.set(X,te));let be=F.textures;if(te.length!==be.length||te[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Ke=be.length;ye<Ke;ye++)te[ye]=n.COLOR_ATTACHMENT0+ye;te.length=be.length,se=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,se=!0);se&&n.drawBuffers(te)}function ht(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let Q={[os]:n.FUNC_ADD,[Qu]:n.FUNC_SUBTRACT,[ef]:n.FUNC_REVERSE_SUBTRACT};Q[tf]=n.MIN,Q[nf]=n.MAX;let fe={[sf]:n.ZERO,[Ks]:n.ONE,[rf]:n.SRC_COLOR,[$c]:n.SRC_ALPHA,[uf]:n.SRC_ALPHA_SATURATE,[cf]:n.DST_COLOR,[of]:n.DST_ALPHA,[af]:n.ONE_MINUS_SRC_COLOR,[ls]:n.ONE_MINUS_SRC_ALPHA,[hf]:n.ONE_MINUS_DST_COLOR,[lf]:n.ONE_MINUS_DST_ALPHA,[ff]:n.CONSTANT_COLOR,[df]:n.ONE_MINUS_CONSTANT_COLOR,[pf]:n.CONSTANT_ALPHA,[mf]:n.ONE_MINUS_CONSTANT_ALPHA};function re(F,X,te,se,be,ye,Ke,ie,it,De){if(F===as){p===!0&&(Oe(n.BLEND),p=!1);return}if(p===!1&&(ve(n.BLEND),p=!0),F!==Xs){if(F!==m||De!==A){if((b!==os||E!==os)&&(n.blendEquation(n.FUNC_ADD),b=os,E=os),De)switch(F){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xt:n.blendFunc(n.ONE,n.ONE);break;case Jc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",F);break}else switch(F){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xt:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jc:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",F);break}_=null,y=null,M=null,x=null,S.set(0,0,0),R=0,m=F,A=De}return}be=be||X,ye=ye||te,Ke=Ke||se,(X!==b||be!==E)&&(n.blendEquationSeparate(Q[X],Q[be]),b=X,E=be),(te!==_||se!==y||ye!==M||Ke!==x)&&(n.blendFuncSeparate(fe[te],fe[se],fe[ye],fe[Ke]),_=te,y=se,M=ye,x=Ke),(ie.equals(S)===!1||it!==R)&&(n.blendColor(ie.r,ie.g,ie.b,it),S.copy(ie),R=it),m=F,A=!1}function Ae(F,X){F.side===Ct?Oe(n.CULL_FACE):ve(n.CULL_FACE);let te=F.side===Zt;X&&(te=!te),xe(te),F.blending===qs&&F.transparent===!1?re(as):re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let se=F.stencilWrite;o.setTest(se),se&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ot(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(F){C!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),C=F)}function $e(F){F!==Ju?(ve(n.CULL_FACE),F!==I&&(F===Yc?n.cullFace(n.BACK):F===Zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),I=F}function Ue(F){F!==L&&(H&&n.lineWidth(F),L=F)}function ot(F,X,te){F?(ve(n.POLYGON_OFFSET_FILL),(O!==X||k!==te)&&(O=X,k=te,a.getReversed()&&(X=-X,te=-te),n.polygonOffset(X,te))):Oe(n.POLYGON_OFFSET_FILL)}function ut(F){F?ve(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function xt(F){F===void 0&&(F=n.TEXTURE0+q-1),$!==F&&(n.activeTexture(F),$=F)}function U(F,X,te){te===void 0&&($===null?te=n.TEXTURE0+q-1:te=$);let se=he[te];se===void 0&&(se={type:void 0,texture:void 0},he[te]=se),(se.type!==F||se.texture!==X)&&($!==te&&(n.activeTexture(te),$=te),n.bindTexture(F,X||Ne[F]),se.type=F,se.texture=X)}function zt(){let F=he[$];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function lt(){try{n.compressedTexImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function le(){try{n.texSubImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function kt(){try{n.texSubImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function We(){try{n.compressedTexSubImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function P(){try{n.texStorage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function w(){try{n.texStorage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function B(){try{n.texImage2D(...arguments)}catch(F){qe("WebGLState:",F)}}function ee(){try{n.texImage3D(...arguments)}catch(F){qe("WebGLState:",F)}}function J(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function ce(F,X){u[F]!==X&&(n.pixelStorei(F,X),u[F]=X)}function pe(F){K.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function j(F){ue.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ue.copy(F))}function Y(F,X){let te=c.get(X);te===void 0&&(te=new WeakMap,c.set(X,te));let se=te.get(F);se===void 0&&(se=n.getUniformBlockIndex(X,F.name),n.uniformBlockBinding(X,se,se),te.set(F,se))}function de(F,X,te){let be=c.get(X).get(F);l[be]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,be,te),l[be]=te)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,he={},f={},l={},d=new WeakMap,g=[],v=null,p=!1,m=null,b=null,_=null,y=null,E=null,M=null,x=null,S=new Ge(0,0,0),R=0,A=!1,C=null,I=null,L=null,O=null,k=null,K.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Oe,bindFramebuffer:Et,getBoundFramebuffer:ke,drawBuffers:et,useProgram:ht,setBlending:re,setMaterial:Ae,setFlipSided:xe,setCullFace:$e,setLineWidth:Ue,setPolygonOffset:ot,setScissorTest:ut,activeTexture:xt,bindTexture:U,unbindTexture:zt,compressedTexImage2D:lt,compressedTexImage3D:Tt,texImage2D:B,texImage3D:ee,pixelStorei:ce,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:de,texStorage2D:P,texStorage3D:w,texSubImage2D:le,texSubImage3D:kt,compressedTexSubImage2D:We,compressedTexSubImage3D:Ye,scissor:pe,viewport:j,reset:Re}}function Kx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(P=>g.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return p?new OffscreenCanvas(P,w):yr("canvas")}function b(P,w,B){let ee=1,J=Ye(P);if((J.width>B||J.height>B)&&(ee=B/Math.max(J.width,J.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ce=Math.floor(ee*J.width),pe=Math.floor(ee*J.height);f===void 0&&(f=m(ce,pe));let j=w?m(ce,pe):f;return j.width=ce,j.height=pe,j.getContext("2d").drawImage(P,0,0,ce,pe),ze("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ce+"x"+pe+")."),j}else return"data"in P&&ze("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function _(P){return P.type===Mi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,w,B,ee,J,ce=!1){if(P!==null){if(n[P]!==void 0)return n[P];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pe;ee&&(pe=e.get("EXT_texture_norm16"),pe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===n.RED&&(B===n.FLOAT&&(j=n.R32F),B===n.HALF_FLOAT&&(j=n.R16F),B===n.UNSIGNED_BYTE&&(j=n.R8),B===n.UNSIGNED_SHORT&&pe&&(j=pe.R16_EXT),B===n.SHORT&&pe&&(j=pe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.R8UI),B===n.UNSIGNED_SHORT&&(j=n.R16UI),B===n.UNSIGNED_INT&&(j=n.R32UI),B===n.BYTE&&(j=n.R8I),B===n.SHORT&&(j=n.R16I),B===n.INT&&(j=n.R32I)),w===n.RG&&(B===n.FLOAT&&(j=n.RG32F),B===n.HALF_FLOAT&&(j=n.RG16F),B===n.UNSIGNED_BYTE&&(j=n.RG8),B===n.UNSIGNED_SHORT&&pe&&(j=pe.RG16_EXT),B===n.SHORT&&pe&&(j=pe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RG8UI),B===n.UNSIGNED_SHORT&&(j=n.RG16UI),B===n.UNSIGNED_INT&&(j=n.RG32UI),B===n.BYTE&&(j=n.RG8I),B===n.SHORT&&(j=n.RG16I),B===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGB8UI),B===n.UNSIGNED_SHORT&&(j=n.RGB16UI),B===n.UNSIGNED_INT&&(j=n.RGB32UI),B===n.BYTE&&(j=n.RGB8I),B===n.SHORT&&(j=n.RGB16I),B===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),B===n.UNSIGNED_INT&&(j=n.RGBA32UI),B===n.BYTE&&(j=n.RGBA8I),B===n.SHORT&&(j=n.RGBA16I),B===n.INT&&(j=n.RGBA32I)),w===n.RGB&&(B===n.UNSIGNED_SHORT&&pe&&(j=pe.RGB16_EXT),B===n.SHORT&&pe&&(j=pe.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),w===n.RGBA){let Y=ce?xr:dt.getTransfer(J);B===n.FLOAT&&(j=n.RGBA32F),B===n.HALF_FLOAT&&(j=n.RGBA16F),B===n.UNSIGNED_BYTE&&(j=Y===St?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&pe&&(j=pe.RGBA16_EXT),B===n.SHORT&&pe&&(j=pe.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(P,w){let B;return P?w===null||w===ji||w===cs?B=n.DEPTH24_STENCIL8:w===Mi?B=n.DEPTH32F_STENCIL8:w===js&&(B=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ji||w===cs?B=n.DEPTH_COMPONENT24:w===Mi?B=n.DEPTH_COMPONENT32F:w===js&&(B=n.DEPTH_COMPONENT16),B}function S(P,w){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==Nt&&P.minFilter!==Ut?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function R(P){let w=new WeakRef(P);i.get(P).__ref=w,g.add(w),v.register(P,w,w)}function A(P){let w=i.get(P).__ref;w!==void 0&&(g.delete(w),v.unregister(w))}function C(P){L(P.target)}function I(P){O(P.target)}function L(P){P.removeEventListener("dispose",C),A(P),q(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function O(P){P.removeEventListener("dispose",I),A(P),Z(P)}function k(){for(let P of g){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):L(w))}g.clear(),u.clear()}function q(P){let w=i.get(P);if(w.__webglInit===void 0)return;let B=P.source,ee=d.get(B);if(ee){let J=ee[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&H(P),Object.keys(ee).length===0&&d.delete(B)}i.remove(P)}function H(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let B=P.source,ee=d.get(B);delete ee[w.__cacheKey],a.memory.textures--}function Z(P){let w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let B=P.depthTexture;if(B&&B.renderTarget===P&&L(B),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let ce=0;ce<w.__webglFramebuffer[J].length;ce++)n.deleteFramebuffer(w.__webglFramebuffer[J][ce]);else n.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)n.deleteFramebuffer(w.__webglFramebuffer[J]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ee=P.textures;for(let J=0,ce=ee.length;J<ce;J++){let pe=i.get(ee[J]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(ee[J])}i.remove(P)}let V=0;function $(){V=0}function he(){return V}function Se(P){V=P}function He(){let P=V;return P>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function K(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function ue(P,w){let B=i.get(P);if(P.isVideoTexture&&kt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){let ee=P.image;if(ee===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{re(B,P,w);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+w)}function Te(P,w){let B=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){re(B,P,w);return}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+w)}function Ne(P,w){let B=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){re(B,P,w);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+w)}function ve(P,w){let B=i.get(P);if(P.version>0&&B.__version!==P.version){Ae(B,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+w)}let Oe={[vi]:n.REPEAT,[tn]:n.CLAMP_TO_EDGE,[yo]:n.MIRRORED_REPEAT},Et={[Nt]:n.NEAREST,[Zo]:n.NEAREST_MIPMAP_NEAREST,[lh]:n.NEAREST_MIPMAP_LINEAR,[Ut]:n.LINEAR,[bf]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},ke={[Sf]:n.NEVER,[xh]:n.ALWAYS,[wf]:n.LESS,[gh]:n.LEQUAL,[Ef]:n.EQUAL,[vh]:n.GEQUAL,[Tf]:n.GREATER,[Af]:n.NOTEQUAL};function et(P,w){let B=w.magFilter,ee=w.minFilter;if(w.type===Mi&&w.format!==sn&&w.format!==on&&e.has("OES_texture_float_linear")===!1&&((B!==Nt||ee!==Nt&&ee!==Zo)&&nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Nt,ee=ee!==Nt&&ee!==Ut&&w.mipmaps.length>0?Zo:Nt),n.texParameteri(P,n.TEXTURE_WRAP_S,Oe[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Oe[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Oe[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Et[B]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Et[ee]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ke[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nt||w.minFilter!==lh&&w.minFilter!==Ni||w.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ht(P,w){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",C),R(w));let ee=w.source,J=d.get(ee);J===void 0&&(J={},d.set(ee,J));let ce=K(w);if(ce!==P.__cacheKey){J[ce]===void 0&&(J[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[ce].usedTimes++;let pe=J[P.__cacheKey];pe!==void 0&&(J[P.__cacheKey].usedTimes--,pe.usedTimes===0&&H(w)),P.__cacheKey=ce,P.__webglTexture=J[ce].texture}return B}function Q(P,w,B){return Math.floor(Math.floor(P/B)/w)}function fe(P,w,B,ee){let ce=P.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,B,ee,w.data);else{ce.sort((Re,F)=>Re.start-F.start);let pe=0;for(let Re=1;Re<ce.length;Re++){let F=ce[pe],X=ce[Re],te=F.start+F.count,se=Q(X.start,w.width,4),be=Q(F.start,w.width,4);X.start<=te+1&&se===be&&Q(X.start+X.count-1,w.width,4)===se?F.count=Math.max(F.count,X.start+X.count-F.start):(++pe,ce[pe]=X)}ce.length=pe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Re=0,F=ce.length;Re<F;Re++){let X=ce[Re],te=Math.floor(X.start/4),se=Math.ceil(X.count/4),be=te%w.width,ye=Math.floor(te/w.width),Ke=se,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,be),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(n.TEXTURE_2D,0,be,ye,Ke,ie,B,ee,w.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function re(P,w,B){let ee=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=n.TEXTURE_3D);let J=ht(P,w),ce=w.source;t.bindTexture(ee,P.__webglTexture,n.TEXTURE0+B);let pe=i.get(ce);if(ce.version!==pe.__version||J===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ie=dt.getPrimaries(dt.workingColorSpace),it=w.colorSpace===Si?null:dt.getPrimaries(w.colorSpace),De=w.colorSpace===Si||ie===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let Y=b(w.image,!1,s.maxTextureSize);Y=We(w,Y);let de=r.convert(w.format,w.colorSpace),Re=r.convert(w.type),F=M(w.internalFormat,de,Re,w.normalized,w.colorSpace,w.isVideoTexture);et(ee,w);let X,te=w.mipmaps,se=w.isVideoTexture!==!0,be=pe.__version===void 0||J===!0,ye=ce.dataReady,Ke=S(w,Y);if(w.isDepthTexture)F=x(w.format===on,w.type),be&&(se?t.texStorage2D(n.TEXTURE_2D,1,F,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,F,Y.width,Y.height,0,de,Re,null));else if(w.isDataTexture)if(te.length>0){se&&be&&t.texStorage2D(n.TEXTURE_2D,Ke,F,te[0].width,te[0].height);for(let ie=0,it=te.length;ie<it;ie++)X=te[ie],se?ye&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,X.width,X.height,de,Re,X.data):t.texImage2D(n.TEXTURE_2D,ie,F,X.width,X.height,0,de,Re,X.data);w.generateMipmaps=!1}else se?(be&&t.texStorage2D(n.TEXTURE_2D,Ke,F,Y.width,Y.height),ye&&fe(w,Y,de,Re)):t.texImage2D(n.TEXTURE_2D,0,F,Y.width,Y.height,0,de,Re,Y.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){se&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,F,te[0].width,te[0].height,Y.depth);for(let ie=0,it=te.length;ie<it;ie++)if(X=te[ie],w.format!==Ui)if(de!==null)if(se){if(ye)if(w.layerUpdates.size>0){let De=Eh(X.width,X.height,w.format,w.type);for(let _e of w.layerUpdates){let nt=X.data.subarray(_e*De/X.data.BYTES_PER_ELEMENT,(_e+1)*De/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,_e,X.width,X.height,1,de,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,Y.depth,de,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,F,X.width,X.height,Y.depth,0,X.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,Y.depth,de,Re,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,F,X.width,X.height,Y.depth,0,de,Re,X.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{se&&be&&t.texStorage2D(n.TEXTURE_2D,Ke,F,te[0].width,te[0].height);for(let ie=0,it=te.length;ie<it;ie++)X=te[ie],w.format!==Ui?de!==null?se?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,X.width,X.height,de,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,F,X.width,X.height,0,X.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ye&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,X.width,X.height,de,Re,X.data):t.texImage2D(n.TEXTURE_2D,ie,F,X.width,X.height,0,de,Re,X.data)}else if(w.isDataArrayTexture)if(se){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,F,Y.width,Y.height,Y.depth),ye)if(w.layerUpdates.size>0){let ie=Eh(Y.width,Y.height,w.format,w.type);for(let it of w.layerUpdates){let De=Y.data.subarray(it*ie/Y.data.BYTES_PER_ELEMENT,(it+1)*ie/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,Y.width,Y.height,1,de,Re,De)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,de,Re,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,Y.width,Y.height,Y.depth,0,de,Re,Y.data);else if(w.isData3DTexture)se?(be&&t.texStorage3D(n.TEXTURE_3D,Ke,F,Y.width,Y.height,Y.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,de,Re,Y.data)):t.texImage3D(n.TEXTURE_3D,0,F,Y.width,Y.height,Y.depth,0,de,Re,Y.data);else if(w.isFramebufferTexture){if(be)if(se)t.texStorage2D(n.TEXTURE_2D,Ke,F,Y.width,Y.height);else{let ie=Y.width,it=Y.height;for(let De=0;De<Ke;De++)t.texImage2D(n.TEXTURE_2D,De,F,ie,it,0,de,Re,null),ie>>=1,it>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ie=n.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==ie){ie.appendChild(Y),u.add(w),ie.onpaint=nt=>{let Ht=nt.changedElements;for(let zi of u)Ht.includes(zi.image)&&(zi.needsUpdate=!0)},ie.requestPaint();return}let it;try{it=ie.getElementImageDefaultSize(Y)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ie.requestPaint();return}let De=Math.ceil(it.width),_e=Math.ceil(it.height);if(De===0||_e===0)return;(be||P.__width!==De||P.__height!==_e)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,De,_e,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=De,P.__height=_e),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:De,height:_e}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(se&&be){let ie=Ye(te[0]);t.texStorage2D(n.TEXTURE_2D,Ke,F,ie.width,ie.height)}for(let ie=0,it=te.length;ie<it;ie++)X=te[ie],se?ye&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,de,Re,X):t.texImage2D(n.TEXTURE_2D,ie,F,de,Re,X);w.generateMipmaps=!1}else if(se){if(be){let ie=Ye(Y);t.texStorage2D(n.TEXTURE_2D,Ke,F,ie.width,ie.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Re,Y)}else t.texImage2D(n.TEXTURE_2D,0,F,de,Re,Y);_(w)&&w.mipmapsAutoUpdate===!0&&y(ee),pe.__version=ce.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ae(P,w,B){if(w.image.length!==6)return;let ee=ht(P,w),J=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+B);let ce=i.get(J);if(J.version!==ce.__version||ee===!0){t.activeTexture(n.TEXTURE0+B);let pe=dt.getPrimaries(dt.workingColorSpace),j=w.colorSpace===Si?null:dt.getPrimaries(w.colorSpace),Y=w.colorSpace===Si||pe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let de=w.isCompressedTexture||w.image[0].isCompressedTexture,Re=w.image[0]&&w.image[0].isDataTexture,F=[];for(let _e=0;_e<6;_e++)!de&&!Re?F[_e]=b(w.image[_e],!0,s.maxCubemapSize):F[_e]=Re?w.image[_e].image:w.image[_e],F[_e]=We(w,F[_e]);let X=F[0],te=r.convert(w.format,w.colorSpace),se=r.convert(w.type),be=M(w.internalFormat,te,se,w.normalized,w.colorSpace),ye=w.isVideoTexture!==!0,Ke=ce.__version===void 0||ee===!0,ie=J.dataReady,it=S(w,X);et(n.TEXTURE_CUBE_MAP,w);let De;if(w.isDepthTexture){if(be=x(w.format===on,w.type),Ke)if(ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,be,X.width,X.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,be,X.width,X.height,0,te,se,null)}else if(de){ye&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,it,be,X.width,X.height);for(let _e=0;_e<6;_e++){De=F[_e].mipmaps;for(let nt=0;nt<De.length;nt++){let Ht=De[nt];w.format!==Ui?te!==null?ye?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,0,0,Ht.width,Ht.height,te,Ht.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,be,Ht.width,Ht.height,0,Ht.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,0,0,Ht.width,Ht.height,te,se,Ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,be,Ht.width,Ht.height,0,te,se,Ht.data)}}}else{if(De=w.mipmaps,ye&&Ke){De.length>0&&it++;let _e=Ye(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,it,be,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Re){ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,F[_e].width,F[_e].height,te,se,F[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,be,F[_e].width,F[_e].height,0,te,se,F[_e].data);for(let nt=0;nt<De.length;nt++){let zi=De[nt].image[_e].image;ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,0,0,zi.width,zi.height,te,se,zi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,be,zi.width,zi.height,0,te,se,zi.data)}}else{ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te,se,F[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,be,te,se,F[_e]);for(let nt=0;nt<De.length;nt++){let Ht=De[nt];ye?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,0,0,te,se,Ht.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,be,te,se,Ht.image[_e])}}}_(w)&&w.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ce.__version=J.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function xe(P,w,B,ee,J,ce){let pe=r.convert(B.format,B.colorSpace),j=r.convert(B.type),Y=M(B.internalFormat,pe,j,B.normalized,B.colorSpace),de=i.get(w),Re=i.get(B);if(Re.__renderTarget=w,!de.__hasExternalTextures){let F=Math.max(1,w.width>>ce),X=Math.max(1,w.height>>ce);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,ce,Y,F,X,w.depth,0,pe,j,null):t.texImage2D(J,ce,Y,F,X,0,pe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),le(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,J,Re.__webglTexture,0,Tt(w)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,J,Re.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(P,w,B){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let ee=w.depthTexture,J=ee&&ee.isDepthTexture?ee.type:null,ce=x(w.stencilBuffer,J),pe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(w),ce,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(w),ce,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ce,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,P)}else{let ee=w.textures;for(let J=0;J<ee.length;J++){let ce=ee[J],pe=r.convert(ce.format,ce.colorSpace),j=r.convert(ce.type),Y=M(ce.internalFormat,pe,j,ce.normalized,ce.colorSpace);le(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(w),Y,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(w),Y,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Y,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(P,w,B){let ee=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(w.depthTexture);J.__renderTarget=w;let ce=ee?w.depthTexture.image[0]:w.depthTexture.image;(!J.__webglTexture||ce.width!==w.width||ce.height!==w.height)&&(ce.width=w.width,ce.height=w.height,w.depthTexture.needsUpdate=!0),ee?ve(w.depthTexture,0):ue(w.depthTexture,0);let pe=J.__webglTexture,j=Tt(w),Y=ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,de=w.depthTexture.format===on?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===sn)le(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,Y,pe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,de,Y,pe,0);else if(w.depthTexture.format===on)le(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,Y,pe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,de,Y,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(P){let w=i.get(P),B=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ee=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",J)};ee.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=ee}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(B)for(let ee=0;ee<6;ee++)Ue(w.__webglFramebuffer[ee],P,ee);else P.texture.mipmaps.length>0?Ue(w.__webglFramebuffer[0],P,0):Ue(w.__webglFramebuffer,P,0);else if(B){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=n.createRenderbuffer(),$e(w.__webglDepthbuffer[ee],P,!1);else{let J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ce)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),$e(w.__webglDepthbuffer,P,!1);else{let J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(P,w,B){let ee=i.get(P);w!==void 0&&xe(ee.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ot(P)}function xt(P){let w=P.texture,B=i.get(P),ee=i.get(w);P.addEventListener("dispose",I),R(P);let J=P.textures,ce=P.isWebGLCubeRenderTarget===!0,pe=J.length>1;if(pe||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=w.version,a.memory.textures++),ce){B.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){B.__webglFramebuffer[j]=[];for(let Y=0;Y<w.mipmaps.length;Y++)B.__webglFramebuffer[j][Y]=n.createFramebuffer()}else B.__webglFramebuffer[j]=n.createFramebuffer()}else{if(w.mipmaps.length>0){B.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)B.__webglFramebuffer[j]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(pe)for(let j=0,Y=J.length;j<Y;j++){let de=i.get(J[j]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&le(P)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let j=0;j<J.length;j++){let Y=J[j];B.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let de=r.convert(Y.format,Y.colorSpace),Re=r.convert(Y.type),F=M(Y.internalFormat,de,Re,Y.normalized,Y.colorSpace,P.isXRRenderTarget===!0),X=Tt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,F,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,B.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(B.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),et(n.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)xe(B.__webglFramebuffer[j][Y],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Y);else xe(B.__webglFramebuffer[j],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);_(w)?y(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let j=0,Y=J.length;j<Y;j++){let de=J[j],Re=i.get(de),F=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Re.__webglTexture),et(F,de),xe(B.__webglFramebuffer,P,de,n.COLOR_ATTACHMENT0+j,F,0),_(de)&&y(F)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,ee.__webglTexture),et(j,w),w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)xe(B.__webglFramebuffer[Y],P,w,n.COLOR_ATTACHMENT0,j,Y);else xe(B.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,j,0);_(w)?y(j):w.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ot(P)}function U(P){let w=P.textures;for(let B=0,ee=w.length;B<ee;B++){let J=w[B];if(_(J)&&J.mipmapsAutoUpdate===!0){let ce=E(P),pe=i.get(J).__webglTexture;t.bindTexture(ce,pe),y(ce),t.unbindTexture()}}}let zt=[];function lt(P){if(P.samples>0){if(le(P)===!1){let w=P.textures,B=P.width,ee=P.height,J=n.COLOR_BUFFER_BIT,ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(P),j=w.length>1;if(j)for(let de=0;de<w.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<w.length;de++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let Re=i.get(w[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,B,ee,0,0,B,ee,J,n.NEAREST),l===!0&&(zt.length=0,zt.push(n.COLOR_ATTACHMENT0+de),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&zt.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let de=0;de<w.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let Re=i.get(w[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Tt(P){return Math.min(s.maxSamples,P.samples)}function le(P){let w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function kt(P){let w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function We(P,w){let B=P.colorSpace,ee=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==es&&B!==Si&&(dt.getTransfer(B)===St?(ee!==Ui||J!==hi)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",B)),w}function Ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=$,this.getTextureUnits=he,this.setTextureUnits=Se,this.setTexture2D=ue,this.setTexture2DArray=Te,this.setTexture3D=Ne,this.setTextureCube=ve,this.rebindTextures=ut,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=le,this.dispose=k}function jx(n,e){function t(i,s=Si){let r,a=dt.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===Qo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===el)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ch)return n.BYTE;if(i===hh)return n.SHORT;if(i===js)return n.UNSIGNED_SHORT;if(i===$o)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===ui)return n.HALF_FLOAT;if(i===dh)return n.ALPHA;if(i===ph)return n.RGB;if(i===Ui)return n.RGBA;if(i===sn)return n.DEPTH_COMPONENT;if(i===on)return n.DEPTH_STENCIL;if(i===Qr)return n.RED;if(i===tl)return n.RED_INTEGER;if(i===Bn)return n.RG;if(i===il)return n.RG_INTEGER;if(i===nl)return n.RGBA_INTEGER;if(i===ea||i===ta||i===ia||i===na)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===rl||i===al||i===ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===cl||i===hl||i===ul||i===fl||i===sa||i===dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ll||i===cl)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ul)return r.COMPRESSED_R11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sa)return r.COMPRESSED_RG11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pl||i===ml||i===gl||i===vl||i===xl||i===bl||i===yl||i===_l||i===Ml||i===Sl||i===wl||i===El||i===Tl||i===Al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===El)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Al)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Cl||i===Pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Rl)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Ll||i===ra||i===Dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ve({vertexShader:Yx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ae(new Vt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends rn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",p=new zh,m={},b=t.getContextAttributes(),_=null,y=null,E=[],M=[],x=new ne,S=null,R=null,A=new $t;A.viewport=new mt;let C=new $t;C.viewport=new mt;let I=[A,C],L=new Yo,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ue=E[K];return ue===void 0&&(ue=new Fs,E[K]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(K){let ue=E[K];return ue===void 0&&(ue=new Fs,E[K]=ue),ue.getGripSpace()},this.getHand=function(K){let ue=E[K];return ue===void 0&&(ue=new Fs,E[K]=ue),ue.getHandSpace()};function q(K){let ue=M.indexOf(K.inputSource);if(ue===-1)return;let Te=E[ue];Te!==void 0&&(Te.update(K.inputSource,K.frame,c||a),Te.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<E.length;K++){let ue=M[K];ue!==null&&(M[K]=null,E[K].disconnect(ue))}O=null,k=null,p.reset();for(let K in m)delete m[K];if(e.setRenderTarget(_),d=null,f=null,u=null,s=null,y=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ne=null,ve=null;b.depth&&(ve=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=b.stencil?on:sn,Ne=b.stencil?cs:ji);let Oe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ot(f.textureWidth,f.textureHeight,{format:Ui,type:hi,depthTexture:new yn(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ot(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(K){for(let ue=0;ue<K.removed.length;ue++){let Te=K.removed[ue],Ne=M.indexOf(Te);Ne>=0&&(M[Ne]=null,E[Ne].disconnect(Te))}for(let ue=0;ue<K.added.length;ue++){let Te=K.added[ue],Ne=M.indexOf(Te);if(Ne===-1){for(let Oe=0;Oe<E.length;Oe++)if(Oe>=M.length){M.push(Te),Ne=Oe;break}else if(M[Oe]===null){M[Oe]=Te,Ne=Oe;break}if(Ne===-1)break}let ve=E[Ne];ve&&ve.connect(Te)}}function V(K,ue){ue===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ue.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ue=K.near,Te=K.far;p.texture!==null&&(p.depthNear>0&&(ue=p.depthNear),p.depthFar>0&&(Te=p.depthFar)),L.near=C.near=A.near=ue,L.far=C.far=A.far=Te,(O!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,k=L.far),L.layers.mask=K.layers.mask|6,A.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Ne=K.parent,ve=L.cameras;V(L,Ne);for(let Oe=0;Oe<ve.length;Oe++)V(ve[Oe],Ne);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),$(K,L,Ne)};function $(K,ue,Te){Te===null?K.matrix.copy(ue.matrixWorld):(K.matrix.copy(Te.matrixWorld),K.matrix.invert(),K.matrix.multiply(ue.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ue.projectionMatrix),K.projectionMatrixInverse.copy(ue.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Mo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(K){return m[K]};let he=null;function Se(K,ue){if(h=ue.getViewerPose(c||a),g=ue,h!==null){let Te=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ne=!1;Te.length!==L.cameras.length&&(L.cameras.length=0,Ne=!0);for(let ke=0;ke<Te.length;ke++){let et=Te[ke],ht=null;if(d!==null)ht=d.getViewport(et);else{let fe=u.getViewSubImage(f,et);ht=fe.viewport,ke===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let Q=I[ke];Q===void 0&&(Q=new $t,Q.layers.enable(ke),Q.viewport=new mt,I[ke]=Q),Q.matrix.fromArray(et.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(et.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ht.x,ht.y,ht.width,ht.height),ke===0&&(L.matrix.copy(Q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ne===!0&&L.cameras.push(Q)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let ke=u.getDepthInformation(Te[0]);ke&&ke.isValid&&ke.texture&&p.init(ke,s.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let ke=0;ke<Te.length;ke++){let et=Te[ke].camera;if(et){let ht=m[et];ht||(ht=new Ir,m[et]=ht);let Q=u.getCameraImage(et);ht.sourceTexture=Q}}}}for(let Te=0;Te<E.length;Te++){let Ne=M[Te],ve=E[Te];Ne!==null&&ve!==void 0&&ve.update(Ne,ue,c||a)}he&&he(K,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),g=null}let He=new ld;He.setAnimationLoop(Se),this.setAnimationLoop=function(K){he=K},this.dispose=function(){}}},Zx=new tt,xd=new Je;xd.set(-1,0,0,0,1,0,0,0,1);function $x(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Mh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Zt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Zt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m),_=b.envMap,y=b.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,b){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qx(n,e,t,i){let s={},r={};function a(b,_){let y=_.program;i.uniformBlockBinding(b,y,s[b.id])}function o(b,_){let y=s[b.id];y===void 0&&(g(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",p));let E=_.program;i.updateUBOMapping(b,E);let M=e.render.frame;r[b.id]!==M&&(c(b),r[b.id]=M)}function l(b){let _=n.createBuffer(),y=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(b){let _=s[b.id],y=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,x=y.length;M<x;M++){let S=y[M];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],M,R,E);else h(S,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,_,y,E){if(f(b,_,y,E)===!0){let M=b.__offset,x=b.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let A=x[R],C=v(A,!0);u(A,b.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,b.__data)}}function u(b,_,y){typeof b=="number"||typeof b=="boolean"?_[y]=b:b.isMatrix3?(_[y]=b.elements[0],_[y+1]=b.elements[1],_[y+2]=b.elements[2],_[y+3]=0,_[y+4]=b.elements[3],_[y+5]=b.elements[4],_[y+6]=b.elements[5],_[y+7]=0,_[y+8]=b.elements[6],_[y+9]=b.elements[7],_[y+10]=b.elements[8],_[y+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-y),y):b.toArray(_,y)}function f(b,_,y,E){let M=b.value,x=_+"_"+y;if(Array.isArray(M)){E[x]===void 0&&(E[x]=[]);let S=E[x],R=!1;for(let A=0;A<M.length;A++)d(M[A],S,A)===!0&&(R=!0);return R}return d(M,E,x)}function d(b,_,y){if(_[y]===void 0)return typeof b=="number"||typeof b=="boolean"?_[y]=b:ArrayBuffer.isView(b)?_[y]=b.slice():_[y]=b.clone(),!0;{let E=_[y];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return _[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function g(b){let _=b.uniforms,y=0,E=16;for(let x=0,S=_.length;x<S;x++){let R=Array.isArray(_[x])?_[x]:[_[x]];for(let A=0,C=R.length;A<C;A++){let I=R[A],L=Array.isArray(I.value)?I.value:[I.value],O=Array.isArray(_[x])||Array.isArray(I.value),k=y;for(let H=0,Z=L.length;H<Z;H++){let V=L[H],$=v(V,O),he=y%E,Se=he%$.boundary,He=he+Se;y+=Se,He!==0&&E-He<$.storage&&(y+=E-He),H===0&&(k=y),y+=$.storage}let q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new q((y-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}let M=y%E;return M>0&&(y+=E-M),b.__size=y,b.__cache={},this}function v(b,_){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(b){let _=b.target;_.removeEventListener("dispose",p),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var eb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ln=null;function tb(){return ln===null&&(ln=new Tr(eb,16,16,Bn,ui),ln.name="DFG_LUT",ln.minFilter=Ut,ln.magFilter=Ut,ln.wrapS=tn,ln.wrapT=tn,ln.generateMipmaps=!1,ln.needsUpdate=!0),ln}var zl=class{constructor(e={}){let{canvas:t=Cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=d,p=new Set([nl,il,tl]),m=new Set([hi,ji,js,cs,Qo,el]),b=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,x=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,I=null,L=null,O=null,k=null;this._outputColorSpace=gi;let q=0,H=0,Z=null,V=-1,$=null,he=new mt,Se=new mt,He=null,K=new Ge(0),ue=0,Te=t.width,Ne=t.height,ve=1,Oe=null,Et=null,ke=new mt(0,0,Te,Ne),et=new mt(0,0,Te,Ne),ht=!1,Q=new is,fe=new Eo,re=!1,Ae=!1,xe=new tt,$e=new D,Ue=new mt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function xt(){return Z===null?ve:1}let U=i;function zt(T,N){return t.getContext(T,N)}let lt,Tt,le,kt,We,Ye,P,w,B,ee,J,ce,pe,j,Y,de,Re,F,X,te,se,be,ye;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",_e,!1),U===null){let N="webgl2";if(U=zt(N,T),U===null)throw zt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(T){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),qe("WebGLRenderer: "+T.message),T}function Ke(){lt=new fv(U),lt.init(),se=new jx(U,lt),Tt=new tv(U,lt,e,se),le=new Xx(U,lt),Tt.reversedDepthBuffer&&f&&le.buffers.depth.setReversed(!0),L=U.createFramebuffer(),O=U.createFramebuffer(),k=U.createFramebuffer(),kt=new mv(U),We=new Lx,Ye=new Kx(U,lt,le,We,Tt,se,kt),P=new uv(A),w=new pm(U),be=new Q0(U,w),B=new dv(U,w,kt,be),ee=new vv(U,B,w,be,kt),F=new gv(U,Tt,Ye),Y=new iv(We),J=new Ix(A,P,lt,Tt,be,Y),ce=new $x(A,We),pe=new Fx,j=new zx(lt),Re=new $0(A,P,le,ee,g,l),de=new qx(A,ee,Tt),ye=new Qx(U,kt,Tt,le),X=new ev(U,lt,kt),te=new pv(U,lt,kt),kt.programs=J.programs,A.capabilities=Tt,A.extensions=lt,A.properties=We,A.renderLists=pe,A.shadowMap=de,A.state=le,A.info=kt}v!==hi&&(R=new bv(v,t.width,t.height,o,s,r));let ie=new Hh(A,U);this.xr=ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(T){T===void 0||T===ve||(ve=T,this.setSize(Te,Ne,!1))},this.getSize=function(T){return T.set(Te,Ne)},this.setSize=function(T,N,W=!0){if(ie.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=T,Ne=N,t.width=Math.floor(T*ve),t.height=Math.floor(N*ve),W===!0&&(t.style.width=T+"px",t.style.height=N+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Te*ve,Ne*ve).floor()},this.setDrawingBufferSize=function(T,N,W){Te=T,Ne=N,ve=W,t.width=Math.floor(T*W),t.height=Math.floor(N*W),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(v===hi){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(he)},this.getViewport=function(T){return T.copy(ke)},this.setViewport=function(T,N,W,z){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,N,W,z),le.viewport(he.copy(ke).multiplyScalar(xt()).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,N,W,z){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,N,W,z),le.scissor(Se.copy(et).multiplyScalar(xt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(T){le.setScissorTest(ht=T)},this.setOpaqueSort=function(T){Oe=T},this.setTransparentSort=function(T){Et=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,W=!0){let z=0;if(T){let G=!1;if(Z!==null){let me=Z.texture.format;G=p.has(me)}if(G){let me=Z.texture.type,Ce=m.has(me),ge=Re.getClearColor(),we=Re.getClearAlpha(),Be=ge.r,je=ge.g,ft=ge.b;Ce?(b[0]=Be,b[1]=je,b[2]=ft,b[3]=we,U.clearBufferuiv(U.COLOR,0,b)):(_[0]=Be,_[1]=je,_[2]=ft,_[3]=we,U.clearBufferiv(U.COLOR,0,_))}else z|=U.COLOR_BUFFER_BIT}N&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),R!==null&&R.dispose(),Re.dispose(),pe.dispose(),j.dispose(),Ye.dispose(),We.dispose(),P.dispose(),ee.dispose(),B.dispose(),be.dispose(),ye.dispose(),J.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Qh),ie.removeEventListener("sessionend",eu),qn.stop()};function it(T){T.preventDefault(),bh("WebGLRenderer: Context Lost."),C=!0}function De(){bh("WebGLRenderer: Context Restored."),C=!1;let T=kt.autoReset,N=de.enabled,W=de.autoUpdate,z=de.needsUpdate,G=de.type;Ke(),kt.autoReset=T,de.enabled=N,de.autoUpdate=W,de.needsUpdate=z,de.type=G}function _e(T){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){let N=T.target;N.removeEventListener("dispose",nt),Ht(N)}function Ht(T){zi(T),We.remove(T)}function zi(T){let N=We.get(T).programs;N!==void 0&&(N.forEach(function(W){J.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,W,z,G,me){N===null&&(N=ot);let Ce=G.isMesh&&G.matrixWorld.determinantAffine()<0,ge=$d(T,N,W,z,G);le.setMaterial(z,Ce);let we=W.index,Be=1;if(z.wireframe===!0){if(we=B.getWireframeAttribute(W),we===void 0)return;Be=2}let je=W.drawRange,ft=W.attributes.position,Le=je.start*Be,ct=(je.start+je.count)*Be;me!==null&&(Le=Math.max(Le,me.start*Be),ct=Math.min(ct,(me.start+me.count)*Be)),we!==null?(Le=Math.max(Le,0),ct=Math.min(ct,we.count)):ft!=null&&(Le=Math.max(Le,0),ct=Math.min(ct,ft.count));let Bt=ct-Le;if(Bt<0||Bt===1/0)return;be.setup(G,z,ge,W,we);let Rt,At=X;if(we!==null&&(Rt=w.get(we),At=te,At.setIndex(Rt)),G.isMesh)z.wireframe===!0?(le.setLineWidth(z.wireframeLinewidth*xt()),At.setMode(U.LINES)):At.setMode(U.TRIANGLES);else if(G.isLine){let ni=z.linewidth;ni===void 0&&(ni=1),le.setLineWidth(ni*xt()),G.isLineSegments?At.setMode(U.LINES):G.isLineLoop?At.setMode(U.LINE_LOOP):At.setMode(U.LINE_STRIP)}else G.isPoints?At.setMode(U.POINTS):G.isSprite&&At.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))At.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ni=G._multiDrawStarts,Pe=G._multiDrawCounts,ci=G._multiDrawCount,yt=we?w.get(we).bytesPerElement:1,Xn=We.get(z).currentProgram.getUniforms();for(let si=0;si<ci;si++)Xn.setValue(U,"_gl_DrawID",si),At.render(ni[si]/yt,Pe[si])}else if(G.isInstancedMesh)At.renderInstances(Le,Bt,G.count);else if(W.isInstancedBufferGeometry){let ni=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pe=Math.min(W.instanceCount,ni);At.renderInstances(Le,Bt,Pe)}else At.render(Le,Bt)};function $h(T,N,W,z){I!==null&&T.isNodeMaterial&&I.setObject(z,T),re===!0&&Y.setState(T,W,!1),T.transparent===!0&&T.side===Ct&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,ar(T,N,z),T.side=_i,T.needsUpdate=!0,ar(T,N,z),T.side=Ct):ar(T,N,z)}this.compile=function(T,N,W=null){W===null&&(W=T),I!==null&&I.renderStart(T,N,W),M=j.get(W),M.init(N),S.push(M),W.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),T!==W&&T.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),Ae=this.localClippingEnabled,re=Y.init(this.clippingPlanes,Ae),re===!0&&Y.setGlobalState(this.clippingPlanes,N),I!==null&&de.render(M.state.shadowsArray,W,N);let z=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let me=G.material;if(me)if(Array.isArray(me))for(let Ce=0;Ce<me.length;Ce++){let ge=me[Ce];$h(ge,W,N,G),z.add(ge)}else $h(me,W,N,G),z.add(me)}),M=S.pop(),I!==null&&I.renderEnd(),z},this.compileAsync=function(T,N,W=null){let z=this.compile(T,N,W);return new Promise(G=>{function me(){if(z.forEach(function(Ce){let we=We.get(Ce).currentProgram;(we===void 0||we.isReady())&&z.delete(Ce)}),z.size===0){G(T);return}setTimeout(me,10)}lt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let oc=null;function Jd(T){oc&&oc(T)}function Qh(){qn.stop()}function eu(){qn.start()}let qn=new ld;qn.setAnimationLoop(Jd),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(T){oc=T,ie.setAnimationLoop(T),T===null?qn.stop():qn.start()},ie.addEventListener("sessionstart",Qh),ie.addEventListener("sessionend",eu),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(T,N);let W=ie.enabled===!0&&ie.isPresenting===!0,z=R!==null&&(Z===null||W)&&R.begin(A,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(N),N=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,N,Z),M=j.get(T,S.length),M.init(N),M.state.textureUnits=Ye.getTextureUnits(),S.push(M),xe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?fe.setFromArrayCamera(N):Q.setFromProjectionMatrix(xe,Ci,N.reversedDepth),Ae=this.localClippingEnabled,re=Y.init(this.clippingPlanes,Ae),E=pe.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ce=A.xr.getDepthSensingMesh();Ce!==null&&lc(Ce,N,-1/0,A.sortObjects)}lc(T,N,0,A.sortObjects),E.finish(),I!==null&&I.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(Oe,Et),ut=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ut&&Re.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),re===!0&&Y.beginShadows();let G=M.state.shadowsArray;if(de.render(G,T,N),re===!0&&Y.endShadows(),(z&&R.hasRenderPass())===!1){let Ce=E.opaque,ge=E.transmissive;if(M.setupLights(),N.isArrayCamera){let we=N.cameras;if(ge.length>0)for(let Be=0,je=we.length;Be<je;Be++){let ft=we[Be];iu(Ce,ge,T,ft)}ut&&Re.render(T);for(let Be=0,je=we.length;Be<je;Be++){let ft=we[Be];tu(E,T,ft,ft.viewport)}}else ge.length>0&&iu(Ce,ge,T,N),ut&&Re.render(T),tu(E,T,N)}Z!==null&&H===0&&(Ye.updateMultisampleRenderTarget(Z),Ye.updateRenderTargetMipmap(Z)),z&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,N),be.resetDefaultState(),V=-1,$=null,S.pop(),S.length>0?(M=S[S.length-1],Ye.setTextureUnits(M.state.textureUnits),re===!0&&Y.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,I!==null&&I.renderEnd()};function lc(T,N,W,z){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Ce=N.isArrayCamera?fe:Q;if(!T.frustumCulled||T.intersectsFrustum(Ce)){z&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xe);let ge=ee.update(T),we=T.material;we.visible&&E.push(T,ge,we,W,Ue.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Ce=N.isArrayCamera?fe:Q;if(!T.frustumCulled||T.intersectsFrustum(Ce)){let ge=ee.update(T),we=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ue.copy(ge.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(xe)),Array.isArray(we)){let Be=ge.groups;for(let je=0,ft=Be.length;je<ft;je++){let Le=Be[je],ct=we[Le.materialIndex];ct&&ct.visible&&E.push(T,ge,ct,W,Ue.z,Le,N)}}else we.visible&&E.push(T,ge,we,W,Ue.z,null,N)}}}let me=T.children;for(let Ce=0,ge=me.length;Ce<ge;Ce++)lc(me[Ce],N,W,z)}function tu(T,N,W,z){let{opaque:G,transmissive:me,transparent:Ce}=T;M.setupLightsView(W),re===!0&&Y.setGlobalState(A.clippingPlanes,W),z&&le.viewport(he.copy(z)),G.length>0&&Ta(G,N,W),me.length>0&&Ta(me,N,W),Ce.length>0&&Ta(Ce,N,W),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function iu(T,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Le=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new Ot(1,1,{generateMipmaps:!0,type:Le?ui:hi,minFilter:Ni,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let me=M.state.transmissionRenderTarget[z.id],Ce=z.viewport||he;me.setSize(Ce.z*A.transmissionResolutionScale,Ce.w*A.transmissionResolutionScale);let ge=A.getRenderTarget(),we=A.getActiveCubeFace(),Be=A.getActiveMipmapLevel();A.setRenderTarget(me),A.getClearColor(K),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),ut&&Re.render(W);let je=A.toneMapping;A.toneMapping=Fi;let ft=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),re===!0&&Y.setGlobalState(A.clippingPlanes,z),Ta(T,W,z),Ye.updateMultisampleRenderTarget(me),Ye.updateRenderTargetMipmap(me),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ct=0,Bt=N.length;ct<Bt;ct++){let Rt=N[ct],{object:At,geometry:ni,material:Pe,group:ci}=Rt;if(Pe.side===Ct&&At.layers.test(z.layers)){let yt=Pe.side;Pe.side=Zt,Pe.needsUpdate=!0,nu(At,W,z,ni,Pe,ci),Pe.side=yt,Pe.needsUpdate=!0,Le=!0}}Le===!0&&(Ye.updateMultisampleRenderTarget(me),Ye.updateRenderTargetMipmap(me))}A.setRenderTarget(ge,we,Be),A.setClearColor(K,ue),ft!==void 0&&(z.viewport=ft),A.toneMapping=je}function Ta(T,N,W){let z=N.isScene===!0?N.overrideMaterial:null;for(let G=0,me=T.length;G<me;G++){let Ce=T[G],{object:ge,geometry:we,group:Be}=Ce,je=Ce.material;je.allowOverride===!0&&z!==null&&(je=z),ge.layers.test(W.layers)&&nu(ge,N,W,we,je,Be)}}function nu(T,N,W,z,G,me){I!==null&&G.isNodeMaterial&&I.setObject(T,G),T.onBeforeRender(A,N,W,z,G,me),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(A,N,W,z,T,me),G.transparent===!0&&G.side===Ct&&G.forceSinglePass===!1?(G.side=Zt,G.needsUpdate=!0,A.renderBufferDirect(W,N,z,G,T,me),G.side=_i,G.needsUpdate=!0,A.renderBufferDirect(W,N,z,G,T,me),G.side=Ct):A.renderBufferDirect(W,N,z,G,T,me),T.onAfterRender(A,N,W,z,G,me)}function su(T){let N=0;for(let W of T)W.texture!==null&&N++;return N}function ar(T,N,W){N.isScene!==!0&&(N=ot);let z=We.get(T),G=M.state.lights,me=M.state.shadowsArray,Ce=G.state.version,ge=J.getParameters(T,G.state,me,N,W,M.state.lightProbeGridArray),we=J.getProgramCacheKey(ge),Be=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=P.get(T.envMap||z.environment,je),z.envMapRotation=z.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",nt),Be=new Map,z.programs=Be,z.programVariants=new Map);let ft=Be.get(we);if(ft!==void 0){if(z.currentProgram===ft&&z.lightsStateVersion===Ce)return au(T,ge),ft}else ge.uniforms=J.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,W,ge),T.onBeforeCompile(ge,A),ft=J.acquireProgram(ge,we),Be.set(we,ft),z.uniforms=ge.uniforms;let Le=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=Y.uniform),au(T,ge),z.needsLights=ep(T),z.lightsStateVersion=Ce,z.needsLights&&(Le.ambientLightColor.value=G.state.ambient,Le.sunLights.value=G.state.sun,Le.sunLightShadows.value=G.state.sunShadow,Le.directionalLights.value=G.state.directional,Le.directionalLightShadows.value=G.state.directionalShadow,Le.spotLights.value=G.state.spot,Le.spotLightShadows.value=G.state.spotShadow,Le.rectAreaLights.value=G.state.rectArea,Le.ltc_1.value=G.state.rectAreaLTC1,Le.ltc_2.value=G.state.rectAreaLTC2,Le.pointLights.value=G.state.point,Le.pointLightShadows.value=G.state.pointShadow,Le.hemisphereLights.value=G.state.hemi,Le.sunShadowMatrix.value=G.state.sunShadowMatrix,Le.sunShadowCascade.value=G.state.sunShadowCascade,Le.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Le.spotLightMatrix.value=G.state.spotLightMatrix,Le.spotLightMap.value=G.state.spotLightMap,Le.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=su(M.state.lightProbeGridArray),z.currentProgram=ft,z.uniformsList=null,ft}function Zd(T,N,W,z,G){let me=We.get(T),Ce=me.currentProgram.id+","+z+","+G,ge=me.programVariants.get(Ce);return ge===void 0?(ge=ar(T,N,W),me.programVariants.set(Ce,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=z,me.toneMapping=G),ge}function ru(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Ys.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function au(T,N){let W=We.get(T);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function $d(T,N,W,z,G){N.isScene!==!0&&(N=ot),Ye.resetTextureUnits();let me=N.fog,Ce=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ge=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:dt.workingColorSpace,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Be=P.get(z.envMap||Ce,we),je=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ft=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Le=!!W.morphAttributes.position,ct=!!W.morphAttributes.normal,Bt=!!W.morphAttributes.color,Rt=Fi;z.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Rt=A.toneMapping);let At=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ni=At!==void 0?At.length:0,Pe=We.get(z),ci=M.state.lights;if(re===!0&&(Ae===!0||T!==$)){let It=T===$&&z.id===V;Y.setState(z,T,It)}let yt=!1,Xn=!1;z.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==ci.state.version||G.isBatchedMesh&&Pe.batching===!1||!G.isBatchedMesh&&Pe.batching===!0||G.isBatchedMesh&&Pe.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Pe.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Pe.instancing===!1||!G.isInstancedMesh&&Pe.instancing===!0||G.isSkinnedMesh&&Pe.skinning===!1||!G.isSkinnedMesh&&Pe.skinning===!0||G.isInstancedMesh&&Pe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pe.instancingMorph===!1&&G.morphTexture!==null||Pe.envMap!==Be||z.fog===!0&&Pe.fog!==me||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Y.numPlanes||Pe.numIntersection!==Y.numIntersection)||Pe.vertexAlphas!==je||Pe.vertexTangents!==ft||Pe.morphTargets!==Le||Pe.morphNormals!==ct||Pe.morphColors!==Bt||Pe.morphTargetsCount!==ni||Pe.numLightProbeGrids!==su(M.state.lightProbeGridArray)?yt=!0:(Pe.outputColorSpace!==ge||Pe.toneMapping!==Rt)&&(Xn=!0):(yt=!0,Pe.__version=z.version);let si=Pe.currentProgram;(yt===!0||Xn===!0)&&(si=Xn===!0?Zd(z,N,G,ge,Rt):ar(z,N,G),I&&z.isNodeMaterial&&I.onUpdateProgram(z,si,Pe));let Aa=!1,An=!1,Kn=!1,gt=si.getUniforms(),Yt=Pe.uniforms;if(le.useProgram(si.program)&&(Aa=!0,An=!0,Kn=!0),z.id!==V&&(V=z.id,An=!0),Aa||$!==T){le.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),gt.setValue(U,"projectionMatrix",T.projectionMatrix),gt.setValue(U,"viewMatrix",T.matrixWorldInverse);let qt=gt.map.cameraPosition;qt!==void 0&&qt.setValue(U,$e.setFromMatrixPosition(T.matrixWorld)),Tt.logarithmicDepthBuffer&&gt.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&gt.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,An=!0,Kn=!0)}if(Pe.needsLights&&(ci.state.sunShadowMap.length>0&&gt.setValue(U,"sunShadowMap",ci.state.sunShadowMap,Ye),ci.state.directionalShadowMap.length>0&&gt.setValue(U,"directionalShadowMap",ci.state.directionalShadowMap,Ye),ci.state.spotShadowMap.length>0&&gt.setValue(U,"spotShadowMap",ci.state.spotShadowMap,Ye),ci.state.pointShadowMap.length>0&&gt.setValue(U,"pointShadowMap",ci.state.pointShadowMap,Ye)),G.isSkinnedMesh){gt.setOptional(U,G,"bindMatrix"),gt.setOptional(U,G,"bindMatrixInverse");let It=G.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),gt.setValue(U,"boneTexture",It.boneTexture,Ye))}G.isBatchedMesh&&(gt.setOptional(U,G,"batchingTexture"),gt.setValue(U,"batchingTexture",G._matricesTexture,Ye),gt.setOptional(U,G,"batchingIdTexture"),gt.setValue(U,"batchingIdTexture",G._indirectTexture,Ye),gt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&gt.setValue(U,"batchingColorTexture",G._colorsTexture,Ye));let Hi=W.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&F.update(G,W,si),(An||Pe.receiveShadow!==G.receiveShadow)&&(Pe.receiveShadow=G.receiveShadow,gt.setValue(U,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Yt.envMapIntensity.value=N.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=tb()),An){if(gt.setValue(U,"toneMappingExposure",A.toneMappingExposure),Pe.needsLights&&Qd(Yt,Kn),me&&z.fog===!0&&ce.refreshFogUniforms(Yt,me),ce.refreshMaterialUniforms(Yt,z,ve,Ne,M.state.transmissionRenderTarget[T.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let It=y,qt=0;for(let $i of M.state.lightProbeGridArray)$i.texture!==null&&(It.textures[qt]=$i.texture,It.min[qt]=$i.boundingBox.min,It.max[qt]=$i.boundingBox.max,It.resolution[qt]=$i.resolution,It.intensity[qt]=$i.intensity,qt++);for(let $i in It)It[$i].length=qt;Yt.probesSH.value=It.textures,Yt.probesMin.value=It.min,Yt.probesMax.value=It.max,Yt.probesResolution.value=It.resolution,Yt.probesIntensity.value=It.intensity}Ys.upload(U,ru(Pe),Yt,Ye)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ys.upload(U,ru(Pe),Yt,Ye),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&gt.setValue(U,"center",G.center),gt.setValue(U,"modelViewMatrix",G.modelViewMatrix),gt.setValue(U,"normalMatrix",G.normalMatrix),gt.setValue(U,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let It=z.uniformsGroups;for(let qt=0,$i=It.length;qt<$i;qt++){let lu=It[qt];ye.update(lu,si),ye.bind(lu,si)}}return si}function Qd(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function ep(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,N,W){let z=We.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),We.get(T.texture).__webglTexture=N,We.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let W=We.get(T);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,W=0){Z=T,q=N,H=W;let z=null,G=!1,me=!1;if(T){let ge=We.get(T);if(ge.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(U.FRAMEBUFFER,ge.__webglFramebuffer),he.copy(T.viewport),Se.copy(T.scissor),He=T.scissorTest,le.viewport(he),le.scissor(Se),le.setScissorTest(He),V=-1;return}else if(ge.__webglFramebuffer===void 0)Ye.setupRenderTarget(T);else if(ge.__hasExternalTextures)Ye.rebindTextures(T,We.get(T.texture).__webglTexture,We.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let je=T.depthTexture;if(ge.__boundDepthTexture!==je){if(je!==null&&We.has(je)&&(T.width!==je.image.width||T.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(T)}}let we=T.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(me=!0);let Be=We.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?z=Be[N][W]:z=Be[N],G=!0):T.samples>0&&Ye.useMultisampledRTT(T)===!1?z=We.get(T).__webglMultisampledFramebuffer:Array.isArray(Be)?z=Be[W]:z=Be,he.copy(T.viewport),Se.copy(T.scissor),He=T.scissorTest}else he.copy(ke).multiplyScalar(ve).round(),Se.copy(et).multiplyScalar(ve).round(),He=ht;if(W!==0&&(z=L),le.bindFramebuffer(U.FRAMEBUFFER,z)&&le.drawBuffers(T,z),le.viewport(he),le.scissor(Se),le.setScissorTest(He),G){let ge=We.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge.__webglTexture,W)}else if(me){let ge=N;for(let we=0;we<T.textures.length;we++){let Be=We.get(T.textures[we]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+we,Be.__webglTexture,W,ge)}}else if(T!==null&&W!==0){let ge=We.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge.__webglTexture,W)}V=-1};function ou(T){let N=We.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Tt.textureFormatReadable(T.format),N.__typeReadable=Tt.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,W,z,G,me,Ce,ge=0){if(!(T&&T.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce]),Array.isArray(we)&&(we=we[0]),we){let Be=le.getBoundFramebuffer(U.READ_FRAMEBUFFER);le.bindFramebuffer(U.READ_FRAMEBUFFER,we);try{let je=T.textures[ge],ft=je.format,Le=je.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ge);let ct=ou(je);if(ct.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-z&&W>=0&&W<=T.height-G&&U.readPixels(N,W,z,G,se.convert(ft),se.convert(Le),me)}finally{le.bindFramebuffer(U.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,N,W,z,G,me,Ce,ge=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce]),Array.isArray(we)&&(we=we[0]),we)if(N>=0&&N<=T.width-z&&W>=0&&W<=T.height-G){let Be=le.getBoundFramebuffer(U.READ_FRAMEBUFFER);le.bindFramebuffer(U.READ_FRAMEBUFFER,we);let je=T.textures[ge],ft=je.format,Le=je.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ge);let ct=ou(je);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(N,W,z,G,se.convert(ft),se.convert(Le),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(U.READ_FRAMEBUFFER,Be);let Rt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await If(U,Rt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Bt),U.deleteSync(Rt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,W=0){let z=Math.pow(2,-W),G=Math.floor(T.image.width*z),me=Math.floor(T.image.height*z),Ce=N!==null?N.x:0,ge=N!==null?N.y:0;Ye.setTexture2D(T,0),le.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Ce,ge,G,me),le.unbindTexture()},this.copyTextureToTexture=function(T,N,W=null,z=null,G=0,me=0){let Ce,ge,we,Be,je,ft,Le,ct,Bt,Rt=T.isCompressedTexture?T.mipmaps[me]:T.image;if(W!==null)Ce=W.max.x-W.min.x,ge=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,Be=W.min.x,je=W.min.y,ft=W.isBox3?W.min.z:0;else{let gt=Math.pow(2,-G);Ce=Math.floor(T.width*gt),ge=Math.floor(T.height*gt),T.isDataArrayTexture?we=Rt.depth:T.isData3DTexture?we=Math.floor(Rt.depth*gt):we=1,Be=0,je=0,ft=0}z!==null?(Le=z.x,ct=z.y,Bt=z.z):(Le=0,ct=0,Bt=0);let At=se.convert(N.format),ni=se.convert(N.type),Pe;N.isData3DTexture?(Ye.setTexture3D(N,0),Pe=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ye.setTexture2DArray(N,0),Pe=U.TEXTURE_2D_ARRAY):(Ye.setTexture2D(N,0),Pe=U.TEXTURE_2D),le.activeTexture(U.TEXTURE0),le.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),le.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),le.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let ci=le.getParameter(U.UNPACK_ROW_LENGTH),yt=le.getParameter(U.UNPACK_IMAGE_HEIGHT),Xn=le.getParameter(U.UNPACK_SKIP_PIXELS),si=le.getParameter(U.UNPACK_SKIP_ROWS),Aa=le.getParameter(U.UNPACK_SKIP_IMAGES);le.pixelStorei(U.UNPACK_ROW_LENGTH,Rt.width),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Rt.height),le.pixelStorei(U.UNPACK_SKIP_PIXELS,Be),le.pixelStorei(U.UNPACK_SKIP_ROWS,je),le.pixelStorei(U.UNPACK_SKIP_IMAGES,ft);let An=T.isDataArrayTexture||T.isData3DTexture,Kn=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let gt=We.get(T),Yt=We.get(N),Hi=We.get(gt.__renderTarget),It=We.get(Yt.__renderTarget);le.bindFramebuffer(U.READ_FRAMEBUFFER,Hi.__webglFramebuffer),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let qt=0;qt<we;qt++)An&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.get(T).__webglTexture,G,ft+qt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.get(N).__webglTexture,me,Bt+qt)),U.blitFramebuffer(Be,je,Be+Ce,je+ge,Le,ct,Le+Ce,ct+ge,U.DEPTH_BUFFER_BIT,U.NEAREST);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||We.has(T)){let gt=We.get(T),Yt=We.get(N);le.bindFramebuffer(U.READ_FRAMEBUFFER,O),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let Hi=0;Hi<we;Hi++)An?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.__webglTexture,G,ft+Hi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,G),Kn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.__webglTexture,me,Bt+Hi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yt.__webglTexture,me),G!==0?U.blitFramebuffer(Be,je,Be+Ce,je+ge,Le,ct,Le+Ce,ct+ge,U.COLOR_BUFFER_BIT,U.NEAREST):Kn?U.copyTexSubImage3D(Pe,me,Le,ct,Bt+Hi,Be,je,Ce,ge):U.copyTexSubImage2D(Pe,me,Le,ct,Be,je,Ce,ge);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Kn?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Pe,me,Le,ct,Bt,Ce,ge,we,At,ni,Rt.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Pe,me,Le,ct,Bt,Rt.width,Rt.height,we,At,Rt.data):U.texSubImage3D(Pe,me,Le,ct,Bt,Ce,ge,we,At,ni,Rt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,Le,ct,Ce,ge,At,ni,Rt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,Le,ct,Rt.width,Rt.height,At,Rt.data):U.texSubImage2D(U.TEXTURE_2D,me,Le,ct,Ce,ge,At,ni,Rt);le.pixelStorei(U.UNPACK_ROW_LENGTH,ci),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt),le.pixelStorei(U.UNPACK_SKIP_PIXELS,Xn),le.pixelStorei(U.UNPACK_SKIP_ROWS,si),le.pixelStorei(U.UNPACK_SKIP_IMAGES,Aa),me===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Pe),le.unbindTexture()},this.initRenderTarget=function(T){We.get(T).__webglFramebuffer===void 0&&Ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ye.setTextureCube(T,0):T.isData3DTexture?Ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ye.setTexture2DArray(T,0):Ye.setTexture2D(T,0),le.unbindTexture()},this.resetState=function(){q=0,H=0,Z=null,le.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var wt=`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
uniform highp sampler3D uN3;
float vnoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture(uN3,(i+f+.5)/64.).r;}
float vnoise2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture(uN3,vec3((i+f+.5)/64.,.5078125)).r;}
/* a power that can never be NaN, and a normal that can never be 0/0: one bad pixel would spread through the glow as a dark square */
float spow(float x,float y){return pow(max(x,1e-5),y);}
vec3 snorm(vec3 v,vec3 d){float l=dot(v,v);return l>1e-20?v*inversesqrt(l):d;}
float fbm(vec3 p,int o){float a=.5,s=0.,n=0.;for(int i=0;i<8;i++){if(i>=o)break;s+=a*vnoise(p);n+=a;p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s/n;}
float ridged(vec3 p,int o){float a=.5,s=0.,n=0.;for(int i=0;i<8;i++){if(i>=o)break;float v=1.-abs(vnoise(p)*2.-1.);s+=a*v*v;n+=a;p=p*2.1+vec3(3.1,1.2,7.7);a*=.5;}return s/n;}
`,Dt=`
uniform vec3 uSkyTop,uSkyMid,uSkyLow,uSkyFloor,uGlowCol,uGlowDir,uCam;uniform float uTime,uFogD,uFogH,uFogA;
vec3 skyGrad(vec3 d){float y=d.y;
  vec3 c=mix(uSkyMid,uSkyTop,smoothstep(.08,.62,y));
  c=mix(uSkyLow,c,smoothstep(-.10,.26,y));
  c=mix(uSkyFloor,c,smoothstep(-.55,-.06,y));
  float g=max(dot(d,uGlowDir),0.);c+=uGlowCol*(spow(g,6.)*.35+spow(g,28.)*.5);
  return c;}
/* distance fog + a sea of mist that gets thicker below uFogH */
vec3 applyFog(vec3 col,vec3 wp){vec3 v=wp-uCam;float d=max(length(v),1e-3);vec3 dir=v/d;
  float f=1.-exp(-d*uFogD);
  float h=1.-smoothstep(uFogH-26.,uFogH+6.,wp.y);f=max(f,h*uFogA*(1.-exp(-d*uFogD*3.2)));
  vec3 fc=skyGrad(normalize(vec3(dir.x,max(dir.y,-.03)*.6+.02,dir.z)));
  return mix(col,fc,clamp(f,0.,1.));}
`,$s=`
out vec3 vW;out vec2 vUv;out vec4 vC;in vec4 color;
void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vUv=uv;vC=color;gl_Position=projectionMatrix*viewMatrix*w;}`;var zn=(n,e,t)=>new D(n,e,t),oe=(n,e=1)=>{let t=new Ge(n);return zn(t.r*e,t.g*e,t.b*e)};function ib(){let e=new Uint8Array(262144),t=625341585;for(let s=0;s<e.length;s++)t^=t<<13,t^=t>>>17,t^=t<<5,e[s]=t>>>24;let i=new Ds(e,64,64,64);return i.format=Qr,i.type=hi,i.minFilter=i.magFilter=Ut,i.wrapS=i.wrapT=i.wrapR=vi,i.unpackAlignment=1,i.needsUpdate=!0,i}var Ee={uTime:{value:0},uCam:{value:zn(0,0,0)},uSkyTop:{value:oe("#04030f")},uSkyMid:{value:oe("#120b36")},uSkyLow:{value:oe("#3c2a86")},uSkyFloor:{value:oe("#170e42")},uGlowCol:{value:oe("#a07cff",.22)},uGlowDir:{value:zn(0,.05,-1).normalize()},uFogD:{value:.0016},uFogH:{value:-10},uFogA:{value:.95},uCool:{value:oe("#8f86ff",1)},uWarm:{value:oe("#ffab5e",1)},uBeam:{value:oe("#ff9cf0",1)},uWin:{value:1},uBeamP:{value:1},uRim:{value:oe("#9d7bff",.55)},uLit:{value:1},uN3:{value:ib()},uSpark:{value:new mt(0,0,0,0)},uSparkC:{value:oe("#ffd0f0")}},Yi=n=>Object.assign({},Ee,n);function bd(n,e,t={}){return new Ve({glslVersion:Ze,side:t.side||_i,uniforms:Yi({uLM:{value:n},uS:{value:zn(...e||[1,1,1])},uGain:{value:t.gain||1},uDet:{value:t.detail===void 0?.5:t.detail},uAlb:{value:oe(t.tint||"#ffffff")},uWarmK:{value:t.warm===void 0?1:t.warm},uRimK:{value:t.rim===void 0?1:t.rim},uBK:{value:t.beamK===void 0?1:t.beamK},uRock:{value:t.rock?1:0},uNear:{value:t.near?1:0},uFoot:{value:new ne(...t.foot||[-9999,-9998])}}),vertexShader:$s,fragmentShader:`precision highp float;in vec3 vW;in vec2 vUv;in vec4 vC;out vec4 o;
uniform sampler2D uLM;uniform float uRock,uNear,uBK;uniform vec3 uS,uCool,uWarm,uBeam,uRim,uAlb,uSparkC;uniform vec4 uSpark;uniform float uWin,uBeamP,uGain,uDet,uWarmK,uRimK;uniform vec2 uFoot;${wt}${Dt}
void main(){vec3 L=texture(uLM,vUv).rgb;L=L*L*uS;vec3 n=snorm(cross(dFdx(vW),dFdy(vW)),vec3(0.,1.,0.));vec3 v=normalize(uCam-vW);float dist=length(uCam-vW);
  vec3 alb=max(vC.rgb,vec3(0.))*uAlb;
  /* stone courses and grain, fading out with distance */
  float k=uDet*exp(-dist*.012)*smoothstep(.27,.37,dot(vC.rgb,vec3(.34)));if(k>.02){vec3 a=abs(n);vec2 q=a.y>.7?vW.xz:(a.x>a.z?vW.zy:vW.xy);q*=1.15;float row=floor(q.y);vec2 b=vec2(q.x*.55+mod(row,2.)*.5,q.y);vec2 f=fract(b);vec2 w=fwidth(b)*1.2+.02;float line=smoothstep(0.,w.y+.05,f.y)*smoothstep(0.,w.x+.03,f.x);
    float g=h21(floor(b)+7.)*.16-.08+(vnoise2(q*6.)-.5)*.12;alb*=1.+k*(g+(line-1.)*.32*(1.-smoothstep(.25,.7,max(w.x,w.y))));}
  if(uRock>.5){ /* chiselled rock: thin cracks, broad facets and grain */ float s=uNear>.5?1.:.07;vec3 q=vW*s;float w1=vnoise(q*.75+vnoise(q*2.1)*.5),w2=vnoise(q*1.9+7.);float cr=min(abs(w1-.5)*3.2,abs(w2-.5)*4.5);float ck=smoothstep(0.,.16,cr);float g2=uNear>.5?(vnoise(q*9.)-.5)*.5+(vnoise(q*23.)-.5)*.4:(vnoise(q*7.)-.5)*.35;float f=(vnoise(q*.55+3.)-.5);
    float k2=uNear>.5?1.:.55;alb*=1.+k2*(g2*.45+f*.6);L.r*=mix(1.,.74+.26*ck,k2)*(1.+k2*(f*.7+g2*.35));}
  vec3 light=uCool*L.r+uWarm*(L.g*uWin*uWarmK)+uBeam*(L.b*uBeamP*uBK);
  vec3 sp=uSpark.xyz-vW;float sd=dot(sp,sp);light+=uSparkC*uSpark.w*max(dot(n,normalize(sp)),0.)/(1.+sd*.12);
  float fr=spow(1.-clamp(dot(n,v),0.,1.),3.);
  vec3 col=alb*light*uGain+uRim*fr*(.06+L.r*.55)*(.35+.65*clamp(n.y*.5+.6,0.,1.))*uRimK;
  /* polished bits (gold, slate, glazed tiles) */
  if(vC.a>.05){vec3 h=normalize(v+normalize(vec3(.55,.55,-.35)));float s=spow(max(dot(n,h),0.),mix(12.,46.,vC.a));col+=(uCool*.5+vec3(.2))*s*vC.a*(.3+L.r*1.6)*(.5+vC.rgb);col+=skyGrad(reflect(-v,n))*vC.a*.22*(.3+fr);}
  /* the foot melts into exactly the sky behind it, so the end of the land is never seen */
  col=applyFog(col,vW);float ft=smoothstep(uFoot.x,uFoot.y,vW.y);if(ft<1.)col=mix(skyGrad(-v),col,ft);o=vec4(col,1.);}`})}function yd(n={}){return new Ve({glslVersion:Ze,side:Ct,uniforms:Yi({uA:{value:oe(n.a||"#ffb45e",n.k||3.2)},uB:{value:oe(n.b||"#ff7a3c",(n.k||3.2)*.55)},uDim:{value:n.dim===void 0?.16:n.dim}}),vertexShader:$s,fragmentShader:`precision highp float;in vec3 vW;in vec2 vUv;in vec4 vC;out vec4 o;uniform vec3 uA,uB;uniform float uLit,uWin,uDim;${wt}${Dt}
void main(){float id=vC.r;vec2 u=vUv;float dist=length(uCam-vW);
  float t=uTime*.35+id*40.;float fl=.86+.14*sin(t)+.05*sin(t*3.7);
  float on=smoothstep(id-.02,id+.02,uLit*1.05);
  vec2 g=abs(fract(u*vec2(2.,4.))-.5);float w=.06+dist*.0009;float lead=smoothstep(0.,w,.5-max(g.x,g.y));lead=mix(1.,lead,exp(-dist*.02)*.8);
  float grad=.55+.75*smoothstep(1.,.0,u.y)+.25*exp(-spow((u.x-.5)*2.6,2.));
  vec3 c=mix(uB,uA,clamp(grad,0.,1.3)*(.75+.25*id))*grad*fl*lead*mix(uDim,1.,on)*(.35+.65*uWin);
  o=vec4(applyFog(c,vW),1.);}`})}function _d(n={}){return new Ve({glslVersion:Ze,side:Ct,uniforms:Yi({uK:{value:n.k||1}}),vertexShader:$s,fragmentShader:`precision highp float;in vec3 vW;in vec2 vUv;in vec4 vC;out vec4 o;uniform float uK,uWin;${wt}${Dt}
void main(){vec2 u=vUv;float x=(u.x-.5)*2.;float r=length(vec2(x*.9,(u.y-.38)*1.5));float n=fbm(vec3(u*vec2(3.,2.)-vec2(0.,uTime*.08),uTime*.06),4);
  float rays=.75+.25*sin(x*18.+n*5.)*exp(-u.y*1.5);vec3 c=mix(vec3(1.,.88,.66)*4.6,vec3(1.,.50,.20)*2.2,smoothstep(.0,1.05,r+n*.25-.12))*rays;
  o=vec4(applyFog(c*uK*uWin,vW),1.);}`})}function Vl(n={}){return new Ve({glslVersion:Ze,uniforms:Yi({uA:{value:oe(n.a||"#ffd9ff",n.k||3.4)},uB:{value:oe(n.b||"#b06bff",(n.k||3.4)*.6)}}),vertexShader:$s,fragmentShader:`precision highp float;in vec3 vW;in vec2 vUv;in vec4 vC;out vec4 o;uniform vec3 uA,uB;uniform float uBeamP;${wt}${Dt}
void main(){vec3 n=snorm(cross(dFdx(vW),dFdy(vW)),vec3(0.,1.,0.)),v=normalize(uCam-vW);float f=spow(1.-abs(dot(n,v)),1.6);float s=.5+.5*sin(vW.y*1.6-uTime*2.2);
  vec3 c=mix(uB,uA,clamp(f+.35+.25*s*s,0.,1.))*(.45+.65*uBeamP);o=vec4(applyFog(c,vW),1.);}`})}function Md(n={}){return new Ve({glslVersion:Ze,side:Ct,uniforms:Yi({uA:{value:oe(n.a||"#8f86ff")},uW:{value:oe(n.w||"#ffc27a",1.4)}}),vertexShader:$s,fragmentShader:`precision highp float;in vec3 vW;in vec2 vUv;in vec4 vC;out vec4 o;uniform vec3 uA,uW;uniform float uWin;${wt}${Dt}
void main(){vec3 n=snorm(cross(dFdx(vW),dFdy(vW)),vec3(0.,1.,0.)),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float f=spow(1.-abs(dot(n,v)),2.2);
  vec3 r=skyGrad(reflect(-v,n))*1.5;float gl=spow(max(dot(reflect(-v,n),normalize(vec3(.5,.7,-.2))),0.),18.);
  float warm=(.25+.75*vC.r)*(.55+.45*(1.-vUv.y))*(vC.b>.5?1.:.6);
  vec3 c=uA*(.10+.18*vC.g)+uW*warm*.42*uWin+r*(.35+.9*f)+uA*gl*1.4+uA*f*.35;o=vec4(applyFog(c,vW),1.);}`})}function Sd(n){return new Ve({glslVersion:Ze,side:Zt,depthWrite:!1,depthTest:!1,uniforms:Yi({uNeb:{value:n},uNA:{value:oe("#6a46ff",.55)},uNB:{value:oe("#ff6fd8",.3)},uNC:{value:oe("#5fb4ff",.3)},uStarK:{value:1},uNebK:{value:1}}),vertexShader:"out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`precision highp float;in vec3 vD;out vec4 o;uniform sampler2D uNeb;uniform vec3 uNA,uNB,uNC;uniform float uStarK,uNebK;${wt}${Dt}
void main(){vec3 d=normalize(vD);vec3 c=skyGrad(d);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);
  vec4 n=textureLod(uNeb,uv,0.);/* no mip choice across the seam behind you */float up=smoothstep(-.12,.2,d.y);
  c+=(uNA*n.r+uNB*n.g*n.g+uNC*n.b*n.b)*uNebK*up;c*=1.-.35*n.a*up;
  o=vec4(c,1.);}`})}function wd(n,e=1024){let t=new Ot(e,e/2,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ni});t.texture.wrapS=vi;let i=new Ve({glslVersion:Ze,depthTest:!1,uniforms:{uN3:Ee.uN3},vertexShader:"out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;in vec2 vU;out vec4 o;${wt}
void main(){float a=(vU.x-.5)*6.2831853,e=(vU.y-.5)*3.14159265;vec3 d=vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));
  vec3 q=d*2.2+vec3(3.1);float w1=fbm(q*1.3,5);vec3 p=q+vec3(w1*1.6,w1*1.1,-w1);
  float A=smoothstep(.42,.85,fbm(p*1.25,6)),B=smoothstep(.45,.9,fbm(p*1.7+9.,6));
  /* a milky way: a tilted great circle */
  vec3 ax=normalize(vec3(.62,.60,-.30));float band=exp(-spow(dot(d,ax)*3.2+(fbm(q*2.,4)-.5)*.9,2.));
  float Cc=band*(.35+.9*fbm(p*2.6,6));float dust=smoothstep(.5,.78,fbm(p*3.1+4.,6))*band;
  o=vec4(A*.9+band*.25,B,Cc,dust);}`}),s=new Di,r=new Ii,a=new ae(new Vt(2,2),i);a.frustumCulled=!1,r.add(a);let o=n.getRenderTarget();return n.setRenderTarget(t),n.render(r,s),n.setRenderTarget(o),i.dispose(),t.texture}var nb={mauve:0,ocean:1,gas:2,ice:3,desert:4,lava:5,jungle:6,tech:7,neural:8,toxic:9,gold:10,moon:11,nebula:12,forest:13},sb=`
vec3 surf(vec3 d,int k,vec3 A,vec3 B,vec3 Cc,out float em){em=0.;float n=fbm(d*2.4+uSeed,6),c=fbm(d*4.2+n*1.6+uSeed*1.7,6),r=ridged(d*3.1+uSeed,6),la=abs(d.y);vec3 o;
  if(k==1){float l=smoothstep(.52,.56,n);o=mix(mix(vec3(.02,.09,.30),vec3(.05,.28,.55),smoothstep(.3,.52,n)),mix(vec3(.10,.32,.20),vec3(.46,.42,.26),smoothstep(.56,.72,n)),l);o=mix(o,vec3(.9,.95,1.),smoothstep(.55,.78,c)*.85);o=mix(o,vec3(.9,.95,1.),smoothstep(.82,.93,la+n*.1));}
  else if(k==2){float b=sin(d.y*17.+n*5.+fbm(vec3(d.x*2.,d.y*9.,d.z*2.)+uSeed,5)*6.);o=mix(A,B,b*.5+.5);o=mix(o,Cc,smoothstep(.55,.85,c)*.6);vec3 s=d-normalize(vec3(.55,-.28,.75));float sp=length(s*vec3(1.,2.1,1.));o=mix(o,vec3(1.,.55,.38),(1.-smoothstep(.12,.3,sp))*.75);}
  else if(k==3){o=mix(vec3(.72,.86,1.),A,n*.6);o=mix(o,vec3(.16,.34,.62),(1.-smoothstep(0.,.05,abs(r-.62)))*.8);o=mix(o,vec3(1.),smoothstep(.7,.9,la));}
  else if(k==4){float b=sin(d.y*9.+n*7.);o=mix(vec3(.86,.56,.30),vec3(.52,.24,.12),b*.5+.5);o=mix(o,vec3(.98,.82,.55),smoothstep(.6,.8,r));}
  else if(k==5){o=mix(vec3(.06,.02,.03),vec3(.22,.08,.07),n);float cr=1.-smoothstep(0.,.07,abs(n-.5));em=cr*(.6+.8*c);o+=vec3(1.,.34,.06)*cr;}
  else if(k==6||k==13){o=mix(vec3(.03,.18,.10),vec3(.30,.62,.26),smoothstep(.35,.7,n));if(k==13)o=mix(vec3(.02,.20,.18),vec3(.20,.66,.50),smoothstep(.35,.7,n));o=mix(o,vec3(.95,1.,.95),smoothstep(.56,.8,c)*.75);}
  else if(k==7){vec3 g=abs(fract(d*7.)-.5);float l=smoothstep(.45,.495,max(max(g.x,g.y),g.z));o=mix(vec3(.02,.05,.14),vec3(.05,.14,.32),n);em=l*(.35+.65*step(.55,h31(floor(d*7.)+uSeed)));o=mix(o,A,l*.6);}
  else if(k==8){o=mix(vec3(.09,.02,.16),mix(A,B,.5)*.7,smoothstep(.35,.75,n));float f=1.-smoothstep(0.,.045,abs(c-.5));em=f*.9;o=mix(o,vec3(1.,.62,.9),f*.85);}
  else if(k==9){float b=sin(d.y*11.+n*9.);o=mix(vec3(.10,.42,.24),vec3(.56,.95,.40),b*.5+.5);o=mix(o,vec3(.85,1.,.6),smoothstep(.58,.78,c)*.6);}
  else if(k==10){float b=sin(d.y*13.+n*6.);o=mix(vec3(.98,.78,.36),vec3(.56,.32,.08),b*.5+.5);o=mix(o,vec3(1.,.95,.75),smoothstep(.62,.82,c)*.6);}
  else if(k==11){o=mix(vec3(.34,.32,.44),vec3(.72,.70,.82),n);o*=.75+.45*smoothstep(.3,.7,r);}
  else if(k==12){o=mix(A,B,smoothstep(.3,.7,n));o=mix(o,Cc,smoothstep(.5,.8,c)*.7);}
  else{o=mix(vec3(.20,.10,.40),vec3(.62,.40,.78),smoothstep(.25,.75,n));o=mix(o,vec3(.95,.62,.62),smoothstep(.5,.85,c)*.5);o*=.72+.5*smoothstep(.25,.75,r);}
  return o;}`;function Ed(n,e,t={}){let i=t.size||512,s=new Ot(i*2,i,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ni});s.texture.wrapS=vi,s.texture.anisotropy=4;let r=new Ve({glslVersion:Ze,depthTest:!1,uniforms:{uN3:Ee.uN3,uSeed:{value:t.seed||1},uK:{value:nb[e]||0},uA:{value:oe(t.c1||"#7f9cff")},uB:{value:oe(t.c2||"#c58bff")},uC:{value:oe(t.c3||"#1b2a5a")}},vertexShader:"out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;in vec2 vU;out vec4 o;uniform float uSeed;uniform int uK;uniform vec3 uA,uB,uC;${wt}${sb}
void main(){float a=vU.x*6.2831853,e=(vU.y-.5)*3.14159265;vec3 d=vec3(cos(a)*cos(e),sin(e),-sin(a)*cos(e));float em;vec3 c=surf(d,uK,uA,uB,uC,em);o=vec4(sqrt(clamp(c,0.,1.)),em);}`}),a=new Di,o=new Ii,l=new ae(new Vt(2,2),r);l.frustumCulled=!1,o.add(l);let c=n.getRenderTarget();return n.setRenderTarget(s),n.render(o,a),n.setRenderTarget(c),r.dispose(),l.geometry.dispose(),s.texture}var Td="out vec3 vN,vW;out vec2 vUv;void main(){vUv=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}";function Ad(n,e={}){return new Ve({glslVersion:Ze,uniforms:Yi({uT:{value:n},uSun:{value:zn(...e.sun||[-.6,.1,.5]).normalize()},uSunC:{value:oe(e.sunC||"#ffd9f0",e.sunK||1.5)},uAmb:{value:oe(e.amb||"#4a35a8",.35)},uAtm:{value:oe(e.atm||"#b79bff",e.atmK||1.6)},uFogK:{value:e.fog||0},uSpin:{value:0}}),vertexShader:Td,fragmentShader:`precision highp float;in vec3 vN,vW;in vec2 vUv;out vec4 o;uniform sampler2D uT;uniform vec3 uSun,uSunC,uAmb,uAtm;uniform float uFogK,uSpin;${wt}${Dt}
void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);vec4 t=texture(uT,vUv+vec2(uSpin,0.));vec3 a=t.rgb*t.rgb;float ndl=dot(n,uSun);float li=smoothstep(-.18,.85,ndl);float f=1.-max(dot(n,v),0.);
  vec3 c=a*(uSunC*li*1.25+uAmb)+a*t.a*2.2;c+=uAtm*spow(f,2.6)*(smoothstep(-.35,.6,ndl)*1.15+.05);c+=uAtm*spow(f,7.)*smoothstep(-.1,.8,ndl)*2.;
  c=mix(c,skyGrad(-v),uFogK);o=vec4(c,1.);}`})}function Rd(n={}){return new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,side:Zt,blending:Xt,uniforms:Yi({uSun:{value:zn(...n.sun||[-.6,.1,.5]).normalize()},uAtm:{value:oe(n.atm||"#b79bff",n.k||1.2)},uPow:{value:n.pow||3.2}}),vertexShader:Td,fragmentShader:`precision highp float;in vec3 vN,vW;in vec2 vUv;out vec4 o;uniform vec3 uSun,uAtm;uniform float uPow;${wt}${Dt}
void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);float f=max(-dot(n,v),0.);float a=spow(clamp(f*1.55,0.,1.),uPow)*(smoothstep(-.5,.7,dot(n,uSun))*.95+.05);o=vec4(uAtm*a,a);}`})}function Cd(n={}){return new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,side:Ct,uniforms:Yi({uA:{value:oe(n.a||"#cbb4ff",n.k||1.2)},uB:{value:oe(n.b||"#6f55d8",n.k||1.2)},uIn:{value:n.inner||.55},uC0:{value:zn(0,0,0)},uPR:{value:1},uSun:{value:zn(...n.sun||[-.6,.1,.5]).normalize()}}),vertexShader:"out vec2 vP;out vec3 vW;void main(){vP=position.xy;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec2 vP;in vec3 vW;out vec4 o;uniform vec3 uA,uB,uC0,uSun;uniform float uIn,uPR;${wt}
void main(){float r=length(vP),t=(r-uIn)/(1.-uIn);if(t<0.||t>1.)discard;float b=vnoise2(vec2(t*46.,3.))*.55+vnoise2(vec2(t*150.,9.))*.45;float gap=smoothstep(.0,.03,abs(t-.62)-.022);float a=smoothstep(0.,.08,t)*smoothstep(1.,.86,t)*gap*(.28+.72*b);
  vec3 q=vW-uC0;float s=dot(q,uSun);float d=length(q-uSun*s);float sh=s<0.?smoothstep(uPR*.92,uPR*1.06,d):1.;vec3 c=mix(uB,uA,b)*(.18+.82*sh);o=vec4(c*a,a*.9);}`,blending:Xs,blendSrc:Ks,blendDst:ls})}function ha(n={}){return new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,depthTest:n.depthTest!==!1,blending:Xt,uniforms:{uC:{value:oe(n.c||"#ffc78a",n.k||1)},uA:{value:n.a===void 0?1:n.a},uP:{value:n.p||2.2},uTime:Ee.uTime,uFl:{value:n.flicker||0},uStar:{value:n.star||0}},vertexShader:"out vec2 vU;void main(){vU=uv*2.-1.;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);vec2 s=vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));c.xy+=position.xy*s;gl_Position=projectionMatrix*c;}",fragmentShader:"precision highp float;in vec2 vU;out vec4 o;uniform vec3 uC;uniform float uA,uP,uTime,uFl,uStar;void main(){float r=length(vU);float a=pow(max(max(1.-r,0.),1e-5),uP);if(uStar>0.){float s=max(0.,1.-abs(vU.x)*14.*(1.+abs(vU.y)*2.))*max(0.,1.-abs(vU.y))+max(0.,1.-abs(vU.y)*14.*(1.+abs(vU.x)*2.))*max(0.,1.-abs(vU.x));a+=s*uStar*pow(max(max(1.-r,0.),1e-5),1.2);}a*=uA*(1.-uFl*.5+uFl*.5*sin(uTime*2.3));o=vec4(uC*a,a);}"})}function Gh(n={}){return new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,side:Ct,blending:Xt,uniforms:Yi({uC:{value:oe(n.c||"#ffc4ff",n.k||1)},uA:{value:1},uSoft:{value:n.soft||1.5}}),vertexShader:"out vec3 vN,vW;out vec2 vU;void main(){vU=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec3 vN,vW;in vec2 vU;out vec4 o;uniform vec3 uC;uniform float uA,uBeamP,uSoft;${wt}${Dt}
void main(){vec3 v=normalize(uCam-vW);v.y=0.;v=normalize(v);float f=spow(abs(dot(normalize(vec3(vN.x,0.,vN.z)),v)),uSoft);float h=vU.y;float n=.7+.3*vnoise(vec3(vU.x*10.,h*9.-uTime*.7,uTime*.2));float a=f*spow(1.-h,1.6)*smoothstep(0.,.02,h)*n*uA*uBeamP;o=vec4(uC*a,a);}`})}function ua(n={}){return new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,depthTest:n.depthTest!==!1,blending:Xt,uniforms:Yi({uC:{value:oe(n.c||"#c6a8ff",n.k||1.3)},uA:{value:n.a===void 0?1:n.a},uDraw:{value:1},uSp:{value:n.speed||.05},uN:{value:n.pulses||2}}),vertexShader:"out vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 vU;out vec4 o;uniform vec3 uC;uniform float uA,uDraw,uSp,uN,uTime;void main(){float x=vU.x;if(x>uDraw)discard;float p=fract(x*uN-uTime*uSp);float pulse=pow(max(p,1e-5),26.)*3.5+pow(max(p,1e-5),4.)*.35;float a=(.42+pulse)*uA*(smoothstep(0.,.03,x)*smoothstep(1.,.97,x)*.6+.4);o=vec4(uC*a,a);}"})}var Vh={hi:{dpr:2,px:33e5,msaa:4,bloom:6,clouds:1,stars:1},mid:{dpr:2,px:18e5,msaa:4,bloom:5,clouds:.8,stars:.75},lo:{dpr:1.5,px:9e5,msaa:0,bloom:4,clouds:.5,stars:.5}},rb=84e5;function Wh(){let n=matchMedia("(pointer:coarse)").matches||innerWidth<760,e=navigator.deviceMemory||4,t=navigator.hardwareConcurrency||4;return e<=2||t<=2?"lo":n?e>=6&&t>=8?"hi":"mid":"hi"}var ab="out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",Pd="vec3 ok(vec3 c){uvec3 b=floatBitsToUint(c)&0x7f800000u;return vec3(b.x==0x7f800000u?0.:c.x,b.y==0x7f800000u?0.:c.y,b.z==0x7f800000u?0.:c.z);}",Qs=class n{constructor(e,t){this.m=new Ve({glslVersion:Ze,depthTest:!1,depthWrite:!1,vertexShader:ab,fragmentShader:"precision highp float;in vec2 vU;out vec4 o;"+e,uniforms:t}),this.q=new ae(n.g||(n.g=new Vt(2,2)),this.m),this.q.frustumCulled=!1,this.s=new Ii,this.s.add(this.q)}draw(e,t){e.setRenderTarget(t),e.render(this.s,n.c||(n.c=new Di))}},ql=class{constructor(e,t={}){this.canvas=e;let i=this.r=new zl({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!t.preserve,failIfMajorPerformanceCaveat:!1});i.outputColorSpace=es,i.toneMapping=Fi,i.autoClear=!1,i.setClearColor(328719,1),i.info.autoReset=!1,this.tierName=t.tier||Wh(),this.T=Vh[this.tierName],this.k=1,this.w=1,this.h=1,this.px=t.px||0,this.scene=new Ii,this.cam=new $t(40,1,.5,4e3),this.look={exp:1,bloom:.85,vig:.34,sat:1.06,tint:new D(1,1,1),fade:0,fadeC:new D(.012,.008,.035),bars:0,ab:0,flash:0,dim:0};let s=this.cU={tS:{value:null},tB:{value:null},uExp:{value:1},uBl:{value:1},uVig:{value:.4},uSat:{value:1},uTint:{value:this.look.tint},uFade:{value:0},uFC:{value:this.look.fadeC},uBars:{value:0},uT:Ee.uTime,uAsp:{value:1},uAb:{value:0},uFlash:{value:0},uDim:{value:0},uPx:{value:new mt},uUp:{value:0}};this.comp=new Qs(`uniform sampler2D tS,tB;uniform vec4 uPx;uniform float uExp,uBl,uVig,uSat,uFade,uBars,uT,uAsp,uAb,uFlash,uDim,uUp;uniform vec3 uTint,uFC;${wt}${Pd}
vec3 tone(vec3 x){x*=uExp;float l=dot(x,vec3(.2126,.7152,.0722));vec3 a=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);float k=l*(2.51*l+.03)/(l*(2.43*l+.59)+.14);vec3 b=x*(k/max(l,1e-4));return clamp(mix(a,mix(b,vec3(1.),smoothstep(.75,2.6,l)),.45),0.,1.);}
vec3 S(vec2 u){return ok(texture(tS,u).rgb);}
/* enlarging with a sharp curve (Catmull-Rom in five reads), kept inside its neighbours so edges do not ring */
vec3 up(vec2 u){vec2 p=u*uPx.zw,c=floor(p-.5)+.5,f=p-c;vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2;vec2 a=(c-1.)*uPx.xy,m=(c+w2/w)*uPx.xy,b=(c+2.)*uPx.xy;
  vec3 M=S(m),n=S(vec2(m.x,a.y)),l=S(vec2(a.x,m.y)),r=S(vec2(b.x,m.y)),s=S(vec2(m.x,b.y));float wm=w.x*w.y,wn=w.x*w0.y,wl=w0.x*w.y,wr=w3.x*w.y,ws=w.x*w3.y;vec3 q=(M*wm+n*wn+l*wl+r*wr+s*ws)/(wm+wn+wl+wr+ws);vec3 lo=min(M,min(min(n,s),min(l,r))),hi=max(M,max(max(n,s),max(l,r)));return clamp(q,lo,hi);}
void main(){vec2 u=vU;vec2 d=u-.5;vec3 c;if(uAb>.001){vec2 k=d*uAb*.03;c=vec3(S(u+k).r,S(u).g,S(u-k).b);}else c=uUp>.5?up(u):S(u);
  c+=ok(texture(tB,u).rgb)*uBl;c*=uTint;float r=length(d*vec2(min(uAsp,1.)*.35+.65,1.));c*=1.-uVig*smoothstep(.34,1.02,r);c+=uFlash*vec3(.92,.72,1.35);c=tone(c);float g=dot(c,vec3(.299,.587,.114));c=mix(vec3(g),c,uSat);c=mix(c,uFC,uFade);c*=1.-uDim;
  c=pow(max(c,vec3(1e-6)),vec3(1./2.2));c+=(h21(u*vec2(1733.,1291.)+fract(uT)*17.)-.5)/200.;float b=step(uBars*.5,u.y)*step(u.y,1.-uBars*.5);o=vec4(c*b,1.);}`,s),this.bright=new Qs(`uniform sampler2D tS;uniform vec2 uPx;${Pd}void main(){vec3 c=vec3(0.);float w=0.;for(int i=0;i<2;i++)for(int j=0;j<2;j++){vec3 s=clamp(ok(texture(tS,vU+(vec2(float(i),float(j))-.5)*2.*uPx).rgb),vec3(0.),vec3(24.));float l=max(s.r,max(s.g,s.b));float k=1./(1.+l);c+=s*k;w+=k;}c/=w;float l=max(c.r,max(c.g,c.b));c*=smoothstep(.55,1.6,l);o=vec4(c,1.);}`,{tS:{value:null},uPx:{value:new ne}}),this.down=new Qs("uniform sampler2D tS;uniform vec2 uPx;void main(){vec3 c=texture(tS,vU).rgb*4.;c+=texture(tS,vU+vec2(-1.,-1.)*uPx).rgb;c+=texture(tS,vU+vec2(1.,-1.)*uPx).rgb;c+=texture(tS,vU+vec2(-1.,1.)*uPx).rgb;c+=texture(tS,vU+vec2(1.,1.)*uPx).rgb;o=vec4(c/8.,1.);}",{tS:{value:null},uPx:{value:new ne}}),this.up=new Qs("uniform sampler2D tS,tP;uniform vec2 uPx;uniform float uK;void main(){vec3 c=vec3(0.);c+=texture(tS,vU+vec2(-2.,0.)*uPx).rgb+texture(tS,vU+vec2(2.,0.)*uPx).rgb+texture(tS,vU+vec2(0.,-2.)*uPx).rgb+texture(tS,vU+vec2(0.,2.)*uPx).rgb;c+=2.*(texture(tS,vU+vec2(-1.,1.)*uPx).rgb+texture(tS,vU+vec2(1.,1.)*uPx).rgb+texture(tS,vU+vec2(-1.,-1.)*uPx).rgb+texture(tS,vU+vec2(1.,-1.)*uPx).rgb);o=vec4(texture(tP,vU).rgb+c/12.*uK,1.);}",{tS:{value:null},tP:{value:null},uPx:{value:new ne},uK:{value:1}}),this.onFrame=[],this.raf=0,this.running=!1,this.last=0,this.fpsCap=0,this.adapt=t.adapt!==!1,this.frames=0,this.W=this.H=0,this.q={a:new Float32Array(120),n:0,slow:0,base:17,quiet:performance.now()+4e3}}setTier(e){Vh[e]&&(this.tierName=e,this.T=Vh[e],this.k=1,this.resize(this.w,this.h,!0),this.again())}again(){this.frames&&this.render()}inset(e){this.insL=e||0,this.offset()}offset(){let e=this.insL||0;e?this.cam.setViewOffset(this.w,this.h,-e/2,0,this.w,this.h):this.cam.clearViewOffset()}resize(e,t,i){this.w=e,this.h=t;let s=Math.min(devicePixelRatio||1,this.T.dpr,Math.sqrt(rb/(e*t))),r=Math.max(2,Math.round(e*s)),a=Math.max(2,Math.round(t*s));if(r!==this.W||a!==this.H)this.W=r,this.H=a,this.r.setPixelRatio(1),this.r.setSize(r,a,!1),i=!0;else if(!i&&this.rt)return;this.insL&&this.offset(),this.inner(),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.cU.uAsp.value=e/t,this.onResize&&this.onResize(e,t)}inner(){let e=Math.min(1,Math.sqrt((this.px||this.T.px)/(this.W*this.H)))*this.k,t=Math.max(2,Math.round(this.W*e)),i=Math.max(2,Math.round(this.H*e)),s={type:ui,minFilter:Ut,magFilter:Ut,generateMipmaps:!1};[this.rt,...this.ch||[],...this.ub||[]].forEach(o=>o&&o.dispose()),this.rt=new Ot(t,i,{...s,samples:this.T.msaa,depthBuffer:!0,stencilBuffer:!1}),this.ch=[],this.ub=[];let r=t>>1,a=i>>1;for(let o=0;o<this.T.bloom;o++)r=Math.max(2,r>>(o?1:0)),a=Math.max(2,a>>(o?1:0)),this.ch.push(new Ot(r,a,{...s,depthBuffer:!1})),this.ub.push(new Ot(r,a,{...s,depthBuffer:!1}));this.iw=t,this.ih=i,this.cU.uPx.value.set(1/t,1/i,t,i),this.cU.uUp.value=e<.999?1:0,this.onInner&&this.onInner()}render(e=this.scene,t=this.cam,i=null){let s=this.r,r=this.look,a=this.cU;s.info.reset(),t.updateMatrixWorld(),Ee.uCam.value.setFromMatrixPosition(t.matrixWorld),s.setRenderTarget(this.rt),s.clear(!0,!0,!1),s.render(e,t),this.calls=s.info.render.calls,this.tris=s.info.render.triangles;let o=this.rt,l=this.ch.length;this.bright.m.uniforms.tS.value=o.texture,this.bright.m.uniforms.uPx.value.set(1/o.width,1/o.height),this.bright.draw(s,this.ch[0]);for(let h=1;h<l;h++)this.down.m.uniforms.tS.value=this.ch[h-1].texture,this.down.m.uniforms.uPx.value.set(1/this.ch[h-1].width,1/this.ch[h-1].height),this.down.draw(s,this.ch[h]);let c=this.ch[l-1];for(let h=l-2;h>=0;h--){let u=this.up.m.uniforms;u.tS.value=c.texture,u.tP.value=this.ch[h].texture,u.uPx.value.set(1/c.width,1/c.height),u.uK.value=1.15,this.up.draw(s,this.ub[h]),c=this.ub[h]}a.tS.value=this.rt.texture,a.tB.value=c.texture,a.uExp.value=r.exp,a.uBl.value=r.bloom*.3*5/l,a.uVig.value=r.vig,a.uSat.value=r.sat,a.uFade.value=r.fade,a.uBars.value=r.bars,a.uAb.value=r.ab,a.uFlash.value=r.flash,a.uDim.value=r.dim,this.comp.draw(s,i),s.setRenderTarget(null)}start(){if(this.running)return;this.running=!0,this.last=performance.now(),this.q.n=0;let e=t=>{if(!this.running)return;if(this.raf=requestAnimationFrame(e),document.hidden){this.last=t,this.q.n=0;return}let i=this.fpsCap||60,s=t-this.last;if(s<1e3/i-4)return;let r=Math.min(.1,s/1e3);this.last=t,this.watch(s,t),this.tick(r,t)};this.raf=requestAnimationFrame(e)}sync(){let e=this.r.getContext();e.bindFramebuffer(e.FRAMEBUFFER,null),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,this.px4||(this.px4=new Uint8Array(4)))}lighter(){this.cut=1,this.T={...this.T,msaa:this.T.msaa>2?2:0,bloom:Math.min(4,this.T.bloom)},this.inner()}stop(){this.running=!1,cancelAnimationFrame(this.raf)}tick(e){Ee.uTime.value+=e;for(let t of this.onFrame)t(e,Ee.uTime.value);this.render(),this.frames++}settle(e){this.q.quiet=Math.max(this.q.quiet,performance.now()+e),this.q.n=this.q.slow=0}watch(e,t){let i=this.q;if(!this.adapt||this.fpsCap||t<i.quiet)return;if(e>95){i.n=0;return}if(i.a[i.n++]=e,i.n<120)return;i.n=0;let s=Array.from(i.a).sort((a,o)=>a-o);s[60]>22.5&&s[24]>19?i.slow++:i.slow=0,!(i.slow<2)&&(i.slow=0,i.quiet=t+1500,this.k>.7?(this.k*=.86,this.inner()):this.T.msaa&&!this.cut?this.lighter():this.k>.5?(this.k*=.86,this.inner()):this.fpsCap0=1)}};var wi=Uint8Array,er=Uint16Array,ob=Int32Array,Id=new wi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ld=new wi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),lb=new wi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Dd=function(n,e){for(var t=new er(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new ob(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},Fd=Dd(Id,2),Nd=Fd.b,cb=Fd.r;Nd[28]=258,cb[258]=28;var Ud=Dd(Ld,0),hb=Ud.b,q1=Ud.r,Kh=new er(32768);for(Mt=0;Mt<32768;++Mt)wn=(Mt&43690)>>1|(Mt&21845)<<1,wn=(wn&52428)>>2|(wn&13107)<<2,wn=(wn&61680)>>4|(wn&3855)<<4,Kh[Mt]=((wn&65280)>>8|(wn&255)<<8)>>1;var wn,Mt,fa=(function(n,e,t){for(var i=n.length,s=0,r=new er(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new er(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new er(1<<e);var l=15-e;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=e-n[s],u=a[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Kh[u]>>l]=c}else for(o=new er(i),s=0;s<i;++s)n[s]&&(o[s]=Kh[a[n[s]-1]++]>>15-n[s]);return o}),da=new wi(288);for(Mt=0;Mt<144;++Mt)da[Mt]=8;var Mt;for(Mt=144;Mt<256;++Mt)da[Mt]=9;var Mt;for(Mt=256;Mt<280;++Mt)da[Mt]=7;var Mt;for(Mt=280;Mt<288;++Mt)da[Mt]=8;var Mt,Od=new wi(32);for(Mt=0;Mt<32;++Mt)Od[Mt]=5;var Mt;var ub=fa(da,9,1);var fb=fa(Od,5,1),qh=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Ji=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Xh=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},db=function(n){return(n+7)/8|0},pb=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new wi(n.subarray(e,t))};var mb=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Zi=function(n,e,t){var i=new Error(e||mb[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Zi),!t)throw i;return i},gb=function(n,e,t,i){var s=n.length,r=i?i.length:0,a=s*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,g=e.d,v=e.m,p=e.n;if(!s||h&&!d)return o?new wi(0):t.subarray(0,e.b||0);o&&(t=new wi(s*3));var m=function(ke){var et=t.length;if(ke>et){var ht=new wi(Math.max(et*2,ke));ht.set(t),t=ht}};do{if(!d){h=Ji(n,u,1);var b=Ji(n,u+1,3);if(u+=3,b)if(b==1)d=ub,g=fb,v=9,p=5;else if(b==2){var M=Ji(n,u,31)+257,x=Ji(n,u+10,15)+4,S=M+Ji(n,u+5,31)+1;u+=14;for(var R=new wi(S),A=new wi(19),C=0;C<x;++C)A[lb[C]]=Ji(n,u+C*3,7);u+=x*3;for(var I=qh(A),L=(1<<I)-1,O=fa(A,I,1),C=0;C<S;){var k=O[Ji(n,u,L)];u+=k&15;var _=k>>4;if(_<16)R[C++]=_;else{var q=0,H=0;for(_==16?(H=3+Ji(n,u,3),u+=2,q=R[C-1]):_==17?(H=3+Ji(n,u,7),u+=3):_==18&&(H=11+Ji(n,u,127),u+=7);H--;)R[C++]=q}}var Z=R.subarray(0,M),V=R.subarray(M);v=qh(Z),p=qh(V),d=fa(Z,v,1),g=fa(V,p,1)}else Zi(1);else{var _=db(u)+4,y=n[_-4]|n[_-3]<<8,E=_+y;if(E>s){l&&Zi(0);break}c&&m(f+y),t.set(n.subarray(_,Math.min(E,_+t.length-f)),f),e.b=f+=y,e.p=u=E*8,e.f=h;continue}if(u>a){l&&Zi(0);break}}c&&m(f+131072);for(var $=(1<<v)-1,he=(1<<p)-1,Se=u;;Se=u){var q=d[Xh(n,u)&$],He=q>>4;if(u+=q&15,u>a){l&&Zi(0);break}if(q||Zi(2),He<256)t[f++]=He;else if(He==256){Se=u,d=null;break}else{var K=He-254;if(He>264){var C=He-257,ue=Id[C];K=Ji(n,u,(1<<ue)-1)+Nd[C],u+=ue}var Te=g[Xh(n,u)&he],Ne=Te>>4;Te||Zi(3),u+=Te&15;var V=hb[Ne];if(Ne>3){var ue=Ld[Ne];V+=Xh(n,u)&(1<<ue)-1,u+=ue}if(u>a){l&&Zi(0);break}c&&m(f+131072);var ve=f+K;if(f<V){var Oe=r-V,Et=Math.min(V,ve);for(Oe+f<0&&Zi(3);f<Et;++f)t[f]=i[Oe+f]}for(;f<ve;++f)t[f]=t[f-V]}}e.l=d,e.p=Se,e.b=f,e.f=h,d&&(h=1,e.m=v,e.d=g,e.n=p)}while(!h&&(c||f<t.length));return f!=t.length&&o?pb(t,0,f):t.subarray(0,f)};var vb=new wi(0);var xb=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Zi(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},bb=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function kd(n,e){var t=xb(n),i=n.length-t-8,s=bb(n);return(i<0||s>i*1032)&&Zi(6,"invalid gzip data"),gb(n.subarray(t,-8),{i:2},e&&e.out||new wi(s),e&&e.dictionary)}var yb=typeof TextDecoder<"u"&&new TextDecoder,_b=0;try{yb.decode(vb,{stream:!0}),_b=1}catch{}var Xl=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),_=0;_<m.length;++_){var y=m.charCodeAt(_);b[_]=y>96?y-97:y>64?y-39:y+4}for(var E=0,_=0;_<m.length;++_)b[E++]=b[_]<60?i[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,E)}function l(m,b,_,y,E,M,x){var S=m.exports.sbrk,R=y+3&-4,A=S(R*E),C=S(M.length),I=new Uint8Array(m.exports.memory.buffer);I.set(M,C);var L=b(A,y,E,C,M.length);if(L==0&&x&&x(A,R,E),_.set(I.subarray(A,A+y*E)),S(A-S(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(_){var y=_.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function g(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+l.toString()+p.toString(),_=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(_),E=u.length;E<m;++E)u[E]=d(y);for(var E=m;E<u.length;++E)u[E].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function v(m,b,_,y,E){for(var M=u[0],x=1;x<u.length;++x)u[x].pending<M.pending&&(M=u[x]);return new Promise(function(S,R){var A=new Uint8Array(_),C=++f;M.pending+=m,M.requests[C]={resolve:S,reject:R},M.object.postMessage({id:C,count:m,size:b,source:A,mode:y,filter:E},[A.buffer])})}function p(m){var b=m.data;self.ready.then(function(_){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);l(_,_.exports[b.mode],y,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(E){self.postMessage({id:b.id,count:b.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,b,_,y,E){l(r,r.exports.meshopt_decodeVertexBuffer,m,b,_,y,r.exports[c[E]])},decodeIndexBuffer:function(m,b,_,y){l(r,r.exports.meshopt_decodeIndexBuffer,m,b,_,y)},decodeIndexSequence:function(m,b,_,y){l(r,r.exports.meshopt_decodeIndexSequence,m,b,_,y)},decodeGltfBuffer:function(m,b,_,y,E,M){l(r,r.exports[h[E]],m,b,_,y,r.exports[c[M]])},decodeGltfBufferAsync:function(m,b,_,y,E){return u.length>0?v(m,b,_,h[y],c[E]):a.then(function(){var M=new Uint8Array(m*b);return l(r,r.exports[h[y]],M,m,b,_,r.exports[c[E]]),M})}}})();var di={};di.supported=!0;di.ready=Promise.resolve();function Ei(n){if(!n)throw new Error("Assertion failed")}function Kl(n){return n>>>1^-(n&1)}di.decodeVertexBuffer=(n,e,t,i,s)=>{Ei(i[0]===160||i[0]===161);let r=i[0]&15,a=Math.min(8192/t&-16,256),o=new Uint8Array(a*t),l=r===0?t:t+t/4,c=i.length-l,h=i.slice(c,c+t),u=r===0?null:i.slice(c+t,c+l),f=1,d=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let v=0;v<e;v+=a){let p=Math.min(e-v,a),m=(p+15&-16)>>>4,b=(m+3&-4)>>>2,_=f;f+=r===0?0:t/4,o.fill(0);for(let y=0;y<t;y++){let E=y*p,M=r===0?0:i[_+(y>>>2)]>>>((y&3)<<1)&3;if(M===2)continue;if(M===3){o.set(i.subarray(f,f+p),E),f+=p;continue}let x=f;f+=b;for(let S=0;S<m;S++){let R=i[x+(S>>>2)]>>>((S&3)<<1)&3,A=d[r===0?0:M+1][R],C=E+(S<<4);if(A!==0)if(A===1){let I=f;f+=2;for(let L=0;L<16;L++){let O=L&7,k=i[I+(L>>>3)]>>>O&1;k===1&&(k=i[f++]),o[C+L]=k}}else if(A===2){let I=f;f+=4;for(let L=0;L<16;L++){let O=6-((L&3)<<1),k=i[I+(L>>>2)]>>>O&3;k===3&&(k=i[f++]),o[C+L]=k}}else if(A===4){let I=f;f+=8;for(let L=0;L<16;L++){let O=4-((L&1)<<2),k=i[I+(L>>>1)]>>>O&15;k===15&&(k=i[f++]),o[C+L]=k}}else o.set(i.subarray(f,f+16),C),f+=16}}for(let y=0;y<p;y++){let E=v+y;for(let M=0;M<t;M+=4){let x=r===0?0:u[M>>>2]&3;if(Ei(x!==3),x===0)for(let S=M;S<M+4;S++){let R=Kl(o[S*p+y]),A=h[S]+R&255,C=E*t+S;n[C]=h[S]=A}else if(x===1)for(let S=M;S<M+4;S+=2){let R=Kl(o[S*p+y]+(o[(S+1)*p+y]<<8)),A=h[S]+(h[S+1]<<8);A=A+R&65535;let C=E*t+S;n[C]=h[S]=A&255,n[C+1]=h[S+1]=A>>>8}else if(x===2){let S=M,R=o[S*p+y]+(o[(S+1)*p+y]<<8)+(o[(S+2)*p+y]<<16)+(o[(S+3)*p+y]<<24),A=h[S]+(h[S+1]<<8)+(h[S+2]<<16)+(h[S+3]<<24),C=u[M>>>2]>>>4;A=A^(R>>>C|R<<32-C);let I=E*t+S;n[I]=h[S]=A&255,n[I+1]=h[S+1]=A>>>8&255,n[I+2]=h[S+2]=A>>>16&255,n[I+3]=h[S+3]=A>>>24}}}}let g=Math.max(l,r===0?32:24);if(Ei(f==i.length-g),s==="OCTAHEDRAL"){Ei(t===4||t===8);let v=new(t===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,e*4),p=t===4?127:32767;for(let m=0;m<e*4;m+=4){let b=v[m+0],_=v[m+1],y=v[m+2];b/=y,_/=y;let E=1-Math.abs(b)-Math.abs(_),M=Math.max(-E,0);b-=b>=0?M:-M,_-=_>=0?M:-M;let x=p/Math.sqrt(b*b+_*_+E*E);v[m+0]=Math.round(b*x),v[m+1]=Math.round(_*x),v[m+2]=Math.round(E*x)}}else if(s==="QUATERNION"){Ei(t===8);let v=new Int16Array(n.buffer,n.byteOffset,e*4);for(let p=0;p<e*4;p+=4){let m=v[p+3],b=m&3,_=Math.SQRT1_2/(m|3),y=v[p+0]*_,E=v[p+1]*_,M=v[p+2]*_,x=Math.sqrt(Math.max(0,1-y*y-E*E-M*M));v[p+(b+1)%4]=Math.round(y*32767),v[p+(b+2)%4]=Math.round(E*32767),v[p+(b+3)%4]=Math.round(M*32767),v[p+(b+0)%4]=Math.round(x*32767)}}else if(s==="EXPONENTIAL"){Ei((t&3)===0);let v=new Uint32Array(1),p=new Float32Array(v.buffer),m=new Int32Array(n.buffer,n.byteOffset,e*(t/4)),b=new Float32Array(n.buffer,n.byteOffset,e*(t/4));for(let _=0;_<e*(t/4);_++){let y=m[_],E=y>>24,M=y<<8>>8;v[0]=E+127<<23,b[_]=p[0]*M}}else if(s==="COLOR"){Ei(t===4||t===8);let v=(1<<t*2)-1,p=new(t===4?Uint8Array:Uint16Array)(n.buffer,n.byteOffset,e*4),m=new(t===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,e*4);for(let b=0;b<e*4;b+=4){let _=p[b+0],y=m[b+1],E=m[b+2],M=p[b+3],S=(1<<31-Math.clz32(M)+1)-1,R=_+y-E,A=_+E,C=_-y-E,I=M&S>>1;I=I<<1|I&1;let L=v/S;p[b+0]=Math.round(R*L),p[b+1]=Math.round(A*L),p[b+2]=Math.round(C*L),p[b+3]=Math.round(I*L)}}};function fs(n,e){return n[n.offset-1-e&n.length-1]}function Wt(n,e){let t=n.offset;n[t]=e,n.offset=t+1&n.length-1}di.decodeIndexBuffer=(n,e,t,i)=>{Ei(i[0]===225),Ei(e%3===0),Ei(t===2||t===4);let s;t===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=e/3,a=1,o=a+r,l=i.length-16;function c(){let p=0;for(let m=0;;m+=7){let b=i[o++];if(p|=(b&127)<<m,b<128)return p}}let h=0,u=0,f=new Uint32Array(32),d=new Uint32Array(16);f.offset=0,d.offset=0;function g(p){return u+=Kl(p)}let v=0;for(let p=0;p<r;p++){let m=i[a++],b=m>>>4,_=m&15;if(b<15){let y=fs(f,(b<<1)+0),E=fs(f,(b<<1)+1),M=-1;if(_===0)M=h++,Wt(d,M);else if(_<13)M=fs(d,_);else if(_===13)M=--u,Wt(d,M);else if(_===14)M=++u,Wt(d,M);else if(_===15){let x=c();M=g(x),Wt(d,M)}Wt(f,E),Wt(f,M),Wt(f,M),Wt(f,y),s[v++]=y,s[v++]=E,s[v++]=M}else{let y=-1,E=-1,M=-1;if(_<14){let x=i[l+_],S=x>>>4,R=x&15;y=h++,S===0?E=h++:E=fs(d,S-1),R===0?M=h++:M=fs(d,R-1),Wt(d,y),S===0&&Wt(d,E),R===0&&Wt(d,M)}else{let x=i[o++];x===0&&(h=0);let S=x>>>4,R=x&15;_===14?y=h++:y=g(c()),S===0?E=h++:S===15?E=g(c()):E=fs(d,S-1),R===0?M=h++:R===15?M=g(c()):M=fs(d,R-1),Wt(d,y),(S===0||S===15)&&Wt(d,E),(R===0||R===15)&&Wt(d,M)}Wt(f,y),Wt(f,E),Wt(f,E),Wt(f,M),Wt(f,M),Wt(f,y),s[v++]=y,s[v++]=E,s[v++]=M}}};di.decodeIndexSequence=(n,e,t,i)=>{Ei(i[0]===209),Ei(t===2||t===4);let s;t===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let h=i[r++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<e;l++){let c=a(),h=c&1,u=Kl(c>>>1);s[l]=o[h]+=u}};di.decodeGltfBuffer=(n,e,t,i,s,r)=>{let a={ATTRIBUTES:di.decodeVertexBuffer,TRIANGLES:di.decodeIndexBuffer,INDICES:di.decodeIndexSequence};Ei(a[s]!==void 0),a[s](n,e,t,i,r)};di.decodeGltfBufferAsync=(n,e,t,i,s)=>{let r=new Uint8Array(n*e);return di.decodeGltfBuffer(r,n,e,t,i,s),Promise.resolve(r)};var zd="",pa=null,Bd=null;function Hd(n){zd=n}function Mb(n){return zd+n}async function Sb(){if(pa)return pa;try{await Xl.ready,pa=Xl.supported?Xl:di}catch{pa=di}return pa}async function wb(n){let e=new Uint8Array(n);if(e[0]!==31||e[1]!==139)return n;if(typeof DecompressionStream<"u"){let i=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"));return await new Response(i).arrayBuffer()}let t=kd(e);return t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength)}async function Gd(n){let e=await fetch(Mb(n));if(!e.ok)throw new Error(n+" "+e.status);let t=await e.arrayBuffer();return Bd&&Bd(n,t.byteLength),t}async function ma(n){let[e,t]=await Promise.all([Gd(n).then(wb),Sb()]),i=new DataView(e),s=i.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,s))),a=8+s,o={scales:r.scales,geo:{}},l=(c,h,[u,f])=>{let d=new Uint8Array(c*h);return t.decodeVertexBuffer(d,c,h,new Uint8Array(e,a+u,f)),d};for(let c of r.meshes){let h=new _t,u=c.n,f=c.a,d=new Uint16Array(l(u,8,f.p).buffer),g=new Float32Array(u*3);for(let m=0;m<u;m++)for(let b=0;b<3;b++)g[m*3+b]=d[m*4+b]/65535*c.ext[b]+c.min[b];h.setAttribute("position",new bt(g,3)),f.u&&h.setAttribute("uv",new bt(new Uint16Array(l(u,4,f.u).buffer),2,!0)),f.c&&h.setAttribute("color",new bt(l(u,4,f.c),4,!0)),f.n&&h.setAttribute("normal",new bt(new Int8Array(l(u,4,f.n).buffer),4,!0)),f.j&&(h.setAttribute("skinIndex",new bt(l(u,4,f.j),4)),h.setAttribute("skinWeight",new bt(l(u,4,f.w),4,!0)));let v=new Uint8Array(c.i*4);t.decodeIndexBuffer(v,c.i,4,new Uint8Array(e,a+c.I[0],c.I[1]));let p=new Uint32Array(v.buffer);u<65536&&(p=Uint16Array.from(p)),h.setIndex(new bt(p,1)),h.boundingBox=new Ki(new D(...c.min),new D(c.min[0]+c.ext[0],c.min[1]+c.ext[1],c.min[2]+c.ext[2])),h.boundingSphere=new Li,h.boundingBox.getBoundingSphere(h.boundingSphere),o.geo[c.name]=h}return o}async function ga(n,e={}){let t=await Gd(n),i=/\.webp$/.test(n)?"image/webp":/\.png$/.test(n)?"image/png":"image/jpeg",s=new Blob([t],{type:i}),r;try{r=await createImageBitmap(s,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{r=await new Promise((l,c)=>{let h=new Image;h.onload=()=>l(h),h.onerror=c,h.src=URL.createObjectURL(s)})}let a=new Qt(r);return a.flipY=!1,a.colorSpace=Si,a.generateMipmaps=e.mip!==!1,a.minFilter=e.mip===!1?Ut:Ni,a.magFilter=Ut,a.anisotropy=e.aniso||4,e.repeat&&(a.wrapS=a.wrapT=vi),e.wrapS&&(a.wrapS=vi),a.needsUpdate=!0,a}var xa=(n=0,e=0,t=0)=>new D(n,e,t),va=(n,e,t)=>Math.min(t,Math.max(e,n)),En=(n,e,t)=>n+(e-n)*t,Vd={io:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,out:n=>1-Math.pow(1-n,3),in:n=>n*n*n,back:n=>1+2.7*Math.pow(n-1,3)+1.7*Math.pow(n-1,2)},Wd={hips:[0,.55,0,null],chest:[0,.95,0,"hips"],armL:[.52,1.2,.05,"chest"],armR:[-.52,1.2,.05,"chest"],legL:[.37,.42,.04,"hips"],legR:[-.37,.42,.04,"hips"],t1:[0,.6,-.42,"hips"],t2:[0,.5,-.86,"t1"],t3:[0,.47,-1.3,"t2"],t4:[0,.62,-1.72,"t3"]},tr=[0,1.42,0],jl={"":["#ff8fc4","#ff9ccb","#ffd9ea","#ff5f9e","#f06cb4","#ff8ac6","#a04df0","#120a1e",0],lagoon:["#5fb4ff","#7fc6ff","#d6f0ff","#3f86ff","#4aa0f0","#3fd0ff","#5a6bff","#0c1230",0],mint:["#6fdcae","#8fe8c4","#e0fbef","#3fc890","#5cc8a0","#3fe0b0","#5fb8ff","#0a2018",0],sunset:["#ff9c6c","#ffb084","#ffe8d4","#ff5f5f","#ff7f5c","#ff7a59","#ffd36b","#2a0f10",0],ice:["#b4e2ff","#d0efff","#ffffff","#7cc4ff","#9cd6ff","#9fd6ff","#ffffff","#10243c",6],golden:["#e8a62e","#ffc648","#fff1b8","#f08a20","#c98a1f","#ffd36b","#ff9a4d","#2a1806",1],aurora:["#58dcc0","#6fe6d0","#eafff6","#5fe0b0","#c58bff","#7cf0c2","#c58bff","#0c1c2a",7],nebula:["#a86cf0","#c58bff","#efe4ff","#ff7ac8","#5a4ad8","#c58bff","#5fe0e6","#160a30",7],lava:["#4a120c","#5a160e","#ffb066","#ff5a2a","#2a0806","#ff7a1a","#ffd36b","#ffd9a0",3],galaxy:["#3b2496","#4a2fb4","#6b5ad8","#ff7ad8","#24166a","#7f9cff","#ff7ab6","#f4f0ff",2],neon:["#15102a","#1b1436","#271c4e","#ff5ef0","#15102a","#ff5ef0","#4fd6ff","#7ff0ff",4],shadow:["#2a2140","#352a52","#4a3c70","#7a5ad8","#241a38","#6b4ad8","#2a1a5a","#d6bcff",0],chrome:["#a9b4cc","#c9d2e6","#e6ebf5","#4fd6ff","#8a94b8","#4fd6ff","#7f9cff","#0a1420",1],holo:["#ffb4e0","#ffc8ea","#ffffff","#ff9ad5","#b9a4ff","#ff9ad5","#7f9cff","#1a1030",5],starlight:["#ffe2a8","#fff0cc","#ffffff","#ffc56b","#ffd88a","#ffd36b","#fff6c4","#3a2408",2],scholar:["#4a6cff","#6484ff","#dfe6ff","#ffd36b","#3a54d0","#ffd36b","#ffb347","#0c1230",0],champion:["#dc2c46","#ee4a60","#ffd9de","#ffd36b","#b01e34","#ffd36b","#ff9a4d","#22060a",0]},Eb=`precision highp float;in vec3 vN,vW,vO;in vec3 vA;out vec4 o;
uniform vec3 uCol,uCol2,uBelly,uCheek,uKeyD,uKeyC,uAmbU,uAmbD,uRimC,uRimD;uniform float uPart,uFogOn,uFx,uFlash;${wt}${Dt}
vec3 hsv(float h){return .55+.45*cos(6.2831853*(h+vec3(0.,.33,.67)));}
void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(!gl_FrontFacing)n=-n;vec3 a=uCol;float em=0.;vec3 emc=vec3(0.);
  if(uPart<.5){ /* head */ float c1=length((vO-vec3(.80,1.80,.80))*vec3(1.,1.35,.8)),c2=length((vO-vec3(-.80,1.80,.80))*vec3(1.,1.35,.8));float c=smoothstep(.34,.12,min(c1,c2));a=mix(a,uCheek,c*.62);a=mix(a,uCol2,smoothstep(2.35,1.45,vO.y)*.35);}
  else if(uPart<1.5){ /* body */ float b=length((vO.xy-vec2(0.,.96))/vec2(.44,.60));a=mix(a,uBelly,smoothstep(1.04,.93,b)*smoothstep(.05,.22,vO.z));a=mix(a,uCol2,smoothstep(-.6,-2.1,vO.z)*.8);}
  else { /* gill: base to tip */ float t=clamp(vO.x/1.0,0.,1.);a=mix(uCol,uCol2,smoothstep(.12,.72,t));a*=.92+.12*sin(vO.x*26.)*smoothstep(.2,.5,t)*.35;}
  float gloss=.22;float metal=0.;
  if(uFx>.5&&uFx<1.5){metal=1.;gloss=1.4;}
  else if(uFx<2.5&&uFx>1.5){vec3 q=vO*9.;vec3 id=floor(q);float s=h31(id);vec3 c=fract(q)-.5-(h33(id)-.5)*.5;float st=smoothstep(.10,.02,length(c))*step(.80,s);emc+=vec3(1.,.95,1.)*st*(1.2+sin(uTime*3.+s*40.));emc+=mix(vec3(.5,.1,.6),vec3(.1,.3,.8),vnoise(vO*2.))*smoothstep(.45,.8,fbm(vO*2.2,4))*.35;}
  else if(uFx<3.5&&uFx>2.5){float r=fbm(vO*3.2+vec3(0.,-uTime*.05,0.),4);float k=1.-smoothstep(0.,.05,abs(r-.5));emc+=vec3(1.,.33,.06)*k*1.8+vec3(1.,.7,.2)*spow(k,4.)*1.4;}
  else if(uFx<4.5&&uFx>3.5){gloss=.5;}
  else if(uFx<5.5&&uFx>4.5){float h=dot(n,v)*1.1+vO.y*.35+uTime*.12;a=mix(a,hsv(h),.62);gloss=.9;metal=.35;}
  else if(uFx<6.5&&uFx>5.5){gloss=.9;a=mix(a,vec3(1.),spow(1.-max(dot(n,v),0.),2.)*.6);}
  else if(uFx>6.5){float w=fbm(vO*1.3+vec3(0.,uTime*.22,uTime*.1),4);a=mix(a,mix(uCol2,uCheek,w),smoothstep(.35,.75,w)*.75);}
  float ao=.35+.65*vA.r;float d=dot(n,uKeyD);float w=clamp((d+.55)/1.55,0.,1.);w=w*w*(3.-2.*w);
  vec3 sss=mix(vec3(1.,.42,.62),vec3(1.),smoothstep(.05,.75,w));
  vec3 key=uKeyC*w*sss,amb=mix(uAmbD,uAmbU,n.y*.5+.5);float nv=max(dot(n,v),0.);float f=spow(1.-nv,2.4);
  vec3 c=a*(key+amb)*ao;vec3 h=normalize(v+uKeyD);float sp=spow(max(dot(n,h),0.),34.)*gloss+spow(max(dot(n,h),0.),7.)*gloss*.18;
  c+=uKeyC*sp*(metal>.0?mix(vec3(1.),a*1.6,metal):vec3(1.));if(metal>0.){vec3 r=reflect(-v,n);c=mix(c,a*(skyGrad(r)*2.4+uKeyC*spow(max(dot(r,uKeyD),0.),6.)*1.6+amb),metal*.62);}
  float rd=.30+.70*clamp(dot(n,uRimD)*.75+.35,0.,1.);c+=uRimC*f*rd*ao;c+=a*uRimC*f*.35;
  if(uFx>3.5&&uFx<4.5)c+=mix(vec3(1.,.35,.95),vec3(.3,.85,1.),smoothstep(-.4,.6,n.x))*spow(1.-nv,1.7)*1.7;
  c+=emc+uFlash*vec3(1.);
  o=vec4(mix(c,applyFog(c,vW),uFogOn),1.);}`,Tb=`
#include <common>
#include <skinning_pars_vertex>
in vec4 color;out vec3 vN,vW,vO,vA;
void main(){vO=position;vA=color.rgb;vec3 objectNormal=vec3(normal);vec3 transformed=vec3(position);
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*objectNormal);gl_Position=projectionMatrix*viewMatrix*w;}`,Oi={uKeyD:{value:xa(-.42,.52,.74).normalize()},uKeyC:{value:oe("#f4e6ff",.66)},uAmbU:{value:oe("#7a70ff",.28)},uAmbD:{value:oe("#5a3aa0",.22)},uRimC:{value:oe("#b09cff",.72)},uRimD:{value:xa(.62,.45,-.62).normalize()}},ir=class n{constructor(e,t={}){this.A=e,this.o=t,this.group=new st,this.root=new st,this.group.add(this.root),this.fogOn={value:t.fog===!1?0:1},this.fx={value:0},this.flash={value:0},this.U={body:{value:oe("#fff")},head:{value:oe("#fff")},belly:{value:oe("#fff")},cheek:{value:oe("#fff")},tail:{value:oe("#fff")},g1:{value:oe("#fff")},g2:{value:oe("#fff")},eye:{value:oe("#000")}};let i=(g,v,p)=>new Ve({glslVersion:Ze,side:g>1.5?Ct:_i,vertexShader:Tb,fragmentShader:Eb,uniforms:Object.assign({},Ee,Oi,{uCol:v,uCol2:p,uBelly:this.U.belly,uCheek:this.U.cheek,uPart:{value:g},uFogOn:this.fogOn,uFx:this.fx,uFlash:this.flash})}),s=this.B={},r=[];for(let g in Wd){let[v,p,m,b]=Wd[g],_=new Us;_.name=g,_.rest=xa(v,p,m),s[g]=_,r.push(_),b?(_.position.set(v,p,m).sub(s[b].rest),s[b].add(_)):(_.position.set(v,p,m),this.root.add(_)),_.p0=_.position.clone()}let a=r.map(g=>new tt().makeTranslation(-g.rest.x,-g.rest.y,-g.rest.z));this.bodyMesh=new Er(e.geo.body,i(1,this.U.body,this.U.tail)),this.bodyMesh.frustumCulled=!1,this.root.add(this.bodyMesh),this.bodyMesh.bind(new Ar(r,a),new tt);let o=this.head=new st;o.position.set(tr[0],tr[1],tr[2]).sub(s.chest.rest),s.chest.add(o);let l=this.headIn=new st;l.position.set(-tr[0],-tr[1],-tr[2]),o.add(l),this.headMesh=new ae(e.geo.head,i(0,this.U.head,this.U.body)),l.add(this.headMesh),this.gills=[];let c=i(2,this.U.g1,this.U.g2);for(let g of[1,-1])[[.86,2.7,-.22,.62,.42,1],[1.05,2.24,-.26,.05,.5,1.08],[.98,1.8,-.16,-.55,.4,.95]].forEach((v,p)=>{let m=new ae(e.geo.gill,c),b=new st;b.position.set(g*(v[0]-.14),v[1],v[2]),m.scale.set(v[5],v[5],v[5]*1),b.add(m),b.g={s:g,i:p,up:v[3],back:v[4]},b.scale.x=g,l.add(b),this.gills.push(b)});this.eyes=[];let h=this.eyeMat=new Ve({glslVersion:Ze,uniforms:Object.assign({},Ee,Oi,{uE:this.U.eye,uLook:{value:new ne},uStarEye:{value:0},uFogOn:this.fogOn}),vertexShader:"out vec3 vP,vN,vW;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec3 vP,vN,vW;out vec4 o;uniform vec3 uE,uKeyC;uniform vec2 uLook;uniform float uFogOn,uStarEye;${wt}${Dt}
void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);vec2 p=vP.xy-uLook*.16;float l=dot(uE,vec3(.33));vec3 c=uE;vec3 iris=mix(vec3(.10,.04,.26),vec3(.30,.13,.62),clamp(-p.y*.8+.1,0.,1.));c=mix(c,iris,smoothstep(.72,.1,length(p-vec2(0.,-.72)))*(l<.3?.75:.0));
  float h1=smoothstep(.30,.22,length((p-vec2(-.26,.40))*vec2(1.,.92))),h2=smoothstep(.15,.09,length(p-vec2(.30,-.30))),h3=smoothstep(.07,.03,length(p-vec2(-.05,-.52)));c=mix(c,vec3(1.35),max(h1,h2*.85));c+=h3*.4;
  if(l>.3)c=uE*1.3*(1.-.5*smoothstep(.2,1.,length(p)))+h1*.6;
  float f=spow(1.-max(dot(n,v),0.),3.);c+=skyGrad(reflect(-v,n))*(.25+f*1.4);o=vec4(mix(c,applyFog(c,vW),uFogOn),1.);}`});for(let g of[1,-1]){let v=new st,p=new ae(n.sph||(n.sph=new ti(1,28,20)),h);v.position.set(g*.45,2.17,.935),v.lookAt(v.position.clone().add(xa(g*.3,.16,.95))),p.scale.set(.172,.215,.09),v.add(p),v.m=p,l.add(v),this.eyes.push(v)}let u="out vec2 vU;out vec3 vW;void main(){vU=uv*2.-1.;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}";this.lid={uK:{value:0},uC:{value:oe("#3a1030")}};let f=new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:Object.assign({},Ee,this.lid,{uFogOn:this.fogOn}),vertexShader:u,fragmentShader:`precision highp float;in vec2 vU;in vec3 vW;out vec4 o;uniform float uK,uFogOn;uniform vec3 uC;${wt}${Dt}
void main(){vec2 p=vU*vec2(1.,1.);float k=clamp(uK,-1.,1.);float x=p.x/.62;float y=p.y-k*(.26-.52*x*x)*.72-(.04);float w=.092*(1.-.45*x*x);float a=smoothstep(w,w-.05,abs(y))*smoothstep(1.02,.90,abs(x));if(a<.01)discard;o=vec4(mix(uC,applyFog(uC,vW),uFogOn),a);}`});this.lids=["eyeL","eyeR"].map(g=>{let v=new ae(e.geo[g],f);return v.visible=!1,v.renderOrder=3,l.add(v),v}),this.mo={uOpen:{value:.8},uSmile:{value:1},uWide:{value:1},uInk:{value:oe("#4a1030")}};let d=new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:Object.assign({},Ee,Oi,this.mo,{uFogOn:this.fogOn}),vertexShader:u,fragmentShader:`precision highp float;in vec2 vU;in vec3 vW;out vec4 o;uniform float uOpen,uSmile,uWide,uFogOn;uniform vec3 uInk,uKeyC;${wt}${Dt}
void main(){float w=.62*uWide;float x=vU.x/w;float ax=abs(x);float top=.36+uSmile*(.24*x*x-.10);float bot=top-uOpen*1.05*sqrt(max(0.,1.-x*x))*(.72+.28*(1.-x*x));
  float e=fwidth(vU.y)*1.2+.012;float lw=.050+.02*(1.-uOpen);float ins=smoothstep(-e,e,top-vU.y)*smoothstep(-e,e,vU.y-bot)*step(ax,1.);
  float line=smoothstep(lw+e,lw-e,abs(vU.y-top))*smoothstep(1.06,.98,ax)*(1.-smoothstep(.05,.22,uOpen));float cap=smoothstep(lw+e*1.5,lw-e,length(vec2((ax-1.)*w,vU.y-(.36+uSmile*.14))));
  float rimm=smoothstep(.055+e,.055-e,min(abs(vU.y-top),abs(vU.y-bot)))*step(ax,1.)*smoothstep(.02,.12,uOpen);
  vec3 c=mix(vec3(.20,.012,.05),vec3(.42,.03,.09),smoothstep(bot,top,vU.y));float tg=smoothstep(.02,-.02,length((vU-vec2(0.,bot+.02))/vec2(w*.62,max(.02,uOpen*.40)))-1.);c=mix(c,vec3(.95,.22,.34),tg);c=mix(c,uInk*.6,rimm*.7);
  float a=max(ins,max(line,cap*(1.-smoothstep(.0,.9,uOpen)*.0)));if(ins<.5)c=uInk;if(a<.01)discard;o=vec4(mix(c,applyFog(c,vW),uFogOn),a);}`});this.mouth=new ae(e.geo.mouth,d),this.mouth.renderOrder=3,l.add(this.mouth),this.badge=this.makeBadge(),s.chest.add(this.badge),this.acc=new st,this.accBody=new st,l.add(this.acc),s.chest.add(this.accBody),this.s={yaw:0,pitch:0,roll:0,tyaw:0,tpitch:0,blink:0,nextBlink:1.5,talk:0,act:null,t:Math.random()*10,fly:0,tfly:0,mood:"happy",open:.8,smile:1,wide:1,eye:1,lid:0,idleLook:0,sq:1},this.setSkin(""),this.setMood("happy")}makeBadge(){let e=new st,t=.055,i=[[0,.27],[-.25,-.17],[.25,-.17]],s=(h,u,f)=>{let d=new f,g=i.map(([v,p])=>[v*h,(p+.025)*h-.025]);for(let v=0;v<3;v++){let p=g[v],m=g[(v+1)%3],b=g[(v+2)%3],_=[m[0]-p[0],m[1]-p[1]],y=Math.hypot(..._),E=[b[0]-m[0],b[1]-m[1]],M=Math.hypot(...E),x=[p[0]+_[0]*u/y,p[1]+_[1]*u/y],S=[m[0]-_[0]*u/y,m[1]-_[1]*u/y],R=[m[0]+E[0]*u/M,m[1]+E[1]*u/M];v||d.moveTo(...x),d.lineTo(...S),d.quadraticCurveTo(m[0],m[1],...R)}return d},r=s(1,t*1.6,_n),a=s(.46,t*.6,Dn);r.holes.push(new Dn(a.getPoints(8).reverse()));let o=new Ve({glslVersion:Ze,uniforms:Object.assign({},Ee,Oi,{uFogOn:this.fogOn}),vertexShader:"out vec3 vN,vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec3 vN,vW;out vec4 o;uniform vec3 uKeyD,uKeyC,uAmbU;uniform float uFogOn;${wt}${Dt}
void main(){vec3 n=normalize(vN),v=normalize(uCam-vW),r=reflect(-v,n);vec3 a=vec3(1.,.50,.045);float d=max(dot(n,uKeyD),0.);vec3 c=a*(uKeyC*(d*.75+.14)+uAmbU*.25)+vec3(1.,.80,.42)*spow(max(dot(r,uKeyD),0.),9.)*.85+vec3(1.,.9,.7)*spow(max(dot(n,normalize(v+uKeyD)),0.),60.)*.9+a*skyGrad(r)*1.1;o=vec4(mix(c,applyFog(c,vW),uFogOn),1.);}`}),l={depth:.035,bevelEnabled:!0,bevelSize:.016,bevelThickness:.016,bevelSegments:2,curveSegments:6};e.add(new ae(new Fn(r,l),o));let c=new ae(new fi(.3,.05,.05),o);return c.position.set(0,-.045,.028),e.add(c),e.position.set(0,1.03,.6).sub(this.B.chest.rest),e.rotation.x=-.16,e.scale.setScalar(.86),this.badgeMat=o,e}setSkin(e){let t=jl[e]||jl[""],i=this.U;["body","head","belly","cheek","tail","g1","g2","eye"].forEach((a,o)=>i[a].value.copy(oe(t[o]))),this.fx.value=t[8],this.skin=e||"";let r=["lava","galaxy","neon","shadow"].includes(this.skin);this.lid.uC.value.copy(oe(r?"#ffd6ef":"#3a1030")),this.mo.uInk.value.copy(oe(r?"#ffd6ef":"#4a1030"))}setMood(e){let t={happy:[.72,1,1,1,0],calm:[0,.9,.72,1,0],excited:[1,1.1,1.08,0,1],cheer:[1,1.1,1.08,0,1],think:[0,.1,.42,1,0],sad:[0,-.9,.62,.94,0],sleepy:[.08,.5,.5,0,-.8],sleep:[.08,.5,.5,0,-.8],wow:[.95,-.35,.5,1.14,0],proud:[0,1.15,.9,0,1],wink:[.6,1,1,1,0],angry:[0,-.6,.6,.8,0]}[e]||[.72,1,1,1,0],i=this.s;i.mood=e,i.open=t[0],i.smile=t[1],i.wide=t[2],i.eye=t[3],i.lid=t[4]}look(e,t){this.s.tyaw=va(e,-1,1),this.s.tpitch=va(t,-.6,.55),this.s.idleLook=0}lookAt(e){let t=this.head.getWorldPosition(xa()),i=e.clone().sub(t),s=this.root.getWorldQuaternion(new Pi).invert();i.applyQuaternion(s),this.look(Math.atan2(i.x,i.z),-Math.atan2(i.y,Math.hypot(i.x,i.z)))}free(){this.s.idleLook=1}play(e,t){let i={wave:1.9,jump:1,cheer:1.7,nod:.9,shake:.9,point:1.8,spin:1.1,land:.55,crouch:.4,bow:1.4};this.s.act={a:e,t:0,d:t||i[e]||1}}talk(e){this.s.talk=e?1:0}fly(e){this.s.tfly=e?1:0}update(e){let t=this.s,i=this.B,s=this.root;e=Math.min(e,.1),t.t+=e;let r=t.t,a=1-Math.exp(-e*7);t.fly+=(t.tfly-t.fly)*(1-Math.exp(-e*5));let o=t.fly;t.idleLook&&(t.tyaw=Math.sin(r*.31)*.35+Math.sin(r*.83)*.12,t.tpitch=Math.sin(r*.47)*.1),t.yaw+=(t.tyaw-t.yaw)*a,t.pitch+=(t.tpitch-t.pitch)*a;let l=Math.sin(r*2.1);for(let C in i)i[C].rotation.set(0,0,0);i.hips.position.copy(i.hips.p0),s.position.set(0,0,0),s.rotation.set(0,0,0);let c=1+l*.012,h=0,u=0,f=0,d=Math.sin(r*.9)*.035;i.chest.scale.set(1+l*.012,1,1+l*.02);let g=En(.16,.3,o),v=En(1.7,7.5,o);["t1","t2","t3","t4"].forEach((C,I)=>{i[C].rotation.y=Math.sin(r*v-I*.85)*g*(1+I*.25),i[C].rotation.x=En(Math.sin(r*1.1-I*.6)*.05,Math.sin(r*v*.5-I)*.06+(I?-.05:.25),o)});let p=[0,0,.1+Math.sin(r*1.3)*.05],m=[0,0,-.1-Math.sin(r*1.3+.4)*.05],b=0,_=0;o>.01&&(s.rotation.x=1.18*o,s.position.y=.9*o,s.position.z=-.4*o,p=[En(p[0],.5,o),0,En(p[2],.55+Math.sin(r*5)*.1,o)],m=[En(m[0],.5,o),0,En(m[2],-.55-Math.sin(r*5)*.1,o)],b=.75*o+Math.sin(r*9)*.18*o,_=.75*o-Math.sin(r*9)*.18*o,f-=.95*o);let y=t.act;if(y){y.t+=e;let C=va(y.t/y.d,0,1),I=Math.min(1,C*6,(1-C)*5);switch(y.a){case"wave":m=[-.42*I,0,-.1-1.52*I+Math.sin(y.t*11)*.3*I],d+=.1*I;break;case"point":m=[-1.25*I,.2*I,-.75*I],u-=.12*I;break;case"cheer":p=[-.35*I,0,1.55*I+Math.sin(y.t*13)*.2*I],m=[-.35*I,0,-1.55*I-Math.sin(y.t*13)*.2*I],h=Math.abs(Math.sin(y.t*6.2))*.34*I,c*=1-(h<.06?.06*I:-.03*I);break;case"jump":{let L=C<.24?C/.24:0,O=C>=.24&&C<.82?Math.sin((C-.24)/.58*Math.PI):0,k=C>=.82?1-(C-.82)/.18:0;h=O*1.15,c*=1-.17*Math.sin(L*Math.PI/2)*(C<.24)+.1*O-.15*k,p=[0,0,.1+1.7*O],m=[0,0,-.1-1.7*O],b=_=.3*O;break}case"land":c*=1-.18*Math.sin(C*Math.PI)*(1-C*.4);break;case"crouch":c*=1-.16*Vd.out(C);break;case"nod":f+=Math.sin(C*Math.PI*3)*.2;break;case"shake":u+=Math.sin(C*Math.PI*4)*.28*I;break;case"bow":s.rotation.x+=.42*I,f+=.22*I;break;case"spin":s.rotation.y=Vd.io(C)*Math.PI*2,h=Math.sin(C*Math.PI)*.5;break}C>=1&&(t.act=null)}s.scale.set(1/Math.sqrt(c),c,1/Math.sqrt(c)),s.position.y+=h,i.armL.rotation.set(...p),i.armR.rotation.set(...m),i.armL.scale.set(1,1+.22*Math.min(1.4,Math.abs(p[2])),1),i.armR.scale.set(1,1+.22*Math.min(1.4,Math.abs(m[2])),1),i.legL.rotation.x=b,i.legR.rotation.x=_,i.chest.rotation.y=t.yaw*.22,i.chest.rotation.x=t.pitch*.1,this.head.rotation.set(t.pitch*.85+f+l*.012,t.yaw*.78+u,d+t.roll-t.yaw*.06,"YXZ");for(let C of this.gills){let I=C.g,L=Math.sin(r*1.9+I.i*.9+(I.s>0?0:.5))*.07+Math.sin(r*3.3+I.i)*.025;C.rotation.set(0,0,0),C.rotation.order="YZX",C.rotation.z=I.s*(I.up+L-h*.35-o*.15),C.rotation.y=I.s*(I.back+L*.5+o*.75)}t.nextBlink-=e,t.nextBlink<0&&(t.nextBlink=1.8+Math.random()*3.4,t.blink=.001),t.blink>0&&(t.blink+=e/.17,t.blink>=1&&(t.blink=0));let E=t.blink?Math.sin(t.blink*Math.PI):0,M=t.eye*(1-E),x=M<.14;this.eyes.forEach((C,I)=>{let L=t.mood==="wink"&&I===1;C.visible=!x&&!L,C.m.scale.set(.172*En(.94,1.03,M),.215*Math.max(.06,M),.09)}),this.lids.forEach((C,I)=>{C.visible=x||t.mood==="wink"&&I===1}),this.lid.uK.value+=((t.eye>.2?t.mood==="wink"?1:-.25:t.lid)-this.lid.uK.value)*.5,this.eyeMat.uniforms.uLook.value.set(va((t.tyaw-t.yaw)*.9+t.yaw*.55,-1,1),va(-t.tpitch*1.1,-1,1));let S=this.mo,R=t.talk?.28+.55*Math.abs(Math.sin(r*10.3)*Math.sin(r*6.1+1)):0,A=t.talk?R:t.open;S.uOpen.value+=(A-S.uOpen.value)*Math.min(1,e*16),S.uSmile.value+=((t.talk?.8:t.smile)-S.uSmile.value)*a,S.uWide.value+=((t.talk?.82:t.wide)-S.uWide.value)*a,this.accTick&&this.accTick(r,e)}setOutfit(e){e=(e||[]).filter(Boolean);let t=e.join();if(t===this.outfit)return;this.outfit=t;for(let h of[this.acc,this.accBody])for(;h.children.length;)h.remove(h.children[0]);let i=[],s=(h,u={})=>this.toy(h,u),r=(h,u,f,d)=>(f&&u.position.set(...f),d&&u.rotation.set(...d),h.add(u),u),a=this.acc,o=this.accBody,l=this.B.chest.rest,c=(h,u,f)=>[h-l.x,u-l.y,f-l.z];if(e.includes("wizard")){let h=new st;h.position.set(.06,2.92,-.04),h.rotation.set(-.1,0,-.1);let u=[[.02,1.35],[.1,1.18],[.19,.92],[.33,.55],[.5,.16],[.6,0]].map(g=>new ne(...g)),f=new qr(u.reverse(),28);{let g=f.attributes.position;for(let v=0;v<g.count;v++){let p=g.getY(v);g.setX(v,g.getX(v)+Math.pow(Math.max(0,p-.5),1.8)*.42)}f.computeVertexNormals()}r(h,new ae(f,s("#5b3cc4",{side:2}))),r(h,new ae(new Jt(.6,.055,10,36),s("#ffd36b",{gloss:1})),[0,.05,0],[Math.PI/2,0,0]);let d=new ae(new ei(.95,.98,.05,40),s("#4a30a8"));r(h,d,[0,-.01,0]);for(let g=0;g<5;g++)r(h,this.star(.1-g*.008,"#ffd36b"),[Math.sin(g*2.1)*(.47-g*.07),.22+g*.19,Math.cos(g*2.1)*(.47-g*.07)],[0,g*2.1,0]);a.add(h)}if(e.includes("doppi")){let h=new st;h.position.set(0,2.88,-.05),h.rotation.x=-.1;let u=new fi(1.1,.42,1.1,14,6,14),f=u.attributes.position;for(let d=0;d<f.count;d++){let g=f.getX(d),v=f.getY(d),p=f.getZ(d),m=Math.max(Math.abs(g),Math.abs(p))/.55,b=Math.hypot(g,p)||1,_=En(1,.55*m/b,.55);if(g*=_,p*=_,v>0){let y=Math.max(Math.abs(f.getX(d)),Math.abs(f.getZ(d)))/.55;v+=.16*(1-y*y),g*=1-.14*(v+.21),p*=1-.14*(v+.21)}f.setXYZ(d,g,v,p)}u.computeVertexNormals(),r(h,new ae(u,s("#14142a",{map:this.doppiTex()}))),a.add(h)}if(e.includes("crown")){let h=new st,u=s("#ffc23c",{gloss:1.6,side:2});h.position.set(0,2.94,-.04),h.rotation.x=-.08;let f=new ei(.62,.54,.46,40,3,!0),d=f.attributes.position;for(let g=0;g<d.count;g++)if(d.getY(g)>.2){let v=Math.atan2(d.getZ(g),d.getX(g));d.setY(g,.1+.3*Math.pow(Math.abs(Math.cos(v*2.5)),1.4))}f.computeVertexNormals(),r(h,new ae(f,u)),r(h,new ae(new Jt(.55,.06,10,40),u),[0,-.22,0],[Math.PI/2,0,0]);for(let g=0;g<5;g++){let v=g/5*Math.PI*2+Math.PI/2;r(h,new ae(new ti(.07,12,8),s(["#ff4f7e","#5fb4ff","#b06cff","#4fe0b0","#ff9a4d"][g],{gloss:1.4})),[Math.cos(v)*.62,.43,Math.sin(v)*.62])}a.add(h)}if(e.includes("cap")){let h=new st,u=s("#2a2150",{gloss:.35});h.position.set(0,2.92,-.06),h.rotation.set(-.12,.2,.05),r(h,new ae(new ei(.62,.68,.3,32),u),[0,-.06,0]),r(h,new ae(new fi(1.7,.07,1.7),u),[0,.13,0],[0,Math.PI/4,0]),r(h,new ae(new ti(.07,12,8),s("#ffc23c",{gloss:1.2})),[0,.19,0]);let f=new st;r(f,new ae(new ei(.018,.018,.9,6),s("#ffc23c")),[.44,0,0],[0,0,Math.PI/2-.06]),r(f,new ae(new Bs(.08,.3,10),s("#ffc23c")),[.88,-.18,0]),f.position.set(0,.19,0),f.rotation.y=-.6,h.add(f),a.add(h)}if(e.includes("phones")){let h=s("#f3f0ff",{gloss:1}),u=s("#8a5cff",{gloss:.8});r(a,new ae(new Jt(1.17,.085,12,48,Math.PI),h),[0,2.08,-.02]);for(let f of[1,-1])r(a,new ae(new ei(.34,.34,.22,28),u),[f*1.16,2.05,.02],[0,0,Math.PI/2]),r(a,new ae(new Jt(.3,.075,10,28),h),[f*1.07,2.05,.02],[0,Math.PI/2,0])}if(e.includes("star")){let h=this.star(.26,"#ffd04a");h.material=new oi({color:new Ge(2.6,1.7,.5)}),r(a,h,[.92,3.12,.1]);let u=new ae(new Vt(2,2),ha({c:"#ffd27a",k:.8,p:2}));u.scale.setScalar(.55),r(a,u,[.92,3.12,.1]),i.push(f=>{h.rotation.y=f*1.4,h.position.y=u.position.y=3.12+Math.sin(f*1.8)*.05})}if(e.includes("halo")){let h=new ae(new Jt(.55,.045,12,48),new oi({color:new Ge(5.2,3.4,1.2)}));r(a,h,[0,3.42,-.08],[Math.PI/2-.12,0,0]),i.push(u=>{h.position.y=3.42+Math.sin(u*2)*.04})}if(e.includes("glasses")){let h=new st,u=s("#1d1530",{gloss:1.2});for(let f of[1,-1])r(h,new ae(new Jt(.29,.034,10,32),u),[f*.45,2.17,1.055],[-.12,f*.28,0]),r(h,new ae(new ei(.025,.025,.95,8),u),[f*.98,2.24,.62],[Math.PI/2,0,-f*.42]);r(h,new ae(new Jt(.15,.03,8,16,Math.PI),u),[0,2.17,1.15]),a.add(h)}if(e.includes("helmet")){let h=new ae(new ti(1.62,40,28),new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,uniforms:Object.assign({},Ee,Oi),vertexShader:"out vec3 vN,vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec3 vN,vW;out vec4 o;uniform vec3 uKeyD,uRimC;${wt}${Dt}void main(){vec3 n=normalize(vN),v=normalize(uCam-vW),r=reflect(-v,n);float f=spow(1.-max(dot(n,v),0.),2.6);float s=smoothstep(.90,.96,dot(r,uKeyD));vec3 c=skyGrad(r)*1.6*f+vec3(.75,.9,1.)*f*.8+vec3(1.)*s*.75;o=vec4(c,clamp(f*.55+s*.5+.05,0.,1.));}`}));r(a,h,[0,2.18,-.02]),h.renderOrder=5,r(a,new ae(new Jt(1.02,.12,12,40),s("#e6ebf8",{gloss:.8})),[0,.98,0],[Math.PI/2,0,0]),r(a,new ae(new ei(.03,.03,.5,8),s("#cfd8ff")),[.75,3.72,-.1],[0,0,-.45]);let u=r(a,new ae(new ti(.09,14,10),new oi({color:new Ge(4,.8,1.8)})),[.86,3.96,-.1]);i.push(f=>u.scale.setScalar(1+.25*Math.sin(f*4)))}if(e.includes("scarf")){let h=s("#ffffff",{map:this.ikatTex()}),u=new ae(new Jt(.56,.17,14,40),h);u.scale.set(1,1,.82),r(o,u,c(0,1.4,.03),[Math.PI/2-.05,0,0]);let f=new ae(new fi(.28,.66,.07,3,8,1),h);r(o,f,c(.3,1.03,.62),[-.1,.22,-.1]),i.push(d=>{f.rotation.z=-.1+Math.sin(d*1.7)*.05})}if(e.includes("jetpack")){let h=s("#aeb8d8",{gloss:1.1}),u=s("#ff5f7e",{gloss:.8}),f=[];for(let d of[1,-1]){r(o,new ae(new Lr(.19,.52,8,18),h),c(d*.25,1.08,-.6)),r(o,new ae(new Bs(.19,.26,18),u),c(d*.25,1.58,-.6)),r(o,new ae(new ei(.11,.16,.13,16),u),c(d*.25,.7,-.6));let g=new ae(new Vt(2,2),ha({c:"#ff9a3c",k:3.2,p:1.6}));r(o,g,c(d*.25,.5,-.6)),f.push(g)}r(o,new ae(new fi(.5,.34,.16),s("#5a5f86")),c(0,1.12,-.54)),i.push(d=>f.forEach((g,v)=>g.scale.set(.13+.02*Math.sin(d*31+v),.3+.07*Math.sin(d*27+v*2)+this.s.fly*.3,1)))}this.accTick=i.length?(h,u)=>i.forEach(f=>f(h,u)):null}toy(e,t={}){return new Ve({glslVersion:Ze,side:t.side===2?Ct:_i,uniforms:Object.assign({},Ee,Oi,{uCol:{value:oe(e)},uGl:{value:t.gloss||.25},uFogOn:this.fogOn,uMap:{value:t.map||null},uHas:{value:t.map?1:0}}),vertexShader:"out vec3 vN,vW;out vec2 vU;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec3 vN,vW;in vec2 vU;out vec4 o;uniform sampler2D uMap;uniform vec3 uCol,uKeyD,uKeyC,uAmbU,uAmbD,uRimC,uRimD;uniform float uGl,uFogOn,uHas;${wt}${Dt}
void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(!gl_FrontFacing)n=-n;vec3 a=uCol;if(uHas>.5){vec3 t=texture(uMap,vU).rgb;a*=t*t;}float w=clamp((dot(n,uKeyD)+.35)/1.35,0.,1.);vec3 c=a*(uKeyC*w+mix(uAmbD,uAmbU,n.y*.5+.5));float s=spow(max(dot(n,normalize(v+uKeyD)),0.),40.);c+=uKeyC*s*uGl;float f=spow(1.-max(dot(n,v),0.),2.6);c+=uRimC*f*(.3+.7*clamp(dot(n,uRimD)+.3,0.,1.))*.8+skyGrad(reflect(-v,n))*uGl*.35;o=vec4(mix(c,applyFog(c,vW),uFogOn),1.);}`})}star(e,t){let i=new _n;for(let s=0;s<10;s++){let r=s/10*Math.PI*2+Math.PI/2,a=s%2?e*.45:e;i[s?"lineTo":"moveTo"](Math.cos(r)*a,Math.sin(r)*a)}return new ae(new Fn(i,{depth:.03,bevelEnabled:!1}),this.toy(t,{gloss:1}))}canvas(e,t,i){let s=document.createElement("canvas");s.width=e,s.height=t,i(s.getContext("2d"),e,t);let r=new Cr(s);return r.colorSpace=Si,r.wrapS=r.wrapT=vi,r.anisotropy=4,r}doppiTex(){return n.dt||(n.dt=this.canvas(256,256,(e,t,i)=>{e.fillStyle="#3c3c5c",e.fillRect(0,0,t,i),e.strokeStyle=e.fillStyle="#ffffff",e.lineWidth=5,e.strokeRect(10,10,t-20,i-20);for(let s=0;s<4;s++)e.save(),e.translate(t/2,i/2),e.rotate(s*Math.PI/2+Math.PI/4),e.beginPath(),e.moveTo(14,0),e.bezierCurveTo(40,-44,96,-34,92,6),e.bezierCurveTo(88,30,56,26,60,4),e.bezierCurveTo(50,22,30,16,14,0),e.fill(),e.restore();for(let s=0;s<12;s++)e.beginPath(),e.arc(22+s*19.3,24,5,0,7),e.arc(22+s*19.3,i-24,5,0,7),e.fill()}))}ikatTex(){return n.it||(n.it=this.canvas(256,128,(e,t,i)=>{let s=["#ff4f88","#ffe08a","#4f8cff","#ffffff","#a05cf0","#38d0a0"];e.fillStyle=s[0],e.fillRect(0,0,t,i);for(let r=0;r<8;r++)for(let a=0;a<i;a+=2){let o=Math.abs((a/i*2+r*.5)%1-.5)*2,l=r*32+Math.sin(a*.7)*2+Math.sin(a*12.9)*3;e.fillStyle=s[1+r%5],e.fillRect(l+16-o*15,a,o*30,2),e.fillStyle=s[1+(r+2)%5],e.fillRect(l+16-o*6,a,o*12,2)}}))}};var Xe=(n=0,e=0,t=0)=>new D(n,e,t),_a=(n,e,t)=>Math.min(t,Math.max(e,n)),ds=(n,e,t)=>n+(e-n)*t,ba=(n,e,t)=>(t=_a((t-n)/(e-n),0,1),t*t*(3-2*t)),jh=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,qd=n=>n*n*(3-2*n);var nr=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Yh={home:{top:"#080722",mid:"#100f36",low:"#3a3484",floor:"#181646",glow:["#9b86ff",.075],fogD:.0017,fogH:-9,fogA:.96,cool:["#9d92d8",.95],warm:["#ffa455",.92],beam:["#f0a4ff",.9],rim:["#9c8cff",.34],exp:1.02,neb:["#6a52ff","#c86fff","#6f9cff"],cl:["#9a90ff","#ff9c90","#2c2a72"]},A:{top:"#0a0826",mid:"#1c143f",low:"#5a4390",floor:"#261a50",glow:["#ffb08c",.09],fogD:.0022,fogH:-9,fogA:.95,cool:["#a392d4",.92],warm:["#ffab5e",1.05],beam:["#ff9cf0",1],rim:["#b08cff",.34],exp:1.03,neb:["#7a52ff","#ff7fb8","#ffb46a"],cl:["#a094f0","#ffa070","#35297a"]},R:{top:"#070926",mid:"#10163f",low:"#3a4496",floor:"#161c4d",glow:["#8fa8ff",.09],fogD:.0022,fogH:-14,fogA:.95,cool:["#969cdc",1],warm:["#ffb060",1.05],beam:["#b7a0ff",1],rim:["#9d9cff",.36],exp:1.03,neb:["#5a56ff","#c06fff","#6fd4ff"],cl:["#a3a0ff","#c08cd8","#2c2c86"]},S:{top:"#050c20",mid:"#0b2140",low:"#23607e",floor:"#0d2a48",glow:["#7ff0d8",.08],fogD:.003,fogH:-9,fogA:.95,cool:["#8fb4dc",.95],warm:["#a4ffd4",.85],beam:["#7fd0ff",1.1],rim:["#7fe8e0",.32],exp:1.05,neb:["#2f7cff","#4fe0c0","#8f7cff"],cl:["#8fd0f4","#7ff0c8","#173e6a"]},M:{top:"#07092a",mid:"#121c54",low:"#3f57a8",floor:"#182358",glow:["#ffcf9a",.1],fogD:.003,fogH:-9,fogA:.95,cool:["#a0b0e4",1],warm:["#ffb765",1],beam:["#7fb8ff",1],rim:["#8fb0ff",.32],exp:1.05,neb:["#4a5cff","#b47cff","#5fd8ff"],cl:["#a8b8ff","#ffb48c","#26348c"]},T:{top:"#0b0726",mid:"#20103f",low:"#5e2f86",floor:"#24164c",glow:["#ff7fd8",.1],fogD:.003,fogH:-9,fogA:.95,cool:["#9a90dc",.92],warm:["#7fb8ff",1],beam:["#ff7fd8",1.15],rim:["#ff8cf0",.32],exp:1.05,neb:["#a03cff","#ff4fb8","#4f8cff"],cl:["#c89cff","#ff7fd0","#43206e"]}};Yh.void={...Yh.home,top:"#020208",mid:"#04040f",low:"#0a0920",floor:"#03030a",glow:["#000000",0],neb:["#2a1f66","#4a2a66","#2a3f77"],exp:1};var Ab=["top","mid","low","floor"],ya=Object.fromEntries(Object.entries(Yh).map(([n,e])=>[n,{sky:Ab.map(t=>oe(e[t])),glow:oe(...e.glow),cool:oe(...e.cool),warm:oe(...e.warm),beam:oe(...e.beam),rim:oe(...e.rim),neb:e.neb.map(t=>oe(t)),cl:e.cl.map(t=>oe(t)),fogD:e.fogD,fogH:e.fogH,fogA:e.fogA,exp:e.exp}])),Ti={S:Xe(-1e3,30,-620),M:Xe(1e3,60,-540),T:Xe(140,-10,-1700)},sr={biology:["S",-1.5,7.5,12.4,10,.15,.1],chemistry:["S",-15.8,1.2,8.4,9.4,.35,.12],physics:["S",15.6,1.5,7.4,8.4,-.3,.14],psych:["S",-7.8,-9.8,2,5,.22,.42],biochem:["S",8.6,-10.2,5.2,6.4,-.18,.16],math:["M",0,8,10.4,13.5,.22,.12],"lab-drill":["M",-15.2,-6.2,1.9,5.4,.3,.42],"lab-think":["M",15.4,-6.6,1.3,5.6,-.25,.52],"lab-concept":["M",-8.6,-12.2,2.4,4,.18,.24],"lab-graph":["M",9.2,-12.4,1.8,4.2,-.18,.4],ai:["T",0,1.6,5.2,6.6,.2,.14],python:["T",-14.2,-5.4,5.6,6.6,.3,.14],safety:["T",14.4,-5,2.8,5.4,-.26,.24],"lab-ai":["T",7.2,-10.4,1.7,3.8,-.1,.28],english:["A",13.4,1,10.2,8.6,-.34,.1],ielts:["A",0,-9,8,10.5,-.16,.05],philo:["A",-14.2,-.6,8.4,8,-.22,.12],"lab-study":["A",-20.6,-6.2,5,4.8,-.3,.16],library:["A",0,2.6,30,17,-.25,.02],research:["R",0,0,4.2,6.4,-.3,.16],media:["R",-7.4,-5.5,1.2,4,-.22,.22],"lab-archive":["R",7.7,-1.3,.8,4.2,.2,.22]},Yl=class n{constructor(e){this.core=e,this.MC=ya,this.scene=e.scene,this.cam=e.cam,this.t=0,this.place="home",this.pose={pos:Xe(0,9,150),look:Xe(0,13,0),fov:40},this.orb={x:0,y:0,tx:0,ty:0,z:1,tz:1},this.fl=null,this.anch=[],this.mood="home",this.lit=1,this.sway=1,this.parts={},this.isles={},this.busy=!1,this.film=null,this.ptr={x:0,y:0,tx:0,ty:0},this.camHome=Xe()}async load(e){let t=this.scene,i=this.core,s=i.tierName==="lo",r=u=>e&&e(u);this.neb=wd(i.r,s?512:1024),this.sky=new ae(new ti(100,40,24),Sd(this.neb)),this.sky.frustumCulled=!1,this.sky.renderOrder=-100,t.add(this.sky),this.skyG=new st,t.add(this.skyG),this.buildStars(),this.buildSkyBodies(),r("sky");let a=async(u,f)=>{let[d,g]=await Promise.all([ma(u+".axm"),ga(u+".webp",{aniso:8})]);return r(u),this.assemble(d,g,f)},[o,l,c,h]=await Promise.all([a("citadel",{gain:1}),a("forerock",{gain:.62,detail:0,rock:1,warm:.6,near:1,cry:{a:"#ffd8ff",b:"#b06cff",k:.9}}),ma("axi.axm").then(u=>(r("axi"),u)),ga("clouds.webp",{mip:!0}).then(u=>(r("clouds"),u))]);return this.cit=o,t.add(o),this.fore=l,t.add(l),this.axiGeo=c,this.cloudTex=h,this.axi=new ir(c),this.axi.free(),t.add(this.axi.group),this.dress(),this.buildCitadelLights(),this.buildClouds(),this.buildLines(),this.buildDust(),this.setMoodNow("home"),this.layout(),this.ready=!0,this}async loadMore(e){let t=async(r,a)=>{let[o,l]=await Promise.all([ma(r+".axm"),ga(r+".webp",{aniso:8})]);return e&&e(r),this.assemble(o,l,a)},[i,s]=await Promise.all([t("observatory",{}),t("mountains",{detail:0,gain:.8,rock:1,warm:.25,beamK:.35,foot:[-25,-4]})]);this.obs=i,this.scene.add(i),this.mts=s,s.position.set(0,-26,-14),s.scale.set(1,.6,1),this.scene.add(s),this.obsGlow=this.glow("#ffbf7a",9,.5,2.2),this.obsGlow.position.set(0,4.2,.4),i.add(this.obsGlow),this.layout();for(let r of[i,s])this.fadeIn(r)}fadeIn(){}async isle(e){if(this.isles[e])return this.isles[e];if(this.isleP&&this.isleP[e])return this.isleP[e];this.isleP=this.isleP||{};let t={S:"science_isle",M:"math_isle",T:"tech_isle"}[e];return this.isleP[e]=(async()=>{let[i,s]=await Promise.all([ma(t+".axm"),ga(t+".webp",{aniso:8})]),r=this.assemble(i,s,{k:e,detail:e==="T"?0:.35});r.position.copy(Ti[e]),this.scene.add(r),this.dressIsle(e,r);try{this.core.r.initTexture(s),await this.core.r.compileAsync(r,this.core.cam,this.scene)}catch{}return this.isles[e]=r,r.visible=this.place===e,this.layout(),r})()}assemble(e,t,i={}){let s=new st,r=i.k,a={S:{a:"#b8ffd8",b:"#3fd8c0",k:2},M:{a:"#ffc06a",b:"#ff8a3c",k:2.4},T:{a:"#7fc8ff",b:"#c050ff",k:2}}[r]||{};for(let o in e.geo){let l;o==="base"?l=bd(t,e.scales,i):o==="window"?l=yd(a):o==="portal"?l=_d():o==="crystal"?l=Vl(i.cry?i.cry:r==="S"?{a:"#d8fff4",b:"#3fc8e0"}:r==="M"?{a:"#d8e8ff",b:"#4f7cff"}:r==="T"?{a:"#ffd8f4",b:"#d040ff"}:{}):o==="dome"?l=Md(r==="S"?{a:"#6fd8ff",w:"#a0ffcf"}:r==="T"?{a:"#8f86ff",w:"#ff9ad8"}:{}):l=this.glowSolid(o);let c=new ae(e.geo[o],l);c.name=o,c.matrixAutoUpdate=!0,s.add(c),s[o]=c}return s}glowSolid(e){let t={glow:0,liquid:1,petal:2}[e]||0;return new Ve({glslVersion:Ze,side:Ct,uniforms:Object.assign({},Ee,{uM:{value:t}}),vertexShader:"out vec3 vW,vN;out vec4 vC;in vec4 color;void main(){vC=color;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec3 vW;in vec4 vC;out vec4 o;uniform float uM,uWin;${wt}${Dt}
void main(){vec3 n=snorm(cross(dFdx(vW),dFdy(vW)),vec3(0.,1.,0.)),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float f=spow(1.-max(dot(n,v),0.),2.);vec3 c=vC.rgb;c*=c;if(uM<.5)c=c*(3.4+.8*sin(uTime*1.6+vW.x*3.+vW.z*2.))+vec3(.25)*c;else if(uM<1.5){float b=vnoise(vW*1.4-vec3(0.,uTime*.5,0.));c=c*(1.0+1.3*b)+vec3(1.)*spow(max(dot(reflect(-v,n),normalize(vec3(-.4,.7,.5))),0.),40.)*1.6+skyGrad(reflect(-v,n))*(.3+f)+c*f*1.2;}else c=c*(.55+.55*f+.25*n.y)+vec3(1.,.6,.9)*f*.5;o=vec4(applyFog(c*(.4+.6*uWin),vW),1.);}`})}glow(e,t,i=1,s=2.2,r={}){let a=new ae(n.pg||(n.pg=new Vt(2,2)),ha({c:e,k:i,p:s,...r}));return a.scale.setScalar(t),a.renderOrder=6,a.frustumCulled=!1,a}buildStars(){let e=this.core.T.stars,t=Math.round(5200*e),i=nr(5),s=new Float32Array(t*3),r=new Float32Array(t*4);for(let o=0;o<t;o++){let l;do l=Xe(i()*2-1,i()*2-1,i()*2-1);while(l.lengthSq()>1||l.lengthSq()<.01);if(l.normalize(),o%3===0){let h=Xe(.62,.6,-.3).normalize();l.addScaledVector(h,-l.dot(h)*(.82+i()*.15)).normalize()}s.set([l.x,l.y,l.z],o*3);let c=i();r.set([c<.965?.55+i()*1.05:1.9+i()*1.7,i()*6.28,c>.965?1:0,i()],o*4)}let a=new _t;a.setAttribute("position",new bt(s,3)),a.setAttribute("a",new bt(r,4)),this.starMat=new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,blending:Xt,uniforms:{uTime:Ee.uTime,uPx:{value:1},uK:{value:1},uStretch:{value:0}},vertexShader:"in vec4 a;out vec4 vA;uniform float uPx,uTime;void main(){vA=a;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;gl_PointSize=uPx*(a.x*(a.z>.5?5.2:1.75))*(.85+.15*sin(uTime*1.7+a.y));}",fragmentShader:"precision highp float;in vec4 vA;out vec4 o;uniform float uTime,uK;void main(){vec2 u=gl_PointCoord*2.-1.;float r=length(u);float s;if(vA.z>.5){s=exp(-r*r*26.)*1.6+max(0.,1.-abs(u.x)*18.)*max(0.,1.-abs(u.y)*1.2)*.75+max(0.,1.-abs(u.y)*18.)*max(0.,1.-abs(u.x)*1.2)*.75;}else s=exp(-r*r*3.2);float tw=.66+.34*sin(uTime*(1.+vA.w*2.4)+vA.y);vec3 c=mix(vec3(.70,.72,1.),vec3(1.,.90,.94),vA.w);o=vec4(c*s*tw*uK*(vA.z>.5?1.5:.95),1.);}"}),this.stars=new bn(a,this.starMat),this.stars.frustumCulled=!1,this.stars.renderOrder=-90,this.scene.add(this.stars)}buildSkyBodies(){let e=this.core.r,t=this.core.tierName==="lo",i=t?256:512,s=new ti(1,72,48),r=new ti(1,48,32);this.sph=s,this.shell=r;let a=(_,y,E,M,x)=>{let S=new st,R=new ae(s,Ad(Ed(e,_,{size:i,...y}),E));S.add(R);let A=new ae(r,Rd({sun:E.sun,atm:M,k:x}));return A.scale.setScalar(1.09),A.renderOrder=1,S.add(A),S.p=R,S.a=A,this.skyG.add(S),S},o=[-.8,-.38,-.34];this.giant=a("mauve",{seed:3.1},{sun:o,sunC:"#ffc0dc",sunK:.92,amb:"#2c277c",atm:"#e0a8ee",atmK:.75},"#a88cff",.45),this.giant.p.rotation.set(.3,0,.35);let l=new ae(new Xr(.54,1,160,1),Cd({a:"#b8a4f0",b:"#5a4cc0",inner:.54,sun:o,k:.62}));l.scale.setScalar(1.92),l.rotation.set(1.4,.34,0),l.renderOrder=2,this.giant.add(l),this.giant.ring=l,this.blue=a("nebula",{seed:7.7,c1:"#20246c",c2:"#5250b8",c3:"#7a6ae0"},{sun:[.62,.72,-.1],sunC:"#b4b4ff",sunK:.95,amb:"#24237c",atm:"#8f90ff",atmK:.9},"#8088ff",.6),this.under=a("nebula",{seed:2.4,c1:"#3a2a7c",c2:"#8a5cb0",c3:"#d89ac8"},{sun:[.1,.42,-.9],sunC:"#ffc4dc",sunK:.62,amb:"#2f2470",atm:"#ffb8dc",atmK:.62},"#ffa8dc",.55),this.under.p.geometry=new ti(1,220,140),this.under.a.geometry=new ti(1,160,100),this.under.a.scale.setScalar(1.035);let c=Math.round(15e3*this.core.T.stars),h=nr(9),u=new Float32Array(c*3),f=new Float32Array(c*4);for(let _=0;_<c;_++){let y=_<c*.22,E=y?Math.pow(h(),1.6)*.2:.1+Math.pow(h(),.72)*.9,M=h()<.5?0:Math.PI,x=M+Math.log(E*9+1)*2.55+(h()+h()+h()-1.5)*(y?3:.55*(1.1-E*.4));u.set([Math.cos(x)*E,(h()+h()-1)*.035*(y?2:1),Math.sin(x)*E],_*3);let S=h(),R=y?[1,.92,1]:S<.16?[1,.55,.85]:S<.5?[.55,.62,1]:[.78,.6,1];f.set([...R,(y?.8:.5)*(.35+h()*.9)],_*4)}let d=new _t;d.setAttribute("position",new bt(u,3)),d.setAttribute("c",new bt(f,4)),this.galMat=new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,blending:Xt,uniforms:{uPx:{value:1},uK:{value:1},uTime:Ee.uTime},vertexShader:"in vec4 c;out vec4 vC;uniform float uPx;void main(){vC=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*(.75+c.a*.95),1.,5.);}",fragmentShader:"precision highp float;in vec4 vC;out vec4 o;uniform float uK;void main(){vec2 u=gl_PointCoord*2.-1.;float s=exp(-dot(u,u)*2.6);o=vec4(vC.rgb*vC.a*s*uK*.62,1.);}"});let g=new bn(d,this.galMat);g.frustumCulled=!1,this.gal=new st,this.gal.add(g),this.gal.pts=g;let v=this.glow("#dcc8ff",.3,.85,2.8,{depthTest:!0}),p=this.glow("#6a5cff",1.05,.12,1.6,{depthTest:!0}),m=this.galDisc=new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,depthTest:!0,side:Ct,blending:Xt,uniforms:{uN3:Ee.uN3,uK:{value:1}},vertexShader:"out vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;in vec2 vP;out vec4 o;uniform float uK;${wt}void main(){float r=length(vP),a=atan(vP.y,vP.x);float s=a+log(r*9.+1.)*2.55;float arm=spow(.5+.5*cos(s*2.),2.2);float n=fbm(vec3(vP*6.,2.),5);float d=arm*smoothstep(1.,.25,r)*(.35+1.1*n)*exp(-r*1.5)+exp(-r*r*46.)*1.1+exp(-r*7.)*.5;float dust=smoothstep(.5,.75,fbm(vec3(vP*9.+4.,5.),4))*arm;d*=1.-.55*dust;vec3 c=mix(vec3(.36,.30,1.),vec3(1.,.72,.95),exp(-r*4.5)+.18*n);o=vec4(c*d*uK*.42,1.);}`}),b=new ae(new Vt(2.3,2.3),m);b.rotation.x=-Math.PI/2,g.add(b),this.gal.add(v,p),this.gal.h1=v,this.gal.h2=p,this.skyG.add(this.gal)}buildCitadelLights(){let e=this.cit,t=new ae(new ei(.85,.35,64,20,1,!0),Gh({c:"#ffd2ff",k:.62,soft:1.8})),i=new ae(new ei(4.6,1.5,70,24,1,!0),Gh({c:"#b08cff",k:.13,soft:2.4}));t.geometry.translate(0,32,0),i.geometry.translate(0,35,0),t.position.set(0,43,-2.6),i.position.set(0,38,-2.6),t.renderOrder=i.renderOrder=7,e.add(t,i),this.beam=[t,i],this.tip=this.glow("#ffd2ff",8,.42,2.6),this.tip.position.set(0,45,-2.6),this.tip2=this.glow("#a07cff",28,.1,1.8),this.tip2.position.set(0,40,-2.6),this.gate=this.glow("#ffb978",12,.24,2.1),this.gate.position.set(0,3.8,10.4),this.gate2=this.glow("#ff9a5c",26,.055,1.9),this.gate2.position.set(0,4,12),e.add(this.tip,this.tip2,this.gate,this.gate2);let s=(o,l)=>new Mn(new an(o.map(c=>Xe(...c)),!1,"catmullrom",0),12,l,8);this.emb=new st;let r=new oi({color:new Ge(3.4,3,5.2)});[[[-.86,-.98,0],[0,1.05,0],[.86,-.98,0]]].forEach(()=>{for(let o of[[[-.86,-.98,0],[0,1.05,0]],[[.86,-.98,0],[0,1.05,0]],[[-1.22,-.22,.02],[1.22,-.22,.02]]]){let l=new ae(new ei(.13,.13,Xe(...o[0]).distanceTo(Xe(...o[1])),8),r);l.position.copy(Xe(...o[0]).lerp(Xe(...o[1]),.5)),l.quaternion.setFromUnitVectors(Xe(0,1,0),Xe(...o[1]).sub(Xe(...o[0])).normalize()),this.emb.add(l);for(let c of o){let h=new ae(new ti(.13,8,6),r);h.position.set(...c),this.emb.add(h)}}}),this.emb.position.set(0,10.75,8.9),e.add(this.emb);let a=this.glow("#a8a0ff",5.2,.42,2);a.position.set(0,10.8,9.2),e.add(a)}buildClouds(){let t=new Yr,i=new Vt(1,1);t.index=i.index,t.setAttribute("position",i.attributes.position),t.setAttribute("uv",i.attributes.uv),this.cA=new Os(new Float32Array(256),4),this.cB=new Os(new Float32Array(256),4),t.setAttribute("a",this.cA),t.setAttribute("b",this.cB),t.instanceCount=0,this.cloudMat=new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,uniforms:Object.assign({},Ee,{uT:{value:this.cloudTex},uC1:{value:oe("#a994ff")},uC2:{value:oe("#ff9a86")},uC3:{value:oe("#3a2a86")},uCK:{value:1}}),blending:Xs,blendSrc:Ks,blendDst:ls,vertexShader:"in vec4 a,b;out vec2 vU,vL;out vec3 vW;out vec4 vB;uniform float uTime;void main(){vec3 c=a.xyz;c.x+=sin(uTime*.035*b.w+a.w*3.)*a.w*.22;c.y+=sin(uTime*.05+a.x)*.35;vec4 m=viewMatrix*modelMatrix*vec4(c,1.);vec2 s=vec2(a.w,a.w*.625);m.xy+=position.xy*s*vec2(b.y,1.);vec4 w=inverse(viewMatrix)*m;vW=w.xyz;float k=b.x;vec2 cell=vec2(mod(k,2.),floor(k/2.));vU=(vec2(uv.x,1.-uv.y)*.985+.0075+cell)*vec2(.5,.25);vL=uv;vB=b;gl_Position=projectionMatrix*m;}",fragmentShader:`precision highp float;in vec2 vU,vL;in vec3 vW;in vec4 vB;out vec4 o;uniform sampler2D uT;uniform vec3 uC1,uC2,uC3;uniform float uCK;${wt}${Dt}
void main(){vec4 t=texture(uT,vU);float a=t.a*vB.z*smoothstep(.0,.22,vL.y);float d=length(uCam-vW);a*=smoothstep(9.,30.,d);if(a<.004)discard;vec3 c=uC1*t.r*t.r*.72+uC2*t.g*t.g*.26+uC3*(.35+.65*t.b);vec3 q=normalize(vW-uCam);c=mix(c,skyGrad(vec3(q.x,max(q.y,0.)*.6+.03,q.z)),(1.-exp(-d*uFogD*1.15))*.85);o=vec4(c*uCK*a,a);}`});let s=this.clouds=new ae(t,this.cloudMat);s.frustumCulled=!1,s.renderOrder=4,this.scene.add(s),this.cloudN=64}setClouds(e){let t=this.cam.position;e=e.slice(0,this.cloudN),e.sort((i,s)=>(s[0]-t.x)**2+(s[1]-t.y)**2+(s[2]-t.z)**2-((i[0]-t.x)**2+(i[1]-t.y)**2+(i[2]-t.z)**2)),e.forEach((i,s)=>{this.cA.setXYZW(s,i[0],i[1],i[2],i[3]),this.cB.setXYZW(s,i[4],i[5],i[6],i[7])}),this.cA.needsUpdate=this.cB.needsUpdate=!0,this.clouds.geometry.instanceCount=e.length}buildLines(){this.lineG=new st,this.scene.add(this.lineG);let e=[],t=33;for(let s=0;s<=90;s++){let r=s/90*Math.PI*2+2.2;e.push(Xe(Math.cos(r)*t,0,Math.sin(r)*t*.92))}let i=new an(e.slice(0,-1),!0);this.ring=new ae(new Mn(i,220,.13,6,!0),ua({k:1.5,pulses:2,speed:.07})),this.ring.position.set(0,11,-1),this.ring.rotation.set(.2,0,.2),this.ring.renderOrder=8,this.lineG.add(this.ring),this.arc=null}buildDust(){let e=Math.round(420*this.core.T.stars),t=nr(3),i=new Float32Array(e*3),s=new Float32Array(e*2);for(let a=0;a<e;a++)i.set([t()-.5,t(),t()-.5],a*3),s.set([t(),t()*6.28],a*2);let r=new _t;r.setAttribute("position",new bt(i,3)),r.setAttribute("a",new bt(s,2)),this.dustMat=new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,blending:Xt,uniforms:{uTime:Ee.uTime,uPx:{value:1},uB:{value:Xe(120,50,120)},uO:{value:Xe(0,-14,70)},uC1:{value:oe("#c8b4ff",1.2)},uC2:{value:oe("#ffc890",1.6)},uK:{value:1}},vertexShader:"in vec2 a;out float vA;out float vH;uniform vec3 uB,uO;uniform float uTime,uPx;void main(){vec3 p=position;p.y=fract(p.y+uTime*.008*(1.+a.x));p.x+=sin(uTime*.12+a.y)*.02;p.z+=cos(uTime*.10+a.y*2.)*.02;vec3 w=p*uB+uO;vec4 m=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*m;vH=a.x;vA=(.35+.65*sin(uTime*(1.+a.x*2.)+a.y))*smoothstep(0.,.1,p.y)*smoothstep(1.,.8,p.y)*smoothstep(3.,9.,-m.z);gl_PointSize=clamp(uPx*(.10+.16*a.x)*110./-m.z*2.2,1.2,uPx*8.);}",fragmentShader:"precision highp float;in float vA,vH;out vec4 o;uniform vec3 uC1,uC2;uniform float uK;void main(){vec2 u=gl_PointCoord*2.-1.;float s=exp(-dot(u,u)*3.6);o=vec4(mix(uC1,uC2,step(.72,vH))*s*max(vA,0.)*uK,1.);}"}),this.dust=new bn(r,this.dustMat),this.dust.frustumCulled=!1,this.dust.renderOrder=9,this.scene.add(this.dust)}dressIsle(e,t){let i=t.live=[],s=(r,a,o)=>(r.position.set(...a),t.add(r),o&&i.push(o),r);if(e==="S"){let r=s(new st,[15.6,12.4,-1.5]),a=new ae(this.sph,Vl({a:"#ffffff",b:"#4fb4ff",k:4}));a.scale.setScalar(.85),r.add(a,this.glow("#7fd4ff",5,.7,2));for(let o=0;o<3;o++){new st().rotation.set(Math.PI/2,0,0);let c=new st;c.rotation.z=o*Math.PI/3,c.rotation.x=.25;let h=new ae(new Jt(3.5,.05,8,90),new oi({color:new Ge(.7,1.6,3)}));h.scale.y=.4,c.add(h);let u=this.glow("#d8f4ff",.85,3,2.4);c.add(u),r.add(c),i.push(f=>{let d=f*2.4+o*2.1;u.position.set(Math.cos(d)*3.5,Math.sin(d)*1.4,0)})}i.push(o=>{r.rotation.y=o*.25}),s(this.glow("#a0ffd8",15,.13,1.8),[-1.5,15,-7.5]),s(this.glow("#ffb0e4",6,.32,2),[-7.8,2.6,9.8])}if(e==="M"){let r=[new Kr(1.05),new fi(1.3,1.3,1.3),new Gs(1),new Fr(.92),new Wr(.95)],a=["#ffb46a","#7fd8ff","#c08cff","#ffd98a","#7ff0d0"];r.forEach((c,h)=>{let u=new st,f=new ae(c,Vl({a:a[h],b:a[h],k:.62})),d=new ns(new Nr(c),new ks({color:oe(a[h],3)}));d.material.color.setRGB(...oe(a[h],2.6).toArray()),u.add(f,d,this.glow(a[h],2.6,.2,2));let g=h/5*Math.PI*2;s(u,[0,0,0]),i.push(v=>{let p=g+v*.16;u.position.set(Math.cos(p)*7.4,7.2+Math.sin(v*.7+h*1.3)*.8+h*.15,3.4+Math.sin(p)*6.2),u.rotation.set(v*.3+h,v*.4,0)})});let o=new Vt(4.8,4.8,44,44);o.rotateX(-Math.PI/2);let l=new ae(o,new Ve({glslVersion:Ze,side:Ct,uniforms:Object.assign({},Ee),vertexShader:"out vec3 vP,vW;uniform float uTime;void main(){vec3 p=position;float r=length(p.xz);float h=sin(r*3.2-uTime*1.6)*.62/(1.+r*.55)+.35*sin(p.x*1.4+uTime*.5)*cos(p.z*1.2);p.y+=h;vP=vec3(p.x,h,p.z);vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec3 vP,vW;out vec4 o;${wt}${Dt}void main(){vec2 g=abs(fract(vP.xz*2.2)-.5);vec2 w=fwidth(vP.xz*2.2);float l=max(smoothstep(.5-w.x*1.4,.5,g.x),smoothstep(.5-w.y*1.4,.5,g.y));vec3 c=mix(vec3(.12,.25,1.),vec3(1.,.35,.75),smoothstep(-.5,.7,vP.y));c=mix(c,vec3(1.,.85,.5),smoothstep(.5,1.1,vP.y));o=vec4(applyFog(c*(.30+2.4*l),vW),1.);}`}));s(l,[9.2,1.9,12.4]),s(this.glow("#ffc88a",8,.3,2),[0,4,-4])}if(e==="T"){let r=s(new st,[0,5.9,-1.6]),a=new ae(this.sph,new Ve({glslVersion:Ze,uniforms:Object.assign({},Ee),vertexShader:"out vec3 vP,vN,vW;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec3 vP,vN,vW;out vec4 o;${wt}${Dt}void main(){vec3 v=normalize(uCam-vW),n=normalize(vN);float f=spow(1.-max(dot(n,v),0.),2.2);float a=fbm(vP*3.1+vec3(uTime*.12,0.,uTime*.08),5);float l=1.-smoothstep(0.,.045,abs(a-.5));float b=1.-smoothstep(0.,.03,abs(fbm(vP*5.2-uTime*.1,4)-.52));vec3 c=vec3(.06,.03,.20)+vec3(.35,.65,1.)*l*2.4+vec3(1.,.35,.85)*b*1.9+mix(vec3(1.,.4,.9),vec3(.4,.7,1.),n.y*.5+.5)*f*2.2;o=vec4(applyFog(c,vW),1.);}`}));a.scale.setScalar(2.35),r.add(a,this.glow("#c08cff",8.5,.55,2.1));for(let l=0;l<2;l++){let c=new ae(new Jt(3.3+l*.5,.045,8,96),new oi({color:l?new Ge(2.6,.8,2.2):new Ge(.7,1.5,3)}));r.add(c),i.push(h=>{c.rotation.set(Math.PI/2+Math.sin(h*.4+l)*.5,h*(.5+l*.3),0)})}i.push(l=>{a.rotation.y=l*.3,r.position.y=5.9+Math.sin(l*.9)*.18});let o=s(new ae(new ti(4.1,40,26,0,Math.PI*2,0,Math.PI/2),new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,side:Ct,blending:Xt,uniforms:Object.assign({},Ee),vertexShader:"out vec3 vP,vN,vW;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec3 vP,vN,vW;out vec4 o;${wt}${Dt}void main(){vec3 v=normalize(uCam-vW);float f=spow(1.-abs(dot(normalize(vN),v)),2.4);vec2 p=vec2(atan(vP.x,vP.z)*5.,vP.y*2.1);vec2 r=vec2(1.,1.732);vec2 a=mod(p,r)-r*.5,b=mod(p-r*.5,r)-r*.5;vec2 g=dot(a,a)<dot(b,b)?a:b;float h=max(abs(g.x),dot(abs(g),normalize(vec2(1.,1.732))));float l=smoothstep(.44,.5,h);float s=smoothstep(.25,0.,abs(vP.y-mod(uTime*1.3,5.)));vec3 c=vec3(.25,1.,.85)*(f*.9+l*(.16+s*.9)+.02);o=vec4(c,1.);}`})),[14.4,.3,5]);o.renderOrder=6;for(let l=0;l<6;l++){let c=new st,h=new ae(new Gs(.28),new oi({color:new Ge(.16,.13,.3)})),u=this.glow(l%2?"#7fd8ff":"#ff8fe0",.8,2.2,2.4);h.scale.set(1.5,.55,1),c.add(h,u),s(c,[0,0,0]),i.push(f=>{let d=f*(.22+l*.03)+l*1.05,g=8+l*1.7;c.position.set(Math.cos(d)*g,5+l*1.1+Math.sin(f+l)*.5,Math.sin(d)*g*.7),c.rotation.y=-d})}}}at(e,t,i,s=this.homePose){let r=s||this.pose,a=this.core.w/this.core.h,o=r.look.clone().sub(r.pos).normalize(),l=o.clone().cross(Xe(0,1,0)).normalize(),c=l.clone().cross(o),h=Math.tan(r.fov*Math.PI/360)*i;return r.pos.clone().addScaledVector(o,i).addScaledVector(l,(e*2-1)*h*a).addScaledVector(c,(1-t*2)*h)}hAt(e,t=this.homePose.fov){return 2*Math.tan(t*Math.PI/360)*e}fit(e,t,i,s,r={}){let a=this.core.w/this.core.h,o=r.fov||(a<.8?46:36),l=Math.tan(o*Math.PI/360),c=Math.max(t/2/(l*a)/(r.fw||.86),i/2/l/(r.fh||.62)),h=s.clone().normalize(),u=e.clone();return u.y+=(r.lift||0)*c*l*2,r.side&&u.addScaledVector(Xe(0,1,0).cross(h).normalize(),-r.side*c*l*2*a),{pos:u.clone().addScaledVector(h,c),look:u,fov:o,d:c}}dots(){let e=this.core.iw/this.core.w,t=this.core.w/this.core.h<.82;this.starMat.uniforms.uPx.value=e*(t?1:1.15),this.galMat.uniforms.uPx.value=e,this.dustMat&&(this.dustMat.uniforms.uPx.value=e)}layout(){let e=this.core.w,t=this.core.h,i=e/t,s=i<.82,r=i>=.82&&i<1.25;this.dots();let a=this.homePose=s?{pos:Xe(-9,7,150),look:Xe(0,12.2,0),fov:2*Math.atan(Math.tan(11.6*Math.PI/180)/Math.max(i,.42))*180/Math.PI}:{pos:Xe(-15,8,152),look:Xe(r?0:1.5,12.5,0),fov:r?41:37};s&&(a.look.y=12.2+(i<.5?0:(i-.5)*14)),this.camHome.copy(a.pos),this.P=s;let o=s?23:19,l=this.at(s?.27:.205,s?.795:.87,o);this.foreAt=l,this.fore&&(this.fore.position.copy(l),this.fore.rotation.y=s?.1:.05,this.fore.scale.setScalar(s?.92:1)),this.axi&&this.place==="home"&&!this.fl&&!this.film&&this.seatAxi(),this.obs&&(this.obsAt=this.at(s?.855:.845,s?.735:.745,s?104:78),this.obs.position.copy(this.obsAt),this.obs.rotation.y=s?-.32:-.42);let c=900,h=(u,f,d,g,v=c)=>{u.home=this.at(f,d,v),u.far=v===c,u.position.copy(u.home);let p=g*2*Math.tan(a.fov*Math.PI/360);u.scale.setScalar(v*Math.sin(Math.atan(p)))};h(this.giant,s?.93:.875,s?.125:.185,s?.098:.145),h(this.blue,s?-.05:-.02,s?.8:.92,s?.105:.27,s?118:96);{let u=this.under,f=52*Math.PI/180,d=s?96:70,g=this.at(.4,s?.885:.905,1).sub(a.pos).normalize(),v=g.clone().cross(Xe(0,1,0)).normalize(),p=d/Math.cos(f);u.home=a.pos.clone().addScaledVector(g.applyAxisAngle(v,-f),p),u.position.copy(u.home),u.scale.setScalar(p*Math.sin(f))}h(this.gal,s?.13:.125,s?.115:.2,s?.15:.24),this.gal.rotation.set(.98,.35,-.42),this.gal.pts.rotation.y=0;{let u=this.gal.scale.x;this.gal.h1.scale.setScalar(.3),this.gal.h2.scale.set(1,.62,1)}this.layoutClouds(),this.layoutAnchors(),this.pose=this.focus&&this.focusPose(this.focus)||this.poseOf(this.place),this.tw=null,this.onLayout&&this.onLayout()}seatAxi(){let e=this.axi.group;e.position.copy(this.foreAt),e.position.y+=.02;let t=this.homePose.pos;e.rotation.set(0,Math.atan2(t.x-e.position.x,t.z-e.position.z)+(this.P?.4:.44),0),e.scale.setScalar(1)}layoutClouds(){let e=this.P,t=[],i=nr(12),s=(a,o,l,c,h,u,f)=>{let d=this.at(a,o,l);t.push([d.x,d.y,d.z,c*this.hAt(l),u===void 0?Math.floor(i()*8):u,i()<.5?-1:1,h===void 0?1:h,f||.6+i()])},r=this.core.T.clouds;if(e){for(let a=0;a<9;a++)s(-.05+a*.14,.545+(i()-.5)*.03,215+i()*30,.17+i()*.06,.75);for(let a=0;a<9;a++)s(-.06+a*.14,.632+(i()-.5)*.022,146+i()*8,.15+i()*.06,.92);s(.1,.6,118,.22,.8),s(.93,.585,122,.2,.85),s(.74,.642,118,.2,.95),s(.99,.665,96,.26,.95),s(.98,.8,88,.34,.95),s(.72,.775,92,.22,.85),s(1.02,.73,116,.28,.9),s(.05,.7,62,.3,.72),s(.55,.72,84,.22,.75),s(.4,.69,96,.24,.8),s(.86,.86,60,.4,.8),s(.56,.845,56,.3,.6),s(-.04,.53,190,.24,.7)}else{for(let a=0;a<13;a++)s(-.05+a*.092,.64+(i()-.5)*.05,220+i()*40,.22+i()*.1,.72);for(let a=0;a<12;a++)s(-.04+a*.1,.785+(i()-.5)*.04,146+i()*10,.24+i()*.1,.92);s(.33,.76,120,.3,.9),s(.62,.8,118,.36,.95),s(.72,.73,122,.26,.85),s(.96,.77,70,.4,.95),s(1,.92,60,.52,.95),s(.72,.92,66,.46,.92),s(.52,.96,52,.46,.8),s(.06,.74,74,.42,.75),s(.3,.9,58,.4,.72),s(.86,1,44,.56,.85)}this.homeClouds=r<1?t.filter((a,o)=>o*7919%100/100<r+.15):t,this.pickClouds()}pickClouds(){let e=[],t=this.place;if((this.fl||t==="home"||t==="A")&&(e=e.concat(this.homeClouds)),t==="R"&&this.obs&&!this.fl){let i=this.obs.position,s=nr(4),r=Math.round(22*this.core.T.clouds);for(let a=0;a<r;a++){let o=s()*Math.PI*2,l=17+s()*22;Math.sin(o)>.2&&l<26||e.push([i.x+Math.cos(o)*l,i.y-9-s()*8,i.z+Math.sin(o)*l,16+s()*14,Math.floor(s()*8),s()<.5?-1:1,.85,.6+s()])}for(let a of this.homeClouds)a[2]<20&&e.push(a)}for(let i of this.fl?[this.fl.to,this.fl.from]:[t])if(Ti[i]){let s=nr(i.charCodeAt(0)),r=Ti[i],a=Math.round(26*this.core.T.clouds);for(let o=0;o<a;o++){let l=s()*Math.PI*2,c=26+s()*46;e.push([r.x+Math.cos(l)*c*1.25,r.y-11-s()*12-c*.06,r.z+Math.sin(l)*c*.9,26+s()*26,Math.floor(s()*8),s()<.5?-1:1,.8+s()*.2,.6+s()])}}this.setClouds(e)}layoutAnchors(){let e=this.P,t=this.anchors={},i=(h,u,f,d)=>{t[h]=u.map(([g,v,p,m])=>({id:g,p:this.at(v,p,m||f,d)}))};e?i("home",[["S",.185,.452,128],["M",.215,.335,140],["A",.5,.262,150],["R",.785,.335,140],["T",.815,.452,128]]):i("home",[["S",.27,.52,130],["M",.318,.335,142],["A",.49,.228,150],["R",.698,.335,142],["T",.742,.52,130]]);let s=t.home,r=h=>s.find(u=>u.id===h).p,a=this.at(e?.225:.3,e?.548:.69,116),o=this.at(e?.76:.69,e?.56:.715,112),l=new an([a,r("S"),r("M"),r("A"),r("R"),r("T"),o],!1,"centripetal");this.arc&&(this.lineG.remove(this.arc),this.arc.geometry.dispose()),this.arc=new ae(new Mn(l,160,e?.11:.1,6,!1),ua({k:1.25,pulses:1.6,speed:.06})),this.arc.renderOrder=8,this.lineG.add(this.arc);let c=(h,u)=>{let f=Ti[h];t[h]=u.map(([d,g,v,p])=>({id:d,p:Xe(f.x+g,f.y+v,f.z-p)}))};if(c("S",[["biology",-1.5,21.5,7.5],["chemistry",-15.8,21.5,1.2],["physics",15.6,17.6,1.5],["psych",-7.8,5.6,-9.8],["biochem",8.6,12.4,-10.2]]),c("M",[["math",0,19,6.5],["lab-drill",-15.2,5.8,-6.2],["lab-think",15.4,4.8,-6.6],["lab-concept",-8.6,6.8,-12.2],["lab-graph",9.2,4.6,-12.4]]),c("T",[["ai",0,10.4,1.6],["python",-14.2,12.4,-5.4],["safety",14.4,8.2,-5],["lab-ai",7.2,4.8,-10.4]]),t.A=[["english",13.4,17.2,1.6],["ielts",0,16.6,-10],["philo",-14.2,16,-.6],["lab-study",-20.8,9.2,-6.2],["library",0,36,2.6]].map(([h,u,f,d])=>({id:h,p:Xe(u,f,-d)})),this.obs){let h=new tt().makeRotationY(this.obs.rotation.y).setPosition(this.obs.position);t.R=[["research",0,9.6,0],["media",-7.4,5.2,-5.5],["lab-archive",8.2,4.8,-1.2]].map(([u,f,d,g])=>({id:u,p:Xe(f,d,-g).applyMatrix4(h)}))}}poseOf(e){let t=this.P;if(e==="home"||!e)return{...this.homePose,pos:this.homePose.pos.clone(),look:this.homePose.look.clone()};if(e==="A")return this.fit(Xe(0,17,0),52,56,Xe(-.3,.13,1),{lift:t?0:.015,fh:.66,fw:.92});if(e==="R"){let s=(this.obs?this.obs.position.clone():Xe(30,-5,70)).add(Xe(0,2.4,0));return this.fit(s,22,13,Xe(-.55,.2,1),{lift:t?.03:.02,fh:.46,fw:.86,side:t?0:.07})}let i=Ti[e].clone().add(Xe(0,7,0));return this.fit(i,46,27,Xe(e==="S"?.16:e==="M"?-.14:.1,t?.42:.34,1),{lift:t?.03:.035,fh:.6,fw:t?1:.76,side:t?0:.045})}focusPose(e){let t=this.focusOf(e);if(!t)return null;let i=this.P,s=this.core.w/this.core.h,r=i?46:36,a=Math.tan(r*Math.PI/360),o=i?Math.min(.17,.4*s):.27,l=t.r/(2*o*a),c=t.dir.clone().normalize(),h=Xe(0,1,0).cross(c).normalize(),u=c.clone().cross(h),f=i?.5:this.side==="l"?.35:.735,d=i?.245:this.side==="l"?.47:.43,g=h.clone().multiplyScalar(-(2*f-1)*a*s*l).addScaledVector(u,-(1-2*d)*a*l),v=t.c.clone().add(g);return{pos:v.clone().addScaledVector(c,l),look:v,fov:r,d:l}}focusOf(e){if(e==="axi"){let u=this.spotOf(this.place),f=u.p.clone().add(Xe(0,1.62*u.s,0)),g=(this.place==="home"?this.homePose.pos:this.poseOf(this.place).pos).clone().sub(f);return g.y*=.25,{c:f,r:2*u.s,dir:g}}let t=sr[e];if(!t)return null;let[i,s,r,a,o,l,c]=t,h=Xe(s,a,-r);if(i==="R"){if(!this.obs)return null;let u=new tt().makeRotationY(this.obs.rotation.y).setPosition(this.obs.position);return{place:i,c:h.applyMatrix4(u),r:o,dir:Xe(l,c,1).applyAxisAngle(Xe(0,1,0),this.obs.rotation.y)}}return Ti[i]&&h.add(Ti[i]),{place:i,c:h,r:o,dir:Xe(l,c,1)}}toPose(e,t=1.4){this.tw={A:this.curPose(),B:e,t:0,d:Math.max(.01,t)}}async view(e,t,i={}){let s=this.vt=(this.vt||0)+1,r=t&&sr[t];if(r&&(e=r[0]),e=e||this.place,this.fl&&await new Promise(o=>{let l=()=>this.fl?setTimeout(l,60):o();l()}),s!==this.vt)return;if(this.side=i.side,this.focus=t||null,e!==this.place){await this.goto(e,{...i,focus:t});return}let a=t?this.focusPose(t):this.poseOf(e);a&&(this.orb.tx=this.orb.ty=0,this.orb.tz=1,this.toPose(a,i.fast?.01:i.dur||1.5),this.pose=a)}spotOf(e){if(e==="home")return{p:this.foreAt.clone(),s:1,ry:this.P?.4:.44};if(e==="A")return{p:Xe(0,-2.55,18.8),s:1.35,ry:0};if(e==="R"){let i=new tt().makeRotationY(this.obs.rotation.y).setPosition(this.obs.position);return{p:Xe(-2.9,-.17,5.6).applyMatrix4(i),s:.82,ry:.1}}let t=Ti[e];return{S:{p:Xe(t.x+.8,t.y+.05,t.z+13.2),s:1.5,ry:.15},M:{p:Xe(t.x,t.y+.16,t.z+6.5),s:1.5,ry:.1},T:{p:Xe(t.x-2.2,t.y+.12,t.z+9.2),s:1.5,ry:.2}}[e]}setMoodNow(e){this.mix(ya[e],ya[e],0),this.mood=e}mix(e,t,i){let s=(o,l,c)=>o.value.copy(l).lerp(c,i),r=this.sky.material.uniforms;["uSkyTop","uSkyMid","uSkyLow","uSkyFloor"].forEach((o,l)=>s(Ee[o],e.sky[l],t.sky[l])),s(Ee.uGlowCol,e.glow,t.glow),s(Ee.uCool,e.cool,t.cool),s(Ee.uWarm,e.warm,t.warm),s(Ee.uBeam,e.beam,t.beam),s(Ee.uRim,e.rim,t.rim),["uNA","uNB","uNC"].forEach((o,l)=>{r[o].value.copy(e.neb[l]).lerp(t.neb[l],i).multiplyScalar([.17,.1,.2][l])});let a=this.cloudMat&&this.cloudMat.uniforms;a&&["uC1","uC2","uC3"].forEach((o,l)=>s(a[o],e.cl[l],t.cl[l])),Ee.uFogD.value=ds(e.fogD,t.fogD,i),Ee.uFogH.value=ds(e.fogH,t.fogH,i),Ee.uFogA.value=ds(e.fogA,t.fogA,i),this.core.look.exp=ds(e.exp,t.exp,i)}dress(){let e=this.dressAs||{};this.axi.setSkin(e.skin||""),this.axi.setOutfit(e.fit||[])}async goto(e,t={}){if(e===this.place&&!this.fl||this.fl||(Ti[e]&&(await this.isle(e),this.isles[e].visible=!0),e==="R"&&!this.obs))return;let i=this.place,s=this.curPose(),r=this.poseOf(e);t.focus&&(r=this.focusPose(t.focus)||r),this.focus=t.focus||null,this.tw=null;let a=Ti[e]||Ti[i],o=t.fast?.01:a?2.7:2;this.orb.tx=this.orb.ty=0,this.orb.tz=1,this.onFly&&this.onFly(e,o);let l=this.axi,c={p:l.group.position.clone(),s:l.group.scale.x,r:l.group.rotation.y},h=this.spotOf(e);o>.1&&(l.play("crouch"),l.setMood("excited"));let u=s.pos.clone().lerp(r.pos,.5);a?u.y+=120:u.y+=6;let f=c.p.clone().lerp(h.p,.5);return f.y+=a?90:14,this.fl={from:i,to:e,t:0,d:o,A:s,B:r,mid:u,far:a,s0:c,s1:h,amid:f,m0:ya[this.mood],m1:ya[e]},this.pickClouds(),new Promise(d=>{this.fl.done=d})}async jump(e,t){if(this.film||(Ti[e]&&await this.isle(e),e==="R"&&!this.obs&&(e="home"),this.film))return;if(this.fl){let a=this.fl.done;this.fl=null,a&&a()}if(e===this.place&&(t||null)===this.focus&&!this.tw)return;this.tw=null,this.place=e,this.focus=t||null;for(let a in this.isles)this.isles[a].visible=a===e;let i=this.orb;i.x=i.y=i.tx=i.ty=0,i.z=i.tz=1,this.core.look.ab=0,this.layout(),this.setMoodNow(e);let s=this.axi,r=s.group;if(s.fly(0),s.free(),e==="home")this.seatAxi();else{let a=this.spotOf(e);r.position.copy(a.p),r.scale.setScalar(a.s),this.faceCam(this.pose.pos,a.ry,99)}this.pickClouds()}curPose(){return{pos:this.cam.position.clone(),look:this.lookNow?this.lookNow.clone():this.pose.look.clone(),fov:this.cam.fov}}flyStep(e){let t=this.fl;t.t+=e/t.d;let i=_a(t.t,0,1),s=t.far?qd(qd(i))*.55+jh(i)*.45:jh(i),r=1-s,a=(v,p,m,b,_)=>v.clone().multiplyScalar(_*_).addScaledVector(p,2*_*b).addScaledVector(m,b*b),o=a(t.A.pos,t.mid,t.B.pos,s,r),l=t.A.look.clone().lerp(t.B.look,ba(.05,.85,i));if(t.far){let v=t.B.pos.clone().sub(t.A.pos).normalize();l.lerp(o.clone().addScaledVector(v,200),Math.sin(i*Math.PI)*.35)}let c=Math.sin(Math.PI*i);this.cam.position.copy(o),this.lookNow=l,this.cam.fov=ds(t.A.fov,t.B.fov,s)+(t.far?16:4)*c,this.cam.up.set((t.far?.16:.04)*c*(t.B.pos.x>t.A.pos.x?1:-1),1,0).normalize(),this.cam.lookAt(l),this.cam.updateProjectionMatrix(),this.core.look.ab=t.far?c*.8:0;let h=this.axi,u=h.group,f=ba(.1,.92,i),d=1-f,g=a(t.s0.p,t.amid,t.s1.p,f,d);if(t.d>.1){h.fly(i>.1&&i<.86);let v=o.clone().addScaledVector(l.clone().sub(o).normalize(),17).add(Xe(Math.sin(i*5)*2.2,-1.2+Math.sin(i*7)*.8,0)),p=t.far?ba(.12,.3,i)*(1-ba(.7,.93,i)):0;g.lerp(v,p);let m=g.clone().sub(u.position);if(m.lengthSq()>1e-5&&i>.1&&i<.86){let b=Math.atan2(m.x,m.z);u.rotation.y+=Math.atan2(Math.sin(b-u.rotation.y),Math.cos(b-u.rotation.y))*Math.min(1,e*7)}else i>=.86&&this.faceCam(t.B.pos,t.s1.ry,e*9)}if(u.position.copy(g),u.scale.setScalar(ds(t.s0.s,t.s1.s,s)),this.trail&&h.s.fly>.3&&this.trail.emit(u.position.clone().add(Xe(0,1.2*u.scale.x,0)),u.scale.x),this.mix(t.m0,t.m1,ba(.25,.8,i)),i>=1){this.place=t.to,this.mood=t.to,this.pose=t.B,this.core.look.ab=0,this.cam.up.set(0,1,0),this.mix(t.m1,t.m1,0),u.position.copy(t.s1.p),u.scale.setScalar(t.s1.s),this.faceCam(this.pose.pos,t.s1.ry,99),h.fly(0),h.play("land"),setTimeout(()=>{h.setMood("happy"),h.free()},500);let v=t.done;this.fl=null;for(let p in this.isles)this.isles[p].visible=p===this.place;this.pickClouds(),this.onArrive&&this.onArrive(this.place),v&&v()}}faceCam(e,t,i){let s=this.axi.group,r=Math.atan2(e.x-s.position.x,e.z-s.position.z)+t;s.rotation.y+=Math.atan2(Math.sin(r-s.rotation.y),Math.cos(r-s.rotation.y))*Math.min(1,i)}update(e,t){if(!this.ready)return;this.t=t;let i=this.orb,s=1-Math.exp(-e*5),r=this.ptr;r.x+=(r.tx-r.x)*s*.6,r.y+=(r.ty-r.y)*s*.6,this.axi.update(e);let a=this.axi.group;if(this.film)this.film(e,t);else if(this.fl)this.flyStep(e);else if(this.tw){let c=this.tw;c.t+=e/c.d;let h=jh(_a(c.t,0,1));this.cam.position.copy(c.A.pos).lerp(c.B.pos,h),this.lookNow=c.A.look.clone().lerp(c.B.look,h),this.cam.fov=ds(c.A.fov,c.B.fov,h),this.cam.up.set(0,1,0),this.cam.lookAt(this.lookNow),this.cam.updateProjectionMatrix(),c.t>=1&&(this.tw=null,i.x=i.y=0,i.z=1)}else{i.x+=(i.tx-i.x)*s,i.y+=(i.ty-i.y)*s,i.z+=(i.tz-i.z)*s;let c=this.pose,h=this.sway,u=i.x+(Math.sin(t*.11)*.02+r.x*.03)*h,f=i.y+(Math.sin(t*.083+1)*.006-r.y*.012)*h,d=c.pos.clone().sub(c.look),g=d.length()*i.z,v=Math.atan2(d.x,d.z)+u,p=_a(Math.asin(_a(d.y/d.length(),-1,1))+f,-.12,1.2);this.cam.position.set(c.look.x+Math.sin(v)*Math.cos(p)*g,c.look.y+Math.sin(p)*g,c.look.z+Math.cos(v)*Math.cos(p)*g),this.lookNow=c.look,this.cam.up.set(0,1,0),this.cam.lookAt(c.look),Math.abs(this.cam.fov-c.fov)>.01&&(this.cam.fov=c.fov,this.cam.updateProjectionMatrix())}let o=this.cam.position.clone().sub(this.camHome).multiplyScalar(.93);if(!this.freeSky)for(let c of[this.giant,this.gal])c.home&&c.position.copy(c.home).add(o);{let c=this.place==="home",h=this.fl;this.blue.visible=this.under.visible=this.showBalls===void 0?c||!!h:this.showBalls,this.arc.visible=this.showLines===void 0?c&&!h:this.showLines,this.ring.visible=this.showLines===void 0?c||this.place==="A":this.showLines}this.giant.p.rotation.y=t*.008,this.blue.p.rotation.y=t*.006,this.under.p.rotation.y=t*.004,this.gal.pts.rotation.y=-t*.01;{let c=this.giant.ring.material.uniforms;c.uC0.value.copy(this.giant.position),c.uPR.value=this.giant.scale.x}{let c=this.cam.matrixWorld.elements;this.cam.updateMatrixWorld(),Oi.uKeyD.value.set(c[0]*-.42+c[4]*.52+c[8]*.74,c[1]*-.42+c[5]*.52+c[9]*.74,c[2]*-.42+c[6]*.52+c[10]*.74).normalize(),Oi.uRimD.value.set(c[0]*.62+c[4]*.45-c[8]*.62,c[1]*.62+c[5]*.45-c[9]*.62,c[2]*.62+c[6]*.45-c[10]*.62).normalize()}Ee.uGlowDir.value.copy(this.cit.position).add(Xe(0,22,0)).sub(this.cam.position).normalize(),this.place!=="home"&&!this.fl&&Ti[this.place]&&Ee.uGlowDir.value.set(0,.08,-1).normalize();let l=1+.1*Math.sin(t*1.3)+.05*Math.sin(t*3.1);this.tip.material.uniforms.uA.value=l*Ee.uBeamP.value,this.tip2.material.uniforms.uA.value=l*Ee.uBeamP.value,this.gate.material.uniforms.uA.value=(.92+.08*Math.sin(t*2.1))*Ee.uWin.value,this.gate2.material.uniforms.uA.value=Ee.uWin.value,this.emb.scale.setScalar(1),this.dust.material.uniforms.uO.value.set(this.cam.position.x,this.cam.position.y-22,this.cam.position.z-58);for(let c in this.isles){let h=this.isles[c];if(h.visible&&h.live)for(let u of h.live)u(t)}this.trail&&this.trail.update(e),this.onLabels&&this.onLabels(this.fl||this.film?[]:this.anchors[this.place]||[])}project(e,t){let i=e.clone().project(this.cam);return t.x=(i.x*.5+.5)*this.core.w,t.y=(.5-i.y*.5)*this.core.h,t.z=i.z,t}};var Pt=(n=0,e=0,t=0)=>new D(n,e,t),Rb=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),ii=(n,e,t)=>n+(e-n)*t,Tn=(n,e,t)=>Rb((n-e)/(t-e)),pt=(n,e,t)=>{let i=Tn(n,e,t);return i*i*(3-2*i)},Hn=(n,e,t)=>{let i=Tn(n,e,t);return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2},Sa=(n,e,t)=>1-Math.pow(1-Tn(n,e,t),3),Cb=n=>new an(n.map(e=>e.isVector3?e:Pt(...e)),!1,"centripetal"),ki=class{constructor(e){this.k=e,this.n=e[0].length-1}at(e){let t=this.k;if(e<=t[0][0])return t[0].slice(1);let i=t.length-1;if(e>=t[i][0])return t[i].slice(1);let s=0;for(;e>t[s+1][0];)s++;let r=t[Math.max(0,s-1)],a=t[s],o=t[s+1],l=t[Math.min(i,s+2)],c=o[0]-a[0],h=(e-a[0])/c,u=[];for(let f=1;f<=this.n;f++){let d=s?(o[f]-r[f])/(o[0]-r[0])*c:0,g=s<i-1?(l[f]-a[f])/(l[0]-a[0])*c:0,v=h*h,p=v*h;u.push((2*p-3*v+1)*a[f]+(p-2*v+h)*d+(-2*p+3*v)*o[f]+(p-v)*g)}return u}v(e){return Pt(...this.at(e))}},Jl=class{constructor(e,t,i){this.u=e,this.trail=t,this.warp=i,this.t=0,this.film=null,this.on={}}async play(e,t={}){let i=Zh[e];if(!i)return!1;this.film&&this.stop(!0);let s=this.u;return this.on=t,this.back={place:s.place,focus:s.focus},i.isle&&await s.isle(i.isle),(i.need==="obs"||e==="opening"||i.isle===void 0)&&!s.obs&&await s.loadMore(),this.film=i,this.id=e,this.t=0,this.cue=0,this.cap=-1,this.save(),this.x={},i.init&&i.init(this),s.film=(r,a)=>this.step(r,a),s.pickClouds(),this.step(0,Ee.uTime.value),!0}save(){let e=this.u,t=e.core.look;this.s={bars:t.bars,exp:t.exp,vig:t.vig,bloom:t.bloom,fc:t.fadeC.clone(),lit:Ee.uLit.value,win:Ee.uWin.value,beam:Ee.uBeamP.value,skin:e.axi.skin,axi:{p:e.axi.group.position.clone(),r:e.axi.group.rotation.y,s:e.axi.group.scale.x},vis:[e.cit,e.fore,e.obs,e.mts,e.clouds,e.dust,e.axi.group].filter(Boolean).map(i=>[i,i.visible]),isl:Object.values(e.isles).map(i=>[i,i.visible]),mood:e.mood}}restore(){let e=this.u,t=this.s,i=e.core.look;i.bars=0,i.fade=0,i.flash=0,i.ab=0,i.vig=t.vig,i.bloom=t.bloom,i.exp=t.exp,i.fadeC.copy(t.fc),Ee.uLit.value=t.lit,Ee.uWin.value=t.win,Ee.uBeamP.value=t.beam,t.vis.forEach(([s,r])=>s.visible=r),t.isl.forEach(([s,r])=>s.visible=r),e.showLines=e.showBalls=void 0,e.freeSky=!1,e.arc&&(e.arc.material.uniforms.uDraw.value=1),e.ring.material.uniforms.uDraw.value=1,e.starMat.uniforms.uK.value=1,e.sky.material.uniforms.uNebK.value=1,this.warp.k=0,this.x.dispose&&this.x.dispose(),e.beam.forEach(s=>s.scale.set(1,1,1)),e.axi.fly(0),e.axi.free(),e.axi.setMood("happy")}stop(e){if(!this.film)return;let t=this.film,i=this.u;if(this.film=null,i.film=null,this.restore(),i.place=t.end==="home"?"home":this.back.place,i.focus=t.end==="home"?null:this.back.focus,i.layout(),i.setMoodNow(i.place),i.place==="home")i.seatAxi();else{let s=i.spotOf(i.place);i.axi.group.position.copy(s.p),i.axi.group.scale.setScalar(s.s),i.faceCam(i.pose.pos,s.ry,99)}for(let s in i.isles)i.isles[s].visible=s===i.place;i.pickClouds(),this.on.caption&&this.on.caption(null),this.on.marks&&this.on.marks([]),!e&&this.on.end&&this.on.end(this.id)}seek(e){this.t=e,this.step(0,Ee.uTime.value)}step(e){let t=this.film;if(!t)return;this.paused&&(e=0),this.t+=e;let i=this.t;this.dt=e,t.run(this,t.map?t.map(i):i,e);let s=t.cues||[];for(;this.cue<s.length&&i>=s[this.cue][0];){let a=s[this.cue++];a[1]==="fx"?a[2](this):this.on.cue&&this.on.cue(a[1],a[2])}let r=-1;t.caps.forEach((a,o)=>{i>=a[0]&&i<a[1]&&(r=o)}),r!==this.cap&&(this.cap=r,this.on.caption&&this.on.caption(r<0?null:t.caps[r][2],r)),this.on.time&&this.on.time(i,t.dur),i>=t.dur&&this.stop()}cam(e,t,i,s=0){let r=this.u.cam;r.position.copy(e),this.u.lookNow=t.clone(),r.up.set(Math.sin(s),Math.cos(s),0),r.lookAt(t),Math.abs(r.fov-i)>.001&&(r.fov=i,r.updateProjectionMatrix())}only(e){let t=this.u;t.cit.visible=!!e.cit,t.fore.visible=!!e.fore,t.obs&&(t.obs.visible=!!e.obs),t.mts&&(t.mts.visible=!!e.mts),t.clouds.visible=!!e.clouds,t.axi.group.visible=!!e.axi,t.dust.visible=!!e.dust,t.showBalls=!!e.balls,t.showLines=!!e.lines;for(let i in t.isles)t.isles[i].visible=i===e.isle}mood(e,t,i){let s=this.u;s.mix(s.MC[e],s.MC[t||e],i||0)}},Ma=(n,e,t)=>Math.exp(-Math.pow((n-e)/t,2)),Jh=13.43,Pb=new ki([[0,1.75],[2.7,4.2],[6.2,8.5],[9.9,12.85],[10.35,13.3],[13.6,16.25]]),Ib=new ki([[13.2,17.36],[14.2,18.1],[18.9,23.75],[21,26.2],[24.7,29.4],[25.5,30.2],[31.6,36.4]]),Lb={id:"opening",dur:31.6,end:"home",map:n=>n<Jh?Math.min(17.3,Pb.at(n)[0]):Ib.at(n)[0],title:{en:"First Light",ru:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0441\u0432\u0435\u0442",uz:"Ilk nur"},caps:[[.35,2.75,{en:"Every universe begins with a question.",ru:"\u041B\u044E\u0431\u0430\u044F \u0432\u0441\u0435\u043B\u0435\u043D\u043D\u0430\u044F \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0441 \u0432\u043E\u043F\u0440\u043E\u0441\u0430.",uz:"Har bir koinot savoldan boshlanadi."}],[3.2,6.1,{en:"Someone dared to ask it \u2014 and the first star lit up.",ru:"\u041A\u0442\u043E-\u0442\u043E \u0440\u0435\u0448\u0438\u043B\u0441\u044F \u0435\u0433\u043E \u0437\u0430\u0434\u0430\u0442\u044C \u2014 \u0438 \u0437\u0430\u0436\u0433\u043B\u0430\u0441\u044C \u043F\u0435\u0440\u0432\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430.",uz:"Kimdir uni berishga jur\u02BCat etdi \u2014 va ilk yulduz yondi."}],[6.6,10,{en:"Five great stars followed.",ru:"\u0417\u0430 \u043D\u0435\u0439 \u0437\u0430\u0436\u0433\u043B\u0438\u0441\u044C \u043F\u044F\u0442\u044C \u0432\u0435\u043B\u0438\u043A\u0438\u0445 \u0437\u0432\u0451\u0437\u0434.",uz:"Uning ortidan besh buyuk yulduz yondi."}],[10.75,13.45,{en:"Every answer made the sky a little brighter.",ru:"\u041A\u0430\u0436\u0434\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 \u0434\u0435\u043B\u0430\u043B \u043D\u0435\u0431\u043E \u0447\u0443\u0442\u044C \u0441\u0432\u0435\u0442\u043B\u0435\u0435.",uz:"Har bir javob osmonni biroz yoritdi."}],[14.5,17.9,{en:"And where their light crossed, a citadel rose.",ru:"\u0410 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0438\u0445 \u0441\u0432\u0435\u0442 \u0441\u043E\u0448\u0451\u043B\u0441\u044F, \u0432\u044B\u0440\u043E\u0441\u043B\u0430 \u0446\u0438\u0442\u0430\u0434\u0435\u043B\u044C.",uz:"Ularning nuri kesishgan joyda qal\u02BCa ko\u02BBtarildi."}],[18.95,21.7,{en:"It is open to everyone who wants to know.",ru:"\u041E\u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0434\u043B\u044F \u0432\u0441\u0435\u0445, \u043A\u0442\u043E \u0445\u043E\u0447\u0435\u0442 \u0437\u043D\u0430\u0442\u044C.",uz:"U bilishni istagan har bir kishi uchun ochiq."}],[25.2,28.4,{en:"Hi! I\u2019m Axilotti. Shall we fly?",ru:"\u041F\u0440\u0438\u0432\u0435\u0442! \u042F \u0410\u043A\u0441\u0438\u043B\u043E\u0442\u0442\u0438. \u041F\u043E\u043B\u0435\u0442\u0435\u043B\u0438?",uz:"Salom! Men Aksilottiman. Uchdikmi?"}]],cues:[[.05,"pad",0],[.3,"spark"],[2.7,"burst"],[6.28,"star",0],[6.97,"star",1],[7.65,"star",2],[8.34,"star",3],[9,"star",4],[10,"whoosh"],[10.2,"pad",1],[13.3,"whoosh"],[13.85,"pad",2],[15.5,"bells"],[17.5,"riser"],[18.86,"beam"],[18.9,"fx",n=>{n.x.shock=n.t}],[20.8,"comet"],[24.65,"land"],[25.4,"hello"],[25.5,"fx",n=>{n.u.axi.play("wave"),n.u.axi.setMood("happy")}],[27.4,"pad",3],[27.9,"logo"],[30.3,"ui"]],init(n){let e=n.u,t=n.x;e.layout(),t.seed=e.glow("#fff0ff",1,2.4,2.6,{depthTest:!1,star:.9}),e.scene.add(t.seed),t.sys=["#7ff0d0","#6fb8ff","#ffc27a","#c79bff","#ff8fd0"].map(c=>{let h=e.glow(c,1,2.2,2.4,{depthTest:!1,star:.8});return h.visible=!1,e.scene.add(h),h});let i=t.C0=Pt(0,4200,0),s=e.P?.205:.74,r=e.P?1.5:1;t.P=[[-196,44,70],[-104,84,0],[0,62,-58],[104,88,0],[204,46,70]].map(c=>Pt(c[0]*s,c[1]*r,c[2]).add(i)),t.line=new ae(new Mn(Cb(t.P),140,.62,6),ua({k:1.6,pulses:1,speed:.3,depthTest:!1})),t.line.frustumCulled=!1,t.line.renderOrder=12,e.scene.add(t.line),t.gal={p:e.gal.home.clone(),s:e.gal.scale.clone(),r:e.gal.rotation.clone()},t.gi={p:e.giant.home.clone(),s:e.giant.scale.clone(),r:e.giant.rotation.clone()},t.ring=e.glow("#ffd6ff",1,1,1.2,{}),t.ring.visible=!1,e.scene.add(t.ring),t.dispose=()=>{[t.seed,...t.sys,t.line,t.ring].forEach(c=>{e.scene.remove(c),c.material.dispose()}),e.gal.home=t.gal.p,e.gal.scale.copy(t.gal.s),e.gal.rotation.copy(t.gal.r),e.giant.home=t.gi.p,e.giant.scale.copy(t.gi.s),e.beam.forEach(c=>c.scale.set(1,1,1))};let a=e.foreAt,o=e.homePose,l=e.P?1.75:1;t.kd=l,t.dive=new ki([[17,50*l,96,236*l],[18.6,56*l,40,160*l],[20.4,58*l,11,92*l],[22.6,26*l,12,100*l],[24.6,-18*l,25,104*l],[26.2,-30*l,44,78*l],[27.2,-34*l,46,70*l]]),t.dl=new ki([[17,0,40,0],[18.6,0,18,0],[20.4,0,12,0],[22.6,0,16,0],[24.2,0,27,0],[26.2,0,42,0],[27.2,0,40,0]]),t.fly=new ki([[25.5,46,92,-50],[26.1,40,66,0],[26.65,6,52,33],[27.15,-28,44,4],[27.6,-4,38,-30],[28.05,28,32,4],[28.55,12,20,52],[29.05,ii(6,a.x,.72),ii(12,a.y+7,.7),ii(60,a.z,.72)],[29.4,a.x,a.y+.02,a.z]]),t.home=o},run(n,e,t){let i=n.u,s=n.x,r=i.core.look,a=s.C0,o=i.axi,l=o.group,c=i.P?50:40;if(r.bars=0,r.fadeC.set(.055,.038,.19),r.fade=1-pt(n.t,0,.55),r.flash=0,n.warp.k=0,e<13.2){n.only({}),i.freeSky=!0,n.mood("void","home",.62+.3*pt(e,4.2,9)),i.starMat.uniforms.uK.value=.75+.25*pt(e,4.2,6.5),i.sky.material.uniforms.uNebK.value=1.7+.5*pt(e,4.4,8),Ee.uGlowCol.value.set(.2,.1,.42),i.giant.visible=!1,i.gal.visible=e>4.15,i.gal.home=a,i.gal.position.copy(a),i.gal.scale.setScalar(ii(10,300,Sa(e,4.2,8.4))),i.gal.rotation.set(0,e*.05,0),i.gal.h1.scale.setScalar(.16),i.gal.h2.scale.setScalar(.5),s.keepGal=1;let h=Hn(e,4,9.2),u=pt(e,9,13.2),f=Pt(0,4200+ii(1,205,h)-60*u,ii(26,430,h)-120*u),d=a.clone().add(Pt(0,ii(1,18,h),0));n.cam(f,d,c+14*Math.sin(Math.PI*Tn(e,4.1,5.8)),.1*Math.sin(e*.22));let g=.55+.45*pt(e,1.75,3);s.seed.visible=e<6,s.seed.position.copy(a).add(Pt(0,1,0));let v=1+.16*Math.sin(e*5.2)*pt(e,2.2,4),p=pt(e,3.9,4.35);s.seed.scale.setScalar((.35+1.5*g)*v*(1+p*14)),s.seed.material.uniforms.uA.value=g*(1-pt(e,4.4,5.4)),r.flash=.55*Math.exp(-Math.pow((e-4.28)/.13,2)),n.warp.k=.85*Math.sin(Math.PI*Tn(e,4.2,6.4)),n.warp.sp=-1;let m=[];s.sys.forEach((b,_)=>{let y=Sa(e,8.6+_*.8,9.4+_*.8);b.visible=y>0,b.position.copy(s.P[_]),b.scale.setScalar((26+26*Math.exp(-Math.pow((e-8.75-_*.8)/.22,2)))*y),y>.2&&m.push({i:_,p:s.P[_],a:pt(e,8.8+_*.8,9.5+_*.8)*(1-pt(e,12.6,13))})}),s.line.visible=e>9,s.line.material.uniforms.uDraw.value=pt(e,9,12.4),n.on.marks&&n.on.marks(m),n.warp.k=Math.max(n.warp.k,.9*pt(e,12.55,13.15)),e>12.5&&(n.warp.sp=2),r.flash+=.95*Ma(e,13.2,.15)}else if(e<17.35){i.freeSky=!0,n.on.marks&&s.m!==1&&(s.m=1,n.on.marks([])),n.only({}),n.mood("void","home",.5),i.gal.visible=!1,s.sys.forEach(v=>v.visible=!1),s.line.visible=s.seed.visible=!1,i.starMat.uniforms.uK.value=1,i.sky.material.uniforms.uNebK.value=1;let h=Pt(0,-4200,0),u=i.giant;u.visible=!0,u.home=h,u.position.copy(h),u.scale.setScalar(150);let f=Tn(e,13.2,17.35),d=new ki([[0,-470,95,330],[.42,-250,40,250],[.74,-70,14,214],[1,150,-26,190]]).at(f),g=new ki([[0,20,0,0],[.55,40,0,30],[1,420,-60,-160]]).at(f);n.cam(Pt(...d).add(h),Pt(...g).add(h),c+8*pt(f,.5,1),ii(-.1,.22,pt(f,0,1))),i.sky.material.uniforms.uNebK.value=2,r.flash=.95*(Ma(e,13.2,.15)+Ma(n.t,Jh,.13)),n.warp.k=.85*pt(n.t,12.5,13.35),n.warp.sp=2}else{i.freeSky=!1,s.keepGal!==2&&(s.keepGal=2,i.gal.home=s.gal.p,i.gal.scale.copy(s.gal.s),i.gal.rotation.copy(s.gal.r),i.gal.h1.scale.setScalar(.3),i.gal.h2.scale.set(1,.62,1),i.giant.home=s.gi.p,i.giant.scale.copy(s.gi.s),i.giant.visible=i.gal.visible=!0,i.pickClouds()),n.only({cit:1,fore:e>27,obs:e>25,mts:1,clouds:1,axi:e>25.5,dust:1,balls:e>27.4,lines:e>31.5}),n.mood("home"),i.sky.material.uniforms.uNebK.value=1.25;let h=pt(e,19.4,23.6),u=pt(e,19.4,22.8);Ee.uLit.value=h,Ee.uWin.value=ii(.05,1,u);let f=pt(e,22,23.7),d=Math.exp(-Math.pow((e-23.95)/.55,2));Ee.uBeamP.value=e<23.7?.06+.6*f*f:1+1.5*d+.25*(1-pt(e,24,30)),i.beam.forEach((b,_)=>{let y=e<23.7?.001:ii(6*(_?1:2.2),1,pt(e,23.9,26.5));b.scale.set(y,e<23.7?.001:ii(3.2,1,pt(e,25,31)),y)}),r.flash=.42*Ma(e,23.78,.1)+.95*Ma(n.t,Jh,.13),r.ab=1.2*Math.exp(-Math.pow((e-23.8)/.3,2));let g=Tn(e,23.72,25.2);if(s.ring.visible=g>0&&g<1,s.ring.position.set(0,45,0),s.ring.scale.setScalar(6+150*Sa(g,0,1)),s.ring.material.uniforms.uA.value=.5*Math.pow(1-g,2.5),i.arc){let b=pt(e,31.8,34.2);i.arc.material.uniforms.uDraw.value=b,i.ring.material.uniforms.uDraw.value=pt(e,31.6,33.6)}let v=s.dive.v(e),p=s.dl.v(e),m=s.home;if(e>25.5){let b=s.fly.at(e),_=Pt(...b);if(e<29.4){let C=Pt(...s.fly.at(e+.06)),I=C.sub(_);o.fly(1),l.position.copy(_),I.lengthSq()>1e-4&&(l.rotation.y=Math.atan2(I.x,I.z)),l.scale.setScalar(ii(i.P?1.7:2,1,Hn(e,27.9,29.3))),e>25.6&&n.trail.emit(_.clone().add(Pt(0,1.2,0)),1.5),o.setMood("excited")}else s.landed||(s.landed=1,o.fly(0),o.play("land"),o.setMood("wow"),n.trail.burst(l.position.clone().add(Pt(0,.3,0)),46,4,.8)),i.seatAxi(),e<30.25?o.look(1,-.25):s.met||(s.met=1,o.look(-.05,-.02)),e>33.4&&!s.fr&&(s.fr=1,o.free());let y=Hn(e,25.9,26.7),E=Hn(e,27.55,29.35),M=Pt(...s.fly.at(e+.05)),x=Pt(M.x,0,M.z+2).normalize(),S=Pt(...s.fly.at(e+.2)).sub(Pt(...s.fly.at(e-.1))).setY(0).normalize(),R=M.addScaledVector(x,i.P?17:13).addScaledVector(S,i.P?13:15).add(Pt(0,2.2,0)),A=_.clone().add(Pt(0,2.4,0)).lerp(Pt(0,_.y,0),.1);v=v.lerp(R,y).lerp(m.pos,E),p=p.lerp(A,pt(e,25.6,26.4)).lerp(m.look,pt(e,28.3,30.2))}n.cam(v,p,ii(c+6*pt(e,26,26.7)*(1-pt(e,28,29.4)),m.fov,pt(e,27.8,30)),(.05*Math.sin(e*.5)+.13*Math.sin((e-26)*1.9)*pt(e,26,26.6))*(1-pt(e,27.6,29.2)))}}},wa=(n,e,t,i,s,r,a,o={})=>({id:n,isle:e,dur:i,title:t,caps:a,need:e?void 0:"obs",cues:[[.1,"pad",o.ch||0],...o.cues||[],[i*.5,"pad",(o.ch||0)+1],[i-3.4,"bells"]],init(l){let c=e?{S:[-1e3,30,-620],M:[1e3,60,-540],T:[140,-10,-1700]}[e]:[0,0,0];if(l.x.o=Pt(...c),l.x.p=new ki(s),l.x.l=new ki(r),o.init&&o.init(l),e){let h=l.u.spotOf(e);l.u.axi.group.position.copy(h.p),l.u.axi.group.scale.setScalar(h.s),l.u.axi.group.rotation.y=h.ry}},run(l,c,h){let u=l.u,f=u.core.look;f.bars=0,f.fadeC.set(.2,.13,.52),f.fade=Math.max(1-pt(c,0,.7),pt(c,i-.75,i-.05)),f.bloom=o.bloom||.7,u.sky.material.uniforms.uNebK.value=1.5;let d=1-Sa(c,0,1.9);if(l.warp.k=.55*d,l.warp.sp=2,l.only(e?{isle:e,clouds:1,axi:1,dust:1}:{cit:1,fore:1,obs:1,mts:1,clouds:1,axi:n==="A",dust:1,balls:0}),l.mood(o.mood||e||n),e&&!l.x.cl){l.x.cl=1;let m=u.place;u.place=e,u.pickClouds(),u.place=m}let g=(u.P,1),v=l.x.l.v(c).add(l.x.o),p=l.x.p.v(c).add(l.x.o);if(p.sub(v).multiplyScalar((u.P?1.12:1)*(1+.75*d)).add(v),l.cam(p,v,(u.P?56:42)+9*d,.06*Math.sin(c*.33)-.12*d),e&&o.axi){let m=u.axi.group,b=o.axi.find(y=>c>=y[0]&&c<y[1]),_=u.spotOf(e).s;if(m.visible=!!b,b){let y=Tn(c,b[0],b[0]+.55);m.scale.setScalar(_*Math.max(.001,y<1?1+2.4*Math.pow(y-1,3)+1.4*Math.pow(y-1,2):1)),l.x.ax!==b&&(l.x.ax=b,u.axi.play(b[2]||"wave"),u.axi.setMood(b[3]||"happy"),l.trail.burst(m.position.clone().add(Pt(0,1.2,0)),34,4,.8))}}o.run&&o.run(l,c,h)}}),Db=wa("S","S",{en:"From Stardust to Thought",ru:"\u041E\u0442 \u0437\u0432\u0451\u0437\u0434\u043D\u043E\u0439 \u043F\u044B\u043B\u0438 \u0434\u043E \u043C\u044B\u0441\u043B\u0438",uz:"Yulduz changidan tafakkurgacha"},30,[[0,23,14.5,10],[5.5,9,13.5,13],[10.5,18,8.5,21],[14.5,-1,7.5,24],[18.5,-11,5,19.5],[22.5,-21,11,21],[26,-6,22,36],[30,8,25,58]],[[0,15.6,12.6,-1.5],[5.5,15.2,12.2,-1.5],[10.5,8.6,7.2,10.2],[14.5,7,5.5,9.5],[18.5,-7.8,2.8,9.8],[22.5,-13,8.5,-1],[26,-1.5,12.5,-6],[30,0,8,0]],[[1,5.4,{en:"The iron in your blood was forged inside a star.",ru:"\u0416\u0435\u043B\u0435\u0437\u043E \u0432 \u0442\u0432\u043E\u0435\u0439 \u043A\u0440\u043E\u0432\u0438 \u0432\u044B\u043A\u043E\u0432\u0430\u043D\u043E \u0432\u043D\u0443\u0442\u0440\u0438 \u0437\u0432\u0435\u0437\u0434\u044B.",uz:"Qoningdagi temir yulduz ichida yaralgan."}],[6.2,10.6,{en:"Atoms learned to hold on to each other. We call it chemistry.",ru:"\u0410\u0442\u043E\u043C\u044B \u043D\u0430\u0443\u0447\u0438\u043B\u0438\u0441\u044C \u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F \u0434\u0440\u0443\u0433 \u0437\u0430 \u0434\u0440\u0443\u0433\u0430. \u041C\u044B \u0437\u043E\u0432\u0451\u043C \u044D\u0442\u043E \u0445\u0438\u043C\u0438\u0435\u0439.",uz:"Atomlar bir-birini tutishni o\u02BBrgandi. Biz buni kimyo deymiz."}],[11.2,15.6,{en:"Molecules learned to copy themselves. We call it life.",ru:"\u041C\u043E\u043B\u0435\u043A\u0443\u043B\u044B \u043D\u0430\u0443\u0447\u0438\u043B\u0438\u0441\u044C \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0435\u0431\u044F. \u041C\u044B \u0437\u043E\u0432\u0451\u043C \u044D\u0442\u043E \u0436\u0438\u0437\u043D\u044C\u044E.",uz:"Molekulalar o\u02BBzidan nusxa olishni o\u02BBrgandi. Biz buni hayot deymiz."}],[16.4,21.2,{en:"And life learned to ask why. We call it a mind.",ru:"\u0410 \u0436\u0438\u0437\u043D\u044C \u043D\u0430\u0443\u0447\u0438\u043B\u0430\u0441\u044C \u0441\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0442\u044C \xAB\u043F\u043E\u0447\u0435\u043C\u0443\xBB. \u041C\u044B \u0437\u043E\u0432\u0451\u043C \u044D\u0442\u043E \u0440\u0430\u0437\u0443\u043C\u043E\u043C.",uz:"Hayot esa \xABnega?\xBB deb so\u02BBrashni o\u02BBrgandi. Biz buni ong deymiz."}],[22.4,28.4,{en:"Science is stardust, trying to understand itself.",ru:"\u041D\u0430\u0443\u043A\u0430 \u2014 \u044D\u0442\u043E \u0437\u0432\u0451\u0437\u0434\u043D\u0430\u044F \u043F\u044B\u043B\u044C, \u043A\u043E\u0442\u043E\u0440\u0430\u044F \u043F\u044B\u0442\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u043D\u044F\u0442\u044C \u0441\u0435\u0431\u044F.",uz:"Fan \u2014 o\u02BBzini tushunishga urinayotgan yulduz changi."}]],{ch:4,axi:[[13.6,99,"wave","happy"]]}),Fb=wa("M","M",{en:"The Shape of Truth",ru:"\u0424\u043E\u0440\u043C\u0430 \u0438\u0441\u0442\u0438\u043D\u044B",uz:"Haqiqat shakli"},30,[[0,3,7.5,19],[5,-8,8.5,15],[10,-13,14,12],[14.5,2,21,12],[18.5,15,13,16],[22.5,12,6,23],[26,2,14,40],[30,-9,22,58]],[[0,0,7.4,3],[5,0,7.6,2],[10,-3,13,-10],[14.5,0,17,-13],[18.5,3,11,-9],[22.5,9.2,2,12.4],[26,2,6,2],[30,0,8,0]],[[1,5.2,{en:"There are only five perfectly regular solids. Not four. Not six.",ru:"\u041F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u044B\u0445 \u043C\u043D\u043E\u0433\u043E\u0433\u0440\u0430\u043D\u043D\u0438\u043A\u043E\u0432 \u0432\u0441\u0435\u0433\u043E \u043F\u044F\u0442\u044C. \u041D\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0438 \u043D\u0435 \u0448\u0435\u0441\u0442\u044C.",uz:"Muntazam ko\u02BBpyoqlar faqat beshta. To\u02BBrtta ham, oltita ham emas."}],[6,11,{en:"Nobody chose that number. Someone proved it.",ru:"\u042D\u0442\u043E \u0447\u0438\u0441\u043B\u043E \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0432\u044B\u0431\u0438\u0440\u0430\u043B. \u0415\u0433\u043E \u0434\u043E\u043A\u0430\u0437\u0430\u043B\u0438.",uz:"Bu sonni hech kim tanlamagan. Uni isbotlashgan."}],[11.8,17,{en:"In Samarkand, Ulugh Beg mapped 1,018 stars without a telescope.",ru:"\u0412 \u0421\u0430\u043C\u0430\u0440\u043A\u0430\u043D\u0434\u0435 \u0423\u043B\u0443\u0433\u0431\u0435\u043A \u0441\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043A\u0430\u0442\u0430\u043B\u043E\u0433 1018 \u0437\u0432\u0451\u0437\u0434 \u2014 \u0431\u0435\u0437 \u0442\u0435\u043B\u0435\u0441\u043A\u043E\u043F\u0430.",uz:"Samarqandda Ulug\u02BBbek 1018 yulduzni teleskopsiz xaritaga tushirdi."}],[17.8,22.4,{en:"He had angles, patience and mathematics.",ru:"\u0423 \u043D\u0435\u0433\u043E \u0431\u044B\u043B\u0438 \u0443\u0433\u043B\u044B, \u0442\u0435\u0440\u043F\u0435\u043D\u0438\u0435 \u0438 \u043C\u0430\u0442\u0435\u043C\u0430\u0442\u0438\u043A\u0430.",uz:"Uning burchaklari, sabri va matematikasi bor edi."}],[23.2,28.4,{en:"Learn its shape once, and it stays true forever.",ru:"\u041F\u043E\u0439\u043C\u0438 \u0444\u043E\u0440\u043C\u0443 \u0438\u0441\u0442\u0438\u043D\u044B \u043E\u0434\u0438\u043D \u0440\u0430\u0437 \u2014 \u0438 \u043E\u043D\u0430 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0432\u0435\u0440\u043D\u043E\u0439 \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430.",uz:"Haqiqat shaklini bir bor anglasang, u abadiy to\u02BBg\u02BBri qoladi."}]],{ch:6,axi:[[20.6,99,"jump","excited"]]}),Nb=wa("T","T",{en:"Machines that Learn",ru:"\u041C\u0430\u0448\u0438\u043D\u044B, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0443\u0447\u0430\u0442\u0441\u044F",uz:"O\u02BBrganuvchi mashinalar"},29,[[0,-4,7.5,11],[5,7,8,10],[9.5,10,13,5],[13.5,-6,13,13],[17.5,-20,8,17],[21.5,6,5.5,20],[25,20,9,22],[29,9,22,54]],[[0,0,6,-1.6],[5,0,5.8,-1.6],[9.5,-3,13,-11],[13.5,-7,9,-4],[17.5,-14.2,5.6,5.4],[21.5,8,3.4,5],[25,14.4,2.8,5],[29,0,7,0]],[[1,5.2,{en:"This machine knows nothing. It only counts its mistakes.",ru:"\u042D\u0442\u0430 \u043C\u0430\u0448\u0438\u043D\u0430 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0437\u043D\u0430\u0435\u0442. \u041E\u043D\u0430 \u043B\u0438\u0448\u044C \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u0441\u0432\u043E\u0438 \u043E\u0448\u0438\u0431\u043A\u0438.",uz:"Bu mashina hech narsani bilmaydi. U faqat xatolarini sanaydi."}],[6,10.8,{en:"Then it changes a little, and tries again. Millions of times.",ru:"\u041F\u043E\u0442\u043E\u043C \u0447\u0443\u0442\u044C \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0438 \u043F\u0440\u043E\u0431\u0443\u0435\u0442 \u0441\u043D\u043E\u0432\u0430. \u041C\u0438\u043B\u043B\u0438\u043E\u043D\u044B \u0440\u0430\u0437.",uz:"So\u02BBng biroz o\u02BBzgaradi va yana urinadi. Millionlab marta."}],[11.6,16.4,{en:"You do the same \u2014 only with far fewer tries.",ru:"\u0422\u044B \u0434\u0435\u043B\u0430\u0435\u0448\u044C \u0442\u043E \u0436\u0435 \u0441\u0430\u043C\u043E\u0435 \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u043F\u044B\u0442\u043E\u043A \u043D\u0443\u0436\u043D\u043E \u0433\u043E\u0440\u0430\u0437\u0434\u043E \u043C\u0435\u043D\u044C\u0448\u0435.",uz:"Sen ham shunday qilasan \u2014 faqat ancha kam urinishda."}],[17.2,21.8,{en:"Learn to write its instructions, and it works for you.",ru:"\u041D\u0430\u0443\u0447\u0438\u0441\u044C \u043F\u0438\u0441\u0430\u0442\u044C \u0434\u043B\u044F \u043D\u0435\u0451 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438 \u2014 \u0438 \u043E\u043D\u0430 \u0431\u0443\u0434\u0435\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u043D\u0430 \u0442\u0435\u0431\u044F.",uz:"Unga ko\u02BBrsatma yozishni o\u02BBrgan \u2014 u sen uchun ishlaydi."}],[22.6,27.4,{en:"Learn to protect it, and it stays yours.",ru:"\u041D\u0430\u0443\u0447\u0438\u0441\u044C \u0435\u0451 \u0437\u0430\u0449\u0438\u0449\u0430\u0442\u044C \u2014 \u0438 \u043E\u043D\u0430 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0442\u0432\u043E\u0435\u0439.",uz:"Uni himoya qilishni o\u02BBrgan \u2014 u seniki bo\u02BBlib qoladi."}]],{ch:8,bloom:.55,axi:[[17.8,99,"wave","happy"]]}),Ub=wa("A",null,{en:"The Library that Never Sleeps",ru:"\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430, \u043A\u043E\u0442\u043E\u0440\u0430\u044F \u043D\u0435 \u0441\u043F\u0438\u0442",uz:"Uxlamaydigan kutubxona"},29,[[0,-2,1.5,58],[4.5,5,3,36],[8.5,17,9,33],[12.5,31,13,23],[16.5,24,24,27],[20.5,-4,36,34],[24.5,-30,32,48],[29,-40,22,100]],[[0,0,7,9],[4.5,0,6,9],[8.5,9,6,3],[12.5,12,9,-2],[16.5,0,20,-2],[20.5,0,31,-2.6],[24.5,0,25,-2],[29,0,14,0]],[[1,5,{en:"Once, a book cost more than a house.",ru:"\u041A\u043E\u0433\u0434\u0430-\u0442\u043E \u043A\u043D\u0438\u0433\u0430 \u0441\u0442\u043E\u0438\u043B\u0430 \u0434\u043E\u0440\u043E\u0436\u0435 \u0434\u043E\u043C\u0430.",uz:"Bir paytlar kitob uydan qimmat turgan."}],[5.8,10.6,{en:"People copied them by hand, one candle at a time.",ru:"\u0418\u0445 \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u044B\u0432\u0430\u043B\u0438 \u043E\u0442 \u0440\u0443\u043A\u0438, \u0441\u0432\u0435\u0447\u0430 \u0437\u0430 \u0441\u0432\u0435\u0447\u043E\u0439.",uz:"Ularni qo\u02BBlda ko\u02BBchirishgan \u2014 sham ketidan sham yoqib."}],[11.4,16,{en:"Every window here is someone who stayed up to understand.",ru:"\u041A\u0430\u0436\u0434\u043E\u0435 \u043E\u043A\u043D\u043E \u0437\u0434\u0435\u0441\u044C \u2014 \u0442\u043E\u0442, \u043A\u0442\u043E \u043D\u0435 \u043B\u043E\u0436\u0438\u043B\u0441\u044F \u0441\u043F\u0430\u0442\u044C, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043D\u044F\u0442\u044C.",uz:"Bu yerdagi har bir deraza \u2014 tushunish uchun uxlamagan kimdir."}],[17,21.6,{en:"Finish a lesson, and one more window lights up. Yours.",ru:"\u0417\u0430\u043A\u043E\u043D\u0447\u0438 \u0443\u0440\u043E\u043A \u2014 \u0438 \u0437\u0430\u0433\u043E\u0440\u0438\u0442\u0441\u044F \u0435\u0449\u0451 \u043E\u0434\u043D\u043E \u043E\u043A\u043D\u043E. \u0422\u0432\u043E\u0451.",uz:"Darsni tugat \u2014 yana bir deraza yonadi. Seniki."}],[22.6,27.4,{en:"The library never sleeps. Come in any time.",ru:"\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u0441\u043F\u0438\u0442. \u0417\u0430\u0445\u043E\u0434\u0438 \u0432 \u043B\u044E\u0431\u043E\u0435 \u0432\u0440\u0435\u043C\u044F.",uz:"Kutubxona hech qachon uxlamaydi. Istalgan payt kel."}]],{ch:2,mood:"A",bloom:.46}),Ob={...wa("R",null,{en:"Four Moving Dots",ru:"\u0427\u0435\u0442\u044B\u0440\u0435 \u0434\u0432\u0438\u0436\u0443\u0449\u0438\u0435\u0441\u044F \u0442\u043E\u0447\u043A\u0438",uz:"To\u02BBrt harakatlanuvchi nuqta"},30,[[0,0,0,0]],[[0,0,0,0]],[[1,5.4,{en:"January 1610. Galileo points a tube of glass at Jupiter.",ru:"\u042F\u043D\u0432\u0430\u0440\u044C 1610 \u0433\u043E\u0434\u0430. \u0413\u0430\u043B\u0438\u043B\u0435\u0439 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0442\u0440\u0443\u0431\u0443 \u0441\u043E \u0441\u0442\u0451\u043A\u043B\u0430\u043C\u0438 \u043D\u0430 \u042E\u043F\u0438\u0442\u0435\u0440.",uz:"1610-yil yanvar. Galiley shisha quvurni Yupiterga qaratadi."}],[6.2,11,{en:"Beside it: small bright dots. The next night, they have moved.",ru:"\u0420\u044F\u0434\u043E\u043C \u2014 \u044F\u0440\u043A\u0438\u0435 \u0442\u043E\u0447\u043A\u0438. \u041D\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0443\u044E \u043D\u043E\u0447\u044C \u043E\u043D\u0438 \u0441\u0434\u0432\u0438\u043D\u0443\u043B\u0438\u0441\u044C.",uz:"Yonida \u2014 mayda yorqin nuqtalar. Ertasi kechasi ular siljigan."}],[11.8,16.8,{en:"Moons. Not everything circles the Earth.",ru:"\u041B\u0443\u043D\u044B. \u041D\u0435 \u0432\u0441\u0451 \u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u0417\u0435\u043C\u043B\u0438.",uz:"Yo\u02BBldoshlar. Hamma narsa ham Yer atrofida aylanmaydi."}],[17.6,22.6,{en:"One of the four is Ganymede \u2014 the coin in your pocket is named after it.",ru:"\u041E\u0434\u043D\u0430 \u0438\u0437 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u2014 \u0413\u0430\u043D\u0438\u043C\u0435\u0434. \u0412 \u0435\u0451 \u0447\u0435\u0441\u0442\u044C \u043D\u0430\u0437\u0432\u0430\u043D\u0430 \u043C\u043E\u043D\u0435\u0442\u0430 \u0432 \u0442\u0432\u043E\u0451\u043C \u043A\u0430\u0440\u043C\u0430\u043D\u0435.",uz:"To\u02BBrttadan biri \u2014 Ganimed. Cho\u02BBntagingdagi tanga uning nomi bilan atalgan."}],[23.4,28.4,{en:"Research is looking twice, and believing what moved.",ru:"\u0418\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u044C \u2014 \u0437\u043D\u0430\u0447\u0438\u0442 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0432\u0430\u0436\u0434\u044B \u0438 \u043F\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0442\u043E\u043C\u0443, \u0447\u0442\u043E \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u043E\u0441\u044C.",uz:"Tadqiqot \u2014 ikki marta qarash va o\u02BBzgargan narsaga ishonish."}]],{ch:5,mood:"R",init(n){let e=n.u,t=e.obs,i=r=>Pt(...r).applyMatrix4(new tt().makeRotationY(t.rotation.y).setPosition(t.position));n.x.m=i;let s=n.x.J=i([0,4,0]).add(Pt(330,340,-660));n.x.gi={p:e.giant.home.clone(),s:e.giant.scale.clone()},n.x.dots=[0,1,2,3].map(r=>{let a=e.glow(["#ffe6c4","#ffffff","#cfe0ff","#ffd0e8"][r],7,2.2,2.6,{depthTest:!1,star:.5});return e.scene.add(a),a}),n.x.c1=oe("#3a1f8f",.9),n.x.c2=oe("#5a2fae",.9),n.x.c3=oe("#ff8fd8",.5),n.x.gd=s.clone().sub(e.camHome).normalize(),n.x.gk=Ee.uGlowDir.value.clone(),n.x.dispose=()=>{Ee.uGlowDir.value.copy(n.x.gk),n.x.dots.forEach(r=>e.scene.remove(r)),e.giant.home=n.x.gi.p,e.giant.scale.copy(n.x.gi.s)}}}),run(n,e){let t=n.u,i=t.core.look,s=n.x,r=s.m;i.bars=0,i.fadeC.set(.2,.13,.52),i.fade=Math.max(1-pt(e,0,.7),pt(e,29.2,29.95)),i.bloom=.8;let a=1-Sa(e,0,1.9);n.warp.k=.55*a+.7*Math.sin(Math.PI*Tn(e,7.4,10.6)),n.warp.sp=2,n.only({cit:1,fore:0,obs:1,mts:1,clouds:1,axi:0,dust:1,balls:0}),n.mood("R");let o=Hn(e,7,10.8),l=Hn(e,23,28.5),c=o*(1-.6*l);Ee.uSkyTop.value.lerp(s.c1,c),Ee.uSkyMid.value.lerp(s.c2,c),Ee.uGlowCol.value.lerp(s.c3,c),Ee.uGlowDir.value.lerp(s.gd,c).normalize(),t.sky.material.uniforms.uNebK.value=1.3+2.1*c,t.giant.home=s.J.clone().sub(t.cam.position.clone().sub(t.camHome).multiplyScalar(.93)),t.giant.scale.setScalar(ii(34,112,Hn(e,8.6,14.5))*ii(1,.55,l)),t.giant.visible=!0,t.gal.visible=!0,s.dots.forEach((g,v)=>{let p=[1.77,3.55,7.15,16.7][v],m=e*6.2832/p*1+v*1.9,b=t.giant.scale.x*[1.45,1.8,2.25,2.9][v];g.position.copy(s.J).add(Pt(Math.cos(m)*b,Math.cos(m)*b*.1,0)),g.scale.setScalar(ii(11,24,Hn(e,8.6,14.5))*(v===2?1+.6*Math.exp(-Math.pow((e-19)/1.2,2)):1)),g.visible=e>5.6,g.material.uniforms.uA.value=pt(e,5.6,7.4)*(1-.7*l)});let h=new ki([[0,-17,5.5,22],[4,-9,6.5,15],[7.4,-3.2,5.6,8.4],[12,-1,8,6],[23,0,9,7],[30,-20,13,34]]).at(e),u=r([0,4.6,0]),f=r(h),d=u.lerp(s.J,o*(1-l*.86));if(o>0&&o<1){let g=u.clone().sub(f).normalize()}n.cam(f,d,ii(t.P?56:42,t.P?40:26,o*(1-l)),.05*Math.sin(e*.4))}},Zh={opening:Lb,S:Db,M:Fb,A:Ub,R:Ob,T:Nb};var kb="precision highp float;in vec4 vC;out vec4 o;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);float s=exp(-r*3.4)+exp(-r*22.)*1.4;o=vec4(vC.rgb*vC.a*s,1.);}",Zl=class{constructor(e,t=260){this.core=e,this.n=t,this.i=0,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.l=new Float32Array(t),this.sz=new Float32Array(t),this.c=new Float32Array(t*4);let i=this.g=new _t;i.setAttribute("position",new bt(this.p,3).setUsage(aa)),i.setAttribute("c",new bt(this.c,4).setUsage(aa)),i.setAttribute("s",new bt(this.sz,1).setUsage(aa)),this.m=new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,blending:Xt,uniforms:{uH:{value:800}},vertexShader:"in vec4 c;in float s;out vec4 vC;uniform float uH;void main(){vC=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(s*uH/-m.z,0.,64.);}",fragmentShader:kb}),this.o=new bn(i,this.m),this.o.frustumCulled=!1,this.o.renderOrder=10,e.scene.add(this.o),this.col=[oe("#ffb0e4",1.6),oe("#c08cff",1.6),oe("#8fb4ff",1.6),oe("#ffe0b0",1.8)],this.last=null}setColor(e){if(e){let t=oe(e,1.7);this.col=[t,t,oe("#ffffff",1.4),t]}}put(e,t,i,s,r,a,o,l,c){let h=this.i=(this.i+1)%this.n;this.p.set([e,t,i],h*3),this.v.set([s,r,a],h*3),this.l[h]=o,this.sz[h]=l,this.c.set([c.x,c.y,c.z,1],h*4)}emit(e,t=1){let i=()=>Math.random()-.5,s=this.last||e,r=Math.min(9,e.distanceTo(s)),a=Math.min(7,2+Math.floor(r*1.2));for(let o=0;o<a;o++){let l=o/a,c=this.col[Math.random()*4|0];this.put(s.x+(e.x-s.x)*l+i()*.7*t,s.y+(e.y-s.y)*l+i()*.7*t,s.z+(e.z-s.z)*l+i()*.7*t,i()*1.2,i()*1.2-.3,i()*1.2,.9+Math.random()*.7,(.1+Math.random()*.22)*t,c)}this.last=e.clone(),this.lt=.2}burst(e,t=60,i=6,s=1,r){for(let a=0;a<t;a++){let o=Math.random()*6.283,l=Math.acos(Math.random()*2-1),c=i*(.35+Math.random()*.8),h=(r||this.col)[Math.random()*(r||this.col).length|0];this.put(e.x,e.y,e.z,Math.cos(o)*Math.sin(l)*c,Math.cos(l)*c,Math.sin(o)*Math.sin(l)*c,.8+Math.random()*.9,(.14+Math.random()*.26)*s,h)}}update(e){this.m.uniforms.uH.value=this.core.ih,this.lt>0&&(this.lt-=e,this.lt<=0&&(this.last=null));let t=0;for(let i=0;i<this.n;i++){if(this.l[i]<=0){this.c[i*4+3]&&(this.c[i*4+3]=0);continue}t=1,this.l[i]-=e;let s=i*3,r=Math.exp(-e*1.6);this.v[s]*=r,this.v[s+1]=this.v[s+1]*r-e*.5,this.v[s+2]*=r,this.p[s]+=this.v[s]*e,this.p[s+1]+=this.v[s+1]*e,this.p[s+2]+=this.v[s+2]*e,this.c[i*4+3]=Math.max(0,Math.min(1,this.l[i]*1.4))}this.o.visible=!!t,t&&(this.g.attributes.position.needsUpdate=this.g.attributes.c.needsUpdate=this.g.attributes.s.needsUpdate=!0)}},$l=class{constructor(e,t=420){this.core=e;let i=new Float32Array(t*6),s=new Float32Array(t*6);for(let a=0;a<t;a++){let o=Math.random()*6.283,l=3+Math.pow(Math.random(),.6)*34,c=Math.cos(o)*l,h=Math.sin(o)*l,u=Math.random(),f=Math.random();i.set([c,h,0,c,h,1],a*6),s.set([u,f,.4+Math.random()*.8,u,f,.4],a*6),s[a*6+5]=s[a*6+2]}let r=new _t;r.setAttribute("position",new bt(i,3)),r.setAttribute("a",new bt(s,3)),this.m=new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,depthTest:!1,blending:Xt,uniforms:{uT:{value:0},uK:{value:0},uC:{value:oe("#c4b4ff",1)}},vertexShader:"in vec3 a;out float vA;out float vH;uniform float uT,uK;void main(){float z=fract(a.x+uT*a.z);float d=-150.*(1.-z)-2.;d-=position.z*(3.+34.*uK)*a.z;vec4 p=projectionMatrix*vec4(position.xy,d,1.);vA=uK*smoothstep(0.,.25,z)*(1.-smoothstep(.9,1.,z))*(1.-position.z);vH=a.y;gl_Position=p;}",fragmentShader:"precision highp float;in float vA,vH;out vec4 o;uniform vec3 uC;void main(){o=vec4(mix(uC,vec3(1.,.75,.95),step(.7,vH))*vA*1.25,1.);}"}),this.o=new ns(r,this.m),this.o.frustumCulled=!1,this.o.renderOrder=20,this.o.visible=!1,e.scene.add(this.o),this.k=0,this.sp=1}update(e){let t=this.m.uniforms;t.uK.value=this.k,t.uT.value+=e*(.25+this.k*1.5)*this.sp,this.o.visible=this.k>.01}};var Gn=(n=0,e=0,t=0)=>new D(n,e,t),Ql=(n,e,t)=>Math.min(t,Math.max(e,n)),Xd={S:"#7ff0d0",M:"#6fb8ff",A:"#ffc27a",R:"#c79bff",T:"#ff8fd0",home:"#ffe0ff"},Bb={home:[[1.5,7,-2,27,13,14],[0,24,-2.6,9,24,9],[2,-15,-1,28,15,15]],S:[[0,-9,0,29,10,21],[-1.5,9,-7.5,5,12,5],[-1.5,15.5,-7.5,11,6,11],[-15.8,8,-1.2,5,12,5],[15.6,4,-1.5,6,6,6]],M:[[0,-9,0,29,10,21],[0,8,-11,7.5,16,8],[0,3,-10.5,16,6,5]],T:[[0,-9,0,27,10,19],[0,9,-11.5,13,13,4.5],[0,5.9,-1.6,4,4,4],[-14.2,5,5.4,3.4,7,3.4]]},ec=class n{constructor(e,t,i){this.u=e,this.trail=t,this.warp=i,this.on=!1,this.inp={x:0,y:0,b:0},this.keys={},this.g=new st,this.g.visible=!1,e.scene.add(this.g)}center(){let e=this.u,t=e.place;return t==="A"||t==="R"||t==="home"?Gn(0,0,0):e.isles[t].position.clone()}key(){let e=this.u.place;return e==="A"||e==="R"?"home":e}start(e={}){let t=this.u;if(this.on||t.fl||t.film)return!1;this.h=e,this.on=!0;let i=t.axi.group;this.p=i.position.clone().add(Gn(0,1.5,0)),this.yaw=i.rotation.y;let s=this.center();return this.key()==="home"?this.yaw=Math.atan2(s.x-this.p.x,s.z-this.p.z):this.yaw=Math.atan2(s.x-this.p.x,s.z-this.p.z),this.pitch=.16,this.bank=0,this.sp=6,this.s=1,this.vyaw=0,this.vp=0,this.cp=t.cam.position.clone(),this.cl=t.lookNow?t.lookNow.clone():s,this.cf=t.cam.fov,this.t=0,this.near=null,i.scale.setScalar(1),t.axi.fly(1),t.axi.setMood("excited"),this.build(),t.film=(r,a)=>this.step(r,a),t.showLines=!1,!0}stop(e){if(!this.on)return;let t=this.u;this.on=!1,t.film=null,this.g.visible=!1,this.clear(),t.axi.fly(0),t.axi.setMood("happy"),t.axi.free(),t.showLines=void 0,this.warp.k=0,t.core.look.ab=0,t.cam.up.set(0,1,0),t.focus=null;let i=t.spotOf(t.place);if(t.axi.group.rotation.set(0,0,0),e!=="keep"){t.axi.group.position.copy(i.p),t.axi.group.scale.setScalar(i.s);let s=t.poseOf(t.place);t.faceCam(s.pos,i.ry,99),t.toPose(s,1.6),t.pose=s}this.h.end&&this.h.end()}clear(){for(;this.g.children.length;)this.g.children.pop().traverse(t=>{t.material&&t.material.dispose&&t.material.dispose()});this.sh=[],this.gt=[]}build(){this.clear();let e=this.u,t=this.center(),i=this.key();this.g.visible=!0;let s=this.h.taken&&this.h.taken(e.place)||{},r=i==="home"?[[-16,9,44],[0,5,34],[16,10,42],[38,16,18],[44,24,-12],[20,34,-34],[-16,40,-30],[-40,26,-14],[-42,14,16],[-14,38,16],[14,50,6],[0,62,-2]]:[[-10,6,25],[8,8,23],[24,7,14],[32,12,-4],[18,16,-20],[-4,26,-20],[-24,18,-14],[-32,10,4],[-22,7,18],[0,14,8],[-9,21,3],[9,24,-4]],a=n.sg||(n.sg=(()=>{let h=new _n;for(let f=0;f<10;f++){let d=f/10*Math.PI*2+Math.PI/2,g=f%2?.42:.92;h[f?"lineTo":"moveTo"](Math.cos(d)*g,Math.sin(d)*g)}let u=new Fn(h,{depth:.18,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});return u.translate(0,0,-.09),u})());r.forEach((h,u)=>{if(s[u])return;let f=new st,d=new ae(a,new oi({color:new Ge(2.4,1.45,.42)}));f.add(d,e.glow("#ffd27a",2.6,.55,2.1)),f.position.set(...h).add(t),f.i=u,f.m=d,this.g.add(f),this.sh.push(f)}),this.total=r.length,this.got=r.length-this.sh.length;let o=["S","M","A","R","T"].filter(h=>h!==e.place),l=i==="home"?o:["home",...o],c=i==="home"?88:62;this.gt=l.map((h,u)=>{let f=(u/(l.length-1)-.5)*(i==="home"?3.7:4.4),d=new st,g=Xd[h];d.position.set(Math.sin(f)*c,20+7*Math.cos(u*2.1),-Math.cos(f)*c*.92).add(t),d.lookAt(t.clone().setY(d.position.y));let v=new ae(new Jt(6,.24,10,64),new oi({color:new Ge(...oe(g,2.6).toArray())})),p=new ae(new Dr(5.8,48),new Ve({glslVersion:Ze,transparent:!0,depthWrite:!1,side:Ct,blending:Xt,uniforms:{uTime:Ee.uTime,uC:{value:oe(g,1)}},vertexShader:"out vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 vP;out vec4 o;uniform float uTime;uniform vec3 uC;void main(){float r=length(vP)/5.8,a=atan(vP.y,vP.x);float s=.5+.5*sin(a*3.+r*9.-uTime*2.6);float k=(.10+.34*s*s)*smoothstep(0.,.9,r)+.25*exp(-r*r*9.);o=vec4(uC*k,1.);}"}));return p.renderOrder=6,d.add(v,p,e.glow(g,11,.16,1.8)),d.id2=h,this.g.add(d),d})}step(e){let t=this.u,i=this.inp,s=this.keys;e=Math.min(e,.05),this.t+=e;let r=(s.right?1:0)-(s.left?1:0),a=(s.up?1:0)-(s.down?1:0),o=Ql(i.x+r,-1,1),l=Ql(i.y+a,-1,1),c=i.b||s.boost?1:0;this.vyaw+=(o*1.75-this.vyaw)*Math.min(1,e*5),this.yaw-=this.vyaw*e;let h=Ql(l*.95,-.85,.95);this.pitch+=(h-this.pitch)*Math.min(1,e*2.6),this.bank+=(-this.vyaw*.42-this.bank)*Math.min(1,e*5),this.sp+=((c?46:19)-this.sp)*Math.min(1,e*(c?2.4:1.6));let u=Gn(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch));this.p.addScaledVector(u,this.sp*e);let f=this.center(),d=this.key();for(let A of Bb[d]||[]){let C=Gn(f.x+A[0],f.y+A[1],f.z+A[2]),I=this.p.clone().sub(C),L=Math.hypot(I.x/(A[3]+1.4),I.y/(A[4]+1.4),I.z/(A[5]+1.4));L<1&&L>.001&&(I.multiplyScalar(1/L),this.p.lerp(C.add(I),Math.min(1,e*14)))}if(d==="home"&&t.obs){let A=t.obs.position.clone().add(Gn(0,1,0)),C=this.p.clone().sub(A),I=C.length();I<10.5&&this.p.copy(A.add(C.multiplyScalar(10.5/I)))}let g=d==="home"?170:92,v=Math.hypot(this.p.x-f.x,this.p.z-f.z);if(v>g){let A=g/v;this.p.x=f.x+(this.p.x-f.x)*A,this.p.z=f.z+(this.p.z-f.z)*A;let C=Math.atan2(f.x-this.p.x,f.z-this.p.z),I=Math.atan2(Math.sin(C-this.yaw),Math.cos(C-this.yaw));this.yaw+=I*e*1.6}this.p.y=Ql(this.p.y,f.y-16,f.y+(d==="home"?92:58));let p=t.axi,m=p.group;m.position.copy(this.p).add(Gn(0,-1.4,0)),m.rotation.set(0,0,0),m.rotation.order="YXZ",m.rotation.y=this.yaw,m.rotation.x=-this.pitch*.85,m.rotation.z=this.bank,this.trail.emit(this.p.clone().addScaledVector(u,-1.6),c?1.25:.8);let b=t.P,_=b?15:12.5,y=this.p.clone().addScaledVector(u,-_).add(Gn(0,3.1,0)),E=1-Math.exp(-e*(this.t<1.2?2.4:5.2));this.cp.lerp(y,E),this.cl.lerp(this.p.clone().addScaledVector(u,13).add(Gn(0,.8,0)),1-Math.exp(-e*6));let M=t.cam;M.position.copy(this.cp),t.lookNow=this.cl,M.up.set(Math.sin(this.bank*.28)*Math.cos(this.yaw),1,-Math.sin(this.bank*.28)*Math.sin(this.yaw)).normalize(),M.lookAt(this.cl);let x=(b?58:48)+(this.sp-19)*.42;this.cf+=(x-this.cf)*Math.min(1,e*4),M.fov=this.cf,M.updateProjectionMatrix(),this.warp.k+=((c?.34:0)-this.warp.k)*Math.min(1,e*4),this.warp.sp=1.2,t.core.look.ab=this.warp.k*.7;for(let A=this.sh.length-1;A>=0;A--){let C=this.sh[A];C.m.rotation.y=this.t*2+A;let I=C.position.distanceTo(this.p);I<9&&C.position.lerp(this.p,Math.min(1,e*(10-I)*.9)),I<2.2&&(this.trail.burst(C.position,26,7,.9,[oe("#ffd27a",2.2),oe("#fff2cc",2)]),this.g.remove(C),this.sh.splice(A,1),this.got++,this.h.shard&&this.h.shard(t.place,C.i,this.got,this.total))}for(let A of this.gt){let C=A.position.distanceTo(this.p);if(A.children[0].rotation.z=this.t*.3,C<5.6&&!this.gone){this.gone=1;let I=A.id2;this.trail.burst(A.position,60,16,1.4,[oe(Xd[I],2.2),oe("#ffffff",1.6)]),this.h.gate&&this.h.gate(I);return}}this.gone=0;let S=null,R=1e9;for(let A in sr){let C=t.focusOf(A);if(!C||(d==="home"?!(C.place==="A"||C.place==="R"):C.place!==t.place))continue;let I=C.c.distanceTo(this.p)-C.r*.75;I<11&&I<R&&(R=I,S=A)}S!==this.near&&(this.near=S,this.h.near&&this.h.near(S)),this.h.tick&&this.h.tick(this)}async through(e){let t=this.u,i=this.h;this.on=!1,t.film=null,this.g.visible=!1,this.clear(),this.warp.k=0,t.showLines=void 0,t.axi.group.rotation.set(0,this.yaw,0),t.pose={pos:t.cam.position.clone(),look:this.cl.clone(),fov:t.cam.fov},await t.goto(e),this.start(i)}};var Kd={happy:[.34,0,null],cheer:[.16,.42,"cheer"],excited:[.16,.42,"cheer"],think:[-.3,0,null],wow:[.22,0,null],sad:[.3,0,null],sleep:[.26,0,null],wave:[.3,.62,"wave"],calm:[.34,0,null],proud:[.26,0,null],wink:[.34,0,null],jump:[.3,.52,"jump"],bow:[.3,.6,"bow"],point:[.42,.7,"point"]},tc=class{constructor(e,t){this.core=e,this.scene=new Ii,this.axi=new ir(t,{fog:!1}),this.scene.add(this.axi.group),this.cam=new $t(20,1,.5,60),this.q=Promise.resolve(),this.m=new Ve({glslVersion:Ze,depthTest:!1,depthWrite:!1,uniforms:{tS:{value:null}},vertexShader:"out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tS;void main(){vec4 t=texture(tS,vU);vec3 x=t.a>.003?t.rgb/t.a:vec3(0.);x*=1.06;vec3 c=clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);float l=dot(c,vec3(.3,.59,.11));c=clamp(mix(vec3(l),c,1.08),0.,1.);o=vec4(pow(c,vec3(1./2.2)),clamp(t.a,0.,1.));}"}),this.fs=new Ii;let i=new ae(new Vt(2,2),this.m);i.frustumCulled=!1,this.fs.add(i),this.fc=new Di}draw(e={}){let t=this.core.r,i=Math.min(768,e.px||320),s=this.axi,r=Kd[e.mood]||Kd.happy;s.setSkin(e.skin||""),s.setOutfit(e.fit||[]),s.setMood(e.mood==="wave"||e.mood==="point"||e.mood==="jump"?"happy":e.mood||"happy"),s.group.rotation.y=e.ry===void 0?r[0]:e.ry;let a=s.s;a.act=null,a.idleLook=0,a.tyaw=e.mood==="think"?.35:-.1,a.tpitch=e.mood==="think"?-.28:e.mood==="sad"?.22:0,a.fly=a.tfly=0,a.blink=0,a.nextBlink=99,a.t=1.2;for(let R=0;R<26;R++)s.update(.05);if(r[2]){s.play(r[2]);for(let R=0;R<r[1];R+=.04)s.update(.04)}a.nextBlink=99;let o=new Set(e.fit||[]),l=o.has("wizard")?1.25:o.has("halo")||o.has("helmet")?.72:o.has("crown")||o.has("cap")?.36:0,c=4+l,h=1.68+l*.5+(r[2]==="cheer"||r[2]==="jump"?.22:0),u=e.head?.74:1,f=e.head?2.12+l*.35:h,d=c*u/2/Math.tan(10*Math.PI/180);this.cam.position.set(0,f+d*.045,d),this.cam.lookAt(0,f,0),this.cam.updateMatrixWorld();let g=[[Ee.uCam,new D().copy(this.cam.position)],[Oi.uKeyD,new D(-.42,.52,.74).normalize()],[Oi.uRimD,new D(.62,.45,-.62).normalize()]],v=g.map(([R,A])=>{let C=R.value.clone();return R.value.copy(A),C}),p={type:ui,samples:this.core.T.msaa||2,depthBuffer:!0},m=new Ot(i,i,p),b=new Ot(i,i,{depthBuffer:!1}),_=t.getClearColor(new Ge),y=t.getClearAlpha();t.setRenderTarget(m),t.setClearColor(0,0),t.clear(!0,!0,!1),t.render(this.scene,this.cam),this.m.uniforms.tS.value=m.texture,t.setRenderTarget(b),t.clear(!0,!1,!1),t.render(this.fs,this.fc);let E=new Uint8Array(i*i*4);t.readRenderTargetPixels(b,0,0,i,i,E),t.setRenderTarget(null),t.setClearColor(_,y),m.dispose(),b.dispose(),g.forEach(([R],A)=>R.value.copy(v[A]));let M=document.createElement("canvas");M.width=M.height=i;let x=M.getContext("2d"),S=x.createImageData(i,i);for(let R=0;R<i;R++)S.data.set(E.subarray((i-1-R)*i*4,(i-R)*i*4),R*i*4);return x.putImageData(S,0,0),M}url(e){return this.q=this.q.then(()=>new Promise(t=>{let i=this.draw(e);i.toBlob?i.toBlob(s=>t(URL.createObjectURL(s)),"image/webp",.9):t(i.toDataURL())}))}};var ic=n=>440*Math.pow(2,(n-69)/12),nc=[[45,57,60,64,71],[41,53,60,64,69],[48,55,60,64,71],[43,55,59,62,67],[45,57,60,64,67],[41,53,57,60,65],[50,57,62,65,69],[43,55,59,62,69],[40,52,59,64,67],[45,57,60,64,71]],Ea=class{constructor(e=.7){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.c=new t;let i=this.c,s=this.out=i.createGain(),r=i.createDynamicsCompressor();s.gain.value=e,s.connect(r),r.connect(i.destination);let a=i.sampleRate*3.2|0,o=i.createBuffer(2,a,i.sampleRate);for(let c=0;c<2;c++){let h=o.getChannelData(c);for(let u=0;u<a;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/a,2.6)}this.rev=i.createConvolver(),this.rev.buffer=o;let l=i.createGain();l.gain.value=.55,this.rev.connect(l),l.connect(s),this.live=[]}resume(){return this.c&&this.c.resume?this.c.resume():Promise.resolve()}get ok(){return this.c&&this.c.state==="running"}env(e,t,i,s,r){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),t+i),e.gain.setTargetAtTime(1e-4,t+i,r)}osc(e,t,i,s,r,a,o,l,c=0){let h=this.c,u=h.createOscillator(),f=h.createGain();return u.type=t,u.frequency.value=e,u.detune.value=c,this.env(f,i,a,r,o),u.connect(f),f.connect(l),u.start(i),u.stop(i+s),this.live.push(u),[u,f]}pad(e){if(!this.c)return;let t=this.c,i=t.currentTime+.03,s=t.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(320,i),s.frequency.linearRampToValueAtTime(1500,i+4),s.frequency.linearRampToValueAtTime(600,i+9),s.Q.value=.6,s.connect(this.out),s.connect(this.rev),nc[e%nc.length].forEach((r,a)=>{for(let o of[-7,6])this.osc(ic(r),a?"sawtooth":"triangle",i,14,a?.02:.075,2.4,3.4,s,o)}),this.osc(ic(nc[e%nc.length][0]-12),"sine",i,13,.16,1.6,3.6,this.out)}bell(e,t=0,i=.09){if(!this.c)return;let s=this.c.currentTime+.02+t;[[1,1],[2.01,.42],[3.02,.16],[5.4,.07]].forEach(([r,a])=>this.osc(ic(e)*r,"sine",s,4,i*a,.006,.75/r+.15,this.rev)),this.osc(ic(e),"sine",s,2,i*.5,.006,.4,this.out)}noise(e,t,i,s,r=1,a="bandpass",o=.4){if(!this.c)return;let l=this.c,c=l.currentTime+.02,h=l.sampleRate*e|0,u=l.createBuffer(1,h,l.sampleRate),f=u.getChannelData(0);for(let p=0;p<h;p++)f[p]=Math.random()*2-1;let d=l.createBufferSource(),g=l.createBiquadFilter(),v=l.createGain();d.buffer=u,g.type=a,g.Q.value=r,g.frequency.setValueAtTime(t,c),g.frequency.exponentialRampToValueAtTime(i,c+e*.9),v.gain.setValueAtTime(1e-4,c),v.gain.linearRampToValueAtTime(s,c+e*o),v.gain.linearRampToValueAtTime(1e-4,c+e),d.connect(g),g.connect(v),v.connect(this.out),v.connect(this.rev),d.start(c)}hit(e=.5){if(!this.c)return;let t=this.c.currentTime+.01,[i]=this.osc(62,"sine",t,3,e,.008,.7,this.out);i.frequency.exponentialRampToValueAtTime(34,t+.7),this.noise(1.6,900,90,e*.5,.5,"lowpass",.02)}cue(e,t){if(!this.c)return;let i=[69,72,76,79,84];switch(e){case"pad":this.pad(t||0);break;case"spark":this.bell(88,0,.05),this.bell(95,.5,.03);break;case"burst":this.hit(.42),this.noise(3,3e3,300,.1,.6),[76,81,88,93].forEach((s,r)=>this.bell(s,.1+r*.09,.05));break;case"star":this.bell(i[t||0],0,.11),this.bell(i[t||0]+12,.06,.04);break;case"whoosh":this.noise(1.5,300,2600,.1,.8,"bandpass",.6);break;case"bells":[64,67,71,72,76,79,83,84].forEach((s,r)=>this.bell(s,r*.3+Math.random()*.05,.055));break;case"riser":this.noise(1.5,200,5200,.13,1.1,"bandpass",.97);break;case"beam":this.hit(.75),this.noise(2.6,5200,700,.09,.7,"bandpass",.04),[60,67,72,76,84].forEach(s=>this.bell(s,.02,.07));break;case"comet":this.noise(2.6,900,2600,.06,1.4,"bandpass",.5),[84,88,91,96,100].forEach((s,r)=>this.bell(s,.2+r*.16,.03));break;case"land":this.hit(.22),this.bell(79,.05,.05);break;case"hello":[72,76,79].forEach((s,r)=>this.bell(s,r*.11,.07));break;case"logo":[60,64,67,71,74,79].forEach((s,r)=>this.bell(s,r*.07,.075));break}}fade(e=1.2){if(!this.c)return;let t=this.out.gain,i=this.c.currentTime;t.cancelScheduledValues(i),t.setValueAtTime(t.value,i),t.linearRampToValueAtTime(1e-4,i+e),setTimeout(()=>{this.live.forEach(s=>{try{s.stop()}catch{}});try{this.c.close()}catch{}},e*1e3+60)}mute(e){this.out&&this.out.gain.setTargetAtTime(e?1e-4:.7,this.c.currentTime,.08)}};var ac={},Vn=(n,...e)=>(ac[n]||[]).forEach(t=>{try{t(...e)}catch(i){console.error(i)}}),Ie,Fe,un,ps,Wn,Bi,sc,Ai=null,jd="home",Yd=0,rc=!1,ms=0,zb=!1,rr=!1,vt=window.X3={v:"1.0",ok:!1,ready:!1,FILMS:Zh,FOCUS:sr,SKINS:jl,on(n,e){return(ac[n]=ac[n]||[]).push(e),vt},can(){try{let n=document.createElement("canvas"),e=n.getContext("webgl2");if(!e)return!1;let t=!!e.getExtension("EXT_color_buffer_float")||!!e.getExtension("EXT_color_buffer_half_float"),i=e.getExtension("WEBGL_lose_context");return i&&i.loseContext(),t}catch{return!1}},async init(n,e={}){Hd(e.base||"assets3d/"),Ie=vt.core=new ql(n,{tier:e.tier,adapt:e.adapt,preserve:e.preserve}),vt.ok=!0,Ie.resize(n.clientWidth||innerWidth,n.clientHeight||innerHeight),Fe=vt.uni=new Yl(Ie),Fe.dressAs=e.dress;let t={sky:1,axi:8,clouds:12,forerock:24,citadel:100},i=Object.values(t).reduce((a,o)=>a+o),s=0;await Fe.load(a=>{s+=t[a]||0,e.progress&&e.progress(s/i)}),ps=Fe.trail=new Zl(Ie),Wn=vt.warp=new $l(Ie),un=vt.dir=new Jl(Fe,ps,Wn),Bi=vt.flight=new ec(Fe,ps,Wn),sc=new tc(Ie,Fe.axiGeo),n.addEventListener("webglcontextlost",a=>{a.preventDefault(),rr=!0,Ie.stop(),Vn("lost")}),n.addEventListener("webglcontextrestored",()=>{location.reload()}),Fe.onLayout=()=>Vn("layout"),Ie.onInner=()=>Fe.starMat&&Fe.galMat&&Fe.dots(),Fe.onFly=(a,o)=>Vn("fly",a,o),Fe.onArrive=a=>Vn("arrive",a);let r={x:0,y:0,z:0};return Fe.onLabels=a=>{ac.labels&&Vn("labels",a.map(o=>(Fe.project(o.p,r),{id:o.id,x:r.x,y:r.y,ok:r.z<1})))},Ie.onFrame.push((a,o)=>{Fe.update(a,o),Fe.trailOff||ps.update(a),Wn.update(a);let l=Ie.look;l.dim+=(Yd-l.dim)*Math.min(1,a*4),Fe.fl&&Fe.fl.far?Wn.k=.75*Math.sin(Math.PI*Math.min(1,Fe.fl.t)):Fe.film||(Wn.k*=Math.max(0,1-a*6)),ms&&o>ms&&!Fe.fl&&!Fe.tw&&!Fe.film&&(ms=0,Ie.stop())}),addEventListener("resize",()=>{clearTimeout(vt._rz),vt._rz=setTimeout(vt.resize,120)}),vt.ready=!0,vt},resize(){if(!Ie)return;let n=Ie.canvas;Ie.resize(n.clientWidth||innerWidth,n.clientHeight||innerHeight),Fe.layout(),rr||Ie.again()},async warm(){if(!Ie||rr)return;let n=[];Ie.scene.traverse(e=>{n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1});try{await Ie.r.compileAsync(Ie.scene,Ie.cam)}catch{}return Ie.render(),Ie.sync(),n.forEach(([e,t,i])=>{e.visible=t,e.frustumCulled=i}),Fe.layout(),vt.bench()},bench(){if(!Ie||rr||vt.noAdapt)return 0;Ie.render(),Ie.sync();let n=[],e=performance.now();for(;n.length<14;){let s=performance.now();Ie.render(),Ie.sync();let r=performance.now()-s;if(n.push(r),r>120||performance.now()-e>260)break}n.sort((s,r)=>s-r);let t=vt.ms=n[n.length>>2],i=11.5;return t>i&&(Ie.k=Math.max(.55,Math.min(1,Math.sqrt(i/t))),t>34?Ie.lighter():Ie.inner()),t},more(n){return vt._more||(vt._more=Fe.loadMore(n).then(()=>Vn("more")))},isle(n){return Fe.isle(n)},inset(n){Ie&&Ie.inset(n)},start(){rr||!Ie||(zb=!0,Ie.start())},stop(){Ie&&Ie.stop()},mode(n){if(!Ie)return;jd=n;let e=n==="home"||n==="film";Yd={page:.26,hero:.08,read:.46,off:.5}[n]||0,Ie.fpsCap=0,Ie.adapt=e&&!vt.noAdapt,Ie.settle(1200),ms=0,(!e||rc)&&(ms=Ee.uTime.value+(n==="home"&&rc?4:1.5)),n!=="off"&&Ie.start()},settle(n){Ie&&Ie.settle(n||1500)},calm(n){rc=!!n,Fe&&(Fe.sway=n?0:1)},wake(n=2){!Ie||rr||(Ie.running||Ie.start(),(ms||rc||jd==="read")&&(ms=Ee.uTime.value+n))},jump(n,e){return vt.wake(1.6),Wn&&(Wn.k=0),Fe.jump(n,e).then(()=>vt.wake(1.2))},view(n,e,t){return vt.wake(3.4),Fe.view(n,e,t)},get place(){return Fe?Fe.place:"home"},get busy(){return!Fe||!!Fe.fl||!!Fe.film},async film(n,e={}){if(!Fe)return!1;if(Bi.on&&Bi.stop(),vt.mode("film"),e.sound!==!1)try{Ai=new Ea(e.vol===void 0?.7:e.vol),await Promise.race([Ai.resume(),new Promise(i=>setTimeout(i,300))])}catch{Ai=null}return Vn("film",n,!0),await un.play(n,{caption:e.caption,marks:e.marks,time:e.time,cue:(i,s)=>{Ai&&Ai.cue(i,s),e.cue&&e.cue(i,s)},end:i=>{let s=Ai;Ai=null,s&&s.fade(1.6),Vn("film",i,!1),e.end&&e.end(i)}})},skipFilm(){un&&un.film&&un.stop()},pauseFilm(n){un&&(un.paused=n),Ai&&Ai.c&&(n?Ai.c.suspend():Ai.c.resume())},muteFilm(n){Ai&&Ai.mute(n)},get filming(){return!!(un&&un.film)},seekFilm(n){un.seek(n)},flyStart(n){return vt.mode("home"),Bi.start(n)},flyStop(n){Bi.stop(n)},flyInput(n,e,t){Bi.inp.x=n,Bi.inp.y=e,t!==void 0&&(Bi.inp.b=t)},flyKey(n,e){Bi.keys[n]=e},flyGate(n){return Bi.through(n)},get flying(){return!!(Bi&&Bi.on)},axi(n,...e){if(!Fe||!Fe.axi)return;let t=Fe.axi;vt.wake(2.2),n==="mood"?t.setMood(e[0]):n==="play"?t.play(e[0]):n==="talk"?t.talk(e[0]):n==="look"?(t.look(e[0],e[1]),clearTimeout(vt._lk),vt._lk=setTimeout(()=>t.free(),2600)):n==="dress"?(Fe.dressAs=e[0],Fe.dress()):n==="burst"&&ps.burst(t.group.position.clone().add(new D(0,1.8,0)),e[0]||50,6,1)},trailColor(n){ps&&ps.setColor(n)},axiAt(){let n=Fe.axi.group,e={},t={};return Fe.project(n.position.clone().add(new D(0,2.2*n.scale.x,0)),e),Fe.project(n.position.clone().add(new D(0,3.4*n.scale.x,0)),t),{x:e.x,y:e.y,top:t.y,r:Math.abs(e.y-t.y)*1.25}},Score:Ea,portrait(n){return sc?sc.url(n):Promise.reject(new Error("no 3d"))},portraitCanvas(n){return sc.draw(n)},lit(n){vt._lit=n,Ee.uLit.value=n},beam(n){Ee.uBeamP.value=n},gestures(n,e={}){let t=new Map,i=0,s=0,r=0,a=0,o=0,l=0,c=1,h=0,u=()=>Fe.orb,f=v=>{if(!(e.ignore&&e.ignore(v))){if(t.set(v.pointerId,[v.clientX,v.clientY]),t.size===1){i=v.clientX,s=v.clientY,r=u().tx,a=u().ty,o=0,h=performance.now();try{n.setPointerCapture(v.pointerId)}catch{}}else if(t.size===2){let[p,m]=[...t.values()];l=Math.hypot(p[0]-m[0],p[1]-m[1]),c=u().tz,o=99}vt.wake(3)}},d=v=>{if(v.pointerType!=="touch"&&(Fe.ptr.tx=v.clientX/innerWidth*2-1,Fe.ptr.ty=v.clientY/innerHeight*2-1),!t.has(v.pointerId))return;if(t.set(v.pointerId,[v.clientX,v.clientY]),t.size===2){let[b,_]=[...t.values()];u().tz=Math.min(1.25,Math.max(.55,c*l/Math.max(20,Math.hypot(b[0]-_[0],b[1]-_[1]))));return}let p=v.clientX-i,m=v.clientY-s;o=Math.max(o,Math.hypot(p,m)),o>6&&(u().tx=Math.max(-1.25,Math.min(1.25,r-p/innerWidth*1.9)),u().ty=Math.max(-.1,Math.min(.52,a+m/innerHeight*1.1))),vt.wake(3)},g=v=>{if(!t.has(v.pointerId))return;t.delete(v.pointerId);let p=v.clientX-i,m=v.clientY-s,b=performance.now()-h;if(!t.size)if(o<8&&b<500){let _=vt.axiAt();e.tap&&e.tap(v,Math.hypot(v.clientX-_.x,v.clientY-_.y)<Math.max(34,_.r*1.5))}else e.swipe&&b<420&&Math.abs(p)>70&&Math.abs(m)<70&&e.swipe(p<0?1:-1)};n.addEventListener("pointerdown",f),n.addEventListener("pointermove",d,{passive:!0}),n.addEventListener("pointerup",g),n.addEventListener("pointercancel",g),n.addEventListener("wheel",v=>{u().tz=Math.min(1.25,Math.max(.55,u().tz*Math.exp(v.deltaY*9e-4))),vt.wake(3),v.preventDefault()},{passive:!1})},tilt(n,e){Fe&&(Fe.ptr.tx=n,Fe.ptr.ty=e)},recenter(){let n=Fe.orb;n.tx=n.ty=0,n.tz=1},quality(n){if(n===void 0)return Ie&&Ie.tierName;vt.noAdapt=n!=="auto",Ie.adapt=n==="auto",Ie.setTier(n==="auto"?Wh():n),Fe.layout()},still(n,e,t,i){let s=Ie.w,r=Ie.h,a=Ie.px;Ie.px=n*e,Ie.resize(n,e,!0),Fe.layout();let o=i?Fe.focusPose(i):Fe.poseOf(t||Fe.place),l=Ie.cam;l.position.copy(o.pos),l.fov=o.fov,l.up.set(0,1,0),l.lookAt(o.look),l.updateProjectionMatrix(),Ie.render();let c=Ie.canvas.toDataURL("image/webp",.86);return Ie.px=a,Ie.resize(s,r,!0),Fe.layout(),Ie.again(),c}},IM=vt;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.4
  *)
*/
