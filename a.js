(()=>{var $h=0,Vc=1,Qh=2;var Xn=1,eu=2,Rs=3,qi=0,ri=1,St=2,mn=0,Cs=1,mr=2,Wc=3,gr=4,tu=5;var jn=100,iu=101,nu=102,su=103,ru=104,au=200,ou=201,cu=202,lu=203,qc=204,Xc=205,hu=206,uu=207,du=208,fu=209,pu=210,mu=211,gu=212,bu=213,xu=214,va=0,_a=1,ya=2,ys=3,Ma=4,Sa=5,Ea=6,wa=7,jc=0,vu=1,_u=2,ei=0,Kc=1,Yc=2,Jc=3,Zc=4,$c=5,Qc=6,br=7;var el=300,Kn=301,Ps=302,Ya=303,Ja=304,Gi=1e3,bi=1001,Ta=1002,Tt=1003,yu=1004;var xr=1005;var vt=1006,Za=1007;var ui=1008;var ti=1009,tl=1010,il=1011,Ds=1012,$a=1013,_i=1014,ai=1015,Ut=1016,Qa=1017,eo=1018,Yn=1020,nl=35902,sl=35899,rl=1021,al=1022,di=1023,dn=1026,gn=1027,vr=1028,to=1029,Un=1030,io=1031;var no=1033,_r=33776,yr=33777,Mr=33778,Sr=33779,so=35840,ro=35841,ao=35842,oo=35843,co=36196,lo=37492,ho=37496,uo=37488,fo=37489,Er=37490,po=37491,mo=37808,go=37809,bo=37810,xo=37811,vo=37812,_o=37813,yo=37814,Mo=37815,So=37816,Eo=37817,wo=37818,To=37819,Ao=37820,Ro=37821,Co=36492,Po=36494,Do=36495,Io=36283,Lo=36284,wr=36285,Fo=36286;var Js=2300,Aa=2301,ba=2302,Nc=2303,Uc=2400,Oc=2401,Bc=2402;var Mu=3200;var No=0,Su=1,bn="",xt="srgb",Zs="srgb-linear",$s="linear",rt="srgb";var xa=7680;var Eu=519,wu=512,Tu=513,Au=514,ol=515,Ru=516,Cu=517,cl=518,ll=519,Pu=35044;var hl="300 es",Ci=2e3,Ms=2001;function df(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ff(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Du(){let n=Qs("canvas");return n.style.display="block",n}var Ah={},Ss=null;function ul(...n){let e="THREE."+n.shift();Ss?Ss("log",e,...n):console.log(e,...n)}function Iu(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ne(...n){n=Iu(n);let e="THREE."+n.shift();if(Ss)Ss("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Oe(...n){n=Iu(n);let e="THREE."+n.shift();if(Ss)Ss("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ys(...n){let e=n.join(" ");e in Ah||(Ah[e]=!0,Ne(...n))}function Lu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Fu={[va]:va,[ya]:Ea,[Ma]:Ma,[ys]:Sa,[_a]:_a,[Ea]:ya,[wa]:wa,[Sa]:ys},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,Ra=180/Math.PI;function Tr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function pf(n,e){return(n%e+e)%e}function pc(n,e,t){return(1-t)*n+t*e}function Nu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mf(n,e){if(e.constructor===Float32Array)return n;let t=dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function gf(n,e){if(e.constructor===Float32Array)return n;let t=dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||c!==u||l!==f||h!==p){let m=c*u+l*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,c=c*g+u*o,l=l*g+f*o,h=h*g+p*o,d=d*g+_*o}else{c=c*g+u*o,l=l*g+f*o,h=h*g+p*o,d=d*g+_*o;let x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+c*f-l*u,e[t+1]=c*p+h*u+l*d-o*f,e[t+2]=l*p+h*f+o*u-c*d,e[t+3]=h*p-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new N,Rh=new Zi,Be=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],_=s[0],m=s[3],g=s[6],x=s[1],y=s[4],v=s[7],T=s[2],E=s[5],b=s[8];return r[0]=a*_+o*x+c*T,r[3]=a*m+o*y+c*E,r[6]=a*g+o*v+c*b,r[1]=l*_+h*x+d*T,r[4]=l*m+h*y+d*E,r[7]=l*g+h*v+d*b,r[2]=u*_+f*x+p*T,r[5]=u*m+f*y+p*E,r[8]=u*g+f*v+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,p=t*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(s*l-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(e,t)),this}rotate(e){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gc=new Be,Ch=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bf(){let n={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(s.r=un(s.r),s.g=un(s.g),s.b=un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bn?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zs]:{primaries:e,whitePoint:i,transfer:$s,toXYZ:Ch,fromXYZ:Ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:Ch,fromXYZ:Ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),n}var et=bf();function un(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var os,Ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{os===void 0&&(os=Qs("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=os}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=un(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(un(t[i]/255)*255):t[i]=un(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xf=0,Es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bc(s[a].image)):r.push(bc(s[a]))}else r=bc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function bc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ca.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var vf=0,xc=new N,Kt=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=bi,s=bi,r=vt,a=ui,o=di,c=ti,l=n.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Tr(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==el)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=el;Kt.DEFAULT_ANISOTROPY=1;var Ye=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,T=(g+1)/2,E=(h+u)/4,b=(d+_)/4,M=(p+m)/4;return y>v&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=b/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=M/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=b/r,s=M/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dt=class extends Pa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},er=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,d,u,f,p,_,m)}set(e,t,i,s,r,a,o,c,l,h,d,u,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,p=l*h,_=l*d;t[0]=u+_*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,p=l*h,_=l*d;t[0]=u-_*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,_=o*d;t[0]=c*h,t[4]=p*l-f,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,p=o*c,_=o*l;t[0]=c*h,t[4]=_-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+p,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*c,f=a*l,p=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_f,e,yf)}lookAt(e,t,i){let s=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),wn.crossVectors(i,mi),wn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),wn.crossVectors(i,mi)),wn.normalize(),Zr.crossVectors(mi,wn),s[0]=wn.x,s[4]=Zr.x,s[8]=mi.x,s[1]=wn.y,s[5]=Zr.y,s[9]=mi.y,s[2]=wn.z,s[6]=Zr.z,s[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],_=i[6],m=i[10],g=i[14],x=i[3],y=i[7],v=i[11],T=i[15],E=s[0],b=s[4],M=s[8],C=s[12],A=s[1],P=s[5],F=s[9],B=s[13],I=s[2],q=s[6],K=s[10],V=s[14],ne=s[3],j=s[7],te=s[11],ie=s[15];return r[0]=a*E+o*A+c*I+l*ne,r[4]=a*b+o*P+c*q+l*j,r[8]=a*M+o*F+c*K+l*te,r[12]=a*C+o*B+c*V+l*ie,r[1]=h*E+d*A+u*I+f*ne,r[5]=h*b+d*P+u*q+f*j,r[9]=h*M+d*F+u*K+f*te,r[13]=h*C+d*B+u*V+f*ie,r[2]=p*E+_*A+m*I+g*ne,r[6]=p*b+_*P+m*q+g*j,r[10]=p*M+_*F+m*K+g*te,r[14]=p*C+_*B+m*V+g*ie,r[3]=x*E+y*A+v*I+T*ne,r[7]=x*b+y*P+v*q+T*j,r[11]=x*M+y*F+v*K+T*te,r[15]=x*C+y*B+v*V+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],x=c*f-l*u,y=o*f-l*d,v=o*u-c*d,T=a*f-l*h,E=a*u-c*h,b=a*d-o*h;return t*(_*x-m*y+g*v)-i*(p*x-m*T+g*E)+s*(p*y-_*T+g*b)-r*(p*v-_*E+m*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],x=t*o-i*a,y=t*c-s*a,v=t*l-r*a,T=i*c-s*o,E=i*l-r*o,b=s*l-r*c,M=h*_-d*p,C=h*m-u*p,A=h*g-f*p,P=d*m-u*_,F=d*g-f*_,B=u*g-f*m,I=x*B-y*F+v*P+T*A-E*C+b*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/I;return e[0]=(o*B-c*F+l*P)*q,e[1]=(s*F-i*B-r*P)*q,e[2]=(_*b-m*E+g*T)*q,e[3]=(u*E-d*b-f*T)*q,e[4]=(c*A-a*B-l*C)*q,e[5]=(t*B-s*A+r*C)*q,e[6]=(m*v-p*b-g*y)*q,e[7]=(h*b-u*v+f*y)*q,e[8]=(a*F-o*A+l*M)*q,e[9]=(i*A-t*F-r*M)*q,e[10]=(p*E-_*v+g*x)*q,e[11]=(d*v-h*E-f*x)*q,e[12]=(o*C-a*P-c*M)*q,e[13]=(t*P-i*C+s*M)*q,e[14]=(_*y-p*T-m*x)*q,e[15]=(h*T-d*y+u*x)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,p=r*d,_=a*h,m=a*d,g=o*d,x=c*l,y=c*h,v=c*d,T=i.x,E=i.y,b=i.z;return s[0]=(1-(_+g))*T,s[1]=(f+v)*T,s[2]=(p-y)*T,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(u+g))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(p+y)*b,s[9]=(m-x)*b,s[10]=(1-(u+_))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),c=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ki.copy(this);let l=1/a,h=1/o,d=1/c;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=d,ki.elements[9]*=d,ki.elements[10]*=d,t.setFromRotationMatrix(ki),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Ci,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===Ci)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ms)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ci,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===Ci)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ms)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cs=new N,ki=new je,_f=new N(0,0,0),yf=new N(1,1,1),wn=new N,Zr=new N,mi=new N,Dh=new je,Ih=new Zi,fn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mf=0,Lh=new N,ls=new Zi,rn=new je,$r=new N,qs=new N,Sf=new N,Ef=new Zi,Fh=new N(1,0,0),Nh=new N(0,1,0),Uh=new N(0,0,1),Oh={type:"added"},wf={type:"removed"},hs={type:"childadded",child:null},vc={type:"childremoved",child:null},si=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new fn,i=new Zi,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Be}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Fh,e)}rotateY(e){return this.rotateOnAxis(Nh,e)}rotateZ(e){return this.rotateOnAxis(Uh,e)}translateOnAxis(e,t){return Lh.copy(e).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fh,e)}translateY(e){return this.translateOnAxis(Nh,e)}translateZ(e){return this.translateOnAxis(Uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$r.copy(e):$r.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(qs,$r,this.up):rn.lookAt($r,qs,this.up),this.quaternion.setFromRotationMatrix(rn),s&&(rn.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(rn),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oh),hs.child=e,this.dispatchEvent(hs),hs.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wf),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oh),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,Sf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};si.DEFAULT_UP=new N(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tf={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function _c(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=pf(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=_c(a,r,e+1/3),this.g=_c(a,r,e),this.b=_c(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=xt){function i(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let i=Uu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=un(e.r),this.g=un(e.g),this.b=un(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return et.workingToColorSpace($t.copy(this),e),Math.round(Ke($t.r*255,0,255))*65536+Math.round(Ke($t.g*255,0,255))*256+Math.round(Ke($t.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace($t.copy(this),t);let i=$t.r,s=$t.g,r=$t.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=xt){et.workingToColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,s=$t.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(Qr);let i=pc(Tn.h,Qr.h,t),s=pc(Tn.s,Qr.s,t),r=pc(Tn.l,Qr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Ce;Ce.NAMES=Uu;var Pi=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zi=new N,an=new N,yc=new N,on=new N,us=new N,ds=new N,Bh=new N,Mc=new N,Sc=new N,Ec=new N,wc=new Ye,Tc=new Ye,Ac=new Ye,Pn=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),zi.subVectors(e,t),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){zi.subVectors(s,t),an.subVectors(i,t),yc.subVectors(e,t);let a=zi.dot(zi),o=zi.dot(an),c=zi.dot(yc),l=an.dot(an),h=an.dot(yc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,on)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,on.x),c.addScaledVector(a,on.y),c.addScaledVector(o,on.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return wc.setScalar(0),Tc.setScalar(0),Ac.setScalar(0),wc.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,i),Ac.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wc,r.x),a.addScaledVector(Tc,r.y),a.addScaledVector(Ac,r.z),a}static isFrontFacing(e,t,i,s){return zi.subVectors(i,t),an.subVectors(e,t),zi.cross(an).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),an.subVectors(this.a,this.b),zi.cross(an).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,i),ds.subVectors(r,i),Mc.subVectors(e,i);let c=us.dot(Mc),l=ds.dot(Mc);if(c<=0&&l<=0)return t.copy(i);Sc.subVectors(e,s);let h=us.dot(Sc),d=ds.dot(Sc);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(us,a);Ec.subVectors(e,r);let f=us.dot(Ec),p=ds.dot(Ec);if(p>=0&&f<=p)return t.copy(r);let _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(ds,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Bh.subVectors(r,s),o=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(Bh,o);let g=1/(m+_+u);return a=_*g,o=u*g,t.copy(i).addScaledVector(us,a).addScaledVector(ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Di=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ea.copy(i.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),ta.subVectors(this.max,Xs),fs.subVectors(e.a,Xs),ps.subVectors(e.b,Xs),ms.subVectors(e.c,Xs),An.subVectors(ps,fs),Rn.subVectors(ms,ps),Hn.subVectors(fs,ms);let t=[0,-An.z,An.y,0,-Rn.z,Rn.y,0,-Hn.z,Hn.y,An.z,0,-An.x,Rn.z,0,-Rn.x,Hn.z,0,-Hn.x,-An.y,An.x,0,-Rn.y,Rn.x,0,-Hn.y,Hn.x,0];return!Rc(t,fs,ps,ms,ta)||(t=[1,0,0,0,1,0,0,0,1],!Rc(t,fs,ps,ms,ta))?!1:(ia.crossVectors(An,Rn),t=[ia.x,ia.y,ia.z],Rc(t,fs,ps,ms,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cn=[new N,new N,new N,new N,new N,new N,new N,new N],Hi=new N,ea=new Di,fs=new N,ps=new N,ms=new N,An=new N,Rn=new N,Hn=new N,Xs=new N,ta=new N,ia=new N,Gn=new N;function Rc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Gn.fromArray(n,r);let o=s.x*Math.abs(Gn.x)+s.y*Math.abs(Gn.y)+s.z*Math.abs(Gn.z),c=e.dot(Gn),l=t.dot(Gn),h=i.dot(Gn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var hn=Af();function Af(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Rf(n){Math.abs(n)>65504&&Ne("DataUtils.toHalfFloat(): Value out of range."),n=Ke(n,-65504,65504),hn.floatView[0]=n;let e=hn.uint32View[0],t=e>>23&511;return hn.baseTable[t]+((e&8388607)>>hn.shiftTable[t])}function Cf(n){let e=n>>10;return hn.uint32View[0]=hn.mantissaTable[hn.offsetTable[e]+(n&1023)]+hn.exponentTable[e],hn.floatView[0]}var tr=class{static toHalfFloat(e){return Rf(e)}static fromHalfFloat(e){return Cf(e)}},Pt=new N,na=new De,Pf=0,Wt=class extends Ji{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pu,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?dl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gf(e,this.array)}};var ir=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var nr=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Df=new Di,js=new N,Cc=new N,As=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Df.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(js,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Cc)),this.expandByPoint(js.copy(e.center).sub(Cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},If=0,Ri=new je,Pc=new si,gs=new N,gi=new Di,Ks=new Di,Vt=new N,qt=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(df(e)?nr:ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Be().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,i){return Ri.makeTranslation(e,t,i),this.applyMatrix4(Ri),this}scale(e,t,i){return Ri.makeScale(e,t,i),this.applyMatrix4(Ri),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(gi.min,Ks.min),gi.expandByPoint(Vt),Vt.addVectors(gi.max,Ks.max),gi.expandByPoint(Vt)):(gi.expandByPoint(Ks.min),gi.expandByPoint(Ks.max))}gi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Vt.fromBufferAttribute(o,l),c&&(gs.fromBufferAttribute(e,l),Vt.add(gs)),s=Math.max(s,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Wt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new N,c[C]=new N;let h=new N,d=new N,u=new N,f=new De,p=new De,_=new De,m=new N,g=new N;function x(C,A,P){l[C]=l[A]=l[P]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,P),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,P),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(F),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(F),o[C].add(m),o[A].add(m),o[P].add(m),c[C].add(g),c[A].add(g),c[P].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,A=y.length;C<A;++C){let P=y[C],F=P.start,B=P.count;for(let I=F,q=F+B;I<q;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new N,T=new N,E=new N,b=new N;function M(C){E.fromBufferAttribute(s,C),b.copy(E);let A=o[C];v.copy(A),v.sub(E.multiplyScalar(E.dot(A))).normalize(),T.crossVectors(b,A);let F=T.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,F)}for(let C=0,A=i.count;C<A;++C)l[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,d=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let g=0;g<h;g++)u[p++]=l[f++]}return new Wt(u,h,d)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dc=new N,Lf=new N,Ff=new Be,Ft=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Dc.subVectors(i,t).cross(Lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ff.getNormalMatrix(e),s=this.coplanarPoint(Dc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nf=0,Dn=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=Cs,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Xc,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ft().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new De().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ln=new N,Ic=new N,sa=new N,ra=new N,sr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ln.copy(this.origin).addScaledVector(this.direction,t),ln.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ic.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),ra.copy(this.origin).sub(Ic);let r=e.distanceTo(t)*.5,a=-this.direction.dot(sa),o=ra.dot(this.direction),c=-ra.dot(sa),l=ra.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*c-o,u=a*o-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ic).addScaledVector(sa,u),f}intersectSphere(e,t){if(e.radius<0)return null;ln.subVectors(e.center,this.origin);let i=ln.dot(this.direction),s=ln.dot(ln)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ln)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=i.x-a.x,x=i.y-a.y,y=i.z-a.z,v=Math.abs(c),T=Math.abs(l),E=Math.abs(h),b,M,C,A,P,F,B,I,q,K,V,ne;if(v>=T&&v>=E?(C=c,F=d,q=p,ne=g,c>=0?(b=l,M=h,A=u,P=f,B=_,I=m,K=x,V=y):(b=h,M=l,A=f,P=u,B=m,I=_,K=y,V=x)):T>=E?(C=l,F=u,q=_,ne=x,l>=0?(b=h,M=c,A=f,P=d,B=m,I=p,K=y,V=g):(b=c,M=h,A=d,P=f,B=p,I=m,K=g,V=y)):(C=h,F=f,q=m,ne=y,h>=0?(b=c,M=l,A=d,P=u,B=p,I=_,K=g,V=x):(b=l,M=c,A=u,P=d,B=_,I=p,K=x,V=g)),C===0)return null;let j=b/C,te=M/C,ie=1/C,Ae=A-j*F,ze=P-te*F,Z=B-j*q,xe=I-te*q,Ee=K-j*ne,Le=V-te*ne,ve=Ee*xe-Le*Z,Ge=Ae*Le-ze*Ee,Rt=Z*ze-xe*Ae;if(s){if(ve<0||Ge<0||Rt<0)return null}else if((ve<0||Ge<0||Rt<0)&&(ve>0||Ge>0||Rt>0))return null;let Ue=ve+Ge+Rt;if(Ue===0)return null;let ot=ie*(ve*F+Ge*q+Rt*ne);return(Ue>0?ot<0:ot>0)?null:this.at(ot/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kh=new je,Vn=new sr,aa=new As,zh=new N,oa=new N,ca=new N,la=new N,Lc=new N,ha=new N,Hh=new N,ua=new N,Je=class extends si{constructor(e=new qt,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Lc.fromBufferAttribute(d,e),a?ha.addScaledVector(Lc,h):ha.addScaledVector(Lc.sub(t),h))}t.add(ha)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(r),Vn.copy(e.ray).recast(e.near),!(aa.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(aa,zh)===null||Vn.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(kh.copy(r).invert(),Vn.copy(e.ray).applyMatrix4(kh),!(i.boundingBox!==null&&Vn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vn)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,T=y;v<T;v+=3){let E=o.getX(v),b=o.getX(v+1),M=o.getX(v+2);s=da(this,g,e,i,l,h,d,E,b,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let x=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=da(this,a,e,i,l,h,d,x,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,T=y;v<T;v+=3){let E=v,b=v+1,M=v+2;s=da(this,g,e,i,l,h,d,E,b,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let x=m,y=m+1,v=m+2;s=da(this,a,e,i,l,h,d,x,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Uf(n,e,t,i,s,r,a,o){let c;if(e.side===ri?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===qi,o),c===null)return null;ua.copy(o),ua.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ua);return l<t.near||l>t.far?null:{distance:l,point:ua.clone(),object:n}}function da(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,oa),n.getVertexPosition(c,ca),n.getVertexPosition(l,la);let h=Uf(n,e,t,i,oa,ca,la,Hh);if(h){let d=new N;Pn.getBarycoord(Hh,oa,ca,la,d),s&&(h.uv=Pn.getInterpolatedAttribute(s,o,c,l,d,new De)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,o,c,l,d,new De)),a&&(h.normal=Pn.getInterpolatedAttribute(a,o,c,l,d,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new N,materialIndex:0};Pn.getNormal(oa,ca,la,u.normal),h.face=u,h.barycoord=d}return h}var Ii=class extends Kt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Tt,h=Tt,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=new As,Of=new De(.5,.5),fa=new N,$i=class{constructor(e=new Ft,t=new Ft,i=new Ft,s=new Ft,r=new Ft,a=new Ft){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],y=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-a,f-h,g-p,T-x).normalize(),s[1].setComponents(l+a,f+h,g+p,T+x).normalize(),s[2].setComponents(l+o,f+d,g+_,T+y).normalize(),s[3].setComponents(l-o,f-d,g-_,T-y).normalize(),i)s[4].setComponents(c,u,m,v).normalize(),s[5].setComponents(l-c,f-u,g-m,T-v).normalize();else if(s[4].setComponents(l-c,f-u,g-m,T-v).normalize(),t===Ci)s[5].setComponents(l+c,f+u,g+m,T+v).normalize();else if(t===Ms)s[5].setComponents(c,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(e){Wn.center.set(0,0,0);let t=Of.distanceTo(e.center);return Wn.radius=.7071067811865476+t,Wn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gh=new je,Ia=class n{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $i),i[s].setFromProjectionMatrix(Gh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $i),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var rr=class extends Kt{constructor(e=[],t=Kn,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},li=class extends Kt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends Kt{constructor(e,t,i=_i,s,r,a,o=Tt,c=Tt,l,h=dn,d=1){if(h!==dn&&h!==gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ar=class extends Vi{constructor(e,t=_i,i=Kn,s,r,a=Tt,o=Tt,c,l=dn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},or=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xi=class n extends qt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(d,2));function p(_,m,g,x,y,v,T,E,b,M,C){let A=v/b,P=T/M,F=v/2,B=T/2,I=E/2,q=b+1,K=M+1,V=0,ne=0,j=new N;for(let te=0;te<K;te++){let ie=te*P-B;for(let Ae=0;Ae<q;Ae++){let ze=Ae*A-F;j[_]=ze*x,j[m]=ie*y,j[g]=I,l.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[g]=E>0?1:-1,h.push(j.x,j.y,j.z),d.push(Ae/b),d.push(1-te/M),V+=1}}for(let te=0;te<M;te++)for(let ie=0;ie<b;ie++){let Ae=u+ie+q*te,ze=u+ie+q*(te+1),Z=u+(ie+1)+q*(te+1),xe=u+(ie+1)+q*te;c.push(Ae,ze,xe),c.push(ze,Z,xe),ne+=6}o.addGroup(f,ne,C),f+=ne,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},cr=class n extends qt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,p=i*2+r,_=s+1,m=new N,g=new N;for(let x=0;x<=p;x++){let y=0,v=0,T=0,E=0;if(x<=i){let C=x/i,A=C*Math.PI/2;v=-h-e*Math.cos(A),T=e*Math.sin(A),E=-e*Math.cos(A),y=C*d}else if(x<=i+r){let C=(x-i)/r;v=-h+C*t,T=e,E=0,y=d+C*u}else{let C=(x-i-r)/i,A=C*Math.PI/2;v=h+e*Math.sin(A),T=e*Math.cos(A),E=e*Math.sin(A),y=d+u+C*d}let b=Math.max(0,Math.min(1,y/f)),M=0;x===0?M=.5/s:x===p&&(M=-.5/s);for(let C=0;C<=s;C++){let A=C/s,P=A*Math.PI*2,F=Math.sin(P),B=Math.cos(P);g.x=-T*B,g.y=v,g.z=T*F,o.push(g.x,g.y,g.z),m.set(-T*B,E,T*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(A+M,b)}if(x>0){let C=(x-1)*_;for(let A=0;A<s;A++){let P=C+A,F=C+A+1,B=x*_+A,I=x*_+A+1;a.push(P,F,B),a.push(F,I,B)}}}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var lr=class n extends qt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,_=[],m=i/2,g=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(f,2));function x(){let v=new N,T=new N,E=0,b=(t-e)/i;for(let M=0;M<=r;M++){let C=[],A=M/r,P=A*(t-e)+e;for(let F=0;F<=s;F++){let B=F/s,I=B*c+o,q=Math.sin(I),K=Math.cos(I);T.x=P*q,T.y=-A*i+m,T.z=P*K,d.push(T.x,T.y,T.z),v.set(q,b,K).normalize(),u.push(v.x,v.y,v.z),f.push(B,1-A),C.push(p++)}_.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let A=_[C][M],P=_[C+1][M],F=_[C+1][M+1],B=_[C][M+1];(e>0||C!==0)&&(h.push(A,P,B),E+=3),(t>0||C!==r-1)&&(h.push(P,F,B),E+=3)}l.addGroup(g,E,0),g+=E}function y(v){let T=p,E=new De,b=new N,M=0,C=v===!0?e:t,A=v===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;let P=p;for(let F=0;F<=s;F++){let I=F/s*c+o,q=Math.cos(I),K=Math.sin(I);b.x=C*K,b.y=m*A,b.z=C*q,d.push(b.x,b.y,b.z),u.push(0,A,0),E.x=q*.5+.5,E.y=K*.5*A+.5,f.push(E.x,E.y),p++}for(let F=0;F<s;F++){let B=T+F,I=P+F;v===!0?h.push(I,I+1,B):h.push(I+1,I,B),M+=3}l.addGroup(g,M,v===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hr=class n extends qt{constructor(e=[new De(0,-.5),new De(.5,0),new De(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,d=new N,u=new De,f=new N,p=new N,_=new N,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(p)}for(let x=0;x<=t;x++){let y=i+x*h*s,v=Math.sin(y),T=Math.cos(y);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*v,d.y=e[E].y,d.z=e[E].x*T,a.push(d.x,d.y,d.z),u.x=x/t,u.y=E/(e.length-1),o.push(u.x,u.y);let b=c[3*E+0]*v,M=c[3*E+1],C=c[3*E+0]*T;l.push(b,M,C)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let v=y+x*e.length,T=v,E=v+e.length,b=v+e.length+1,M=v+1;r.push(T,E,M),r.push(b,M,E)}this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("uv",new nt(o,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var hi=class n extends qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let x=g*u-a;for(let y=0;y<l;y++){let v=y*d-r;p.push(v,-x,0),_.push(0,0,1),m.push(y/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let y=x+l*g,v=x+l*(g+1),T=x+1+l*(g+1),E=x+1+l*g;f.push(y,v,E),f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ur=class n extends qt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new N,u=new N,f=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){let x=[],y=g/i,v=a+y*o,T=e*Math.cos(v),E=Math.sqrt(e*e-T*T),b=0;g===0&&a===0?b=.5/t:g===i&&c===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let C=M/t,A=s+C*r;d.x=-E*Math.cos(A),d.y=T,d.z=E*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(C+b,1-y),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let y=h[g][x+1],v=h[g][x],T=h[g+1][x],E=h[g+1][x+1];(g!==0||a>0)&&f.push(y,v,E),(g!==i-1||c<Math.PI)&&f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Jn(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Vh(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Vh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ii(n){let e={};for(let t=0;t<n.length;t++){let i=Jn(n[t]);for(let s in i)e[s]=i[s]}return e}function Vh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Ou={clone:Jn,merge:ii},kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jn(e.uniforms),this.uniformsGroups=Bf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[i].value=new De().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[i].value=new je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},La=class extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wi=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Fa=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Na=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function pa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var In=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends In{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:r=e,o=2*t-i;break;case Bc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Oc:a=e,c=2*i-t;break;case Bc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,x=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,y=(-1-f)*m+(1.5+f)*_+.5*p,v=f*m-f*_;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+x*a[l+T]+y*a[c+T]+v*a[d+T];return r}},Oa=class extends In{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Ba=class extends In{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ka=class extends In{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[l+p],m=a[c+p],g=f*u+p*2,x=d[g],y=d[g+1],v=e*u+p*2,T=h[v],E=h[v+1],b=Gf(i,t,x,T,s);r[p]=Bu(b,_,y,E,m)}return r}};function Bu(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Hf(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Gf(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Bu(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Hf(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var vi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),pa(e.settings)&&(i.settings={inTangents:bs(e.settings.inTangents,Array),outTangents:bs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case Aa:t=this.InterpolantFactoryMethodLinear;break;case ba:t=this.InterpolantFactoryMethodSmooth;break;case Nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;pa(this.settings)&&(Wh(this.settings.inTangents,e),Wh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;pa(this.settings)&&(qh(this.settings.inTangents,e),qh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Oe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Oe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ff(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Oe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let _=t[d+p];if(_!==t[u+p]||_!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function qh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=Aa;var Ln=class extends vi{constructor(e,t,i){super(e,t,i)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=Js;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};za.prototype.ValueTypeName="color";var Ha=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};Ha.prototype.ValueTypeName="number";var Ga=class extends In{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Zi.slerpFlat(r,0,a,l-o,a,l,c);return r}},dr=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends vi{constructor(e,t,i){super(e,t,i)}};Fn.prototype.ValueTypeName="string";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=Js;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};Va.prototype.ValueTypeName="vector";var Wa=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ku=new Wa,qa=class{constructor(e){this.manager=e!==void 0?e:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xa=class extends si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Fc=new je,Xh=new N,jh=new N,ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xh),jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ms||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ma=new N,ga=new Zi,Yi=new N,fr=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ma,ga,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ma,ga,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cn=new N,Kh=new De,Yh=new De,Nt=class extends fr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cn.x,Cn.y).multiplyScalar(-e/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cn.x,Cn.y).multiplyScalar(-e/Cn.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,Yh),t.subVectors(Yh,Kh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Li=class extends fr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kc=class extends ja{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qn=class extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xs=-90,vs=1,Nn=class extends si{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(xs,vs,e,t);s.layers=this.layers,this.add(s);let r=new Nt(xs,vs,e,t);r.layers=this.layers,this.add(r);let a=new Nt(xs,vs,e,t);a.layers=this.layers,this.add(a);let o=new Nt(xs,vs,e,t);o.layers=this.layers,this.add(o);let c=new Nt(xs,vs,e,t);c.layers=this.layers,this.add(c);let l=new Nt(xs,vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ms)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ka=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pl="\\[\\]\\.:\\/",Vf=new RegExp("["+pl+"]","g"),ml="[^"+pl+"]",Wf="[^"+pl.replace("\\.","")+"]",qf=/((?:WC+[\/:])*)/.source.replace("WC",ml),Xf=/(WCOD+)?/.source.replace("WCOD",Wf),jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ml),Kf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ml),Yf=new RegExp("^"+qf+Xf+jf+Kf+"$"),Jf=["material","materials","bones","map"],zc=class{constructor(e,t,i){let s=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vf,"")}static parseTrackName(e){let t=Yf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=zc;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xx=new Float32Array(1);var Jh=new je,pr=class{constructor(e,t,i=0,s=1/0){this.ray=new sr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Oe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jh),this}intersectObject(e,t=!0,i=[]){return Hc(e,this,i,t),i.sort(Zh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Hc(e[s],this,i,t);return i.sort(Zh),i}};function Zh(n,e){return n.distance-e.distance}function Hc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Hc(r[a],e,t,!0)}}var Gc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function gl(n,e,t,i){let s=Zf(i);switch(t){case rl:return n*e;case vr:return n*e/s.components*s.byteLength;case to:return n*e/s.components*s.byteLength;case Un:return n*e*2/s.components*s.byteLength;case io:return n*e*2/s.components*s.byteLength;case al:return n*e*3/s.components*s.byteLength;case di:return n*e*4/s.components*s.byteLength;case no:return n*e*4/s.components*s.byteLength;case _r:case yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mr:case Sr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ro:case oo:return Math.max(n,16)*Math.max(e,8)/4;case so:case ao:return Math.max(n,8)*Math.max(e,8)/2;case co:case lo:case uo:case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ho:case Er:case po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _o:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case So:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case To:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ao:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Co:case Po:case Do:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Io:case Lo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wr:case Fo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zf(n){switch(n){case ti:case tl:return{byteLength:1,components:1};case Ds:case il:case Ut:return{byteLength:2,components:1};case Qa:case eo:return{byteLength:2,components:4};case _i:case $a:case ai:return{byteLength:4,components:1};case nl:case sl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function od(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qf(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],_=d[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let _=d[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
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
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ap=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fp=`#ifdef USE_IRIDESCENCE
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
#endif`,pp=`#ifdef USE_BUMPMAP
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sp=`#define PI 3.141592653589793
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
} // validated`,Ep=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,qp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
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
#endif`,Zp=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$p=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lm=`#if defined( USE_POINTS_UV )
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
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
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
#endif`,gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bm=`float getShadowMask() {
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
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e0=`uniform sampler2D t2D;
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`#include <common>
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
}`,a0=`#if DEPTH_PACKING == 3200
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
}`,o0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`uniform float scale;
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,x0=`#define MATCAP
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
}`,v0=`#define NORMAL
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
}`,_0=`#define NORMAL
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
}`,y0=`#define PHONG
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
}`,M0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,E0=`#define STANDARD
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
}`,w0=`#define TOON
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
}`,T0=`#define TOON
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
}`,A0=`uniform float size;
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,P0=`uniform vec3 color;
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
}`,D0=`uniform float rotation;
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
}`,I0=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:ep,alphahash_pars_fragment:tp,alphamap_fragment:ip,alphamap_pars_fragment:np,alphatest_fragment:sp,alphatest_pars_fragment:rp,aomap_fragment:ap,aomap_pars_fragment:op,batching_pars_vertex:cp,batching_vertex:lp,begin_vertex:hp,beginnormal_vertex:up,bsdfs:dp,iridescence_fragment:fp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:xp,color_fragment:vp,color_pars_fragment:_p,color_pars_vertex:yp,color_vertex:Mp,common:Sp,defaultnormal_vertex:Ep,displacementmap_pars_vertex:wp,displacementmap_vertex:Tp,emissivemap_fragment:Ap,emissivemap_pars_fragment:Rp,colorspace_fragment:Cp,colorspace_pars_fragment:Pp,envmap_fragment:Dp,envmap_common_pars_fragment:Ip,envmap_pars_fragment:Lp,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:qp,envmap_vertex:Np,fog_vertex:Up,fog_pars_vertex:Op,fog_fragment:Bp,fog_pars_fragment:kp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:Hp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Vp,lights_pars_begin:Wp,lights_toon_fragment:Xp,lights_toon_pars_fragment:jp,lights_phong_fragment:Kp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Jp,lights_physical_pars_fragment:Zp,lights_fragment_begin:$p,lights_fragment_maps:Qp,lights_fragment_end:em,lightprobes_pars_fragment:tm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:nm,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:rm,map_fragment:am,map_pars_fragment:om,map_particle_fragment:cm,map_particle_pars_fragment:lm,metalnessmap_fragment:hm,metalnessmap_pars_fragment:um,morphinstance_vertex:dm,morphcolor_vertex:fm,morphnormal_vertex:pm,morphtarget_pars_vertex:mm,morphtarget_vertex:gm,normal_fragment_begin:bm,normal_fragment_maps:xm,normal_pars_fragment:vm,normal_pars_vertex:_m,normal_vertex:ym,normalmap_pars_fragment:Mm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Tm,opaque_fragment:Am,packing:Rm,premultiplied_alpha_fragment:Cm,project_vertex:Pm,dithering_fragment:Dm,dithering_pars_fragment:Im,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Um,shadowmap_vertex:Om,shadowmask_pars_fragment:Bm,skinbase_vertex:km,skinning_pars_vertex:zm,skinning_vertex:Hm,skinnormal_vertex:Gm,specularmap_fragment:Vm,specularmap_pars_fragment:Wm,tonemapping_fragment:qm,tonemapping_pars_fragment:Xm,transmission_fragment:jm,transmission_pars_fragment:Km,uv_pars_fragment:Ym,uv_pars_vertex:Jm,uv_vertex:Zm,worldpos_vertex:$m,background_vert:Qm,background_frag:e0,backgroundCube_vert:t0,backgroundCube_frag:i0,cube_vert:n0,cube_frag:s0,depth_vert:r0,depth_frag:a0,distance_vert:o0,distance_frag:c0,equirect_vert:l0,equirect_frag:h0,linedashed_vert:u0,linedashed_frag:d0,meshbasic_vert:f0,meshbasic_frag:p0,meshlambert_vert:m0,meshlambert_frag:g0,meshmatcap_vert:b0,meshmatcap_frag:x0,meshnormal_vert:v0,meshnormal_frag:_0,meshphong_vert:y0,meshphong_frag:M0,meshphysical_vert:S0,meshphysical_frag:E0,meshtoon_vert:w0,meshtoon_frag:T0,points_vert:A0,points_frag:R0,shadow_vert:C0,shadow_frag:P0,sprite_vert:D0,sprite_frag:I0},be={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},en={basic:{uniforms:ii([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:ii([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:ii([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:ii([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:ii([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:ii([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:ii([be.points,be.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:ii([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:ii([be.common,be.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:ii([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:ii([be.sprite,be.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:ii([be.common,be.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:ii([be.lights,be.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};en.physical={uniforms:ii([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Uo={r:0,b:0,g:0},L0=new je,cd=new Be;cd.set(-1,0,0,0,1,0,0,0,1);function F0(n,e,t,i,s,r){let a=new Ce(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let v=x.backgroundBlurriness>0;y=e.get(y,v)}return y}function p(x){let y=!1,v=f(x);v===null?m(a,o):v&&v.isColor&&(m(v,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,y){let v=f(y);v&&v.isCubeTexture?(l===void 0&&(l=new Je(new xi(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Jn(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cd),l.material.toneMapped=et.getTransfer(v.colorSpace)!==rt,(h!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Je(new hi(2,2),new Mt({name:"BackgroundMaterial",uniforms:Jn(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=et.getTransfer(v.colorSpace)!==rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(Uo,fl(n)),t.buffers.color.setClear(Uo.r,Uo.g,Uo.b,y,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:_,dispose:g}}function N0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(P,F,B,I,q){let K=!1,V=d(P,I,B,F);r!==V&&(r=V,l(r.object)),K=f(P,I,B,q),K&&p(P,I,B,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,v(P,F,B,I),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function d(P,F,B,I){let q=I.wireframe===!0,K=i[F.id];K===void 0&&(K={},i[F.id]=K);let V=P.isInstancedMesh===!0?P.id:0,ne=K[V];ne===void 0&&(ne={},K[V]=ne);let j=ne[B.id];j===void 0&&(j={},ne[B.id]=j);let te=j[q];return te===void 0&&(te=u(c()),j[q]=te),te}function u(P){let F=[],B=[],I=[];for(let q=0;q<t;q++)F[q]=0,B[q]=0,I[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:I,object:P,attributes:{},index:null}}function f(P,F,B,I){let q=r.attributes,K=F.attributes,V=0,ne=B.getAttributes();for(let j in ne)if(ne[j].location>=0){let ie=q[j],Ae=K[j];if(Ae===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(Ae=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(Ae=P.instanceColor)),ie===void 0||ie.attribute!==Ae||Ae&&ie.data!==Ae.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function p(P,F,B,I){let q={},K=F.attributes,V=0,ne=B.getAttributes();for(let j in ne)if(ne[j].location>=0){let ie=K[j];ie===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let Ae={};Ae.attribute=ie,ie&&ie.data&&(Ae.data=ie.data),q[j]=Ae,V++}r.attributes=q,r.attributesNum=V,r.index=I}function _(){let P=r.newAttributes;for(let F=0,B=P.length;F<B;F++)P[F]=0}function m(P){g(P,0)}function g(P,F){let B=r.newAttributes,I=r.enabledAttributes,q=r.attributeDivisors;B[P]=1,I[P]===0&&(n.enableVertexAttribArray(P),I[P]=1),q[P]!==F&&(n.vertexAttribDivisor(P,F),q[P]=F)}function x(){let P=r.newAttributes,F=r.enabledAttributes;for(let B=0,I=F.length;B<I;B++)F[B]!==P[B]&&(n.disableVertexAttribArray(B),F[B]=0)}function y(P,F,B,I,q,K,V){V===!0?n.vertexAttribIPointer(P,F,B,q,K):n.vertexAttribPointer(P,F,B,I,q,K)}function v(P,F,B,I){_();let q=I.attributes,K=B.getAttributes(),V=F.defaultAttributeValues;for(let ne in K){let j=K[ne];if(j.location>=0){let te=q[ne];if(te===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),te!==void 0){let ie=te.normalized,Ae=te.itemSize,ze=e.get(te);if(ze===void 0)continue;let Z=ze.buffer,xe=ze.type,Ee=ze.bytesPerElement,Le=xe===n.INT||xe===n.UNSIGNED_INT||te.gpuType===$a;if(te.isInterleavedBufferAttribute){let ve=te.data,Ge=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Rt=te.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ue=0;Ue<j.locationSize;Ue++)g(j.location+Ue,ve.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ue=0;Ue<j.locationSize;Ue++)m(j.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ue=0;Ue<j.locationSize;Ue++)y(j.location+Ue,Ae/j.locationSize,xe,ie,Ge*Ee,(Rt+Ae/j.locationSize*Ue)*Ee,Le)}else{if(te.isInstancedBufferAttribute){for(let ve=0;ve<j.locationSize;ve++)g(j.location+ve,te.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<j.locationSize;ve++)m(j.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ve=0;ve<j.locationSize;ve++)y(j.location+ve,Ae/j.locationSize,xe,ie,Ae*Ee,Ae/j.locationSize*ve*Ee,Le)}}else if(V!==void 0){let ie=V[ne];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(j.location,ie);break;case 3:n.vertexAttrib3fv(j.location,ie);break;case 4:n.vertexAttrib4fv(j.location,ie);break;default:n.vertexAttrib1fv(j.location,ie)}}}}x()}function T(){C();for(let P in i){let F=i[P];for(let B in F){let I=F[B];for(let q in I){let K=I[q];for(let V in K)h(K[V].object),delete K[V];delete I[q]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;let F=i[P.id];for(let B in F){let I=F[B];for(let q in I){let K=I[q];for(let V in K)h(K[V].object),delete K[V];delete I[q]}}delete i[P.id]}function b(P){for(let F in i){let B=i[F];for(let I in B){let q=B[I];if(q[P.id]===void 0)continue;let K=q[P.id];for(let V in K)h(K[V].object),delete K[V];delete q[P.id]}}}function M(P){for(let F in i){let B=i[F],I=P.isInstancedMesh===!0?P.id:0,q=B[I];if(q!==void 0){for(let K in q){let V=q[K];for(let ne in V)h(V[ne].object),delete V[ne];delete q[K]}delete B[I],Object.keys(B).length===0&&delete i[F]}}}function C(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function U0(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function O0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==di&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let M=b===Ut&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ti&&b!==ai&&!M&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ne("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,maxSamples:T,samples:E}}function B0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ft,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let x=r?0:i,y=x*4,v=g.clippingState||null;c.value=v,v=h(p,u,y,f);for(let T=0;T!==y;++T)v[T]=t[T];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=f+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,v=f;y!==_;++y,v+=4)a.copy(d[y]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Zn=class extends Dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new rr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xi(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:mn});r.uniforms.tEquirect.value=t;let a=new Je(s,r),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=vt),new Nn(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},zu=256,k0=3,z0=20,ld=256,hd=16,H0=3,G0=new N,V0=new Ce,Ls=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Nn(1,10,null),this._boxMesh=new Je(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=G0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(V0));let m=new Nn(i,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zu,Nu(e))}_fromTexture(e,t){e.mapping===Kn||e.mapping===Ps?this._setSize(e.image.length===0?zu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Hu(e,!1,!1),i=Math.log2(e)-k0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Kn||e.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=W0(),this._integrationMaterial=q0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-H0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=X0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Hu(n,e,t){return new Zn(n,{minFilter:ui,generateMipmaps:e,type:Ut,colorSpace:Zs,depthBuffer:t})}function Cr(n,e,t){return new Mt({name:n,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:ri,blending:mn,depthTest:!1,depthWrite:!1})}function W0(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function q0(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function X0(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z0}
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
	`)}function Gu(){return Cr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vu(){return Cr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ya||f===Ja)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Zn(p.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Ya||f===Ja,_=f===Kn||f===Ps;if(p||_){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ls(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return p&&x&&x.height>0||_&&x&&c(x)?(i===null&&(i=new Ls(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Ya?u.mapping=Kn:f===Ja&&(u.mapping=Ps),u}function c(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function K0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ys("WebGLRenderer: "+i+" extension not supported."),s}}}function Y0(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?nr:ir,v=new y(Math.ceil(x/3)*6,1),T=v.array;if(_!==null){let b=_.array;g=_.version;for(let M=0,C=0;M<x;M+=3){let A=b[M+0],P=b[M+1],F=b[M+2];T[C++]=A,T[C++]=P,T[C++]=P,T[C++]=F,T[C++]=F,T[C++]=A}}else{g=m.version;for(let b=0,M=0;b<x;b+=3){let C=b+0,A=b+1,P=b+2;T[M++]=C,T[M++]=A,T[M++]=A,T[M++]=P,T[M++]=P,T[M++]=C}}v.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,v)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function J0(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Z0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $0(n,e,t){let i=new WeakMap,s=new Ye;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let v=o.attributes.position.count*y,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*T*4*d),b=new er(E,v,T,d);b.type=ai,b.needsUpdate=!0;let M=y*4;for(let A=0;A<d;A++){let P=m[A],F=g[A],B=x[A],I=v*T*4*A;for(let q=0;q<P.count;q++){let K=q*M;f===!0&&(s.fromBufferAttribute(P,q),E[I+K+0]=s.x,E[I+K+1]=s.y,E[I+K+2]=s.z,E[I+K+3]=0),p===!0&&(s.fromBufferAttribute(F,q),E[I+K+4]=s.x,E[I+K+5]=s.y,E[I+K+6]=s.z,E[I+K+7]=0),_===!0&&(s.fromBufferAttribute(B,q),E[I+K+8]=s.x,E[I+K+9]=s.y,E[I+K+10]=s.z,E[I+K+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:b,size:new De(v,T)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Q0(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var eg={[Kc]:"LINEAR_TONE_MAPPING",[Yc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[Zc]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[br]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function tg(n,e,t,i,s,r){let a=new Dt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new qt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let d=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Je(h,d),f=new Li(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,x=null,y=[],v=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),c!==null&&c.setSize(T,E);for(let b=0;b<y.length;b++){let M=y[b];M.setSize&&M.setSize(T,E)}},this.setEffects=function(T){y=T,v=y.length>0&&y[0].isRenderPass===!0;let E=a.width,b=a.height;y.length>0&&o===null&&(o=new Dt(E,b,{type:Ut,depthBuffer:!1,stencilBuffer:!1}),c=new Dt(E,b,{type:Ut,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&y.some(C=>C.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Vi(E,b),r===!0&&(l.format=gn,l.type=Yn)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let C=0;C<y.length;C++){let A=y[C];A.setSize&&A.setSize(E,b),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(T,E){if(m||T.toneMapping===ei&&y.length===0)return!1;if(x=E,E!==null){let b=E.width,M=E.height;(a.width!==b||a.height!==M)&&this.setSize(b,M)}return v===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=ei,!0},this.hasRenderPass=function(){return v},this.end=function(T,E){T.toneMapping=g,m=!0;let b=a,M=o;for(let C=0;C<y.length;C++){let A=y[C];A.enabled!==!1&&(A.render(T,M,b,E),A.needsSwap!==!1&&(b=M,M=M===o?c:o))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,d.defines={},et.getTransfer(p)===rt&&(d.defines.SRGB_TRANSFER="");let C=eg[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,T.setRenderTarget(x),T.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var ud=new Kt,dd=new Vi(1,1),fd=new ar(1),pd=new er,md=new Da,gd=new rr,Wu=[],qu=[],Xu=new Float32Array(16),ju=new Float32Array(9),Ku=new Float32Array(4);function Fs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ko(n,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ig(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ng(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function rg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function ag(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Ku.set(i),n.uniformMatrix2fv(this.addr,!1,Ku),Bt(t,i)}}function og(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;ju.set(i),n.uniformMatrix3fv(this.addr,!1,ju),Bt(t,i)}}function cg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Xu.set(i),n.uniformMatrix4fv(this.addr,!1,Xu),Bt(t,i)}}function lg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function dg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function fg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function mg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function zo(n){return n.version===0&&(n.compareFunction=ll,n.needsUpdate=!0),n}function bg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=zo(dd):r=ud,t.setTexture2D(e||r,s)}function xg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||md,s)}function vg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=zo(fd):r=gd,t.setTextureCube(e||r,s)}function _g(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||pd,s)}function yg(n){switch(n){case 5126:return ig;case 35664:return ng;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return cg;case 5124:case 35670:return lg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return _g}}function Mg(n,e){n.uniform1fv(this.addr,e)}function Sg(n,e){let t=Fs(e,this.size,2);n.uniform2fv(this.addr,t)}function Eg(n,e){let t=Fs(e,this.size,3);n.uniform3fv(this.addr,t)}function wg(n,e){let t=Fs(e,this.size,4);n.uniform4fv(this.addr,t)}function Tg(n,e){let t=Fs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ag(n,e){let t=Fs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rg(n,e){let t=Fs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cg(n,e){n.uniform1iv(this.addr,e)}function Pg(n,e){n.uniform2iv(this.addr,e)}function Dg(n,e){n.uniform3iv(this.addr,e)}function Ig(n,e){n.uniform4iv(this.addr,e)}function Lg(n,e){n.uniform1uiv(this.addr,e)}function Fg(n,e){n.uniform2uiv(this.addr,e)}function Ng(n,e){n.uniform3uiv(this.addr,e)}function Ug(n,e){n.uniform4uiv(this.addr,e)}function Og(n,e,t){let i=this.cache,s=e.length,r=ko(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=zo(dd):a=ud;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Bg(n,e,t){let i=this.cache,s=e.length,r=ko(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||md,r[a])}function kg(n,e,t){let i=this.cache,s=e.length,r=ko(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=zo(fd):a=gd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function zg(n,e,t){let i=this.cache,s=e.length,r=ko(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pd,r[a])}function Hg(n){switch(n){case 5126:return Mg;case 35664:return Sg;case 35665:return Eg;case 35666:return wg;case 35674:return Tg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Pg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return Fg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return zg}}var vl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yg(t.type)}},_l=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hg(t.type)}},yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},bl=/(\w+)(\])?(\[|\.)?/g;function Yu(n,e){n.seq.push(e),n.map[e.id]=e}function Gg(n,e,t){let i=n.name,s=i.length;for(bl.lastIndex=0;;){let r=bl.exec(i),a=bl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Yu(t,l===void 0?new vl(o,n,e):new _l(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new yl(o),Yu(t,d)),t=d}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Gg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Ju(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Vg=37297,Wg=0;function qg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Zu=new Be;function Xg(n){et._getMatrix(Zu,et.workingColorSpace,n);let e=`mat3( ${Zu.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case $s:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $u(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+qg(n.getShaderSource(e),o)}else return r}function jg(n,e){let t=Xg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kg={[Kc]:"Linear",[Yc]:"Reinhard",[Jc]:"Cineon",[Zc]:"ACESFilmic",[Qc]:"AgX",[br]:"Neutral",[$c]:"Custom"};function Yg(n,e){let t=Kg[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oo=new N;function Jg(){et.getLuminanceCoefficients(Oo);let n=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function $g(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Rr(n){return n!==""}function Qu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ed(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(n){return n.replace(eb,tb)}function tb(n,e){let t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ml(t)}var ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(n){return n.replace(ib,nb)}function nb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function id(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var sb={[Xn]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function rb(n){return sb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ab={[Ps]:"ENVMAP_MODE_REFRACTION"};function ob(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ab[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cb={[jc]:"ENVMAP_BLENDING_MULTIPLY",[vu]:"ENVMAP_BLENDING_MIX",[_u]:"ENVMAP_BLENDING_ADD"};function lb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cb[n.combine]||"ENVMAP_BLENDING_NONE"}function hb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=rb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ob(t),d=lb(t),u=Zg(t),f=$g(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rr).join(`
`),m.length>0&&(m+=`
`)):(_=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),m=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Ve.tonemapping_pars_fragment:"",t.toneMapping!==ei?Yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),Jg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Ml(a),a=Qu(a,t),a=ed(a,t),o=Ml(o),o=Qu(o,t),o=ed(o,t),a=td(a),o=td(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+_+a,y=g+m+o,v=Ju(s,s.VERTEX_SHADER,x),T=Ju(s,s.FRAGMENT_SHADER,y);s.attachShader(p,v),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(A){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(v)||"",B=s.getShaderInfoLog(T)||"",I=P.trim(),q=F.trim(),K=B.trim(),V=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,T);else{let j=$u(s,v,"vertex"),te=$u(s,T,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+j+`
`+te)}else I!==""?Ne("WebGLProgram: Program Info Log:",I):(q===""||K==="")&&(ne=!1);ne&&(A.diagnostics={runnable:V,programLog:I,vertexShader:{log:q,prefix:_},fragmentShader:{log:K,prefix:m}})}s.deleteShader(v),s.deleteShader(T),b=new Is(s,p),M=Qg(s,p)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Vg)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}var ub=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new El(e),t.set(e,i)),i}},El=class{constructor(e){this.id=ub++,this.code=e,this.usedTimes=0}};function db(n){return n===Un||n===Er||n===wr}function fb(n,e,t,i,s,r){let a=new ws,o=new Sl,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,C,A,P,F){let B=A.fog,I=P.geometry,q=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,K=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,V=e.get(b.envMap||q,K),ne=u[b.type],j=i.precision;b.precision!==null&&(j=i.getMaxPrecision(b.precision),j!==b.precision&&Ne("WebGLProgram.getParameters:",b.precision,"not supported, using",j,"instead."));let te=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ie=te!==void 0?te.length:0,Ae=0;I.morphAttributes.position!==void 0&&(Ae=1),I.morphAttributes.normal!==void 0&&(Ae=2),I.morphAttributes.color!==void 0&&(Ae=3);let ze,Z,xe,Ee;if(ne){let ge=en[ne];ze=ge.vertexShader,Z=ge.fragmentShader}else{ze=b.vertexShader,Z=b.fragmentShader;let ge=o.getVertexShaderStage(b),ct=o.getFragmentShaderStage(b);o.update(b,ge,ct),xe=ge.id,Ee=ct.id}let Le=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ge=P.isInstancedMesh===!0,Rt=P.isBatchedMesh===!0,Ue=!!b.map,ot=!!b.matcap,lt=!!V,Ze=lt&&V.isPMREMTexture===!0,Xt=!!b.aoMap,It=!!b.lightMap,ci=!!b.bumpMap&&b.wireframe===!1,gt=!!b.normalMap,Ki=!!b.displacementMap,zt=!!b.emissiveMap,Ei=!!b.metalnessMap,wi=!!b.roughnessMap,Ti=b.anisotropy>0,O=b.clearcoat>0,Ai=b.diffuseRoughness>0,pt=b.dispersion>0,mt=b.retroreflectivity>0,pe=b.iridescence>0,Lt=b.sheen>0,Fe=b.transmission>0,ke=Ti&&!!b.anisotropyMap,R=O&&!!b.clearcoatMap,S=O&&!!b.clearcoatNormalMap,H=O&&!!b.clearcoatRoughnessMap,se=Ai&&!!b.diffuseRoughnessMap,Q=pe&&!!b.iridescenceMap,oe=pe&&!!b.iridescenceThicknessMap,de=Lt&&!!b.sheenColorMap,Y=Lt&&!!b.sheenRoughnessMap,J=!!b.specularMap,le=!!b.specularColorMap,D=!!b.specularIntensityMap,$=Fe&&!!b.transmissionMap,X=Fe&&!!b.thicknessMap,he=!!b.gradientMap,ae=!!b.alphaMap,ce=b.alphaTest>0,Pe=!!b.alphaHash,Xe=!!b.extensions,re=ei;b.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(re=n.toneMapping);let Ie=Ze?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,We={shaderID:ne,shaderType:b.type,shaderName:b.name,vertexShader:ze,fragmentShader:Z,defines:b.defines,customVertexShaderID:xe,customFragmentShaderID:Ee,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:j,batching:Rt,batchingColor:Rt&&P._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&P.instanceColor!==null,instancingMorph:Ge&&P.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ue,matcap:ot,envMap:lt,envMapMode:lt&&V.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ie.length-1:null,envMapSize:Ze?Ie[0].width:null,aoMap:Xt,lightMap:It,bumpMap:ci,normalMap:gt,displacementMap:Ki,emissiveMap:zt,normalMapObjectSpace:gt&&b.normalMapType===Su,normalMapTangentSpace:gt&&b.normalMapType===No,packedNormalMap:gt&&b.normalMapType===No&&db(b.normalMap.format),metalnessMap:Ei,roughnessMap:wi,anisotropy:Ti,anisotropyMap:ke,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Ai,diffuseRoughnessMap:se,dispersion:pt,retroreflection:mt,iridescence:pe,iridescenceMap:Q,iridescenceThicknessMap:oe,sheen:Lt,sheenColorMap:de,sheenRoughnessMap:Y,specularMap:J,specularColorMap:le,specularIntensityMap:D,transmission:Fe,transmissionMap:$,thicknessMap:X,gradientMap:he,opaque:b.transparent===!1&&b.blending===Cs&&b.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:Pe,combine:b.combine,mapUv:Ue&&f(b.map.channel),aoMapUv:Xt&&f(b.aoMap.channel),lightMapUv:It&&f(b.lightMap.channel),bumpMapUv:ci&&f(b.bumpMap.channel),normalMapUv:gt&&f(b.normalMap.channel),displacementMapUv:Ki&&f(b.displacementMap.channel),emissiveMapUv:zt&&f(b.emissiveMap.channel),metalnessMapUv:Ei&&f(b.metalnessMap.channel),roughnessMapUv:wi&&f(b.roughnessMap.channel),anisotropyMapUv:ke&&f(b.anisotropyMap.channel),clearcoatMapUv:R&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(b.sheenRoughnessMap.channel),specularMapUv:J&&f(b.specularMap.channel),specularColorMapUv:le&&f(b.specularColorMap.channel),specularIntensityMapUv:D&&f(b.specularIntensityMap.channel),transmissionMapUv:$&&f(b.transmissionMap.channel),thicknessMapUv:X&&f(b.thicknessMap.channel),alphaMapUv:ae&&f(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(gt||Ti),vertexNormals:!!I.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Ue||ae),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||I.attributes.normal===void 0&&gt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Ue&&b.map.isVideoTexture===!0&&et.getTransfer(b.map.colorSpace)===rt,decodeVideoTextureEmissive:zt&&b.emissiveMap.isVideoTexture===!0&&et.getTransfer(b.emissiveMap.colorSpace)===rt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===St,flipSided:b.side===ri,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xe&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&b.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function _(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(m(M,b),g(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function m(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapPMREM),b.push(M.envMapMaxLod),b.push(M.envMapSize),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.diffuseRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.numSunLights),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numSunLightShadows),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.numLightProbeGrids),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function g(b,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let M=u[b.type],C;if(M){let A=en[M];C=Ou.clone(A.uniforms)}else C=b.uniforms;return C}function y(b,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new hb(n,M,b,s),l.push(C),h.set(M,C)),C}function v(b){if(--b.usedTimes===0){let M=l.indexOf(b);l[M]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function T(b){o.remove(b)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:v,releaseShaderCache:T,programs:l,dispose:E}}function pb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function mb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function nd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,_,m,g){let x=n[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},n[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=a(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=m,x.group=g),e++,x}function c(u,f,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);let y=o(u,f,p,_,m,g);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):t.push(y)}function l(u,f,p,_,m,g){let x=o(u,f,p,_,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,f){t.length>1&&t.sort(u||mb),i.length>1&&i.sort(f||nd),s.length>1&&s.sort(f||nd)}function d(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function gb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new sd,n.set(i,[a])):s>=r.length?(a=new sd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function bb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ce};break;case"SpotLight":t={position:new N,direction:new N,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function xb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var vb=0;function _b(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yb(n){let e=new bb,t=xb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let s=new N,r=new je,a=new je;function o(l){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,x=0,y=0,v=0,T=0,E=0,b=0,M=0,C=0,A=0;l.sort(_b);for(let F=0,B=l.length;F<B;F++){let I=l[F],q=I.color,K=I.intensity,V=I.distance,ne=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Un?ne=I.shadow.map.texture:ne=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=q.r*K,d+=q.g*K,u+=q.b*K;else if(I.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(I.sh.coefficients[j],K);A++}else if(I.isSunLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,ie=t.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[p]=ie,i.sunShadowMap[p]=ne;let Ae=te.getViewportCount();for(let ze=0;ze<Ae;ze++)i.sunShadowMatrix[_+ze]=te.getMatrix(ze),i.sunShadowCascade[_+ze]=te._cascadeData[ze];_+=Ae,p++}i.sun[f]=j,f++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,ie=t.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=I.shadow.matrix,T++}i.directional[m]=j,m++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(q).multiplyScalar(K),j.distance=V,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[x]=j;let te=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,te.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[x]=te.matrix,I.castShadow){let ie=t.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.spotShadow[x]=ie,i.spotShadowMap[x]=ne,b++}x++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(q).multiplyScalar(K),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=j,y++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let te=I.shadow,ie=t.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=ne,i.pointShadowMatrix[g]=I.shadow.matrix,E++}i.point[g]=j,g++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(K),j.groundColor.copy(I.groundColor).multiplyScalar(K),i.hemi[v]=j,v++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let P=i.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==y||P.hemiLength!==v||P.numSunShadows!==p||P.numDirectionalShadows!==T||P.numPointShadows!==E||P.numSpotShadows!==b||P.numSpotMaps!==M||P.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=y,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=x,P.rectAreaLength=y,P.hemiLength=v,P.numSunShadows=p,P.numDirectionalShadows=T,P.numPointShadows=E,P.numSpotShadows=b,P.numSpotMaps=M,P.numLightProbes=A,i.version=vb++)}function c(l,h){let d=0,u=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let v=l[x];if(v.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(v.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function rd(n){let e=new yb(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Mb(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rd(n),e.set(s,[o])):r>=a.length?(o=new rd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eb=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wb=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Tb=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],ad=new je,Ar=new N,xl=new N;function Ab(n,e,t){let i=new $i,s=new De,r=new De,a=new Ye,o=new Fa,c=new Na,l={},h=t.maxTextureSize,d={[qi]:ri,[ri]:qi,[St]:St},u=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Sb,fragmentShader:Eb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new qt;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Je(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xn;let g=this.type;this.render=function(E,b,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===eu&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xn);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(mn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=g!==this.type;B&&b.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(q=>q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,q=E.length;I<q;I++){let K=E[I],V=K.shadow;if(V===void 0){Ne("WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ne=V.getFrameExtents();s.multiply(ne),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,V.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=j,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Rs){if(K.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Dt(s.x,s.y,{format:Un,type:Ut,minFilter:vt,magFilter:vt,generateMipmaps:!1}),V.map.texture.name=K.name+".shadowMap",V.map.depthTexture=new Vi(s.x,s.y,ai),V.map.depthTexture.name=K.name+".shadowMapDepth",V.map.depthTexture.format=dn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt}else K.isPointLight?(V.map=new Zn(s.x),V.map.depthTexture=new ar(s.x,_i)):(V.map=new Dt(s.x,s.y),V.map.depthTexture=new Vi(s.x,s.y,_i)),V.map.depthTexture.name=K.name+".shadowMap",V.map.depthTexture.format=dn,this.type===Xn?(V.map.depthTexture.compareFunction=j?cl:ol,V.map.depthTexture.minFilter=vt,V.map.depthTexture.magFilter=vt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let te=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();K.isPointLight!==!0&&V.updateMatrices(K,M);let ie=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let Ae=0;Ae<te;Ae++){let ze=V.getCamera(Ae);if(K.isPointLight){let Z=V.camera,xe=V.matrix,Ee=K.distance||Z.far;Ee!==Z.far&&(Z.far=Ee,Z.updateProjectionMatrix()),Ar.setFromMatrixPosition(K.matrixWorld),Z.position.copy(Ar),xl.copy(Z.position),xl.add(wb[Ae]),Z.up.copy(Tb[Ae]),Z.lookAt(xl),Z.updateMatrixWorld(),xe.makeTranslation(-Ar.x,-Ar.y,-Ar.z),ad.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ad,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(V.map),n.clear());let Z=V.getViewport(Ae);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}i=V.getFrustum(Ae),v(b,M,ze,K,ie,this.type)}V.isPointLightShadow!==!0&&this.type===Rs&&x(V,M),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,A,P)};function x(E,b){let M=e.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Dt(s.x,s.y,{format:Un,type:Ut}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(b,null,M,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(b,null,M,f,_,null)}function y(E,b,M,C){let A=null,P=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)A=P;else if(A=M.isPointLight===!0?c:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let F=A.uuid,B=b.uuid,I=l[F];I===void 0&&(I={},l[F]=I);let q=I[B];q===void 0&&(q=A.clone(),I[B]=q,b.addEventListener("dispose",T)),A=q}if(A.visible=b.visible,A.wireframe=b.wireframe,C===Rs?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:d[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=n.properties.get(A);F.light=M}return A}function v(E,b,M,C,A,P){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Rs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let I=e.update(E),q=E.material;if(Array.isArray(q)){let K=I.groups;for(let V=0,ne=K.length;V<ne;V++){let j=K[V],te=q[j.materialIndex];if(te&&te.visible){let ie=y(E,te,C,P);E.onBeforeShadow(n,E,b,M,I,ie,j),n.renderBufferDirect(M,null,I,ie,E,j),E.onAfterShadow(n,E,b,M,I,ie,j)}}}else if(q.visible){let K=y(E,q,C,P);E.onBeforeShadow(n,E,b,M,I,K,null),n.renderBufferDirect(M,null,I,K,E,null),E.onAfterShadow(n,E,b,M,I,K,null)}}let B=E.children;for(let I=0,q=B.length;I<q;I++)v(B[I],b,M,C,A,P)}function T(E){E.target.removeEventListener("dispose",T);for(let M in l){let C=l[M],A=E.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Rb(n,e){function t(){let D=!1,$=new Ye,X=null,he=new Ye(0,0,0,0);return{setMask:function(ae){X!==ae&&!D&&(n.colorMask(ae,ae,ae,ae),X=ae)},setLocked:function(ae){D=ae},setClear:function(ae,ce,Pe,Xe,re){re===!0&&(ae*=Xe,ce*=Xe,Pe*=Xe),$.set(ae,ce,Pe,Xe),he.equals($)===!1&&(n.clearColor(ae,ce,Pe,Xe),he.copy($))},reset:function(){D=!1,X=null,he.set(-1,0,0,0)}}}function i(){let D=!1,$=!1,X=null,he=null,ae=null;return{setReversed:function(ce){if($!==ce){let Pe=e.get("EXT_clip_control");ce?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),$=ce;let Xe=ae;ae=null,this.setClear(Xe)}},getReversed:function(){return $},setTest:function(ce){ce?ve(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(ce){X!==ce&&!D&&(n.depthMask(ce),X=ce)},setFunc:function(ce){if($&&(ce=Fu[ce]),he!==ce){switch(ce){case va:n.depthFunc(n.NEVER);break;case _a:n.depthFunc(n.ALWAYS);break;case ya:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case Ma:n.depthFunc(n.EQUAL);break;case Sa:n.depthFunc(n.GEQUAL);break;case Ea:n.depthFunc(n.GREATER);break;case wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=ce}},setLocked:function(ce){D=ce},setClear:function(ce){ae!==ce&&(ae=ce,$&&(ce=1-ce),n.clearDepth(ce))},reset:function(){D=!1,X=null,he=null,ae=null,$=!1}}}function s(){let D=!1,$=null,X=null,he=null,ae=null,ce=null,Pe=null,Xe=null,re=null;return{setTest:function(Ie){D||(Ie?ve(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(Ie){$!==Ie&&!D&&(n.stencilMask(Ie),$=Ie)},setFunc:function(Ie,We,ge){(X!==Ie||he!==We||ae!==ge)&&(n.stencilFunc(Ie,We,ge),X=Ie,he=We,ae=ge)},setOp:function(Ie,We,ge){(ce!==Ie||Pe!==We||Xe!==ge)&&(n.stencilOp(Ie,We,ge),ce=Ie,Pe=We,Xe=ge)},setLocked:function(Ie){D=Ie},setClear:function(Ie){re!==Ie&&(n.clearStencil(Ie),re=Ie)},reset:function(){D=!1,$=null,X=null,he=null,ae=null,ce=null,Pe=null,Xe=null,re=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,g=null,x=null,y=null,v=null,T=null,E=null,b=null,M=new Ce(0,0,0),C=0,A=!1,P=null,F=null,B=null,I=null,q=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ne=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(j)[1]),V=ne>=1):j.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),V=ne>=2);let te=null,ie={},Ae=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),Z=new Ye().fromArray(Ae),xe=new Ye().fromArray(ze);function Ee(D,$,X,he){let ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(D,ce),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<X;Pe++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D($+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ce}let Le={};Le[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(ys),ci(!1),gt(Vc),ve(n.CULL_FACE),Xt(mn);function ve(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Ge(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Rt(D,$){return u[D]!==$?(n.bindFramebuffer(D,$),u[D]=$,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=$),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=$),!0):!1}function Ue(D,$){let X=p,he=!1;if(D){X=f.get($),X===void 0&&(X=[],f.set($,X));let ae=D.textures;if(X.length!==ae.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Pe=ae.length;ce<Pe;ce++)X[ce]=n.COLOR_ATTACHMENT0+ce;X.length=ae.length,he=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,he=!0);he&&n.drawBuffers(X)}function ot(D){return _!==D?(n.useProgram(D),_=D,!0):!1}let lt={[jn]:n.FUNC_ADD,[iu]:n.FUNC_SUBTRACT,[nu]:n.FUNC_REVERSE_SUBTRACT};lt[su]=n.MIN,lt[ru]=n.MAX;let Ze={[au]:n.ZERO,[ou]:n.ONE,[cu]:n.SRC_COLOR,[qc]:n.SRC_ALPHA,[pu]:n.SRC_ALPHA_SATURATE,[du]:n.DST_COLOR,[hu]:n.DST_ALPHA,[lu]:n.ONE_MINUS_SRC_COLOR,[Xc]:n.ONE_MINUS_SRC_ALPHA,[fu]:n.ONE_MINUS_DST_COLOR,[uu]:n.ONE_MINUS_DST_ALPHA,[mu]:n.CONSTANT_COLOR,[gu]:n.ONE_MINUS_CONSTANT_COLOR,[bu]:n.CONSTANT_ALPHA,[xu]:n.ONE_MINUS_CONSTANT_ALPHA};function Xt(D,$,X,he,ae,ce,Pe,Xe,re,Ie){if(D===mn){m===!0&&(Ge(n.BLEND),m=!1);return}if(m===!1&&(ve(n.BLEND),m=!0),D!==tu){if(D!==g||Ie!==A){if((x!==jn||T!==jn)&&(n.blendEquation(n.FUNC_ADD),x=jn,T=jn),Ie)switch(D){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mr:n.blendFunc(n.ONE,n.ONE);break;case Wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gr:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",D);break}else switch(D){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wc:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gr:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",D);break}y=null,v=null,E=null,b=null,M.set(0,0,0),C=0,g=D,A=Ie}return}ae=ae||$,ce=ce||X,Pe=Pe||he,($!==x||ae!==T)&&(n.blendEquationSeparate(lt[$],lt[ae]),x=$,T=ae),(X!==y||he!==v||ce!==E||Pe!==b)&&(n.blendFuncSeparate(Ze[X],Ze[he],Ze[ce],Ze[Pe]),y=X,v=he,E=ce,b=Pe),(Xe.equals(M)===!1||re!==C)&&(n.blendColor(Xe.r,Xe.g,Xe.b,re),M.copy(Xe),C=re),g=D,A=!1}function It(D,$){D.side===St?Ge(n.CULL_FACE):ve(n.CULL_FACE);let X=D.side===ri;$&&(X=!X),ci(X),D.blending===Cs&&D.transparent===!1?Xt(mn):Xt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),zt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function ci(D){P!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),P=D)}function gt(D){D!==$h?(ve(n.CULL_FACE),D!==F&&(D===Vc?n.cullFace(n.BACK):D===Qh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),F=D}function Ki(D){D!==B&&(V&&n.lineWidth(D),B=D)}function zt(D,$,X){D?(ve(n.POLYGON_OFFSET_FILL),(I!==$||q!==X)&&(I=$,q=X,a.getReversed()&&($=-$,X=-X),n.polygonOffset($,X))):Ge(n.POLYGON_OFFSET_FILL)}function Ei(D){D?ve(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function wi(D){D===void 0&&(D=n.TEXTURE0+K-1),te!==D&&(n.activeTexture(D),te=D)}function Ti(D,$,X){X===void 0&&(te===null?X=n.TEXTURE0+K-1:X=te);let he=ie[X];he===void 0&&(he={type:void 0,texture:void 0},ie[X]=he),(he.type!==D||he.texture!==$)&&(te!==X&&(n.activeTexture(X),te=X),n.bindTexture(D,$||Le[D]),he.type=D,he.texture=$)}function O(){let D=ie[te];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ai(){try{n.compressedTexImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function pt(){try{n.compressedTexImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function mt(){try{n.texSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function pe(){try{n.texSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Lt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ke(){try{n.texStorage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function R(){try{n.texStorage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function S(){try{n.texImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function H(){try{n.texImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function se(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function Q(D,$){d[D]!==$&&(n.pixelStorei(D,$),d[D]=$)}function oe(D){Z.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function de(D){xe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),xe.copy(D))}function Y(D,$){let X=l.get($);X===void 0&&(X=new WeakMap,l.set($,X));let he=X.get(D);he===void 0&&(he=n.getUniformBlockIndex($,D.name),n.uniformBlockBinding($,he,he),X.set(D,he))}function J(D,$,X){let ae=l.get($).get(D);c[ae]!==X&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,X),c[ae]=X)}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},te=null,ie={},u={},c={},f=new WeakMap,p=[],_=null,m=!1,g=null,x=null,y=null,v=null,T=null,E=null,b=null,M=new Ce(0,0,0),C=0,A=!1,P=null,F=null,B=null,I=null,q=null,Z.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Ge,bindFramebuffer:Rt,drawBuffers:Ue,useProgram:ot,setBlending:Xt,setMaterial:It,setFlipSided:ci,setCullFace:gt,setLineWidth:Ki,setPolygonOffset:zt,setScissorTest:Ei,activeTexture:wi,bindTexture:Ti,unbindTexture:O,compressedTexImage2D:Ai,compressedTexImage3D:pt,texImage2D:S,texImage3D:H,pixelStorei:Q,getParameter:se,updateUBOMapping:Y,uniformBlockBinding:J,texStorage2D:ke,texStorage3D:R,texSubImage2D:mt,texSubImage3D:pe,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Fe,scissor:oe,viewport:de,reset:le}}function Cb(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return m?new OffscreenCanvas(R,S):Qs("canvas")}function x(R,S,H){let se=1,Q=ke(R);if((Q.width>H||Q.height>H)&&(se=H/Math.max(Q.width,Q.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let oe=Math.floor(se*Q.width),de=Math.floor(se*Q.height);u===void 0&&(u=g(oe,de));let Y=S?g(oe,de):u;return Y.width=oe,Y.height=de,Y.getContext("2d").drawImage(R,0,0,oe,de),Ne("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+oe+"x"+de+")."),Y}else return"data"in R&&Ne("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function y(R){return R.generateMipmaps}function v(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,S,H,se,Q,oe=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let de;se&&(de=e.get("EXT_texture_norm16"),de||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=S;if(S===n.RED&&(H===n.FLOAT&&(Y=n.R32F),H===n.HALF_FLOAT&&(Y=n.R16F),H===n.UNSIGNED_BYTE&&(Y=n.R8),H===n.UNSIGNED_SHORT&&de&&(Y=de.R16_EXT),H===n.SHORT&&de&&(Y=de.R16_SNORM_EXT)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.R8UI),H===n.UNSIGNED_SHORT&&(Y=n.R16UI),H===n.UNSIGNED_INT&&(Y=n.R32UI),H===n.BYTE&&(Y=n.R8I),H===n.SHORT&&(Y=n.R16I),H===n.INT&&(Y=n.R32I)),S===n.RG&&(H===n.FLOAT&&(Y=n.RG32F),H===n.HALF_FLOAT&&(Y=n.RG16F),H===n.UNSIGNED_BYTE&&(Y=n.RG8),H===n.UNSIGNED_SHORT&&de&&(Y=de.RG16_EXT),H===n.SHORT&&de&&(Y=de.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RG8UI),H===n.UNSIGNED_SHORT&&(Y=n.RG16UI),H===n.UNSIGNED_INT&&(Y=n.RG32UI),H===n.BYTE&&(Y=n.RG8I),H===n.SHORT&&(Y=n.RG16I),H===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),H===n.UNSIGNED_INT&&(Y=n.RGB32UI),H===n.BYTE&&(Y=n.RGB8I),H===n.SHORT&&(Y=n.RGB16I),H===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),H===n.UNSIGNED_INT&&(Y=n.RGBA32UI),H===n.BYTE&&(Y=n.RGBA8I),H===n.SHORT&&(Y=n.RGBA16I),H===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_SHORT&&de&&(Y=de.RGB16_EXT),H===n.SHORT&&de&&(Y=de.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),S===n.RGBA){let J=oe?$s:et.getTransfer(Q);H===n.FLOAT&&(Y=n.RGBA32F),H===n.HALF_FLOAT&&(Y=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Y=J===rt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&de&&(Y=de.RGBA16_EXT),H===n.SHORT&&de&&(Y=de.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(R,S){let H;return R?S===null||S===_i||S===Yn?H=n.DEPTH24_STENCIL8:S===ai?H=n.DEPTH32F_STENCIL8:S===Ds&&(H=n.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_i||S===Yn?H=n.DEPTH_COMPONENT24:S===ai?H=n.DEPTH_COMPONENT32F:S===Ds&&(H=n.DEPTH_COMPONENT16),H}function M(R,S){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tt&&R.minFilter!==vt?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=new WeakRef(R);i.get(R).__ref=S,p.add(S),_.register(R,S,S)}function A(R){let S=i.get(R).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function P(R){B(R.target)}function F(R){I(R.target)}function B(R){R.removeEventListener("dispose",P),A(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function I(R){R.removeEventListener("dispose",F),A(R),ne(R)}function q(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):B(S))}p.clear(),d.clear()}function K(R){let S=i.get(R);if(S.__webglInit===void 0)return;let H=R.source,se=f.get(H);if(se){let Q=se[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(R),Object.keys(se).length===0&&f.delete(H)}i.remove(R)}function V(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let H=R.source,se=f.get(H);delete se[S.__cacheKey],a.memory.textures--}function ne(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&B(H),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let oe=0;oe<S.__webglFramebuffer[Q].length;oe++)n.deleteFramebuffer(S.__webglFramebuffer[Q][oe]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let se=R.textures;for(let Q=0,oe=se.length;Q<oe;Q++){let de=i.get(se[Q]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(se[Q])}i.remove(R)}let j=0;function te(){j=0}function ie(){return j}function Ae(R){j=R}function ze(){let R=j;return R>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,R}function Z(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function xe(R,S){let H=i.get(R);if(R.isVideoTexture&&Lt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let se=R.image;if(se===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{It(H,R,S);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function Ee(R,S){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){It(H,R,S);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function Le(R,S){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){It(H,R,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function ve(R,S){let H=i.get(R);if(R.version>0&&H.__version!==R.version){ci(H,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let Ge={[Gi]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[Ta]:n.MIRRORED_REPEAT},Rt={[Tt]:n.NEAREST,[yu]:n.NEAREST_MIPMAP_NEAREST,[xr]:n.NEAREST_MIPMAP_LINEAR,[vt]:n.LINEAR,[Za]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},Ue={[wu]:n.NEVER,[ll]:n.ALWAYS,[Tu]:n.LESS,[ol]:n.LEQUAL,[Au]:n.EQUAL,[cl]:n.GEQUAL,[Ru]:n.GREATER,[Cu]:n.NOTEQUAL};function ot(R,S){if(S.type===ai&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===vt||S.magFilter===Za||S.magFilter===xr||S.magFilter===ui||S.minFilter===vt||S.minFilter===Za||S.minFilter===xr||S.minFilter===ui)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ge[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ge[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ge[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Rt[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Rt[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ue[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Tt||S.minFilter!==xr&&S.minFilter!==ui||S.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function lt(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",P),C(S));let se=S.source,Q=f.get(se);Q===void 0&&(Q={},f.set(se,Q));let oe=Z(S);if(oe!==R.__cacheKey){Q[oe]===void 0&&(Q[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[oe].usedTimes++;let de=Q[R.__cacheKey];de!==void 0&&(Q[R.__cacheKey].usedTimes--,de.usedTimes===0&&V(S)),R.__cacheKey=oe,R.__webglTexture=Q[oe].texture}return H}function Ze(R,S,H){return Math.floor(Math.floor(R/H)/S)}function Xt(R,S,H,se){let oe=R.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,se,S.data);else{oe.sort((D,$)=>D.start-$.start);let de=0;for(let D=1;D<oe.length;D++){let $=oe[de],X=oe[D],he=$.start+$.count,ae=Ze(X.start,S.width,4),ce=Ze($.start,S.width,4);X.start<=he+1&&ae===ce&&Ze(X.start+X.count-1,S.width,4)===ae?$.count=Math.max($.count,X.start+X.count-$.start):(++de,oe[de]=X)}oe.length=de+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let D=0,$=oe.length;D<$;D++){let X=oe[D],he=Math.floor(X.start/4),ae=Math.ceil(X.count/4),ce=he%S.width,Pe=Math.floor(he/S.width),Xe=ae,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,ce,Pe,Xe,re,H,se,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function It(R,S,H){let se=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=n.TEXTURE_3D);let Q=lt(R,S),oe=S.source;t.bindTexture(se,R.__webglTexture,n.TEXTURE0+H);let de=i.get(oe);if(oe.version!==de.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let re=et.getPrimaries(et.workingColorSpace),Ie=S.colorSpace===bn?null:et.getPrimaries(S.colorSpace),We=S.colorSpace===bn||re===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let J=x(S.image,!1,s.maxTextureSize);J=Fe(S,J);let le=r.convert(S.format,S.colorSpace),D=r.convert(S.type),$=E(S.internalFormat,le,D,S.normalized,S.colorSpace,S.isVideoTexture);ot(se,S);let X,he=S.mipmaps,ae=S.isVideoTexture!==!0,ce=de.__version===void 0||Q===!0,Pe=oe.dataReady,Xe=M(S,J);if(S.isDepthTexture)$=b(S.format===gn,S.type),ce&&(ae?t.texStorage2D(n.TEXTURE_2D,1,$,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,$,J.width,J.height,0,le,D,null));else if(S.isDataTexture)if(he.length>0){ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Xe,$,he[0].width,he[0].height);for(let re=0,Ie=he.length;re<Ie;re++)X=he[re],ae?Pe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,X.width,X.height,le,D,X.data):t.texImage2D(n.TEXTURE_2D,re,$,X.width,X.height,0,le,D,X.data);S.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(n.TEXTURE_2D,Xe,$,J.width,J.height),Pe&&Xt(S,J,le,D)):t.texImage2D(n.TEXTURE_2D,0,$,J.width,J.height,0,le,D,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,$,he[0].width,he[0].height,J.depth);for(let re=0,Ie=he.length;re<Ie;re++)if(X=he[re],S.format!==di)if(le!==null)if(ae){if(Pe)if(S.layerUpdates.size>0){let We=gl(X.width,X.height,S.format,S.type);for(let ge of S.layerUpdates){let ct=X.data.subarray(ge*We/X.data.BYTES_PER_ELEMENT,(ge+1)*We/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,ge,X.width,X.height,1,le,ct)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,J.depth,le,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,$,X.width,X.height,J.depth,0,X.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,J.depth,le,D,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,$,X.width,X.height,J.depth,0,le,D,X.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Xe,$,he[0].width,he[0].height);for(let re=0,Ie=he.length;re<Ie;re++)X=he[re],S.format!==di?le!==null?ae?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,X.width,X.height,le,X.data):t.compressedTexImage2D(n.TEXTURE_2D,re,$,X.width,X.height,0,X.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Pe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,X.width,X.height,le,D,X.data):t.texImage2D(n.TEXTURE_2D,re,$,X.width,X.height,0,le,D,X.data)}else if(S.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,$,J.width,J.height,J.depth),Pe)if(S.layerUpdates.size>0){let re=gl(J.width,J.height,S.format,S.type);for(let Ie of S.layerUpdates){let We=J.data.subarray(Ie*re/J.data.BYTES_PER_ELEMENT,(Ie+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,J.width,J.height,1,le,D,We)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,le,D,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,le,D,J.data);else if(S.isData3DTexture)ae?(ce&&t.texStorage3D(n.TEXTURE_3D,Xe,$,J.width,J.height,J.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,le,D,J.data)):t.texImage3D(n.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,le,D,J.data);else if(S.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(n.TEXTURE_2D,Xe,$,J.width,J.height);else{let re=J.width,Ie=J.height;for(let We=0;We<Xe;We++)t.texImage2D(n.TEXTURE_2D,We,$,re,Ie,0,le,D,null),re>>=1,Ie>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let re=n.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),J.parentNode!==re){re.appendChild(J),d.add(S),re.onpaint=Ie=>{let We=Ie.changedElements;for(let ge of d)We.includes(ge.image)&&(ge.needsUpdate=!0)},re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let We=n.RGBA,ge=n.RGBA,ct=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,We,ge,ct,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(ae&&ce){let re=ke(he[0]);t.texStorage2D(n.TEXTURE_2D,Xe,$,re.width,re.height)}for(let re=0,Ie=he.length;re<Ie;re++)X=he[re],ae?Pe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,le,D,X):t.texImage2D(n.TEXTURE_2D,re,$,le,D,X);S.generateMipmaps=!1}else if(ae){if(ce){let re=ke(J);t.texStorage2D(n.TEXTURE_2D,Xe,$,re.width,re.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,D,J)}else t.texImage2D(n.TEXTURE_2D,0,$,le,D,J);y(S)&&S.mipmapsAutoUpdate===!0&&v(se),de.__version=oe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ci(R,S,H){if(S.image.length!==6)return;let se=lt(R,S),Q=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let oe=i.get(Q);if(Q.version!==oe.__version||se===!0){t.activeTexture(n.TEXTURE0+H);let de=et.getPrimaries(et.workingColorSpace),Y=S.colorSpace===bn?null:et.getPrimaries(S.colorSpace),J=S.colorSpace===bn||de===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let le=S.isCompressedTexture||S.image[0].isCompressedTexture,D=S.image[0]&&S.image[0].isDataTexture,$=[];for(let ge=0;ge<6;ge++)!le&&!D?$[ge]=x(S.image[ge],!0,s.maxCubemapSize):$[ge]=D?S.image[ge].image:S.image[ge],$[ge]=Fe(S,$[ge]);let X=$[0],he=r.convert(S.format,S.colorSpace),ae=r.convert(S.type),ce=E(S.internalFormat,he,ae,S.normalized,S.colorSpace),Pe=S.isVideoTexture!==!0,Xe=oe.__version===void 0||se===!0,re=Q.dataReady,Ie=M(S,X);ot(n.TEXTURE_CUBE_MAP,S);let We;if(S.isDepthTexture){if(ce=b(S.format===gn,S.type),Xe)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,X.width,X.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ce,X.width,X.height,0,he,ae,null)}else if(le){Pe&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ce,X.width,X.height);for(let ge=0;ge<6;ge++){We=$[ge].mipmaps;for(let ct=0;ct<We.length;ct++){let Ht=We[ct];S.format!==di?he!==null?Pe?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ct,0,0,Ht.width,Ht.height,he,Ht.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ct,ce,Ht.width,Ht.height,0,Ht.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ct,0,0,Ht.width,Ht.height,he,ae,Ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ct,ce,Ht.width,Ht.height,0,he,ae,Ht.data)}}}else{if(We=S.mipmaps,Pe&&Xe){We.length>0&&Ie++;let ge=ke($[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ce,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(D){Pe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,$[ge].width,$[ge].height,he,ae,$[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ce,$[ge].width,$[ge].height,0,he,ae,$[ge].data);for(let ct=0;ct<We.length;ct++){let Sn=We[ct].image[ge].image;Pe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ct+1,0,0,Sn.width,Sn.height,he,ae,Sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ct+1,ce,Sn.width,Sn.height,0,he,ae,Sn.data)}}else{Pe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,he,ae,$[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ce,he,ae,$[ge]);for(let ct=0;ct<We.length;ct++){let Ht=We[ct];Pe?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ct+1,0,0,he,ae,Ht.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ct+1,ce,he,ae,Ht.image[ge])}}}y(S)&&S.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),oe.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function gt(R,S,H,se,Q,oe){let de=r.convert(H.format,H.colorSpace),Y=r.convert(H.type),J=E(H.internalFormat,de,Y,H.normalized,H.colorSpace),le=i.get(S),D=i.get(H);if(D.__renderTarget=S,!le.__hasExternalTextures){let $=Math.max(1,S.width>>oe),X=Math.max(1,S.height>>oe);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,oe,J,$,X,S.depth,0,de,Y,null):t.texImage2D(Q,oe,J,$,X,0,de,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),pe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,Q,D.__webglTexture,0,mt(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,Q,D.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ki(R,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let se=S.depthTexture,Q=se&&se.isDepthTexture?se.type:null,oe=b(S.stencilBuffer,Q),de=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(S),oe,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(S),oe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,oe,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,R)}else{let se=S.textures;for(let Q=0;Q<se.length;Q++){let oe=se[Q],de=r.convert(oe.format,oe.colorSpace),Y=r.convert(oe.type),J=E(oe.internalFormat,de,Y,oe.normalized,oe.colorSpace);pe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(S),J,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(S),J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(R,S,H){let se=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(S.depthTexture);Q.__renderTarget=S;let oe=se?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||oe.width!==S.width||oe.height!==S.height)&&(oe.width=S.width,oe.height=S.height,S.depthTexture.needsUpdate=!0),se?ve(S.depthTexture,0):xe(S.depthTexture,0);let de=Q.__webglTexture,Y=mt(S),J=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,le=S.depthTexture.format===gn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===dn)pe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,J,de,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,le,J,de,0);else if(S.depthTexture.format===gn)pe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,J,de,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,le,J,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ei(R){let S=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),se){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",Q)};se.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=se}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)zt(S.__webglFramebuffer[se],R,se);else R.texture.mipmaps.length>0?zt(S.__webglFramebuffer[0],R,0):zt(S.__webglFramebuffer,R,0);else if(H){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=n.createRenderbuffer(),Ki(S.__webglDepthbuffer[se],R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,oe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ki(S.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function wi(R,S,H){let se=i.get(R);S!==void 0&&gt(se.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ei(R)}function Ti(R){let S=R.texture,H=i.get(R),se=i.get(S);R.addEventListener("dispose",F),C(R);let Q=R.textures,oe=R.isWebGLCubeRenderTarget===!0,de=Q.length>1;if(de||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=S.version,a.memory.textures++),oe){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let J=0;J<S.mipmaps.length;J++)H.__webglFramebuffer[Y][J]=n.createFramebuffer()}else H.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<S.mipmaps.length;Y++)H.__webglFramebuffer[Y]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(de)for(let Y=0,J=Q.length;Y<J;Y++){let le=i.get(Q[Y]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&pe(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let J=Q[Y];H.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Y]);let le=r.convert(J.format,J.colorSpace),D=r.convert(J.type),$=E(J.internalFormat,le,D,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),X=mt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,$,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,H.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ki(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),ot(n.TEXTURE_CUBE_MAP,S);for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)gt(H.__webglFramebuffer[Y][J],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else gt(H.__webglFramebuffer[Y],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(S)?v(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Y=0,J=Q.length;Y<J;Y++){let le=Q[Y],D=i.get(le),$=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,D.__webglTexture),ot($,le),gt(H.__webglFramebuffer,R,le,n.COLOR_ATTACHMENT0+Y,$,0),y(le)&&v($)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,se.__webglTexture),ot(Y,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)gt(H.__webglFramebuffer[J],R,S,n.COLOR_ATTACHMENT0,Y,J);else gt(H.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,Y,0);y(S)?v(Y):S.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ei(R)}function O(R){let S=R.textures;for(let H=0,se=S.length;H<se;H++){let Q=S[H];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let oe=T(R),de=i.get(Q).__webglTexture;t.bindTexture(oe,de),v(oe),t.unbindTexture()}}}let Ai=[];function pt(R){if(R.samples>0){if(pe(R)===!1){let S=R.textures,H=R.width,se=R.height,Q=n.COLOR_BUFFER_BIT,oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(R),Y=S.length>1;if(Y)for(let le=0;le<S.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let le=0;le<S.length;le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[le]);let D=i.get(S[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,H,se,0,0,H,se,Q,n.NEAREST),c===!0&&(Ai.length=0,Ai.push(n.COLOR_ATTACHMENT0+le),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ai.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ai))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let le=0;le<S.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,de.__webglColorRenderbuffer[le]);let D=i.get(S[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function mt(R){return Math.min(s.maxSamples,R.samples)}function pe(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Lt(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Fe(R,S){let H=R.colorSpace,se=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Zs&&H!==bn&&(et.getTransfer(H)===rt?(se!==di||Q!==ti)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",H)),S}function ke(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=ze,this.resetTextureUnits=te,this.getTextureUnits=ie,this.setTextureUnits=Ae,this.setTexture2D=xe,this.setTexture2DArray=Ee,this.setTexture3D=Le,this.setTextureCube=ve,this.rebindTextures=wi,this.setupRenderTarget=Ti,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Ei,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=pe,this.dispose=q}function Pb(n,e){function t(i,s=bn){let r,a=et.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===Qa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tl)return n.BYTE;if(i===il)return n.SHORT;if(i===Ds)return n.UNSIGNED_SHORT;if(i===$a)return n.INT;if(i===_i)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Ut)return n.HALF_FLOAT;if(i===rl)return n.ALPHA;if(i===al)return n.RGB;if(i===di)return n.RGBA;if(i===dn)return n.DEPTH_COMPONENT;if(i===gn)return n.DEPTH_STENCIL;if(i===vr)return n.RED;if(i===to)return n.RED_INTEGER;if(i===Un)return n.RG;if(i===io)return n.RG_INTEGER;if(i===no)return n.RGBA_INTEGER;if(i===_r||i===yr||i===Mr||i===Sr)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===so||i===ro||i===ao||i===oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===co||i===lo||i===ho||i===uo||i===fo||i===Er||i===po)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===co||i===lo)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ho)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uo)return r.COMPRESSED_R11_EAC;if(i===fo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Er)return r.COMPRESSED_RG11_EAC;if(i===po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mo||i===go||i===bo||i===xo||i===vo||i===_o||i===yo||i===Mo||i===So||i===Eo||i===wo||i===To||i===Ao||i===Ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===go)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_o)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===So)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===To)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ao)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ro)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Co||i===Po||i===Do)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Co)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Io||i===Lo||i===wr||i===Fo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ib=`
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

}`,wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new or(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mt({vertexShader:Db,fragmentShader:Ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tl=class extends Ji{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new wl,g={},x=t.getContextAttributes(),y=null,v=null,T=[],E=[],b=new De,M=null,C=null,A=new Nt;A.viewport=new Ye;let P=new Nt;P.viewport=new Ye;let F=[A,P],B=new Ka,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xe=T[Z];return xe===void 0&&(xe=new Ts,T[Z]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Z){let xe=T[Z];return xe===void 0&&(xe=new Ts,T[Z]=xe),xe.getGripSpace()},this.getHand=function(Z){let xe=T[Z];return xe===void 0&&(xe=new Ts,T[Z]=xe),xe.getHandSpace()};function K(Z){let xe=E.indexOf(Z.inputSource);if(xe===-1)return;let Ee=T[xe];Ee!==void 0&&(Ee.update(Z.inputSource,Z.frame,l||a),Ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ne);for(let Z=0;Z<T.length;Z++){let xe=E[Z];xe!==null&&(E[Z]=null,T[Z].disconnect(xe))}I=null,q=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(y),f=null,u=null,d=null,s=null,v=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ne),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Le=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=x.stencil?gn:dn,Le=x.stencil?Yn:_i);let Ge={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Dt(u.textureWidth,u.textureHeight,{format:di,type:ti,depthTexture:new Vi(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Dt(f.framebufferWidth,f.framebufferHeight,{format:di,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(Z){for(let xe=0;xe<Z.removed.length;xe++){let Ee=Z.removed[xe],Le=E.indexOf(Ee);Le>=0&&(E[Le]=null,T[Le].disconnect(Ee))}for(let xe=0;xe<Z.added.length;xe++){let Ee=Z.added[xe],Le=E.indexOf(Ee);if(Le===-1){for(let Ge=0;Ge<T.length;Ge++)if(Ge>=E.length){E.push(Ee),Le=Ge;break}else if(E[Ge]===null){E[Ge]=Ee,Le=Ge;break}if(Le===-1)break}let ve=T[Le];ve&&ve.connect(Ee)}}function j(Z,xe){xe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let xe=Z.near,Ee=Z.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),B.near=P.near=A.near=xe,B.far=P.far=A.far=Ee,(I!==B.near||q!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,q=B.far),B.layers.mask=Z.layers.mask|6,A.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;let Le=Z.parent,ve=B.cameras;j(B,Le);for(let Ge=0;Ge<ve.length;Ge++)j(ve[Ge],Le);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),te(Z,B,Le)};function te(Z,xe,Ee){Ee===null?Z.matrix.copy(xe.matrixWorld):(Z.matrix.copy(Ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xe.projectionMatrix),Z.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ra*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Z){return g[Z]};let ie=null;function Ae(Z,xe){if(h=xe.getViewerPose(l||a),p=xe,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Le=!1;Ee.length!==B.cameras.length&&(B.cameras.length=0,Le=!0);for(let Ue=0;Ue<Ee.length;Ue++){let ot=Ee[Ue],lt=null;if(f!==null)lt=f.getViewport(ot);else{let Xt=d.getViewSubImage(u,ot);lt=Xt.viewport,Ue===0&&(e.setRenderTargetTextures(v,Xt.colorTexture,Xt.depthStencilTexture),e.setRenderTarget(v))}let Ze=F[Ue];Ze===void 0&&(Ze=new Nt,Ze.layers.enable(Ue),Ze.viewport=new Ye,F[Ue]=Ze),Ze.matrix.fromArray(ot.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(ot.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(lt.x,lt.y,lt.width,lt.height),Ue===0&&(B.matrix.copy(Ze.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Le===!0&&B.cameras.push(Ze)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Ue=d.getDepthInformation(Ee[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Ue=0;Ue<Ee.length;Ue++){let ot=Ee[Ue].camera;if(ot){let lt=g[ot];lt||(lt=new or,g[ot]=lt);let Ze=d.getCameraImage(ot);lt.sourceTexture=Ze}}}}for(let Ee=0;Ee<T.length;Ee++){let Le=E[Ee],ve=T[Ee];Le!==null&&ve!==void 0&&ve.update(Le,xe,l||a)}ie&&ie(Z,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let ze=new od;ze.setAnimationLoop(Ae),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}},Lb=new je,bd=new Be;bd.set(-1,0,0,0,1,0,0,0,1);function Fb(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,fl(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,y,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,x,y):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ri&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ri&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),y=x.envMap,v=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Lb.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ri&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Nb(n,e,t,i){let s={},r={};function a(x,y){let v=y.program;i.uniformBlockBinding(x,v,s[x.id])}function o(x,y){let v=s[x.id];v===void 0&&(p(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",m));let T=y.program;i.updateUBOMapping(x,T);let E=e.render.frame;r[x.id]!==E&&(l(x),r[x.id]=E)}function c(x){let y=n.createBuffer(),v=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,v,T),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function l(x){let y=s[x.id],v=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,b=v.length;E<b;E++){let M=v[E];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)h(M[C],E,C,T);else h(M,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,y,v,T){if(u(x,y,v,T)===!0){let E=x.__offset,b=x.value;if(Array.isArray(b)){let M=0;for(let C=0;C<b.length;C++){let A=b[C],P=_(A,!0);d(A,x.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,x.__data)}}function d(x,y,v){typeof x=="number"||typeof x=="boolean"?y[v]=x:x.isMatrix3?(y[v]=x.elements[0],y[v+1]=x.elements[1],y[v+2]=x.elements[2],y[v+3]=0,y[v+4]=x.elements[3],y[v+5]=x.elements[4],y[v+6]=x.elements[5],y[v+7]=0,y[v+8]=x.elements[6],y[v+9]=x.elements[7],y[v+10]=x.elements[8],y[v+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-v),v):x.toArray(y,v)}function u(x,y,v,T){let E=x.value,b=y+"_"+v;if(Array.isArray(E)){T[b]===void 0&&(T[b]=[]);let M=T[b],C=!1;for(let A=0;A<E.length;A++)f(E[A],M,A)===!0&&(C=!0);return C}return f(E,T,b)}function f(x,y,v){if(y[v]===void 0)return typeof x=="number"||typeof x=="boolean"?y[v]=x:ArrayBuffer.isView(x)?y[v]=x.slice():y[v]=x.clone(),!0;{let T=y[v];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return y[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){let y=x.uniforms,v=0,T=16;for(let b=0,M=y.length;b<M;b++){let C=Array.isArray(y[b])?y[b]:[y[b]];for(let A=0,P=C.length;A<P;A++){let F=C[A],B=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(y[b])||Array.isArray(F.value),q=v;for(let V=0,ne=B.length;V<ne;V++){let j=B[V],te=_(j,I),ie=v%T,Ae=ie%te.boundary,ze=ie+Ae;v+=Ae,ze!==0&&T-ze<te.storage&&(v+=T-ze),V===0&&(q=v),v+=te.storage}let K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((v-q)/Float32Array.BYTES_PER_ELEMENT),F.__offset=q}}let E=v%T;return E>0&&(v+=T-E),x.__size=v,x.__cache={},this}function _(x,y){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){let y=x.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var Ub=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function Ob(){return Qi===null&&(Qi=new Ii(Ub,16,16,Un,Ut),Qi.name="DFG_LUT",Qi.minFilter=vt,Qi.magFilter=vt,Qi.wrapS=bi,Qi.wrapT=bi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var Bo=class{constructor(e={}){let{canvas:t=Du(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ti}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=f,m=new Set([no,io,to]),g=new Set([ti,_i,Ds,Yn,Qa,eo]),x=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,E=null,b=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,F=null,B=null,I=null,q=null;this._outputColorSpace=xt;let K=0,V=0,ne=null,j=-1,te=null,ie=new Ye,Ae=new Ye,ze=null,Z=new Ce(0),xe=0,Ee=t.width,Le=t.height,ve=1,Ge=null,Rt=null,Ue=new Ye(0,0,Ee,Le),ot=new Ye(0,0,Ee,Le),lt=!1,Ze=new $i,Xt=new Ia,It=!1,ci=!1,gt=new je,Ki=new N,zt=new Ye,Ei={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wi=!1;function Ti(){return ne===null?ve:1}let O=i;function Ai(w,L){return t.getContext(w,L)}let pt,mt,pe,Lt,Fe,ke,R,S,H,se,Q,oe,de,Y,J,le,D,$,X,he,ae,ce,Pe;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){let L="webgl2";if(O=Ai(L,w),O===null)throw Ai(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(w){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Oe("WebGLRenderer: "+w.message),w}function Xe(){pt=new K0(O),pt.init(),ae=new Pb(O,pt),mt=new O0(O,pt,e,ae),pe=new Rb(O,pt),mt.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),B=O.createFramebuffer(),I=O.createFramebuffer(),q=O.createFramebuffer(),Lt=new Z0(O),Fe=new pb,ke=new Cb(O,pt,pe,Fe,mt,ae,Lt),R=new j0(A),S=new Qf(O),ce=new N0(O,S),H=new Y0(O,S,Lt,ce),se=new Q0(O,H,S,ce,Lt),$=new $0(O,mt,ke),J=new B0(Fe),Q=new fb(A,R,pt,mt,ce,J),oe=new Fb(A,Fe),de=new gb,Y=new Mb(pt),D=new F0(A,R,pe,se,p,c),le=new Ab(A,se,mt),Pe=new Nb(O,Lt,mt,pe),X=new U0(O,pt,Lt),he=new J0(O,pt,Lt),Lt.programs=Q.programs,A.capabilities=mt,A.extensions=pt,A.properties=Fe,A.renderLists=de,A.shadowMap=le,A.state=pe,A.info=Lt}_!==ti&&(C=new tg(_,t.width,t.height,o,s,r));let re=new Tl(A,O);this.xr=re,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(w){w!==void 0&&(ve=w,this.setSize(Ee,Le,!1))},this.getSize=function(w){return w.set(Ee,Le)},this.setSize=function(w,L,W=!0){if(re.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=w,Le=L,t.width=Math.floor(w*ve),t.height=Math.floor(L*ve),W===!0&&(t.style.width=w+"px",t.style.height=L+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,L)},this.getDrawingBufferSize=function(w){return w.set(Ee*ve,Le*ve).floor()},this.setDrawingBufferSize=function(w,L,W){Ee=w,Le=L,ve=W,t.width=Math.floor(w*W),t.height=Math.floor(L*W),this.setViewport(0,0,w,L)},this.setEffects=function(w){if(_===ti){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let L=0;L<w.length;L++)if(w[L].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(Ue)},this.setViewport=function(w,L,W,z){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,L,W,z),pe.viewport(ie.copy(Ue).multiplyScalar(Ti()).round())},this.getScissor=function(w){return w.copy(ot)},this.setScissor=function(w,L,W,z){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,L,W,z),pe.scissor(Ae.copy(ot).multiplyScalar(Ti()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(w){pe.setScissorTest(lt=w)},this.setOpaqueSort=function(w){Ge=w},this.setTransparentSort=function(w){Rt=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,L=!0,W=!0){let z=0;if(w){let G=!1;if(ne!==null){let fe=ne.texture.format;G=m.has(fe)}if(G){let fe=ne.texture.type,Se=g.has(fe),ue=D.getClearColor(),_e=D.getClearAlpha(),Re=ue.r,He=ue.g,$e=ue.b;Se?(x[0]=Re,x[1]=He,x[2]=$e,x[3]=_e,O.clearBufferuiv(O.COLOR,0,x)):(y[0]=Re,y[1]=He,y[2]=$e,y[3]=_e,O.clearBufferiv(O.COLOR,0,y))}else z|=O.COLOR_BUFFER_BIT}L&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),D.dispose(),de.dispose(),Y.dispose(),ke.dispose(),Fe.dispose(),R.dispose(),se.dispose(),H.dispose(),ce.dispose(),Pe.dispose(),Q.dispose(),re.dispose(),re.removeEventListener("sessionstart",bh),re.removeEventListener("sessionend",xh),Bn.stop()};function Ie(w){w.preventDefault(),ul("WebGLRenderer: Context Lost."),P=!0}function We(){ul("WebGLRenderer: Context Restored."),P=!1;let w=Lt.autoReset,L=le.enabled,W=le.autoUpdate,z=le.needsUpdate,G=le.type;Xe(),Lt.autoReset=w,le.enabled=L,le.autoUpdate=W,le.needsUpdate=z,le.type=G}function ge(w){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ct(w){let L=w.target;L.removeEventListener("dispose",ct),Ht(L)}function Ht(w){Sn(w),Fe.remove(w)}function Sn(w){let L=Fe.get(w).programs;L!==void 0&&(L.forEach(function(W){Q.releaseProgram(W)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,L,W,z,G,fe){L===null&&(L=Ei);let Se=G.isMesh&&G.matrixWorld.determinantAffine()<0,ue=lf(w,L,W,z,G);pe.setMaterial(z,Se);let _e=W.index,Re=1;if(z.wireframe===!0){if(_e=H.getWireframeAttribute(W),_e===void 0)return;Re=2}let He=W.drawRange,$e=W.attributes.position,we=He.start*Re,Qe=(He.start+He.count)*Re;fe!==null&&(we=Math.max(we,fe.start*Re),Qe=Math.min(Qe,(fe.start+fe.count)*Re)),_e!==null?(we=Math.max(we,0),Qe=Math.min(Qe,_e.count)):$e!=null&&(we=Math.max(we,0),Qe=Math.min(Qe,$e.count));let Ct=Qe-we;if(Ct<0||Ct===1/0)return;ce.setup(G,z,ue,W,_e);let ut,ht=X;if(_e!==null&&(ut=S.get(_e),ht=he,ht.setIndex(ut)),G.isMesh)z.wireframe===!0?(pe.setLineWidth(z.wireframeLinewidth*Ti()),ht.setMode(O.LINES)):ht.setMode(O.TRIANGLES);else if(G.isLine){let Yt=z.linewidth;Yt===void 0&&(Yt=1),pe.setLineWidth(Yt*Ti()),G.isLineSegments?ht.setMode(O.LINES):G.isLineLoop?ht.setMode(O.LINE_LOOP):ht.setMode(O.LINE_STRIP)}else G.isPoints?ht.setMode(O.POINTS):G.isSprite&&ht.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))ht.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Yt=G._multiDrawStarts,Te=G._multiDrawCounts,ni=G._multiDrawCount,st=_e?S.get(_e).bytesPerElement:1,kn=Fe.get(z).currentProgram.getUniforms();for(let Jt=0;Jt<ni;Jt++)kn.setValue(O,"_gl_DrawID",Jt),ht.render(Yt[Jt]/st,Te[Jt])}else if(G.isInstancedMesh)ht.renderInstances(we,Ct,G.count);else if(W.isInstancedBufferGeometry){let Yt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,Yt);ht.renderInstances(we,Ct,Te)}else ht.render(we,Ct)};function gh(w,L,W,z){F!==null&&w.isNodeMaterial&&F.setObject(z,w),It===!0&&J.setState(w,W,!1),w.transparent===!0&&w.side===St&&w.forceSinglePass===!1?(w.side=ri,w.needsUpdate=!0,Ws(w,L,z),w.side=qi,w.needsUpdate=!0,Ws(w,L,z),w.side=St):Ws(w,L,z)}this.compile=function(w,L,W=null){W===null&&(W=w),F!==null&&F.renderStart(w,L,W),E=Y.get(W),E.init(L),M.push(E),W.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),ci=this.localClippingEnabled,It=J.init(this.clippingPlanes,ci),It===!0&&J.setGlobalState(this.clippingPlanes,L),F!==null&&le.render(E.state.shadowsArray,W,L);let z=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let fe=G.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){let ue=fe[Se];gh(ue,W,L,G),z.add(ue)}else gh(fe,W,L,G),z.add(fe)}),E=M.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(w,L,W=null){let z=this.compile(w,L,W);return new Promise(G=>{function fe(){if(z.forEach(function(Se){let _e=Fe.get(Se).currentProgram;(_e===void 0||_e.isReady())&&z.delete(Se)}),z.size===0){G(w);return}setTimeout(fe,10)}pt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let uc=null;function of(w){uc&&uc(w)}function bh(){Bn.stop()}function xh(){Bn.start()}let Bn=new od;Bn.setAnimationLoop(of),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(w){uc=w,re.setAnimationLoop(w),w===null?Bn.stop():Bn.start()},re.addEventListener("sessionstart",bh),re.addEventListener("sessionend",xh),this.render=function(w,L){if(L!==void 0&&L.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(w,L);let W=re.enabled===!0&&re.isPresenting===!0,z=C!==null&&(ne===null||W)&&C.begin(A,ne);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(L),L=re.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,L,ne),E=Y.get(w,M.length),E.init(L),E.state.textureUnits=ke.getTextureUnits(),M.push(E),gt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Xt.setFromArrayCamera(L):Ze.setFromProjectionMatrix(gt,Ci,L.reversedDepth),ci=this.localClippingEnabled,It=J.init(this.clippingPlanes,ci),T=de.get(w,b.length),T.init(),b.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Se=A.xr.getDepthSensingMesh();Se!==null&&dc(Se,L,-1/0,A.sortObjects)}dc(w,L,0,A.sortObjects),T.finish(),F!==null&&F.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(Ge,Rt),wi=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,wi&&D.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),It===!0&&J.beginShadows();let G=E.state.shadowsArray;if(le.render(G,w,L),It===!0&&J.endShadows(),(z&&C.hasRenderPass())===!1){let Se=T.opaque,ue=T.transmissive;if(E.setupLights(),L.isArrayCamera){let _e=L.cameras;if(ue.length>0)for(let Re=0,He=_e.length;Re<He;Re++){let $e=_e[Re];_h(Se,ue,w,$e)}wi&&D.render(w);for(let Re=0,He=_e.length;Re<He;Re++){let $e=_e[Re];vh(T,w,$e,$e.viewport)}}else ue.length>0&&_h(Se,ue,w,L),wi&&D.render(w),vh(T,w,L)}ne!==null&&V===0&&(ke.updateMultisampleRenderTarget(ne),ke.updateRenderTargetMipmap(ne)),z&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,L),ce.resetDefaultState(),j=-1,te=null,M.pop(),M.length>0?(E=M[M.length-1],ke.setTextureUnits(E.state.textureUnits),It===!0&&J.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,b.pop(),b.length>0?T=b[b.length-1]:T=null,F!==null&&F.renderEnd()};function dc(w,L,W,z){if(w.visible===!1)return;if(w.layers.test(L.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(L);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Se=L.isArrayCamera?Xt:Ze;if(!w.frustumCulled||w.intersectsFrustum(Se)){z&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(gt);let ue=se.update(w),_e=w.material;_e.visible&&T.push(w,ue,_e,W,zt.z,null,L)}}else if(w.isMesh||w.isLine||w.isPoints){let Se=L.isArrayCamera?Xt:Ze;if(!w.frustumCulled||w.intersectsFrustum(Se)){let ue=se.update(w),_e=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),zt.copy(ue.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(gt)),Array.isArray(_e)){let Re=ue.groups;for(let He=0,$e=Re.length;He<$e;He++){let we=Re[He],Qe=_e[we.materialIndex];Qe&&Qe.visible&&T.push(w,ue,Qe,W,zt.z,we,L)}}else _e.visible&&T.push(w,ue,_e,W,zt.z,null,L)}}}let fe=w.children;for(let Se=0,ue=fe.length;Se<ue;Se++)dc(fe[Se],L,W,z)}function vh(w,L,W,z){let{opaque:G,transmissive:fe,transparent:Se}=w;E.setupLightsView(W),It===!0&&J.setGlobalState(A.clippingPlanes,W),z&&pe.viewport(ie.copy(z)),G.length>0&&Yr(G,L,W),fe.length>0&&Yr(fe,L,W),Se.length>0&&Yr(Se,L,W),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function _h(w,L,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let we=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new Dt(1,1,{generateMipmaps:!0,type:we?Ut:ti,minFilter:ui,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let fe=E.state.transmissionRenderTarget[z.id],Se=z.viewport||ie;fe.setSize(Se.z*A.transmissionResolutionScale,Se.w*A.transmissionResolutionScale);let ue=A.getRenderTarget(),_e=A.getActiveCubeFace(),Re=A.getActiveMipmapLevel();A.setRenderTarget(fe),A.getClearColor(Z),xe=A.getClearAlpha(),xe<1&&A.setClearColor(16777215,.5),A.clear(),wi&&D.render(W);let He=A.toneMapping;A.toneMapping=ei;let $e=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),It===!0&&J.setGlobalState(A.clippingPlanes,z),Yr(w,W,z),ke.updateMultisampleRenderTarget(fe),ke.updateRenderTargetMipmap(fe),pt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Qe=0,Ct=L.length;Qe<Ct;Qe++){let ut=L[Qe],{object:ht,geometry:Yt,material:Te,group:ni}=ut;if(Te.side===St&&ht.layers.test(z.layers)){let st=Te.side;Te.side=ri,Te.needsUpdate=!0,yh(ht,W,z,Yt,Te,ni),Te.side=st,Te.needsUpdate=!0,we=!0}}we===!0&&(ke.updateMultisampleRenderTarget(fe),ke.updateRenderTargetMipmap(fe))}A.setRenderTarget(ue,_e,Re),A.setClearColor(Z,xe),$e!==void 0&&(z.viewport=$e),A.toneMapping=He}function Yr(w,L,W){let z=L.isScene===!0?L.overrideMaterial:null;for(let G=0,fe=w.length;G<fe;G++){let Se=w[G],{object:ue,geometry:_e,group:Re}=Se,He=Se.material;He.allowOverride===!0&&z!==null&&(He=z),ue.layers.test(W.layers)&&yh(ue,L,W,_e,He,Re)}}function yh(w,L,W,z,G,fe){F!==null&&G.isNodeMaterial&&F.setObject(w,G),w.onBeforeRender(A,L,W,z,G,fe),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(A,L,W,z,w,fe),G.transparent===!0&&G.side===St&&G.forceSinglePass===!1?(G.side=ri,G.needsUpdate=!0,A.renderBufferDirect(W,L,z,G,w,fe),G.side=qi,G.needsUpdate=!0,A.renderBufferDirect(W,L,z,G,w,fe),G.side=St):A.renderBufferDirect(W,L,z,G,w,fe),w.onAfterRender(A,L,W,z,G,fe)}function Mh(w){let L=0;for(let W of w)W.texture!==null&&L++;return L}function Ws(w,L,W){L.isScene!==!0&&(L=Ei);let z=Fe.get(w),G=E.state.lights,fe=E.state.shadowsArray,Se=G.state.version,ue=Q.getParameters(w,G.state,fe,L,W,E.state.lightProbeGridArray),_e=Q.getProgramCacheKey(ue),Re=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let He=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=R.get(w.envMap||z.environment,He),z.envMapRotation=z.environment!==null&&w.envMap===null?L.environmentRotation:w.envMapRotation,Re===void 0&&(w.addEventListener("dispose",ct),Re=new Map,z.programs=Re,z.programVariants=new Map);let $e=Re.get(_e);if($e!==void 0){if(z.currentProgram===$e&&z.lightsStateVersion===Se)return Eh(w,ue),$e}else ue.uniforms=Q.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,W,ue),w.onBeforeCompile(ue,A),$e=Q.acquireProgram(ue,_e),Re.set(_e,$e),z.uniforms=ue.uniforms;let we=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(we.clippingPlanes=J.uniform),Eh(w,ue),z.needsLights=uf(w),z.lightsStateVersion=Se,z.needsLights&&(we.ambientLightColor.value=G.state.ambient,we.lightProbe.value=G.state.probe,we.sunLights.value=G.state.sun,we.sunLightShadows.value=G.state.sunShadow,we.directionalLights.value=G.state.directional,we.directionalLightShadows.value=G.state.directionalShadow,we.spotLights.value=G.state.spot,we.spotLightShadows.value=G.state.spotShadow,we.rectAreaLights.value=G.state.rectArea,we.ltc_1.value=G.state.rectAreaLTC1,we.ltc_2.value=G.state.rectAreaLTC2,we.pointLights.value=G.state.point,we.pointLightShadows.value=G.state.pointShadow,we.hemisphereLights.value=G.state.hemi,we.sunShadowMatrix.value=G.state.sunShadowMatrix,we.sunShadowCascade.value=G.state.sunShadowCascade,we.directionalShadowMatrix.value=G.state.directionalShadowMatrix,we.spotLightMatrix.value=G.state.spotLightMatrix,we.spotLightMap.value=G.state.spotLightMap,we.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Mh(E.state.lightProbeGridArray),z.currentProgram=$e,z.uniformsList=null,$e}function cf(w,L,W,z,G){let fe=Fe.get(w),Se=fe.currentProgram.id+","+z+","+G,ue=fe.programVariants.get(Se);return ue===void 0?(ue=Ws(w,L,W),fe.programVariants.set(Se,ue)):(fe.currentProgram=ue,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=G),ue}function Sh(w){if(w.uniformsList===null){let L=w.currentProgram.getUniforms();w.uniformsList=Is.seqWithValue(L.seq,w.uniforms)}return w.uniformsList}function Eh(w,L){let W=Fe.get(w);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function lf(w,L,W,z,G){L.isScene!==!0&&(L=Ei),ke.resetTextureUnits();let fe=L.fog,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ue=ne===null?A.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:et.workingColorSpace,_e=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Re=R.get(z.envMap||Se,_e),He=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$e=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),we=!!W.morphAttributes.position,Qe=!!W.morphAttributes.normal,Ct=!!W.morphAttributes.color,ut=ei;z.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ut=A.toneMapping);let ht=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Yt=ht!==void 0?ht.length:0,Te=Fe.get(z),ni=E.state.lights;if(It===!0&&(ci===!0||w!==te)){let bt=w===te&&z.id===j;J.setState(z,w,bt)}let st=!1,kn=!1;z.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==ni.state.version||G.isBatchedMesh&&Te.batching===!1||!G.isBatchedMesh&&Te.batching===!0||G.isBatchedMesh&&Te.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Te.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Te.instancing===!1||!G.isInstancedMesh&&Te.instancing===!0||G.isSkinnedMesh&&Te.skinning===!1||!G.isSkinnedMesh&&Te.skinning===!0||G.isInstancedMesh&&Te.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Te.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Te.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Te.instancingMorph===!1&&G.morphTexture!==null||Te.envMap!==Re||z.fog===!0&&Te.fog!==fe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==J.numPlanes||Te.numIntersection!==J.numIntersection)||Te.vertexAlphas!==He||Te.vertexTangents!==$e||Te.morphTargets!==we||Te.morphNormals!==Qe||Te.morphColors!==Ct||Te.morphTargetsCount!==Yt||Te.numLightProbeGrids!==Mh(E.state.lightProbeGridArray)?st=!0:(Te.outputColorSpace!==ue||Te.toneMapping!==ut)&&(kn=!0):(st=!0,Te.__version=z.version);let Jt=Te.currentProgram;(st===!0||kn===!0)&&(Jt=kn===!0?cf(z,L,G,ue,ut):Ws(z,L,G),F&&z.isNodeMaterial&&F.onUpdateProgram(z,Jt,Te));let Jr=!1,En=!1,zn=!1,it=Jt.getUniforms(),jt=Te.uniforms;if(pe.useProgram(Jt.program)&&(Jr=!0,En=!0,zn=!0),z.id!==j&&(j=z.id,En=!0),Jr||te!==w){pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),it.setValue(O,"projectionMatrix",w.projectionMatrix),it.setValue(O,"viewMatrix",w.matrixWorldInverse);let Gt=it.map.cameraPosition;Gt!==void 0&&Gt.setValue(O,Ki.setFromMatrixPosition(w.matrixWorld)),mt.logarithmicDepthBuffer&&it.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&it.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),te!==w&&(te=w,En=!0,zn=!0)}if(Te.needsLights&&(ni.state.sunShadowMap.length>0&&it.setValue(O,"sunShadowMap",ni.state.sunShadowMap,ke),ni.state.directionalShadowMap.length>0&&it.setValue(O,"directionalShadowMap",ni.state.directionalShadowMap,ke),ni.state.spotShadowMap.length>0&&it.setValue(O,"spotShadowMap",ni.state.spotShadowMap,ke),ni.state.pointShadowMap.length>0&&it.setValue(O,"pointShadowMap",ni.state.pointShadowMap,ke)),G.isSkinnedMesh){it.setOptional(O,G,"bindMatrix"),it.setOptional(O,G,"bindMatrixInverse");let bt=G.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),it.setValue(O,"boneTexture",bt.boneTexture,ke))}G.isBatchedMesh&&(it.setOptional(O,G,"batchingTexture"),it.setValue(O,"batchingTexture",G._matricesTexture,ke),it.setOptional(O,G,"batchingIdTexture"),it.setValue(O,"batchingIdTexture",G._indirectTexture,ke),it.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&it.setValue(O,"batchingColorTexture",G._colorsTexture,ke));let Bi=W.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&$.update(G,W,Jt),(En||Te.receiveShadow!==G.receiveShadow)&&(Te.receiveShadow=G.receiveShadow,it.setValue(O,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(jt.envMapIntensity.value=L.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=Ob()),En){if(it.setValue(O,"toneMappingExposure",A.toneMappingExposure),Te.needsLights&&hf(jt,zn),fe&&z.fog===!0&&oe.refreshFogUniforms(jt,fe),oe.refreshMaterialUniforms(jt,z,ve,Le,E.state.transmissionRenderTarget[w.id]),Te.needsLights&&Te.numLightProbeGrids>0){let bt=v,Gt=0;for(let sn of E.state.lightProbeGridArray)sn.texture!==null&&(bt.textures[Gt]=sn.texture,bt.min[Gt]=sn.boundingBox.min,bt.max[Gt]=sn.boundingBox.max,bt.resolution[Gt]=sn.resolution,Gt++);for(let sn in bt)bt[sn].length=Gt;jt.probesSH.value=bt.textures,jt.probesMin.value=bt.min,jt.probesMax.value=bt.max,jt.probesResolution.value=bt.resolution}Is.upload(O,Sh(Te),jt,ke)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Is.upload(O,Sh(Te),jt,ke),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&it.setValue(O,"center",G.center),it.setValue(O,"modelViewMatrix",G.modelViewMatrix),it.setValue(O,"normalMatrix",G.normalMatrix),it.setValue(O,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let bt=z.uniformsGroups;for(let Gt=0,sn=bt.length;Gt<sn;Gt++){let Th=bt[Gt];Pe.update(Th,Jt),Pe.bind(Th,Jt)}}return Jt}function hf(w,L){w.ambientLightColor.needsUpdate=L,w.lightProbe.needsUpdate=L,w.sunLights.needsUpdate=L,w.sunLightShadows.needsUpdate=L,w.directionalLights.needsUpdate=L,w.directionalLightShadows.needsUpdate=L,w.pointLights.needsUpdate=L,w.pointLightShadows.needsUpdate=L,w.spotLights.needsUpdate=L,w.spotLightShadows.needsUpdate=L,w.rectAreaLights.needsUpdate=L,w.hemisphereLights.needsUpdate=L}function uf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(w,L,W){let z=Fe.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Fe.get(w.texture).__webglTexture=L,Fe.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,L){let W=Fe.get(w);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(w,L=0,W=0){ne=w,K=L,V=W;let z=null,G=!1,fe=!1;if(w){let ue=Fe.get(w);if(ue.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(O.FRAMEBUFFER,ue.__webglFramebuffer),ie.copy(w.viewport),Ae.copy(w.scissor),ze=w.scissorTest,pe.viewport(ie),pe.scissor(Ae),pe.setScissorTest(ze),j=-1;return}else if(ue.__webglFramebuffer===void 0)ke.setupRenderTarget(w);else if(ue.__hasExternalTextures)ke.rebindTextures(w,Fe.get(w.texture).__webglTexture,Fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let He=w.depthTexture;if(ue.__boundDepthTexture!==He){if(He!==null&&Fe.has(He)&&(w.width!==He.image.width||w.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(w)}}let _e=w.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(fe=!0);let Re=Fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Re[L])?z=Re[L][W]:z=Re[L],G=!0):w.samples>0&&ke.useMultisampledRTT(w)===!1?z=Fe.get(w).__webglMultisampledFramebuffer:Array.isArray(Re)?z=Re[W]:z=Re,ie.copy(w.viewport),Ae.copy(w.scissor),ze=w.scissorTest}else ie.copy(Ue).multiplyScalar(ve).floor(),Ae.copy(ot).multiplyScalar(ve).floor(),ze=lt;if(W!==0&&(z=B),pe.bindFramebuffer(O.FRAMEBUFFER,z)&&pe.drawBuffers(w,z),pe.viewport(ie),pe.scissor(Ae),pe.setScissorTest(ze),G){let ue=Fe.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,W)}else if(fe){let ue=L;for(let _e=0;_e<w.textures.length;_e++){let Re=Fe.get(w.textures[_e]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_e,Re.__webglTexture,W,ue)}}else if(w!==null&&W!==0){let ue=Fe.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,W)}j=-1};function wh(w){let L=Fe.get(w);return(L.__readFormat!==w.format||L.__readType!==w.type)&&(L.__readFormat=w.format,L.__readType=w.type,L.__formatReadable=mt.textureFormatReadable(w.format),L.__typeReadable=mt.textureTypeReadable(w.type)),L}this.readRenderTargetPixels=function(w,L,W,z,G,fe,Se,ue=0){if(!(w&&w.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se],Array.isArray(_e)&&(_e=_e[0])),_e){pe.bindFramebuffer(O.FRAMEBUFFER,_e);try{let Re=w.textures[ue],He=Re.format,$e=Re.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);let we=wh(Re);if(we.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=w.width-z&&W>=0&&W<=w.height-G&&O.readPixels(L,W,z,G,ae.convert(He),ae.convert($e),fe)}finally{let Re=ne!==null?Fe.get(ne).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,L,W,z,G,fe,Se,ue=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se],Array.isArray(_e)&&(_e=_e[0])),_e)if(L>=0&&L<=w.width-z&&W>=0&&W<=w.height-G){pe.bindFramebuffer(O.FRAMEBUFFER,_e);let Re=w.textures[ue],He=Re.format,$e=Re.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);let we=wh(Re);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Qe),O.bufferData(O.PIXEL_PACK_BUFFER,fe.byteLength,O.STREAM_READ),O.readPixels(L,W,z,G,ae.convert(He),ae.convert($e),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ct=ne!==null?Fe.get(ne).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,Ct);let ut=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Lu(O,ut,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Qe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,fe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Qe),O.deleteSync(ut),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,L=null,W=0){let z=Math.pow(2,-W),G=Math.floor(w.image.width*z),fe=Math.floor(w.image.height*z),Se=L!==null?L.x:0,ue=L!==null?L.y:0;ke.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,Se,ue,G,fe),pe.unbindTexture()},this.copyTextureToTexture=function(w,L,W=null,z=null,G=0,fe=0){let Se,ue,_e,Re,He,$e,we,Qe,Ct,ut=w.isCompressedTexture?w.mipmaps[fe]:w.image;if(W!==null)Se=W.max.x-W.min.x,ue=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,Re=W.min.x,He=W.min.y,$e=W.isBox3?W.min.z:0;else{let it=Math.pow(2,-G);Se=Math.floor(ut.width*it),ue=Math.floor(ut.height*it),w.isDataArrayTexture?_e=ut.depth:w.isData3DTexture?_e=Math.floor(ut.depth*it):_e=1,Re=0,He=0,$e=0}z!==null?(we=z.x,Qe=z.y,Ct=z.z):(we=0,Qe=0,Ct=0);let ht=ae.convert(L.format),Yt=ae.convert(L.type),Te;L.isData3DTexture?(ke.setTexture3D(L,0),Te=O.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ke.setTexture2DArray(L,0),Te=O.TEXTURE_2D_ARRAY):(ke.setTexture2D(L,0),Te=O.TEXTURE_2D),pe.activeTexture(O.TEXTURE0),pe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,L.flipY),pe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),pe.pixelStorei(O.UNPACK_ALIGNMENT,L.unpackAlignment);let ni=pe.getParameter(O.UNPACK_ROW_LENGTH),st=pe.getParameter(O.UNPACK_IMAGE_HEIGHT),kn=pe.getParameter(O.UNPACK_SKIP_PIXELS),Jt=pe.getParameter(O.UNPACK_SKIP_ROWS),Jr=pe.getParameter(O.UNPACK_SKIP_IMAGES);pe.pixelStorei(O.UNPACK_ROW_LENGTH,ut.width),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ut.height),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,Re),pe.pixelStorei(O.UNPACK_SKIP_ROWS,He),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,$e);let En=w.isDataArrayTexture||w.isData3DTexture,zn=L.isDataArrayTexture||L.isData3DTexture;if(w.isDepthTexture){let it=Fe.get(w),jt=Fe.get(L),Bi=Fe.get(it.__renderTarget),bt=Fe.get(jt.__renderTarget);pe.bindFramebuffer(O.READ_FRAMEBUFFER,Bi.__webglFramebuffer),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Gt=0;Gt<_e;Gt++)En&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(w).__webglTexture,G,$e+Gt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(L).__webglTexture,fe,Ct+Gt)),O.blitFramebuffer(Re,He,Re+Se,He+ue,we,Qe,we+Se,Qe+ue,O.DEPTH_BUFFER_BIT,O.NEAREST);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Fe.has(w)){let it=Fe.get(w),jt=Fe.get(L);pe.bindFramebuffer(O.READ_FRAMEBUFFER,I),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,q);for(let Bi=0;Bi<_e;Bi++)En?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,it.__webglTexture,G,$e+Bi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,it.__webglTexture,G),zn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jt.__webglTexture,fe,Ct+Bi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,jt.__webglTexture,fe),G!==0?O.blitFramebuffer(Re,He,Re+Se,He+ue,we,Qe,we+Se,Qe+ue,O.COLOR_BUFFER_BIT,O.NEAREST):zn?O.copyTexSubImage3D(Te,fe,we,Qe,Ct+Bi,Re,He,Se,ue):O.copyTexSubImage2D(Te,fe,we,Qe,Re,He,Se,ue);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else zn?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Te,fe,we,Qe,Ct,Se,ue,_e,ht,Yt,ut.data):L.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,fe,we,Qe,Ct,Se,ue,_e,ht,ut.data):O.texSubImage3D(Te,fe,we,Qe,Ct,Se,ue,_e,ht,Yt,ut):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,fe,we,Qe,Se,ue,ht,Yt,ut.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,fe,we,Qe,ut.width,ut.height,ht,ut.data):O.texSubImage2D(O.TEXTURE_2D,fe,we,Qe,Se,ue,ht,Yt,ut);pe.pixelStorei(O.UNPACK_ROW_LENGTH,ni),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,st),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,kn),pe.pixelStorei(O.UNPACK_SKIP_ROWS,Jt),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,Jr),fe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&O.generateMipmap(Te),pe.unbindTexture()},this.initRenderTarget=function(w){Fe.get(w).__webglFramebuffer===void 0&&ke.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ke.setTextureCube(w,0):w.isData3DTexture?ke.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ke.setTexture2DArray(w,0):ke.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){K=0,V=0,ne=null,pe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var xd=`@font-face{font-family:"IS";src:url(data:font/woff2;base64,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) format("woff2");font-weight:400 700}\r
:root{--p:#FCFBF8;--f:#F1EFE9;--l:#DEDAD0;--e:#1D2224;--d:#5F6664;--a:#2C48D9;--a2:#E8EBFC;--r:12px;--h:46px;color-scheme:light}\r
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{margin:0;height:100%;overflow:hidden;background:#E9E6DF;font:15px/1.4 "IS",system-ui,sans-serif;color:var(--e);overscroll-behavior:none}\r
button,input,textarea{font:inherit;color:inherit}button{cursor:pointer;background:none;border:0;padding:0}\r
button:focus-visible,input:focus-visible,textarea:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--a);outline-offset:2px}\r
canvas#c{position:fixed;left:0;top:0;width:100%;height:100%;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;display:block;outline:0}\r
#ov{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}\r
#ov line{stroke:var(--a);stroke-width:1.6}#ov text{font:600 13px "IS",sans-serif;fill:#fff;text-anchor:middle;dominant-baseline:central}#ov rect{fill:var(--a);rx:6px}\r
.bar{position:fixed;display:flex;gap:6px;z-index:5}.pill{background:var(--p);border-radius:var(--r);box-shadow:0 1px 2px #0002,0 6px 20px #0000001c;display:flex;align-items:center}\r
#haut{top:calc(12px + env(safe-area-inset-top));left:12px;right:12px;justify-content:space-between;pointer-events:none}#haut>*{pointer-events:auto}\r
#ou{white-space:nowrap;overflow:hidden;min-width:0;padding:9px 14px;gap:9px;min-height:var(--h)}#ou b{font-weight:650}#ou span{color:var(--d);font-variant-numeric:tabular-nums}\r
.ic{width:var(--h);height:var(--h);display:grid;place-items:center;border-radius:var(--r)}.ic:hover{background:var(--f)}.ic:disabled{opacity:.32;cursor:default}.ic svg,.tab svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}\r
#pan{position:fixed;z-index:6;background:var(--p);box-shadow:0 1px 2px #0002,0 10px 34px #00000024;display:flex;flex-direction:column}\r
#tabs{display:flex;flex:none}.tab{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 2px 8px;font-size:12.5px;font-weight:550;color:var(--d);position:relative}.tab[aria-selected=true]{color:var(--a)}.tab[aria-selected=true]:after{content:"";position:absolute;left:22%;right:22%;bottom:0;height:2.5px;border-radius:2px;background:var(--a)}\r
#corps{scrollbar-width:thin;scrollbar-color:#CFCABD transparent;overflow:auto;flex:1;padding:14px 16px 20px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}\r
h2{font-size:18px;line-height:1.25;margin:0 0 4px;font-weight:650;letter-spacing:-.01em}h3{font-size:14px;margin:18px 0 8px;font-weight:650}.t{color:var(--d);margin:0 0 12px;max-width:46ch}\r
.gr{display:grid;gap:8px}.co{grid-template-columns:repeat(5,1fr)}.sw{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--d);text-align:center;line-height:1.2}.sw i{display:block;height:40px;border-radius:9px;box-shadow:inset 0 0 0 1px #0000001a}.sw[aria-pressed=true] i,.vg[aria-pressed=true] i,.vg[aria-pressed=true] canvas{box-shadow:0 0 0 2px var(--p),0 0 0 4.5px var(--a)}.sw[aria-pressed=true]{color:var(--e)}\r
.ve{grid-template-columns:repeat(3,1fr)}.vg{text-align:left;font-size:13px;line-height:1.25;display:flex;flex-direction:column;gap:6px}.vg i,.vg canvas{display:block;width:100%;height:66px;border-radius:9px;background-size:cover;box-shadow:inset 0 0 0 1px #00000014}\r
.me{grid-template-columns:repeat(2,1fr)}.ca{background:var(--f);border-radius:var(--r);padding:0 0 10px;text-align:left;overflow:hidden;display:block;width:100%;transition:background .15s}.ca:hover{background:#E8E5DC}.ca img,.ca .vi{display:block;width:100%;aspect-ratio:1.18;object-fit:cover;background:#ECE9E2}.ca b{display:block;padding:8px 10px 0;font-weight:600;font-size:13.5px;line-height:1.2}.ca span{display:block;padding:2px 10px 0;font-size:12.5px;color:var(--d);font-variant-numeric:tabular-nums}\r
.ca .px{color:var(--e);font-weight:600;padding-top:3px}.ik{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;min-height:44px;padding:0 14px;border-radius:10px;background:var(--f);font-variant-numeric:tabular-nums}.ik b{font-weight:650;font-size:16px}a{color:var(--a);font-weight:600;text-underline-offset:3px}.ik a{padding:11px 0}.li2{list-style:none;margin:0 0 14px;padding:0}.li2 li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--l);font-variant-numeric:tabular-nums}.li2 .to{border:0}.seg{display:flex;background:var(--f);border-radius:10px;padding:3px;gap:2px}.seg button{flex:1;padding:8px 8px;border-radius:8px;font-weight:550;font-size:13.5px;min-height:38px;white-space:nowrap}.seg button[aria-pressed=true]{background:var(--p);box-shadow:0 1px 3px #0000002b}\r
.fil{display:flex;gap:6px;overflow:auto;margin:0 -16px 12px;padding:2px 16px;scrollbar-width:none}.fil button{flex:none;padding:7px 12px;border-radius:9px;background:var(--f);font-weight:550;font-size:13.5px;min-height:36px}.fil button[aria-pressed=true]{background:var(--e);color:#fff}\r
.bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;padding:9px 14px;border-radius:10px;background:var(--f);font-weight:600;font-size:14px}.bt:hover{background:#E6E2D8}.bt svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.bt.p{background:var(--a);color:#fff}.bt.p:hover{background:#223bbd}.bt.s{color:#A32318}.li{display:flex;gap:8px;flex-wrap:wrap}\r
.ch{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px}.ch input[type=range]{flex:1;accent-color:var(--a);min-width:90px}.ch output{font-variant-numeric:tabular-nums;font-weight:600;min-width:58px;text-align:right}.ch label{min-width:92px}\r
input[type=color]{width:44px;height:34px;border:0;background:none;padding:0;border-radius:8px}input[type=checkbox]{width:20px;height:20px;accent-color:var(--a)}\r
.al{background:#FFF1D6;border-radius:10px;padding:9px 12px;font-size:13.5px;margin:10px 0 0}.am{display:grid;gap:10px}.am button{display:grid;grid-template-columns:96px 1fr;gap:12px;text-align:left;background:var(--f);border-radius:var(--r);padding:10px;align-items:center}.am button:hover{background:#E8E5DC}.am i{display:grid;grid-template-columns:1fr 1fr;height:64px;border-radius:8px;overflow:hidden}.am i u{display:block}.am b{font-size:15px;font-weight:650}.am span{color:var(--d);font-size:13.5px;display:block;line-height:1.3;margin-top:2px}\r
#mini{position:fixed;z-index:4;padding:8px}#mini svg{display:block;width:100%;height:auto}#mini path.r{fill:#ECE8DE;stroke:#8f948f;stroke-width:.05;cursor:pointer}#mini path.r:hover{fill:#DDE2FA}#mini path.ici{fill:#CFD7FA}#mini .m{fill:#5d635f33}\r
#mini path.esc{fill:#00000012;stroke:#8f948f;stroke-width:.05;pointer-events:none}#niv{position:fixed;z-index:4;padding:3px;gap:0}#niv button{padding:8px 11px;border-radius:9px;font-weight:600;font-size:13px;min-height:38px;white-space:nowrap;flex:1}#niv button[aria-pressed=true]{background:var(--e);color:#fff}#voile{position:fixed;inset:0;background:#EFEAE0;z-index:3;opacity:0;pointer-events:none;transition:opacity .18s}#voile.on{opacity:1}#vue{position:fixed;z-index:4;padding:3px}#vue button{padding:9px 13px;border-radius:9px;font-weight:600;font-size:13.5px;min-height:40px}#vue button[aria-pressed=true]{background:var(--e);color:#fff}\r
#msg{position:fixed;left:50%;transform:translate(-50%,8px);z-index:20;background:var(--e);color:#fff;padding:11px 16px;border-radius:11px;font-weight:550;font-size:14px;opacity:0;transition:.22s;pointer-events:none;max-width:min(88vw,430px);text-align:center;bottom:calc(var(--bas,20px) + 74px)}#msg.on{opacity:1;transform:translate(-50%,0)}\r
#ch{position:fixed;inset:0;background:#E9E6DF;z-index:40;display:grid;place-items:center;transition:opacity .5s}#ch div{width:min(320px,76vw)}#ch p{margin:0 0 12px;font-weight:600}#ch u{display:block;height:4px;border-radius:4px;background:#d3cec2;overflow:hidden}#ch u:after{content:"";display:block;height:100%;background:var(--a);width:var(--k,4%);transition:width .3s}\r
dialog{border:0;border-radius:18px;padding:0;background:var(--p);color:var(--e);width:min(560px,calc(100vw - 24px));max-height:calc(100dvh - 32px);box-shadow:0 20px 70px #0005}dialog::backdrop{background:#1d222466}dialog>div{padding:22px}dialog h2{font-size:23px;margin-bottom:6px}textarea{width:100%;height:92px;border:1px solid var(--l);border-radius:10px;padding:10px;background:#fff;font-size:13px;resize:none}\r
.fer{position:absolute;right:10px;top:10px}\r
@media(min-width:900px),(min-width:640px) and (orientation:landscape){#pan{left:12px;top:calc(70px);bottom:12px;width:348px;border-radius:16px;overflow:hidden}#haut{left:12px}#mini{right:12px;bottom:64px;width:206px}#niv{right:12px;bottom:12px;width:206px}#vue{left:calc(50% + 180px);transform:translateX(-50%);bottom:14px}#poi{display:none}}\r
@media(max-width:639px),(max-width:899px) and (orientation:portrait){#pan{left:0;right:0;bottom:0;border-radius:18px 18px 0 0;max-height:52dvh;padding-bottom:env(safe-area-inset-bottom)}#pan.bas #corps{display:none}#corps{height:36dvh}#poi{align-self:center;width:64px;height:20px;display:grid;place-items:center;flex:none}#poi:after{content:"";width:38px;height:4px;border-radius:4px;background:var(--l)}#mini{right:12px;bottom:calc(var(--bas) + 62px);width:112px;padding:6px}#niv{right:12px;bottom:calc(var(--bas) + 12px)}#niv button{padding:7px 9px;font-size:12.5px}#vue{left:12px;bottom:calc(var(--bas) + 12px)}#vue button{padding:8px 10px;font-size:13px}#ou span.s{display:none}.co{grid-template-columns:repeat(6,1fr)}.me{grid-template-columns:repeat(3,1fr)}#pan:not(.bas)~#mini{display:none}}\r
@media(max-width:420px){.co{grid-template-columns:repeat(5,1fr)}.me{grid-template-columns:repeat(2,1fr)}#haut .ic{width:40px}#ou{padding:9px 11px;gap:6px;font-size:14px}}\r
@media(max-width:899px) and (min-width:640px) and (orientation:landscape){#pan{left:calc(8px + env(safe-area-inset-left));top:58px;bottom:8px;width:290px}#haut{top:8px;left:calc(8px + env(safe-area-inset-left));right:calc(8px + env(safe-area-inset-right))}#vue{left:calc(50% + 152px);bottom:8px}#mini{display:none}#niv{right:calc(8px + env(safe-area-inset-right));bottom:8px}.tab{font-size:11px;padding:7px 1px 6px}.tab svg{width:19px;height:19px}.co{grid-template-columns:repeat(5,1fr)}}\r
@media(pointer:coarse){textarea,input{font-size:16px!important}.ch{min-height:48px}.ch input[type=range]{height:34px}.fil button{min-height:40px}}\r
@media(prefers-reduced-motion:reduce){*{transition:none!important}}\r
\r
#haut>.pill:first-child,#haut>:first-child{white-space:nowrap}\r
@media (max-width:430px){#haut .ic{width:36px}}\r
`;var Ho=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var x=new Uint8Array(g.length),y=0;y<g.length;++y){var v=g.charCodeAt(y);x[y]=v>96?v-97:v>64?v-39:v+4}for(var T=0,y=0;y<g.length;++y)x[T++]=x[y]<60?i[x[y]]:(x[y]-60)*64+x[++y];return x.buffer.slice(0,T)}function c(g,x,y,v,T,E,b){var M=g.exports.sbrk,C=v+3&-4,A=M(C*T),P=M(E.length),F=new Uint8Array(g.exports.memory.buffer);F.set(E,P);var B=x(A,v,T,P,E.length);if(B==0&&b&&b(A,C,T),y.set(F.subarray(A,A+v*T)),M(A-M(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(g){var x={object:new Worker(g),pending:0,requests:{}};return x.object.onmessage=function(y){var v=y.data;x.pending-=v.count,x.requests[v.id][v.action](v.value),delete x.requests[v.id]},x}function p(g){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([x],{type:"text/javascript"}),v=URL.createObjectURL(y),T=d.length;T<g;++T)d[T]=f(v);for(var T=g;T<d.length;++T)d[T].object.postMessage({});d.length=g,URL.revokeObjectURL(v)}function _(g,x,y,v,T){for(var E=d[0],b=1;b<d.length;++b)d[b].pending<E.pending&&(E=d[b]);return new Promise(function(M,C){var A=new Uint8Array(y),P=++u;E.pending+=g,E.requests[P]={resolve:M,reject:C},E.object.postMessage({id:P,count:g,size:x,source:A,mode:v,filter:T},[A.buffer])})}function m(g){var x=g.data;self.ready.then(function(y){if(!x.id)return self.close();try{var v=new Uint8Array(x.count*x.size);c(y,y.exports[x.mode],v,x.count,x.size,x.source,y.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(T){self.postMessage({id:x.id,count:x.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,x,y,v,T){c(r,r.exports.meshopt_decodeVertexBuffer,g,x,y,v,r.exports[l[T]])},decodeIndexBuffer:function(g,x,y,v){c(r,r.exports.meshopt_decodeIndexBuffer,g,x,y,v)},decodeIndexSequence:function(g,x,y,v){c(r,r.exports.meshopt_decodeIndexSequence,g,x,y,v)},decodeGltfBuffer:function(g,x,y,v,T,E){c(r,r.exports[h[T]],g,x,y,v,r.exports[l[E]])},decodeGltfBufferAsync:function(g,x,y,v,T){return d.length>0?_(g,x,y,h[v],l[T]):a.then(function(){var E=new Uint8Array(g*x);return c(r,r.exports[h[v]],E,g,x,y,r.exports[l[T]]),E})}}})();async function vd(){let n=Uint8Array.from(atob((window.__P||[]).join("")),r=>r.charCodeAt(0));window.__P=null;let e=new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t=new DataView(e.buffer).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=4+t;return await Ho.ready,i.lire=r=>{let[a,o]=i.bins[r];return e.subarray(s+a,s+a+o)},i.maille=r=>{let[a,o,c,l,h,d]=i.mailles[r],u=new Uint8Array(c*16),f=new Uint8Array(d*4);return Ho.decodeVertexBuffer(u,c,16,e.subarray(s+a,s+a+o)),Ho.decodeIndexBuffer(f,d,4,e.subarray(s+l,s+l+h)),{v:u.buffer,i:new Uint32Array(f.buffer)}},i}var Al=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n}),Rl=n=>window.__T&&window.__T[n]||"tex/"+n+".webp"+(window.__V||"");var Dr={k:{value:1},n:{value:0},g:{value:1},c:{value:new Ce("#fff")}},kb=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;async function _d(n,e,t){let i=n.dehors,s=new Qt,r={colorSpace:xt,wrapS:bi,wrapT:bi,generateMipmaps:!0,anisotropy:t?2:4},[a,o]=await Promise.all([e("place",r),e("cour0",r)]),c=Math.PI/180,l=(x,y,v,T)=>new Mt({side:St,uniforms:{...Dr,t:{value:x},t2:{value:x},nu:{value:0},o:{value:new N(...y)}},vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t,t2; uniform vec3 o,c; uniform float k,n,g,nu; varying vec3 p; void main(){ vec3 d=normalize(p-o); float a=${T?"atan(-d.x,d.z)":"atan(d.x,-d.z)"}, el=asin(clamp(d.y,-1.,1.)); vec2 q=vec2(clamp(.5+a/${(150*c).toFixed(5)},.002,.998),clamp((el+${(45*c).toFixed(5)})/${((45+v)*c).toFixed(5)},.003,.997));
   vec3 e=texture2D(t,q).rgb; float h=smoothstep(${((v-9)*c).toFixed(4)},${(v*c).toFixed(4)},el); e=mix(e,vec3(.36,.52,.80),h*.75); float s=dot(e,vec3(.3,.5,.2)); e=mix(vec3(s)*vec3(1.02,1.,.97),e,g)*(1.+.45*s*s);
   vec3 b=nu>.5?texture2D(t2,q).rgb*1.5:vec3(s)*mix(vec3(.55,.60,.85),vec3(.05,.07,.14),smoothstep(.02,.25,el))*.35; b=mix(b,vec3(.012,.015,.028),h); gl_FragColor=vec4(mix(e*c,b,n)*k,1.);${kb}}`}),h=l(a,[4.5,1.55,-.6],35,!1),d=l(o,[6.35,1.55,7.75],50,!0),u=i.zs,f=(x,y,v,T,E)=>{let b=new hr([[.01,u],[x*.5,u],[x,u],[x,8],[x*.9,x*.55],[x*.55,x*.9],[.01,x*1.05]].map(C=>new De(...C)),48,T,Math.PI);b.translate(y,0,v);let M=new Je(b,E);M.frustumCulled=!1,M.renderOrder=-1,M.layers.enable(1),s.add(M)};f(38,4.5,-.45,Math.PI/2,h),f(13,6.5,7.75,-Math.PI/2,d);let p=null,_=null,m="rdc",g=()=>s.userData.pret&&s.userData.pret();return s.userData={trier(){},nuit(x){x&&!_&&(_=e("place_nuit",r),_.then(y=>{h.uniforms.t2.value=y,h.uniforms.nu.value=1,g()}))},niveau(x){if(m=x,x!=="et"){d.uniforms.t.value=o,d.uniforms.o.value.set(6.35,1.55,7.75);return}p=p||e("cour1",r),p.then(y=>{m==="et"&&(d.uniforms.t.value=y,d.uniforms.o.value.set(7,i.sol2+1.6,5.9),g())})}},s}var yd=`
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

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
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

				// The retroreflective lobe returns light toward its source, so the environment is sampled along the view direction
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

			  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

				return getIBLRadiance( viewDir, bentNormal, roughness );

			#else

				return vec3( 0.0 );

			#endif

		}

		#ifdef USE_RETROREFLECTION

			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

				#ifdef ENVMAP_TYPE_PMREM

				  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

					return getIBLRetroRadiance( viewDir, bentNormal, roughness );

				#else

					return vec3( 0.0 );

				#endif

			}

		#endif

	#endif

#endif
`;var $n=10;Ve.shadowmap_pars_fragment=`uniform float uFrS;
`+Ve.shadowmap_pars_fragment.replaceAll("interleavedGradientNoise( gl_FragCoord.xy )","interleavedGradientNoise( gl_FragCoord.xy + uFrS )");var dt={uFrS:{value:0},uCj:{value:new Ce(1,.985,.96)},uCs:{value:new Ce(1,.86,.68)},uCe:{value:new Ce(1,.87,.72)},uW:{value:new Ye(1,1,0,0)},uM:{value:new Ye(1,1,1,1)},uMv:{value:new Ye(1,1,1,1)},uLm:{value:null},uRef:{value:null},uRm:{value:new je},uReG:{value:0},uReL:{value:9},uLP:{value:Array.from({length:$n},()=>new Ye)},uLC:{value:Array.from({length:$n},()=>new Ye(0,0,0,-1))}},zb=yd.replace("vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );",`vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
#ifdef CUIT
 envMapColor.rgb=vec3(0.);
#endif`).replace("reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );",`reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
#ifdef BOITE
 vec3 a_=(uBx-vWP)/reflectVec, b_=(uBn-vWP)/reflectVec, m_=max(a_,b_); float k_=max(.0,min(min(m_.x,m_.y),m_.z)); vec3 rp_=vWP+reflectVec*k_-uPr; reflectVec=normalize(mix(rp_,reflectVec,roughness*roughness*.5));
#endif`),Hb=`
uniform vec4 uW,uM,uMv; uniform vec3 uCj,uCs,uCe; uniform vec4 uLP[${$n}]; uniform vec4 uLC[${$n}];
uniform vec3 uBo,uBn,uBx,uPr,uMo; uniform float uRo,uEx,uKi; varying vec3 vWP;
vec3 cuit(vec4 t,vec4 m){ t=t*t*m; return t.x*uW.x*uCj+t.y*uW.y*uCj*uBo+t.z*uW.z*uCs*uBo+t.w*(uW.w*uCe+uEx*vec3(1.,.985,.96))*mix(vec3(1.),uBo,.45); }
vec3 lampes(vec3 n){ vec3 s=vec3(0.); for(int i=0;i<${$n};i++){ if(abs(uLC[i].w-uRo)>.5) continue; vec3 d=uLP[i].xyz-vWP; float r2=dot(d,d); float c=dot(n,d)/sqrt(r2+1e-4); s+=uLC[i].rgb*uLP[i].w*(max(c*.82+.18,0.)/(r2+.12)+.075); } return s; }
`,Cl=`
uniform float uTy,uRu; uniform vec3 uC1,uC2; uniform vec4 uPa; uniform sampler2D uTex; varying vec2 vM; float gH=0.; float gR=0.;
float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
vec2 h2(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float trait(float d,float w,float fw){ return 1.-smoothstep(w-fw,w+fw,d); }
vec3 motif(){ vec2 p=vM; vec3 c=uC1; vec2 fw2=fwidth(p); float fw=max(fw2.x,fw2.y)*.75+1e-5;
 if(uTy>18.5&&uTy<19.5){ float y=p.y+.004*n2(p*3.)-.002; float hr=uPa.y; float r0=floor(y/hr);  float ry=floor(y/hr), fy=fract(y/hr); float lb=uPa.x*(.62+.95*h1(vec2(ry,11.))); float xx=p.x+h1(vec2(ry,3.))*uPa.x+.003*n2(p*7.); vec2 i=vec2(floor(xx/lb),ry); vec2 d=vec2(min(fract(xx/lb),1.-fract(xx/lb))*lb,min(fy,1.-fy)*hr); float m=min(d.x,d.y); float loin=smoothstep(.2,.9,fw/.02); float a=n2(p*2.3+i*3.1)*.5+n2(p*vec2(9.,5.)+i)*.3+n2(p*31.)*.2; float st=n2(p*vec2(7.,95.)+i*9.); float j=trait(m,uPa.z*.5,fw*.8); float us=smoothstep(.62,.86,n2(p*vec2(5.,16.)+i*7.))*smoothstep(.05,.0,m); c=uC1*(.93+.10*h1(i+2.))*(.88+.22*a)*(.95+.08*st); c=mix(c,uC2,.34*smoothstep(.55,.9,n2(p*1.1+4.))); c=mix(c,uC2*.80,(j*.42*smoothstep(.2,.65,n2(p*2.7+8.))+us*.40)*(1.-loin*.5)); gH=((smoothstep(0.,.012,m)-1.)*.0016-us*.0030+a*.0016+(st-.5)*.0004)*(1.-loin*.7); gR=(a-.5)*.08; }
 else if(uTy>19.5&&uTy<20.5){ float w1=(n2(p*vec2(1.7,2.6))-.5)*.10+(n2(p*vec2(6.,9.)+5.)-.5)*.030; float hr=uPa.y, y=(p.y+w1)/hr; float ry=floor(y),fy=fract(y); float lb=uPa.x*(.6+.9*h1(vec2(ry,4.))); float xx=(p.x+h1(vec2(ry,8.))*2.+(n2(p*vec2(5.,3.)+2.)-.5)*.07)/lb; vec2 i=vec2(floor(xx),ry); float dy=min(fy,1.-fy)*hr, dx=min(fract(xx),1.-fract(xx))*lb; float ouv=smoothstep(.30,.62,n2(vec2(p.x*2.6+ry*5.3,ry*3.7))); float kx=step(.35,h1(i+6.)); float e1=mix(.0035,.013,ouv)*(.6+.8*n2(p*13.)); float jy=1.-smoothstep(e1*.35,e1+fw,dy); float jx=(1.-smoothstep(.003,.012+fw,dx))*kx*.8; float j=max(jy,jx); float gr=n2(p*8.)*.45+n2(p*21.)*.35+n2(p*55.)*.2; float ta=smoothstep(.60,.78,n2(p*vec2(9.,26.)+i*3.))*.8; c=uC1*(.86+.18*gr)*(.90+.14*h1(i)); c=mix(c,c*vec3(1.03,.99,.91),h1(i+3.)); c=mix(c,uC2*.86,j*.36); c*=1.-.10*ta; gH=(-j*.0090+gr*.0075-ta*.0050)*(1.-smoothstep(.006,.03,fw)*.6); gR=(gr-.5)*.08; }
 else if(uTy<.5){ gH=(n2(p*140.)+n2(p*310.)*.6)*.00016*(1.-smoothstep(.002,.009,fw)); }
 else if(uTy<1.5){ float k=smoothstep(uPa.x-fw,uPa.x+fw,p.y); c=mix(uC2,uC1,k); }
 else if(uTy<2.5){ float u=p.x/uPa.x, d=abs(fract(u*.5)*2.-1.); float w=fw/uPa.x*2.; c=mix(uC1,uC2,mix(smoothstep(.5-w,.5+w,d),.5,smoothstep(.4,1.2,w))); }
 else if(uTy<3.5){ float m=texture2D(uTex,p/uPa.x).r; c=mix(uC1,uC2,m); }
 else if(uTy<4.5){ vec2 q=uPa.y>.5?vec2(p.x/4.46,p.y/2.5):vec2(.2385+fract(p.x/uPa.x)*.3594,p.y/2.5); vec3 b=textureGrad(uTex,q,dFdx(p)/vec2(4.46,2.5),dFdy(p)/vec2(4.46,2.5)).rgb; c=pow(b,vec3(2.2))*uC1*1.12; }
 else if(uTy<5.5){ float u=p.x/uPa.x, i=floor(u), f=fract(u); float g=texture2D(uTex,vec2(p.x*.9+h1(vec2(i,3.))*7.,p.y*.9+h1(vec2(i,9.))*5.)).r; vec3 b=mix(uC2,uC1,clamp((g-.5)*1.6+.5+(h1(vec2(i,1.))-.5)*.25,0.,1.)); float w=fw/uPa.x; float e=smoothstep(.60-w,.66+w,f); float bi=smoothstep(.0,.05+w,f)*(1.-smoothstep(.60,.665,f)*.5); float loin=smoothstep(.35,1.,w); c=mix(b*mix(.72,1.,bi),vec3(.028,.024,.02),e); c=mix(c,b*.62,loin); gR=e*.4; }
 else if(uTy<6.5||uTy>12.5&&uTy<13.2){ vec2 s=uPa.xy; vec2 q=p/s; q.x+=uPa.w*mod(floor(q.y),2.); vec2 i=floor(q),f=fract(q); vec2 d=min(f,1.-f)*s; float m=min(d.x,d.y); float j=trait(m,uPa.z*.5,fw*.7); float loin=smoothstep(.25,.8,fw/min(s.x,s.y)); float r=h1(i);
   if(uTy>12.5){ vec3 t=uC1*mix(.70,1.24,r); t=mix(t,t*vec3(1.05,1.02,.93),h1(i+7.)); t*=mix(.84,1.,smoothstep(0.,.022,m)); float w=n2(p*38.+r*17.); t*=.93+.14*w; vec2 tl=h2(i+3.)-.5; gH=(dot(f-.5,tl)*.0052+w*.0011-(1.-smoothstep(0.,.010,m))*.0012)*(1.-loin); gR=-.20+.16*h1(i+5.); c=mix(t,uC2,j*(1.-loin*.6)); }
   else { float w=n2(p*7.+r*9.)*.6+n2(p*31.)*.4; c=mix(uC1*(.95+.05*r)*(.95+.10*w),uC2,j*(1.-loin*.75)); gR+=(w-.5)*.14; gH=-(1.-smoothstep(0.,uPa.z,m))*.0009*(1.-loin); gR=j*.4; } }
 else if(uTy<7.5){ float a=uPa.y, ca=cos(a), sa=sin(a); vec2 q=mat2(ca,-sa,sa,ca)*p/uPa.x; float g=texture2D(uTex,q).r; float t=clamp((g-.5)*1.95+.5,0.,1.); c=mix(uC2,uC1,t); c*=.52+.48*smoothstep(.0,.30,t); gH=t*.00055; gR=(.5-t)*.20+(n2(p*1.7)-.5)*.10; }
 else if(uTy<8.5){ vec2 q=p/uPa.x, i=floor(q), f=fract(q); float k=mod(i.x+i.y,2.); vec2 d=min(f,1.-f)*uPa.x; float m=min(d.x,d.y); float w=n2(p*5.)*.5+n2(p*17.+4.)*.3+n2(p*60.)*.2; c=mix(uC1,uC2,k)*(.88+.22*w)*(.96+.06*h1(i)); float loin=smoothstep(.25,.9,fw/uPa.x); c=mix(c,mix(uC1,uC2,.5)*.6,trait(m,uPa.z*.5,fw*.7)*.6*(1.-loin)); }
 else if(uTy<9.5){ vec2 r=vec2(1.,1.7320508), q=p/uPa.x; vec2 h=r*.5, a=mod(q,r)-h, b=mod(q-h,r)-h; vec2 g=dot(a,a)<dot(b,b)?a:b; vec2 i=q-g; vec2 ag=abs(g); float m=(.5-max(dot(ag,normalize(r)),ag.x))*uPa.x; float k=h1(floor(i*8.+.5)); float w=n2(p*22.+k*9.); vec3 t=uC1*mix(.74,1.22,k); t=mix(t,t*vec3(1.08,.94,.84),h1(floor(i*8.+.5)+5.)); t*=.88+.22*w; float loin=smoothstep(.2,.8,fw/uPa.x); c=mix(t,uC2,trait(m,uPa.z*.5,fw*.7)*(1.-loin*.7)); gH=(smoothstep(0.,.008,m)*.0008+w*.0004)*(1.-loin); }
 else if(uTy<10.5){ c=uC1*(.97+.05*n2(p*3.)); for(int l=0;l<3;l++){ float s=uPa.x*(l==0?1.:l==1?.55:.27); vec2 q=p/s+float(l)*17.3, i=floor(q), f=fract(q); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)), o=h2(i+g+float(l)*31.); vec2 d=g+o*.8+.1-f; float an=h1(i+g+2.)*6.28; d=mat2(cos(an),-sin(an),sin(an),cos(an))*d; d.x*=1.+h1(i+g+5.)*.9; float rr=.10+.24*h1(i+g+9.); float dd=max(abs(d.x)+abs(d.y)*.45,abs(d.y)+abs(d.x)*.35); float k=1.-smoothstep(rr-fw/s,rr+fw/s,dd); float z=h1(i+g+13.); vec3 t=z<.35?uC2:z<.55?vec3(.25,.28,.24):z<.78?vec3(.62,.56,.47):vec3(.90,.88,.84); c=mix(c,t,k*step(.28,h1(i+g+21.))*(1.-smoothstep(.5,1.4,fw/s))); } } }
 else if(uTy<11.5){ float g=texture2D(uTex,p/uPa.x).r; float w=n2(p*.8)*.6+n2(p*2.3)*.4; c=mix(uC2,uC1,clamp((g-.5)*1.3+w*.7+.15,0.,1.)); gR=(w-.5)*.22+(.5-g)*.12; }
 else if(uTy<13.5){ float g=texture2D(uTex,p/uPa.x).r; c=mix(uC2,uC1,clamp(g*1.15-.05,0.,1.)); gH=g*.0035; }
 else if(uTy<14.5){ vec3 g=texture2D(uTex,p/uPa.x).rgb; float w=n2(p*3.1)*.6+n2(p*7.7)*.4; float st=n2(floor(p*vec2(5.,11.))+3.); c=mix(uC2,uC1,smoothstep(-.12,.92,g.r+(w-.5)*.25)); c*=mix(vec3(1.),vec3(1.05,1.,.90),st*.8); c=mix(uC2*vec3(.86,.85,.84),c,smoothstep(.10,.34,g.g)); c*=mix(.34,1.04,smoothstep(.10,.80,g.b)); gH=g.g*.042; gR=(.5-g.r)*.1; }
 else if(uTy<15.5||uTy>16.5&&uTy<17.5){ float a=n2(p*1.1+3.)*.5+n2(p*2.7)*.3+n2(p*6.3+9.)*.2; float b=n2(p*vec2(9.,22.)+a*3.)*.6+n2(p*vec2(31.,17.))*.4; vec3 t=uC1; if(uTy>16.5){ vec2 q=vec2((p.x-uPa.z)/uPa.x,p.y); float hr=uPa.x; float d=q.y<uPa.y-hr?abs(p.x-uPa.z)-hr:length(vec2(p.x-uPa.z,p.y-(uPa.y-hr)))-hr; t=mix(uC2,uC1,smoothstep(-.012,.012,d+(b-.5)*.012)); } c=t*(.80+.34*a+.10*(b-.5)); c=mix(c,vec3(dot(c,vec3(.33)))*1.25,.10*smoothstep(.45,.75,a)); gH=(a*.0022+b*.0007)*(1.-smoothstep(.004,.02,fw)); gR=(b-.5)*.08; }
 else if(uTy<16.75){ vec2 q=vec2((p.x-uPa.z)/uPa.x+.5,p.y/uPa.y); vec4 t=texture2D(uTex,q); float in_=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.); float w=n2(p*5.)*.5+n2(p*23.)*.5; c=mix(uC1,pow(t.rgb/max(t.a,.02),vec3(2.2))*(.86+.24*w),t.a*in_*.94); }
 else { vec2 s=uPa.xy; vec2 q=p/s; q.x+=.5*mod(floor(q.y),2.)+.13*h1(vec2(floor(q.y),3.)); vec2 i=floor(q),f=fract(q); vec2 d=min(f,1.-f)*s; float m=min(d.x,d.y); float loin=smoothstep(.25,.8,fw/min(s.x,s.y)); float r=h1(i); vec2 o=p+h2(i)*7.; float v=n2(o*vec2(2.2,9.))*.5+n2(o*vec2(5.,23.))*.3+n2(o*31.)*.2; float tr=smoothstep(.72,.80,n2(o*vec2(26.,60.)))*smoothstep(.4,.7,n2(o*4.)); c=mix(uC2,uC1,clamp(.25+v*.95+(r-.5)*.30,0.,1.))*(1.-tr*.22*(1.-loin)); float j=trait(m,uPa.z*.5,fw*.7); c=mix(c,uC2*.80,j*(1.-loin*.7)); gH=-(1.-smoothstep(0.,uPa.z*1.4,m))*.0010*(1.-loin)-tr*.0006; gR=(v-.5)*.16+j*.3; }
 return c; }
`,Pl=`
#include <normal_fragment_maps>
{ vec2 dH=vec2(dFdx(gH),dFdy(gH)); vec3 sx=dFdx(vViewPosition)*-1., sy=dFdy(vViewPosition)*-1.; vec3 R1=cross(sy,normal), R2=cross(normal,sx); float dt=dot(sx,R1)*faceDirection; vec3 gr=sign(dt)*(dH.x*R1+dH.y*R2); normal=normalize(abs(dt)*normal-gr); }
`,Gb=`
#include <lights_fragment_maps>
{ vec3 nM=normalize((vec4(normal,0.)*viewMatrix).xyz);
#ifdef COQUE
 irradiance+=PI*cuit(texture2D(uLm,vLm),uM)*uOc;
#ifdef REFL
 if(uReG>.5&&uReK>.01){ vec4 rc=uRm*vec4(vWP+vec3(nM.x,0.,nM.z)*.35,1.); vec2 ru=rc.xy/rc.w; float ro=material.roughness; float lo=max(0.,ro*uReL*.62-.35); float e_=exp2(lo-uReL)*.9; vec3 rr=textureLod(uRef,ru,lo).rgb*2.+textureLod(uRef,ru+vec2(0.,e_),lo).rgb+textureLod(uRef,ru-vec2(0.,e_),lo).rgb+textureLod(uRef,ru+vec2(e_,0.),lo).rgb+textureLod(uRef,ru-vec2(e_,0.),lo).rgb; vec2 b_=smoothstep(vec2(0.),vec2(.06),ru)*smoothstep(vec2(0.),vec2(.06),1.-ru); radiance=mix(radiance,min(rr/6.,vec3(30.)),uReK*b_.x*b_.y); }
#endif
#endif
#ifdef EQUIP
 irradiance+=PI*cuit(vLum,uMv)*uOc; if(metalness>.3){ radiance=mix(vec3(dot(radiance,vec3(.3,.5,.2))),radiance,.35); if(uMo.g>1e-6) radiance=min(radiance,vec3(dot(uMo,vec3(.33)))*mix(.36,1.25,step(.02,uW.w))); }
#endif
#ifdef MEUBLE

#ifdef USE_ENVMAP
 iblIrradiance=mix(iblIrradiance,PI*uMo*envMapIntensity,.45*step(1e-6,uMo.g)); if(metalness<.5&&uMo.g>1e-6) radiance=min(radiance,uMo*mix(26.,3.2,smoothstep(.12,.42,material.roughness)));
#endif
 iblIrradiance=mix(vec3(dot(iblIrradiance,vec3(.32,.5,.18))),iblIrradiance,.42); if(metalness>.3){ radiance=mix(vec3(dot(radiance,vec3(.3,.5,.2))),radiance,.35); if(uMo.g>1e-6) radiance=min(radiance,vec3(dot(uMo,vec3(.33)))*mix(.36,1.25,step(.02,uW.w))); } iblIrradiance*=mix(.10,1.,vAo)*uKi; radiance*=vAo; irradiance+=PI*lampes(nM)*mix(.45,1.,vAo);
#else
 irradiance+=PI*lampes(nM);
#endif
}`;function Dl(){return{uBo:{value:new Ce(1,1,1)},uBn:{value:new N},uBx:{value:new N},uPr:{value:new N},uRo:{value:0},uEx:{value:0},uKi:{value:1},uMo:{value:new Ce(0,0,0)}}}function Il(n,e,t,i,s,r,a={}){n.defines={...n.defines||{},STANDARD:"",...t},n.userData.u=a;let o=Object.keys(t).join()+(r.cle||"");return n.onBeforeCompile=c=>{Object.assign(c.uniforms,dt,e,a),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`+i).replace("#include <project_vertex>",`#include <project_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;`+s);let l=c.fragmentShader.replace("#include <envmap_physical_pars_fragment>",Hb+zb).replace("#include <lights_fragment_maps>",Gb);c.fragmentShader=r(l)},n.customProgramCacheKey=()=>o,n}var Go=new Ii(new Uint8Array([128,128,128,255]),1,1);Go.needsUpdate=!0;function Ll(n,{rough:e=.9,refl:t=0}={}){let i={uTy:{value:0},uC1:{value:new Ce("#EDECE8")},uC2:{value:new Ce("#fff")},uPa:{value:new Ye},uTex:{value:Go},uOc:{value:1},uSel:{value:0},uRu:{value:e},uReK:{value:t}},s=new Wi({roughness:e,metalness:0,envMapIntensity:1}),r=a=>a.replace("#include <common>",`#include <common>
uniform sampler2D uLm; uniform float uOc,uSel; varying vec2 vLm;
#ifdef REFL
uniform sampler2D uRef; uniform mat4 uRm; uniform float uReG,uReL,uReK;
#endif
`+Cl).replace("#include <map_fragment>","diffuseColor.rgb=motif();").replace("#include <normal_fragment_maps>",Pl).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(uRu+gR,.05,1.);").replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.10,.17,.80)*max(1.,dot(gl_FragColor.rgb,vec3(.4))*2.),uSel);`);return r.cle="c1",Il(s,n,{COQUE:"",CUIT:"",BOITE:"",...t?{REFL:""}:{}},"attribute vec2 lm; varying vec2 vLm; varying vec2 vM;","vLm=lm; vM=uv;",r,i)}function Md(n,e,t=0,i=null){let s=new Wi(e),r=a=>a.replace("#include <common>",`#include <common>
varying vec4 vLum; varying vec3 vNE; uniform float uOc,uGn; uniform vec3 uC3; uniform sampler2D uTx; float gH=0.; float gG=.5; float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float hv(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }`).replace("#include <map_fragment>","{ vec3 an=abs(vNE); vec2 q=an.y>.6?vec2(vWP.z,vWP.x):vec2(vWP.x+vWP.z,vWP.y); if(uGn>2.5){ vec2 w=vec2(q.x,q.y); if(uGn<3.5) w=vec2(vWP.x,an.y>.6?vWP.z:vWP.y); else if(uGn>4.5) w=vec2(vWP.z,an.y>.6?vWP.x:vWP.y); else { float sg=vWP.z<3.675?1.:-1.; vec2 zy=an.x>.6?vec2(vWP.z,vWP.y):vec2(vWP.z,vWP.y); w=vec2(zy.x*.66*sg+zy.y*.75,an.x>.6?(-zy.x*.75*sg+zy.y*.66):vWP.x); } float f1=hv(w*vec2(3.,9.))*.5+hv(w*vec2(11.,31.))*.3+hv(w*70.)*.2; float fe=smoothstep(.66,.86,hv(w*vec2(5.,7.)+3.)); diffuseColor.rgb*=(.91+.13*f1)*(1.-.10*fe); gH=f1*.0034-fe*.0022; float fw=max(fwidth(w.x),fwidth(w.y)); float fi=0.; for(int k=0;k<2;k++){ float H=k==0?.083:.057, r=floor(w.y/H+float(k)*.37), yc=(r+.5-float(k)*.37)*H; float yy=yc+H*.32*(hv(vec2(w.x*1.7+r*7.1,r*3.3+float(k)*9.))-.5)*2.+.0022*(hv(vec2(w.x*28.,r))-.5); float pr=smoothstep(.60,.74,hv(vec2(w.x*(k==0?.75:1.3)+r*5.7,r*2.1+float(k)*4.))); float e=(k==0?.0030:.0016)*pr; fi=max(fi,(1.-smoothstep(e*.4,e+fw*.8,abs(w.y-yy)))*pr*min(1.,e/(fw*.7+1e-5)+.15)); } diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.11,.09,.075),fi*.85); gH-=fi*.004; } else if(uGn>.5&&uGn<1.5){ float g=clamp((texture2D(uTx,q*.9+floor(q.x*7.)*.37).r-.5)*1.62+.5,0.,1.); diffuseColor.rgb=mix(uC3,diffuseColor.rgb,g); gG=g; gH=g*.0003; } else if(uGn>1.5&&uGn<2.5){ if(an.y>.6) q=vWP.xz; vec3 b=diffuseColor.rgb; float fw=max(fwidth(q.x),fwidth(q.y)); for(int l=0;l<3;l++){ float s=l==0?.030:l==1?.017:.009; vec2 p=q/s+float(l)*17.3,i=floor(p),f=fract(p); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 k=i+vec2(float(x),float(y)); vec2 d=vec2(float(x),float(y))+vec2(hh(k+1.),hh(k+2.))*.8+.1-f; float an2=hh(k+3.)*6.28; d=mat2(cos(an2),-sin(an2),sin(an2),cos(an2))*d; float rr=.08+.22*hh(k+4.); float dd=max(abs(d.x)+abs(d.y)*.45,abs(d.y)+abs(d.x)*.35); float z=hh(k+5.); vec3 t=z<.38?uC3:z<.62?vec3(.21,.25,.16):z<.8?vec3(.50,.36,.22):vec3(.80,.74,.62); b=mix(b,t,(1.-smoothstep(rr-fw/s,rr+fw/s,dd))*step(.42,hh(k+6.))*(1.-smoothstep(.5,1.4,fw/s))); } } diffuseColor.rgb=b; } }").replace("#include <normal_fragment_maps>",Pl).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(roughness+(.5-gG)*.22,.04,1.);");return r.cle="e2",Il(s,n,{EQUIP:"",CUIT:"",BOITE:""},"attribute vec4 lum; varying vec4 vLum; varying vec3 vNE;","vLum=lum; vNE=normal;",r,{uOc:{value:1},uGn:{value:t},uC3:{value:new Ce(e.c3||"#5a3b24")},uTx:{value:i||Go}})}function fi(n,e,{tex:t=null,ech:i=1,c2:s=null,genre:r=0,rel:a=0}={}){let o={uTx:{value:t||Go},uEc:{value:i},uCb:{value:new Ce(s||e.color||"#fff")},uGe:{value:r},uRel:{value:a},uPt:{value:new Ye(0,0,1,1)}},c=new Wi(e),l=h=>h.replace("#include <common>",`#include <common>
uniform sampler2D uTx; uniform float uEc,uGe,uRel; uniform vec3 uCb; uniform vec4 uPt; varying float vAo; varying vec2 vM; float gH=0.; float gG=.5;`).replace("#include <map_fragment>","{ if(uGe>.5&&uGe<1.5){ float g=texture2D(uTx,vM*uEc).r; float g2=texture2D(uTx,vM.yx*uEc*.21+.37).r,g3=texture2D(uTx,vM*uEc*.055+.11).r; float bc=step(.004,uRel); diffuseColor.rgb*=mix((.72+.56*g)*(.86+.28*g2)*(.95+.10*g3),.80+.42*g,bc); gH=g*uRel+(g2-.5)*uRel*.35*(1.-bc); } else if(uGe>1.5&&uGe<2.5){ float g=clamp((texture2D(uTx,vM*uEc).r-.5)*1.62+.5,0.,1.); diffuseColor.rgb=mix(uCb,diffuseColor.rgb,g); gG=g; gH=g*uRel; } else if(uGe>3.5){ vec4 t=texture2D(uTx,vM*uEc); diffuseColor.rgb*=t.rgb/max(t.a,.12)*mix(.78,1.,t.a); diffuseColor.a=mix(1.,t.a,clamp(1.6-length(fwidth(vM))*uEc*1.6,0.,1.)); } else if(uGe>2.5){ vec2 q=(vWP.xz-uPt.xy); vec4 t=texture2D(uTx,vM); diffuseColor.rgb=t.rgb; } }").replace("#include <normal_fragment_maps>",Pl).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(roughness+(.5-gG)*.26,.04,1.);").replace("#include <opaque_fragment>",`if(uGe>.5&&uGe<1.5){ float nv=1.-abs(dot(normal,normalize(vViewPosition))); outgoingLight+=diffuseColor.rgb*irradianceMoy*.34*nv*nv*nv*vAo; }
#include <opaque_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 vec3 irradianceMoy=reflectedLight.indirectDiffuse/max(diffuseColor.rgb,vec3(.02));`);return l.cle="m1",Il(c,n,{MEUBLE:""},"attribute float ao; varying float vAo; varying vec2 vM;","vAo=ao; vM=uv;",l,o)}var Vb="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",Fl="float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }",Nl="uniform highp sampler2D tD; uniform mat4 uPi,uP; vec3 pv(vec2 q){ float d=texture2D(tD,q).r; vec4 p=uPi*vec4(vec3(q,d)*2.-1.,1.); return p.xyz/p.w; }",Ns=(n,e)=>new Mt({vertexShader:Vb,fragmentShader:n,uniforms:e,depthTest:!1,depthWrite:!1,blending:mn,toneMapped:!1}),Vo=class{constructor(e){this.M=e,this.r=e.r;let t=i=>({value:i});this.cam=new Li(-1,1,1,-1,0,1),this.q=new Je(new hi(2,2)),this.q.frustumCulled=!1,this.s=new Pi,this.s.add(this.q),this.n=0,this.fl=this.r.extensions.has("EXT_color_buffer_float"),this.niv=e.mobile?2:3,this.em=e.mobile?.74:1,this.jeux={},this.actif="",this.tenu=0,this.t=[],this.mAO=Ns(`${Fl}${Nl} varying vec2 u; uniform vec2 px; uniform float fr,ra; void main(){ vec3 p=pv(u); if(-p.z>40.){ gl_FragColor=vec4(1.); return; } vec3 a=pv(u+vec2(px.x,0.))-p,b=p-pv(u-vec2(px.x,0.)),c=pv(u+vec2(0.,px.y))-p,d=p-pv(u-vec2(0.,px.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d)); vec3 V=normalize(-p); float rn=ign(gl_FragCoord.xy+5.588*fr), rs=fract(rn*7.13+fr*.618); float rayon=clamp(ra*uP[1][1]*.5/-p.z,px.y*3.,.34); float oc=0.;
   for(int i=0;i<3;i++){ float an=(float(i)+rn)*1.0471976; vec2 di=vec2(cos(an)*px.x/px.y,sin(an)); for(int s=0;s<2;s++){ float h=0.; vec2 e=s==0?di:-di; for(int k=0;k<4;k++){ float t=(float(k)+.35+rs*.65)*.25; vec3 q=pv(u+e*rayon*t*t)-p; float l=length(q)+1e-4; float ho=dot(q,n)/l; h=max(h,(ho-.07)*smoothstep(1.,.25,l/ra)); } oc+=max(h,0.); } }
   gl_FragColor=vec4(clamp(1.-oc/6.*1.25,0.,1.)); }`,{tD:t(null),uPi:t(new je),uP:t(new je),px:t(new De),fr:t(0),ra:t(.55)}),this.mVo=Ns(`${Fl}${Nl} varying vec2 u; uniform highp sampler2DShadow tS; uniform mat4 uSm,uCw; uniform vec3 uSd,uSc; uniform float fr; void main(){ vec3 p=pv(u); float L=min(length(p),9.5); vec3 o=uCw[3].xyz, d=normalize((uCw*vec4(p,0.)).xyz); float pas=L/22., t=pas*ign(gl_FragCoord.xy+5.588*fr), s=0.; for(int i=0;i<22;i++){ vec3 w=o+d*t; if((w.x>0.&&w.x<8.95&&w.y<2.5||w.x>21.6&&w.x<28.95&&w.y<3.5)&&w.z>0.&&w.z<7.35&&w.y>0.){ vec4 c=uSm*vec4(w,1.); c.xyz/=c.w; if(all(greaterThan(c.xy,vec2(0.)))&&all(lessThan(c.xy,vec2(1.)))) s+=texture(tS,vec3(c.xy,c.z-.0006)); } t+=pas; } float mu=dot(d,uSd); float g=.62, ph=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.30+.16; gl_FragColor=vec4(uSc*s*pas*ph,1.); }`,{tD:t(null),uPi:t(new je),uP:t(new je),tS:t(null),uSm:t(new je),uCw:t(new je),uSd:t(new N),uSc:t(new Ce),fr:t(0)}),this.mCo=Ns(`${Nl} varying vec2 u; uniform sampler2D tC,tA,tV,tH; uniform vec2 pa; uniform float kA,kV,kN; float lz(vec2 q){ vec4 p=uPi*vec4(0.,0.,texture2D(tD,q).r*2.-1.,1.); return -p.z/p.w; } void main(){ vec3 c=texture2D(tC,u).rgb; c=min(c,vec3(60.)); float z=lz(u); float a=0.,w=0.; vec3 f=vec3(0.); for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++){ vec2 q=u+vec2(float(i),float(j))*pa; float k=exp(-abs(lz(q)-z)*22./max(z,.3))*(1.-.12*float(i*i+j*j)*.5)+1e-4; a+=texture2D(tA,q).r*k; f+=texture2D(tV,q).rgb*k; w+=k; } a/=w; f/=w; c*=mix(vec3(1.),mix(vec3(a),vec3(1.),c/(max(c.r,max(c.g,c.b))+1e-4)*(1.-a)*.35),kA); c+=f*kV; gl_FragColor=vec4(kN<1.?mix(texture2D(tH,u).rgb,c,kN):c,1.); }`,{tD:t(null),uPi:t(new je),uP:t(new je),tC:t(null),tA:t(null),tV:t(null),tH:t(null),pa:t(new De),kA:t(.62),kV:t(0),kN:t(1)}),this.mDn=Ns("varying vec2 u; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture2D(t,u).rgb*4.; c+=texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u-vec2(px.x,-px.y)).rgb; gl_FragColor=vec4(min(c/8.,vec3(40.)),1.); }",{t:t(null),px:t(new De)}),this.mUp=Ns("varying vec2 u; uniform sampler2D t,b; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=0;i<8;i++){ float a=float(i)*.7854; c+=texture2D(t,u+vec2(cos(a),sin(a))*px*1.4).rgb; } gl_FragColor=vec4(mix(texture2D(b,u).rgb,c/8.,.62),1.); }",{t:t(null),b:t(null),px:t(new De)}),this.mFi=Ns(`${Fl} varying vec2 u; uniform sampler2D t,b; uniform float ex,kB,kG,tps,sh; uniform vec2 re;
   // courbe filmique : \xE9paule douce pour les hautes lumi\xE8res, pied l\xE9g\xE8rement creus\xE9, teintes des peintures pr\xE9serv\xE9es
   vec3 filmique(vec3 c){ float l=dot(c,vec3(.2126,.7152,.0722)); float k=(l+.020)/(l+.030); c*=k; c=mix(vec3(l*k),c,1.06); float p=max(c.r,max(c.g,c.b)); const float s=.66; if(p<s) return c; float d=1.-s; float n=1.-d*d/(p+d-s); c*=n/p; float g=1.-1./(.13*(p-n)+1.); return mix(c,vec3(n),g); }
   void main(){ vec3 c=texture2D(t,u).rgb; if(sh>0.){ vec2 q=1./re; vec3 a=texture2D(t,u+vec2(q.x,0.)).rgb,b1=texture2D(t,u-vec2(q.x,0.)).rgb,d1=texture2D(t,u+vec2(0.,q.y)).rgb,e1=texture2D(t,u-vec2(0.,q.y)).rgb; vec3 mn=min(c,min(min(a,b1),min(d1,e1))),mx=max(c,max(max(a,b1),max(d1,e1))); c=clamp(c+(c-(a+b1+d1+e1)*.25)*sh,mn,mx); } c=mix(c,texture2D(b,u).rgb,kB)*ex; vec2 v=(u-.5)*vec2(min(re.x/re.y,1.5),1.); c*=1.-kG*smoothstep(.25,1.1,dot(v,v)*1.7); c=filmique(c); c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(ign(gl_FragCoord.xy+tps)-.5)/255.*1.6; gl_FragColor=vec4(c,1.); }`,{t:t(null),b:t(null),ex:t(1),kB:t(.045),kG:t(.1),tps:t(0),sh:t(0),re:t(new De(1,1))}),this.vc=new Nt,this.vc.matrixAutoUpdate=!1,this.vide=new Ii(new Uint8Array([255,255,255,255]),1,1),this.vide.needsUpdate=!0,this.noir=new Ii(new Uint8Array([0,0,0,255]),1,1),this.noir.needsUpdate=!0,this.fru=new $i,this.mir=new Map}rt(e,t,i={}){return new Dt(Math.max(2,Math.round(e)),Math.max(2,Math.round(t)),{type:Ut,depthBuffer:!1,minFilter:vt,magFilter:vt,...i})}taille(e){let t=this.r.getDrawingBufferSize(new De);if(this.W!==t.x||this.H!==t.y||this.emJ!==this.em){for(let s of Object.values(this.jeux)){for(let r of["rS","rA","rV","a0","a1","rF"])s[r].dispose();s.bl.forEach(r=>r.forEach(a=>a.dispose()))}this.jeux={},this.actif="",this.W=t.x,this.H=t.y,this.emJ=this.em}let i=e?"m":"f";if(this.actif!==i){if(!this.jeux[i]){let s=e?this.em:1,r=Math.round(t.x*s),a=Math.round(t.y*s),o=e||this.M.mobile,c=new Vi(r,a,_i),l=e?{}:{type:this.fl&&!o?ai:Ut,minFilter:Tt,magFilter:Tt},h={w:r,h:a,rS:this.rt(r,a,{depthBuffer:!0,samples:this.M.mobile&&!e?0:4,depthTexture:c}),rA:this.rt(r/2,a/2,{type:ti}),rV:this.rt(r/2,a/2),a0:this.rt(r,a,l),a1:this.rt(r,a,l),rF:this.rt(r*.5,a*.5,{depthBuffer:!0,generateMipmaps:!0,minFilter:ui,samples:0}),bl:[]},d=r,u=a;for(let f=0;f<6&&Math.min(d,u)>12;f++)d/=2,u/=2,h.bl.push([this.rt(d,u),this.rt(d,u)]);this.jeux[i]=h}Object.assign(this,this.jeux[i]),this.actif=i,this.n=0}}passe(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.s,this.cam)}miroir(e,t,i,s,r,a){let o=this.vc,c=new N().setFromMatrixPosition(e.matrixWorld);if(c.clone().sub(t).dot(i)<=.005)return!1;let h=b=>b.sub(i.clone().multiplyScalar(2*b.clone().sub(t).dot(i))),d=e.getWorldDirection(new N),u=new N(0,1,0).transformDirection(e.matrixWorld),f=h(c.clone()),p=h(c.clone().add(d));o.position.copy(f),o.up.copy(u.reflect(i)),o.matrixWorldAutoUpdate=!1,o.updateMatrix(),o.matrixWorld.copy(o.matrix),o.lookAt(p),o.updateMatrix(),o.matrixWorld.copy(o.matrix),o.matrixWorldInverse.copy(o.matrixWorld).invert(),o.projectionMatrix.copy(e.projectionMatrix);let _=new je().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),m=new Ft().setFromNormalAndCoplanarPoint(i,t).applyMatrix4(o.matrixWorldInverse),g=new Ye(m.normal.x,m.normal.y,m.normal.z,m.constant),x=o.projectionMatrix,y=x.elements,v=new Ye((Math.sign(g.x)+y[8])/y[0],(Math.sign(g.y)+y[9])/y[5],-1,(1+y[10])/y[14]);g.multiplyScalar(2/g.dot(v)),y[2]=g.x,y[6]=g.y,y[10]=g.z+1-.004,y[14]=g.w,o.projectionMatrixInverse.copy(x).invert(),o.matrixWorldAutoUpdate=!1;let T=dt.uReG.value;dt.uReG.value=0,r&&r();let E=this.r.shadowMap.needsUpdate;return this.r.setRenderTarget(s),this.r.clear(),this.r.render(this.M.s,o),E&&(this.r.shadowMap.needsUpdate=!1),a&&a(),dt.uReG.value=T,_}miroirs(){let e=[],t=this.M.cam;this.fru.setFromProjectionMatrix(new je().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let i=new N().setFromMatrixPosition(t.matrixWorld),s=[...this.M.items.values()].map(o=>o.miroir).filter(Boolean);this.M.miroirSdb&&s.push(this.M.miroirSdb);for(let o of s){let c=o.material.uniforms;if(!c||!c.tM)continue;o.geometry.boundingSphere||o.geometry.computeBoundingSphere();let l=o.geometry.boundingSphere.clone().applyMatrix4(o.matrixWorld),h=(o.userData.n||new N(0,0,1)).clone().transformDirection(o.matrixWorld),d=l.center.distanceTo(i);if(!this.fru.intersectsSphere(l)||i.clone().sub(l.center).dot(h)<.02||d>9)continue;let u=this.M.pieceDe(i.x,i.z),f=this.M.pieceDe(l.center.x+h.x*.1,l.center.z+h.z*.1);e.push([d+(u===f?0:20),o,h])}e.sort((o,c)=>o[0]-c[0]);let r=this.niv>=3||this.n>0?2:1,a=new Set;for(let[,o,c]of e.slice(0,r)){let l=new N;o.geometry.boundingBox||o.geometry.computeBoundingBox();let h=o.geometry.boundingBox,d=o.userData.n||new N(0,0,1);l.set(d.x>0?h.max.x:d.x<0?h.min.x:(h.min.x+h.max.x)/2,(h.min.y+h.max.y)/2,d.z>0?h.max.z:d.z<0?h.min.z:(h.min.z+h.max.z)/2).applyMatrix4(o.matrixWorld);let u=o.uuid+this.actif,f=this.mir.get(u),p=Math.round(this.w*(this.niv>=2?.6:.4)),_=Math.round(this.h*(this.niv>=2?.6:.4));(!f||f.width!==p||f.height!==_)&&(f&&f.dispose(),f=this.rt(p,_,{depthBuffer:!0,samples:this.niv>=2?4:0}),this.mir.set(u,f));let m=this.miroir(t,l,c,f,()=>{o.visible=!1},()=>{o.visible=!0});m&&(o.material.uniforms.tM.value=f.texture,o.material.uniforms.uMm.value.copy(m),o.material.uniforms.k.value=1,a.add(o))}for(let o of s)!a.has(o)&&o.material.uniforms&&o.material.uniforms.k&&(o.material.uniforms.k.value=0)}image(e,t,i=null,s=t){let{M:r,r:a}=this,o=t&&this.em<1&&!this.net;this.taille(o),s&&(this.n=0);let c=this.n,l=r.cam,h=c>0||!t||this.fin,d=r.vue==="visite",u=r.mode==="soleil",f=(A,P)=>{let F=1,B=0;for(;A>0;)F/=P,B+=F*(A%P),A=Math.floor(A/P);return B},p=l.projectionMatrix.elements,_=p[8],m=p[9];if(c>0&&(p[8]+=(f(c,2)-.5)*2/this.w,p[9]+=(f(c,3)-.5)*2/this.h),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),u&&h&&this.niv>=2&&d){let A=c*2.39996,P=Math.sqrt(c%24/24)*.17;r.sol.position.copy(r.solP).add(new N(-Math.sin(A)*P*.2,Math.cos(A)*P,Math.sin(A)*P)),a.shadowMap.needsUpdate=!0}else u&&!h&&r.sol.position.copy(r.solP);a.setClearColor(r.fond||"#E9E6DF");let g=a.getClearColor(new Ce).clone().multiplyScalar(1/e);a.setClearColor(g,1),r.chap.material.color.set("#3A3F41").multiplyScalar(1/e),dt.uFrS.value=c%64*5.588238,d&&this.miroirs();let x=d&&(this.niv>=2||h);if(dt.uReG.value=0,x){let A=Object.values(r.surf).filter(B=>B.kind==="sol"||B.kind==="seuil"),P=A.map(B=>B.mesh.visible),F=this.miroir(l,new N(0,5e-4,0),new N(0,1,0),this.rF,()=>A.forEach(B=>B.mesh.visible=!1),()=>A.forEach((B,I)=>B.mesh.visible=P[I]));F&&(dt.uRef.value=this.rF.texture,dt.uRm.value.copy(F),dt.uReG.value=1,dt.uReL.value=Math.log2(Math.max(this.rF.width,this.rF.height)))}a.setRenderTarget(this.rS),a.clear(),a.render(r.s,l),dt.uReG.value=0;let y=this.rS.depthTexture,v=this.niv>=1||h,T=A=>{A.uniforms.tD.value=y,A.uniforms.uPi.value.copy(l.projectionMatrixInverse),A.uniforms.uP.value.copy(l.projectionMatrix)};v&&(T(this.mAO),this.mAO.uniforms.px.value.set(1/this.w,1/this.h),this.mAO.uniforms.fr.value=c%32,this.passe(this.mAO,this.rA));let E=u&&d&&r.sol.shadow.map&&r.sol.shadow.map.depthTexture&&(this.niv>=2||h);if(E){let A=this.mVo,P=A.uniforms;T(A),P.tS.value=r.sol.shadow.map.depthTexture,P.uSm.value.copy(r.sol.shadow.matrix),P.uCw.value.copy(l.matrixWorld),P.uSd.value.copy(r.solP).sub(r.sol.target.position).normalize(),P.uSc.value.set("#FFE2BC").multiplyScalar(.0028*r.sol.intensity),P.fr.value=c%32,this.passe(A,this.rV)}let b=this.mCo.uniforms;if(T(this.mCo),b.tC.value=this.rS.texture,b.tA.value=v?this.rA.texture:this.vide,b.tV.value=E?this.rV.texture:this.noir,b.kV.value=E?1:0,b.pa.value.set(1/this.rA.width,1/this.rA.height),b.kN.value=1/(c+1),b.tH.value=this.a0.texture,this.passe(this.mCo,this.a1),[this.a0,this.a1]=[this.a1,this.a0],p[8]=_,p[9]=m,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),this.n=c+1,r.mobile&&!o&&!this.net&&c<2&&this.tenu<3){this.tenu++,a.setRenderTarget(null);return}this.tenu=0;let M=this.a0;for(let[A]of this.bl)this.mDn.uniforms.t.value=M.texture,this.mDn.uniforms.px.value.set(.5/A.width,.5/A.height),this.passe(this.mDn,A),M=A;for(let A=this.bl.length-2;A>=0;A--){let P=this.mUp.uniforms;P.t.value=M.texture,P.b.value=this.bl[A][0].texture,P.px.value.set(1/M.width,1/M.height),this.passe(this.mUp,this.bl[A][1]),M=this.bl[A][1]}let C=this.mFi.uniforms;C.t.value=this.a0.texture,C.b.value=M.texture,C.ex.value=e,C.kB.value=d?r.mode==="soir"?.07:.03:.01,C.kG.value=d?.1:0,C.tps.value=c%16,C.sh.value=o?.55:0,C.re.value.set(this.w,this.h),this.passe(this.mFi,i),a.setRenderTarget(null)}mesurer(e,t){if(!t)return this.t.length=0,!1;if(this.t.push(e),this.t.length<30)return!1;let i=[...this.t].sort((r,a)=>r-a)[15];this.t.length=0;let s=this.essai;return s&&(this.essai=null,i>s.m*.9)?(this.em=s.em,this.niv=s.niv,s.quoi==="def"&&this.niv>0?(this.essai={m:s.m,em:this.em,niv:this.niv,quoi:"niv"},this.niv--):this.verrou=!0,!0):i<=23||this.verrou?!1:(this.essai={m:i,em:this.em,niv:this.niv,quoi:this.em>.5?"def":"niv"},this.em>.5?this.em=Math.max(.46,this.em*.8):this.niv>0?this.niv--:(this.verrou=!0,this.essai=null),!0)}},Ul=()=>new Mt({uniforms:{tM:{value:null},uMm:{value:new je},k:{value:0},f:{value:new Ce("#8f9494").multiplyScalar(.05)}},vertexShader:"varying vec4 q; uniform mat4 uMm; void main(){ vec4 w=modelMatrix*vec4(position,1.); q=uMm*w; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D tM; uniform float k; uniform vec3 f; varying vec4 q; void main(){ vec3 c=k>.5?texture2D(tM,q.xy/q.w).rgb*vec3(.90,.925,.915):f; gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});var Sd=[[375,590,379,590,375,590,371,590,366,590,360,590,353,590,358,590,363,590,370,589,375,590],[310,551,310,556,306,558,303,559,299,559,294,559,292,557,295,553,300,552,301,548,301,544,305,541,307,545,309,549],[337,519,332,520,328,522,326,525,327,528,323,530,320,533,318,535,319,539,322,541,324,543,326,545,327,548,329,552,330,557,331,561,331,566,328,570,324,570,321,574,317,576,313,577,310,578,306,580,304,582,299,582,295,582,290,582,285,582,286,585,291,586,294,587,292,590,288,590,284,590,291,590,297,590,302,590,306,590,311,590,317,590,324,590,329,590,334,590,338,590,342,590,346,590,351,590,357,590,362,590,369,590,375,590,381,590,387,590,394,590,399,590,404,590,410,590,416,590,421,590,412,590,406,590,401,590,406,589,411,588,414,586,417,584,420,582,424,581,427,580,434,580,438,579,441,578,444,576,447,575,451,573,454,572,456,570,454,567,455,564,460,562,463,560,466,559,468,557,469,554,475,553,479,555,481,551,484,552,488,554,492,553,495,552,498,553,502,553,505,552,508,551,514,550,517,549,520,548,522,546,526,547,528,549,530,551,533,550,537,546,541,547,547,546,551,546,557,547,561,549,566,549,572,549,578,548,583,546,586,545,591,543,593,541,597,540,600,543,603,542,605,544,610,544,614,541,617,540,623,538,627,536,632,535,636,532,639,533,641,531,644,529,649,527,654,527,659,529,661,532,666,534,671,537,676,536,678,534,681,535,686,536,691,536,694,541,693,545,688,548,692,550,690,554,691,558,697,557,699,555,701,552,703,550,705,546,710,545,716,544,718,540,720,538,725,536,728,534,733,534,738,532,741,533,743,531,744,528,747,532,752,533,757,533,762,533,766,534,769,533,774,533,779,532,782,529,786,525,790,527,795,532,800,532,803,531,808,529,814,528,818,528,821,531,824,530,826,532,829,533,833,533,838,531,842,530,848,531,853,530,858,531,863,529,869,529,874,528,875,524,877,526,878,529,882,532,889,531,895,531,901,531,904,532,906,535,910,537,913,539,917,539,921,540,924,541,929,539,931,541,936,543,939,544,942,545,947,548,952,550,958,550,965,551,971,553,974,554,975,557,973,561,970,565,967,566,965,568,961,569,958,574,955,578,954,582,956,587,958,590,963,590,959,590,955,590,949,590,945,590,949,590,955,590,959,590,963,590,969,590,979,590,989,590,995,590,1e3,590,0,590,8,590,12,590,16,590,20,590,28,590,32,590,36,590,44,590,50,590,61,590,69,590,81,590,87,590,95,590,102,590,92,590,83,590,73,590,69,590,64,590,71,590,78,590,82,590,86,590,91,590,85,590,79,590,74,590,69,590,63,590,60,583,64,586,69,585,73,584,75,587,80,586,83,585,87,584,90,582,94,581,93,577,97,574,99,576,103,575,107,573,111,573,118,571,121,570,124,569,128,570,133,569,136,570,140,570,144,569,148,570,152,570,156,570,160,570,164,570,170,568,174,567,177,569,180,568,183,566,186,569,188,571,191,570,194,572,198,572,201,574,205,573,209,572,213,573,217,573,220,574,222,572,220,570,215,568,213,564,212,560,218,561,225,561,227,563,229,565,236,564,240,563,246,564,250,564,252,560,254,562,258,563,261,562,263,564,267,565,274,566,276,564,280,565,284,564,288,567,292,567,295,565,298,564,301,563,305,563,309,562,313,559,313,555,311,551,310,547,310,543,312,539,312,535,313,531,317,528,321,526,323,522,328,521,331,519,334,518,337,516,341,516,337,519],[312,477,315,479,319,480,315,482,311,484,308,483,303,482,299,479,296,477,293,473,299,476,302,478,304,476,305,473,309,472,312,477],[981,431,984,433,983,436,981,438,979,441,976,442,974,448,972,450,968,451,966,449,963,448,964,445,968,442,971,440,974,438,977,434,978,431],[985,416,987,419,991,421,994,420,995,424,992,426,991,429,989,433,985,433,987,430,983,427,985,424,985,420,984,417,981,413,985,416],[639,349,640,354,639,357,637,359,636,365,635,369,633,374,632,378,631,382,626,384,622,382,621,378,620,375,621,371,623,368,623,364,622,360,623,356,627,355,630,354,633,352,636,348,637,345,639,349],[899,349,900,352,904,353,904,357,906,361,907,364,910,366,913,368,915,371,916,374,919,377,921,379,925,383,925,387,927,391,926,394,925,398,925,402,923,405,920,409,919,413,917,417,915,421,909,423,906,425,902,423,899,424,895,423,891,422,889,420,888,417,886,415,884,410,883,413,882,410,883,406,881,408,878,412,876,409,874,407,869,403,865,401,860,402,856,403,853,404,847,405,845,408,841,409,837,409,833,409,831,411,828,412,824,412,821,410,821,406,821,402,820,399,820,395,818,393,817,389,815,386,817,384,816,381,815,378,816,374,821,372,824,369,828,368,831,367,836,366,838,364,840,362,842,357,844,359,845,355,847,353,849,351,852,350,855,351,857,353,859,351,861,349,863,346,866,345,868,343,871,344,876,345,879,344,880,347,878,349,876,352,879,355,882,356,884,358,887,360,891,360,892,357,894,353,893,349,894,346,895,343,898,344,899,347],[873,314,873,319,876,320,879,317,882,316,887,317,892,318,896,320,902,322,905,325,910,328,908,330,911,333,913,336,915,338,919,340,914,340,911,339,909,337,906,334,902,332,898,334,896,337,892,336,889,334,882,334,885,331,884,328,878,324,875,323,871,321,867,319,870,318,867,317,864,315,866,313,872,313],[848,307,846,310,841,310,836,310,833,313,836,315,843,313,840,315,840,320,842,324,841,327,841,323,838,325,836,321,834,319,835,326,832,323,830,319,831,315,833,311,836,307,841,309,845,309,847,307],[794,327,789,325,785,323,782,319,780,317,778,313,776,311,775,308,771,304,768,300,765,297,771,297,773,299,775,301,780,305,785,307,786,310,787,313,790,314,791,318,795,320,794,323,794,327],[827,306,831,309,827,309,826,313,824,315,823,322,819,322,816,321,811,321,808,320,806,316,803,312,803,307,807,306,809,304,814,302,816,300,818,297,821,296,823,294,825,292,827,294,831,296,829,299,826,302,828,305],[892,203,891,206,890,209,886,211,881,211,877,215,875,213,870,212,867,213,865,221,862,218,859,215,862,214,864,212,868,209,874,208,880,203,886,201,889,196,889,192,893,189,894,194,892,200],[344,157,342,160,346,160,349,161,351,165,354,168,353,171,350,168,346,171,344,168,335,168,337,166,338,163,341,157,345,154,344,157],[492,126,489,131,492,130,494,134,491,137,497,142,501,147,505,149,504,152,502,157,498,157,493,158,490,159,487,158,485,160,488,155,491,154,486,154,488,151,487,147,491,147,490,142,486,141,484,136,484,130,486,126,492,126],[460,93,459,96,462,99,459,102,451,105,448,106,445,105,437,104,440,102,433,100,438,99,432,97,434,94,439,93,443,96,447,93,451,95,455,92,460,93],[14,92,23,90,28,95,25,97,21,97,21,102,17,102,11,100,8,97,5,98,3,96,0,95,2,97,0,99,0,81,7,84,14,89],[248,78,248,83,252,79,256,82,255,86,257,89,260,86,262,82,262,76,266,77,270,77,274,80,272,85,274,87,268,93,265,94,262,92,258,98,254,103,250,104,248,108,245,109,241,112,238,117,237,120,237,125,241,126,242,130,244,133,248,132,253,134,257,137,261,138,264,140,268,140,271,144,272,147,274,152,278,155,282,150,280,144,278,142,283,140,286,138,287,135,285,129,282,126,285,121,284,118,283,111,290,111,293,112,297,112,301,114,307,116,307,120,308,125,312,128,316,126,319,121,321,119,323,123,326,128,329,133,328,136,332,138,335,140,339,141,342,146,345,147,345,152,341,154,337,156,333,159,329,159,323,158,318,158,313,161,310,163,306,168,302,171,305,170,309,166,315,163,319,162,322,164,319,166,320,170,321,173,325,175,329,174,332,170,334,174,330,176,324,178,322,180,318,182,316,179,321,176,317,176,314,177,311,179,308,181,305,182,303,184,304,188,300,190,295,191,299,190,296,192,294,195,292,197,290,195,291,198,289,203,288,199,288,204,290,208,288,210,285,211,283,213,280,215,277,218,274,221,274,225,275,228,276,231,278,235,277,238,275,240,273,238,272,235,270,233,270,228,267,226,263,226,260,224,254,224,251,225,252,228,248,228,245,226,241,226,237,227,234,229,230,232,229,235,230,238,229,242,228,246,229,249,230,253,232,255,234,258,237,259,242,259,246,258,249,255,251,251,257,251,257,256,256,260,255,263,254,266,257,267,261,267,264,266,267,268,269,270,268,273,268,277,267,280,269,283,272,285,274,287,278,285,282,285,285,287,289,285,290,282,292,280,296,280,298,278,301,276,302,279,301,282,301,286,303,284,302,281,305,279,309,279,311,282,316,281,318,283,321,282,325,281,327,283,331,285,333,287,336,289,338,291,340,294,345,295,350,295,353,296,356,298,358,301,360,306,359,310,365,312,371,314,375,315,377,317,385,319,389,319,393,321,397,324,401,325,403,330,402,336,397,342,395,345,393,347,392,350,392,355,391,359,390,362,390,366,387,370,386,373,383,376,376,377,371,379,368,382,365,384,365,388,364,393,359,400,357,402,355,404,354,407,351,410,347,412,341,410,338,409,341,413,342,417,340,422,335,424,330,425,327,424,327,429,326,432,320,431,320,435,324,437,321,438,319,440,318,445,313,447,312,450,315,452,318,453,317,456,313,458,312,462,309,464,309,469,311,471,307,471,303,473,303,477,298,476,295,473,292,471,292,466,290,464,290,458,291,454,294,452,290,451,293,448,293,442,297,443,298,436,295,439,294,434,295,428,297,426,296,423,296,419,298,414,300,409,302,404,301,400,302,397,301,393,303,390,304,384,304,378,305,371,305,367,305,363,302,361,296,357,291,354,289,352,288,349,286,345,283,340,280,334,278,331,276,329,274,324,277,321,278,318,275,317,276,314,278,310,281,307,282,304,285,302,285,298,285,292,283,290,282,287,279,286,277,288,275,291,273,289,270,288,267,287,265,284,262,283,261,279,259,277,256,275,253,274,250,273,247,272,244,270,241,267,237,266,233,267,228,266,225,265,220,263,217,261,212,260,208,257,206,254,208,252,207,249,205,247,203,244,200,242,196,239,195,235,193,232,190,230,188,228,187,225,186,222,183,221,181,223,182,226,184,228,186,230,188,233,190,235,191,238,192,241,195,244,194,247,192,243,188,241,188,237,185,235,182,234,180,232,183,231,181,228,178,225,176,220,174,216,172,214,169,213,166,212,165,209,162,206,160,202,158,200,156,197,154,193,155,190,154,185,155,182,156,175,155,171,154,168,158,167,159,170,160,166,159,163,153,160,151,158,146,156,144,153,141,149,137,144,136,140,133,139,129,132,128,129,125,128,120,128,117,127,111,123,104,121,100,121,95,119,91,117,88,118,89,121,84,122,79,124,79,118,82,117,78,118,76,121,72,124,74,126,72,128,69,130,66,131,61,135,57,139,52,139,49,141,42,143,45,141,48,139,51,137,55,135,59,133,62,131,64,125,61,127,56,125,52,126,50,124,49,121,45,122,43,120,41,116,40,112,42,110,43,107,47,108,49,106,53,105,51,102,53,100,49,101,42,102,38,101,33,96,37,94,43,92,45,94,51,94,49,91,45,90,43,87,41,85,37,84,38,81,43,81,47,79,50,74,53,73,58,71,61,72,65,69,69,70,71,72,77,71,81,74,84,73,90,75,95,75,101,75,105,76,108,77,114,78,118,81,123,79,127,77,131,78,135,76,139,75,141,77,144,73,151,78,154,75,155,79,158,78,163,77,167,79,173,81,177,81,184,83,180,86,185,87,192,86,195,85,198,88,201,86,198,84,200,82,205,82,210,85,218,87,222,86,227,86,226,83,233,84,233,89,235,85,238,80,235,77,232,75,232,70,236,66,239,67,242,69,246,75,243,77,248,78],[183,60,181,62,188,61,192,63,195,60,197,62,199,67,201,65,199,60,204,60,207,62,209,67,210,71,214,73,219,76,215,78,215,82,210,81,206,80,202,80,197,82,189,82,185,83,180,79,177,80,174,76,180,74,184,75,188,74,182,73,176,73,172,73,177,69,173,69,168,68,171,64,173,62,180,59,183,60],[260,59,262,63,264,58,271,56,276,62,281,64,284,62,290,64,294,67,299,68,302,71,309,73,311,75,314,80,309,82,315,85,320,86,324,90,328,91,327,94,322,99,319,97,315,93,311,94,314,99,317,101,320,106,319,110,316,108,309,105,313,109,316,111,309,111,303,109,299,106,296,103,292,101,284,103,282,101,284,98,289,98,295,97,295,93,298,89,296,85,292,83,286,81,285,77,281,75,274,77,264,76,258,74,254,74,251,72,254,70,250,70,249,64,252,60,254,57,262,56,260,59],[165,69,158,71,150,66,153,60,156,57,153,53,162,52,166,54,173,54,176,55,179,58,176,59,169,63,165,66],[199,43,201,45,206,44,205,49,195,50,188,53,184,53,189,49,177,49,173,48,177,43,179,41,187,43,192,46,197,47,193,41,196,39,199,43],[660,72,649,72,643,68,646,64,651,57,655,52,661,46,670,42,679,41,684,39,689,38,691,41,680,45,671,48,662,53,658,59,654,64,655,68,660,72],[237,37,240,39,246,39,248,41,250,45,256,46,260,47,264,46,270,45,275,45,278,48,277,51,272,53,269,52,261,53,255,53,251,52,243,50,242,47,239,42,233,41,230,40,231,37,237,37],[797,38,798,41,809,40,815,43,817,45,816,48,813,49,806,52,804,54,807,55,811,56,814,55,815,59,817,57,821,56,830,57,831,60,842,60,842,56,848,57,853,57,857,60,858,63,857,66,860,70,865,72,867,66,872,69,877,67,882,69,884,67,889,68,887,63,890,61,915,64,918,68,925,71,936,70,942,71,944,73,944,77,947,78,951,77,956,77,961,78,966,78,971,82,974,80,972,77,982,77,988,76,996,79,1e3,81,1e3,99,996,101,997,107,999,110,993,110,985,113,982,114,978,117,974,119,969,118,962,122,958,122,954,121,953,124,950,128,953,131,953,136,949,140,945,143,945,148,940,149,936,156,935,153,933,148,932,139,933,134,935,132,940,129,945,124,950,119,955,116,957,110,953,110,952,114,945,119,943,113,935,115,928,122,931,124,924,125,920,126,916,122,913,124,904,124,895,125,886,133,875,142,880,142,881,145,884,146,886,144,893,148,891,155,890,159,889,165,885,170,884,173,880,177,876,181,871,185,867,183,864,185,861,187,860,191,857,193,854,195,857,198,859,202,860,208,856,210,854,212,851,210,850,204,849,201,846,200,848,198,846,195,841,195,839,197,837,195,839,192,835,192,832,194,828,196,826,198,828,200,830,202,833,203,836,201,840,202,836,205,832,208,834,212,835,215,837,218,839,220,837,223,839,226,838,231,834,234,832,238,830,242,826,244,822,247,817,248,811,250,808,251,807,254,805,252,801,250,796,253,794,256,796,261,798,264,801,266,804,274,803,279,798,282,796,285,792,287,792,283,787,281,785,277,782,276,780,274,778,277,776,281,776,285,779,288,781,292,784,294,786,296,787,299,788,303,790,307,785,306,782,303,780,300,778,296,777,292,775,289,773,286,774,283,774,279,774,274,772,270,771,266,768,265,765,267,762,266,763,263,762,260,760,257,757,253,756,250,754,247,751,250,748,249,745,250,742,251,740,254,736,256,733,260,731,262,728,263,724,266,722,269,723,272,722,277,722,282,719,285,717,288,713,286,711,282,709,278,707,272,704,266,703,261,702,257,702,251,698,253,692,249,689,244,687,241,684,239,679,240,675,240,671,240,666,239,663,238,659,238,658,234,652,236,649,235,646,233,643,232,641,229,639,225,636,224,633,225,634,230,636,232,639,235,640,238,641,241,642,237,643,240,644,243,648,243,652,241,654,239,656,237,657,241,659,244,663,244,665,247,665,251,662,254,660,256,657,259,655,261,652,264,648,264,645,266,642,269,638,270,635,272,632,273,627,274,625,276,621,276,620,273,619,270,619,265,617,262,615,259,614,256,612,254,609,251,609,247,607,244,604,242,603,238,601,236,599,233,596,231,597,228,595,232,592,230,590,226,591,229,593,232,595,237,597,240,599,243,602,248,603,252,604,259,607,261,608,264,609,267,614,271,617,274,620,276,621,280,623,282,627,281,632,280,636,279,640,279,642,281,640,285,639,289,637,292,635,296,633,299,629,303,627,305,622,308,620,310,617,314,614,317,611,320,610,323,608,327,610,330,609,333,610,336,611,339,612,344,613,351,612,354,610,358,607,359,604,360,601,363,598,366,596,369,598,371,599,376,598,379,595,381,592,383,591,387,590,392,588,395,586,397,583,400,580,403,578,405,576,407,573,408,570,409,566,409,560,410,556,412,553,411,551,409,550,405,551,402,549,399,547,396,545,393,543,390,542,385,540,379,540,375,539,372,537,370,536,366,533,362,532,358,533,355,534,351,535,348,537,346,538,343,537,340,536,337,536,332,534,329,533,325,531,322,528,319,526,317,524,314,526,310,527,305,526,301,524,299,520,299,516,299,514,295,510,294,505,294,499,296,495,298,492,297,487,297,482,298,479,299,475,298,472,296,470,294,468,292,465,291,464,288,462,285,460,283,458,280,455,279,453,274,452,271,454,267,455,263,455,257,454,253,453,249,455,247,456,244,458,242,459,238,462,235,464,232,468,231,470,229,473,226,473,222,474,219,476,215,479,214,483,209,486,208,490,209,494,209,497,208,500,207,504,205,509,204,513,204,517,203,521,204,526,202,528,204,531,203,529,205,530,208,528,212,530,214,532,216,535,217,539,217,542,218,544,221,550,223,553,225,556,222,556,218,560,217,564,217,566,219,569,220,574,220,579,222,584,221,588,221,592,222,596,221,597,217,599,213,600,209,599,206,596,204,590,206,585,205,580,205,575,201,574,197,576,192,580,192,587,190,590,188,593,187,598,187,603,189,607,191,610,190,615,189,615,185,612,183,607,180,604,178,602,176,606,173,609,170,604,170,600,171,597,173,599,176,594,179,590,176,593,174,588,173,585,172,582,176,579,182,577,185,578,189,581,190,577,191,573,193,571,191,566,192,563,193,565,197,567,200,564,201,564,205,560,204,559,201,558,198,556,196,554,193,554,189,552,186,549,184,544,182,542,180,541,177,538,175,534,176,535,180,538,182,539,185,542,187,545,188,547,190,551,193,547,192,546,195,545,200,544,195,542,193,539,191,536,190,534,188,531,186,529,184,528,181,525,179,522,181,518,183,513,183,509,184,508,188,506,190,502,191,500,193,499,196,498,201,494,205,488,205,485,207,482,204,479,203,475,204,476,201,474,199,475,195,476,191,475,188,474,184,478,181,481,182,485,182,488,183,495,182,497,174,494,170,492,168,488,167,487,164,491,163,496,164,495,160,497,162,504,159,505,156,509,155,513,148,517,147,520,146,524,145,524,141,522,135,524,133,527,131,529,135,527,139,528,142,530,145,533,144,538,144,545,143,549,141,552,142,555,143,559,140,558,137,559,134,560,131,563,130,565,133,568,130,565,127,568,123,572,122,575,123,581,121,578,119,573,119,568,121,564,122,562,119,559,118,560,114,558,110,560,107,562,105,569,100,570,97,566,95,562,96,559,99,555,105,550,109,548,115,550,118,552,121,550,125,547,126,546,133,544,137,541,136,539,139,535,136,533,131,531,126,529,123,523,128,520,129,516,127,515,122,514,113,516,110,524,106,529,102,534,95,541,86,546,83,553,77,559,74,564,75,568,70,573,71,578,70,587,73,583,75,586,78,589,76,594,79,601,80,612,86,614,88,611,93,607,95,594,91,597,95,597,102,601,103,603,99,610,101,610,97,617,93,622,94,624,91,621,88,623,86,621,83,628,84,630,87,627,90,629,92,633,91,634,88,640,85,649,81,652,85,654,83,659,83,663,81,667,84,670,81,667,78,676,78,680,79,690,85,692,82,689,80,686,78,685,72,690,66,692,61,702,61,700,69,702,74,702,80,705,83,703,87,698,93,701,94,705,91,708,87,707,84,708,81,705,80,704,77,707,72,703,68,708,65,707,61,710,64,709,69,712,70,711,66,715,64,721,64,726,67,724,62,724,57,728,56,735,56,741,55,739,52,742,49,751,46,758,45,766,43,769,44,775,41,780,41,783,36,790,34,795,36,791,37,797,38],[551,22,560,26,553,29,551,33,548,39,544,39,538,36,541,34,537,32,531,27,529,22,537,20,542,22,547,20,551,22],[778,27,772,28,764,26,759,23,757,19,753,18,760,13,767,12,772,15,778,21,778,27],[258,22,262,24,258,26,253,30,248,31,242,30,239,28,241,24,236,24,233,22,231,19,233,16,235,14,237,12,243,12,247,15,252,17,256,18,258,22],[310,0,317,0,323,1,328,3,321,7,315,9,312,10,318,10,312,14,307,16,302,21,297,22,286,24,290,25,291,29,288,31,284,33,282,35,278,37,284,38,276,43,269,41,261,42,257,41,251,41,256,37,255,33,264,35,260,31,256,30,258,28,263,26,260,22,259,18,266,19,273,17,266,16,257,17,252,14,249,12,246,10,250,6,258,5,262,2,266,3,269,5,271,1,275,0,280,0,288,0,298,0,304,0,310,0],[425,0,442,2,437,5,426,5,411,5,413,7,423,6,431,8,436,6,439,9,436,12,443,10,456,7,465,9,466,12,455,16,453,18,444,19,451,19,448,24,445,28,445,34,449,38,444,38,440,40,445,43,446,48,443,49,446,53,440,54,443,56,438,59,438,65,433,62,431,64,435,65,439,68,440,72,435,73,432,71,429,68,430,72,427,75,434,75,438,75,430,79,423,83,415,85,409,87,405,92,399,95,393,96,389,97,387,100,386,106,381,110,382,113,381,116,380,120,376,121,371,117,366,117,363,115,361,111,357,105,355,103,355,98,351,94,352,91,350,89,353,84,357,82,359,76,356,78,352,79,348,78,348,74,352,71,357,73,352,70,350,68,347,69,345,67,348,62,344,57,341,51,337,49,330,43,324,43,316,43,310,43,306,42,302,38,309,36,315,36,303,34,296,32,307,27,317,24,319,21,311,19,313,17,323,12,327,11,326,8,333,7,341,6,350,5,353,8,360,4,367,6,371,7,376,9,370,5,379,0,389,0,393,0,403,0,425,0]];var Ed=[["Blancs",[["Blanc","#EDECE8"],["Craie","#F1EBDD"],["Lin","#E6DCCB"],["Coton","#E9E4DC"],["Perle","#DBDCD8"]]],["Naturels",[["Sable","#D9C5A3"],["Argile","#C9AD92"],["Chanvre","#B8A88B"],["Taupe","#9C8B7C"],["Caf\xE9","#6A5344"]]],["Roses et terres",[["Poudre","#E2C6B9"],["P\xEAche","#E0A98A"],["Terracotta","#B8694A"],["Brique","#93452F"],["Prune","#5E3040"]]],["Jaunes",[["Beurre","#F0DFA6"],["Miel","#DDB05C"],["Ocre","#C08A3A"],["Moutarde","#A8802A"]]],["Verts",[["Tilleul","#CBD0AE"],["Sauge","#A3AE93"],["Olive","#7C8058"],["For\xEAt","#42573F"],["Sapin","#25392F"]]],["Bleus",[["Brume","#C7D3D6"],["Ciel","#A5BFCC"],["Orage","#64808F"],["Canard","#1F5560"],["Nuit","#23304A"]]],["Gris et noirs",[["Galet","#BDBBB5"],["Ardoise","#6B7074"],["Anthracite","#3B3E41"],["Encre","#1F2123"]]]],Ir=[{id:"uni",nom:"Peinture unie",t:0,p:[0,0,0,0]},{id:"bas",nom:"Deux couleurs",t:1,p:[1.05,0,0,0],c2:"#A3AE93"},{id:"raies",nom:"Rayures",t:2,p:[.12,0,0,0],c2:"#C9AD92"},{id:"feuilles",nom:"Papier feuillage",t:3,tex:"feuilles",p:[.62,0,0,0],c2:"#7C8058"},{id:"ecailles",nom:"Papier \xE9ventails",t:3,tex:"ecailles",p:[.36,0,0,0],c2:"#C08A3A"},{id:"traits",nom:"Papier petits traits",t:3,tex:"traits",p:[.5,0,0,0],c2:"#6B7074"},{id:"chaux",nom:"Enduit \xE0 la chaux",t:15,p:[0,0,0,0],c1:"#C46A4F"},{id:"arche",nom:"Arche peinte",t:17,p:[.62,1.95,1.25,0],c1:"#EAE4D8",c2:"#C46A4F"},{id:"palmiers",nom:"Fresque de palmiers",t:16,tex:"palmiers",p:[2.6,1.95,1.3,0],c1:"#EAE4D8"},{id:"pierre",nom:"Parement de pierre",t:14,tex:"pierre",p:[1.8,0,0,0],c1:"#E6DCC9",c2:"#BDA98A"},{id:"lambris",nom:"Lambris de bois",t:6,p:[2.8,.155,.005,.37],c1:"#DCC4A2",c2:"#7F6245"},{id:"taille",nom:"Pierre de taille",t:19,p:[.6,.265,.005,0],c1:"#DFD1B6",c2:"#BFA680"},{id:"rustique",nom:"Pierre blanche rustique",t:20,p:[.62,.2,0,0],c1:"#EDE6D6",c2:"#A89272"},{id:"tasseaux",nom:"Tasseaux de bois",t:5,p:[.045,0,0,0],c1:"#B48555",c2:"#7A5230"},{id:"carreau_b",nom:"Carreaux blancs",t:6,p:[.15,.15,.0022,0],c1:"#EFEEE9",c2:"#CFCCC4"},{id:"zellige",nom:"Zellige",t:13,p:[.1,.1,.0022,0],c1:"#7C8F78",c2:"#E3DDD0"},{id:"metro",nom:"Carrelage m\xE9tro",t:6,p:[.15,.075,.002,.5],c1:"#EDEBE5",c2:"#C9C5BC"}],Lr=[{id:"hongrie_c",nom:"Point de Hongrie miel",t:7,tex:"chevron",p:[1.6,0,0,0],c1:"#C39A68",c2:"#8D643E",r:.36},{id:"hongrie_m",nom:"Point de Hongrie brun",t:7,tex:"chevron",p:[1.6,0,0,0],c1:"#9C714B",c2:"#67462D",r:.36},{id:"dalle",nom:"Dallage de pierre",t:18,p:[.6,.4,.005,0],c1:"#CFC0A3",c2:"#A48F6E",r:.46},{id:"miel",nom:"Actuel, ch\xEAne miel",t:7,tex:"lames",p:[2.4,0,0,0],c1:"#BD8B56",c2:"#94653A",r:.34},{id:"merbau",nom:"Bois rouge",t:7,tex:"lames",p:[2.4,0,0,0],c1:"#7A3B2A",c2:"#421B13",r:.32},{id:"chene",nom:"Ch\xEAne naturel",t:7,tex:"lames",p:[2.4,0,0,0],c1:"#CBB291",c2:"#9A7E5C",r:.42},{id:"chene_clair",nom:"Ch\xEAne blanchi",t:7,tex:"lames",p:[2.4,0,0,0],c1:"#DDCFB8",c2:"#C0AD92",r:.44},{id:"noyer",nom:"Noyer",t:7,tex:"lames",p:[2.4,0,0,0],c1:"#8A5F3E",c2:"#533622",r:.38},{id:"gris",nom:"Ch\xEAne gris",t:7,tex:"lames",p:[2.4,0,0,0],c1:"#B3A99B",c2:"#857B6E",r:.42},{id:"hongrie",nom:"Point de Hongrie",t:7,tex:"chevron",p:[1.6,0,0,0],c1:"#C7A67C",c2:"#967350",r:.36},{id:"hongrie_f",nom:"Point de Hongrie fonc\xE9",t:7,tex:"chevron",p:[1.6,0,0,0],c1:"#8C6242",c2:"#573A26",r:.34},{id:"baton",nom:"B\xE2ton rompu",t:7,tex:"batons",p:[1.2,.7854,0,0],c1:"#CFB288",c2:"#A5855E",r:.38},{id:"beton",nom:"B\xE9ton cir\xE9",t:11,tex:"beton",p:[2.2,0,0,0],c1:"#B9B5AE",c2:"#8F8B85",r:.34},{id:"carreau",nom:"Carrelage gris 45 cm",t:6,p:[.45,.45,.004,0],c1:"#918F8D",c2:"#66625E",r:.34},{id:"carreau_b",nom:"Carrelage cr\xE8me 60 cm",t:6,p:[.6,.6,.003,0],c1:"#DDD5C6",c2:"#B9AF9E",r:.26},{id:"damier",nom:"Damier",t:8,p:[.3,.3,.002,0],c1:"#E6E0D4",c2:"#3F4543",r:.24},{id:"planches",nom:"Vieux plancher",t:6,p:[3.2,.15,.006,.31],c1:"#D9C6A6",c2:"#7E684C",r:.6},{id:"tomette",nom:"Tomettes",t:9,p:[.17,0,.004,0],c1:"#B0633F",c2:"#C9B7A2",r:.42},{id:"terrazzo",nom:"Terrazzo",t:10,p:[.035,0,0,0],c1:"#E7E1D6",c2:"#B8694A",r:.24},{id:"moquette",nom:"Moquette",t:12,tex:"boucle",p:[.24,0,0,0],c1:"#CBBFAC",c2:"#A4967F",r:.97}],wd=[["Lin","#CDBfA8"],["Cr\xE8me","#E9E1D2"],["Gris perle","#B9B8B3"],["Anthracite","#4A4C4E"],["Terracotta","#A95F42"],["Rouille","#8A4529"],["Moutarde","#BE8D35"],["Sauge","#93A084"],["Olive","#666B45"],["Sapin","#30483B"],["Bleu gris","#7F95A1"],["Nuit","#2C3A55"],["Rose poudr\xE9","#D3AB9C"],["Prune","#5E3040"]],Us=[["Ch\xEAne","#C8A478","#A17C50"],["Ch\xEAne clair","#DDC29A","#BF9D70"],["Noyer","#80563A","#4E3220"],["Teck","#A9693B","#794520"],["Noir","#38332F","#201D1B"],["Blanc","#EEEBE4","#E4E0D7"]],Td=[{id:"kilim",nom:"Kilim terre"},{id:"kilim2",nom:"Kilim vert"},{id:"uni",nom:"Uni"},{id:"berbere",nom:"Losanges"},{id:"raye",nom:"Ray\xE9"},{id:"bord",nom:"Bordure"},{id:"arcs",nom:"Arcs"}];var Ol={value:1},Wb=(n,e,t)=>new N(n,e,t);var Os=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[a,o]=n[s],[c,l]=n[r];o>t!=l>t&&e<(c-a)*(t-o)/(l-o)+a&&(i=!i)}return i},Wo=n=>n.length===4?[[n[0],n[1]],[n[2],n[1]],[n[2],n[3]],[n[0],n[3]]]:Array.from({length:n.length/2},(e,t)=>[n[2*t],n[2*t+1]]),Bl=(n,e,t)=>n.length===4?e>=n[0]&&e<=n[2]&&t>=n[1]&&t<=n[3]:Os(Wo(n),e,t),qb=n=>{let e=Wo(n);return Math.abs(e.reduce((t,i,s)=>{let r=e[(s+1)%e.length];return t+i[0]*r[1]-r[0]*i[1]},0))/2},qo=class{hauteur(e,t,i){let s=this.P.rooms[e];if(!s)return 2.4;if(s.niv!=="et"||s.vide)return s.H;let r=this.P.pente;return Math.min(s.H,r.a[0]+r.a[1]*i,r.b[0]+r.b[1]*i)}changerNiveau(e){if(this.niveau===e)return;this.niveau=e;let t=e==="et"?this.P.DX:0;this.ext.position.set(e==="et"?this.P.DX:0,e==="et"?-this.D.dehors.sol2:0,0),this.ext.userData.niveau(e),this.montrer();let i=t+(e==="et"?5.4:4.5);this.sol.target.position.set(i,1,3.7),this.solP.set(i-18*Math.cos(this.alS)*.62,1+18*Math.sin(this.alS),3.7+18*Math.cos(this.alS)*.785),this.sol.position.copy(this.solP),this.sol.target.updateMatrixWorld(),this.vue==="plan"&&this.modeVue("plan"),this.lampes(),this.modeExpo&&this.expos(),this.r.shadowMap.needsUpdate=!0}constructor(e,t){this.D=t,this.P=t.plan,this.canvas=e;let i=this.mobile=matchMedia("(pointer:coarse)").matches||/[?&]tel\b/.test(location.search),s=this.r=new Bo({canvas:e,antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,i?1.75:2)),s.toneMapping=br,s.shadowMap.enabled=!0,s.shadowMap.type=Xn,s.shadowMap.autoUpdate=!1,s.setClearColor("#E9E6DF"),this.s=new Pi,this.cam=new Nt(62,1,.04,160),this.surf={},this.items=new Map,this.portes={},this.pieces={},this.sale=new Set,this.expo=1,this.g=new Qt,this.s.add(this.g),this.gm=new Qt,this.s.add(this.gm),this.fix={},this.lumieres=[],this.mode="jour",this.vue="visite",this.motifGLSL=Cl}async init(e){let t=this.tex={},i=async(s,r={})=>{let a=new Kt(await Al(Rl(s)));return a.wrapS=a.wrapT=Gi,a.anisotropy=Math.min(8,this.r.capabilities.getMaxAnisotropy()),Object.assign(a,r),a.needsUpdate=!0,t[s]=a,e(.03),a};await Promise.all(["lames","chevron","batons","bois","lin","boucle","beton","pierre"].map(s=>i(s)).concat([_d(this.D,i,this.mobile).then(s=>{this.ext=s})])),this.motifs(),await this.lumiere(),e(.1),this.construirePieces(),this.coque(),this.dehors(),this.equipements(),this.fairePortes(),this.soleil(),this.rives(),e(.1),this.R=new Vo(this),this.niveau="",this.changerNiveau("rdc"),this.majLumiere()}async lumiere(){let e=this.P.W,t=this.P.LH,i=new Uint8Array(e*t*4),s=document.createElement("canvas");s.width=e,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});r.imageSmoothingQuality="high";let a=0;for(let h of"DISE"){let d=await Al(Rl("lm_"+h));r.drawImage(d,0,0,e,t);let u=r.getImageData(0,0,e,t).data;for(let f=0,p=a;f<u.length;f+=4,p+=4)i[p]=u[f+1];a++}this.lm=i;let o=new Ii(i,e,t,di);o.magFilter=vt,o.minFilter=ui,o.generateMipmaps=!0,o.anisotropy=4,o.flipY=!1,o.needsUpdate=!0,dt.uLm.value=this.lisserLm(o,e,t);let c=this.D.ech,l=this.D.equip.ech;dt.uM.value.set(c.D,c.I,c.S,c.E),dt.uMv.value.set(l.D,l.I,l.S,l.E)}lisserLm(e,t,i){e.minFilter=vt,e.generateMipmaps=!1;let s=new Dt(t,i,{type:Ut,format:di,depthBuffer:!1,generateMipmaps:!0,minFilter:ui,magFilter:vt});s.texture.anisotropy=4;let r=new Mt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:e}},vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; void main(){ ivec2 p=ivec2(gl_FragCoord.xy),M=ivec2(${t-1},${i-1}); vec4 c=texelFetch(t,p,0),s=vec4(0.),w=vec4(0.); for(int j=-4;j<=4;j++) for(int i=-4;i<=4;i++){ vec4 q=texelFetch(t,clamp(p+ivec2(i,j)*2,ivec2(0),M),0); vec4 k=(1.-smoothstep(vec4(.005),vec4(.012),abs(q-c)))*exp(-float(i*i+j*j)*.09); s+=q*k; w+=k; } gl_FragColor=s/w; }`}),a=new Pi,o=new Je(new hi(2,2),r);o.frustumCulled=!1,a.add(o);let c=this.r,l=c.toneMapping;return c.toneMapping=ei,c.setRenderTarget(s),c.render(a,new Li(-1,1,1,-1,0,1)),c.setRenderTarget(null),c.toneMapping=l,r.dispose(),o.geometry.dispose(),e.dispose(),s.texture}motifs(){let e=(a,o)=>{let c=document.createElement("canvas");c.width=c.height=512;let l=c.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,512,512),l.fillStyle=l.strokeStyle="#fff",l.lineCap="round";for(let d of[-512,0,512])for(let u of[-512,0,512])l.save(),l.translate(d,u),o(l),l.restore();let h=new li(c);h.wrapS=h.wrapT=Gi,h.anisotropy=8,this.tex[a]=h};this.fresque();let t=7,i=()=>(t=t*16807%2147483647)/2147483647,s=[[70,470,-1.35,250],[215,330,-1.75,270],[350,500,-1.25,260],[470,250,-1.8,240],[95,190,-1.5,190],[330,215,-1.45,200]].map(a=>[...a,i()]);e("feuilles",a=>{for(let[o,c,l,h,d]of s){a.lineWidth=2.6,a.beginPath();let u=o,f=c,p=l,_=[];a.moveTo(u,f);for(let m=0;m<26;m++)u+=Math.cos(p)*h/26,f+=Math.sin(p)*h/26,p+=(d-.5)*.055,a.lineTo(u,f),_.push([u,f,p]);a.stroke(),_.forEach(([m,g,x],y)=>{if(y<3||y%2)return;let v=30*(1-y/40)*(y<6?.7:1);for(let T of[-1,1])a.save(),a.translate(m,g),a.rotate(x+T*.85),a.beginPath(),a.moveTo(0,0),a.bezierCurveTo(v*.3,-v*.26,v*.8,-v*.2,v*1.25,0),a.bezierCurveTo(v*.8,v*.2,v*.3,v*.26,0,0),a.fill(),a.restore()})}}),e("ecailles",a=>{a.lineWidth=4.2;for(let o=5;o>=-1;o--)for(let c=-1;c<5;c++){let l=c*128+(o%2?64:0),h=o*85.33+85;a.fillStyle="#000",a.beginPath(),a.arc(l,h,64,Math.PI,0),a.fill();for(let d of[62,47,32,17])a.beginPath(),a.arc(l,h,d,Math.PI,0),a.stroke()}});let r=[];for(let a=0;a<11;a++)for(let o=0;o<11;o++)r.push([(o+.5+(i()-.5)*.55)*46.5,(a+.5+(i()-.5)*.55)*46.5,i()*3.14,13+i()*8]);e("traits",a=>{a.lineWidth=6.5;for(let[o,c,l,h]of r)a.beginPath(),a.moveTo(o-Math.cos(l)*h*.5,c-Math.sin(l)*h*.5),a.lineTo(o+Math.cos(l)*h*.5,c+Math.sin(l)*h*.5),a.stroke()})}fresque(){if(this.tex.palmiers)return;let e=1024,t=768,i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d"),r=11,a=()=>(r=r*16807%2147483647)/2147483647,o=(m,g,x,y,v,T=.9,E=15,b=.3)=>{s.strokeStyle=s.fillStyle=v,s.lineWidth=y*.018;let M=m,C=g,A=x,P=[];s.beginPath(),s.moveTo(M,C);for(let F=0;F<=24;F++){let B=y/24;M+=Math.cos(A)*B,C+=Math.sin(A)*B,A+=(Math.cos(x)>=0?1:-1)*T/24,s.lineTo(M,C),P.push([M,C,A])}s.stroke();for(let F=2;F<=24;F+=1){let[B,I,q]=P[F],K=F/24,V=y*b*Math.sin(Math.PI*Math.min(1,.18+K*.86))*(.9+.2*a());for(let ne of[-1,1])s.save(),s.translate(B,I),s.rotate(q+ne*(.95-.35*K)),s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(V*.45,-V*.11,V,0),s.quadraticCurveTo(V*.45,V*.11,0,0),s.fill(),s.restore()}},c=(m,g,x,y,v,T,E)=>{s.fillStyle=T,s.beginPath(),s.moveTo(m-v*.7,g),s.quadraticCurveTo((m+x)/2-v*.4+18,(g+y)/2,x-v*.42,y),s.lineTo(x+v*.42,y),s.quadraticCurveTo((m+x)/2+v*.5+18,(g+y)/2,m+v*.7,g),s.fill(),s.strokeStyle=E,s.lineWidth=2.2;for(let b=.03;b<.98;b+=.034){let M=(1-b)*(1-b)*m+2*b*(1-b)*((m+x)/2+18)+b*b*x,C=g+(y-g)*b,A=v*(.68-.26*b);s.beginPath(),s.moveTo(M-A,C-3),s.quadraticCurveTo(M,C+7,M+A,C-3),s.stroke()}},l="#A9553A",h="#C27B5A",d="#7F8F6B",u="#A6AF8C",f="#C8A063",p="#7A4B33";for(let[m,g,x,y,v]of[[150,768,250,u,9],[905,768,270,u,9],[640,768,190,f,7]])for(let T=0;T<v;T++)o(m,g,-Math.PI/2+(T-(v-1)/2)*.3,x*(.8+.25*a()),y,.5,11,.2);c(560,768,520,250,34,h,p);for(let[m,g]of[[-2.95,270],[-2.55,290],[-2.1,260],[-1.7,235],[-1.3,240],[-.95,275],[-.55,295],[-.15,265],[.25,190],[-3.35,195]])o(520,255,m,g,m<-1.57?l:"#B5623F",1.25,15,.26);s.fillStyle=p;for(let[m,g]of[[500,268],[522,282],[544,266],[512,292],[535,296]])s.beginPath(),s.arc(m,g,13,0,7),s.fill();c(262,768,292,452,20,f,p);for(let[m,g]of[[-2.9,150],[-2.4,165],[-1.9,150],[-1.4,145],[-.9,160],[-.4,165],[.1,130],[-3.3,115]])o(292,455,m,g,d,1.2,13,.26);for(let m=0;m<9;m++)o(800,768,-Math.PI/2+(m-4)*.26,215*(.8+.3*a()),d,.55,13,.24);for(let m=0;m<7;m++)o(395,768,-Math.PI/2+(m-3)*.3,120*(.8+.3*a()),h,.5,9,.24);let _=new li(i);_.anisotropy=8,_.premultiplyAlpha=!0,this.tex.palmiers=_}construirePieces(){let e=0,t={sej:[7.2,2.9],hall:[5.3,5.8],cui:[7.9,6.1],com:[27.6,3.4],gre:[22.9,3.2],cha:[2.4,1.2],sas:[5.22,8.2],wc:[4.07,6],dre:[1.05,3.8]};for(let[i,s]of Object.entries(this.P.rooms)){let r=s.poly.map(l=>l[0]),a=s.poly.map(l=>l[1]),o=Dl();o.uRo.value=e++,o.uBn.value.set(Math.min(...r),0,Math.min(...a)),o.uBx.value.set(Math.max(...r),s.H,Math.max(...a));let c=t[i]||[(o.uBn.value.x+o.uBx.value.x)/2,(o.uBn.value.z+o.uBx.value.z)/2];o.uPr.value.set(c[0],1.25,c[1]),this.pieces[i]={R:o,k:i,poly:s.poly,moy:[0,0,0,0],env:null,centre:c,mats:new Set,alb:{},niv:s.niv,vide:s.vide},s.vide||this.sale.add(i)}this.cible=new Zn(this.mobile?96:128,{type:Ut,generateMipmaps:!1}),this.cube=new Nn(.05,120,this.cible),this.cube.layers.enable(1),this.cube.children.forEach(i=>{i.layers.disableAll(),i.layers.enable(1)}),this.s.add(this.cube),this.pm=new Ls(this.r)}luv(e,t,i){let[s,r,a,o,c]=e.lm,l=c?i/e.h:t/e.w,h=c?t/e.w:i/e.h;return[(s+.5+l*(a-1))/this.P.W,(r+.5+h*(o-1))/this.P.LH]}lire(e,t,i){let[s,r]=this.luv(e,t,i),a=(Math.min(this.P.LH-1,Math.floor(r*this.P.LH))*this.P.W+Math.min(this.P.W-1,Math.floor(s*this.P.W)))*4,o=dt.uM.value,c=e.kind==="tableau_ext"?6:1;return[0,1,2,3].map(l=>(this.lm[a+l]/255)**2*o.getComponent(l)*(l<3?c:1))}geo(e,t){let i=[],s=[],r=[],a=[],o=[];for(let l of t){let h=i.length/3,d=Wo(l);for(let[u,f]of d){for(let p=0;p<3;p++)i.push(e.O[p]+e.U[p]*u+e.V[p]*f);s.push(...e.n),r.push(u,f),a.push(...this.luv(e,u,f))}for(let u=1;u<d.length-1;u++)e.flip?o.push(h,h+u+1,h+u):o.push(h,h+u,h+u+1)}let c=new qt;return c.setAttribute("position",new nt(i,3)),c.setAttribute("normal",new nt(s,3)),c.setAttribute("uv",new nt(r,2)),c.setAttribute("lm",new nt(a,2)),c.setIndex(o),c}coque(){let e={};for(let t of this.P.surf){let i={id:t[0],room:t[1],kind:t[2],O:t[3],U:t[4],V:t[5],w:t[6],h:t[7],rects:t[8],flip:t[9],n:t[10],lm:t[11]};this.surf[i.id]=i;let s=this.pieces[i.room],r=i.kind==="tableau_ext",a=i.mat=Ll(s.R,{rough:i.kind==="sol"?.4:i.kind==="mur"?.86:.9,refl:i.kind==="sol"?1:0});a.shadowSide=St,r&&(a.userData.u.uOc.value=6,a.envMapIntensity=.12),i.kind==="huisserie"&&(a.userData.u.uC1.value.set("#EFEEEA"),a.userData.u.uRu.value=.45),r&&i.kind!=="sol"&&a.userData.u.uC1.value.set(i.kind==="plafond"?"#EDE9E0":"#EAE6DC"),i.kind==="plafond"&&!r&&a.userData.u.uC1.value.set("#F1F0EC"),s.mats.add(a),i.mesh=new Je(this.geo(i,i.rects),a),i.mesh.userData={surf:i};{let o=r&&i.id.endsWith("_s")&&this.P.windows[i.id.slice(0,-2)];if(o&&o.kind==="pf"){let c=this.surf[i.id.slice(0,-2)+"_a"],l=i.mesh.geometry.attributes.lm,h=this.luv(c,c.w*.6,c.h*.1);for(let d=0;d<l.count;d++)l.setXY(d,...h);i.mesh.position.y=.003,a.userData.u.uC1.value.set("#A9A59B")}}if(i.mesh.layers.enable(1),i.mesh.castShadow=i.mesh.receiveShadow=!0,this.g.add(i.mesh),["mur","sol","plafond"].includes(i.kind)){let o=e[i.room]=e[i.room]||{l:[0,0,0,0],a:0},c=9;for(let l=0;l<c;l++)for(let h=0;h<c;h++){let d=i.w*(l+.5)/c,u=i.h*(h+.5)/c;if(!i.rects.some(_=>Bl(_,d,u)))continue;let f=this.lire(i,d,u),p=i.w*i.h/81*(i.kind==="mur"?1:.6);o.a+=p,f.forEach((_,m)=>o.l[m]+=_*p)}}}for(let t in e)this.pieces[t].moy=e[t].l.map(i=>i/e[t].a);this.plinthes(),this.decors(),this.chapeaux()}plinthes(){this.mPl={};for(let e of Object.values(this.surf)){if(e.kind!=="mur"||this.pieces[e.room].vide||e.O[1])continue;let t=!1,i=.075,s=.011,r=this.pieces[e.room],a=e.room,o=this.mPl[a]=this.mPl[a]||Ll(r.R,{rough:t?.35:.5});o.userData.u.uC1.value.set(t?"#77787B":"#F1F0ED"),r.mats.add(o);let c=e.rects.map(Wo).map(y=>y.filter(v=>v[1]<.001).map(v=>v[0])).filter(y=>y.length>1).map(y=>[Math.min(...y),Math.max(...y)]).sort((y,v)=>y[0]-v[0]),l=[];for(let y of c)l.length&&Math.abs(l[l.length-1][1]-y[0])<1e-4?l[l.length-1][1]=y[1]:l.push([...y]);if(!l.length)continue;let h=[],d=[],u=[],f=[],p=[],_=e.n,m=(y,v,T)=>[e.O[0]+e.U[0]*y+_[0]*T,v,e.O[2]+e.U[2]*y+_[2]*T];for(let[y,v]of l){let T=(E,b,M)=>{let C=h.length/3;E.forEach((A,P)=>{h.push(...A),d.push(...b),u.push(0,0),f.push(...this.luv(e,M[P][0],M[P][1]))}),p.push(C,C+1,C+2,C,C+2,C+3)};T([m(y,0,s),m(v,0,s),m(v,i,s),m(y,i,s)],_,[[y,.02],[v,.02],[v,.09],[y,.09]]),T([m(y,i,s),m(v,i,s),m(v,i,0),m(y,i,0)],[0,1,0],[[y,.16],[v,.16],[v,.16],[y,.16]]);for(let[E,b]of[[y,-1],[v,1]])T(b>0?[m(E,0,s),m(E,0,0),m(E,i,0),m(E,i,s)]:[m(E,0,0),m(E,0,s),m(E,i,s),m(E,i,0)],[e.U[0]*b,0,e.U[2]*b],[[E,.05],[E,.05],[E,.09],[E,.09]])}let g=new qt;for(let[y,v,T]of[["position",h,3],["normal",d,3],["uv",u,2],["lm",f,2]])g.setAttribute(y,new nt(v,T));g.setIndex(p);let x=new Je(g,o);x.layers.enable(1),x.receiveShadow=!0,this.g.add(x)}}decors(){this.dec={}}chapeaux(){let e=[],t=this.P.pente,i=this.P.DX,s=a=>Math.min(2.25,Math.max(.85,Math.min(t.a[0]+t.a[1]*a,t.b[0]+t.b[1]*a)));for(let[a,o,c]of[["rdc",-.3,9.62],["et",i+1.3,i+9.62]]){let l=Object.values(this.P.rooms).filter(p=>p.niv===a).map(p=>p.poly),h=new Set([o,c]),d=new Set(a==="et"?[.25,7.1,1.2,1.8,2.4,4.9,5.5,6.1]:[-.35,7.8,9.2]);l.forEach(p=>p.forEach(_=>{h.add(_[0]),d.add(_[1])}));for(let p of Object.values(this.P.windows))this.P.rooms[p.room].niv===a&&(p.axe==="x"?d:h).add(p.s[0]).add(p.s[1]);let u=[...h].sort((p,_)=>p-_),f=[...d].sort((p,_)=>p-_);for(let p=0;p<u.length-1;p++)for(let _=0;_<f.length-1;_++){let m=(u[p]+u[p+1])/2,g=(f[_]+f[_+1])/2;if(l.some(C=>Os(C,m,g))||a==="rdc"&&g>7.8&&(m<4.45||m>6))continue;let[x,y,v,T]=[u[p],f[_],u[p+1],f[_+1]],E=a==="et"?s:()=>2.25,b=E(y),M=E(T);e.push(x,b,y,x,M,T,v,M,T,x,b,y,v,M,T,v,b,y)}}let r=new qt;r.setAttribute("position",new nt(e,3)),this.chap=new Je(r,new pn({color:"#3A3F41",toneMapped:!1,side:St})),this.chap.visible=!1,this.s.add(this.chap)}dehors(){this.mDeh={uniforms:Dr};for(let e of["mCap","mGr"])this[e]={color:new Ce};this.s.add(this.ext),this.ext.userData.pret=()=>{this.R&&(this.R.n=0)}}geoTampon(e,t,i,s,r){let a=new Uint16Array(e.v),o=new Int8Array(e.v),c=new Uint8Array(e.v),l=new Int16Array(e.v),h=new Float32Array(t.nv*3),d=new Float32Array(t.nv*3);for(let f=0;f<t.nv;f++){let p=(t.v0+f)*16;for(let _=0;_<3;_++)h[f*3+_]=i[_]+a[p/2+_]/65535*s[_],d[f*3+_]=o[p+8+_]/127}let u=new qt;if(u.setAttribute("position",new Wt(h,3)),u.setAttribute("normal",new Wt(d,3)),r){let f=new Uint8Array(t.nv*4);for(let p=0;p<t.nv;p++)for(let _=0;_<4;_++)f[p*4+_]=c[(t.v0+p)*16+12+_];u.setAttribute("lum",new Wt(f,4,!0))}else{let f=new Uint8Array(t.nv),p=new Float32Array(t.nv*2);for(let _=0;_<t.nv;_++){let m=(t.v0+_)*16;f[_]=c[m+6],p[_*2]=l[m/2+6]/2048,p[_*2+1]=l[m/2+7]/2048}u.setAttribute("ao",new Wt(f,1,!0)),u.setAttribute("uv",new Wt(p,2))}return u.setIndex(new Wt(e.i.slice(t.i0,t.i0+t.ni),1)),u}equipements(){let e=this.D.equip,t=this.D.maille("equip"),i={pvc:["#F2F3F3",.32,0],blanc:["#F1F0EC",.4,0],radiateur:["#F4F4F2",.3,0],porte:["#EFEEEA",.42,0],front_bas:["#A6AEB5",.42,0],front_haut:["#737C80",.45,0],caisson:["#E9EAE8",.5,0],plan:["#2A282A",.33,0],inox:["#9FA09E",.36,1],chrome:["#DADBDD",.1,1],noir:["#121214",.1,0],email:["#F5F5F3",.1,0],alu:["#A9ABAC",.55,.35],plastique:["#EFEFEC",.4,0],miroir:["#F2F5F5",.03,1],tablier:["#8F8C88",.3,0],gris:["#77797B",.5,0],gc:["#41474D",.45,.2],enduit:["#D9CDB8",.95,0],caillebotis:["#4A4E52",.6,.4],joint:["#33343a",.7,0],bois_e:["#8A6240",.44,0,1,"#4E3220"],marche:["#B08A5E",.42,0,1,"#7C5A38"],laiton:["#C29A55",.28,1],poutre:["#EDECE6",.86,0,3],poutre_i:["#EDECE6",.86,0,4],poutre_z:["#EDECE6",.86,0,5],jaune_t:["#DDAE33",.95,0],front_sdb:["#80563A",.44,0,1,"#4A2F1D"],plan_s:["#E7E1D6",.24,0,2,"#B8694A"],terre:["#B06A48",.75,0],limon:["#EFEDE8",.5,0]};Object.assign(i,{marche:["#5A3024",.3,0,1,"#2E1712"],bois_e:["#B98A58",.42,0,1,"#85592F"],bois_v:["#BE8650",.44,0,1,"#8F5C33"],velb:["#6F4B30",.45,0,1,"#452A18"],acier:["#A5A29C",.34,.85],mortier:["#DDE2DC",.6,0],noirmat:["#27272A",.75,0],spot:["#F4F1EA",.4,0],rouge:["#A3122A",.35,0],rouge_t:["#B5123F",.9,0],rid:["#2C232B",.92,0],depoli:["#CBD2CD",.28,0],etag:["#7E4A33",.48,0,1,"#54301F"],hab1:["#1B1B21",.95,0],hab2:["#3A3E46",.95,0],hab3:["#8B8070",.95,0],hab4:["#3F5063",.95,0],hab5:["#5A3A44",.95,0],hab6:["#D8D2C6",.95,0],cable:["#C01A2B",.35,0],moul:["#8C8A84",.4,0],pierre_e:["#DCCDAE",.95,0],verre_e:["#6d7a78",.1,0]});for(let a of e.g){let o=i[a.m]||["#ccc",.5,0],c=this.pieces[a.r],l=Md(c.R,{color:o[0],roughness:o[1],metalness:o[2],envMapIntensity:1},o[3]||0,this.tex.bois);o[4]&&l.userData.u.uC3.value.set(o[4]),c.mats.add(l),(this.fix[a.m]=this.fix[a.m]||[]).push(l);let h=new Je(this.geoTampon(t,a,e.lo,e.sc,!0),l);h.castShadow=!["joint","caillebotis","miroir","gc"].includes(a.m),h.receiveShadow=!0,h.layers.enable(1),h.userData={equip:a.m,room:a.r},this.g.add(h),a.m==="miroir"&&(this.miroirSdb=h,h.material=Ul(),h.userData.n=new N(0,0,-1))}let s=new Wi({color:"#dfe9ea",roughness:.03,transparent:!0,opacity:.1,depthWrite:!1});this.mDep=new pn({color:"#E8EEF0",transparent:!0,opacity:.93}),this.vitres=[];let r=this.pave();for(let a of this.D.vitres){if(a.pave){let[f,p]=a.p,[_,m,g]=a.pave,x=Math.abs(f[0]-p[0])<.01,y=Math.abs(x?p[1]-f[1]:p[0]-f[0]),v=p[2]-f[2],T=r.clone();T.normalMap=r.normalMap,this.pieces[a.room].mats.add(T);for(let E of[1,-1]){let b=new hi(y,v),M=b.attributes.uv;for(let P=0;P<M.count;P++)M.setXY(P,M.getX(P)*_,M.getY(P)*m);let C=new Je(b,T),A=E*(g/2-.012);C.position.set((f[0]+p[0])/2+(x?A:0),(f[2]+p[2])/2,(f[1]+p[1])/2+(x?0:A)),C.rotation.y=x?E*Math.PI/2:E>0?0:Math.PI,C.layers.enable(1),C.renderOrder=3,this.g.add(C),this.vitres.push(C)}continue}if(a.q){let f=new qt;f.setAttribute("position",new nt(a.q.flatMap(m=>[m[0],m[2],m[1]]),3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals();let p=s.clone();p.side=St;let _=new Je(f,p);_.layers.enable(1),this.pieces[a.room].mats.add(p),_.renderOrder=3,this.g.add(_),this.vitres.push(_);continue}let[o,c]=a.p,l=Math.hypot(c[0]-o[0],c[1]-o[1]),h=c[2]-o[2],d=a.depoli?this.mDep:s.clone(),u=new Je(new hi(l,h),d);u.position.set((o[0]+c[0])/2,(o[2]+c[2])/2,(o[1]+c[1])/2),u.rotation.y=Math.abs(o[0]-c[0])<.01?Math.PI/2:0,d.side=St,u.layers.enable(1),a.depoli||this.pieces[a.room].mats.add(d),u.renderOrder=3,this.g.add(u),this.vitres.push(u)}}pave(){let t=document.createElement("canvas");t.width=t.height=128;let i=t.getContext("2d"),s=i.createImageData(128,128),r=(o,c)=>{let l=(o+128)%128/128*2-1,h=(c+128)%128/128*2-1,d=Math.pow(Math.max(0,1-Math.pow(Math.abs(l),7)),.5)*Math.pow(Math.max(0,1-Math.pow(Math.abs(h),7)),.5);return d*9+Math.sin(l*9+Math.sin(h*3))*1.1*d+Math.sin(h*7+l*2)*.7*d};for(let o=0;o<128;o++)for(let c=0;c<128;c++){let l=r(c+1,o)-r(c-1,o),h=r(c,o+1)-r(c,o-1),d=Math.hypot(l,h,2),u=(o*128+c)*4;s.data[u]=127-l/d*110,s.data[u+1]=127+h/d*110,s.data[u+2]=127+2/d*127,s.data[u+3]=255}i.putImageData(s,0,0);let a=new li(t);return a.wrapS=a.wrapT=Gi,a.anisotropy=8,new Wi({color:"#D3E0DA",roughness:.1,metalness:0,transparent:!0,opacity:.42,depthWrite:!1,normalMap:a,normalScale:new De(1.1,1.1)})}porteAncienne(e,t,i,s,r,a){t.visible=!1;let o=fi(r.R,{color:"#8A6242",roughness:.72},{tex:this.tex.bois,ech:1,c2:"#4B3020",genre:2,rel:.0016});r.mats.add(o);let c=(d,u,f,p,_,m,g,x)=>{let y=a(new xi(d,u,f)),v=y.attributes.position,T=y.attributes.uv;for(let b=0;b<v.count;b++)T.setXY(b,(g?v.getY(b):v.getX(b))+x*.37,(g?v.getX(b):v.getY(b))+x*.71);let E=new Je(y,o);E.position.set(p,_,m),E.castShadow=E.receiveShadow=!0,E.layers.enable(1),e.add(E)},l=[.19,.23,.17,.22,.19].map(d=>d*i),h=0;l.forEach((d,u)=>{c(d-.005,2.02-.006*(u%3),s-.012,h+d/2,1.017,u%2*.002,0,u+1),h+=d}),c(i,2,.012,i/2,1.012,0,0,9);for(let d of[.3,1.02,1.76])c(i-.04,.12,.022,i/2,d,-(s/2+.004),1,d*5)}fairePortes(){this.mPorte=[];for(let[e,t]of Object.entries(this.P.doors)){let i=t.s[1]-t.s[0]-.012,s=.04,r=this.pieces[t.dir>0?t.rooms[1]:t.rooms[0]],a=fi(r.R,{color:"#EFEEEA",roughness:.42});a.userData.porte=1,r.mats.add(a),e!=="p_gre"&&this.mPorte.push(a);let o=fi(r.R,{color:"#BDBFC1",roughness:.32,metalness:1});r.mats.add(o);let c=new Qt,l=v=>(v.setAttribute("ao",new Wt(new Float32Array(v.attributes.position.count).fill(.95),1)),v),h=new Je(l(new xi(i,2.025,s)),a);if(h.position.set(i/2,2.025/2+.007,0),h.castShadow=!0,h.receiveShadow=!0,h.layers.enable(1),c.add(h),e==="p_gre")this.porteAncienne(c,h,i,s,r,l);else for(let v of[1,-1])for(let[T,E]of[[.13,.86],[1.04,1.92]])for(let[b,M,C,A]of[[i/2,T,i-.24,.022],[i/2,E,i-.24,.022],[.12,(T+E)/2,.022,E-T+.022],[i-.12,(T+E)/2,.022,E-T+.022]]){let P=new Je(l(new xi(C,A,.014)),a);P.position.set(b,M,v*(s/2+.004)),P.receiveShadow=!0,P.layers.enable(1),c.add(P)}for(let v of[1,-1]){let T=new Je(l(new xi(.04,.2,.006)),o);T.position.set(i-.055,1.02,v*(s/2+.003));let E=new Je(l(new lr(.0095,.0095,.05,14)),o);E.rotation.x=Math.PI/2,E.position.set(i-.055,1.05,v*(s/2+.025));let b=new Je(l(new cr(.0095,.11,4,12)),o);b.rotation.z=Math.PI/2,b.position.set(i-.115,1.05,v*(s/2+.052)),c.add(T,E,b)}let d=t.hinge==="a"?t.s[0]+.006:t.s[1]-.006,u=t.hinge==="a"?1:-1,f=t.dir>0?t.f[1]-s/2-.004:t.f[0]+s/2+.004;t.axe==="y"?c.position.set(d,0,f):c.position.set(f,0,d);let p=t.axe==="y"?u>0?0:Math.PI:u>0?-Math.PI/2:Math.PI/2,_=t.axe==="x"?t.dir:0,m=t.axe==="y"?t.dir:0,x=Math.atan2(-m,_)-p;for(;x>Math.PI;)x-=2*Math.PI;for(;x<-Math.PI;)x+=2*Math.PI;c.userData={porte:e},c.traverse(v=>{v.userData.porte=e});let y=t.o??1;this.portes[e]={G:c,ferme:p,dl:x*.985,o:y,cible:y,d:t},c.rotation.y=p+x*.985*y,this.s.add(c)}}soleil(){let e=this.sol=new qn("#FFE3BD",0);e.castShadow=!0,e.shadow.mapSize.set(this.mobile?2048:2560,this.mobile?2048:2560);let t=e.shadow.camera;t.left=-7.2,t.right=7.2,t.top=6.2,t.bottom=-6.2,t.near=.5,t.far=38,e.shadow.bias=-9e-4,e.shadow.normalBias=this.mobile?.034:.022,e.shadow.radius=3,this.alS=40*Math.PI/180,this.solP=new N,this.s.add(e,e.target);let i=this.P.DX;for(let[s,r,a,o,c,l]of[[5,8,2.1,3.7,.3,2.72],[5,4.5,7.1,7,.3,2.72],[3.35,5.2,7.86,2.2,.28,2.68],[.3,8,9.5,3.6,6.6,3.2],[.3,8,i+9.48,3.6,3.7,1.8]]){let h=new Je(new xi(s,c,r),new pn);h.position.set(a,l,o),h.castShadow=!0,h.material.colorWrite=!1,h.material.depthWrite=!1,h.material.shadowSide=qi,this.s.add(h)}}rives(){let e=this.P.pente,t=this.P.DX,i=Math.atan(e.a[1]);for(let[s,r]of[[t+9.37,0],[9.37,this.P.SOL||2.94]])for(let a of[1,-1]){let o=new Je(new xi(.52,.24,4.6),new pn),c=a>0?1.95:5.4;o.position.set(s,r+(a>0?e.a[0]+e.a[1]*c:e.b[0]+e.b[1]*c)+.17,c),o.rotation.x=-a*i,o.castShadow=!0,o.material.colorWrite=!1,o.material.depthWrite=!1,o.material.shadowSide=qi,this.s.add(o)}}majLumiere(){let e=this.mode,t=dt.uW.value,i=e==="soir";e==="jour"&&t.set(1,1,0,0),e==="soleil"&&t.set(1,1,1.5,0),i&&t.set(.012,.012,0,this.plafonniers===!1?.05:.34),this.sol.intensity=e==="soleil"?3.2*1.5:0,dt.uCe.value.set(i?"#FFE8D0":"#FFDDB8");for(let r of this.fix.spot||[])r.emissive.set("#FFE2BE"),r.emissiveIntensity=i&&this.plafonniers!==!1?3.2:0;dt.uCj.value.set(i?"#9fb6e8":e==="soleil"?"#fdfcff":"#fdfdfb"),this.pieces.cui.R.uEx.value=i&&this.plafonniers!==!1?.5:0;for(let r of["hall","sdb","wc","dre","sas"])this.pieces[r].R.uEx.value=i?r==="hall"&&this.plafonniers!==!1?.34:0:r==="hall"?.02:r==="sas"?.03:.05;let s=this.mDeh.uniforms;this.kDeh=i?.75:e==="soleil"?1.35:1.25,s.n.value=i?1:0,this.ext.userData.nuit(i),s.c.value.set(e==="soleil"?"#fff6e6":"#ffffff"),this.mCap.color.set(i?"#070b14":"#dfe9f2"),this.mGr.color.set(i?"#050607":"#5b6a44"),this.mDep.color.set(i?"#1a2130":"#F3F7F8"),this.r.shadowMap.needsUpdate=!0,this.lampes(),this.rebond();for(let r in this.pieces)this.pieces[r].vide||this.sale.add(r)}lampes(){let e=[];for(let t of this.items.values()){let i=t.def;if(!i.lampe)continue;let s=t.on!==void 0?t.on:this.mode==="soir";for(let h of t.papier)h.emissive.set("#FFC98C"),h.emissiveIntensity=s?this.mode==="soir"?4.6:1.1:0;if(!s||this.niveau&&this.pieces[t.room]&&this.pieces[t.room].niv!==this.niveau)continue;let[r,a,o,c]=i.lampe,l=Wb(r,o,-a).applyMatrix4(t.G.matrixWorld);e.push([l,c,t.room])}for(let t=0;t<$n;t++){let i=e[t];if(i){dt.uLP.value[t].set(i[0].x,i[0].y,i[0].z,i[1]*(this.mode==="soir"?.95:.16));let s=this.cLa=this.cLa||new Ce("#FFD3A4");dt.uLC.value[t].set(s.r,s.g,s.b,this.pieces[i[2]]?this.pieces[i[2]].R.uRo.value:-9)}else dt.uLC.value[t].w=-99}this.nbL=e}rebond(){let e={mur:.8,sol:.17,plafond:.84};for(let[t,i]of Object.entries(this.pieces)){let s=[0,0,0],r=0;for(let o of Object.values(this.surf)){if(o.room!==t||!["mur","sol","plafond"].includes(o.kind))continue;let c=o.rects.reduce((h,d)=>h+qb(d),0)*(o.kind==="sol"?1.25:1),l=o.moyCol||o.mat.userData.u.uC1.value;s[0]+=l.r*c,s[1]+=l.g*c,s[2]+=l.b*c,r+=e[o.kind]*c}let a=s.map(o=>Math.min(1.25,Math.max(.12,o/r)));{let o=(a[0]+a[1]+a[2])/3;i.R.uBo.value.setRGB(...a.map(c=>(c*.62+o*.38)*Math.pow(o,.35)))}}this.expos()}expos(){let e=dt.uW.value;for(let[i,s]of Object.entries(this.pieces)){let r=s.moy,a=s.R.uBo.value,o=e.w+s.R.uEx.value,c=r[0]*e.x+(r[1]*e.y+r[2]*e.z)*(a.r+a.g+a.b)/3+r[3]*o*.8;for(let h of this.nbL||[])h[2]===i&&(c+=h[1]*(this.mode==="soir"?.62:.16)*.34);this.mode==="soleil"&&i==="com"&&(c+=.05);let l=(this.mode==="soir"?.58:.98)*({cui:.9,hall:.84,sdb:.78,wc:.76,dre:.64,sas:.6}[i]||1);s.l=c,s.ex=l/Math.max(c,.0035)**.9*(this.mode==="soir"?.62**.9/.62:.03**.9/.03)}let t=["sej","cui","hall"].map(i=>this.pieces[i]).filter(Boolean);if(t.length===3){let i=Math.exp((Math.log(t[0].ex)*2.2+Math.log(t[1].ex)+Math.log(t[2].ex)*.6)/3.8);for(let s of t)s.ex=Math.exp(Math.log(i)*.86+Math.log(s.ex)*.14)}}capturer(e){let t=this.pieces[e];this.cube.position.copy(t.R.uPr.value);let i=this.r.toneMapping,s=this.r.toneMappingExposure,r=this.r.shadowMap.needsUpdate,a=this.r.clippingPlanes;this.r.clippingPlanes=[],this.r.toneMapping=ei;let o=[];this.chap.visible&&(this.chap.visible=!1,o.push(this.chap));let c=[],l=this.ext.visible;this.ext.visible=!0;{let d=this.mode==="soir"?.02:this.mode==="soleil"?1.15:.95;this.mDeh.uniforms.k.value=d*.85,Dr.g.value=.25,this.mCap.color.set("#dfe9f2").multiplyScalar(d),this.mGr.color.set("#5b6a44").multiplyScalar(d),this.mDep.color.set("#F3F7F8").multiplyScalar(d)}this.cube.update(this.r,this.s),Dr.g.value=1,this.ext.visible=l,c.forEach(d=>d.visible=!1),o.forEach(d=>d.visible=!0),this.r.clippingPlanes=a,this.r.toneMapping=i;let h=this.pm.fromCubemap(this.cible.texture);t.env&&t.env.dispose(),t.env=h,this.calibrer(t);for(let d of t.mats)d.isShaderMaterial||(d.envMap=h.texture,d.userData.neuf!==1&&(d.needsUpdate=!0,d.userData.neuf=1));for(let d of Object.values(this.pieces))if(!d.env)for(let u of d.mats)!u.isShaderMaterial&&!u.envMap&&(u.envMap=h.texture,u.needsUpdate=!0,u.userData.neuf=1);this.secours=h.texture;for(let d of this.items.values())this.pieces[d.room].env||this.lierPiece(d)}pieceDe(e,t){for(let[i,s]of Object.entries(this.P.rooms))if(i!=="cgb"&&i!=="cag"&&Os(s.poly,e,t))return i;return null}appliquerMotif(e,t){let i=e.mat.userData.u;i.uTy.value=t.t,i.uC1.value.set(t.c1||"#EDECE8"),i.uC2.value.set(t.c2||"#ffffff"),i.uPa.value.set(...t.p||[0,0,0,0]),[16,17].includes(t.t)&&e.w&&(i.uPa.value.z=e.w*(t.pos??.5)),t.t===5?i.uTex.value=this.tex.bois:t.tex&&this.tex[t.tex]&&(i.uTex.value=this.tex[t.tex]),e.kind==="mur"&&(e.mat.envMapIntensity=[5,6,13].includes(t.t)?1:.45),t.r?i.uRu.value=t.r:e.kind==="mur"&&(i.uRu.value=t.t===5?.5:t.t===13?.26:t.t===6?.18:[14,15,17].includes(t.t)?.93:.86);let s=i.uC1.value,r=i.uC2.value,a={1:.42,2:.5,3:.3,4:.42,5:.45,7:.5,8:.5,10:.12,11:.5,12:.4,14:.35,16:.15,17:.35,18:.3}[t.t]||0;e.moyCol=s.clone().lerp(r,a)}defMeuble(e){return this.D.meubles[e]}maillesMeuble(e){if(this.cacheM=this.cacheM||{},this.cacheM[e])return this.cacheM[e];let t=this.D.meubles[e],i=this.D.maille("m_"+e);return this.cacheM[e]=t.g.map(s=>({m:s.m,geo:this.geoTampon(i,s,t.lo,t.sc,!1)}))}materiau(e,t,i,s){let r=this.tex,a={metal:["#2B2B2C",.44,0],laiton:["#C29A55",.3,1],chrome:["#D6D7D9",.14,1],blanc:["#EFEDE8",.32,0],noir:["#1A1A1B",.38,0],terre:["#B06A48",.8,0],ceram:["#E9E2D5",.35,0],feuille:["#46653A",.48,0],feuille2:["#5C7A45",.48,0],tige:["#6B5A3E",.8,0],feuille3:["#76855A",.6,0],feuille4:["#93A07C",.6,0],paille:["#D9C6A5",.9,0],toile:["#F4F2EE",.9,0],flamme:["#FFB765",.6,0],papier:["#F6EDDD",.9,0],ecran:["#08090B",.08,0],rotin:["#C39A62",.7,0],livre1:["#A65B3C",.7,0],livre2:["#5E6B52",.7,0],livre3:["#D9CFBC",.7,0],livre4:["#3F4A56",.7,0],terreau:["#33291F",1,0],miroir:["#F2F5F5",.03,1],inox:["#7F8385",.42,.6],turq:["#2E8C8E",.6,0],rose:["#C4566A",.7,0],feuille_s:["#23402C",.5,0],feuille_c:["#AFC48C",.55,0],feuille_j:["#93A03E",.5,0],orange:["#DB4A1C",.38,0],jaune:["#E6C430",.4,0],rouge:["#B3202B",.35,0],gris:["#565A5C",.5,.2],depoli:["#C9D6D0",.16,0],jean:["#5B728C",.95,0],beige:["#C3AE8E",.95,0],sapin:["#17362D",.95,0],emeraude:["#1C7A52",.3,0],creme:["#D3CBBB",.95,0],marine:["#1B243A",.95,0],gris_c:["#A9A8AE",.45,.2],bambou2:["#A8793F",.7,0],nervure:["#9DB888",.5,0]},o=(h,d,u=1)=>fi(s,{color:d,roughness:.94},{tex:h==="boucle"?r.boucle:r.lin,ech:(h==="boucle"?5.5:4)*u,genre:1,rel:h==="boucle"?.0055:.0016});if(e==="tissu")return o(t.tex||"lin",i.tissu||(t.lit===1?"#B7AB98":"#CDBfA8"));if(e==="tissu2")return o("lin",i.tissu2||"#A95F42");if(e==="tissu3")return o("lin",t.lit===1?i.drap||"#F6F2EA":i.tissu3||"#E9E1D2");if(e==="drap")return o("lin",i.drap||"#F1EDE4",1.3);if(e==="bois"||e==="bois2"){let h=i.bois||["#C8A478","#A17C50"],d=h[0]==="#EEEBE4"||h[0]==="#38332F";return fi(s,{color:h[0],roughness:d?.42:.46},{tex:r.bois,ech:.9,c2:h[1],genre:2,rel:3e-4})}if(e==="tapis")return fi(s,{color:"#fff",roughness:.96},{tex:this.texTapis(i.tapis||"berbere",i.tissu||"#E9E1D2",i.tissu2||"#6B5344",t.dim[0]/t.dim[1],t.id==="tapis_r"),genre:3});if(e==="miroir")return Ul();if(e==="art")return fi(s,{color:"#fff",roughness:.6},{tex:this.texArt(i.art||0),genre:3});if(e==="verre")return Object.assign(fi(s,{color:"#dfe9ea",roughness:.03}),{transparent:!0,opacity:.2,depthWrite:!1});if(e==="maille")return Object.assign(fi(s,{color:i.maille||"#9AA0A4",roughness:.9},{tex:r.lin,ech:9,genre:1}),{transparent:!0,opacity:.8,side:St});if(e==="zebre")return fi(s,{color:"#fff",roughness:.42},{tex:this.texZebre(),ech:1.05,genre:4,rel:0});if(e==="mosaique")return fi(s,{color:"#fff",roughness:.34},{tex:this.texMosa(),ech:4.6,genre:4,rel:0});if(e==="cannage"||e==="bambou"){let h=e==="bambou",d=fi(s,{color:h?"#D3A768":"#E0C596",roughness:.62},{tex:this.texCanne(h),ech:h?30:36,genre:4});return d.alphaTest=.5,d.side=St,d}if(e==="ecran_a"||e==="lueur")return new Mt({uniforms:{f:Ol,k:{value:e==="lueur"?1:0}},side:St,vertexShader:"varying vec3 q; void main(){ q=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 q; uniform float f,k; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float r(vec2 p,vec2 a,vec2 b){ vec2 s=step(a,p)*step(p,b); return s.x*s.y; } void main(){ vec3 c; if(k>.5) c=vec3(.16,.22,.95)*.55; else { vec2 p=vec2(q.x/.86+.5,(q.y-.872)/.376); c=vec3(.10,.13,.20); float g=r(p,vec2(.02,.09),vec2(.60,.97)); c=mix(c,vec3(.86,.89,.93),g); vec2 l=vec2(p.x*9.,p.y*26.); float t=g*step(.10,p.x)*step(p.x,.10+.34*h(vec2(floor(l.y),3.))+.05)*step(.35,fract(l.y))*step(.16,p.y)*step(p.y,.86); c=mix(c,vec3(.45,.49,.56),t*.8); c=mix(c,vec3(.16,.44,.78),r(p,vec2(.02,.92),vec2(.60,.97))); float d=r(p,vec2(.63,.09),vec2(.985,.97)); c=mix(c,vec3(.045,.05,.065),d); float u=d*step(.66,p.x)*step(p.x,.68+.27*h(vec2(floor(l.y),8.)))*step(.45,fract(l.y)); vec3 w=h(vec2(floor(l.y),5.))<.4?vec3(.35,.75,.55):h(vec2(floor(l.y),6.))<.5?vec3(.85,.62,.30):vec3(.5,.62,.85); c=mix(c,w,u*.8); c*=.82; } gl_FragColor=vec4(c*f,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});if(e==="flamme")return new Mt({transparent:!0,depthWrite:!1,blending:mr,uniforms:{f:Ol},vertexShader:"varying vec2 q; void main(){ q=vec2(position.x/.145,(position.y-.42)/.36); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 q; uniform float f; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p),g=fract(p); g=g*g*(3.-2.*g); return mix(mix(h(i),h(i+vec2(1,0)),g.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),g.x),g.y); } void main(){ vec2 p=q; float w=n(vec2(p.x*2.2,p.y*2.6-1.3))-.5+(n(vec2(p.x*5.,p.y*5.5+4.))-.5)*.45; p.x+=w*.55*smoothstep(0.,.6,p.y); float l=0.; for(int i=0;i<5;i++){ float k=float(i),c=-.62+.31*k+(h(vec2(k,2.))-.5)*.16,H=.48+.42*h(vec2(k,7.))*(1.-abs(c)*.6),y=p.y/H; float r=.21*(1.-y)*sqrt(clamp(y*6.,0.,1.)); l+=smoothstep(0.,1.,1.-abs(p.x-c)/max(r,.001))*step(0.,y)*step(y,1.)*(1.-y*.55); } float b=smoothstep(.10,0.,abs(p.y-.03))*smoothstep(1.,.7,abs(q.x))*(.5+.8*n(vec2(q.x*14.,3.))); l=min(l,1.3); vec3 c=mix(vec3(1.,.16,.02),vec3(1.,.62,.16),smoothstep(.1,.7,l)); c=mix(c,vec3(1.,.88,.55),smoothstep(.75,1.25,l)); gl_FragColor=vec4((c*l*1.15+vec3(1.,.25,.04)*b)*f,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});let c=a[e]||["#999",.6,0],l=fi(s,{color:e==="metal"&&i.metal||c[0],roughness:c[1],metalness:c[2]});return(e.startsWith("feuille")||e==="paille")&&(l.side=St),e==="flamme"&&(l.emissive.set("#FF9A3D"),l.emissiveIntensity=.12),l}uvObjet(e,t,i){let s=e.attributes.position,r=e.attributes.uv;if(i.tapis)for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i.dim[0]+.5,s.getZ(a)/i.dim[1]+.5);else for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/(i.dim[0]-.03)+.5,s.getY(a)/(i.dim[2]-.03)+.5)}poser(e){let t=this.items.get(e.i),i=this.D.meubles[e.t];if(!i)return;i.id=e.t;let s=e.t+JSON.stringify(e.c||{})+(e.r5||"");if(t&&t.cle!==s&&(this.oter(e.i),t=null),!t){let c=new Qt,l=this.pieceDe(e.x,e.y)||"sej";t={G:c,def:i,cle:s,papier:[],mats:[],room:l,R:Dl()},Object.assign(t.R.uRo,{value:0});let h=t.R;for(let{m:d,geo:u}of this.maillesMeuble(e.t)){let f=this.materiau(d,i,{...i.c0||{},...e.c||{}},h);(d==="tapis"||d==="art")&&!u.userData.fait&&(this.uvObjet(u,1,i),u.attributes.uv.needsUpdate=!0,u.userData.fait=1);let p=new Je(u,f);p.castShadow=!i.tapis,p.receiveShadow=!0,p.userData.item=e.i,d==="papier"&&i.lampe&&(t.papier.push(f),p.castShadow=!1),d==="miroir"&&(t.miroir=p),t.mats.push(f),c.add(p),i.mur!==void 0&&e.t.startsWith("rideaux")&&(f.side=St)}if(i.omb){let d=this.D.lire("o_"+e.t),u=new Ii(new Uint8Array(d),48,48,vr);u.magFilter=u.minFilter=vt,u.unpackAlignment=1,u.needsUpdate=!0;let[f,p,_,m]=i.omb,g=new hi(_-f,m-p),x=i.mur!==void 0,y=new Mt({transparent:!0,depthWrite:!1,uniforms:{t:{value:u},k:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float k; varying vec2 u; void main(){ float a=texture2D(t,u).r; a=mix(1.,a*a*.35+a*.65,k); gl_FragColor=vec4(vec3(a),1.); }",blending:gr,premultipliedAlpha:!0,toneMapped:!1}),v=new Je(g,y);x?v.position.set((f+_)/2,(p+m)/2,.0012):(v.rotation.x=-Math.PI/2,v.position.set((f+_)/2,.0025,-(p+m)/2)),v.renderOrder=1,v.raycast=()=>{},t.omb=v,i.tapis&&(y.uniforms.k.value=.5),c.add(v)}this.items.set(e.i,t),this.gm.add(c)}t.e=e,t.on=e.on;let r=t.G;r.position.set(e.x,(i.plafond?this.hauteur(this.pieceDe(e.x,e.y)||"sej",e.x,e.y)-.002:0)+(e.z||0),e.y),r.rotation.y=-(e.r||0)*Math.PI/180;let a=e.s||[1,1,1];r.scale.set(a[0]*(e.m?-1:1),a[2],a[1]),r.updateMatrixWorld(!0);let o=this.pieceDe(e.x,e.y)||this.pieceDe(e.x+Math.sin(-r.rotation.y)*-.1,e.y+Math.cos(r.rotation.y)*.1)||t.room;if(t.room=o,r.visible=!this.niveau||this.pieces[o].niv===this.niveau,this.lierPiece(t),t.omb&&i.mur===void 0){let c=[...this.items.values()].some(l=>l!==t&&l.def.tapis&&Math.hypot(l.e.x-e.x,l.e.y-e.y)<Math.max(...l.def.dim)*.62);t.omb.position.y=((i.tapis?.001:c?.0148:.0025)+(e.z?.0012:0))/a[2]}return t}lierPiece(e){let t=this.pieces[e.room];if(!t)return;let i=e.R;i.uRo.value=t.R.uRo.value,i.uBn.value.copy(t.R.uBn.value),i.uBx.value.copy(t.R.uBx.value),i.uPr.value.copy(t.R.uPr.value),i.uKi.value=t.R.uKi.value,i.uMo.value.copy(t.R.uMo.value);let s=1,r=this.surf["sol_"+e.room];if(r){let a=(o,c)=>{let l=Math.min(r.w-.05,Math.max(.05,o-r.O[0])),h=Math.min(r.h-.05,Math.max(.05,c-r.O[2])),d=this.lire(r,l,h),u=dt.uW.value;return d[0]*u.x+d[1]*u.y*.9+d[2]*u.z*.5+d[3]*(u.w+t.R.uEx.value)+.004};s=Math.min(1.7,Math.max(.62,(a(e.e.x,e.e.y)/a(t.centre[0],t.centre[1]))**.55))}e.k=s;for(let a of e.mats){if(a.isShaderMaterial)continue;let o=t.env?t.env.texture:this.secours;if(o&&a.envMap!==o){let c=!a.envMap;a.envMap=o,c&&(a.needsUpdate=!0)}a.envMapIntensity=s}}oter(e){let t=this.items.get(e);t&&(this.gm.remove(t.G),t.mats.forEach(i=>i.dispose()),t.omb&&(t.omb.material.uniforms.t.value.dispose(),t.omb.material.dispose(),t.omb.geometry.dispose()),this.items.delete(e))}ombres(){this.r.shadowMap.needsUpdate=!0}texTapis(e,t,i,s,r){this.cTap=this.cTap||{};let a=[e,t,i,s.toFixed(2),r].join();if(this.cTap[a])return this.cTap[a];let o=768,c=Math.round(o/s),l=document.createElement("canvas");l.width=o,l.height=c;let h=l.getContext("2d");h.fillStyle=t,h.fillRect(0,0,o,c),h.strokeStyle=h.fillStyle=i;let d=o/(r?1.6:2.3)*1;if(e==="berbere"){h.lineWidth=d*.016;let m=d*.36;h.beginPath();for(let g=-12;g<24;g++)for(let x of[1,-1]){let y=g*m,v=0;for(h.moveTo(y,v);v<c+20;){let T=v+14;y+=x*14*.72+Math.sin(v*.09+g*3)*.9,v=T,h.lineTo(y,v)}}h.stroke()}if(e==="raye"){for(let m=0;m<40;m++){let g=m*d*.11,x=[.045,.02,.07,.02][m%4]*d;h.globalAlpha=[.9,.45,.8,.3][m%4],h.fillRect(0,g,o,x)}h.globalAlpha=1}if(e==="bord"){let m=d*.09;if(r){h.lineWidth=d*.028;for(let g of[.44,.4])h.beginPath(),h.arc(o/2,c/2,o*g,0,7),h.stroke()}else h.lineWidth=d*.03,h.strokeRect(m,m,o-2*m,c-2*m),h.lineWidth=d*.01,h.strokeRect(m*1.55,m*1.55,o-3.1*m,c-3.1*m)}if(e==="kilim"||e==="kilim2"){let m=e==="kilim"?["#A9553A","#7F8F6B","#5A3E28","#C8A063",i]:["#2F5A4E","#B5623F","#C8A063","#5A3E28",i],g=r?13:Math.max(9,Math.round(o/64)),x=o/g,y=x/8,v=(M,C,A,P)=>{h.fillStyle=P;for(let F=-A;F<=A;F++){let B=(A-Math.abs(F))*2+1;h.fillRect(M-B*y/2,C+F*y-y/2,B*y,y+.6)}},T=o/4,E=c/Math.max(3,Math.round(c/(o/4)));for(let M=0;M*E<c+1;M++)for(let C=0;C<4;C++){let A=T*(C+.5),P=E*(M+.5),F=Math.floor(Math.min(T,E)/y/2)-1,B=(C+M)%4;v(A,P,F,m[B]),v(A,P,F-3,t),v(A,P,F-5,m[(B+1)%4]),v(A,P,Math.max(1,F-9),t),v(A,P,Math.max(1,F-11),m[(B+2)%4]);for(let[I,q]of[[0,0],[1,0],[0,1],[1,1]])v(A+(I-.5)*T,P+(q-.5)*E,4,m[(B+3)%4]),v(A+(I-.5)*T,P+(q-.5)*E,2,t)}let b=y*7;h.fillStyle=m[0],h.fillRect(0,0,o,b),h.fillRect(0,c-b,o,b),h.fillRect(0,0,b,c),h.fillRect(o-b,0,b,c),h.fillStyle=t;for(let M=0;M<o;M+=y*6)for(let C of[b*.5,c-b*.5])v(M+y*3,C,2,(M/y/6|0)%2?m[3]:t);for(let M=0;M<c;M+=y*6)for(let C of[b*.5,o-b*.5])v(C,M+y*3,2,(M/y/6|0)%2?m[3]:t);h.fillStyle=m[2],h.fillRect(b,b,o-2*b,y),h.fillRect(b,c-b-y,o-2*b,y),h.fillRect(b,b,y,c-2*b),h.fillRect(o-b-y,b,y,c-2*b)}if(e==="cadre"){let m=d*.3;h.fillRect(m,m,o-2*m,c-2*m)}if(e==="volutes"){let x=(o-o*.02)/3,y=(c-o*.02)/2,v=o*.01;h.fillStyle=i,h.fillRect(0,0,o,c);for(let T=0;T<2;T++)for(let E=0;E<3;E++){let b=v+E*x,M=v+T*y;h.save(),h.beginPath(),h.rect(b,M,x+.5,y+.5),h.clip(),h.fillStyle=t,h.fillRect(b,M,x+1,y+1);let C=b+x/2,A=M+y*.6;h.fillStyle=i,h.beginPath(),h.rect(b,M,x,A-M),h.clip();for(let[P,F,B]of[[-.27,-.12,.245],[.27,-.12,.245],[0,-.36,.27],[0,-.1,.24]])h.beginPath(),h.arc(C+P*x,A+F*y,B*x,0,7),h.fill();h.fillStyle=t,h.beginPath(),h.arc(C,A,x*.135,0,7),h.fill(),h.restore(),h.fillStyle=i,h.beginPath(),h.arc(C,A,x*.135,0,Math.PI),h.fill()}}if(e==="arcs"){let m=[[.3,.62,.4,.16],[.72,.4,.34,.17],[.52,1,.3,.12]];for(let[g,x,y,v]of m)h.lineWidth=d*v*.55,h.globalAlpha=.88,h.beginPath(),h.arc(o*g,c*x,c*y,Math.PI,0),h.stroke(),h.lineWidth=d*.02,h.beginPath(),h.arc(o*g,c*x,c*y*.45,Math.PI,0),h.stroke();h.globalAlpha=1}let u=h.getImageData(0,0,o,c),f=u.data,p=3;for(let m=0;m<f.length;m+=4){p=p*16807%2147483647;let g=m/4%o,x=m/4/o|0,y=(p/2147483647-.5)*20+(g&1^x&1?5:-5)+(x%3===0?-7:0);f[m]+=y,f[m+1]+=y,f[m+2]+=y}h.putImageData(u,0,0);let _=new li(l);return _.colorSpace=xt,_.anisotropy=8,this.cTap[a]=_}texZebre(){if(this.cZ)return this.cZ;let e=1024,t=512,i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d"),r=31,a=()=>(r=r*16807%2147483647)/2147483647;s.fillStyle="#AD8159",s.fillRect(0,0,e,t);let o=0;for(;o<t;){let l=.8+a()*2.3,h=a(),d=a()*6.28,u=a()*6.28;s.fillStyle=h<.44?`rgba(92,58,36,${.3+a()*.38})`:h<.72?`rgba(128,88,58,${.25+a()*.35})`:`rgba(206,166,122,${.2+a()*.3})`,s.beginPath();for(let f=0;f<=e;f+=32)s.lineTo(f,o+Math.sin(f/e*6.283+d)*2.2+Math.sin(f/e*12.566+u)*.9);for(let f=e;f>=0;f-=32)s.lineTo(f,o+l+Math.sin(f/e*6.283+d)*2.2+Math.sin(f/e*12.566+u)*.9);s.fill(),o+=l*(1+a()*1.1)}for(let l=0;l<2600;l++)s.fillStyle=`rgba(50,28,16,${.1+a()*.18})`,s.fillRect(a()*e,a()*t,8+a()*46,.8);let c=new li(i);return c.wrapS=c.wrapT=Gi,c.colorSpace=xt,c.anisotropy=8,this.cZ=c}texMosa(){if(this.cMo)return this.cMo;let e=8,t=64,i=document.createElement("canvas");i.width=i.height=e*t;let s=i.getContext("2d"),r=17,a=()=>(r=r*16807%2147483647)/2147483647;s.fillStyle="#8F887A",s.fillRect(0,0,e*t,e*t);let o=["#4C5048","#565A50","#5F6054","#474C49","#66655A","#535347"];for(let l=0;l<e;l++)for(let h=0;h<e;h++){let d=h*t+5+a()*1.5,u=l*t+5+a()*1.5,f=t-11;s.fillStyle=o[a()*6|0],s.beginPath(),s.roundRect(d,u,f,f,5),s.fill();let p=s.createLinearGradient(d,u,d+f,u+f);p.addColorStop(0,"rgba(255,255,240,.16)"),p.addColorStop(.5,"rgba(0,0,0,0)"),p.addColorStop(1,"rgba(0,0,0,.20)"),s.fillStyle=p,s.beginPath(),s.roundRect(d,u,f,f,5),s.fill()}let c=new li(i);return c.wrapS=c.wrapT=Gi,c.colorSpace=xt,c.anisotropy=8,this.cMo=c}texCanne(e){let t=e?"b":"c";if(this.cCa=this.cCa||{},this.cCa[t])return this.cCa[t];let i=128,s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d");r.fillStyle="#6d5230",e&&r.fillRect(0,0,i,i);let a=(c,l,h,d,u,f)=>{for(let p of[-i,0,i])for(let _ of[-i,0,i])r.strokeStyle="#5b4426",r.lineWidth=u+5,r.beginPath(),r.moveTo(c+p,l+_),r.lineTo(h+p,d+_),r.stroke(),r.strokeStyle=f,r.lineWidth=u,r.beginPath(),r.moveTo(c+p,l+_),r.lineTo(h+p,d+_),r.stroke()};if(e){for(let c=0;c<4;c++)a(c*32,0,c*32+64,i,13,"#f4e6cc"),a(c*32+64,0,c*32,i,13,"#ffffff");r.globalCompositeOperation="destination-out";for(let c=0;c<4;c++)for(let l=0;l<4;l++)r.beginPath(),r.arc(c*32+16,l*32+(c&1?16:0),4.5,0,7),r.fill()}else{for(let l of[0,64])a(l+10,0,l+10,i,9,"#ffffff"),a(l+30,0,l+30,i,9,"#f3e7d2"),a(0,l+10,i,l+10,9,"#fbf1e0"),a(0,l+30,i,l+30,9,"#ffffff");a(0,0,i,i,8,"#efe0c6"),a(0,64,64,i,8,"#efe0c6"),a(64,0,i,64,8,"#efe0c6"),a(i,0,0,i,8,"#f6ead6"),a(64,0,0,64,8,"#f6ead6"),a(i,64,64,i,8,"#f6ead6")}let o=new li(s);return o.wrapS=o.wrapT=Gi,o.colorSpace=xt,o.anisotropy=8,this.cCa[t]=o}film(){let i=document.createElement("canvas");i.width=960,i.height=640;let s=i.getContext("2d"),r=s.createLinearGradient(0,0,0,640);[[0,"#5f7f95"],[.35,"#d8c3a2"],[.55,"#e8a878"],[.75,"#c56a4a"]].forEach(([o,c])=>r.addColorStop(o,c)),s.fillStyle=r,s.fillRect(0,0,960,640),s.fillStyle="#fbe3b8",s.beginPath(),s.arc(640,270,46,0,7),s.fill(),[["#b9775c",360,60,.006],["#8f5a4c",420,52,.009],["#5f4a44",480,44,.007],["#33312f",545,30,.012]].forEach(([o,c,l,h],d)=>{s.fillStyle=o,s.beginPath(),s.moveTo(0,640);for(let u=0;u<=960;u+=8)s.lineTo(u,c+Math.sin(u*h+d*2)*l+Math.sin(u*h*2.7+d)*l*.35);s.lineTo(960,640),s.fill()});let a=new li(i);return a.colorSpace=xt,a.anisotropy=8,a}texArt(e){if(this.cArt=this.cArt||{},this.cArt[e])return this.cArt[e];if(e===9)return this.cArt[9]=this.film();if(e>9)return this.cArt[e]=this.affiche(e);let t=480,i=680,s=document.createElement("canvas");s.width=t,s.height=i;let r=s.getContext("2d");r.fillStyle="#F1EBDE",r.fillRect(0,0,t,i);let a=[["#B8694A","#2F3E46","#D9A441"],["#42573F","#C9AD92","#B8694A"],["#23304A","#A5BFCC","#DDB05C"],["#5E3040","#E0A98A","#2F3E46"]][e%4],o=(l,h,d,u,f)=>{r.fillStyle=f,r.fillRect(l,h,d,u)};if(r.lineCap="round",e%4===0&&(r.fillStyle=a[0],r.beginPath(),r.arc(240,270,130,Math.PI,0),r.lineTo(370,470),r.lineTo(110,470),r.fill(),r.fillStyle=a[2],r.beginPath(),r.arc(300,210,58,0,7),r.fill(),r.fillStyle=a[1],r.beginPath(),r.ellipse(200,520,150,26,-.08,0,7),r.fill()),e%4===1){r.strokeStyle=a[0],r.lineWidth=5;for(let l=0;l<3;l++){let h=170+l*70;r.beginPath(),r.moveTo(h,580),r.quadraticCurveTo(h-20+l*18,360,h-40+l*42,130+l*30),r.stroke(),r.fillStyle=l===1?a[2]:a[0];for(let d=0;d<8;d++){let u=d/8,f=h-40*u+l*42*u,p=560-430*u+l*30*u;for(let _ of[-1,1])r.save(),r.translate(f,p),r.rotate(_*.9-1.57),r.beginPath(),r.ellipse(34,0,36,11,0,0,7),r.fill(),r.restore()}}}if(e%4===2){for(let l=0;l<7;l++)r.fillStyle=[a[0],a[1],"#7F95A1"][l%3],r.globalAlpha=.92,r.beginPath(),r.moveTo(50,300+l*42),r.bezierCurveTo(160,230+l*50,300,390+l*28,430,290+l*44),r.lineTo(430,620),r.lineTo(50,620),r.fill();r.globalAlpha=1,r.fillStyle=a[2],r.beginPath(),r.arc(320,180,62,0,7),r.fill()}e%4===3&&(r.strokeStyle=a[0],r.lineWidth=9,r.beginPath(),r.moveTo(150,540),r.bezierCurveTo(60,320,250,300,220,180),r.bezierCurveTo(200,90,340,90,330,200),r.bezierCurveTo(320,330,400,380,320,540),r.stroke(),r.fillStyle=a[1],r.beginPath(),r.arc(165,250,64,0,7),r.fill(),r.fillStyle=a[2],r.fillRect(110,556,270,12));let c=new li(s);return c.colorSpace=xt,c.anisotropy=8,this.cArt[e]=c}affiche(e){let[t,i]={10:[1e3,590],11:[890,430],12:[620,920],13:[490,690],14:[490,690]}[e],s=document.createElement("canvas");s.width=t,s.height=i;let r=s.getContext("2d"),a=5,o=()=>(a=a*16807%2147483647)/2147483647,c=h=>{r.fillStyle=h,r.fillRect(0,0,t,i)};if(e===10){c("#101113"),r.fillStyle="#CFC8B8";for(let u of Sd){r.beginPath();for(let f=0;f<u.length;f+=2)r.lineTo(u[f]/1e3*t*.96+t*.02,u[f+1]/590*i*.94+i*.03);r.fill()}let h=[],d=[[[.08,.18],[.2,.12],[.31,.16],[.27,.27],[.22,.36],[.24,.44],[.17,.36],[.1,.28]],[[.24,.46],[.32,.52],[.31,.62],[.27,.8],[.25,.78],[.24,.6]],[[.3,.08],[.38,.05],[.4,.12],[.34,.18]],[[.45,.18],[.52,.14],[.56,.2],[.55,.28],[.47,.31],[.44,.27]],[[.45,.35],[.55,.34],[.61,.45],[.56,.58],[.53,.72],[.5,.66],[.49,.52],[.44,.45]],[[.56,.16],[.72,.09],[.9,.14],[.93,.22],[.84,.3],[.82,.4],[.76,.46],[.72,.38],[.68,.48],[.63,.36],[.57,.3]],[[.8,.62],[.88,.58],[.92,.66],[.88,.75],[.8,.72]],[[.76,.5],[.84,.53],[.82,.56],[.76,.54]]];for(let u of h)r.beginPath(),u.forEach(([f,p],_)=>{let m=u[(_+1)%u.length];for(let g=0;g<7;g++){let x=g/7,y=(f+(m[0]-f)*x+(o()-.5)*.012)*t,v=(p+(m[1]-p)*x+(o()-.5)*.018)*i;_+g?r.lineTo(y,v):r.moveTo(y,v)}}),r.closePath(),r.fill()}if(e===11&&(c("#ECEAE4"),r.fillStyle="#C8302C",r.font="900 190px Arial,sans-serif",r.textBaseline="top",r.fillText("PARK",30,26),r.fillStyle="#26272A",r.beginPath(),r.arc(175,285,17,0,7),r.fill(),r.lineWidth=15,r.strokeStyle="#26272A",r.lineCap="round",r.beginPath(),r.moveTo(170,304),r.lineTo(150,350),r.lineTo(172,372),r.moveTo(150,350),r.lineTo(126,375),r.moveTo(165,318),r.lineTo(192,336),r.stroke()),e===12){let h=r.createLinearGradient(0,0,0,i);h.addColorStop(0,"#C9C7C2"),h.addColorStop(.5,"#A5A39E"),h.addColorStop(.62,"#77756F"),h.addColorStop(1,"#B9B7B0"),r.fillStyle=h,r.fillRect(0,0,t,i);let d=(u,f=1)=>`rgba(${u|0},${u|0},${u*.98|0},${f})`;for(let u=0;u<9;u++){let f=u/9,p=430-f*300,_=74;for(let m of[0,1]){let g=m?t-(u+1)*30-_*.2:u*30-_*.4;r.fillStyle=d(52+f*70+o()*14),r.fillRect(g,560-p,_*(1-f*.4),p+30),r.fillStyle=d(175,.35);for(let x=0;x<14;x++)r.fillRect(g+8+x%3*16,575-p+Math.floor(x/3)*48,7,15)}}for(let u=0;u<60;u++)r.fillStyle=d(40+o()*40,.35),r.beginPath(),r.arc(o()<.5?o()*170:t-o()*170,190+o()*230,14+o()*30,0,7),r.fill();r.fillStyle=d(205,.75);for(let u=0;u<6;u++)r.fillRect(20,640+u*42,t-40,13+u*2);for(let u=0;u<4;u++){let f=112+u*132,p=392,_=u===3?212:20;r.fillStyle=r.strokeStyle=d(_),r.lineCap="round",r.lineWidth=25,r.beginPath(),r.moveTo(f,p+205),r.lineTo(f-34,p+372),r.moveTo(f,p+205),r.lineTo(f+36,p+366),r.stroke(),r.beginPath(),r.moveTo(f-30,p+72),r.quadraticCurveTo(f,p+52,f+30,p+72),r.lineTo(f+32,p+222),r.lineTo(f-32,p+222),r.fill(),r.lineWidth=15,r.beginPath(),r.moveTo(f-24,p+84),r.lineTo(f-44,p+196),r.moveTo(f+24,p+84),r.lineTo(f+46,p+190),r.stroke(),r.fillStyle=d(214),r.beginPath(),r.moveTo(f-8,p+66),r.lineTo(f+8,p+66),r.lineTo(f,p+128),r.fill(),r.fillStyle=d(182),r.beginPath(),r.ellipse(f,p+34,17,22,0,0,7),r.fill(),r.fillStyle=d(18),r.beginPath(),r.ellipse(f,p+22,21,20,0,Math.PI,0),r.fill(),r.fillRect(f-21,p+20,8,24),r.fillRect(f+13,p+20,8,24)}r.fillStyle="#E9E6DF",r.fillRect(0,0,t,34),r.fillRect(0,i-44,t,44)}if(e===13){c("#EFE3CB"),r.fillStyle="#C4402B",r.fillRect(40,46,410,64),r.beginPath(),r.arc(245,420,170,0,Math.PI),r.fill(),r.fillStyle="#E6A23C",r.beginPath(),r.ellipse(245,420,170,46,0,0,7),r.fill(),r.strokeStyle="#F6E6BE",r.lineWidth=9;for(let h=0;h<9;h++)r.beginPath(),r.moveTo(110+h*32,430),r.bezierCurveTo(120+h*30,330,130+h*28,300,150+h*24,190+h%3*16),r.stroke();r.strokeStyle="#5A2A1E",r.lineWidth=11;for(let h of[0,34])r.beginPath(),r.moveTo(330+h,400),r.lineTo(410+h*.4,150),r.stroke();r.fillStyle="#F2EEE2",r.beginPath(),r.ellipse(180,415,44,26,0,0,7),r.fill(),r.fillStyle="#E8912C",r.beginPath(),r.arc(180,415,15,0,7),r.fill()}if(e===14){c("#E3C3A2");for(let h=0;h<5;h++)for(let d=0;d<5;d++){let u=70+d*88,f=150+h*108;r.fillStyle=["#5F7F45","#6E8E4E","#54733F"][(d+h)%3],r.beginPath(),r.ellipse(u,f,26+(d*7+h*3)%9,18+(h*5+d)%12,((d*3+h*7)%7-3)*.3,0,7),r.fill(),r.lineWidth=8,r.lineCap="round",r.strokeStyle=r.fillStyle;for(let p of[-1,1])r.beginPath(),r.moveTo(u+p*16,f+8),r.lineTo(u+p*(28+(d+h)%3*4),f+24-h%2*44),r.stroke();r.beginPath(),r.arc(u-12,f-16,8,0,7),r.arc(u+8,f-17,8,0,7),r.fill()}r.fillStyle="#7B6A55",r.fillRect(140,52,210,14)}let l=new li(s);return l.colorSpace=xt,l.anisotropy=8,l}taille(e,t){let i=this.mobile?Math.min(devicePixelRatio,2.25,Math.sqrt(19e5/(e*t))):Math.min(devicePixelRatio,2);this.r.setPixelRatio(i),this.r.setSize(e,t,!1);let s=e/t;this.cam.aspect=s,this.cam.fov=this.vue==="plan"?36:s>=1?60:Math.max(62,Math.min(86,2*Math.atan(Math.tan(.401)/s)*180/Math.PI)),this.fov0=this.cam.fov,this.cam.updateProjectionMatrix()}montrer(){let e=this.P.DX-5,t=this.vue==="plan",i=this.niveau;for(let s of this.g.children){if(s.userData.niv===void 0){s.updateMatrixWorld();let a=new Di().setFromObject(s);s.userData.niv=(a.min.x+a.max.x)/2>e?"et":"rdc"}let r=s.userData.surf;s.visible=s.userData.niv===i&&!(t&&r&&(r.kind==="plafond"||r.id.endsWith("_h")))}for(let s of Object.values(this.portes))s.G.visible=this.pieces[s.d.rooms[0]].niv===i;for(let s of this.items.values())s.G.visible=this.pieces[s.room].niv===i}modeVue(e){this.vue=e;let t=e==="plan";this.chap.visible=t,this.ext.visible=!t;let i=this.P.DX-5;this.r.clippingPlanes=t?[new Ft(new N(0,-1,0),2.255),this.niveau==="et"?new Ft(new N(1,0,0),-i):new Ft(new N(-1,0,0),i)]:[],this.montrer()}rendu(e,t,i=!0,s=i){let r=[...this.sale].filter(c=>this.pieces[c].niv===this.niveau);if(this.attend=r.length,r.length){let c=this.sale.has(e)?e:r[0];this.sale.delete(c);let l=this.vue==="plan";l&&this.modeVue("visite"),this.capturer(c),l&&this.modeVue("plan");for(let h of this.items.values())h.room===c&&this.lierPiece(h)}let a=this.vue==="plan"?(this.niveau==="et"?this.pieces.sej.ex*(this.mode==="soir"?1:1.05):this.pieces.sej.ex)*.9:(this.pieces[e]||this.pieces.sej).ex;this.modeExpo!==this.mode&&(this.modeExpo=this.mode,this.pret=!1),this.expo*=Math.pow(a/this.expo,Math.min(1,t*(this.pret?3.2:1e3))),this.pret=!0,this.r.toneMappingExposure=this.expo,Ol.value=1/this.expo;let o=this.kDeh/this.expo*(this.mode==="soir"?1:1.15);this.mDeh.uniforms.k.value=o,this.mCap.color.set(this.mode==="soir"?"#0a0f1c":"#cfdfee").multiplyScalar(o),this.mGr.color.set(this.mode==="soir"?"#050607":"#5b6a44").multiplyScalar(o),this.mDep.color.set(this.mode==="soir"?"#1a2130":"#F3F7F8").multiplyScalar(o*.95);for(let c of Object.values(this.portes))Math.abs(c.cible-c.o)>.001&&(c.o+=(c.cible-c.o)*Math.min(1,t*6),Math.abs(c.cible-c.o)<.004&&(c.o=c.cible),c.G.rotation.y=c.ferme+c.dl*c.o,this.bouge=1,this.mode==="soleil"&&this.ombres());{let c=this.cam.position,l=this.ext.position;this.vue==="visite"&&this.ext.userData.trier(c.x-l.x,c.z)}this.R.image(this.expo,i&&(s||!this.mobile),null,i)}calibrer(e){this.cS||(this.cS=new Pi,this.cM=new Wi({color:"#fff",roughness:1,metalness:0}),this.cS.add(new Je(new ur(1,24,16),this.cM)),this.cC=new Li(-1.2,1.2,1.2,-1.2,.1,10),this.cR=new Dt(24,24,{type:ai}));let t=!this.cM.envMap;this.cM.envMap=e.env.texture,t&&(this.cM.needsUpdate=!0);let i=new Float32Array(576*4),s=0,r=0,a=0,o=0,c=0,l=this.r.getClearColor(new Ce).clone(),h=this.r.getClearAlpha();this.r.setClearColor("#000",0);for(let _=0;_<4;_++){this.cC.position.set(Math.cos(_*1.5708)*4,1.2,Math.sin(_*1.5708)*4),this.cC.lookAt(0,0,0),this.r.setRenderTarget(this.cR),this.r.clear(),this.r.render(this.cS,this.cC),this.r.readRenderTargetPixels(this.cR,0,0,24,24,i);for(let m=0;m<i.length;m+=4)i[m+3]>.99&&(s+=(i[m]+i[m+1]+i[m+2])/3,a+=i[m],o+=i[m+1],c+=i[m+2],r++)}this.r.setRenderTarget(null),this.r.setClearColor(l,h);let d=dt.uW.value,u=e.moy,f=e.R.uBo.value,p=u[0]*d.x+(u[1]*d.y+u[2]*d.z)*(f.r+f.g+f.b)/3+u[3]*(d.w+e.R.uEx.value);e.mes=s/r,e.R.uMo.value.setRGB(a/r,o/r,c/r),e.vise=p,e.R.uKi.value=Math.min(3.2,Math.max(.68,1.08*p/Math.max(s/r,1e-5)))}};var Xb=0,Qn=(n,e,t,i=0,s={})=>({i:"a"+ ++Xb,t:n,x:e,y:t,r:i,...s}),Cd=(n,e,t,i=0,s={})=>Qn(n,e+20,t,i,s),me=(n,...e)=>Qn("moi_"+n,...e),qe=(n,...e)=>Cd("moi_"+n,...e),kl={f:"rustique",a:"#EDE6D6",b:"#A89272"},Xo={f:"taille",a:"#DFD1B6",b:"#BFA680"},jb={f:"uni",a:"#2A2A2D"},Kb={f:"uni",a:"#4A4E52"},zl={f:"chaux",a:"#7A4A38"},Yb={f:"lambris",a:"#DCC4A2",b:"#7F6245"},Ad={f:"metro",a:"#EEECE6",b:"#D5D2CA"},Jb=()=>({mur_sej_1:jb,mur_sej_2:kl,mur_sej_3:kl,mur_sej_4:kl,mur_sej_5:Xo,mur_sej_6:Xo,mur_sej_7:Xo,mur_cui_1:Ad,mur_cui_2:Ad,mur_hall_2:Kb,mur_sas_0:zl,mur_sas_2:{f:"uni",a:"#CFC6B6"},mur_sas_1:zl,mur_sas_3:zl,mur_com_1:Xo,...Object.fromEntries([0,1,2,3].flatMap(n=>[["mur_gre_"+n,Yb],["mur_sdb_"+n,{f:"carreau_b",a:"#EFEEE9",b:"#CFCCC4"}]])),...Object.fromEntries([0,1,2,3,4,5,6,7].map(n=>["mur_wc_"+n,{f:"carreau_b",a:"#EFEEE9",b:"#C9C6BE"}]))}),Bs=()=>({v:1,w:Jb(),s:{},p:{},x:{},i:[],m:"jour"}),jo=n=>({...Bs(),i:n}),Hl=()=>[me("lit",2.6,2.24,180),me("colonne",.205,3.05,-90),me("pl_spathi",.24,3.02,20,{z:1.49}),Qn("miroir_haut",.002,2.44,-90,{z:.78,s:[.66,1,.88]}),me("caisse",.225,1.94,-90),me("portant",.34,1,-90,{s:[.86,1,.93]}),me("coiffeuse",.8,.24,0),me("carte",.002,1.44,-90,{z:1.59}),me("pl_filante",.22,1.94,30,{z:.56,s:[.62,.62,.7]})],Ko=()=>me("affiche_gren",4.07,6.998,180,{z:1.56}),Yo=(n,e,t=0)=>[["pl_alocasia",-.25,190],["pl_dracaena",-.02,0],["pl_filante",.24,40]].map(([i,s,r])=>Zb(i,n+(t?0:s),e+(t?s:0),r)),Zb=(n,e,t,i)=>Qn("moi_"+n,e,t,i,n==="pl_alocasia"?{z:1.42,s:[.8,.8,.88]}:{z:1.42}),Jo=()=>[me("bar",8.21,4.37,180),me("lampe_boule",8.72,4.4,0,{z:.96}),me("pl_dracaena",8.38,4.44,0,{z:.96,s:[.9,.9,1.05]}),me("pl_filante",7.95,4.44,60,{z:.96})],Zo=()=>[Qn("frigo",8.9,5.12,90),me("meuble_blanc",8.97,5.79,90),me("affiche_bol",9.248,6.36,90,{z:1.72}),me("plat",8.98,5.12,90,{z:1.85}),Qn("cadre_p",4.702,6.95,-90,{z:1.52,s:[.8,1,.72],c:{art:3,bois:["#2A2A2C","#161616"]}})],Rd=()=>[me("park",7.5,.002,0,{z:1.56}),me("affiche_nb",9.298,.71,90,{z:1.69})],Gl=()=>[me("meuble_tv",4.92,1.98,-90),me("tv",4.702,1.94,-90,{z:1.02}),me("objets_tv",4.92,1.98,-90,{z:.42}),me("bidon",4.94,1.24,0)],$o=()=>[me("pl_monstera",5.14,3.05,0,{s:[.78,.78,.86]}),me("lampe_boule",4.92,3.95,0,{z:.02})],Vl=()=>[qe("bureau_pc",8.9,1.95,90),qe("fauteuil_pc",8.16,1.95,-90)],Qo=(n=0)=>[Cd("cadre_p",4.712,5.73,-90,{z:1,s:[.72,1,.72],c:{art:2,bois:["#2A2A2C","#161616"]}}),qe("biblio_basse",5.72,.72,0),qe("pl_buisson",5.24,1.42,0,{s:[.9,.9,.89]}),qe("tapis",8.07,4.82,0),qe("bureau_bois",5.8,5.95,180),qe("pl_dracaena",8.92,5.36,0,{z:.02,s:[1.35,1.35,1.75]}),qe("pl_chloro",6.98,4.28,0,{z:2.2}),qe("ours",8.97,3.62,90,{z:1.728}),qe("etagere_metal",1.85,4.75,-90),qe("etagere_metal",1.85,3.75,-90)],ec=[{id:"actuel",nom:"Aujourd'hui",txt:"Tes meubles \xE0 leur place, d'apr\xE8s la vid\xE9o.",pal:["#D8C8A8","#17744A","#14191B","#B9905E"],f:()=>jo([me("tapis_blanc",7,2.27,0),me("canape1",7.25,.64,0),me("canape2",8.77,2.42,90),me("table_basse",6.87,2.22,0),me("fauteuil",6.85,3.5,165,{s:[1,1,.92]}),me("lampadaire",9,1.28,0),me("etagere",7.11,4.3,180),...Yo(7.11,4.3),...Jo(),me("chaise_bar",8.5,3.8,0),...Gl(),...$o(),...Rd(),me("table_verre",7,5.38,90),me("chaise_veste",6.36,5.46,-90),...Zo(),Ko(),...Hl(),...Vl(),...Qo(),qe("piano",7.28,1.72,-90),qe("banc_piano",6.8,1.72,-90),qe("frigo_retro",8.96,4.66,90),qe("sechoir",6.9,4.88,225,{s:[1.12,1.12,1]}),qe("tiroirs",6.8,5.96,180),qe("ballon",5.9,5.18,0)])},{id:"tele",nom:"1 \xB7 T\xE9l\xE9 entre les fen\xEAtres",txt:"Les deux canap\xE9s tourn\xE9s vers l'\xE9cran, l'\xE9tag\xE8re dans la chambre, le lit contre le mur de la carte.",pal:["#D8C8A8","#14191B","#A9805A","#E4DFD2"],f:()=>jo([me("tapis_blanc",7.02,1.98,0),me("meuble_tv",7.49,.28,0),me("tv",7.49,.002,0,{z:1.06}),me("objets_tv",7.49,.28,0,{z:.42}),me("canape1",7.28,3.22,180),me("canape2",8.72,2.36,90),me("table_basse",7.02,1.72,0,{s:[.88,1,1]}),me("lampadaire",9,1.02,0),...Jo(),me("chaise_bar",8.56,3.78,0),...$o(),me("bidon",4.94,1.28,0),me("affiche_nb",9.298,.71,90,{z:1.69}),me("park",4.702,1.95,-90,{z:1.45}),me("table_verre",7.3,5.42,0),me("chaise",7.3,6.08,180),...Zo(),Ko(),me("lit",1.06,1.74,-90),me("caisse",.225,.66,-90),me("colonne",.205,3.05,-90),me("pl_spathi",.24,3.02,20,{z:1.49}),me("portant",3.84,3,180),me("coiffeuse",3.84,.24,0),Qn("miroir_haut",4.548,2.4,90,{z:.78,s:[.66,1,.88]}),me("carte",.002,1.74,-90,{z:1.62}),...Vl(),...Qo(.22),qe("piano",7.28,1.72,-90),qe("banc_piano",6.8,1.72,-90),qe("fauteuil",7.62,3.5,-70),qe("frigo_retro",8.96,4.66,90),qe("sechoir",2.95,4.55,0),me("etagere",4.36,1.62,90),...Yo(4.36,1.62,1),qe("tiroirs",6.8,5.96,180),qe("ballon",5.86,5.2,0)])},{id:"place",nom:"2 \xB7 Repas c\xF4t\xE9 place",txt:"La table en verre pr\xE8s des fen\xEAtres, un salon en haut sous la verri\xE8re, une cuisine d\xE9gag\xE9e.",pal:["#C9D6D0","#E6C430","#A8402C","#14191B"],f:()=>jo([me("table_verre",7.49,1.02,0),me("chaise",7.05,1.66,180),me("chaise",7.93,1.66,180),me("chaise",6.5,1.02,-90),...Rd(),me("tapis_blanc",7.35,3.02,0,{s:[.8,.86,1]}),me("canape2",8.72,2.92,90),me("table_basse",7.42,2.92,90,{s:[.8,.86,1]}),me("lampadaire",9,1.6,0),...Jo(),...Gl(),...$o(),...Zo(),me("chaise_bar",8.26,5.8,-90),Ko(),...Hl(),...Vl(),...Qo(.22),qe("canape1",8.24,5.82,180),qe("fauteuil",7.62,3.18,-80),qe("piano",7.28,1.72,-90),qe("banc_piano",6.8,1.72,-90),qe("frigo_retro",8.98,4.3,90),qe("sechoir",2.95,4.55,0),me("etagere",4.36,1.62,90),...Yo(4.36,1.62,1),qe("tiroirs",6.8,5.96,180),qe("ballon",5.86,5.2,0)])},{id:"bureau",nom:"3 \xB7 Bureau c\xF4t\xE9 place",txt:"Le poste de travail \xE0 la lumi\xE8re des fen\xEAtres, les combles pour la musique et la lecture.",pal:["#C9A172","#191A1C","#17744A","#D8C8A8"],f:()=>jo([me("bureau_pc",7.49,.5,0),me("fauteuil_pc",7.49,1.24,180),me("park",7.49,.002,0,{z:1.62}),me("affiche_nb",9.298,.71,90,{z:1.69}),me("tapis_blanc",7.35,3.02,0,{s:[.8,.86,1]}),me("canape2",8.72,2.92,90),me("table_basse",7.42,2.92,90,{s:[.8,.86,1]}),me("lampadaire",9,1.6,0),...Jo(),...Gl(),...$o(),me("table_verre",7.3,5.42,0),me("chaise",7.3,6.08,180),...Zo(),Ko(),...Hl(),...Qo(.22),qe("canape1",8.76,2.1,90),qe("fauteuil",7.72,3.42,-60),qe("piano",7.95,5.98,180),qe("banc_piano",7.95,5.46,180),qe("chaise_bar",3.6,1.7,0),qe("frigo_retro",8.96,4.66,90),qe("sechoir",2.95,4.55,0),me("etagere",4.36,1.62,90),...Yo(4.36,1.62,1),qe("tiroirs",2.9,1.2,0),qe("ballon",5.86,5.2,0)])}];var Hd=document.createElement("style");Hd.textContent=xd;document.head.append(Hd);var k=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))s.startsWith("on")?i.addEventListener(s.slice(2),r):s==="style"?i.style.cssText=r:s==="html"?i.innerHTML=r:s==="aria-pressed"||s==="aria-selected"?i.setAttribute(s,String(!!r)):r!==!1&&r!=null&&i.setAttribute(s,r===!0?"":r);return i.append(...t.flat().filter(s=>s!=null&&s!==!1)),i},$b={undo:'<path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 0 12h-2" transform="translate(0 -4)"/>',redo:'<path d="m15 7 5 5-5 5"/><path d="M20 12H10a6 6 0 0 0 0 12h2" transform="translate(0 -4)"/>',photo:'<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.6"/><path d="M8.5 7 10 4.5h4L15.500 7"/>',part:'<path d="M12 15V4m0 0L8 8m4-4 4 4"/><path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>',av:'<rect x="3.500" y="5" width="17" height="14" rx="2.500"/><path d="M12 3v18"/><path d="M4 16l5-5"/>',murs:'<path d="M5 4h11v6H5z"/><path d="M16 7h3v6h-7v3"/><rect x="10.500" y="16" width="3" height="5" rx="1"/>',sols:'<path d="M3 8h18M3 16h18M8 3v5M15 8v8M9 16v5"/><rect x="3" y="3" width="18" height="18" rx="2"/>',meubles:'<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M6 18v2m12-2v2"/>',amb:'<path d="M12 3a9 9 0 1 0 0 18c1.700 0 2-1.200 1.400-2.300-.7-1.300.1-2.700 1.600-2.700H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10z"/><circle cx="8" cy="10" r="1"/><circle cx="12.500" cy="7.500" r="1"/><circle cx="16.500" cy="10.500" r="1"/>',lum:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',fer:'<path d="M6 6l12 12M18 6 6 18"/>',tg:'<path d="M4 12a8 8 0 1 0 3-6.200"/><path d="M4 4v5h5"/>',td:'<path d="M20 12a8 8 0 1 1-3-6.200"/><path d="M20 4v5h-5"/>',dup:'<rect x="8" y="8" width="12" height="12" rx="2.500"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',sup:'<path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13"/>'},is=n=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.innerHTML=$b[n],e},Si=innerWidth,oi=innerHeight,Qb=()=>innerWidth<900,ji=()=>innerWidth>=900||innerWidth>innerHeight&&innerWidth>=640,oh=()=>Qb()?304:360,ex=n=>JSON.parse(JSON.stringify(n)),Et=n=>Math.round(n*100),Zl=(n,e=2)=>n.toFixed(e).replace(".",","),Me,U,ye=Bs(),_t=null,kt=null,wt="sej",Vs="murs",Fr="Salon",ss=[],Gr=[],ks=null,yt=!0,Wl=!1,ql=!1,$l=new Set(["canape3","canape2","canape_angle","meuble_tv","biblio","buffet","lit160","lit140","lit90","chevet","commode","armoire","bureau","console","banc","chaussures","frigo","lave_linge","lave_vaisselle","lit_bebe","tv","etagere_b","coffre_j"]),tx={et:"Combles",rdc:"Appartement"},ix=new Set(["buffet","console","table_basse","suspension","suspension_dome"]),Br=k("div",{id:"ch"},k("div",{},k("p",{},"L'appartement se pr\xE9pare"),k("u")));document.body.append(Br);var Xl=.04,jl=n=>{Xl=Math.min(1,Xl+n),Br.querySelector("u").style.setProperty("--k",(Xl*100).toFixed(0)+"%")},pi=k("canvas",{id:"c",tabindex:"0","aria-label":"Vue 3D de l'appartement"});document.body.prepend(pi);(async()=>{try{Me=await vd();for(let e in Me.meubles){let t=Me.meubles[e];if(t.ik){t.dos&&$l.add(e),t.pl&&(cc[e]=t.pl);continue}if(e.startsWith("lit")&&(t.lit=1),e==="canape_angle"&&(t.L=[.94,.95]),t.dos&&$l.add(e),t.pl&&(cc[e]=t.pl),e.startsWith("moi_"))continue;let i=[t.sc[0],t.sc[2],t.sc[1]];!ix.has(e)&&i.some((s,r)=>Math.abs(s-t.dim[r])>.012)&&(t.dim=i.map(s=>Math.round(s*100)/100))}jl(.2),U=new qo(pi,Me),await U.init(jl)}catch(e){console.error(e),Br.querySelector("p").textContent="La 3D n'a pas pu d\xE9marrer sur cet appareil. Essaie avec un navigateur \xE0 jour (Chrome, Safari, Edge ou Firefox).";return}hx(),Ax();let n=ox()||rx();n?ye=n:ye=Bs(),Mi(),Wr("sej",!0),yn(),addEventListener("resize",yn),qd(performance.now()),jl(1),setTimeout(()=>{Br.style.opacity=0,setTimeout(()=>Br.remove(),550)},250),n||Hx(),window.__A={M:U,alertes:$d,viser:lc,get S(){return ye},set S(e){ye=e,Mi()},cam:ee,aller:Wr,D:Me,vue:e=>hh(e),AMBIANCES:ec,choisirItem:ns,onglet:e=>Xr(e),amb:e=>{ye=ec[e].f(Me.plan),Mi()},regarde:lh}})();var nx=n=>{let e=n.id.match(/^mur_([hb])_(\w+)_(\d+)$/);return e&&(e[1]==="h"?"mur_"+e[2]+"_"+e[3]:{0:"mur_sej_0",1:"mur_sej_7",3:"mur_sej_10"}[e[3]])},sx={sdb:"damier",wc:"damier",gre:"planches",sas:"beton"},Ql=n=>ye.s[n]&&ye.s[n].id||sx[n]||"miel";function Mi(){_t&&!ye.i.some(o=>o.i===_t)&&(_t=null);for(let o of Object.values(U.surf)){if(o.kind==="mur"){let c=ye.w[o.id]||ye.w[nx(o)]||{},l=Ir.find(h=>h.id===(c.f||"uni"));U.appliquerMotif(o,{...l,c1:c.a||l.c1||"#EDECE8",c2:c.b||l.c2,p:l.id==="bas"?[c.h||1.05,0,0,0]:l.p})}if(o.kind==="sol"){let c=o.room==="cag"?"sej":o.room,l=ye.s[c]||{},h=Lr.find(d=>d.id===Ql(c));U.appliquerMotif(o,{...h,c1:l.a||h.c1,c2:l.b||h.c2})}if(o.kind==="plafond"){let c=o.room==="cgb"?"com":o.room;c==="gre"&&!ye.p.gre?U.appliquerMotif(o,{...Ir.find(l=>l.id==="lambris")}):(U.appliquerMotif(o,{t:0,c1:ye.p[c]||"#F1F0EC",p:[0,0,0,0]}),o.moyCol=null)}if(o.kind==="seuil"){let c=ye.s[o.room]||{},l=Lr.find(h=>h.id===Ql(o.room));U.appliquerMotif(o,{...l,c1:c.a||l.c1,c2:c.b||l.c2})}}let n=(o,c,l,h)=>{for(let d of U.fix[o]||[])d.color.set(c),l&&d.userData.u.uC3.value.set(l),h!==void 0&&(d.userData.u.uGn.value=h)},e=ye.x.marche||["#5A3024","#2E1712"];n("marche",e[0],e[1]);let t=ye.x.poutre||"#EDECE8";n("poutre",t),n("poutre_i",t),n("poutre_z",t);let i=ye.x.rideaux||"#2C232B";n("rid",i);let s=ye.x.entree||"#B5123F";n("rouge_t",s),[...U.mPorte,...U.fix.porte].forEach(o=>o.color.set(ye.x.porte||"#EFEEEA"));let r=new Set(ye.i.map(o=>o.i));for(let o of[...U.items.keys()])r.has(o)||U.oter(o);let a=ye.i.filter(o=>Me.meubles[o.t]);a.sort((o,c)=>(Me.meubles[c.t].tapis?1:0)-(Me.meubles[o.t].tapis?1:0)),a.forEach(o=>U.poser(o)),U.mode=ye.m||"jour",U.majLumiere(),U.ombres(),_n(),yt=!0,zs=null}function nn(){ss.push(JSON.stringify(ye)),ss.length>60&&ss.shift(),Gr=[],Gs()}function Xi(n){nn(),n(ye),Mi(),Oi(),at()}var Pd;function Oi(){clearTimeout(Pd),Pd=setTimeout(()=>{try{localStorage.setItem("duplex-v2",JSON.stringify(ye))}catch{}},250)}var Gd=n=>n,rx=()=>{try{let n=JSON.parse(localStorage.getItem("duplex-v2"));return n&&n.v===1?Gd(n):null}catch{return null}};function tc(n=1){let e=n>0?ss:Gr,t=n>0?Gr:ss;e.length&&(t.push(JSON.stringify(ye)),ye=JSON.parse(e.pop()),Mi(),Oi(),at(),Gs())}var ax=async n=>{let e=new Blob([JSON.stringify(n)]).stream().pipeThrough(new CompressionStream("deflate-raw")),t=new Uint8Array(await new Response(e).arrayBuffer()),i="";return t.forEach(s=>i+=String.fromCharCode(s)),btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},Vd=async n=>{let e=Uint8Array.from(atob(n.trim().replace(/-/g,"+").replace(/_/g,"/")),i=>i.charCodeAt(0)),t=JSON.parse(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text());if(t.v!==1||!Array.isArray(t.i))throw 0;return t};function ox(){let n=location.hash.match(/v=([\w-]+)/);return n&&Vd(n[1]).then(e=>{ye=Gd(e),Mi(),at(),history.replaceState(null,"",location.pathname),Ui("Version partag\xE9e ouverte")}).catch(()=>Ui("Ce lien est incomplet, je garde ta version.")),null}var ee={x:7,y:3.4,yaw:0,pit:-.06,z:1.58,vy:0,vp:0,f:0,fz:1,px:4.47,py:3.7,d:19,t:1e-4,a:0},xn=null,zs=null,oc=null,tn=.1,At=300,rs=100,Vr=.5,eh=(n,e)=>[Math.round(n/tn),Math.round((e+Vr)/tn)],cx=()=>Object.values(Me.plan.doors).map(n=>n.axe==="x"?[n.f[0]-.06,n.s[0],n.f[1]+.06,n.s[1]]:[n.s[0],n.f[0]-.06,n.s[1],n.f[1]+.06]),ch=[],lx=()=>{let n=Me.plan.DX;ch=[[6.05,6.84,9.25,7.45,"la cuisine"],[7.53,4.65,9.25,4.77,"la cloison de verre"],[5.95,6.7,6.05,7.45,"la cloison de verre"],[4.7,3.55,5.55,4.72,"l'escalier"],[8.96,4.24,9.25,4.66,"le poteau"],[5.66,6.78,5.95,7.18,"le petit meuble de l'entr\xE9e"],[3.05,3.4,3.85,4.9,"la douche"],[2.05,4.42,2.68,4.9,"le lavabo"],[3.76,6.3,4.4,7.2,"les WC"],[3.6,6.05,3.96,6.55,"le lave-mains"],[2.98,5.05,3.6,5.72,"le lave-linge"],[0,4.4,1.58,4.9,"la penderie"],[0,3.4,.45,4.45,"la penderie"],[n+4.7,2,n+5.66,4.78,"l'escalier"],[n+5.6,2,n+6.2,4.21,"l'escalier"]]};function Dd(n,e){for(let t in Me.plan.rooms){let i=Me.plan.rooms[t];if(!i.vide&&Os(i.poly,n,e))return U.hauteur(t,n,e)>1.62&&!ch.some(s=>n>s[0]&&n<s[2]&&e>s[1]&&e<s[3])}return Wd.some(t=>n>=t[0]&&n<=t[2]&&e>=t[1]&&e<=t[3])}var Wd;function hx(){lx(),Wd=cx(),oc=new Uint8Array(At*rs);for(let n=0;n<rs;n++)for(let e=0;e<At;e++){let t=e*tn,i=n*tn-Vr,s=.19;Dd(t,i)&&[[s,0],[-s,0],[0,s],[0,-s]].every(([r,a])=>Dd(t+r,i+a))&&(oc[n*At+e]=1)}}function ux(){let n=new Uint8Array(At*rs);for(let e of ye.i){let t=Me.meubles[e.t];if(!t||t.tapis||t.plafond||t.mur!==void 0||(e.z||0)>.3)continue;let[i,s]=Ni(e),r=(e.r||0)*Math.PI/180,a=Math.cos(r),o=Math.sin(r),c=Math.hypot(i,s)/2+.2;for(let l=0;l<rs;l++){let h=l*tn-Vr-e.y;if(!(Math.abs(h)>c))for(let d=0;d<At;d++){let u=d*tn-e.x;if(Math.abs(u)>c)continue;let f=u*a+h*o,p=-u*o+h*a;Math.abs(f)<i/2+.1&&Math.abs(p)<s/2+.1&&(n[l*At+d]=1)}}}return n}function dx(n,e,t,i){for(let s of[!0,!1]){let r=s?zs=zs||ux():null,a=v=>oc[v]&&(!r||!r[v]),o=(v,T)=>{let E=-1,b=1e9,[M,C]=eh(v,T);for(let A=Math.max(0,C-12);A<Math.min(rs,C+13);A++)for(let P=Math.max(0,M-12);P<Math.min(At,M+13);P++){let F=A*At+P;if(a(F)){let B=(P-v/tn)**2+(A-(T+Vr)/tn)**2;B<b&&(b=B,E=F)}}return E},c=o(n,e),l=o(t,i);if(c<0||l<0)continue;let h=new Float32Array(At*rs).fill(1e9),d=new Int32Array(At*rs).fill(-1),u=[[0,c]];h[c]=0;let f=l%At,p=l/At|0,_=!1;for(;u.length;){let v=0;for(let M=1;M<u.length;M++)u[M][0]<u[v][0]&&(v=M);let[,T]=u[v];if(u[v]=u[u.length-1],u.pop(),T===l){_=!0;break}let E=T%At,b=T/At|0;for(let M=-1;M<=1;M++)for(let C=-1;C<=1;C++){if(!C&&!M)continue;let A=(b+M)*At+E+C;if(!a(A)||C&&M&&(!a(b*At+E+C)||!a((b+M)*At+E)))continue;let P=h[T]+(C&&M?1.414:1);P<h[A]-1e-4&&(h[A]=P,d[A]=T,u.push([P+Math.hypot(E+C-f,b+M-p),A]))}}if(!_)continue;let m=[];for(let v=l;v>=0;v=d[v])m.unshift([v%At*tn,(v/At|0)*tn-Vr]);let g=(v,T)=>{let E=Math.ceil(Math.hypot(v[0]-T[0],v[1]-T[1])/.05);for(let b=0;b<=E;b++){let[M,C]=eh(v[0]+(T[0]-v[0])*b/E,v[1]+(T[1]-v[1])*b/E);if(!a(C*At+M))return!1}return!0},x=[m[0]],y=0;for(;y<m.length-1;){let v=m.length-1;for(;v>y+1&&!g(m[y],m[v]);)v--;x.push(m[v]),y=v}return x}return null}var fx={sej:[6,4.45,8.2,1.3],cui:[6.3,5.05,8.3,7],hall:[5.35,5,5.2,8],cha:[4.25,.62,1.2,2.2],dre:[1.25,3.6,.5,4.8],sdb:[1.75,3.8,3.6,4.1],wc:[4.2,5.6,3.7,6.6],com:[26.45,2.75,28.5,4.9],gre:[24,4.7,22.3,1.6]};function lh(n,e,t,i,s=-.07){ee.x=n,ee.y=e,ee.yaw=Math.atan2(t-n,-(i-e)),ee.pit=s,ee.vy=ee.vp=0,yt=!0}function Wr(n,e){let t=fx[n];t&&(U.vue!=="visite"&&hh("visite"),xn=null,wt=n,U.changerNiveau(Me.plan.rooms[n].niv),lh(...t,Si<oi?-.2:-.07),kt=null,_n(),at(),On())}function hh(n){U.modeVue(n==="visite"?"visite":"plan"),U.sous=n,n==="plan"&&(ee.t=.02,ee.a=0),n==="maquette"&&(ee.t=.74,ee.a=U.niveau==="et"?-.42:-.55),n!=="visite"&&uh(),xn=null,yn(),document.querySelectorAll("#vue button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.v===n)),_n(),yt=!0,On()}function uh(){let n=Si,e=oi,t=ji()?oh():0,i=ji()?0:54,s=n-t,r=e-i-60,a=Math.tan(18*Math.PI/180),o=s<r*.86,c=U.sous==="maquette",l=c?13.4:10.5,h=c?11.2:10.6;ee.d=Math.max(h/(2*a)*(e/r),l/(2*a)*(n/s)/(n/e)),ee.px=U.niveau==="et"?Me.plan.DX+5.45:4.65,ee.py=U.niveau==="et"?3.7:4.2,ee.ox=t/2,ee.oy=-i/2+22}function Kr(){let n=U.cam;if(U.vue==="visite"){if(Hs)n.clearViewOffset();else{let e=Si,t=oi;ji()?n.setViewOffset(e,t,-oh()/2,0,e,t):n.clearViewOffset()}n.position.set(ee.x,ee.z,ee.y),n.rotation.set(ee.pit,-ee.yaw,0,"YXZ"),n.near!==.04&&(n.near=.04,n.far=160)}else{let e=Math.sin(ee.t),t=Math.cos(ee.t);n.position.set(ee.px+ee.d*e*Math.sin(ee.a),ee.d*t,ee.py+ee.d*e*Math.cos(ee.a)),n.up.set(0,1,0),ee.t<.05&&n.up.set(-Math.sin(ee.a),0,-Math.cos(ee.a)),n.lookAt(ee.px,0,ee.py),n.near=1,n.far=80;let i=Si,s=oi;n.setViewOffset(i,s,-ee.ox||0,-ee.oy||0,i,s)}n.updateProjectionMatrix(),n.updateMatrixWorld()}var yi=new Set,Id=0,Ld=0;function qd(n){requestAnimationFrame(qd);let e=Math.min(.05,(n-Id)/1e3);if(Id=n,document.hidden)return;let t=!1;if(U.vue==="visite"){let a=(yi.has("arrowup")||yi.has("z")||yi.has("w")?1:0)-(yi.has("arrowdown")||yi.has("s")?1:0),o=(yi.has("d")?1:0)-(yi.has("q")||yi.has("a")?1:0),c=(yi.has("arrowright")?1:0)-(yi.has("arrowleft")?1:0);if(c&&(ee.yaw+=c*e*1.7,t=!0),a||o){xn=null;let h=Math.sin(ee.yaw),d=-Math.cos(ee.yaw),u=Math.hypot(a,o),f=e*1.9/u;px((h*a-d*o)*f,(d*a+h*o)*f),t=!0}if(xn){let h=xn[0],d=h[0]-ee.x,u=h[1]-ee.y,f=Math.hypot(d,u),p=Math.min(1,ee.f+=e*3)*1.9*e;f<=p?(ee.x=h[0],ee.y=h[1],xn.shift(),xn.length||(xn=null,ee.f=0)):(ee.x+=d/f*p,ee.y+=u/f*p),t=!0}if(Math.abs(ee.vy)+Math.abs(ee.vp)>1e-4&&!vn.size){ee.yaw+=ee.vy,ee.pit=Math.max(-1.35,Math.min(1.35,ee.pit+ee.vp));let h=Math.exp(-e*7);ee.vy*=h,ee.vp*=h,t=!0}let l=U.pieceDe(ee.x,ee.y);l&&l!==wt&&!Me.plan.rooms[l].vide&&(wt=l,On(),Vs!=="meubles"&&!kt&&at())}let i=U.vue!=="visite"?0:U.pieces[wt].ex,s=U.attend>0||U.vue==="visite"&&Math.abs(U.expo-i)>i*.01&&i||Object.values(U.portes).some(a=>Math.abs(a.cible-a.o)>.001),r=t||yt||s;if(r||U.R.n<(U.mobile?16:28)){Kr();let a=n-Ld<120;Ld=n,U.rendu(wt,e,r,t||s||tt&&tt.mv>4),U.R.mesurer(e*1e3,r&&a&&!s)&&yn(),yt=!1,r&&(Tx(),Rx())}}function px(n,e){let t=(i,s)=>{let[r,a]=eh(i,s);return oc[a*At+r]};t(ee.x+n,ee.y+e)?(ee.x+=n,ee.y+=e):t(ee.x+n,ee.y)?ee.x+=n:t(ee.x,ee.y+e)&&(ee.y+=e)}function yn(){let n=ji()?14:gx();Si=pi.clientWidth||innerWidth,oi=ji()?innerHeight:Math.round(innerHeight-n+16),pi.style.height=oi+"px",U.taille(Si,oi),U.vue==="visite"&&(U.cam.fov=Math.max(30,Math.min(94,U.fov0*ee.fz))),mx=ji()?0:n,document.documentElement.style.setProperty("--bas",n+"px"),U.vue!=="visite"&&uh(),yt=!0}var mx=0,gx=()=>{let n=document.getElementById("pan");return n?n.getBoundingClientRect().height:0},vn=new Map,tt=null,as=new pr;as.layers.enableAll();var lc=(n,e,t)=>(Kr(),as.setFromCamera(new De(n/Si*2-1,-(e/oi)*2+1),U.cam),as.intersectObjects(t||[...U.gm.children,...U.g.children,...Object.values(U.portes).map(i=>i.G)],!0).filter(i=>{for(let s=i.object;s;s=s.parent)if(!s.visible)return!1;return!0}).filter(i=>!U.vitres.includes(i.object)&&(U.vue==="visite"||!String(i.object.userData.equip).startsWith("poutre"))&&U.r.clippingPlanes.every(s=>s.distanceToPoint(i.point)>=-.001)));pi.addEventListener("pointerdown",n=>{pi.focus({preventScroll:!0});try{pi.setPointerCapture(n.pointerId)}catch{}if(vn.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t:performance.now()}),ee.vy=ee.vp=0,vn.size===1){if(tt={type:"vue",mv:0,bt:n.button},_t){let e=lc(n.clientX,n.clientY)[0];e&&e.object.userData.item===_t&&yx(n,e)}}else tt&&tt.type==="item"&&Jd(),tt={type:"pince",d:Xd(),mv:9}});var Xd=()=>{let[n,e]=[...vn.values()];return Math.hypot(n.x-e.x,n.y-e.y)};pi.addEventListener("pointermove",n=>{let e=vn.get(n.pointerId);if(!e)return;let t=n.clientX-e.x,i=n.clientY-e.y;if(e.x=n.clientX,e.y=n.clientY,!!tt){if(tt.mv=Math.max(tt.mv,Math.hypot(e.x-e.x0,e.y-e.y0)),tt.type==="pince"&&vn.size===2){let s=Xd();Kd(tt.d/s),tt.d=s,U.vue!=="visite"&&Fd(t/2,i/2);return}if(!(tt.mv<5)){if(tt.type==="item")return Mx(n);if(U.vue==="visite"){let s=U.cam.fov*Math.PI/180/oi*1.15;ee.yaw-=t*s,ee.pit=Math.max(-1.35,Math.min(1.35,ee.pit+i*s)),ee.vy=-t*s*.8,ee.vp=i*s*.8}else U.sous==="maquette"&&tt.bt!==2?(ee.a-=t*.006,ee.t=Math.max(.06,Math.min(1.25,ee.t-i*.005))):Fd(t,i);yt=!0}}});function Fd(n,e){let t=2*ee.d*Math.tan(18*Math.PI/180)/oi,i=Math.cos(ee.a),s=Math.sin(ee.a);ee.px-=(n*i+e*s)*t,ee.py-=(-n*s+e*i)*t;let r=U.niveau==="et"?Me.plan.DX:0;ee.px=Math.max(r-1,Math.min(r+10,ee.px)),ee.py=Math.max(-1,Math.min(10,ee.py)),yt=!0}var jd=n=>{let e=vn.get(n.pointerId);if(vn.delete(n.pointerId),!(!e||!tt)){if(tt.type==="item"){Jd(),tt=null;return}tt.mv<6&&performance.now()-e.t<600&&tt.type==="vue"&&n.type==="pointerup"&&bx(e.x,e.y),performance.now()-e.t>60&&tt.mv<6&&(ee.vy=ee.vp=0),vn.size?tt={type:"vue",mv:9}:tt=null}};pi.addEventListener("pointerup",jd);pi.addEventListener("pointercancel",jd);pi.addEventListener("contextmenu",n=>n.preventDefault());pi.addEventListener("wheel",n=>{n.preventDefault(),Kd(Math.exp(Math.sign(n.deltaY)*.09))},{passive:!1});function Kd(n){U.vue==="visite"?(ee.fz=Math.max(.42,Math.min(1.3,ee.fz*n)),U.cam.fov=Math.max(30,Math.min(94,U.fov0*ee.fz))):ee.d=Math.max(5,Math.min(48,ee.d*n)),yt=!0}function bx(n,e){let t=lc(n,e)[0];if(!t)return;let i=t.object.userData;if(i.item){ns(i.item);return}if(U.vue==="visite"&&["marche","acier"].includes(i.equip)&&!_t){xx();return}if(i.porte&&U.vue==="visite"){let s=U.portes[i.porte];s.cible=s.cible>.5?0:1,yt=!0;return}if(i.surf&&i.surf.kind==="mur"&&!Me.plan.rooms[i.surf.room].vide){if(_t){ns(null);return}kt=i.surf.id,wt=U.vue==="visite"?wt:i.surf.room,Vs="murs",Xr("murs"),_n(!0);return}if(i.surf&&i.surf.kind==="sol"){if(_t){ns(null);return}if(U.vue==="visite"){let s=dx(ee.x,ee.y,t.point.x,t.point.z);s&&s.length>1&&(s.shift(),xn=s,ee.f=.2,kt=null,_n())}else wt=i.surf.room,kt=null,_n(),at(),On(),yt=!0;return}_t&&ns(null)}var th=k("div",{id:"voile"});document.body.append(th);function ih(n,e){U.niveau!==n&&(th.classList.add("on"),setTimeout(()=>{U.vue==="visite"?e?(wt=e[0],U.changerNiveau(n),lh(...e.slice(1)),at(),On()):Wr(n==="et"?"com":"sej"):(U.changerNiveau(n),wt=n==="et"?"com":"sej",U.sale.size,U.modeVue("plan"),uh(),at(),On());for(let t=0;t<4;t++)Kr(),U.rendu(wt,1,!0,!0);yt=!0,setTimeout(()=>th.classList.remove("on"),60)},190))}var xx=()=>U.niveau==="et"?ih("rdc",["sej",6.05,4.95,7,1.6,-.1]):ih("et",["com",26.55,2.45,28.4,4.4,-.08]),Nd;function _n(n){for(let e of Object.values(U.surf))e.kind==="mur"&&(e.mat.userData.u.uSel.value=0);if(clearTimeout(Nd),kt&&U.surf[kt]&&n){let e=U.surf[kt].mat.userData.u.uSel;e.value=.2,Nd=setTimeout(()=>{e.value=0,yt=!0},420)}yt=!0}var Mn=()=>ye.i.find(n=>n.i===_t),Ni=n=>{let e=Me.meubles[n.t].dim,t=n.s||[1,1,1];return[e[0]*t[0],e[1]*t[1],e[2]*t[2]]},dh=(n,e={})=>{let[t,i]=Ni(n),s=((e.r??n.r)||0)*Math.PI/180,r=Math.abs(Math.cos(s)),a=Math.abs(Math.sin(s));return[(t*r+i*a)/2,(t*a+i*r)/2]},vx=[["y",4.66,4.7,6],["y",4.66,6,9.25],["x",6,4.66,7.45]],_x=n=>vx.some(e=>e[0]==="x"===n.v&&Math.abs(e[1]-n.pos)<.01&&n.s0>e[2]-.02&&n.s1<e[3]+.02);function Yd(n){let e=Me.plan.rooms[n].poly;return e.map((t,i)=>{let s=e[(i+1)%e.length],r=Math.abs(t[0]-s[0])<1e-6,a=Math.hypot(s[0]-t[0],s[1]-t[1]),o=[-(s[1]-t[1])/a,(s[0]-t[0])/a];return{v:r,pos:r?t[0]:t[1],s0:Math.min(r?t[1]:t[0],r?s[1]:s[0]),s1:Math.max(r?t[1]:t[0],r?s[1]:s[0]),n:o,i,l:a}}).filter(t=>!_x(t))}function qr(n,e,t,i=!0){let s=U.pieceDe(e,t)||U.items.get(n.i)?.room||wt,r=Me.meubles[n.t],[a,o]=dh(n),c=e,l=t,h=r.tapis?.012:.013;for(let d=0;d<2;d++)for(let u of Yd(s)){let f=u.v?c:l,p=u.v?a:o,_=u.v?l:c,m=u.v?o:a,g=u.v?u.n[0]:u.n[1];if(_+m<u.s0+.03||_-m>u.s1-.03)continue;let x=(f-u.pos)*g;if(x<-.05)continue;let y=x-p;if(y<h||i&&y<.1&&d===0){let v=u.pos+g*(p+h);u.v?c=v:l=v}}return[c,l]}function yx(n,e){let t=Mn();if(!t)return;tt={type:"item",mv:0,avant:JSON.stringify(ye),dx:0,dy:0,h:e.point.y};let i=Me.meubles[t.t],s=sc(n.clientX,n.clientY,i.mur!==void 0||i.plafond?null:Math.min(e.point.y,1.2));s&&i.mur===void 0&&(tt.dx=t.x-s.x,tt.dy=t.y-s.z)}var Ud=new Ft,Od=new N;function sc(n,e,t){return Kr(),as.setFromCamera(new De(n/Si*2-1,-(e/oi)*2+1),U.cam),Ud.set(new N(0,1,0),-(t??0)),as.ray.intersectPlane(Ud,Od)?Od.clone():null}function Mx(n){let e=Mn();if(!e)return;let t=Me.meubles[e.t];if(e.bouge=1,t.mur!==void 0){let i=Object.values(U.surf).filter(s=>s.kind==="mur").map(s=>s.mesh);if(U.vue==="visite"){as.setFromCamera(new De(n.clientX/Si*2-1,-(n.clientY/oi)*2+1),U.cam);let s=i.map(r=>Sx(r.userData.surf,as.ray)).filter(Boolean).sort((r,a)=>r.d-a.d)[0];s&&fh(e,s.s,s.u,t.mur===0?0:s.v)}else{let s=sc(n.clientX,n.clientY,1.2);s&&ph(e,s.x,s.z,t.mur===0?0:e.z)}}else if(t.plafond){let i=sc(n.clientX,n.clientY,U.vue==="visite"?2.4:0);i&&U.pieceDe(i.x,i.z)&&(e.x=i.x,e.y=i.z)}else{let i=sc(n.clientX,n.clientY,Math.min(tt.h,1.2));if(i){let s=i.x+tt.dx,r=i.z+tt.dy,a=6;if(Math.hypot(s-ee.x,r-ee.y)>a&&U.vue==="visite"){let c=a/Math.hypot(s-ee.x,r-ee.y);s=ee.x+(s-ee.x)*c,r=ee.y+(r-ee.y)*c}let o=U.pieceDe(s,r);if(!o||Me.plan.rooms[o].vide){let[c,l]=[U.pieceDe(e.x,r),U.pieceDe(s,e.y)];if(c)s=e.x;else if(l)r=e.y;else return}if($l.has(e.t)&&(e.z||0)<.05){let[,c]=Ni(e);for(let l of Yd(U.pieceDe(s,r)||wt)){let h=l.v?r:s;if(h<l.s0||h>l.s1||l.l<Ni(e)[0]*.55)continue;let d=((l.v?s:r)-l.pos)*(l.v?l.n[0]:l.n[1]);if(d<c/2+.12&&d>-.05){e.r=Math.round(Math.atan2(-l.n[0],l.n[1])*180/Math.PI);break}}}[e.x,e.y]=qr(e,s,r)}}U.poser(e),U.mode==="soleil"&&performance.now()-(tt.so||0)>70&&(U.ombres(),tt.so=performance.now()),yt=!0}function Sx(n,e){if(Me.plan.rooms[n.room].vide||Me.plan.rooms[n.room].niv!==U.niveau)return null;let t=new N(...n.n),i=new N(...n.O),s=e.direction.dot(t);if(s>-.02)return null;let r=i.sub(e.origin).dot(t)/s;if(r<.2||r>9)return null;let a=e.at(r,new N).sub(new N(...n.O)),o=a.dot(new N(...n.U)),c=a.y;return o<0||o>n.w||c<-.05||c>n.h+.05||n.rects.reduce((h,d)=>h+(d.length===4?(d[2]-d[0])*(d[3]-d[1]):n.w*n.h),0)/(n.w*n.h)<.4&&!n.rects.some(h=>Bl(h,o,c))?null:{s:n,u:o,v:c,d:r}}function fh(n,e,t,i){let[s,,r]=Ni(n),a=Me.meubles[n.t];t=Math.max(s/2+.01,Math.min(e.w-s/2-.01,t)),s>e.w&&(t=e.w/2);let o=.002;if(n.t.startsWith("rideaux")){o=.145;for(let c of Object.values(Me.plan.windows)){if(c.room!==e.room||c.kind==="petite")continue;let l=(c.s[0]+c.s[1])/2,[h,d]=c.axe==="x"?[c.pos,l]:[l,c.pos],u=(h-e.O[0])*e.U[0]+(d-e.O[2])*e.U[2],f=(h-e.O[0])*e.n[0]+(d-e.O[2])*e.n[2];Math.abs(f)<.05&&Math.abs(u-t)<.45&&(t=u)}}else i=Math.max(r/2+.05,Math.min(e.h-r/2-.03,i)),Math.abs(i-a.mur)<.06&&(i=a.mur),n.z=+i.toFixed(3);n.x=e.O[0]+e.U[0]*t+e.n[0]*o,n.y=e.O[2]+e.U[2]*t+e.n[2]*o,n.r=Math.round(Math.atan2(-e.n[0],e.n[2])*180/Math.PI)}function ph(n,e,t,i){let s=null;for(let r of Object.values(U.surf)){if(r.kind!=="mur"||Me.plan.rooms[r.room].vide||!r.rects.length)continue;let a=(e-r.O[0])*r.U[0]+(t-r.O[2])*r.U[2],o=(e-r.O[0])*r.n[0]+(t-r.O[2])*r.n[2];a<-.1||a>r.w+.1||o<-.25||(!s||Math.abs(o)<s.d)&&(s={s:r,u:a,d:Math.abs(o)})}s&&fh(n,s.s,s.u,i??1.5)}function Jd(){let n=Mn();tt&&tt.type==="item"&&n&&n.bouge&&(delete n.bouge,ss.push(tt.avant),Gr=[],Gs(),n.x=+n.x.toFixed(3),n.y=+n.y.toFixed(3),hc(),U.ombres(),zs=null,Oi(),at()),yt=!0}function hc(){let n=Mn();if(!n)return;if(Me.meubles[n.t].pose!==void 0){let t=0;for(let i of ye.i){if(i.i===n.i)continue;let s=Me.meubles[i.t];if(s.tapis||s.plafond||s.mur!==void 0||s.pose!==void 0||!["meuble_tv","chevet","commode","buffet","console","table_rect","table_ronde","table_basse","table_basse_r","bout_canape","bureau","table_balcon","chaussures","lave_linge","moi_bar","moi_table_basse","moi_table_verre","moi_etagere","moi_meuble_tv","moi_bureau_pc","moi_bureau_bois","moi_biblio_basse","moi_colonne"].includes(i.t)&&!s.pl)continue;let[r,a,o]=Ni(i),c=(i.r||0)*Math.PI/180,l=Math.cos(c),h=Math.sin(c),d=n.x-i.x,u=n.y-i.y;Math.abs(d*l+u*h)<r/2&&Math.abs(-d*h+u*l)<a/2&&(t=Math.max(t,cc[i.t]?cc[i.t]*(i.s?i.s[2]:1):o))}n.z=t}U.items.size&&ye.i.forEach(t=>{(t.i===n.i||Me.meubles[t.t].tapis||Me.meubles[n.t].tapis)&&U.poser(t)})}var cc={moi_table_basse:.38,moi_table_verre:.74,moi_bureau_pc:.745,moi_bureau_bois:.745,lave_linge:.85,buffet:.746,table_basse:.402,console:.8};function Ex(n){let e=Me.meubles[n],t={i:Math.random().toString(36).slice(2,8),t:n,x:0,y:0,r:0},i=U.vue==="visite"?wt:wt||"sej",s=U.pieces[i],r=s.centre[0],a=s.centre[1];if(U.vue==="visite"){for(let o=2.4;o>.7;o-=.2){let c=ee.x+Math.sin(ee.yaw)*o,l=ee.y-Math.cos(ee.yaw)*o;if(U.pieceDe(c,l)===i){r=c,a=l;break}}t.r=Math.round(ee.yaw*180/Math.PI/90)*90}if(nn(),ye.i.push(t),_t=t.i,e.plafond){t.x=s.centre[0],t.y=s.centre[1];let o={sej:[7.4,2.7],hall:[5.3,6],cui:[7.6,5.8],cha:[2.4,1.2],com:[27.6,3],gre:[23,3]}[i];o&&([t.x,t.y]=o)}else if(e.mur!==void 0){if(n.startsWith("rideaux")){let c=Object.values(Me.plan.windows).filter(l=>l.room===i&&l.kind!=="petite"&&!ye.i.some(h=>h.t.startsWith("rideaux")&&Math.hypot(h.x-(l.axe==="x"?l.pos:(l.s[0]+l.s[1])/2),h.y-(l.axe==="x"?(l.s[0]+l.s[1])/2:l.pos))<.4)).sort((l,h)=>1)[0];if(c){let l=(c.s[0]+c.s[1])/2;c.axe==="x"?(r=c.pos-c.out*.02,a=l):(r=l,a=c.pos-c.out*.02)}}let o=lc(ji()?Si/2+oh()/2:Si/2,oi*.4,Object.values(U.surf).filter(c=>c.kind==="mur").map(c=>c.mesh))[0];!n.startsWith("rideaux")&&o&&U.vue==="visite"?fh(t,o.object.userData.surf,o.object.userData.surf.w>.9?(o.point.x-o.object.userData.surf.O[0])*o.object.userData.surf.U[0]+(o.point.z-o.object.userData.surf.O[2])*o.object.userData.surf.U[2]:.5,e.mur):ph(t,r,a,e.mur)}else t.x=r,t.y=a,[t.x,t.y]=qr(t,r,a,!1);U.poser(t),hc(),U.lampes(),U.expos(),U.ombres(),zs=null,Oi(),ji()||document.getElementById("pan").classList.remove("bas"),at(),yn(),Ui(e.mur!==void 0?"Glisse pour le d\xE9placer sur le mur":"Glisse-le pour le placer")}function ns(n){_t=n,kt=null,_n(),n?(Vs="meubles",Xr("meubles")):at(),yt=!0}var es=(n,e=!0)=>{let t=Mn();if(!t)return;e&&nn(),n(t);let i=Me.meubles[t.t];i.mur===void 0&&!i.plafond&&([t.x,t.y]=qr(t,t.x,t.y,!1)),U.poser(t),hc(),U.lampes(),U.expos(),U.ombres(),zs=null,Oi(),yt=!0};function rc(n){es(e=>{e.r=(Math.round((e.r||0)+n)+540)%360-180}),at()}function Zd(){let n=_t;_t=null,Xi(e=>{e.i=e.i.filter(t=>t.i!==n)})}function mh(n,e=0){let[t,i]=Ni(n),s=(n.r||0)*Math.PI/180,r=Math.cos(s),a=Math.sin(s);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([o,c])=>{let l=o*(t/2-e),h=c*(i/2-e);return[n.x+l*r-h*a,n.y+l*a+h*r]})}function Bd(n,e=0){let t=Me.meubles[n.t];if(!t.L)return[mh(n,e)];let i=n.s||[1,1,1],s=t.dim[0]*i[0],r=t.dim[1]*i[1],a=t.L[0]*i[1],o=t.L[1]*i[0],c=n.m?-1:1,l=(n.r||0)*Math.PI/180,h=Math.cos(l),d=Math.sin(l),u=(f,p,_,m)=>[[f+e,p+e],[_-e,p+e],[_-e,m-e],[f+e,m-e]].map(([g,x])=>[n.x+g*h-x*d,n.y+g*d+x*h]);return[u(-s/2,-r/2,s/2,-r/2+a),c>0?u(s/2-o,-r/2,s/2,r/2):u(-s/2,-r/2,-s/2+o,r/2)]}var ic=(n,e)=>n.some(t=>e.some(i=>wx(t,i)));function wx(n,e){for(let t of[n,e])for(let i=0;i<4;i++){let s=t[i],r=t[(i+1)%4],a=[r[1]-s[1],s[0]-r[0]],o=u=>{let f=u.map(p=>p[0]*a[0]+p[1]*a[1]);return[Math.min(...f),Math.max(...f)]},[c,l]=o(n),[h,d]=o(e);if(l<=h||d<=c)return!1}return!0}function $d(n){let e=Me.meubles[n.t];if(n.t==="barriere")return[];if(e.tapis||e.plafond||e.mur!==void 0||e.pose!==void 0)return[];if(n.t==="lampadaire_arc")return[];let t=[],i=Bd(n,.025),s=n.z||0,r=s+Ni(n)[2];for(let c of ye.i){if(c.i===n.i)continue;let l=Me.meubles[c.t],h=c.z||0;if(h>=r-.03||s>=h+Ni(c)[2]-.03||l.tapis||l.plafond||l.mur!==void 0||l.pose!==void 0||c.t==="lampadaire_arc")continue;let d=f=>Me.meubles[f].ch||/^chaise|^tabouret/.test(f),u=f=>Me.meubles[f].tb||/^table_r|^table_balcon|^bureau/.test(f);d(c.t)&&u(n.t)||d(n.t)&&u(c.t)||ic(i,Bd(c,.025))&&t.push("Touche : "+l.nom.toLowerCase())}let a=Ni(n)[2];for(let[c,l]of Object.entries(Me.plan.doors)){let h=l.s[1]-l.s[0],d=l.dir>0?l.f[1]:l.f[0],u=l.axe==="x"?[Math.min(d,d+l.dir*h),l.s[0],Math.max(d,d+l.dir*h),l.s[1]]:[l.s[0],Math.min(d,d+l.dir*h),l.s[1],Math.max(d,d+l.dir*h)];if(ic(i,[[[u[0],u[1]],[u[2],u[1]],[u[2],u[3]],[u[0],u[3]]]])){t.push("G\xEAne une porte qui s'ouvre ici");break}}if((n.z||0)<.3){for(let c of ch)if(ic(i,[[[c[0]+.03,c[1]+.03],[c[2]-.03,c[1]+.03],[c[2]-.03,c[3]-.03],[c[0]+.03,c[3]-.03]]])){t.push("Touche "+c[4]);break}}for(let c of Object.values(Me.plan.windows));let o=U.pieceDe(n.x,n.y);if(o){let c=Math.min(...mh(n,.01).map(([l,h])=>U.hauteur(o,l,h)));(n.z||0)+a>c+.005&&t.push(`Trop haut ici : ${Et(c)} cm sous la pente, il en faut ${Et((n.z||0)+a)}`)}return t}var kr=document.createElementNS("http://www.w3.org/2000/svg","svg");kr.id="ov";document.body.append(kr);var Nr=new N,kd=(n,e,t)=>(Nr.set(n,t,e).applyMatrix4(U.cam.matrixWorldInverse),Nr.z>-.12?null:(Nr.applyMatrix4(U.cam.projectionMatrix),[(Nr.x+1)/2*Si,(1-Nr.y)/2*oi]));function Tx(){let n=Mn();if(!n||Hs){kr.childNodes.length&&kr.replaceChildren();return}let e=Me.meubles[n.t],t="",i=(o,c,l)=>{let h=kd(...o),d=kd(...c);if(!h||!d||Math.hypot(h[0]-d[0],h[1]-d[1])<16)return;let u=l.length*7.6+12,f=(h[0]+d[0])/2,p=(h[1]+d[1])/2;t+=`<line x1="${h[0]}" y1="${h[1]}" x2="${d[0]}" y2="${d[1]}"/><rect x="${f-u/2}" y="${p-11}" width="${u}" height="22" rx="6"/><text x="${f}" y="${p+.5}">${l}</text>`},[s,r,a]=Ni(n);if(e.mur!==void 0){if(e.mur!==0){let o=(n.z||0)-a/2;i([n.x,n.y,0],[n.x,n.y,o],Et(o)+" cm")}}else if(!e.plafond){let[o,c]=dh(n),l=(n.z||0)+.02,h=(n.r||0)%90===0;if(!n.z)for(let[d,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=[n.x+d*o,n.y+u*c],p=0,_=ye.i.filter(m=>m.i!==n.i&&!Me.meubles[m.t].tapis&&!Me.meubles[m.t].plafond&&Me.meubles[m.t].mur===void 0&&!m.z).map(m=>mh(m));for(;p<6;){p+=.02;let m=f[0]+d*p,g=f[1]+u*p;if(!U.pieceDe(m,g)||!e.tapis&&_.some(x=>Os(x,m,g)))break}p=Math.max(0,p-.01),p>.05&&p<5.9&&i([f[0],f[1],l],[f[0]+d*p,f[1]+u*p,l],Et(p)+" cm")}}kr.innerHTML=t}var Hs=!1,nh,Kl,sh,Ui=n=>{let e=document.getElementById("msg");e.textContent=n,e.classList.add("on"),clearTimeout(Ui.t),Ui.t=setTimeout(()=>e.classList.remove("on"),2600)},rh,ah,Gs=()=>{rh.disabled=!ss.length,ah.disabled=!Gr.length};function Ax(){let n=(l,h,d,u={})=>k("button",{class:"ic",title:h,"aria-label":h,onclick:d,...u},is(l));rh=n("undo","Annuler",()=>tc(1)),ah=n("redo","R\xE9tablir",()=>tc(-1));let e=n("av","Maintenir pour voir l'appartement vide",()=>{}),t=()=>{if(ks)return;ks=ye,ye=Bs(),ye.m=ks.m;let l=_t;_t=null,Mi(),_t=l,Hs=!0},i=()=>{ks&&(ye=ks,ks=null,Hs=!1,Mi())};e.addEventListener("pointerdown",t);for(let l of["pointerup","pointerleave","pointercancel","blur"])e.addEventListener(l,i);e.addEventListener("keydown",l=>{(l.key===" "||l.key==="Enter")&&t()}),e.addEventListener("keyup",i),e.addEventListener("contextmenu",l=>l.preventDefault()),e.style.touchAction="none",nh=k("div",{id:"ou",class:"pill",role:"status"}),document.body.append(k("div",{id:"haut",class:"bar"},nh,k("div",{class:"pill"},rh,ah,e,n("photo","Prendre une photo",Vx),n("part","Partager ou reprendre une version",Gx))));let s=[["murs","Murs"],["sols","Sols"],["meubles","Meubles"],["amb","Ambiances"],["lum","Lumi\xE8re"]],r=k("section",{id:"pan","aria-label":"Outils"},k("button",{id:"poi","aria-label":"Ouvrir ou replier les outils",onclick:()=>{r.classList.toggle("bas"),yn()}}),k("div",{id:"tabs",role:"tablist"},s.map(([l,h])=>k("button",{class:"tab",role:"tab","data-k":l,onclick:()=>{if(Vs===l&&!ji()&&!r.classList.contains("bas")){r.classList.add("bas"),yn();return}l!=="meubles"&&(_t=null),l!=="murs"&&(kt=null),Xr(l),_n()}},is(l),h))),k("div",{id:"corps",role:"tabpanel"}));document.body.append(r),ji()||r.classList.add("bas"),Kl=k("div",{id:"mini",class:"pill"});let a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("viewBox","-.5 -.6 10.3 10.0");let o=l=>{let h=l==="et"?Me.plan.DX:0;return`<g data-n="${l}" transform="translate(${-h} 0)"><path class="m" d="M${l==="et"?h+1.3:-.3} ${l==="et"?.2:-.3}H${h+9.6}V${l==="et"?7.15:7.75}H${l==="et"?h+1.3:-.3}z"/>`+Object.entries(Me.plan.rooms).filter(([,d])=>d.niv===l&&!d.vide).map(([d,u])=>`<path class="r" data-r="${d}" tabindex="0" role="button" aria-label="Aller : ${u.nom}" d="M${u.poly.map(f=>f.join(" ")).join("L")}z"><title>${u.nom}</title></path>`).join("")+`<path class="esc" d="M${h+4.74} 2.1h.76v2.55h-.76zM${h+4.74} 2.7h.76M${h+4.74} 3.2h.76M${h+4.74} 3.7h.76M${h+4.74} 4.2h.76M${h+5.5} 2.1h.65v.6h-.65"/></g>`};a.innerHTML=o("rdc")+o("et")+'<g id="moi"><path d="M0 0 -.75-1.5A1.68 1.68 0 0 1 .75-1.5z" fill="#2C48D955"/><circle r=".26" fill="#2C48D9"/></g>';let c=l=>{let h=l.target.dataset&&l.target.dataset.r;h&&(U.vue==="visite"?Wr(h):(wt=h,kt=null,at(),On()))};a.addEventListener("click",c),a.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&c(l)}),Kl.append(a),document.body.append(Kl),sh=a.querySelector("#moi"),document.body.append(k("div",{id:"niv",class:"pill",role:"group","aria-label":"Niveau"},[["et","Combles"],["rdc","Appart."]].map(([l,h])=>k("button",{"data-n":l,onclick:()=>ih(l)},h)))),document.body.append(k("div",{id:"vue",class:"pill",role:"group","aria-label":"Type de vue"},[["visite","Visite"],["plan","Plan"],["maquette","Maquette"]].map(([l,h])=>k("button",{"data-v":l,"aria-pressed":l==="visite",onclick:()=>l==="visite"?Wr(wt):hh(l)},h))),k("div",{id:"msg",role:"status"})),Gs(),Xr("murs",!0),On(),addEventListener("keydown",l=>{if(/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&document.activeElement.type!=="range")return;let h=l.key.toLowerCase();if((l.ctrlKey||l.metaKey)&&h==="z"){l.preventDefault(),tc(l.shiftKey?-1:1);return}if((l.ctrlKey||l.metaKey)&&h==="y"){l.preventDefault(),tc(-1);return}if(!(l.ctrlKey||l.metaKey||l.altKey)){if(_t){if(h==="r"){rc(l.shiftKey?-15:15);return}if(h==="delete"||h==="backspace"){Zd();return}if(h==="escape"){ns(null);return}let d={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[h];if(d&&Me.meubles[Mn().t].mur===void 0){l.preventDefault();let u=U.vue==="visite"?Math.round(ee.yaw/(Math.PI/2))*Math.PI/2:0,f=Math.round(Math.cos(u)),p=Math.round(Math.sin(u));es(_=>{_.x+=(d[0]*f-d[1]*p)*.05,_.y+=(d[0]*p+d[1]*f)*.05});return}}(document.activeElement===pi||document.activeElement===document.body)&&(h.startsWith("arrow")&&l.preventDefault(),yi.add(h))}}),addEventListener("keyup",l=>yi.delete(l.key.toLowerCase())),addEventListener("blur",()=>yi.clear())}function On(){let n=Me.plan.rooms[wt];nh.replaceChildren(...[k("b",{},U.vue==="visite"?n.nom:tx[U.niveau]),U.vue==="visite"&&k("span",{},U.vue==="visite"?Zl(n.aire,1)+" m\xB2":""),U.vue==="visite"&&k("span",{class:"s"},"plafond "+Zl(n.H,2)+" m")].filter(Boolean)),document.querySelectorAll("#mini g[data-n]").forEach(e=>{e.style.display=e.dataset.n===U.niveau?"":"none"}),document.querySelectorAll("#niv button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.n===U.niveau)),document.querySelectorAll("#mini .r").forEach(e=>e.classList.toggle("ici",e.dataset.r===wt))}function Rx(){sh.setAttribute("transform",`translate(${(ee.x-(U.niveau==="et"?Me.plan.DX:0)).toFixed(2)} ${ee.y.toFixed(2)}) rotate(${(ee.yaw*180/Math.PI).toFixed(1)})`),sh.style.display=U.vue==="visite"?"":"none"}function Xr(n,e){Vs=n,document.querySelectorAll(".tab").forEach(t=>t.setAttribute("aria-selected",t.dataset.k===n)),e||document.getElementById("pan").classList.remove("bas"),at(!0),yn()}function at(n){let e=document.getElementById("corps");if(!e)return;let t=e.scrollTop,i={murs:Ix,sols:Lx,meubles:_t&&Mn()?Bx:Ox,amb:kx,lum:zx}[Vs];e.replaceChildren(...i().flat().filter(Boolean)),e.scrollTop=n?0:t}var Fi=(n,e,t,i)=>k("button",{class:"sw","aria-pressed":t,onclick:i,title:n},k("i",{style:`background:${Array.isArray(e)?`linear-gradient(135deg,${e[0]} 50%,${e[1]} 50%)`:e}`}),n),Qd=(n,e)=>{let t=k("input",{type:"color",value:n,"aria-label":"Autre couleur"}),i=!1;return t.addEventListener("input",()=>{i||(nn(),i=!0),e(t.value),Mi(),Oi()}),t.addEventListener("change",()=>{i=!1,at()}),k("label",{class:"ch"},"Autre couleur",t)},Cx=(n,e)=>Ed.map(([t,i])=>[k("h3",{},t),k("div",{class:"gr co"},i.map(([s,r])=>Fi(s,r,(n||"").toUpperCase()===r.toUpperCase(),()=>e(r))))]).flat(),Px=n=>{let e=U.surf[n];if(!e)return"";let t=e.n;return`Mur ${Math.abs(t[0])>.5?t[0]>0?"ouest":"est":t[2]>0?"c\xF4t\xE9 place":"c\xF4t\xE9 cour"}, ${Zl(e.w)} m`},Dx=n=>Object.values(U.surf).filter(e=>e.kind==="mur"&&e.room===n);function ef(n,e,t){return qx(n,e,t,n.t===7?1.3:n.t===3?1.1:n.t===5||n.t===10||n.t===12?.5:n.t===14?1.5:n.t===16?2.2:n.t===17?2:n.t===18?1.5:n.t===15?1.4:n.t===1?2.4:1)}function Ix(){let n=wt,e=kt&&U.surf[kt]&&U.surf[kt].room===n,t=e?[kt]:Dx(n).map(d=>d.id),i=ye.w[t[0]]||{},s=t.every(d=>JSON.stringify(ye.w[d]||{})===JSON.stringify(i)),r=Ir.find(d=>d.id===(i.f||"uni")),a=d=>Xi(u=>{for(let f of t)u.w[f]={...u.w[f]||{},...d}}),o=i.a||r.c1||"#EDECE8",c=i.b||r.c2,l=[k("h2",{},e?Px(kt):`Murs : ${Me.plan.rooms[n].nom.toLowerCase()}`),k("p",{class:"t"},e?"Ce mur seulement.":"Touche un mur dans la vue pour ne changer que celui-l\xE0."),k("div",{class:"li",style:"margin-bottom:6px"},e&&k("button",{class:"bt",onclick:()=>{kt=null,_n(),at(!0)}},"Tous les murs de la pi\xE8ce"),k("button",{class:"bt",onclick:()=>{Xi(d=>{for(let u of Object.values(U.surf))u.kind==="mur"&&!["sdb","wc"].includes(u.room)&&!Me.plan.rooms[u.room].vide&&Me.plan.rooms[u.room].niv===Me.plan.rooms[n].niv&&(d.w[u.id]={f:i.f||"uni",a:o,b:c,h:i.h})}),Ui("Appliqu\xE9 \xE0 tout le niveau")}},"Tout ce niveau")),k("h3",{},"Finition"),k("div",{class:"gr ve"},Ir.map(d=>k("button",{class:"vg","aria-pressed":s&&d.id===r.id,onclick:()=>a({f:d.id,a:["uni","bas","raies","feuilles","ecailles","traits","chaux","arche","palmiers"].includes(d.id)?["uni","bas","raies","feuilles","ecailles","traits","chaux","arche","palmiers"].includes(r.id)?o:"#EDECE8":d.c1,b:d.c2})},ef(d,d.c1||"#EDE8DE",d.c2),d.nom)))];if(r.id==="bas"){let d=k("output",{},Et(i.h||1.05)+" cm"),u=k("input",{type:"range",min:60,max:200,step:5,value:Et(i.h||1.05),"aria-label":"Hauteur du bas"}),f=!1;u.oninput=()=>{f||(nn(),f=!0),d.textContent=u.value+" cm";for(let p of t)ye.w[p]={...ye.w[p]||{},f:"bas",h:u.value/100};Mi(),Oi()},u.onchange=()=>{f=!1},l.push(k("div",{class:"ch",style:"margin-top:8px"},k("label",{},"Hauteur"),u,d))}{let d=["bas","raies","feuilles","ecailles","traits","arche"].includes(r.id);d&&l.push(k("h3",{},"Couleur \xE0 changer"),k("div",{class:"seg"},[[!1,r.id==="bas"?"Le haut":"Le fond"],[!0,r.id==="bas"?"Le bas":"Le motif"]].map(([p,_])=>k("button",{"aria-pressed":ql===p,onclick:()=>{ql=p,at()}},_))));let u=d&&ql,f=r.id==="tasseaux"?null:u?"b":"a";f?l.push(...Cx(s?u?c:o:null,p=>a({f:r.id,[f]:p})),Qd(u?c:o,p=>{for(let _ of t)ye.w[_]={...ye.w[_]||{},f:r.id,[f]:p}})):l.push(k("h3",{},"Bois"),k("div",{class:"gr co"},Us.map(p=>Fi(p[0],[p[1],p[2]],o===p[1],()=>a({f:r.id,a:p[1],b:p[2]})))))}l.push(k("h3",{},"Plafond"),k("div",{class:"gr co"},[["Blanc","#F1F0EC"],["Craie","#F1EBDD"],["Poudre","#E2C6B9"],["Sauge","#A3AE93"],["Nuit","#23304A"]].map(([d,u])=>Fi(d,u,(ye.p[n]||"#F1F0EC")===u,()=>Xi(f=>{f.p[n]=u})))),k("h3",{},"Portes"),k("div",{class:"gr co"},[["Blanc","#EFEEEA"],["Lin","#D9CDB8"],["Sauge","#97A58A"],["Nuit","#2B3A52"],["Noir","#2C2D2E"]].map(([d,u])=>Fi(d,u,(ye.x.porte||"#EFEEEA")===u,()=>Xi(f=>{f.x.porte=u})))));let h=(d,u,f,p,_)=>[k("h3",_?{id:_}:{},d),k("div",{class:"gr co"},f.map(([m,...g])=>Fi(m,g[1]&&typeof g[1]=="string"&&g[2]!==6&&u!=="cred"&&u!=="bain"&&u!=="sou"?[g[0],g[1]]:g[0],(ye.x[u]||p)[0]===g[0]&&((ye.x[u]||p)[1]||"")===(g[1]||""),()=>Xi(x=>{x.x[u]=g}))))];return l.push(k("h3",{},"Rideaux des fen\xEAtres"),k("div",{class:"gr co"},[["Aubergine","#2C232B"],["Lin","#D9CDB8"],["Blanc","#EFEDE6"],["Sapin","#25392F"],["Terracotta","#A95F42"],["Nuit","#23304A"]].map(([d,u])=>Fi(d,u,(ye.x.rideaux||"#2C232B")===u,()=>Xi(f=>{f.x.rideaux=u}))))),n==="hall"&&l.push(k("h3",{},"Rideau de l'entr\xE9e"),k("div",{class:"gr co"},[["Framboise","#B5123F"],["Moutarde","#BE8D35"],["Sapin","#25392F"],["Lin","#D9CDB8"]].map(([d,u])=>Fi(d,u,(ye.x.entree||"#B5123F")===u,()=>Xi(f=>{f.x.entree=u}))))),(n==="hall"||n==="com"||n==="sej")&&l.push(...h("Marches de l'escalier","marche",[["Actuel","#5A3024","#2E1712"],...Us],["#5A3024","#2E1712"])),(n==="com"||n==="gre")&&l.push(k("h3",{},"Charpente"),k("div",{class:"gr co"},[["Blanchie","#EDECE8"],["Ch\xEAne","#A9835A"],["Sombre","#4A3324"]].map(([d,u])=>Fi(d,u,(ye.x.poutre||"#EDECE8")===u,()=>Xi(f=>{f.x.poutre=u}))))),l}function Lx(){let n=wt,e=ye.s[n]||{},t=Ql(n),i=Me.plan.rooms[n].niv,s=i==="et"?["com"]:["sej","hall","cui","cha","dre"],r=(c,l,h)=>Xi(d=>{let u={id:c};if(l&&(u.a=l,u.b=h),Wl)for(let f of[...s,...s.includes(n)?[]:[n]])d.s[f]=u;else d.s[n]=u}),a=Lr.find(c=>c.id===t),o=[k("h2",{},`Sol : ${Me.plan.rooms[n].nom.toLowerCase()}`),k("div",{class:"seg",style:"margin:10px 0 14px"},[[!1,"Cette pi\xE8ce"],[!0,"Tout ce niveau"]].map(([c,l])=>k("button",{"aria-pressed":Wl===c,onclick:()=>{Wl=c,at()}},l))),k("div",{class:"gr ve"},Lr.map(c=>k("button",{class:"vg","aria-pressed":c.id===t,onclick:()=>r(c.id)},ef(c,c.c1,c.c2),c.nom)))];return a.t===7&&o.push(k("h3",{},"Teinte du bois"),k("div",{class:"gr co"},Us.map(c=>Fi(c[0],[c[1],c[2]],(e.a||a.c1)===c[1],()=>r(t,c[1],c[2]))))),[6,8,9,10,11,12,18].includes(a.t)&&o.push(k("h3",{},"Couleur"),k("div",{class:"gr co"},[["D'origine",a.c1],["Cr\xE8me","#DDD5C6"],["Blanc","#E9E6E0"],["Gris","#A9A7A4"],["Terre","#B0633F"],["Sauge","#97A58A"],["Bleu","#6F8C9C"],["Nuit","#2B3A52"],["Anthracite","#4A4C4E"],["Miel","#DDB05C"]].map(([c,l])=>Fi(c,l,(e.a||a.c1)===l,()=>r(t,l,a.c2))))),o}var Fx=["Chez toi","Salon","Chambre","D\xE9co","Lumi\xE8res","Entr\xE9e","Cuisine et eau","Balcon"],Nx=n=>n.dim[2]<.05?`${Et(n.dim[0])} \xD7 ${Et(n.dim[1])} cm`:n.mur!==void 0?`${Et(n.dim[0])} \xD7 ${Et(n.dim[2])} cm`:`${Et(n.dim[0])} \xD7 ${Et(n.dim[1])} \xD7 ${Et(n.dim[2])} cm`,nc="moi",Ux=["kivik","soderhamn","landskrona","ektorp","klippan","glostad3","glostad","friheten","poang","strandmon","ekenaset","lack","vittsjo","lack_a","gladom","lisabo","docksta","lisabo_c","voxlov","odger","teodores","stefan","kyrre","besta","kallax77","kallax147","kallax4","billy80","billy40","ivar","malm","tarva","slattum","hemnes_b","sniglar","hemnes_ch","knarrevik","storklinta6","storklinta3","hemnes8","hemnes3","pax","brimnes","kleppstad"].map(n=>"ik_"+n),zd=n=>{let e=Ux.indexOf(n);return e<0?99:e},ac=n=>n.toLocaleString("fr-FR",{style:"currency",currency:"EUR"}),tf=(n,e,t)=>k("a",{class:t,href:n,target:"_blank",rel:"noopener noreferrer"},e);function Ox(){let n=nc==="ikea",e=nc==="moi",t=Object.entries(Me.meubles).filter(([o,c])=>e?c.cat==="Chez toi":n?!!c.ik:!c.ik&&c.cat!=="Chez toi").sort((o,c)=>zd(o[0])-zd(c[0])),i=Fx.filter(o=>t.some(([,c])=>c.cat===o));i.includes(Fr)||(Fr=i[0]);let s=[k("div",{class:"seg",style:"margin:0 0 12px"},[["moi","Chez toi"],["ikea","IKEA"],["libre","Autres"]].map(([o,c])=>k("button",{"aria-pressed":nc===o,onclick:()=>{nc=o,at(!0)}},c))),i.length>1&&k("div",{class:"fil"},i.map(o=>k("button",{"aria-pressed":o===Fr,onclick:()=>{Fr=o,at(!0)}},o))),k("div",{class:"gr me"},t.filter(([,o])=>o.cat===Fr).map(([o,c])=>k("button",{class:"ca",onclick:()=>Ex(o)},Wx(o),k("b",{},c.nom),k("span",{},Nx(c)),n&&k("span",{class:"px"},ac(c.ik[0]))))),k("p",{class:"t",style:"margin-top:14px"},n?"Formes redessin\xE9es d'apr\xE8s les fiches IKEA, aux dimensions officielles. Prix relev\xE9s sur ikea.com/fr le 27 d\xE9cembre 2026, \xE0 v\xE9rifier avant achat.":e?"Tes meubles, dessin\xE9s d'apr\xE8s la vid\xE9o. Leurs dimensions sont estim\xE9es : r\xE8gle-les une fois le meuble pos\xE9 (rubrique \xAB Dimensions exactes \xBB).":"Dimensions en largeur, profondeur, hauteur. Toutes se r\xE8glent une fois le meuble pos\xE9.")],r={};for(let o of ye.i)Me.meubles[o.t].ik&&(r[o.t]=(r[o.t]||0)+1);let a=Object.keys(r);return a.length&&s.push(k("h3",{},"Ma liste IKEA"),k("ul",{class:"li2"},a.map(o=>{let c=Me.meubles[o];return k("li",{},tf(c.ik[1],(r[o]>1?r[o]+" \xD7 ":"")+c.nom),k("span",{},ac(c.ik[0]*r[o])))}),k("li",{class:"to"},k("b",{},"Total"),k("b",{},ac(a.reduce((o,c)=>o+Me.meubles[c].ik[0]*r[c],0))))),k("p",{class:"t"},"Matelas, literie, ampoules, objets de d\xE9coration et livraison non compris.")),ye.i.length&&s.push(k("button",{class:"bt s",onclick:()=>{ye.i.length&&Xi(o=>{o.i=[]}),Ui("Meubles retir\xE9s. Annuler les ram\xE8ne.")}},"Retirer tous les meubles")),s}function Bx(){let n=Mn(),e=Me.meubles[n.t],[t,i,s]=Ni(n),r={...e.c0||{},...n.c||{}},a=(p,_)=>{es(m=>{m.c={...m.c||{},[p]:_}}),at()},o=new Set(e.g.map(p=>p.m)),c=$d(n),l=e.lit===1,h=[k("div",{class:"li",style:"justify-content:space-between;flex-wrap:nowrap;align-items:flex-start"},k("h2",{},e.nom),k("button",{class:"bt p",onclick:()=>ns(null)},"Termin\xE9")),k("p",{class:"t",style:"font-variant-numeric:tabular-nums"},e.mur!==void 0?`${Et(t)} \xD7 ${Et(s)} cm`:e.tapis?`${Et(t)} \xD7 ${Et(i)} cm`:`${Et(t)} \xD7 ${Et(i)} \xD7 ${Et(s)} cm${l&&n.t!=="lit_bebe"&&!n.t.startsWith("moi_")?e.ik?", cadre seul":", couette comprise":""}`)];h.push(k("div",{class:"li"},e.mur===void 0&&k("button",{class:"bt","aria-label":"Tourner \xE0 gauche",onclick:()=>rc(-15)},is("tg")),e.mur===void 0&&k("button",{class:"bt","aria-label":"Tourner \xE0 droite",onclick:()=>rc(15)},is("td")),e.mur===void 0&&k("button",{class:"bt",onclick:()=>rc(90)},"90\xB0"),k("button",{class:"bt","aria-label":"Dupliquer",onclick:()=>{nn();let p=ex(n);if(p.i=Math.random().toString(36).slice(2,8),e.mur===void 0){let _=dh(n);[p.x,p.y]=qr(p,n.x+_[0]*2+.08,n.y,!1),Math.abs(p.x-n.x)<_[0]&&([p.x,p.y]=qr(p,n.x,n.y+_[1]*2+.08,!1))}else{let _=-(n.r||0)*Math.PI/180;ph(p,n.x+Math.cos(_)*(t+.08),n.y-Math.sin(_)*(t+.08),n.z)}ye.i.push(p),_t=p.i,U.poser(p),hc(),U.ombres(),Oi(),at(),yt=!0}},is("dup")),k("button",{class:"bt s","aria-label":"Supprimer",onclick:Zd},is("sup")),e.miroir&&k("button",{class:"bt",onclick:()=>{es(p=>{p.m=p.m?0:1}),at()}},"Inverser l'angle"),e.lampe&&k("button",{class:"bt",onclick:()=>{let p=n.on!==void 0?n.on:U.mode==="soir";es(_=>{_.on=!p}),at()}},(n.on!==void 0?n.on:U.mode==="soir")?"\xC9teindre":"Allumer"))),e.ik&&h.push(k("div",{class:"ik"},k("b",{},ac(e.ik[0])),tf(e.ik[1],"Voir sur ikea.com"))),c.forEach(p=>h.push(k("p",{class:"al"},p)));let d=(p,_,m,g=wd)=>[k("h3",{},p),k("div",{class:"gr co"},g.map(([x,y])=>Fi(x,y,(r[_]||m)===y,()=>a(_,y)))),Qd(r[_]||m,x=>{n.c={...n.c||{},[_]:x}})];if(e.tapis&&h.push(k("h3",{},"Motif"),k("div",{class:"fil"},Td.map(p=>k("button",{"aria-pressed":(r.tapis||"berbere")===p.id,onclick:()=>a("tapis",p.id)},p.nom))),...d("Fond","tissu","#E9E1D2"),...d("Motif, couleur","tissu2","#6B5344")),o.has("tissu")&&h.push(...d(l?"T\xEAte de lit":(n.t.startsWith("rideaux"),"Tissu"),"tissu",l?"#B7AB98":"#CDBfA8")),o.has("bois")&&h.push(k("h3",{},"Bois"),k("div",{class:"gr co"},Us.map(p=>Fi(p[0],[p[1],p[2]],(r.bois||Us[0].slice(1))[0]===p[1],()=>a("bois",[p[1],p[2]]))))),o.has("tissu2")&&h.push(...d(l?"Plaid":"Coussin","tissu2","#A95F42")),l&&o.has("tissu3")&&h.push(...d("Couette","drap","#F6F2EA")),o.has("art")&&!n.t.startsWith("moi_")&&h.push(k("h3",{},"Image"),k("div",{class:"seg"},[0,1,2,3].map(p=>k("button",{"aria-pressed":(r.art||0)===p,onclick:()=>a("art",p)},String(p+1))))),o.has("metal")&&!o.has("tissu")&&h.push(...d("M\xE9tal","metal","#2B2B2C",[["Noir","#2B2B2C"],["Blanc","#E9E6E0"],["Sauge","#93A084"],["Terracotta","#A95F42"],["Moutarde","#BE8D35"],["Sapin","#2F5A4E"]])),e.ik)return h.push(k("p",{class:"t",style:"margin-top:16px"},"Dimensions officielles, non modifiables. Les teintes sont libres : v\xE9rifie celles qui existent en magasin.")),h;h.push(k("h3",{},"Dimensions exactes"));let u=n.s||[1,1,1],f=e.tapis?[["Longueur",0],["Largeur",1]]:e.mur!==void 0?[["Largeur",0],["Hauteur",2]]:[["Largeur",0],["Profondeur",1],["Hauteur",2]];for(let[p,_]of f){let m=e.dim[_],g=k("output",{},Et(m*u[_])+" cm"),x=k("input",{type:"range",min:Math.round(m*50),max:Math.round(m*180),step:1,value:Et(m*u[_]),"aria-label":p}),y=!1;x.oninput=()=>{y||(nn(),y=!0),g.textContent=x.value+" cm",es(v=>{let T=[...v.s||[1,1,1]];T[_]=+(x.value/100/m).toFixed(4),v.s=T},!1)},x.onchange=()=>{y=!1,at()},h.push(k("div",{class:"ch"},k("label",{},p),x,g))}return n.s&&h.push(k("button",{class:"bt",onclick:()=>{es(p=>{delete p.s}),at()}},"Taille d'origine")),h}function kx(){return[k("h2",{},"Partir d'un am\xE9nagement"),k("p",{class:"t"},"Tout reste modifiable ensuite, et Annuler ram\xE8ne ta version."),k("div",{class:"am"},nf())]}var nf=(n=()=>{})=>[...ec.map(e=>k("button",{onclick:()=>{_t=null,kt=null,nn();let t=ye.m;ye=e.f(Me.plan),ye.m=t,Mi(),Oi(),Gs(),at(),n(),Ui(e.nom)}},k("i",{},e.pal.map(t=>k("u",{style:"background:"+t}))),k("div",{},k("b",{},e.nom),k("span",{},e.txt)))),k("button",{onclick:()=>{_t=null,kt=null,nn();let e=ye.m;ye=Bs(),ye.m=e,Mi(),Oi(),Gs(),at(),n()}},k("i",{},["#EDECE8","#B98A55","#6B6864","#6A2F22"].map(e=>k("u",{style:"background:"+e}))),k("div",{},k("b",{},"Appartement vide"),k("span",{},"Murs et sols d'aujourd'hui, sans aucun meuble, pour repartir de z\xE9ro.")))];function zx(){return[k("h2",{},"Lumi\xE8re"),k("div",{class:"seg",style:"margin:10px 0 12px"},[["jour","Jour"],["soleil","Soleil de 14 h"],["soir","Soir"]].map(([n,e])=>k("button",{"aria-pressed":(ye.m||"jour")===n,onclick:()=>{ye.m=n,U.mode=n,U.majLumiere(),Oi(),at(),yt=!0}},e))),k("p",{class:"t"},{jour:"Ciel couvert, lumi\xE8re douce.",soleil:"La fa\xE7ade regarde le nord-nord-ouest : le soleil arrive par la cour, dans la cuisine et sous la verri\xE8re.",soir:"Tes lampes s'allument. Touche-en une pour l'\xE9teindre."}[ye.m||"jour"]),ye.m==="soir"&&k("label",{class:"ch"},"Plafonniers allum\xE9s",(()=>{let n=k("input",{type:"checkbox"});return n.checked=U.plafonniers!==!1,n.onchange=()=>{U.plafonniers=n.checked,U.majLumiere(),yt=!0},n})()),k("h3",{},"Portes"),k("div",{class:"li"},k("button",{class:"bt",onclick:()=>{for(let n of Object.values(U.portes))n.cible=1;yt=!0}},"Tout ouvrir"),k("button",{class:"bt",onclick:()=>{for(let n of Object.values(U.portes))n.cible=0;yt=!0}},"Tout fermer")),k("p",{class:"t",style:"margin-top:10px"},"Dans la visite, touche une porte pour l'ouvrir ou la fermer, et l'escalier pour changer de niveau. La vue dehors est une illustration ; immeubles d'apr\xE8s \xA9 les contributeurs d'OpenStreetMap.")]}function Hx(){let n=k("dialog",{"aria-labelledby":"bt"},k("div",{},k("h2",{id:"bt"},"Ton appartement, \xE0 r\xE9am\xE9nager"),k("p",{class:"t"},ji()?"Glisse pour regarder, clique au sol pour marcher, clique un meuble puis glisse-le pour le d\xE9placer. Clique l'escalier pour monter. Dimensions estim\xE9es d'apr\xE8s la vid\xE9o.":"Glisse pour regarder, touche le sol pour marcher, touche un meuble puis glisse-le pour le d\xE9placer. Touche l'escalier pour monter. Dimensions estim\xE9es d'apr\xE8s la vid\xE9o."),k("div",{class:"am",style:"margin-top:16px"},nf(()=>n.close()))));document.body.append(n),n.addEventListener("close",()=>n.remove()),n.addEventListener("click",e=>{e.target===n&&n.close()}),n.showModal()}async function Gx(){let n=await ax(ye),e=location.protocol.startsWith("http"),t=e?location.origin+location.pathname+"#v="+n:n,i=k("textarea",{readonly:!0,"aria-label":"Ta version"});i.value=t;let s=k("textarea",{placeholder:"Colle ici un lien ou un code re\xE7u","aria-label":"Version re\xE7ue"}),r=k("dialog",{},k("div",{},k("button",{class:"ic fer","aria-label":"Fermer",onclick:()=>r.close()},is("fer")),k("h2",{},"Partager ta version"),k("p",{class:"t"},e?"Ce lien contient tes couleurs et tes meubles.":"Ce code contient tes couleurs et tes meubles. La personne le colle dans son propre fichier."),i,k("div",{class:"li",style:"margin-top:10px"},k("button",{class:"bt p",onclick:async()=>{try{await navigator.clipboard.writeText(t)}catch{i.select(),document.execCommand("copy")}Ui("Copi\xE9"),r.close()}},e?"Copier le lien":"Copier le code")),k("h3",{},"Reprendre une version"),s,k("div",{class:"li",style:"margin-top:10px"},k("button",{class:"bt",onclick:async()=>{try{let a=await Vd(s.value.split("v=").pop());nn(),ye=a,Mi(),Oi(),at(),r.close(),Ui("Version ouverte")}catch{Ui("Ce code n'est pas lisible. V\xE9rifie qu'il est complet.")}}},"Ouvrir"))));document.body.append(r),r.addEventListener("close",()=>r.remove()),r.showModal()}function Vx(){let n=Si,e=oi,i=n<e?1440:2400,s=Math.round(i*e/n),r=U.r.getPixelRatio();Hs=!0;let a=U.R.niv;U.r.setPixelRatio(1),U.r.setSize(i,s,!1),Kr(),U.R.niv=3,U.R.net=1;for(let o=0;o<32;o++)U.R.image(U.expo,o===0);U.R.net=0,U.R.niv=a,pi.toBlob(o=>{let c=k("a",{href:URL.createObjectURL(o),download:`appartement-${Me.plan.rooms[wt].nom.toLowerCase().replace(/ /g,"-")}.jpg`});c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),4e3),U.r.setPixelRatio(r),Hs=!1,yn(),Ui("Photo enregistr\xE9e")},"image/jpeg",.92)}var zr={},ts,Or,jr,Hr=[];function sf(){ts=new Pi,ts.background=new Ce("#ECE9E2"),Or=new Nt(26,1.18,.05,40),jr=new Dt(236,200,{samples:4,type:Ut})}function rf(n,e=1){let t=new Uint16Array(188800);U.r.readRenderTargetPixels(jr,0,0,236,200,t);let i=n.getContext("2d"),s=i.createImageData(236,200),r=tr.fromHalfFloat;for(let a=0;a<200;a++)for(let o=0;o<236;o++){let c=((199-a)*236+o)*4,l=(a*236+o)*4;for(let h=0;h<3;h++){let d=Math.min(1,r(t[c+h])*e);s.data[l+h]=255*(d<.0031?d*12.92:1.055*d**(1/2.4)-.055)}s.data[l+3]=255}i.putImageData(s,0,0)}function Wx(n){let e=k("canvas",{width:236,height:200,class:"vi","aria-hidden":"true"});return zr[n]?(e.getContext("2d").drawImage(zr[n],0,0),e):(Hr.push([n,e]),Hr.length===1&&requestAnimationFrame(af),e)}function af(){let n=performance.now();for(;Hr.length&&performance.now()-n<14;){let[e,t]=Hr.shift();if(t.isConnected){if(ts||sf(),!zr[e]){let i=Me.meubles[e];i.id=e;let s=U.pieces.sej.R,r=new Qt,a=[],o=U.pieces.sej.env||U.pieces.cha.env;for(let{m:v,geo:T}of U.maillesMeuble(e)){let E=U.materiau(v,i,i.c0||{},s);E.isShaderMaterial?E.uniforms.tM&&E.uniforms.f.value.set("#aeb6b6").multiplyScalar(1/U.pieces.sej.ex):(E.envMap=o&&o.texture,E.envMapIntensity=1),(v==="tapis"||v==="art")&&!T.userData.fait&&(U.uvObjet(T,1,i),T.attributes.uv.needsUpdate=!0,T.userData.fait=1),a.push(E),r.add(new Je(T,E))}let c=new qn("#fff",.1);c.position.set(-2,3,3),ts.clear(),ts.add(r,c);let l=new Di().setFromObject(r),h=l.getCenter(new N),d=l.getSize(new N),u=Math.max(d.length()/2,.12),f=i.mur!==void 0?new N(.25,.08,1):i.tapis?new N(.25,.9,.75):new N(-.55,.42,1);Or.position.copy(h).add(f.normalize().multiplyScalar(u/Math.sin(13*Math.PI/180)*(d.y>1.6*Math.max(d.x,d.z)?1.05:.92))),Or.lookAt(h),Or.updateMatrixWorld();let p=U.r.getRenderTarget(),_=U.r.toneMapping;U.r.toneMapping=ei;let m=U.pieces.sej.ex,g=U.r.shadowMap.needsUpdate;U.r.shadowMap.needsUpdate=!1,ts.background.set("#ECE9E2").multiplyScalar(1/(m*1.15));let x=U.r.clippingPlanes;U.r.clippingPlanes=[],U.r.setRenderTarget(jr),U.r.render(ts,Or),U.r.clippingPlanes=x;let y=k("canvas",{width:236,height:200});rf(y,m*1),U.r.setRenderTarget(p),U.r.toneMapping=_,U.r.shadowMap.needsUpdate=g,a.forEach(v=>v.dispose()),zr[e]=y}t.getContext("2d").drawImage(zr[e],0,0)}}Hr.length&&requestAnimationFrame(af)}var Yl={},Ur,Jl;function qx(n,e,t,i){let s=n.id+e+t,r=k("canvas",{width:236,height:200});return(()=>{if(!Yl[s]){Ur||(Ur=new Pi,Jl=new Li(-.59,.59,.5,-.5,.1,5),Jl.position.z=1);let o=Object.values(U.surf).find(p=>p.kind==="mur");jr||sf();let c=new Mt({uniforms:{uTy:{value:n.t},uRu:{value:.5},uC1:{value:new Ce(e||"#EDECE8")},uC2:{value:new Ce(t||"#fff")},uPa:{value:new Ye(...n.p||[0,0,0,0])},uTex:{value:U.tex[n.t===4?"brique":n.t===5?"bois":n.tex]||U.tex.bois},ech:{value:i}},vertexShader:"varying vec2 vM; uniform float ech; void main(){ vM=(position.xy+vec2(.59,.5))*ech; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:U.motifGLSL+"void main(){ vec3 c=motif(); gl_FragColor=vec4(c,1.); }"}),l=new Je(new hi(1.18,1),c);Ur.clear(),Ur.add(l);let h=U.r.getRenderTarget(),d=U.r.toneMapping,u=U.r.shadowMap.needsUpdate;U.r.toneMapping=ei,U.r.shadowMap.needsUpdate=!1,U.r.setRenderTarget(jr),U.r.render(Ur,Jl);let f=k("canvas",{width:236,height:200});rf(f,1.02),U.r.setRenderTarget(h),U.r.toneMapping=d,U.r.shadowMap.needsUpdate=u,c.dispose(),Yl[s]=f}r.getContext("2d").drawImage(Yl[s],0,0)})(),r}})();
