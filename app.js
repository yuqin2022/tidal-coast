var Rs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Id=0,ah=1,Pd=2;var ch=1,oc=2,ki=3,Pn=0,Bn=1,un=2,hs=0,ni=1,Ho=2,lh=3,hh=4,Dd=5,Es=100,Ld=101,Nd=102,Ud=103,Fd=104,Od=200,Bd=201,zd=202,kd=203,Ha=204,Va=205,Hd=206,Vd=207,Gd=208,Wd=209,Xd=210,qd=211,Yd=212,Zd=213,Kd=214,ac=0,cc=1,lc=2,Vs=3,hc=4,uc=5,dc=6,fc=7,uh=0,jd=1,Jd=2,us=0,$d=1,Qd=2,ef=3,pc=4,tf=5,nf=6,sf=7,Kl="attached",rf="detached",dh=300,Js=301,$s=302,mc=303,gc=304,Vo=306,Di=1e3,Ii=1001,Dr=1002,ln=1003,xc=1004;var Qs=1005;var $t=1006,Yr=1007;var Ti=1008;var si=1009,fh=1010,ph=1011,Zr=1012,_c=1013,Hi=1014,ai=1015,Vi=1016,yc=1017,vc=1018,Kr=1020,mh=35902,gh=35899,xh=1021,_h=1022,zn=1023,Lr=1026,jr=1027,Mc=1028,bc=1029,yh=1030,Sc=1031;var Ec=1033,Go=33776,Wo=33777,Xo=33778,qo=33779,Tc=35840,wc=35841,Ac=35842,Rc=35843,Cc=36196,Ic=37492,Pc=37496,Dc=37808,Lc=37809,Nc=37810,Uc=37811,Fc=37812,Oc=37813,Bc=37814,zc=37815,kc=37816,Hc=37817,Vc=37818,Gc=37819,Wc=37820,Xc=37821,qc=36492,Yc=36494,Zc=36495,Kc=36283,jc=36284,Jc=36285,$c=36286;var Gs=2300,Ws=2301,ka=2302,jl=2400,Jl=2401,$l=2402,of=2500;var vh=0,Yo=1,Jr=2,af=3200,cf=3201;var Mh=0,lf=1,wi="",Kt="srgb",En="srgb-linear",_o="linear",Vt="srgb";var Hs=7680;var Ql=519,hf=512,uf=513,df=514,bh=515,ff=516,pf=517,mf=518,gf=519,Ga=35044,Jt=35048;var Sh="300 es",yi=2e3,yo=2001;var Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,go=Math.PI/180,Xs=180/Math.PI;function vi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function Eh(i,e){return(i%e+e)%e}function lm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hm(i,e,t){return i!==e?(t-i)/(e-i):0}function xo(i,e,t){return(1-t)*i+t*e}function um(i,e,t,n){return xo(i,e,1-Math.exp(-t*n))}function dm(i,e=1){return e-Math.abs(Eh(i,e*2)-e)}function fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gm(i,e){return i+Math.random()*(e-i)}function xm(i){return i*(.5-Math.random())}function _m(i){i!==void 0&&(qu=i);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ym(i){return i*go}function vm(i){return i*Xs}function Mm(i){return(i&i-1)===0&&i!==0}function bm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Em(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Zo={DEG2RAD:go,RAD2DEG:Xs,generateUUID:vi,clamp:Tt,euclideanModulo:Eh,mapLinear:lm,inverseLerp:hm,lerp:xo,damp:um,pingpong:dm,smoothstep:fm,smootherstep:pm,randInt:mm,randFloat:gm,randFloatSpread:xm,seededRandom:_m,degToRad:ym,radToDeg:vm,isPowerOfTwo:Mm,ceilPowerOfTwo:bm,floorPowerOfTwo:Sm,setQuaternionFromProperEuler:Em,normalize:Ht,denormalize:_i},nt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-a,p=l*d+c*f+u*g+h*x,M=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let A=Math.sqrt(T),w=Math.atan2(A,p*M);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let v=a*M;if(l=l*m+d*v,c=c*m+f*v,u=u*m+g*v,h=h*m+x*v,m===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bl.copy(this).projectOnVector(e),this.sub(bl)}reflect(e){return this.sub(bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new L,Yu=new rn,yt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],T=s[4],v=s[7],A=s[2],w=s[5],C=s[8];return r[0]=o*x+a*M+l*A,r[3]=o*m+a*T+l*w,r[6]=o*p+a*v+l*C,r[1]=c*x+u*M+h*A,r[4]=c*m+u*T+h*w,r[7]=c*p+u*v+h*C,r[2]=d*x+f*M+g*A,r[5]=d*m+f*T+g*w,r[8]=d*p+f*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new yt;function Th(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=Nr("canvas");return i.style.display="block",i}var Zu={};function Ur(i){i in Zu||(Zu[i]=!0,console.warn(i))}function _f(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ku=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let i={enabled:!0,workingColorSpace:En,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Vt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vt&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[En]:{primaries:e,whitePoint:n,transfer:_o,toXYZ:Ku,fromXYZ:ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:Ku,fromXYZ:ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}var Pt=Tm();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,Wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xr===void 0&&(xr=Nr("canvas")),xr.width=e.width,xr.height=e.height;let s=xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wm=0,Fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(El(s[o].image)):r.push(El(s[o]))}else r=El(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Am=0,Tl=new L,hn=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=$t,o=Ti,a=zn,l=si,c=i.DEFAULT_ANISOTROPY,u=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=vi(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=dh;hn.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,v=(f+1)/2,A=(p+1)/2,w=(u+d)/4,C=(h+x)/4,O=(g+m)/4;return T>v&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=C/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=O/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=O/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new hn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vo=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),xa.subVectors(this.max,ao),_r.subVectors(e.a,ao),yr.subVectors(e.b,ao),vr.subVectors(e.c,ao),xs.subVectors(yr,_r),_s.subVectors(vr,yr),Os.subVectors(_r,vr);let t=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Os.z,Os.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Os.z,0,-Os.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Os.y,Os.x,0];return!wl(t,_r,yr,vr,xa)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,_r,yr,vr,xa))?!1:(_a.crossVectors(xs,_s),t=[_a.x,_a.y,_a.z],wl(t,_r,yr,vr,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new L,new L,new L,new L,new L,new L,new L,new L],mi=new L,ga=new yn,_r=new L,yr=new L,vr=new L,xs=new L,_s=new L,Os=new L,ao=new L,xa=new L,_a=new L,Bs=new L;function wl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bs.fromArray(i,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),u=n.dot(Bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Rm=new yn,co=new L,Al=new L,Wn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(co,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(Al)),this.expandByPoint(co.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$i=new L,Rl=new L,ya=new L,ys=new L,Cl=new L,va=new L,Il=new L,ii=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rl.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(Rl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ya),a=ys.dot(this.direction),l=-ys.dot(ya),c=ys.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Rl).addScaledVector(ya,d),f}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){Cl.subVectors(t,e),va.subVectors(n,e),Il.crossVectors(Cl,va);let o=this.direction.dot(Il),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ys.subVectors(this.origin,e);let l=a*this.direction.dot(va.crossVectors(ys,va));if(l<0)return null;let c=a*this.direction.dot(Cl.cross(ys));if(c<0||l+c>o)return null;let u=-a*ys.dot(Il);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Mr.setFromMatrixColumn(e,0).length(),r=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cm,e,Im)}lookAt(e,t,n){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),vs.crossVectors(n,ei),vs.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),vs.crossVectors(n,ei)),vs.normalize(),Ma.crossVectors(ei,vs),s[0]=vs.x,s[4]=Ma.x,s[8]=ei.x,s[1]=vs.y,s[5]=Ma.y,s[9]=ei.y,s[2]=vs.z,s[6]=Ma.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],T=n[7],v=n[11],A=n[15],w=s[0],C=s[4],O=s[8],b=s[12],y=s[1],I=s[5],N=s[9],W=s[13],X=s[2],U=s[6],V=s[10],re=s[14],$=s[3],xe=s[7],Ee=s[11],be=s[15];return r[0]=o*w+a*y+l*X+c*$,r[4]=o*C+a*I+l*U+c*xe,r[8]=o*O+a*N+l*V+c*Ee,r[12]=o*b+a*W+l*re+c*be,r[1]=u*w+h*y+d*X+f*$,r[5]=u*C+h*I+d*U+f*xe,r[9]=u*O+h*N+d*V+f*Ee,r[13]=u*b+h*W+d*re+f*be,r[2]=g*w+x*y+m*X+p*$,r[6]=g*C+x*I+m*U+p*xe,r[10]=g*O+x*N+m*V+p*Ee,r[14]=g*b+x*W+m*re+p*be,r[3]=M*w+T*y+v*X+A*$,r[7]=M*C+T*I+v*U+A*xe,r[11]=M*O+T*N+v*V+A*Ee,r[15]=M*b+T*W+v*re+A*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=h*m*c-x*d*c+x*l*f-a*m*f-h*l*p+a*d*p,T=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,v=u*x*c-g*h*c+g*a*f-o*x*f-u*a*p+o*h*p,A=g*h*l-u*x*l-g*a*d+o*x*d+u*a*m-o*h*m,w=t*M+n*T+s*v+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=M*C,e[1]=(x*d*r-h*m*r-x*s*f+n*m*f+h*s*p-n*d*p)*C,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*C,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*C,e[4]=T*C,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*C,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*C,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*C,e[8]=v*C,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*C,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*C,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*C,e[12]=A*C,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*C,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*C,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,x=o*u,m=o*h,p=a*h,M=l*c,T=l*u,v=l*h,A=n.x,w=n.y,C=n.z;return s[0]=(1-(x+p))*A,s[1]=(f+v)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+T)*C,s[9]=(m-M)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Mr.set(s[0],s[1],s[2]).length(),o=Mr.set(s[4],s[5],s[6]).length(),a=Mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gi.copy(this);let c=1/r,u=1/o,h=1/a;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,t.setFromRotationMatrix(gi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=yi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===yi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===yo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=yi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===yi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===yo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new L,gi=new lt,Cm=new L(0,0,0),Im=new L(1,1,1),vs=new L,Ma=new L,ei=new L,Ju=new lt,$u=new rn,Mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ju,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $u.setFromEuler(this),this.setFromQuaternion($u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pm=0,Qu=new L,br=new rn,Qi=new lt,ba=new L,lo=new L,Dm=new L,Lm=new rn,ed=new L(1,0,0),td=new L(0,1,0),nd=new L(0,0,1),id={type:"added"},Nm={type:"removed"},Sr={type:"childadded",child:null},Pl={type:"childremoved",child:null},Yt=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Mi,n=new rn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new yt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ba.copy(e):ba.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(lo,ba,this.up):Qi.lookAt(ba,lo,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Qi),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nm),Pl.child=e,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,Dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Yt.DEFAULT_UP=new L(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new L,es=new L,Dl=new L,ts=new L,Er=new L,Tr=new L,sd=new L,Ll=new L,Nl=new L,Ul=new L,Fl=new Mt,Ol=new Mt,Bl=new Mt,Ss=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xi.subVectors(s,t),es.subVectors(n,t),Dl.subVectors(e,t);let o=xi.dot(xi),a=xi.dot(es),l=xi.dot(Dl),c=es.dot(es),u=es.dot(Dl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Fl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fl,r.x),o.addScaledVector(Ol,r.y),o.addScaledVector(Bl,r.z),o}static isFrontFacing(e,t,n,s){return xi.subVectors(n,t),es.subVectors(e,t),xi.cross(es).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),xi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,n),Tr.subVectors(r,n),Ll.subVectors(e,n);let l=Er.dot(Ll),c=Tr.dot(Ll);if(l<=0&&c<=0)return t.copy(n);Nl.subVectors(e,s);let u=Er.dot(Nl),h=Tr.dot(Nl);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Er,o);Ul.subVectors(e,r);let f=Er.dot(Ul),g=Tr.dot(Ul);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Tr,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return sd.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(sd,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Er,o).addScaledVector(Tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function zl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Pt.workingColorSpace){if(e=Eh(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=zl(o,r,e+1/3),this.g=zl(o,r,e),this.b=zl(o,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return Pt.workingToColorSpace(Cn.copy(this),e),Math.round(Tt(Cn.r*255,0,255))*65536+Math.round(Tt(Cn.g*255,0,255))*256+Math.round(Tt(Cn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Kt){Pt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(Sa);let n=xo(Ms.h,Sa.h,t),s=xo(Ms.s,Sa.s,t),r=xo(Ms.l,Sa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new $e;$e.NAMES=yf;var Um=0,Xn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=ni,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Va,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ni&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ha&&(n.blendSrc=this.blendSrc),this.blendDst!==Va&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},On=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var sn=new L,Ea=new nt,Fm=0,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ga,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_i(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_i(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_i(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ga&&(e.usage=this.usage),e}};var Mo=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bo=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Om=0,ri=new lt,kl=new Yt,wr=new L,ti=new yn,ho=new yn,xn=new L,Nt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Th(e)?bo:Mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ti.min,ho.min),ti.expandByPoint(xn),xn.addVectors(ti.max,ho.max),ti.expandByPoint(xn)):(ti.expandByPoint(ho.min),ti.expandByPoint(ho.max))}ti.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xn.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(e,c),xn.add(wr)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let O=0;O<n.count;O++)a[O]=new L,l[O]=new L;let c=new L,u=new L,h=new L,d=new nt,f=new nt,g=new nt,x=new L,m=new L;function p(O,b,y){c.fromBufferAttribute(n,O),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,O),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),a[O].add(x),a[b].add(x),a[y].add(x),l[O].add(m),l[b].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let O=0,b=M.length;O<b;++O){let y=M[O],I=y.start,N=y.count;for(let W=I,X=I+N;W<X;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let T=new L,v=new L,A=new L,w=new L;function C(O){A.fromBufferAttribute(s,O),w.copy(A);let b=a[O];T.copy(b),T.sub(A.multiplyScalar(A.dot(b))).normalize(),v.crossVectors(w,b);let I=v.dot(l[O])<0?-1:1;o.setXYZW(O,T.x,T.y,T.z,I)}for(let O=0,b=M.length;O<b;++O){let y=M[O],I=y.start,N=y.count;for(let W=I,X=I+N;W<X;W+=3)C(e.getX(W+0)),C(e.getX(W+1)),C(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new bt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rd=new lt,zs=new ii,Ta=new Wn,od=new L,wa=new L,Aa=new L,Ra=new L,Hl=new L,Ca=new L,ad=new L,Ia=new L,Ft=class extends Yt{constructor(e=new Nt,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Hl.fromBufferAttribute(h,e),o?Ca.addScaledVector(Hl,u):Ca.addScaledVector(Hl.sub(t),u))}t.add(Ca)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Ta.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ta,od)===null||zs.origin.distanceToSquared(od)>(e.far-e.near)**2))&&(rd.copy(r).invert(),zs.copy(e.ray).applyMatrix4(rd),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,A=T;v<A;v+=3){let w=a.getX(v),C=a.getX(v+1),O=a.getX(v+2);s=Pa(this,p,e,n,c,u,h,w,C,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),T=a.getX(m+1),v=a.getX(m+2);s=Pa(this,o,e,n,c,u,h,M,T,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,A=T;v<A;v+=3){let w=v,C=v+1,O=v+2;s=Pa(this,p,e,n,c,u,h,w,C,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,T=m+1,v=m+2;s=Pa(this,o,e,n,c,u,h,M,T,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Bm(i,e,t,n,s,r,o,a){let l;if(e.side===Bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Pn,a),l===null)return null;Ia.copy(a),Ia.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ia);return c<t.near||c>t.far?null:{distance:c,point:Ia.clone(),object:i}}function Pa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,wa),i.getVertexPosition(l,Aa),i.getVertexPosition(c,Ra);let u=Bm(i,e,t,n,wa,Aa,Ra,ad);if(u){let h=new L;Ss.getBarycoord(ad,wa,Aa,Ra,h),s&&(u.uv=Ss.getInterpolatedAttribute(s,a,l,c,h,new nt)),r&&(u.uv1=Ss.getInterpolatedAttribute(r,a,l,c,h,new nt)),o&&(u.normal=Ss.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Ss.getNormal(wa,Aa,Ra,d.normal),u.face=d,u.barycoord=h}return u}var Br=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2));function g(x,m,p,M,T,v,A,w,C,O,b){let y=v/C,I=A/O,N=v/2,W=A/2,X=w/2,U=C+1,V=O+1,re=0,$=0,xe=new L;for(let Ee=0;Ee<V;Ee++){let be=Ee*I-W;for(let qe=0;qe<U;qe++){let ke=qe*y-N;xe[x]=ke*M,xe[m]=be*T,xe[p]=X,c.push(xe.x,xe.y,xe.z),xe[x]=0,xe[m]=0,xe[p]=w>0?1:-1,u.push(xe.x,xe.y,xe.z),h.push(qe/C),h.push(1-Ee/O),re+=1}}for(let Ee=0;Ee<O;Ee++)for(let be=0;be<C;be++){let qe=d+be+U*Ee,ke=d+be+U*(Ee+1),it=d+(be+1)+U*(Ee+1),Ne=d+(be+1)+U*Ee;l.push(qe,ke,Ne),l.push(ke,it,Ne),$+=6}a.addGroup(f,$,b),f+=$,d+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function zm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var vf={clone:er,merge:Dn},km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=km,this.fragmentShader=Hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},So=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bs=new L,cd=new nt,ld=new nt,_n=class extends So{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,cd,ld),t.subVectors(ld,cd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(go*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ar=-90,Rr=1,Ya=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Ar,Rr,e,t);s.layers=this.layers,this.add(s);let r=new _n(Ar,Rr,e,t);r.layers=this.layers,this.add(r);let o=new _n(Ar,Rr,e,t);o.layers=this.layers,this.add(o);let a=new _n(Ar,Rr,e,t);a.layers=this.layers,this.add(a);let l=new _n(Ar,Rr,e,t);l.layers=this.layers,this.add(l);let c=new _n(Ar,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends hn{constructor(e=[],t=Js,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Za=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Br(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:hs});r.uniforms.tEquirect.value=t;let o=new Ft(s,r),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=$t),new Ya(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},en=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vm={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var To=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ga,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new L,Hr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_i(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var hd=new L,ud=new Mt,dd=new Mt,Gm=new L,fd=new lt,Da=new L,Vl=new Wn,pd=new lt,Gl=new ii,wo=class extends Ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kl,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Da),this.boundingBox.expandByPoint(Da)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Da),this.boundingSphere.expandByPoint(Da)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vl.copy(this.boundingSphere),Vl.applyMatrix4(s),e.ray.intersectsSphere(Vl)!==!1&&(pd.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(pd),!(this.boundingBox!==null&&Gl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ud.fromBufferAttribute(s.attributes.skinIndex,e),dd.fromBufferAttribute(s.attributes.skinWeight,e),hd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=dd.getComponent(r);if(o!==0){let a=ud.getComponent(r);fd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Gm.copy(hd).applyMatrix4(fd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Vr=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ni=class extends hn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ln,u=ln,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},md=new lt,Wm=new lt,Ao=class i{constructor(e=[],t=[]){this.uuid=vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Wm;md.multiplyMatrices(a,t[r]),md.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ni(t,e,e,zn,ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vr),this.bones.push(o),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},bi=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new lt,gd=new lt,La=[],xd=new yn,Xm=new lt,uo=new Ft,fo=new Wn,ss=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),xd.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),fo.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),gd.multiplyMatrices(n,Cr),uo.matrixWorld=gd,uo.raycast(e,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=r,l.object=this,t.push(l)}La.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ni(new Float32Array(s*this.count),s,this.count,Mc,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wl=new L,qm=new L,Ym=new yt,In=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wl.subVectors(n,t).cross(qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ym.getNormalMatrix(e),s=this.coplanarPoint(Wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new Wn,Zm=new nt(.5,.5),Na=new L,Gr=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,o=new In){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],T=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,f-u,p-g,A-M).normalize(),s[1].setComponents(c+o,f+u,p+g,A+M).normalize(),s[2].setComponents(c+a,f+h,p+x,A+T).normalize(),s[3].setComponents(c-a,f-h,p-x,A-T).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,A-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-v).normalize(),t===yi)s[5].setComponents(c+l,f+d,p+m,A+v).normalize();else if(t===yo)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=Zm.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wr=class extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ka=new L,ja=new L,_d=new lt,po=new ii,Ua=new Wn,Xl=new L,yd=new L,qs=class extends Yt{constructor(e=new Nt,t=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ka.fromBufferAttribute(t,s-1),ja.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ka.distanceTo(ja);e.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;_d.copy(s).invert(),po.copy(e.ray).applyMatrix4(_d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=u.getX(x),M=u.getX(x+1),T=Fa(this,e,po,l,p,M,x);T&&t.push(T)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=Fa(this,e,po,l,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Fa(this,e,po,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Fa(this,e,po,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ka.fromBufferAttribute(a,s),ja.fromBufferAttribute(a,r),t.distanceSqToSegment(Ka,ja,Xl,yd)>n)return;Xl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xl);if(!(c<e.near||c>e.far))return{distance:c,point:yd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var vd=new L,Md=new L,Ro=class extends qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)vd.fromBufferAttribute(t,s),Md.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vd.distanceTo(Md);e.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Co=class extends qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ts=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bd=new lt,eh=new ii,Oa=new Wn,Ba=new L,Si=class extends Yt{constructor(e=new Nt,t=new Ts){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;bd.copy(s).invert(),eh.copy(e.ray).applyMatrix4(bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Ba.fromBufferAttribute(h,m),Sd(Ba,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Ba.fromBufferAttribute(h,g),Sd(Ba,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sd(i,e,t,n,s,r,o){let a=eh.distanceSqToPoint(i);if(a<t){let l=new L;eh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ws=class extends hn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ys=class extends hn{constructor(e,t,n=Hi,s,r,o,a=ln,l=ln,c,u=Lr,h=1){if(u!==Lr&&u!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Io=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Po=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(f,2));function M(){let v=new L,A=new L,w=0,C=(t-e)/n;for(let O=0;O<=r;O++){let b=[],y=O/r,I=y*(t-e)+e;for(let N=0;N<=s;N++){let W=N/s,X=W*l+a,U=Math.sin(X),V=Math.cos(X);A.x=I*U,A.y=-y*n+m,A.z=I*V,h.push(A.x,A.y,A.z),v.set(U,C,V).normalize(),d.push(v.x,v.y,v.z),f.push(W,1-y),b.push(g++)}x.push(b)}for(let O=0;O<s;O++)for(let b=0;b<r;b++){let y=x[b][O],I=x[b+1][O],N=x[b+1][O+1],W=x[b][O+1];(e>0||b!==0)&&(u.push(y,I,W),w+=3),(t>0||b!==r-1)&&(u.push(I,N,W),w+=3)}c.addGroup(p,w,0),p+=w}function T(v){let A=g,w=new nt,C=new L,O=0,b=v===!0?e:t,y=v===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let X=N/s*l+a,U=Math.cos(X),V=Math.sin(X);C.x=b*V,C.y=m*y,C.z=b*U,h.push(C.x,C.y,C.z),d.push(0,y,0),w.x=U*.5+.5,w.y=V*.5*y+.5,f.push(w.x,w.y),g++}for(let N=0;N<s;N++){let W=A+N,X=I+N;v===!0?u.push(X,X+1,W):u.push(X+1,X,W),O+=3}c.addGroup(p,O,v===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ui=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let M=p*d-o;for(let T=0;T<c;T++){let v=T*h-r;g.push(v,-M,0),x.push(0,0,1),m.push(T/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let T=M+c*p,v=M+c*(p+1),A=M+1+c*(p+1),w=M+1+c*p;f.push(T,v,w),f.push(v,A,w)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Do=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,d=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],T=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let w=A/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+T*a),h.y=e*Math.cos(o+T*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+T*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(w+v,1-T),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let T=u[p][M+1],v=u[p][M],A=u[p+1][M],w=u[p+1][M+1];(p!==0||o>0)&&f.push(T,v,w),(p!==n-1||l<Math.PI)&&f.push(v,A,w)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vn=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qn=class extends vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ja=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$a=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function za(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ed(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Mf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qa=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jl:r=e,a=2*t-n;break;case $l:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jl:o=e,l=2*n-t;break;case $l:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+M*o[c+A]+T*o[l+A]+v*o[h+A];return r}},ec=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},tc=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=za(t,this.TimeBufferType),this.values=za(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:za(e.times,Array),values:za(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Ws:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Km(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Ws;var os=class extends Yn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Gs;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Lo.prototype.ValueTypeName="color";var Fi=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Fi.prototype.ValueTypeName="number";var nc=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Oi=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}};Oi.prototype.ValueTypeName="quaternion";Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Yn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Gs;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Bi.prototype.ValueTypeName="vector";var No=class{constructor(e="",t=-1,n=[],s=of){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=vi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push($m(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=jm(l);l=Ed(l,1,u),c=Ed(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Fi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];Mf(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let T=d[g];m.push(T.time),p.push(T.morphTarget===x?1:0)}s.push(new Fi(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(Bi,f+".position",d,"pos",s),n(Oi,f+".quaternion",d,"rot",s),n(Bi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Jm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return Bi;case"color":return Lo;case"quaternion":return Oi;case"bool":case"boolean":return os;case"string":return as}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function $m(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Jm(i.type);if(i.times===void 0){let t=[],n=[];Mf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ic=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bf=new ic,zi=class{constructor(e){this.manager=e!==void 0?e:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns={},th=class extends Error{constructor(e,t){super(e),this.response=t}},Xr=class extends zi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Pi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:s});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ns[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){M();function M(){h.read().then(({done:T,value:v})=>{if(T)p.close();else{x+=v.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,C=u.length;w<C;w++){let O=u[w];O.onProgress&&O.onProgress(A)}p.enqueue(v),M()}},T=>{p.error(T)})}}});return new Response(m)}else throw new th(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Pi.add(`file:${e}`,c);let u=ns[e];delete ns[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=ns[e];if(u===void 0)throw this.manager.itemError(e),c;delete ns[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ir=new WeakMap,sc=class extends zi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ir.get(o);h===void 0&&(h=[],Ir.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Nr("img");function l(){u(),t&&t(this);let h=Ir.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ir.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Pi.remove(`image:${e}`);let d=Ir.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Zs=class extends zi{constructor(e){super(e)}load(e,t,n,s){let r=new hn,o=new sc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ks=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Uo=class extends Ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ql=new lt,Td=new L,wd=new L,Fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Td.setFromMatrixPosition(e.matrixWorld),t.position.copy(Td),wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wd),t.updateMatrixWorld(),ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nh=class extends Fo{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Xs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Oo=class extends Ks{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ad=new lt,mo=new L,Yl=new L,ih=class extends Fo{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mo.setFromMatrixPosition(e.matrixWorld),n.position.copy(mo),Yl.copy(n.position),Yl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yl),n.updateMatrixWorld(),s.makeTranslation(-mo.x,-mo.y,-mo.z),Ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad,n.coordinateSystem,n.reversedDepth)}},Bo=class extends Ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},cs=class extends So{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sh=class extends Fo{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ls=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Zl=new WeakMap,zo=class extends zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Zl.has(o)===!0)s&&s(Zl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Zl.set(l,c),Pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rc=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ah="\\[\\]\\.:\\/",Qm=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",eg="[^"+Ah.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",Rh),ng=/(WCOD+)?/.source.replace("WCOD",eg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),rg=new RegExp("^"+tg+ng+ig+sg+"$"),og=["material","materials","bones","map"],rh=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qm,"")}static parseTrackName(e){let t=rg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=rh;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jv=new Float32Array(1);var Rd=new lt,js=class{constructor(e,t,n=0,s=1/0){this.ray=new ii(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rd),this}intersectObject(e,t=!0,n=[]){return oh(e,this,n,t),n.sort(Cd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)oh(e[s],this,n,t);return n.sort(Cd),n}};function Cd(i,e){return i.distance-e.distance}function oh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)oh(r[o],e,t,!0)}}var qr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ko=class extends Li{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ch(i,e,t,n){let s=ag(n);switch(t){case xh:return i*e;case Mc:return i*e/s.components*s.byteLength;case bc:return i*e/s.components*s.byteLength;case yh:return i*e*2/s.components*s.byteLength;case Sc:return i*e*2/s.components*s.byteLength;case _h:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Ec:return i*e*4/s.components*s.byteLength;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:case Rc:return Math.max(i,16)*Math.max(e,8)/4;case Tc:case Ac:return Math.max(i,8)*Math.max(e,8)/2;case Cc:case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qc:case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jc:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(i){switch(i){case si:case fh:return{byteLength:1,components:1};case Zr:case ph:case Vi:return{byteLength:2,components:1};case yc:case vc:return{byteLength:2,components:4};case Hi:case _c:case ai:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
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
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Dg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Lg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ng=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jg=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,t0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,a0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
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
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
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
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Y0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`#include <common>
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
}`,mx=`#if DEPTH_PACKING == 3200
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
}`,gx=`#define DISTANCE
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
}`,xx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Ex=`#define LAMBERT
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
}`,Tx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wx=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Rx=`#define NORMAL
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
}`,Cx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ix=`#define PHONG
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
}`,Px=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dx=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Nx=`#define TOON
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
}`,Ux=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fx=`uniform float size;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,zx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,kx=`uniform float rotation;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:lg,alphahash_pars_fragment:hg,alphamap_fragment:ug,alphamap_pars_fragment:dg,alphatest_fragment:fg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:xg,batching_vertex:_g,begin_vertex:yg,beginnormal_vertex:vg,bsdfs:Mg,iridescence_fragment:bg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:Tg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Ag,color_fragment:Rg,color_pars_fragment:Cg,color_pars_vertex:Ig,color_vertex:Pg,common:Dg,cube_uv_reflection_fragment:Lg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Ug,displacementmap_vertex:Fg,emissivemap_fragment:Og,emissivemap_pars_fragment:Bg,colorspace_fragment:zg,colorspace_pars_fragment:kg,envmap_fragment:Hg,envmap_common_pars_fragment:Vg,envmap_pars_fragment:Gg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:t0,envmap_vertex:Xg,fog_vertex:qg,fog_pars_vertex:Yg,fog_fragment:Zg,fog_pars_fragment:Kg,gradientmap_pars_fragment:jg,lightmap_pars_fragment:Jg,lights_lambert_fragment:$g,lights_lambert_pars_fragment:Qg,lights_pars_begin:e0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:o0,lights_physical_pars_fragment:a0,lights_fragment_begin:c0,lights_fragment_maps:l0,lights_fragment_end:h0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:x0,map_particle_pars_fragment:_0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:v0,morphinstance_vertex:M0,morphcolor_vertex:b0,morphnormal_vertex:S0,morphtarget_pars_vertex:E0,morphtarget_vertex:T0,normal_fragment_begin:w0,normal_fragment_maps:A0,normal_pars_fragment:R0,normal_pars_vertex:C0,normal_vertex:I0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:U0,opaque_fragment:F0,packing:O0,premultiplied_alpha_fragment:B0,project_vertex:z0,dithering_fragment:k0,dithering_pars_fragment:H0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:W0,shadowmap_pars_vertex:X0,shadowmap_vertex:q0,shadowmask_pars_fragment:Y0,skinbase_vertex:Z0,skinning_pars_vertex:K0,skinning_vertex:j0,skinnormal_vertex:J0,specularmap_fragment:$0,specularmap_pars_fragment:Q0,tonemapping_fragment:ex,tonemapping_pars_fragment:tx,transmission_fragment:nx,transmission_pars_fragment:ix,uv_pars_fragment:sx,uv_pars_vertex:rx,uv_vertex:ox,worldpos_vertex:ax,background_vert:cx,background_frag:lx,backgroundCube_vert:hx,backgroundCube_frag:ux,cube_vert:dx,cube_frag:fx,depth_vert:px,depth_frag:mx,distanceRGBA_vert:gx,distanceRGBA_frag:xx,equirect_vert:_x,equirect_frag:yx,linedashed_vert:vx,linedashed_frag:Mx,meshbasic_vert:bx,meshbasic_frag:Sx,meshlambert_vert:Ex,meshlambert_frag:Tx,meshmatcap_vert:wx,meshmatcap_frag:Ax,meshnormal_vert:Rx,meshnormal_frag:Cx,meshphong_vert:Ix,meshphong_frag:Px,meshphysical_vert:Dx,meshphysical_frag:Lx,meshtoon_vert:Nx,meshtoon_frag:Ux,points_vert:Fx,points_frag:Ox,shadow_vert:Bx,shadow_frag:zx,sprite_vert:kx,sprite_frag:Hx},Ve={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Gi={basic:{uniforms:Dn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Dn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new $e(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Dn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Dn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Dn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new $e(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Dn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Dn([Ve.points,Ve.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Dn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Dn([Ve.common,Ve.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Dn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Dn([Ve.sprite,Ve.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:Dn([Ve.common,Ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:Dn([Ve.lights,Ve.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Gi.physical={uniforms:Dn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var Qc={r:0,b:0,g:0},tr=new Mi,Vx=new lt;function Gx(i,e,t,n,s,r,o){let a=new $e(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(T){let v=T.isScene===!0?T.background:null;return v&&v.isTexture&&(v=(T.backgroundBlurriness>0?t:e).get(v)),v}function x(T){let v=!1,A=g(T);A===null?p(a,l):A&&A.isColor&&(p(A,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,v){let A=g(v);A&&(A.isCubeTexture||A.mapping===Vo)?(u===void 0&&(u=new Ft(new Br(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:er(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),tr.copy(v.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(tr)),u.material.toneMapped=Pt.getTransfer(A.colorSpace)!==Vt,(h!==A||d!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ft(new Ui(2,2),new tn({name:"BackgroundMaterial",uniforms:er(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(A.colorSpace)!==Vt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,v){T.getRGB(Qc,wh(i)),n.buffers.color.setClear(Qc.r,Qc.g,Qc.b,v,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:x,addToRenderList:m,dispose:M}}function Wx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,I,N,W,X){let U=!1,V=h(W,N,I);r!==V&&(r=V,c(r.object)),U=f(y,W,N,X),U&&g(y,W,N,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(y,I,N,W),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,I,N){let W=N.wireframe===!0,X=n[y.id];X===void 0&&(X={},n[y.id]=X);let U=X[I.id];U===void 0&&(U={},X[I.id]=U);let V=U[W];return V===void 0&&(V=d(l()),U[W]=V),V}function d(y){let I=[],N=[],W=[];for(let X=0;X<t;X++)I[X]=0,N[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:W,object:y,attributes:{},index:null}}function f(y,I,N,W){let X=r.attributes,U=I.attributes,V=0,re=N.getAttributes();for(let $ in re)if(re[$].location>=0){let Ee=X[$],be=U[$];if(be===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(be=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(be=y.instanceColor)),Ee===void 0||Ee.attribute!==be||be&&Ee.data!==be.data)return!0;V++}return r.attributesNum!==V||r.index!==W}function g(y,I,N,W){let X={},U=I.attributes,V=0,re=N.getAttributes();for(let $ in re)if(re[$].location>=0){let Ee=U[$];Ee===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(Ee=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(Ee=y.instanceColor));let be={};be.attribute=Ee,Ee&&Ee.data&&(be.data=Ee.data),X[$]=be,V++}r.attributes=X,r.attributesNum=V,r.index=W}function x(){let y=r.newAttributes;for(let I=0,N=y.length;I<N;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){let N=r.newAttributes,W=r.enabledAttributes,X=r.attributeDivisors;N[y]=1,W[y]===0&&(i.enableVertexAttribArray(y),W[y]=1),X[y]!==I&&(i.vertexAttribDivisor(y,I),X[y]=I)}function M(){let y=r.newAttributes,I=r.enabledAttributes;for(let N=0,W=I.length;N<W;N++)I[N]!==y[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function T(y,I,N,W,X,U,V){V===!0?i.vertexAttribIPointer(y,I,N,X,U):i.vertexAttribPointer(y,I,N,W,X,U)}function v(y,I,N,W){x();let X=W.attributes,U=N.getAttributes(),V=I.defaultAttributeValues;for(let re in U){let $=U[re];if($.location>=0){let xe=X[re];if(xe===void 0&&(re==="instanceMatrix"&&y.instanceMatrix&&(xe=y.instanceMatrix),re==="instanceColor"&&y.instanceColor&&(xe=y.instanceColor)),xe!==void 0){let Ee=xe.normalized,be=xe.itemSize,qe=e.get(xe);if(qe===void 0)continue;let ke=qe.buffer,it=qe.type,Ne=qe.bytesPerElement,G=it===i.INT||it===i.UNSIGNED_INT||xe.gpuType===_c;if(xe.isInterleavedBufferAttribute){let ne=xe.data,_e=ne.stride,Ce=xe.offset;if(ne.isInstancedInterleavedBuffer){for(let Ae=0;Ae<$.locationSize;Ae++)p($.location+Ae,ne.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ae=0;Ae<$.locationSize;Ae++)m($.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let Ae=0;Ae<$.locationSize;Ae++)T($.location+Ae,be/$.locationSize,it,Ee,_e*Ne,(Ce+be/$.locationSize*Ae)*Ne,G)}else{if(xe.isInstancedBufferAttribute){for(let ne=0;ne<$.locationSize;ne++)p($.location+ne,xe.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let ne=0;ne<$.locationSize;ne++)m($.location+ne);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let ne=0;ne<$.locationSize;ne++)T($.location+ne,be/$.locationSize,it,Ee,be*Ne,be/$.locationSize*ne*Ne,G)}}else if(V!==void 0){let Ee=V[re];if(Ee!==void 0)switch(Ee.length){case 2:i.vertexAttrib2fv($.location,Ee);break;case 3:i.vertexAttrib3fv($.location,Ee);break;case 4:i.vertexAttrib4fv($.location,Ee);break;default:i.vertexAttrib1fv($.location,Ee)}}}}M()}function A(){O();for(let y in n){let I=n[y];for(let N in I){let W=I[N];for(let X in W)u(W[X].object),delete W[X];delete I[N]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let N in I){let W=I[N];for(let X in W)u(W[X].object),delete W[X];delete I[N]}delete n[y.id]}function C(y){for(let I in n){let N=n[I];if(N[y.id]===void 0)continue;let W=N[y.id];for(let X in W)u(W[X].object),delete W[X];delete N[y.id]}}function O(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Xx(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let O=C===Vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==si&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ai&&!O)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:A,maxSamples:w}}function Yx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new In,a=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,T=M*4,v=p.clippingState||null;l.value=v,v=u(g,d,T,f);for(let A=0;A!==T;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,v=f;T!==x;++T,v+=4)o.copy(h[T]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Zx(i){let e=new WeakMap;function t(o,a){return a===mc?o.mapping=Js:a===gc&&(o.mapping=$s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mc||a===gc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Za(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Qr=4,Sf=[.125,.215,.35,.446,.526,.582],sr=20,Ih=new cs,Ef=new $e,Ph=null,Dh=0,Lh=0,Nh=!1,ir=(1+Math.sqrt(5))/2,$r=1/ir,Tf=[new L(-ir,$r,0),new L(ir,$r,0),new L(-$r,0,ir),new L($r,0,ir),new L(0,ir,-$r),new L(0,ir,$r),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Kx=new L,nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Kx}=r;Ph=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ph,Dh,Lh),this._renderer.xr.enabled=Nh,e.scissorTest=!1,el(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ph=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Vi,format:zn,colorSpace:En,depthBuffer:!1},s=wf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jx(r)),this._blurMaterial=Jx(r,e,t)}return s}_compileMaterial(e){let t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,Ih)}_sceneToCubeUV(e,t,n,s,r){let l=new _n(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Ef),h.toneMapping=us,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new On({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),m=new Ft(new Br,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(Ef),p=!0);for(let T=0;T<6;T++){let v=T%3;v===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):v===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));let A=this._cubeSize;el(s,v*A,T>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Js||e.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Af());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;el(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ih)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tf[(s-r-1)%Tf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ft(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*sr-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):sr;m>sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${sr}`);let p=[],M=0;for(let C=0;C<sr;++C){let O=C/x,b=Math.exp(-O*O/2);p.push(b),C===0?M+=b:C<m&&(M+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let v=this._sizeLods[s],A=3*v*(s>T-Qr?s-T+Qr:0),w=4*(this._cubeSize-v);el(t,A,w,3*v,2*v),l.setRenderTarget(t),l.render(h,Ih)}};function jx(i){let e=[],t=[],n=[],s=i,r=i-Qr+1+Sf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Qr?l=Sf[o-i+Qr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),T=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){let C=w%3*2/3-1,O=w>2?0:-1,b=[C,O,0,C+2/3,O,0,C+2/3,O+1,0,C,O,0,C+2/3,O+1,0,C,O+1,0];M.set(b,x*g*w),T.set(d,m*g*w);let y=[w,w,w,w,w,w];v.set(y,p*g*w)}let A=new Nt;A.setAttribute("position",new bt(M,x)),A.setAttribute("uv",new bt(T,m)),A.setAttribute("faceIndex",new bt(v,p)),e.push(A),s>Qr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wf(i,e,t){let n=new oi(i,e,t);return n.texture.mapping=Vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function el(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Jx(i,e,t){let n=new Float32Array(sr),s=new L(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Af(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Rf(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Xh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function $x(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===mc||l===gc,u=l===Js||l===$s;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new nl(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new nl(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Qx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function e_(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let T=0,v=M.length;T<v;T+=3){let A=M[T+0],w=M[T+1],C=M[T+2];d.push(A,w,w,C,C,A)}}else if(g!==void 0){let M=g.array;x=g.version;for(let T=0,v=M.length/3-1;T<v;T+=3){let A=T+0,w=T+1,C=T+2;d.push(A,w,w,C,C,A)}}else return;let m=new(Th(d)?bo:Mo)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function t_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function n_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function i_(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let v=a.attributes.position.count*T,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*A*4*h),C=new vo(w,v,A,h);C.type=ai,C.needsUpdate=!0;let O=T*4;for(let y=0;y<h;y++){let I=m[y],N=p[y],W=M[y],X=v*A*4*y;for(let U=0;U<I.count;U++){let V=U*O;f===!0&&(s.fromBufferAttribute(I,U),w[X+V+0]=s.x,w[X+V+1]=s.y,w[X+V+2]=s.z,w[X+V+3]=0),g===!0&&(s.fromBufferAttribute(N,U),w[X+V+4]=s.x,w[X+V+5]=s.y,w[X+V+6]=s.z,w[X+V+7]=0),x===!0&&(s.fromBufferAttribute(W,U),w[X+V+8]=s.x,w[X+V+9]=s.y,w[X+V+10]=s.z,w[X+V+11]=W.itemSize===4?s.w:1)}}d={count:h,texture:C,size:new nt(v,A)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function s_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Yf=new hn,Cf=new Ys(1,1),Zf=new vo,Kf=new qa,jf=new Eo,If=[],Pf=[],Df=new Float32Array(16),Lf=new Float32Array(9),Nf=new Float32Array(4);function to(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=Pf[e];t===void 0&&(t=new Int32Array(e),Pf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function r_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function l_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),fn(t,n)}}function h_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;Lf.set(n),i.uniformMatrix3fv(this.addr,!1,Lf),fn(t,n)}}function u_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;Df.set(n),i.uniformMatrix4fv(this.addr,!1,Df),fn(t,n)}}function d_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function g_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function v_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cf.compareFunction=bh,r=Cf):r=Yf,t.setTexture2D(e||r,s)}function M_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kf,s)}function b_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jf,s)}function S_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zf,s)}function E_(i){switch(i){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return c_;case 35674:return l_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return __;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return S_}}function T_(i,e){i.uniform1fv(this.addr,e)}function w_(i,e){let t=to(e,this.size,2);i.uniform2fv(this.addr,t)}function A_(i,e){let t=to(e,this.size,3);i.uniform3fv(this.addr,t)}function R_(i,e){let t=to(e,this.size,4);i.uniform4fv(this.addr,t)}function C_(i,e){let t=to(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function I_(i,e){let t=to(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function P_(i,e){let t=to(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function D_(i,e){i.uniform1iv(this.addr,e)}function L_(i,e){i.uniform2iv(this.addr,e)}function N_(i,e){i.uniform3iv(this.addr,e)}function U_(i,e){i.uniform4iv(this.addr,e)}function F_(i,e){i.uniform1uiv(this.addr,e)}function O_(i,e){i.uniform2uiv(this.addr,e)}function B_(i,e){i.uniform3uiv(this.addr,e)}function z_(i,e){i.uniform4uiv(this.addr,e)}function k_(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Yf,r[o])}function H_(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Kf,r[o])}function V_(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||jf,r[o])}function G_(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zf,r[o])}function W_(i){switch(i){case 5126:return T_;case 35664:return w_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return I_;case 35676:return P_;case 5124:case 35670:return D_;case 35667:case 35671:return L_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}var Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E_(t.type)}},Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W_(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Uf(i,e){i.seq.push(e),i.map[e.id]=e}function X_(i,e,t){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),o=Uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Uf(t,c===void 0?new Fh(a,i,e):new Oh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Bh(a),Uf(t,h)),t=h}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);X_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ff(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var q_=37297,Y_=0;function Z_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Of=new yt;function K_(i){Pt._getMatrix(Of,Pt.workingColorSpace,i);let e=`mat3( ${Of.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case _o:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Z_(i.getShaderSource(e),a)}else return r}function j_(i,e){let t=K_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function J_(i,e){let t;switch(e){case $d:t="Linear";break;case Qd:t="Reinhard";break;case ef:t="Cineon";break;case pc:t="ACESFilmic";break;case nf:t="AgX";break;case sf:t="Neutral";break;case tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tl=new L;function $_(){Pt.getLuminanceCoefficients(tl);let i=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function ey(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ty(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ko(i){return i!==""}function zf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(ny,sy)}var iy=new Map;function sy(i,e){let t=St[e];if(t===void 0){let n=iy.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}var ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(ry,oy)}function oy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ay(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===oc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function cy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case $s:e="ENVMAP_TYPE_CUBE";break;case Vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ly(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $s:e="ENVMAP_MODE_REFRACTION";break}return e}function hy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uh:e="ENVMAP_BLENDING_MULTIPLY";break;case jd:e="ENVMAP_BLENDING_MIX";break;case Jd:e="ENVMAP_BLENDING_ADD";break}return e}function uy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function dy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ay(t),c=cy(t),u=ly(t),h=hy(t),d=uy(t),f=Q_(t),g=ey(r),x=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ko).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ko).join(`
`),p.length>0&&(p+=`
`)):(m=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),p=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==us?"#define TONE_MAPPING":"",t.toneMapping!==us?St.tonemapping_pars_fragment:"",t.toneMapping!==us?J_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,j_("linearToOutputTexel",t.outputColorSpace),$_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ko).join(`
`)),o=zh(o),o=zf(o,t),o=kf(o,t),a=zh(a),a=zf(a,t),a=kf(a,t),o=Hf(o),a=Hf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=M+m+o,v=M+p+a,A=Ff(s,s.VERTEX_SHADER,T),w=Ff(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(A)||"",X=s.getShaderInfoLog(w)||"",U=N.trim(),V=W.trim(),re=X.trim(),$=!0,xe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,w);else{let Ee=Bf(s,A,"vertex"),be=Bf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+Ee+`
`+be)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(V===""||re==="")&&(xe=!1);xe&&(I.diagnostics={runnable:$,programLog:U,vertexShader:{log:V,prefix:m},fragmentShader:{log:re,prefix:p}})}s.deleteShader(A),s.deleteShader(w),O=new eo(s,x),b=ty(s,x)}let O;this.getUniforms=function(){return O===void 0&&C(this),O};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,q_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var fy=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hh(e),t.set(e,n)),n}},Hh=class{constructor(e){this.id=fy++,this.code=e,this.usedTimes=0}};function py(i,e,t,n,s,r,o){let a=new Or,l=new kh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,I,N,W){let X=N.fog,U=W.geometry,V=b.isMeshStandardMaterial?N.environment:null,re=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),$=re&&re.mapping===Vo?re.image.height:null,xe=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let Ee=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,be=Ee!==void 0?Ee.length:0,qe=0;U.morphAttributes.position!==void 0&&(qe=1),U.morphAttributes.normal!==void 0&&(qe=2),U.morphAttributes.color!==void 0&&(qe=3);let ke,it,Ne,G;if(xe){let at=Gi[xe];ke=at.vertexShader,it=at.fragmentShader}else ke=b.vertexShader,it=b.fragmentShader,l.update(b),Ne=l.getVertexShaderID(b),G=l.getFragmentShaderID(b);let ne=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ce=W.isInstancedMesh===!0,Ae=W.isBatchedMesh===!0,z=!!b.map,fe=!!b.matcap,E=!!re,ye=!!b.aoMap,De=!!b.lightMap,Te=!!b.bumpMap,Me=!!b.normalMap,Fe=!!b.displacementMap,Ie=!!b.emissiveMap,Ge=!!b.metalnessMap,Ze=!!b.roughnessMap,Qe=b.anisotropy>0,R=b.clearcoat>0,_=b.dispersion>0,q=b.iridescence>0,F=b.sheen>0,H=b.transmission>0,k=Qe&&!!b.anisotropyMap,le=R&&!!b.clearcoatMap,ie=R&&!!b.clearcoatNormalMap,ve=R&&!!b.clearcoatRoughnessMap,Re=q&&!!b.iridescenceMap,pe=q&&!!b.iridescenceThicknessMap,B=F&&!!b.sheenColorMap,Z=F&&!!b.sheenRoughnessMap,ee=!!b.specularMap,oe=!!b.specularColorMap,we=!!b.specularIntensityMap,P=H&&!!b.transmissionMap,Q=H&&!!b.thicknessMap,de=!!b.gradientMap,me=!!b.alphaMap,te=b.alphaTest>0,se=!!b.alphaHash,Pe=!!b.extensions,We=us;b.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(We=i.toneMapping);let ut={shaderID:xe,shaderType:b.type,shaderName:b.name,vertexShader:ke,fragmentShader:it,defines:b.defines,customVertexShaderID:Ne,customFragmentShaderID:G,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ae,batchingColor:Ae&&W._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&W.instanceColor!==null,instancingMorph:Ce&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:En,alphaToCoverage:!!b.alphaToCoverage,map:z,matcap:fe,envMap:E,envMapMode:E&&re.mapping,envMapCubeUVHeight:$,aoMap:ye,lightMap:De,bumpMap:Te,normalMap:Me,displacementMap:d&&Fe,emissiveMap:Ie,normalMapObjectSpace:Me&&b.normalMapType===lf,normalMapTangentSpace:Me&&b.normalMapType===Mh,metalnessMap:Ge,roughnessMap:Ze,anisotropy:Qe,anisotropyMap:k,clearcoat:R,clearcoatMap:le,clearcoatNormalMap:ie,clearcoatRoughnessMap:ve,dispersion:_,iridescence:q,iridescenceMap:Re,iridescenceThicknessMap:pe,sheen:F,sheenColorMap:B,sheenRoughnessMap:Z,specularMap:ee,specularColorMap:oe,specularIntensityMap:we,transmission:H,transmissionMap:P,thicknessMap:Q,gradientMap:de,opaque:b.transparent===!1&&b.blending===ni&&b.alphaToCoverage===!1,alphaMap:me,alphaTest:te,alphaHash:se,combine:b.combine,mapUv:z&&x(b.map.channel),aoMapUv:ye&&x(b.aoMap.channel),lightMapUv:De&&x(b.lightMap.channel),bumpMapUv:Te&&x(b.bumpMap.channel),normalMapUv:Me&&x(b.normalMap.channel),displacementMapUv:Fe&&x(b.displacementMap.channel),emissiveMapUv:Ie&&x(b.emissiveMap.channel),metalnessMapUv:Ge&&x(b.metalnessMap.channel),roughnessMapUv:Ze&&x(b.roughnessMap.channel),anisotropyMapUv:k&&x(b.anisotropyMap.channel),clearcoatMapUv:le&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:B&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Z&&x(b.sheenRoughnessMap.channel),specularMapUv:ee&&x(b.specularMap.channel),specularColorMapUv:oe&&x(b.specularColorMap.channel),specularIntensityMapUv:we&&x(b.specularIntensityMap.channel),transmissionMapUv:P&&x(b.transmissionMap.channel),thicknessMapUv:Q&&x(b.thicknessMap.channel),alphaMapUv:me&&x(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Me||Qe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!U.attributes.uv&&(z||me),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:W.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:qe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:z&&b.map.isVideoTexture===!0&&Pt.getTransfer(b.map.colorSpace)===Vt,decodeVideoTextureEmissive:Ie&&b.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(b.emissiveMap.colorSpace)===Vt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===un,flipSided:b.side===Bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&b.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)y.push(I),y.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(M(y,b),T(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function T(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let y=g[b.type],I;if(y){let N=Gi[y];I=vf.clone(N.uniforms)}else I=b.uniforms;return I}function A(b,y){let I;for(let N=0,W=u.length;N<W;N++){let X=u[N];if(X.cacheKey===y){I=X,++I.usedTimes;break}}return I===void 0&&(I=new dy(i,y,b,r),u.push(I)),I}function w(b){if(--b.usedTimes===0){let y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),b.destroy()}}function C(b){l.remove(b)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:O}}function my(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Gf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||gy),n.length>1&&n.sort(d||Gf),s.length>1&&s.sort(d||Gf)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function xy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Wf,i.set(n,[o])):s>=r.length?(o=new Wf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _y(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new $e};break;case"SpotLight":t={position:new L,direction:new L,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function yy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var vy=0;function My(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function by(i){let e=new _y,t=yy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new lt,o=new lt;function a(c){let u=0,h=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,T=0,v=0,A=0,w=0,C=0;c.sort(My);for(let b=0,y=c.length;b<y;b++){let I=c[b],N=I.color,W=I.intensity,X=I.distance,U=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=N.r*W,h+=N.g*W,d+=N.b*W;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],W);C++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let re=I.shadow,$=t.get(I);$.shadowIntensity=re.intensity,$.shadowBias=re.bias,$.shadowNormalBias=re.normalBias,$.shadowRadius=re.radius,$.shadowMapSize=re.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=I.shadow.matrix,M++}n.directional[f]=V,f++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(N).multiplyScalar(W),V.distance=X,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[x]=V;let re=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,re.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[x]=re.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=re.intensity,$.shadowBias=re.bias,$.shadowNormalBias=re.normalBias,$.shadowRadius=re.radius,$.shadowMapSize=re.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=U,v++}x++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(N).multiplyScalar(W),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=V,m++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let re=I.shadow,$=t.get(I);$.shadowIntensity=re.intensity,$.shadowBias=re.bias,$.shadowNormalBias=re.normalBias,$.shadowRadius=re.radius,$.shadowMapSize=re.mapSize,$.shadowCameraNear=re.camera.near,$.shadowCameraFar=re.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=V,g++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(W),V.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let O=n.hash;(O.directionalLength!==f||O.pointLength!==g||O.spotLength!==x||O.rectAreaLength!==m||O.hemiLength!==p||O.numDirectionalShadows!==M||O.numPointShadows!==T||O.numSpotShadows!==v||O.numSpotMaps!==A||O.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=v+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,O.directionalLength=f,O.pointLength=g,O.spotLength=x,O.rectAreaLength=m,O.hemiLength=p,O.numDirectionalShadows=M,O.numPointShadows=T,O.numSpotShadows=v,O.numSpotMaps=A,O.numLightProbes=C,n.version=vy++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let T=c[p];if(T.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(T.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Xf(i){let e=new by(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Sy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Xf(i),e.set(s,[a])):r>=o.length?(a=new Xf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ty=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function wy(i,e,t){let n=new Gr,s=new nt,r=new nt,o=new Mt,a=new Ja({depthPacking:cf}),l=new $a,c={},u=t.maxTextureSize,h={[Pn]:Bn,[Bn]:Pn,[un]:un},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Ey,fragmentShader:Ty}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ft(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let p=this.type;this.render=function(w,C,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(hs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let W=p!==ki&&this.type===ki,X=p===ki&&this.type!==ki;for(let U=0,V=w.length;U<V;U++){let re=w[U],$=re.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let xe=$.getFrameExtents();if(s.multiply(xe),r.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/xe.x),s.x=r.x*xe.x,$.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/xe.y),s.y=r.y*xe.y,$.mapSize.y=r.y)),$.map===null||W===!0||X===!0){let be=this.type!==ki?{minFilter:ln,magFilter:ln}:{};$.map!==null&&$.map.dispose(),$.map=new oi(s.x,s.y,be),$.map.texture.name=re.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let Ee=$.getViewportCount();for(let be=0;be<Ee;be++){let qe=$.getViewport(be);o.set(r.x*qe.x,r.y*qe.y,r.x*qe.z,r.y*qe.w),N.viewport(o),$.updateMatrices(re,be),n=$.getFrustum(),v(C,O,$.camera,re,this.type)}$.isPointLightShadow!==!0&&this.type===ki&&M($,O),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,I)};function M(w,C){let O=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new oi(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,O,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,O,f,x,null)}function T(w,C,O,b){let y=null,I=O.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)y=I;else if(y=O.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=y.uuid,W=C.uuid,X=c[N];X===void 0&&(X={},c[N]=X);let U=X[W];U===void 0&&(U=y.clone(),X[W]=U,C.addEventListener("dispose",A)),y=U}if(y.visible=C.visible,y.wireframe=C.wireframe,b===ki?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:h[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,O.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=i.properties.get(y);N.light=O}return y}function v(w,C,O,b,y){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===ki)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,w.matrixWorld);let W=e.update(w),X=w.material;if(Array.isArray(X)){let U=W.groups;for(let V=0,re=U.length;V<re;V++){let $=U[V],xe=X[$.materialIndex];if(xe&&xe.visible){let Ee=T(w,xe,b,y);w.onBeforeShadow(i,w,C,O,W,Ee,$),i.renderBufferDirect(O,null,W,Ee,w,$),w.onAfterShadow(i,w,C,O,W,Ee,$)}}}else if(X.visible){let U=T(w,X,b,y);w.onBeforeShadow(i,w,C,O,W,U,null),i.renderBufferDirect(O,null,W,U,w,null),w.onAfterShadow(i,w,C,O,W,U,null)}}let N=w.children;for(let W=0,X=N.length;W<X;W++)v(N[W],C,O,b,y)}function A(w){w.target.removeEventListener("dispose",A);for(let O in c){let b=c[O],y=w.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var Ay={[ac]:cc,[lc]:dc,[hc]:fc,[Vs]:uc,[cc]:ac,[dc]:lc,[fc]:hc,[uc]:Vs};function Ry(i,e){function t(){let P=!1,Q=new Mt,de=null,me=new Mt(0,0,0,0);return{setMask:function(te){de!==te&&!P&&(i.colorMask(te,te,te,te),de=te)},setLocked:function(te){P=te},setClear:function(te,se,Pe,We,ut){ut===!0&&(te*=We,se*=We,Pe*=We),Q.set(te,se,Pe,We),me.equals(Q)===!1&&(i.clearColor(te,se,Pe,We),me.copy(Q))},reset:function(){P=!1,de=null,me.set(-1,0,0,0)}}}function n(){let P=!1,Q=!1,de=null,me=null,te=null;return{setReversed:function(se){if(Q!==se){let Pe=e.get("EXT_clip_control");se?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),Q=se;let We=te;te=null,this.setClear(We)}},getReversed:function(){return Q},setTest:function(se){se?ne(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(se){de!==se&&!P&&(i.depthMask(se),de=se)},setFunc:function(se){if(Q&&(se=Ay[se]),me!==se){switch(se){case ac:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=se}},setLocked:function(se){P=se},setClear:function(se){te!==se&&(Q&&(se=1-se),i.clearDepth(se),te=se)},reset:function(){P=!1,de=null,me=null,te=null,Q=!1}}}function s(){let P=!1,Q=null,de=null,me=null,te=null,se=null,Pe=null,We=null,ut=null;return{setTest:function(at){P||(at?ne(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(at){Q!==at&&!P&&(i.stencilMask(at),Q=at)},setFunc:function(at,wt,Bt){(de!==at||me!==wt||te!==Bt)&&(i.stencilFunc(at,wt,Bt),de=at,me=wt,te=Bt)},setOp:function(at,wt,Bt){(se!==at||Pe!==wt||We!==Bt)&&(i.stencilOp(at,wt,Bt),se=at,Pe=wt,We=Bt)},setLocked:function(at){P=at},setClear:function(at){ut!==at&&(i.clearStencil(at),ut=at)},reset:function(){P=!1,Q=null,de=null,me=null,te=null,se=null,Pe=null,We=null,ut=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,T=null,v=null,A=null,w=null,C=new $e(0,0,0),O=0,b=!1,y=null,I=null,N=null,W=null,X=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,re=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec($)[1]),V=re>=1):$.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),V=re>=2);let xe=null,Ee={},be=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),ke=new Mt().fromArray(be),it=new Mt().fromArray(qe);function Ne(P,Q,de,me){let te=new Uint8Array(4),se=i.createTexture();i.bindTexture(P,se),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<de;Pe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(Q+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return se}let G={};G[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Vs),Te(!1),Me(ah),ne(i.CULL_FACE),ye(hs);function ne(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function _e(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Ce(P,Q){return h[P]!==Q?(i.bindFramebuffer(P,Q),h[P]=Q,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Q),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ae(P,Q){let de=f,me=!1;if(P){de=d.get(Q),de===void 0&&(de=[],d.set(Q,de));let te=P.textures;if(de.length!==te.length||de[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Pe=te.length;se<Pe;se++)de[se]=i.COLOR_ATTACHMENT0+se;de.length=te.length,me=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,me=!0);me&&i.drawBuffers(de)}function z(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let fe={[Es]:i.FUNC_ADD,[Ld]:i.FUNC_SUBTRACT,[Nd]:i.FUNC_REVERSE_SUBTRACT};fe[Ud]=i.MIN,fe[Fd]=i.MAX;let E={[Od]:i.ZERO,[Bd]:i.ONE,[zd]:i.SRC_COLOR,[Ha]:i.SRC_ALPHA,[Xd]:i.SRC_ALPHA_SATURATE,[Gd]:i.DST_COLOR,[Hd]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[Va]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Yd]:i.ONE_MINUS_CONSTANT_COLOR,[Zd]:i.CONSTANT_ALPHA,[Kd]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(P,Q,de,me,te,se,Pe,We,ut,at){if(P===hs){x===!0&&(_e(i.BLEND),x=!1);return}if(x===!1&&(ne(i.BLEND),x=!0),P!==Dd){if(P!==m||at!==b){if((p!==Es||v!==Es)&&(i.blendEquation(i.FUNC_ADD),p=Es,v=Es),at)switch(P){case ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}M=null,T=null,A=null,w=null,C.set(0,0,0),O=0,m=P,b=at}return}te=te||Q,se=se||de,Pe=Pe||me,(Q!==p||te!==v)&&(i.blendEquationSeparate(fe[Q],fe[te]),p=Q,v=te),(de!==M||me!==T||se!==A||Pe!==w)&&(i.blendFuncSeparate(E[de],E[me],E[se],E[Pe]),M=de,T=me,A=se,w=Pe),(We.equals(C)===!1||ut!==O)&&(i.blendColor(We.r,We.g,We.b,ut),C.copy(We),O=ut),m=P,b=!1}function De(P,Q){P.side===un?_e(i.CULL_FACE):ne(i.CULL_FACE);let de=P.side===Bn;Q&&(de=!de),Te(de),P.blending===ni&&P.transparent===!1?ye(hs):ye(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let me=P.stencilWrite;a.setTest(me),me&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ie(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(P){y!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),y=P)}function Me(P){P!==Id?(ne(i.CULL_FACE),P!==I&&(P===ah?i.cullFace(i.BACK):P===Pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),I=P}function Fe(P){P!==N&&(V&&i.lineWidth(P),N=P)}function Ie(P,Q,de){P?(ne(i.POLYGON_OFFSET_FILL),(W!==Q||X!==de)&&(i.polygonOffset(Q,de),W=Q,X=de)):_e(i.POLYGON_OFFSET_FILL)}function Ge(P){P?ne(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Ze(P){P===void 0&&(P=i.TEXTURE0+U-1),xe!==P&&(i.activeTexture(P),xe=P)}function Qe(P,Q,de){de===void 0&&(xe===null?de=i.TEXTURE0+U-1:de=xe);let me=Ee[de];me===void 0&&(me={type:void 0,texture:void 0},Ee[de]=me),(me.type!==P||me.texture!==Q)&&(xe!==de&&(i.activeTexture(de),xe=de),i.bindTexture(P,Q||G[P]),me.type=P,me.texture=Q)}function R(){let P=Ee[xe];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function F(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function H(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ie(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Re(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pe(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function B(P){ke.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ke.copy(P))}function Z(P){it.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),it.copy(P))}function ee(P,Q){let de=c.get(Q);de===void 0&&(de=new WeakMap,c.set(Q,de));let me=de.get(P);me===void 0&&(me=i.getUniformBlockIndex(Q,P.name),de.set(P,me))}function oe(P,Q){let me=c.get(Q).get(P);l.get(Q)!==me&&(i.uniformBlockBinding(Q,me,P.__bindingPointIndex),l.set(Q,me))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},xe=null,Ee={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,T=null,v=null,A=null,w=null,C=new $e(0,0,0),O=0,b=!1,y=null,I=null,N=null,W=null,X=null,ke.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:_e,bindFramebuffer:Ce,drawBuffers:Ae,useProgram:z,setBlending:ye,setMaterial:De,setFlipSided:Te,setCullFace:Me,setLineWidth:Fe,setPolygonOffset:Ie,setScissorTest:Ge,activeTexture:Ze,bindTexture:Qe,unbindTexture:R,compressedTexImage2D:_,compressedTexImage3D:q,texImage2D:Re,texImage3D:pe,updateUBOMapping:ee,uniformBlockBinding:oe,texStorage2D:ie,texStorage3D:ve,texSubImage2D:F,texSubImage3D:H,compressedTexSubImage2D:k,compressedTexSubImage3D:le,scissor:B,viewport:Z,reset:we}}function Cy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,_){return f?new OffscreenCanvas(R,_):Nr("canvas")}function x(R,_,q){let F=1,H=Qe(R);if((H.width>q||H.height>q)&&(F=q/Math.max(H.width,H.height)),F<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let k=Math.floor(F*H.width),le=Math.floor(F*H.height);h===void 0&&(h=g(k,le));let ie=_?g(k,le):h;return ie.width=k,ie.height=le,ie.getContext("2d").drawImage(R,0,0,k,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+k+"x"+le+")."),ie}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,_,q,F,H=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let k=_;if(_===i.RED&&(q===i.FLOAT&&(k=i.R32F),q===i.HALF_FLOAT&&(k=i.R16F),q===i.UNSIGNED_BYTE&&(k=i.R8)),_===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(k=i.R8UI),q===i.UNSIGNED_SHORT&&(k=i.R16UI),q===i.UNSIGNED_INT&&(k=i.R32UI),q===i.BYTE&&(k=i.R8I),q===i.SHORT&&(k=i.R16I),q===i.INT&&(k=i.R32I)),_===i.RG&&(q===i.FLOAT&&(k=i.RG32F),q===i.HALF_FLOAT&&(k=i.RG16F),q===i.UNSIGNED_BYTE&&(k=i.RG8)),_===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(k=i.RG8UI),q===i.UNSIGNED_SHORT&&(k=i.RG16UI),q===i.UNSIGNED_INT&&(k=i.RG32UI),q===i.BYTE&&(k=i.RG8I),q===i.SHORT&&(k=i.RG16I),q===i.INT&&(k=i.RG32I)),_===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(k=i.RGB8UI),q===i.UNSIGNED_SHORT&&(k=i.RGB16UI),q===i.UNSIGNED_INT&&(k=i.RGB32UI),q===i.BYTE&&(k=i.RGB8I),q===i.SHORT&&(k=i.RGB16I),q===i.INT&&(k=i.RGB32I)),_===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),q===i.UNSIGNED_INT&&(k=i.RGBA32UI),q===i.BYTE&&(k=i.RGBA8I),q===i.SHORT&&(k=i.RGBA16I),q===i.INT&&(k=i.RGBA32I)),_===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),_===i.RGBA){let le=H?_o:Pt.getTransfer(F);q===i.FLOAT&&(k=i.RGBA32F),q===i.HALF_FLOAT&&(k=i.RGBA16F),q===i.UNSIGNED_BYTE&&(k=le===Vt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function v(R,_){let q;return R?_===null||_===Hi||_===Kr?q=i.DEPTH24_STENCIL8:_===ai?q=i.DEPTH32F_STENCIL8:_===Zr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Hi||_===Kr?q=i.DEPTH_COMPONENT24:_===ai?q=i.DEPTH_COMPONENT32F:_===Zr&&(q=i.DEPTH_COMPONENT16),q}function A(R,_){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==ln&&R.minFilter!==$t?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function w(R){let _=R.target;_.removeEventListener("dispose",w),O(_),_.isVideoTexture&&u.delete(_)}function C(R){let _=R.target;_.removeEventListener("dispose",C),y(_)}function O(R){let _=n.get(R);if(_.__webglInit===void 0)return;let q=R.source,F=d.get(q);if(F){let H=F[_.__cacheKey];H.usedTimes--,H.usedTimes===0&&b(R),Object.keys(F).length===0&&d.delete(q)}n.remove(R)}function b(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let q=R.source,F=d.get(q);delete F[_.__cacheKey],o.memory.textures--}function y(R){let _=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(_.__webglFramebuffer[F]))for(let H=0;H<_.__webglFramebuffer[F].length;H++)i.deleteFramebuffer(_.__webglFramebuffer[F][H]);else i.deleteFramebuffer(_.__webglFramebuffer[F]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[F])}else{if(Array.isArray(_.__webglFramebuffer))for(let F=0;F<_.__webglFramebuffer.length;F++)i.deleteFramebuffer(_.__webglFramebuffer[F]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let F=0;F<_.__webglColorRenderbuffer.length;F++)_.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[F]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let q=R.textures;for(let F=0,H=q.length;F<H;F++){let k=n.get(q[F]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),o.memory.textures--),n.remove(q[F])}n.remove(R)}let I=0;function N(){I=0}function W(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function X(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function U(R,_){let q=n.get(R);if(R.isVideoTexture&&Ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let F=R.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(q,R,_);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+_)}function V(R,_){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){G(q,R,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+_)}function re(R,_){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){G(q,R,_);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+_)}function $(R,_){let q=n.get(R);if(R.version>0&&q.__version!==R.version){ne(q,R,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+_)}let xe={[Di]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Dr]:i.MIRRORED_REPEAT},Ee={[ln]:i.NEAREST,[xc]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},be={[hf]:i.NEVER,[gf]:i.ALWAYS,[uf]:i.LESS,[bh]:i.LEQUAL,[df]:i.EQUAL,[mf]:i.GEQUAL,[ff]:i.GREATER,[pf]:i.NOTEQUAL};function qe(R,_){if(_.type===ai&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===$t||_.magFilter===Yr||_.magFilter===Qs||_.magFilter===Ti||_.minFilter===$t||_.minFilter===Yr||_.minFilter===Qs||_.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,xe[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,xe[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,xe[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ee[_.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ee[_.minFilter]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,be[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ln||_.minFilter!==Qs&&_.minFilter!==Ti||_.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ke(R,_){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",w));let F=_.source,H=d.get(F);H===void 0&&(H={},d.set(F,H));let k=X(_);if(k!==R.__cacheKey){H[k]===void 0&&(H[k]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),H[k].usedTimes++;let le=H[R.__cacheKey];le!==void 0&&(H[R.__cacheKey].usedTimes--,le.usedTimes===0&&b(_)),R.__cacheKey=k,R.__webglTexture=H[k].texture}return q}function it(R,_,q){return Math.floor(Math.floor(R/q)/_)}function Ne(R,_,q,F){let k=R.updateRanges;if(k.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,q,F,_.data);else{k.sort((pe,B)=>pe.start-B.start);let le=0;for(let pe=1;pe<k.length;pe++){let B=k[le],Z=k[pe],ee=B.start+B.count,oe=it(Z.start,_.width,4),we=it(B.start,_.width,4);Z.start<=ee+1&&oe===we&&it(Z.start+Z.count-1,_.width,4)===oe?B.count=Math.max(B.count,Z.start+Z.count-B.start):(++le,k[le]=Z)}k.length=le+1;let ie=i.getParameter(i.UNPACK_ROW_LENGTH),ve=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let pe=0,B=k.length;pe<B;pe++){let Z=k[pe],ee=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),we=ee%_.width,P=Math.floor(ee/_.width),Q=oe,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,we,P,Q,de,q,F,_.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function G(R,_,q){let F=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(F=i.TEXTURE_3D);let H=ke(R,_),k=_.source;t.bindTexture(F,R.__webglTexture,i.TEXTURE0+q);let le=n.get(k);if(k.version!==le.__version||H===!0){t.activeTexture(i.TEXTURE0+q);let ie=Pt.getPrimaries(Pt.workingColorSpace),ve=_.colorSpace===wi?null:Pt.getPrimaries(_.colorSpace),Re=_.colorSpace===wi||ie===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let pe=x(_.image,!1,s.maxTextureSize);pe=Ze(_,pe);let B=r.convert(_.format,_.colorSpace),Z=r.convert(_.type),ee=T(_.internalFormat,B,Z,_.colorSpace,_.isVideoTexture);qe(F,_);let oe,we=_.mipmaps,P=_.isVideoTexture!==!0,Q=le.__version===void 0||H===!0,de=k.dataReady,me=A(_,pe);if(_.isDepthTexture)ee=v(_.format===jr,_.type),Q&&(P?t.texStorage2D(i.TEXTURE_2D,1,ee,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,ee,pe.width,pe.height,0,B,Z,null));else if(_.isDataTexture)if(we.length>0){P&&Q&&t.texStorage2D(i.TEXTURE_2D,me,ee,we[0].width,we[0].height);for(let te=0,se=we.length;te<se;te++)oe=we[te],P?de&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,oe.width,oe.height,B,Z,oe.data):t.texImage2D(i.TEXTURE_2D,te,ee,oe.width,oe.height,0,B,Z,oe.data);_.generateMipmaps=!1}else P?(Q&&t.texStorage2D(i.TEXTURE_2D,me,ee,pe.width,pe.height),de&&Ne(_,pe,B,Z)):t.texImage2D(i.TEXTURE_2D,0,ee,pe.width,pe.height,0,B,Z,pe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){P&&Q&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ee,we[0].width,we[0].height,pe.depth);for(let te=0,se=we.length;te<se;te++)if(oe=we[te],_.format!==zn)if(B!==null)if(P){if(de)if(_.layerUpdates.size>0){let Pe=Ch(oe.width,oe.height,_.format,_.type);for(let We of _.layerUpdates){let ut=oe.data.subarray(We*Pe/oe.data.BYTES_PER_ELEMENT,(We+1)*Pe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,We,oe.width,oe.height,1,B,ut)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,oe.width,oe.height,pe.depth,B,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,ee,oe.width,oe.height,pe.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,oe.width,oe.height,pe.depth,B,Z,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,ee,oe.width,oe.height,pe.depth,0,B,Z,oe.data)}else{P&&Q&&t.texStorage2D(i.TEXTURE_2D,me,ee,we[0].width,we[0].height);for(let te=0,se=we.length;te<se;te++)oe=we[te],_.format!==zn?B!==null?P?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,oe.width,oe.height,B,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,ee,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?de&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,oe.width,oe.height,B,Z,oe.data):t.texImage2D(i.TEXTURE_2D,te,ee,oe.width,oe.height,0,B,Z,oe.data)}else if(_.isDataArrayTexture)if(P){if(Q&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ee,pe.width,pe.height,pe.depth),de)if(_.layerUpdates.size>0){let te=Ch(pe.width,pe.height,_.format,_.type);for(let se of _.layerUpdates){let Pe=pe.data.subarray(se*te/pe.data.BYTES_PER_ELEMENT,(se+1)*te/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,pe.width,pe.height,1,B,Z,Pe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,B,Z,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,pe.width,pe.height,pe.depth,0,B,Z,pe.data);else if(_.isData3DTexture)P?(Q&&t.texStorage3D(i.TEXTURE_3D,me,ee,pe.width,pe.height,pe.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,B,Z,pe.data)):t.texImage3D(i.TEXTURE_3D,0,ee,pe.width,pe.height,pe.depth,0,B,Z,pe.data);else if(_.isFramebufferTexture){if(Q)if(P)t.texStorage2D(i.TEXTURE_2D,me,ee,pe.width,pe.height);else{let te=pe.width,se=pe.height;for(let Pe=0;Pe<me;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,ee,te,se,0,B,Z,null),te>>=1,se>>=1}}else if(we.length>0){if(P&&Q){let te=Qe(we[0]);t.texStorage2D(i.TEXTURE_2D,me,ee,te.width,te.height)}for(let te=0,se=we.length;te<se;te++)oe=we[te],P?de&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,B,Z,oe):t.texImage2D(i.TEXTURE_2D,te,ee,B,Z,oe);_.generateMipmaps=!1}else if(P){if(Q){let te=Qe(pe);t.texStorage2D(i.TEXTURE_2D,me,ee,te.width,te.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,B,Z,pe)}else t.texImage2D(i.TEXTURE_2D,0,ee,B,Z,pe);m(_)&&p(F),le.__version=k.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function ne(R,_,q){if(_.image.length!==6)return;let F=ke(R,_),H=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let k=n.get(H);if(H.version!==k.__version||F===!0){t.activeTexture(i.TEXTURE0+q);let le=Pt.getPrimaries(Pt.workingColorSpace),ie=_.colorSpace===wi?null:Pt.getPrimaries(_.colorSpace),ve=_.colorSpace===wi||le===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Re=_.isCompressedTexture||_.image[0].isCompressedTexture,pe=_.image[0]&&_.image[0].isDataTexture,B=[];for(let se=0;se<6;se++)!Re&&!pe?B[se]=x(_.image[se],!0,s.maxCubemapSize):B[se]=pe?_.image[se].image:_.image[se],B[se]=Ze(_,B[se]);let Z=B[0],ee=r.convert(_.format,_.colorSpace),oe=r.convert(_.type),we=T(_.internalFormat,ee,oe,_.colorSpace),P=_.isVideoTexture!==!0,Q=k.__version===void 0||F===!0,de=H.dataReady,me=A(_,Z);qe(i.TEXTURE_CUBE_MAP,_);let te;if(Re){P&&Q&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,we,Z.width,Z.height);for(let se=0;se<6;se++){te=B[se].mipmaps;for(let Pe=0;Pe<te.length;Pe++){let We=te[Pe];_.format!==zn?ee!==null?P?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,0,0,We.width,We.height,ee,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,we,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,0,0,We.width,We.height,ee,oe,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,we,We.width,We.height,0,ee,oe,We.data)}}}else{if(te=_.mipmaps,P&&Q){te.length>0&&me++;let se=Qe(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,we,se.width,se.height)}for(let se=0;se<6;se++)if(pe){P?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,B[se].width,B[se].height,ee,oe,B[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,we,B[se].width,B[se].height,0,ee,oe,B[se].data);for(let Pe=0;Pe<te.length;Pe++){let ut=te[Pe].image[se].image;P?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,0,0,ut.width,ut.height,ee,oe,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,we,ut.width,ut.height,0,ee,oe,ut.data)}}else{P?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ee,oe,B[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,we,ee,oe,B[se]);for(let Pe=0;Pe<te.length;Pe++){let We=te[Pe];P?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,0,0,ee,oe,We.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,we,ee,oe,We.image[se])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),k.__version=H.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function _e(R,_,q,F,H,k){let le=r.convert(q.format,q.colorSpace),ie=r.convert(q.type),ve=T(q.internalFormat,le,ie,q.colorSpace),Re=n.get(_),pe=n.get(q);if(pe.__renderTarget=_,!Re.__hasExternalTextures){let B=Math.max(1,_.width>>k),Z=Math.max(1,_.height>>k);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,k,ve,B,Z,_.depth,0,le,ie,null):t.texImage2D(H,k,ve,B,Z,0,le,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ie(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,H,pe.__webglTexture,0,Fe(_)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,H,pe.__webglTexture,k),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(R,_,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let F=_.depthTexture,H=F&&F.isDepthTexture?F.type:null,k=v(_.stencilBuffer,H),le=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=Fe(_);Ie(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,k,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,k,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,k,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,R)}else{let F=_.textures;for(let H=0;H<F.length;H++){let k=F[H],le=r.convert(k.format,k.colorSpace),ie=r.convert(k.type),ve=T(k.internalFormat,le,ie,k.colorSpace),Re=Fe(_);q&&Ie(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,ve,_.width,_.height):Ie(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,ve,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ve,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(R,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=n.get(_.depthTexture);F.__renderTarget=_,(!F.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),U(_.depthTexture,0);let H=F.__webglTexture,k=Fe(_);if(_.depthTexture.format===Lr)Ie(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,H,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,H,0);else if(_.depthTexture.format===jr)Ie(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,H,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,H,0);else throw new Error("Unknown depthTexture format")}function z(R){let _=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let F=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),F){let H=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,F.removeEventListener("dispose",H)};F.addEventListener("dispose",H),_.__depthDisposeCallback=H}_.__boundDepthTexture=F}if(R.depthTexture&&!_.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let F=R.texture.mipmaps;F&&F.length>0?Ae(_.__webglFramebuffer[0],R):Ae(_.__webglFramebuffer,R)}else if(q){_.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[F]),_.__webglDepthbuffer[F]===void 0)_.__webglDepthbuffer[F]=i.createRenderbuffer(),Ce(_.__webglDepthbuffer[F],R,!1);else{let H=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=_.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,k)}}else{let F=R.texture.mipmaps;if(F&&F.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ce(_.__webglDepthbuffer,R,!1);else{let H=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,k)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(R,_,q){let F=n.get(R);_!==void 0&&_e(F.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&z(R)}function E(R){let _=R.texture,q=n.get(R),F=n.get(_);R.addEventListener("dispose",C);let H=R.textures,k=R.isWebGLCubeRenderTarget===!0,le=H.length>1;if(le||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=_.version,o.memory.textures++),k){q.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(_.mipmaps&&_.mipmaps.length>0){q.__webglFramebuffer[ie]=[];for(let ve=0;ve<_.mipmaps.length;ve++)q.__webglFramebuffer[ie][ve]=i.createFramebuffer()}else q.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){q.__webglFramebuffer=[];for(let ie=0;ie<_.mipmaps.length;ie++)q.__webglFramebuffer[ie]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(le)for(let ie=0,ve=H.length;ie<ve;ie++){let Re=n.get(H[ie]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Ie(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ie=0;ie<H.length;ie++){let ve=H[ie];q.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);let Re=r.convert(ve.format,ve.colorSpace),pe=r.convert(ve.type),B=T(ve.internalFormat,Re,pe,ve.colorSpace,R.isXRRenderTarget===!0),Z=Fe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,B,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,q.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),qe(i.TEXTURE_CUBE_MAP,_);for(let ie=0;ie<6;ie++)if(_.mipmaps&&_.mipmaps.length>0)for(let ve=0;ve<_.mipmaps.length;ve++)_e(q.__webglFramebuffer[ie][ve],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve);else _e(q.__webglFramebuffer[ie],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let ie=0,ve=H.length;ie<ve;ie++){let Re=H[ie],pe=n.get(Re),B=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(B=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,pe.__webglTexture),qe(B,Re),_e(q.__webglFramebuffer,R,Re,i.COLOR_ATTACHMENT0+ie,B,0),m(Re)&&p(B)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,F.__webglTexture),qe(ie,_),_.mipmaps&&_.mipmaps.length>0)for(let ve=0;ve<_.mipmaps.length;ve++)_e(q.__webglFramebuffer[ve],R,_,i.COLOR_ATTACHMENT0,ie,ve);else _e(q.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,ie,0);m(_)&&p(ie),t.unbindTexture()}R.depthBuffer&&z(R)}function ye(R){let _=R.textures;for(let q=0,F=_.length;q<F;q++){let H=_[q];if(m(H)){let k=M(R),le=n.get(H).__webglTexture;t.bindTexture(k,le),p(k),t.unbindTexture()}}}let De=[],Te=[];function Me(R){if(R.samples>0){if(Ie(R)===!1){let _=R.textures,q=R.width,F=R.height,H=i.COLOR_BUFFER_BIT,k=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(R),ie=_.length>1;if(ie)for(let Re=0;Re<_.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);let ve=R.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Re=0;Re<_.length;Re++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[Re]);let pe=n.get(_[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,q,F,0,0,q,F,H,i.NEAREST),l===!0&&(De.length=0,Te.length=0,De.push(i.COLOR_ATTACHMENT0+Re),R.depthBuffer&&R.resolveDepthBuffer===!1&&(De.push(k),Te.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Re=0;Re<_.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,le.__webglColorRenderbuffer[Re]);let pe=n.get(_[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Fe(R){return Math.min(s.maxSamples,R.samples)}function Ie(R){let _=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ge(R){let _=o.render.frame;u.get(R)!==_&&(u.set(R,_),R.update())}function Ze(R,_){let q=R.colorSpace,F=R.format,H=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==En&&q!==wi&&(Pt.getTransfer(q)===Vt?(F!==zn||H!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),_}function Qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=N,this.setTexture2D=U,this.setTexture2DArray=V,this.setTexture3D=re,this.setTextureCube=$,this.rebindTextures=fe,this.setupRenderTarget=E,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ie}function Iy(i,e){function t(n,s=wi){let r,o=Pt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return i.BYTE;if(n===ph)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Vi)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===_h)return i.RGB;if(n===zn)return i.RGBA;if(n===Lr)return i.DEPTH_COMPONENT;if(n===jr)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===yh)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===Ec)return i.RGBA_INTEGER;if(n===Go||n===Wo||n===Xo||n===qo)if(o===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===wc||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Ic)return o===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Lc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Yc||n===Zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return o===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===jc||n===Jc||n===$c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dy=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:Py,fragmentShader:Dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Vh,p={},M=t.getContextAttributes(),T=null,v=null,A=[],w=[],C=new nt,O=null,b=new _n;b.viewport=new Mt;let y=new _n;y.viewport=new Mt;let I=[b,y],N=new rc,W=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ne=A[G];return ne===void 0&&(ne=new zr,A[G]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(G){let ne=A[G];return ne===void 0&&(ne=new zr,A[G]=ne),ne.getGripSpace()},this.getHand=function(G){let ne=A[G];return ne===void 0&&(ne=new zr,A[G]=ne),ne.getHandSpace()};function U(G){let ne=w.indexOf(G.inputSource);if(ne===-1)return;let _e=A[ne];_e!==void 0&&(_e.update(G.inputSource,G.frame,c||o),_e.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",re);for(let G=0;G<A.length;G++){let ne=w[G];ne!==null&&(w[G]=null,A[G].disconnect(ne))}W=null,X=null,m.reset();for(let G in p)delete p[G];e.setRenderTarget(T),f=null,d=null,h=null,s=null,v=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",V),s.addEventListener("inputsourceschange",re),M.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ce=null,Ae=null;M.depth&&(Ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?jr:Lr,Ce=M.stencil?Kr:Hi);let z={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(z),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new oi(d.textureWidth,d.textureHeight,{format:zn,type:si,depthTexture:new Ys(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new oi(f.framebufferWidth,f.framebufferHeight,{format:zn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(G){for(let ne=0;ne<G.removed.length;ne++){let _e=G.removed[ne],Ce=w.indexOf(_e);Ce>=0&&(w[Ce]=null,A[Ce].disconnect(_e))}for(let ne=0;ne<G.added.length;ne++){let _e=G.added[ne],Ce=w.indexOf(_e);if(Ce===-1){for(let z=0;z<A.length;z++)if(z>=w.length){w.push(_e),Ce=z;break}else if(w[z]===null){w[z]=_e,Ce=z;break}if(Ce===-1)break}let Ae=A[Ce];Ae&&Ae.connect(_e)}}let $=new L,xe=new L;function Ee(G,ne,_e){$.setFromMatrixPosition(ne.matrixWorld),xe.setFromMatrixPosition(_e.matrixWorld);let Ce=$.distanceTo(xe),Ae=ne.projectionMatrix.elements,z=_e.projectionMatrix.elements,fe=Ae[14]/(Ae[10]-1),E=Ae[14]/(Ae[10]+1),ye=(Ae[9]+1)/Ae[5],De=(Ae[9]-1)/Ae[5],Te=(Ae[8]-1)/Ae[0],Me=(z[8]+1)/z[0],Fe=fe*Te,Ie=fe*Me,Ge=Ce/(-Te+Me),Ze=Ge*-Te;if(ne.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ze),G.translateZ(Ge),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ae[10]===-1)G.projectionMatrix.copy(ne.projectionMatrix),G.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Qe=fe+Ge,R=E+Ge,_=Fe-Ze,q=Ie+(Ce-Ze),F=ye*E/R*Qe,H=De*E/R*Qe;G.projectionMatrix.makePerspective(_,q,F,H,Qe,R),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function be(G,ne){ne===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ne.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ne=G.near,_e=G.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),N.near=y.near=b.near=ne,N.far=y.far=b.far=_e,(W!==N.near||X!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,X=N.far),N.layers.mask=G.layers.mask|6,b.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;let Ce=G.parent,Ae=N.cameras;be(N,Ce);for(let z=0;z<Ae.length;z++)be(Ae[z],Ce);Ae.length===2?Ee(N,b,y):N.projectionMatrix.copy(b.projectionMatrix),qe(G,N,Ce)};function qe(G,ne,_e){_e===null?G.matrix.copy(ne.matrixWorld):(G.matrix.copy(_e.matrixWorld),G.matrix.invert(),G.matrix.multiply(ne.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ne.projectionMatrix),G.projectionMatrixInverse.copy(ne.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Xs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(G){return p[G]};let ke=null;function it(G,ne){if(u=ne.getViewerPose(c||o),g=ne,u!==null){let _e=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ce=!1;_e.length!==N.cameras.length&&(N.cameras.length=0,Ce=!0);for(let E=0;E<_e.length;E++){let ye=_e[E],De=null;if(f!==null)De=f.getViewport(ye);else{let Me=h.getViewSubImage(d,ye);De=Me.viewport,E===0&&(e.setRenderTargetTextures(v,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(v))}let Te=I[E];Te===void 0&&(Te=new _n,Te.layers.enable(E),Te.viewport=new Mt,I[E]=Te),Te.matrix.fromArray(ye.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(ye.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(De.x,De.y,De.width,De.height),E===0&&(N.matrix.copy(Te.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ce===!0&&N.cameras.push(Te)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let E=h.getDepthInformation(_e[0]);E&&E.isValid&&E.texture&&m.init(E,s.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let E=0;E<_e.length;E++){let ye=_e[E].camera;if(ye){let De=p[ye];De||(De=new Io,p[ye]=De);let Te=h.getCameraImage(ye);De.sourceTexture=Te}}}}for(let _e=0;_e<A.length;_e++){let Ce=w[_e],Ae=A[_e];Ce!==null&&Ae!==void 0&&Ae.update(Ce,ne,c||o)}ke&&ke(G,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Ne=new qf;Ne.setAnimationLoop(it),this.setAnimationLoop=function(G){ke=G},this.dispose=function(){}}},nr=new Mi,Ly=new lt;function Ny(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,wh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,T,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),T=M.envMap,v=M.envMapRotation;T&&(m.envMap.value=T,nr.copy(v),nr.x*=-1,nr.y*=-1,nr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),m.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(nr)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Uy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,T){let v=T.program;n.uniformBlockBinding(M,v)}function c(M,T){let v=s[M.id];v===void 0&&(g(M),v=u(M),s[M.id]=v,M.addEventListener("dispose",m));let A=T.program;n.updateUBOMapping(M,A);let w=e.render.frame;r[M.id]!==w&&(d(M),r[M.id]=w)}function u(M){let T=h();M.__bindingPointIndex=T;let v=i.createBuffer(),A=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,v),v}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let T=s[M.id],v=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,C=v.length;w<C;w++){let O=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,y=O.length;b<y;b++){let I=O[b];if(f(I,w,b,A)===!0){let N=I.__offset,W=Array.isArray(I.value)?I.value:[I.value],X=0;for(let U=0;U<W.length;U++){let V=W[U],re=x(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,N+X,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,X),X+=re.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,T,v,A){let w=M.value,C=T+"_"+v;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{let O=A[C];if(typeof w=="number"||typeof w=="boolean"){if(O!==w)return A[C]=w,!0}else if(O.equals(w)===!1)return O.copy(w),!0}return!1}function g(M){let T=M.uniforms,v=0,A=16;for(let C=0,O=T.length;C<O;C++){let b=Array.isArray(T[C])?T[C]:[T[C]];for(let y=0,I=b.length;y<I;y++){let N=b[y],W=Array.isArray(N.value)?N.value:[N.value];for(let X=0,U=W.length;X<U;X++){let V=W[X],re=x(V),$=v%A,xe=$%re.boundary,Ee=$+xe;v+=xe,Ee!==0&&A-Ee<re.storage&&(v+=A-Ee),N.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=re.storage}}}let w=v%A;return w>0&&(v+=A-w),M.__size=v,M.__cache={},this}function x(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function m(M){let T=M.target;T.removeEventListener("dispose",m);let v=o.indexOf(T.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var il=class{constructor(e={}){let{canvas:t=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=Kt;let w=0,C=0,O=null,b=-1,y=null,I=new Mt,N=new Mt,W=null,X=new $e(0),U=0,V=t.width,re=t.height,$=1,xe=null,Ee=null,be=new Mt(0,0,V,re),qe=new Mt(0,0,V,re),ke=!1,it=new Gr,Ne=!1,G=!1,ne=new lt,_e=new L,Ce=new Mt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function fe(){return O===null?$:1}let E=n;function ye(S,Y){return t.getContext(S,Y)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",te,!1),E===null){let Y="webgl2";if(E=ye(Y,S),E===null)throw ye(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let De,Te,Me,Fe,Ie,Ge,Ze,Qe,R,_,q,F,H,k,le,ie,ve,Re,pe,B,Z,ee,oe,we;function P(){De=new Qx(E),De.init(),ee=new Iy(E,De),Te=new qx(E,De,e,ee),Me=new Ry(E,De),Te.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),Fe=new n_(E),Ie=new my,Ge=new Cy(E,De,Me,Ie,Te,ee,Fe),Ze=new Zx(v),Qe=new $x(v),R=new cg(E),oe=new Wx(E,R),_=new e_(E,R,Fe,oe),q=new s_(E,_,R,Fe),pe=new i_(E,Te,Ge),ie=new Yx(Ie),F=new py(v,Ze,Qe,De,Te,oe,ie),H=new Ny(v,Ie),k=new xy,le=new Sy(De),Re=new Gx(v,Ze,Qe,Me,q,f,l),ve=new wy(v,q,Te),we=new Uy(E,Fe,Te,Me),B=new Xx(E,De,Fe),Z=new t_(E,De,Fe),Fe.programs=F.programs,v.capabilities=Te,v.extensions=De,v.properties=Ie,v.renderLists=k,v.shadowMap=ve,v.state=Me,v.info=Fe}P();let Q=new Gh(v,E);this.xr=Q,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let S=De.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=De.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(S){S!==void 0&&($=S,this.setSize(V,re,!1))},this.getSize=function(S){return S.set(V,re)},this.setSize=function(S,Y,ae=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,re=Y,t.width=Math.floor(S*$),t.height=Math.floor(Y*$),ae===!0&&(t.style.width=S+"px",t.style.height=Y+"px"),this.setViewport(0,0,S,Y)},this.getDrawingBufferSize=function(S){return S.set(V*$,re*$).floor()},this.setDrawingBufferSize=function(S,Y,ae){V=S,re=Y,$=ae,t.width=Math.floor(S*ae),t.height=Math.floor(Y*ae),this.setViewport(0,0,S,Y)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(be)},this.setViewport=function(S,Y,ae,ce){S.isVector4?be.set(S.x,S.y,S.z,S.w):be.set(S,Y,ae,ce),Me.viewport(I.copy(be).multiplyScalar($).round())},this.getScissor=function(S){return S.copy(qe)},this.setScissor=function(S,Y,ae,ce){S.isVector4?qe.set(S.x,S.y,S.z,S.w):qe.set(S,Y,ae,ce),Me.scissor(N.copy(qe).multiplyScalar($).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(S){Me.setScissorTest(ke=S)},this.setOpaqueSort=function(S){xe=S},this.setTransparentSort=function(S){Ee=S},this.getClearColor=function(S){return S.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(S=!0,Y=!0,ae=!0){let ce=0;if(S){let K=!1;if(O!==null){let Le=O.texture.format;K=Le===Ec||Le===Sc||Le===bc}if(K){let Le=O.texture.type,He=Le===si||Le===Hi||Le===Zr||Le===Kr||Le===yc||Le===vc,tt=Re.getClearColor(),Je=Re.getClearAlpha(),dt=tt.r,pt=tt.g,ot=tt.b;He?(g[0]=dt,g[1]=pt,g[2]=ot,g[3]=Je,E.clearBufferuiv(E.COLOR,0,g)):(x[0]=dt,x[1]=pt,x[2]=ot,x[3]=Je,E.clearBufferiv(E.COLOR,0,x))}else ce|=E.COLOR_BUFFER_BIT}Y&&(ce|=E.DEPTH_BUFFER_BIT),ae&&(ce|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Re.dispose(),k.dispose(),le.dispose(),Ie.dispose(),Ze.dispose(),Qe.dispose(),q.dispose(),oe.dispose(),we.dispose(),F.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Bt),Q.removeEventListener("sessionend",an),Sn.stop()};function de(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=Fe.autoReset,Y=ve.enabled,ae=ve.autoUpdate,ce=ve.needsUpdate,K=ve.type;P(),Fe.autoReset=S,ve.enabled=Y,ve.autoUpdate=ae,ve.needsUpdate=ce,ve.type=K}function te(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function se(S){let Y=S.target;Y.removeEventListener("dispose",se),Pe(Y)}function Pe(S){We(S),Ie.remove(S)}function We(S){let Y=Ie.get(S).programs;Y!==void 0&&(Y.forEach(function(ae){F.releaseProgram(ae)}),S.isShaderMaterial&&F.releaseShaderCache(S))}this.renderBufferDirect=function(S,Y,ae,ce,K,Le){Y===null&&(Y=Ae);let He=K.isMesh&&K.matrixWorld.determinant()<0,tt=Qn(S,Y,ae,ce,K);Me.setMaterial(ce,He);let Je=ae.index,dt=1;if(ce.wireframe===!0){if(Je=_.getWireframeAttribute(ae),Je===void 0)return;dt=2}let pt=ae.drawRange,ot=ae.attributes.position,Et=pt.start*dt,D=(pt.start+pt.count)*dt;Le!==null&&(Et=Math.max(Et,Le.start*dt),D=Math.min(D,(Le.start+Le.count)*dt)),Je!==null?(Et=Math.max(Et,0),D=Math.min(D,Je.count)):ot!=null&&(Et=Math.max(Et,0),D=Math.min(D,ot.count));let j=D-Et;if(j<0||j===1/0)return;oe.setup(K,ce,tt,ae,Je);let J,ue=B;if(Je!==null&&(J=R.get(Je),ue=Z,ue.setIndex(J)),K.isMesh)ce.wireframe===!0?(Me.setLineWidth(ce.wireframeLinewidth*fe()),ue.setMode(E.LINES)):ue.setMode(E.TRIANGLES);else if(K.isLine){let he=ce.linewidth;he===void 0&&(he=1),Me.setLineWidth(he*fe()),K.isLineSegments?ue.setMode(E.LINES):K.isLineLoop?ue.setMode(E.LINE_LOOP):ue.setMode(E.LINE_STRIP)}else K.isPoints?ue.setMode(E.POINTS):K.isSprite&&ue.setMode(E.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))ue.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let he=K._multiDrawStarts,Ue=K._multiDrawCounts,ge=K._multiDrawCount,Xe=Je?R.get(Je).bytesPerElement:1,je=Ie.get(ce).currentProgram.getUniforms();for(let et=0;et<ge;et++)je.setValue(E,"_gl_DrawID",et),ue.render(he[et]/Xe,Ue[et])}else if(K.isInstancedMesh)ue.renderInstances(Et,j,K.count);else if(ae.isInstancedBufferGeometry){let he=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ue=Math.min(ae.instanceCount,he);ue.renderInstances(Et,j,Ue)}else ue.render(Et,j)};function ut(S,Y,ae){S.transparent===!0&&S.side===un&&S.forceSinglePass===!1?(S.side=Bn,S.needsUpdate=!0,vt(S,Y,ae),S.side=Pn,S.needsUpdate=!0,vt(S,Y,ae),S.side=un):vt(S,Y,ae)}this.compile=function(S,Y,ae=null){ae===null&&(ae=S),p=le.get(ae),p.init(Y),T.push(p),ae.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),S!==ae&&S.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let ce=new Set;return S.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Le=K.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){let tt=Le[He];ut(tt,ae,K),ce.add(tt)}else ut(Le,ae,K),ce.add(Le)}),p=T.pop(),ce},this.compileAsync=function(S,Y,ae=null){let ce=this.compile(S,Y,ae);return new Promise(K=>{function Le(){if(ce.forEach(function(He){Ie.get(He).currentProgram.isReady()&&ce.delete(He)}),ce.size===0){K(S);return}setTimeout(Le,10)}De.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let at=null;function wt(S){at&&at(S)}function Bt(){Sn.stop()}function an(){Sn.start()}let Sn=new qf;Sn.setAnimationLoop(wt),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(S){at=S,Q.setAnimationLoop(S),S===null?Sn.stop():Sn.start()},Q.addEventListener("sessionstart",Bt),Q.addEventListener("sessionend",an),this.render=function(S,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(Y),Y=Q.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,Y,O),p=le.get(S,T.length),p.init(Y),T.push(p),ne.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),it.setFromProjectionMatrix(ne,yi,Y.reversedDepth),G=this.localClippingEnabled,Ne=ie.init(this.clippingPlanes,G),m=k.get(S,M.length),m.init(),M.push(m),Q.enabled===!0&&Q.isPresenting===!0){let Le=v.xr.getDepthSensingMesh();Le!==null&&Qt(Le,Y,-1/0,v.sortObjects)}Qt(S,Y,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(xe,Ee),z=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,z&&Re.addToRenderList(m,S),this.info.render.frame++,Ne===!0&&ie.beginShadows();let ae=p.state.shadowsArray;ve.render(ae,S,Y),Ne===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=m.opaque,K=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let Le=Y.cameras;if(K.length>0)for(let He=0,tt=Le.length;He<tt;He++){let Je=Le[He];Se(ce,K,S,Je)}z&&Re.render(S);for(let He=0,tt=Le.length;He<tt;He++){let Je=Le[He];$n(m,S,Je,Je.viewport)}}else K.length>0&&Se(ce,K,S,Y),z&&Re.render(S),$n(m,S,Y);O!==null&&C===0&&(Ge.updateMultisampleRenderTarget(O),Ge.updateRenderTargetMipmap(O)),S.isScene===!0&&S.onAfterRender(v,S,Y),oe.resetDefaultState(),b=-1,y=null,T.pop(),T.length>0?(p=T[T.length-1],Ne===!0&&ie.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Qt(S,Y,ae,ce){if(S.visible===!1)return;if(S.layers.test(Y.layers)){if(S.isGroup)ae=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(Y);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||it.intersectsSprite(S)){ce&&Ce.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ne);let He=q.update(S),tt=S.material;tt.visible&&m.push(S,He,tt,ae,Ce.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||it.intersectsObject(S))){let He=q.update(S),tt=S.material;if(ce&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ce.copy(S.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Ce.copy(He.boundingSphere.center)),Ce.applyMatrix4(S.matrixWorld).applyMatrix4(ne)),Array.isArray(tt)){let Je=He.groups;for(let dt=0,pt=Je.length;dt<pt;dt++){let ot=Je[dt],Et=tt[ot.materialIndex];Et&&Et.visible&&m.push(S,He,Et,ae,Ce.z,ot)}}else tt.visible&&m.push(S,He,tt,ae,Ce.z,null)}}let Le=S.children;for(let He=0,tt=Le.length;He<tt;He++)Qt(Le[He],Y,ae,ce)}function $n(S,Y,ae,ce){let K=S.opaque,Le=S.transmissive,He=S.transparent;p.setupLightsView(ae),Ne===!0&&ie.setGlobalState(v.clippingPlanes,ae),ce&&Me.viewport(I.copy(ce)),K.length>0&&Be(K,Y,ae),Le.length>0&&Be(Le,Y,ae),He.length>0&&Be(He,Y,ae),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Se(S,Y,ae,ce){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ce.id]===void 0&&(p.state.transmissionRenderTarget[ce.id]=new oi(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?Vi:si,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let Le=p.state.transmissionRenderTarget[ce.id],He=ce.viewport||I;Le.setSize(He.z*v.transmissionResolutionScale,He.w*v.transmissionResolutionScale);let tt=v.getRenderTarget(),Je=v.getActiveCubeFace(),dt=v.getActiveMipmapLevel();v.setRenderTarget(Le),v.getClearColor(X),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),z&&Re.render(ae);let pt=v.toneMapping;v.toneMapping=us;let ot=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),p.setupLightsView(ce),Ne===!0&&ie.setGlobalState(v.clippingPlanes,ce),Be(S,ae,ce),Ge.updateMultisampleRenderTarget(Le),Ge.updateRenderTargetMipmap(Le),De.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let D=0,j=Y.length;D<j;D++){let J=Y[D],ue=J.object,he=J.geometry,Ue=J.material,ge=J.group;if(Ue.side===un&&ue.layers.test(ce.layers)){let Xe=Ue.side;Ue.side=Bn,Ue.needsUpdate=!0,ft(ue,ae,ce,he,Ue,ge),Ue.side=Xe,Ue.needsUpdate=!0,Et=!0}}Et===!0&&(Ge.updateMultisampleRenderTarget(Le),Ge.updateRenderTargetMipmap(Le))}v.setRenderTarget(tt,Je,dt),v.setClearColor(X,U),ot!==void 0&&(ce.viewport=ot),v.toneMapping=pt}function Be(S,Y,ae){let ce=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Le=S.length;K<Le;K++){let He=S[K],tt=He.object,Je=He.geometry,dt=He.group,pt=He.material;pt.allowOverride===!0&&ce!==null&&(pt=ce),tt.layers.test(ae.layers)&&ft(tt,Y,ae,Je,pt,dt)}}function ft(S,Y,ae,ce,K,Le){S.onBeforeRender(v,Y,ae,ce,K,Le),S.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),K.onBeforeRender(v,Y,ae,ce,S,Le),K.transparent===!0&&K.side===un&&K.forceSinglePass===!1?(K.side=Bn,K.needsUpdate=!0,v.renderBufferDirect(ae,Y,ce,K,S,Le),K.side=Pn,K.needsUpdate=!0,v.renderBufferDirect(ae,Y,ce,K,S,Le),K.side=un):v.renderBufferDirect(ae,Y,ce,K,S,Le),S.onAfterRender(v,Y,ae,ce,K,Le)}function vt(S,Y,ae){Y.isScene!==!0&&(Y=Ae);let ce=Ie.get(S),K=p.state.lights,Le=p.state.shadowsArray,He=K.state.version,tt=F.getParameters(S,K.state,Le,Y,ae),Je=F.getProgramCacheKey(tt),dt=ce.programs;ce.environment=S.isMeshStandardMaterial?Y.environment:null,ce.fog=Y.fog,ce.envMap=(S.isMeshStandardMaterial?Qe:Ze).get(S.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&S.envMap===null?Y.environmentRotation:S.envMapRotation,dt===void 0&&(S.addEventListener("dispose",se),dt=new Map,ce.programs=dt);let pt=dt.get(Je);if(pt!==void 0){if(ce.currentProgram===pt&&ce.lightsStateVersion===He)return ui(S,tt),pt}else tt.uniforms=F.getUniforms(S),S.onBeforeCompile(tt,v),pt=F.acquireProgram(tt,Je),dt.set(Je,pt),ce.uniforms=tt.uniforms;let ot=ce.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ot.clippingPlanes=ie.uniform),ui(S,tt),ce.needsLights=vl(S),ce.lightsStateVersion=He,ce.needsLights&&(ot.ambientLightColor.value=K.state.ambient,ot.lightProbe.value=K.state.probe,ot.directionalLights.value=K.state.directional,ot.directionalLightShadows.value=K.state.directionalShadow,ot.spotLights.value=K.state.spot,ot.spotLightShadows.value=K.state.spotShadow,ot.rectAreaLights.value=K.state.rectArea,ot.ltc_1.value=K.state.rectAreaLTC1,ot.ltc_2.value=K.state.rectAreaLTC2,ot.pointLights.value=K.state.point,ot.pointLightShadows.value=K.state.pointShadow,ot.hemisphereLights.value=K.state.hemi,ot.directionalShadowMap.value=K.state.directionalShadowMap,ot.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ot.spotShadowMap.value=K.state.spotShadowMap,ot.spotLightMatrix.value=K.state.spotLightMatrix,ot.spotLightMap.value=K.state.spotLightMap,ot.pointShadowMap.value=K.state.pointShadowMap,ot.pointShadowMatrix.value=K.state.pointShadowMatrix),ce.currentProgram=pt,ce.uniformsList=null,pt}function jt(S){if(S.uniformsList===null){let Y=S.currentProgram.getUniforms();S.uniformsList=eo.seqWithValue(Y.seq,S.uniforms)}return S.uniformsList}function ui(S,Y){let ae=Ie.get(S);ae.outputColorSpace=Y.outputColorSpace,ae.batching=Y.batching,ae.batchingColor=Y.batchingColor,ae.instancing=Y.instancing,ae.instancingColor=Y.instancingColor,ae.instancingMorph=Y.instancingMorph,ae.skinning=Y.skinning,ae.morphTargets=Y.morphTargets,ae.morphNormals=Y.morphNormals,ae.morphColors=Y.morphColors,ae.morphTargetsCount=Y.morphTargetsCount,ae.numClippingPlanes=Y.numClippingPlanes,ae.numIntersection=Y.numClipIntersection,ae.vertexAlphas=Y.vertexAlphas,ae.vertexTangents=Y.vertexTangents,ae.toneMapping=Y.toneMapping}function Qn(S,Y,ae,ce,K){Y.isScene!==!0&&(Y=Ae),Ge.resetTextureUnits();let Le=Y.fog,He=ce.isMeshStandardMaterial?Y.environment:null,tt=O===null?v.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:En,Je=(ce.isMeshStandardMaterial?Qe:Ze).get(ce.envMap||He),dt=ce.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pt=!!ae.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),ot=!!ae.morphAttributes.position,Et=!!ae.morphAttributes.normal,D=!!ae.morphAttributes.color,j=us;ce.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(j=v.toneMapping);let J=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,ue=J!==void 0?J.length:0,he=Ie.get(ce),Ue=p.state.lights;if(Ne===!0&&(G===!0||S!==y)){let rt=S===y&&ce.id===b;ie.setState(ce,S,rt)}let ge=!1;ce.version===he.__version?(he.needsLights&&he.lightsStateVersion!==Ue.state.version||he.outputColorSpace!==tt||K.isBatchedMesh&&he.batching===!1||!K.isBatchedMesh&&he.batching===!0||K.isBatchedMesh&&he.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&he.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&he.instancing===!1||!K.isInstancedMesh&&he.instancing===!0||K.isSkinnedMesh&&he.skinning===!1||!K.isSkinnedMesh&&he.skinning===!0||K.isInstancedMesh&&he.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&he.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&he.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&he.instancingMorph===!1&&K.morphTexture!==null||he.envMap!==Je||ce.fog===!0&&he.fog!==Le||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==ie.numPlanes||he.numIntersection!==ie.numIntersection)||he.vertexAlphas!==dt||he.vertexTangents!==pt||he.morphTargets!==ot||he.morphNormals!==Et||he.morphColors!==D||he.toneMapping!==j||he.morphTargetsCount!==ue)&&(ge=!0):(ge=!0,he.__version=ce.version);let Xe=he.currentProgram;ge===!0&&(Xe=vt(ce,Y,K));let je=!1,et=!1,st=!1,Oe=Xe.getUniforms(),Ye=he.uniforms;if(Me.useProgram(Xe.program)&&(je=!0,et=!0,st=!0),ce.id!==b&&(b=ce.id,et=!0),je||y!==S){Me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Oe.setValue(E,"projectionMatrix",S.projectionMatrix),Oe.setValue(E,"viewMatrix",S.matrixWorldInverse);let Ke=Oe.map.cameraPosition;Ke!==void 0&&Ke.setValue(E,_e.setFromMatrixPosition(S.matrixWorld)),Te.logarithmicDepthBuffer&&Oe.setValue(E,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Oe.setValue(E,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,et=!0,st=!0)}if(K.isSkinnedMesh){Oe.setOptional(E,K,"bindMatrix"),Oe.setOptional(E,K,"bindMatrixInverse");let rt=K.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),Oe.setValue(E,"boneTexture",rt.boneTexture,Ge))}K.isBatchedMesh&&(Oe.setOptional(E,K,"batchingTexture"),Oe.setValue(E,"batchingTexture",K._matricesTexture,Ge),Oe.setOptional(E,K,"batchingIdTexture"),Oe.setValue(E,"batchingIdTexture",K._indirectTexture,Ge),Oe.setOptional(E,K,"batchingColorTexture"),K._colorsTexture!==null&&Oe.setValue(E,"batchingColorTexture",K._colorsTexture,Ge));let ze=ae.morphAttributes;if((ze.position!==void 0||ze.normal!==void 0||ze.color!==void 0)&&pe.update(K,ae,Xe),(et||he.receiveShadow!==K.receiveShadow)&&(he.receiveShadow=K.receiveShadow,Oe.setValue(E,"receiveShadow",K.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Ye.envMap.value=Je,Ye.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&Y.environment!==null&&(Ye.envMapIntensity.value=Y.environmentIntensity),et&&(Oe.setValue(E,"toneMappingExposure",v.toneMappingExposure),he.needsLights&&gn(Ye,st),Le&&ce.fog===!0&&H.refreshFogUniforms(Ye,Le),H.refreshMaterialUniforms(Ye,ce,$,re,p.state.transmissionRenderTarget[S.id]),eo.upload(E,jt(he),Ye,Ge)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(eo.upload(E,jt(he),Ye,Ge),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Oe.setValue(E,"center",K.center),Oe.setValue(E,"modelViewMatrix",K.modelViewMatrix),Oe.setValue(E,"normalMatrix",K.normalMatrix),Oe.setValue(E,"modelMatrix",K.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let rt=ce.uniformsGroups;for(let Ke=0,At=rt.length;Ke<At;Ke++){let It=rt[Ke];we.update(It,Xe),we.bind(It,Xe)}}return Xe}function gn(S,Y){S.ambientLightColor.needsUpdate=Y,S.lightProbe.needsUpdate=Y,S.directionalLights.needsUpdate=Y,S.directionalLightShadows.needsUpdate=Y,S.pointLights.needsUpdate=Y,S.pointLightShadows.needsUpdate=Y,S.spotLights.needsUpdate=Y,S.spotLightShadows.needsUpdate=Y,S.rectAreaLights.needsUpdate=Y,S.hemisphereLights.needsUpdate=Y}function vl(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(S,Y,ae){let ce=Ie.get(S);ce.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),Ie.get(S.texture).__webglTexture=Y,Ie.get(S.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:ae,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,Y){let ae=Ie.get(S);ae.__webglFramebuffer=Y,ae.__useDefaultFramebuffer=Y===void 0};let ha=E.createFramebuffer();this.setRenderTarget=function(S,Y=0,ae=0){O=S,w=Y,C=ae;let ce=!0,K=null,Le=!1,He=!1;if(S){let Je=Ie.get(S);if(Je.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(E.FRAMEBUFFER,null),ce=!1;else if(Je.__webglFramebuffer===void 0)Ge.setupRenderTarget(S);else if(Je.__hasExternalTextures)Ge.rebindTextures(S,Ie.get(S.texture).__webglTexture,Ie.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ot=S.depthTexture;if(Je.__boundDepthTexture!==ot){if(ot!==null&&Ie.has(ot)&&(S.width!==ot.image.width||S.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(S)}}let dt=S.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(He=!0);let pt=Ie.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(pt[Y])?K=pt[Y][ae]:K=pt[Y],Le=!0):S.samples>0&&Ge.useMultisampledRTT(S)===!1?K=Ie.get(S).__webglMultisampledFramebuffer:Array.isArray(pt)?K=pt[ae]:K=pt,I.copy(S.viewport),N.copy(S.scissor),W=S.scissorTest}else I.copy(be).multiplyScalar($).floor(),N.copy(qe).multiplyScalar($).floor(),W=ke;if(ae!==0&&(K=ha),Me.bindFramebuffer(E.FRAMEBUFFER,K)&&ce&&Me.drawBuffers(S,K),Me.viewport(I),Me.scissor(N),Me.setScissorTest(W),Le){let Je=Ie.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Je.__webglTexture,ae)}else if(He){let Je=Y;for(let dt=0;dt<S.textures.length;dt++){let pt=Ie.get(S.textures[dt]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+dt,pt.__webglTexture,ae,Je)}}else if(S!==null&&ae!==0){let Je=Ie.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Je.__webglTexture,ae)}b=-1},this.readRenderTargetPixels=function(S,Y,ae,ce,K,Le,He,tt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=Ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&He!==void 0&&(Je=Je[He]),Je){Me.bindFramebuffer(E.FRAMEBUFFER,Je);try{let dt=S.textures[tt],pt=dt.format,ot=dt.type;if(!Te.textureFormatReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=S.width-ce&&ae>=0&&ae<=S.height-K&&(S.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+tt),E.readPixels(Y,ae,ce,K,ee.convert(pt),ee.convert(ot),Le))}finally{let dt=O!==null?Ie.get(O).__webglFramebuffer:null;Me.bindFramebuffer(E.FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(S,Y,ae,ce,K,Le,He,tt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=Ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&He!==void 0&&(Je=Je[He]),Je)if(Y>=0&&Y<=S.width-ce&&ae>=0&&ae<=S.height-K){Me.bindFramebuffer(E.FRAMEBUFFER,Je);let dt=S.textures[tt],pt=dt.format,ot=dt.type;if(!Te.textureFormatReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Et),E.bufferData(E.PIXEL_PACK_BUFFER,Le.byteLength,E.STREAM_READ),S.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+tt),E.readPixels(Y,ae,ce,K,ee.convert(pt),ee.convert(ot),0);let D=O!==null?Ie.get(O).__webglFramebuffer:null;Me.bindFramebuffer(E.FRAMEBUFFER,D);let j=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await _f(E,j,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Et),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Le),E.deleteBuffer(Et),E.deleteSync(j),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,Y=null,ae=0){let ce=Math.pow(2,-ae),K=Math.floor(S.image.width*ce),Le=Math.floor(S.image.height*ce),He=Y!==null?Y.x:0,tt=Y!==null?Y.y:0;Ge.setTexture2D(S,0),E.copyTexSubImage2D(E.TEXTURE_2D,ae,0,0,He,tt,K,Le),Me.unbindTexture()};let Fs=E.createFramebuffer(),Ci=E.createFramebuffer();this.copyTextureToTexture=function(S,Y,ae=null,ce=null,K=0,Le=null){Le===null&&(K!==0?(Ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=K,K=0):Le=0);let He,tt,Je,dt,pt,ot,Et,D,j,J=S.isCompressedTexture?S.mipmaps[Le]:S.image;if(ae!==null)He=ae.max.x-ae.min.x,tt=ae.max.y-ae.min.y,Je=ae.isBox3?ae.max.z-ae.min.z:1,dt=ae.min.x,pt=ae.min.y,ot=ae.isBox3?ae.min.z:0;else{let ze=Math.pow(2,-K);He=Math.floor(J.width*ze),tt=Math.floor(J.height*ze),S.isDataArrayTexture?Je=J.depth:S.isData3DTexture?Je=Math.floor(J.depth*ze):Je=1,dt=0,pt=0,ot=0}ce!==null?(Et=ce.x,D=ce.y,j=ce.z):(Et=0,D=0,j=0);let ue=ee.convert(Y.format),he=ee.convert(Y.type),Ue;Y.isData3DTexture?(Ge.setTexture3D(Y,0),Ue=E.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ge.setTexture2DArray(Y,0),Ue=E.TEXTURE_2D_ARRAY):(Ge.setTexture2D(Y,0),Ue=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,Y.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,Y.unpackAlignment);let ge=E.getParameter(E.UNPACK_ROW_LENGTH),Xe=E.getParameter(E.UNPACK_IMAGE_HEIGHT),je=E.getParameter(E.UNPACK_SKIP_PIXELS),et=E.getParameter(E.UNPACK_SKIP_ROWS),st=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,J.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,J.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,dt),E.pixelStorei(E.UNPACK_SKIP_ROWS,pt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ot);let Oe=S.isDataArrayTexture||S.isData3DTexture,Ye=Y.isDataArrayTexture||Y.isData3DTexture;if(S.isDepthTexture){let ze=Ie.get(S),rt=Ie.get(Y),Ke=Ie.get(ze.__renderTarget),At=Ie.get(rt.__renderTarget);Me.bindFramebuffer(E.READ_FRAMEBUFFER,Ke.__webglFramebuffer),Me.bindFramebuffer(E.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let It=0;It<Je;It++)Oe&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ie.get(S).__webglTexture,K,ot+It),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ie.get(Y).__webglTexture,Le,j+It)),E.blitFramebuffer(dt,pt,He,tt,Et,D,He,tt,E.DEPTH_BUFFER_BIT,E.NEAREST);Me.bindFramebuffer(E.READ_FRAMEBUFFER,null),Me.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(K!==0||S.isRenderTargetTexture||Ie.has(S)){let ze=Ie.get(S),rt=Ie.get(Y);Me.bindFramebuffer(E.READ_FRAMEBUFFER,Fs),Me.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ci);for(let Ke=0;Ke<Je;Ke++)Oe?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ze.__webglTexture,K,ot+Ke):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ze.__webglTexture,K),Ye?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,rt.__webglTexture,Le,j+Ke):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,rt.__webglTexture,Le),K!==0?E.blitFramebuffer(dt,pt,He,tt,Et,D,He,tt,E.COLOR_BUFFER_BIT,E.NEAREST):Ye?E.copyTexSubImage3D(Ue,Le,Et,D,j+Ke,dt,pt,He,tt):E.copyTexSubImage2D(Ue,Le,Et,D,dt,pt,He,tt);Me.bindFramebuffer(E.READ_FRAMEBUFFER,null),Me.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Ye?S.isDataTexture||S.isData3DTexture?E.texSubImage3D(Ue,Le,Et,D,j,He,tt,Je,ue,he,J.data):Y.isCompressedArrayTexture?E.compressedTexSubImage3D(Ue,Le,Et,D,j,He,tt,Je,ue,J.data):E.texSubImage3D(Ue,Le,Et,D,j,He,tt,Je,ue,he,J):S.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Le,Et,D,He,tt,ue,he,J.data):S.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Le,Et,D,J.width,J.height,ue,J.data):E.texSubImage2D(E.TEXTURE_2D,Le,Et,D,He,tt,ue,he,J);E.pixelStorei(E.UNPACK_ROW_LENGTH,ge),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Xe),E.pixelStorei(E.UNPACK_SKIP_PIXELS,je),E.pixelStorei(E.UNPACK_SKIP_ROWS,et),E.pixelStorei(E.UNPACK_SKIP_IMAGES,st),Le===0&&Y.generateMipmaps&&E.generateMipmap(Ue),Me.unbindTexture()},this.initRenderTarget=function(S){Ie.get(S).__webglFramebuffer===void 0&&Ge.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ge.setTextureCube(S,0):S.isData3DTexture?Ge.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ge.setTexture2DArray(S,0):Ge.setTexture2D(S,0),Me.unbindTexture()},this.resetState=function(){w=0,C=0,O=null,Me.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var Jf={type:"change"},Yh={type:"start"},Qf={type:"end"},rl=new ii,$f=new In,Fy=Math.cos(70*Zo.DEG2RAD),pn=new L,Zn=2*Math.PI,Xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qh=1e-6,ol=class extends ko{constructor(e,t=null){super(e,t),this.state=Xt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Rs.ROTATE,MIDDLE:Rs.DOLLY,RIGHT:Rs.PAN},this.touches={ONE:Ei.ROTATE,TWO:Ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new rn,this._lastTargetPosition=new L,this._quat=new rn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qr,this._sphericalDelta=new qr,this._scale=1,this._panOffset=new L,this._rotateStart=new nt,this._rotateEnd=new nt,this._rotateDelta=new nt,this._panStart=new nt,this._panEnd=new nt,this._panDelta=new nt,this._dollyStart=new nt,this._dollyEnd=new nt,this._dollyDelta=new nt,this._dollyDirection=new L,this._mouse=new nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=By.bind(this),this._onPointerDown=Oy.bind(this),this._onPointerUp=zy.bind(this),this._onContextMenu=qy.bind(this),this._onMouseWheel=Vy.bind(this),this._onKeyDown=Gy.bind(this),this._onTouchStart=Wy.bind(this),this._onTouchMove=Xy.bind(this),this._onMouseDown=ky.bind(this),this._onMouseMove=Hy.bind(this),this._interceptControlDown=Yy.bind(this),this._interceptControlUp=Zy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jf),this.update(),this.state=Xt.NONE}update(e=null){let t=this.object.position;pn.copy(t).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===Xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Zn:n>Math.PI&&(n-=Zn),s<-Math.PI?s+=Zn:s>Math.PI&&(s-=Zn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),t.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=pn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(rl.origin.copy(this.object.position),rl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rl.direction))<Fy?this.object.lookAt(this.target):($f.setFromNormalAndCoplanarPoint(this.object.up,this.target),rl.intersectPlane($f,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qh||this._lastTargetPosition.distanceToSquared(this.target)>qh?(this.dispatchEvent(Jf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zn/60*this.autoRotateSpeed*e:Zn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){pn.setFromMatrixColumn(t,0),pn.multiplyScalar(-e),this._panOffset.add(pn)}_panUp(e,t){this.screenSpacePanning===!0?pn.setFromMatrixColumn(t,1):(pn.setFromMatrixColumn(t,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(e),this._panOffset.add(pn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;pn.copy(s).sub(this.target);let r=pn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new nt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Oy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function By(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function zy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qf),this.state=Xt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ky(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Xt.DOLLY;break;case Rs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xt.ROTATE}break;case Rs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xt.PAN}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(Yh)}function Hy(i){switch(this.state){case Xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Vy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Xt.NONE||(i.preventDefault(),this.dispatchEvent(Yh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Qf))}function Gy(i){this.enabled!==!1&&this._handleKeyDown(i)}function Wy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ei.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Xt.TOUCH_ROTATE;break;case Ei.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Xt.TOUCH_PAN;break;default:this.state=Xt.NONE}break;case 2:switch(this.touches.TWO){case Ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Xt.TOUCH_DOLLY_PAN;break;case Ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Xt.TOUCH_DOLLY_ROTATE;break;default:this.state=Xt.NONE}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(Yh)}function Xy(i){switch(this._trackPointer(i),this.state){case Xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Xt.NONE}}function qy(i){this.enabled!==!1&&i.preventDefault()}function Yy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Kn=Math.round(140)+1;var ep=14,no=14,Zh=-8.5,nn=Math.PI*2,np=i=>Math.max(0,Math.min(1,i)),Kh=(i,e,t)=>i+(e-i)*t,Mn=(i,e,t)=>{let n=np((t-i)/(e-i));return n*n*(3-2*n)},Cs=(i,e,t,n,s,r)=>Math.exp(-(((i-t)/s)**2+((e-n)/r)**2)),ip=i=>2.8+.3*Math.cos(nn*i/28);function io(i){return-1.16-1.52*Math.cos((i-.48)*.43)+.43*Math.sin(i*.83+.4)+.15*Math.sin(i*1.64)+Mn(9,14,Math.abs(i))*(i<0?2.5:1.72)*Math.exp(-(((Math.abs(i)-12.8)/2.6)**2))-ip(i)}function Ln(i,e){let t=i-io(e),n=-t;if(t>=0){let u=-3.42*(1-Math.exp(-t*.117))-.26*Mn(3,11,t),h=.6*Cs(i,e,6,-4.8,3.35,2.1)+.28*Cs(i,e,7.3,7.2,2.35,2.1),d=.07*Math.sin(.88*i+.27*e)*Math.sin(.65*e+.22*i)+.035*Math.sin(2.4*e+.82*i),f=Mn(9,10.8,Math.abs(e)),g=Mn(12,14,i),x=.54*Cs(i,e,10.6,-10.2,2.8,1.5)+.42*Cs(i,e,11.1,9.8,3,1.8);return 0+u+Mn(0,3.5,t)*(h+d+f*(x+.32*Math.sin(e*.65)*Math.sin(i*.51))-g*.11*Math.sin(e*.44))}let s=1.06*Mn(3.6,8.9,n),r=.16*n+(.42*Math.sin(e*.38-.5)+.16*Math.sin(i*.91+e*.37))*Mn(2.8,8,n),o=1.45*Cs(i,e,-7.8,-6,3.45,2.6)+.6*Cs(i,e,-8.2,6.1,2.8,2.4),a=Mn(9,11,Math.abs(e)),l=Mn(12,14,-i),c=.63*Cs(i,e,-8.3,-10.5,3.6,2.5)+.48*Cs(i,e,-8.8,10.9,2.7,2.4)+.28*Math.sin(.43*e-.81)*Math.cos(.66*i);return 0+s+r+Mn(.6,4.4,n)*o+Mn(.45,3.2,n)*(.035*Math.sin(1.72*i+e*.46)+.04*Math.sin(i*.64-e*1.3))+Mn(2.5,6.5,n)*(a*c-l*.3)}var jh=[[5.6,-4.15,1.52,.77],[7.3,-4.15,1.5,.78],[1.95,6.65,1.3,.56],[6.8,5.85,.91,.47],[10.6,-10.2,1.7,.95],[11.1,9.8,1.55,.75],[2.9,-11.65,1,.54],[3.6,11.35,1.25,.52]],Ut=i=>new $e(i);function tp(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var rr=class{constructor(){this.p=[],this.col=[]}tri(e,t,n,s,r=s,o=s){this.p.push(...e,...t,...n),this.col.push(s.r,s.g,s.b,r.r,r.g,r.b,o.r,o.g,o.b)}quad(e,t,n,s,r){this.tri(e,t,n,r),this.tri(e,n,s,r)}geom(){let e=new Nt;return e.setAttribute("position",new Dt(this.p,3)),e.setAttribute("color",new Dt(this.col,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function jo(i,e,t,n,s=!1){if(!i.p.length)return null;let r=new Ft(i.geom(),e);return r.name=t,r.receiveShadow=!0,r.castShadow=s,n.add(r),r}var gt=(i,e,t)=>Kh(e,t,i()),Ai=(i,e,t)=>i.clone().lerp(e,np(t));function sp(i){let e=new en;e.name="Tidal notch \xB7 earth / reef / palms",i.add(e);let t=tp(1828317),n=new vn({vertexColors:!0,roughness:.88,metalness:0,side:un}),s=new vn({vertexColors:!0,roughness:.94}),r=new Ni(new Uint8Array([98,98,98,255]),1,1);r.needsUpdate=!0;let o=null,a=!0,l={value:r};typeof document<"u"&&new Zs().load("./assets/shore-sand-03.webp",D=>{if(!a){D.dispose();return}D.wrapS=D.wrapT=Di,D.anisotropy=4,D.colorSpace=wi,D.needsUpdate=!0,o=D,l.value=D},void 0,()=>{}),s.onBeforeCompile=D=>{D.uniforms.uShoreSand=l,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vShoreGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShoreGround = position;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vShoreGround;
      uniform sampler2D uShoreSand;
      float shoreHash(vec2 p){ vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z); }
      float shoreNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(shoreHash(i),shoreHash(i+vec2(1,0)),f.x),mix(shoreHash(i+vec2(0,1)),shoreHash(i+1.),f.x),f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=vShoreGround.xz; float fy=vShoreGround.y;
      float px=max(length(dFdx(p)),length(dFdy(p)));
      float grain=(shoreNoise(p*43.)-.5)*(1.-smoothstep(.008,.045,px));
      float swash=sin(p.x*12.+p.y*2.1+1.55*shoreNoise(p*.73)+.42*sin(p.y*1.6));
      float mask=(1.-smoothstep(.52,1.34,fy))*(1.-smoothstep(.09,.24,px));
      float sediment=texture2D(uShoreSand,p*.38).r-.3831;
      diffuseColor.rgb*=1.+sediment*(.25+.86*(1.-smoothstep(.8,2.2,fy)))+.115*grain+.029*swash*mask+.032*(shoreNoise(p*3.)-.5);
    `)},s.customProgramCacheKey=()=>"shoregrain-v3";let c=Ut(15387796),u=Ut(12033138),h=Ut(9868410),d=Ut(14143919),f=Ut(9218656),g=Ut(6785366);function x(D,j){let J=io(j)-D;return Mn(4.65,7.1,J+.45*Math.sin(j*.88)+.38*Math.sin(j*.39+D*1.4))}let m=Kn-1,p=Kn-1,M=[],T=[],v=[];for(let D=0;D<=p;D++){let j=-14+D*.2;for(let J=0;J<=m;J++){let ue=-14+J*.2,he=Ln(ue,j),Ue=x(ue,j);M.push(ue,he,j);let ge=.5+.26*Math.sin(ue*.88+j*.4)+.18*Math.sin(j*1.3-ue*.31),Xe=Ai(u,c,Mn(.02,.53,he+.05*Math.sin(j*1.46)));if(he<0&&Xe.lerp(Ai(h,d,.4+ge*.6),Mn(0,1.85,-he)),Xe.lerp(Ai(g,f,ge),Ue).multiplyScalar(.96+.055*ge),T.push(Xe.r,Xe.g,Xe.b),J<m&&D<p){let je=D*(m+1)+J,et=je+1,st=je+m+1,Oe=st+1;v.push(je,st,et,et,st,Oe)}}}let A=new Nt;A.setAttribute("position",new Dt(M,3)),A.setAttribute("color",new Dt(T,3)),A.setIndex(v),A.computeVertexNormals(),A.computeBoundingSphere();let w=new Ft(A,s);w.castShadow=!0,w.receiveShadow=!0,w.name="Continuous beach, grass dune and bathymetry",e.add(w);let C=new vn({roughness:.98,metalness:0,side:Pn}),O=["#77776b","#8e8676","#ab9277","#857f70","#bbaa8a","#c8b38c","#7e7152","#a98d65"].map(Ut);C.onBeforeCompile=D=>{D.uniforms.uGeoColors={value:O},D.uniforms.uCutSand=l,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
      attribute vec2 cutProfile;varying vec3 vGeoP;varying vec2 vCutProfile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vGeoP=position;vCutProfile=cutProfile;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
      uniform vec3 uGeoColors[8];uniform sampler2D uCutSand;
      varying vec3 vGeoP;varying vec2 vCutProfile;
      float geoHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+32.97);return fract((p.x+p.y)*p.z);}
      float geoNoise(vec3 p){
        vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(mix(geoHash(i),geoHash(i+vec3(1,0,0)),f.x),mix(geoHash(i+vec3(0,1,0)),geoHash(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(geoHash(i+vec3(0,0,1)),geoHash(i+vec3(1,0,1)),f.x),mix(geoHash(i+vec3(0,1,1)),geoHash(i+vec3(1,1,1)),f.x),f.y),f.z);
      }
      float geoAA(float f,float center,float w){return smoothstep(center-w,center+w,f);}
      // Cross-bedding confined to the weathered sandy layer. It is a succession
      // of individual lenticular beds bounded by erosional, inclining contacts.
      float geoLamina(vec3 p,float h,float n,float aa){
        float phase=h*14.5+p.x*1.1+.61*sin(p.z*.7)+n*3.2;
        float v=abs(sin(phase));
        return (1.-smoothstep(.12,.37+aa*8.,v))*(.35+.65*geoNoise(vec3(p.x*.6,h*.8,p.z*.6)));
      }
    `).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 p=vGeoP;
      float footprint=max(length(dFdx(p)),length(dFdy(p)));
      float aa=clamp(footprint*1.05,.015,.125);
      float n=geoNoise(p*.32),fine=geoNoise(p*7.2);
      float warped=p.y-(.115*p.x-.065*p.z+.55*sin(p.x*.23+p.z*.19)+.30*sin(p.z*.55-.35)+.38*(n-.5));
      float h1=warped+ .54*sin(p.x*.31-p.z*.29)+.23*sin(p.z*.97);
      float h2=warped+ .42*cos(p.x*.47+p.z*.30)+.25*sin(p.z*.43-p.x*.60);
      float h3=warped+ .31*sin(p.x*.72-p.z*.43)+.27*(n-.5);
      float h4=warped+ .60*sin(p.z*.34+.6)+.22*cos(p.x*.51);
      // Broad contacts and a changing grain, not evenly spaced coloured bands.
      float f1=geoAA(h1,-6.4,aa*1.2), f2=geoAA(h2,-4.6,aa);
      float f3=geoAA(h3,-3.25,aa), f4=geoAA(h4,-1.65,aa*1.25), f5=geoAA(warped,.5+.35*sin(p.x*.51+p.z*.33),aa);
      vec3 mineral=mix(uGeoColors[0],uGeoColors[1],f1);
      mineral=mix(mineral,uGeoColors[2],f2);
      mineral=mix(mineral,uGeoColors[3],f3);
      mineral=mix(mineral,uGeoColors[4],f4);
      mineral=mix(mineral,uGeoColors[5],f5*.75);
      float sandstone=f2*(1.-f3*.81);
      float silt=f3*(1.-f4*.83);
      float detailAA=1.-smoothstep(.035,.14,footprint);
      float deepLine=sin(warped*6.8+.69*sin(p.x*1.15)+.6*sin(p.z*.83)+n*2.);
      float lamina=geoLamina(p,h2,n,aa)*sandstone;
      mineral*=1.+.115*(n-.5)+.21*(fine-.5)*detailAA-.13*lamina+.035*deepLine*silt*detailAA;
      // Intertonguing and a local conglomerate lens in a buried channel.
      vec2 lensPos=vec2((p.x+3.2+.9*sin(p.z*.23))/5.5,(p.y+3.9+.095*p.x+.38*sin(p.z*.25))/.73);
      float basin=exp(-dot(lensPos,lensPos));
      float coarse=geoNoise(vec3(p.x*4.,p.y*6.,p.z*4.));
      float pebble=smoothstep(.53,.71,coarse);
      float lens=basin*smoothstep(.29,.63,geoNoise(p*.5+17.));
      mineral=mix(mineral,mix(uGeoColors[1]*.85,uGeoColors[4]*1.04,pebble),lens*.68*detailAA);
      // An irregular skin of young dune sand, beach sand and organic soil
      // belongs to the current terrain. Height field provides the exact rim.
      float below=max(0.,vCutProfile.x-p.y);
      float greenery=vCutProfile.y;
      float skin=.22+.25*greenery+.13*geoNoise(p*.64)+.15*smoothstep(-.6,1.8,vCutProfile.x);
      float topSoil=(1.-smoothstep(skin-.075,skin+.095,below));
      float moist=(1.-smoothstep(-.25,.75,vCutProfile.x))*(1.-greenery);
      vec3 top=mix(uGeoColors[5],uGeoColors[7],moist*.57);
      top=mix(top,uGeoColors[6],greenery*.87);
      float textureDetail=texture2D(uCutSand,(p.xz+vec2(p.y*.57,p.y*.82))*.38).r-.3831;
      mineral=mix(mineral,top,topSoil);
      mineral*=1.+textureDetail*.55+(fine-.5)*topSoil*.18*detailAA;
      diffuseColor.rgb*=mineral;
    `)},C.customProgramCacheKey=()=>"coast-geology-v4";let b=[],y=[],I=[];function N(D,j,J){let ue=b.length/3;return b.push(D,j,J),y.push(Ln(D,J),x(D,J)),ue}let W=[];for(let D=0;D<m;D++)W.push(D);for(let D=0;D<p;D++)W.push(D*(m+1)+m);for(let D=m;D>0;D--)W.push(p*(m+1)+D);for(let D=p;D>0;D--)W.push(D*(m+1));for(let D=0;D<W.length;D++){let j=W[D]*3,J=M[j],ue=M[j+2];N(J,Zh,ue),N(J,M[j+1],ue)}let X=N(0,Zh,0);for(let D=0;D<W.length;D++){let j=(D+1)%W.length,J=D*2,ue=j*2;I.push(J,J+1,ue,ue,J+1,ue+1,X,J,ue)}let U=new Nt;U.setAttribute("position",new Dt(b,3)),U.setAttribute("cutProfile",new Dt(y,2)),U.setIndex(I);let V=U.toNonIndexed();U.dispose(),V.computeVertexNormals(),V.computeBoundingSphere();let re=new Ft(V,C);re.name="Continuous lithology \xB7 inclined sandstone, silt and weathered soil",re.castShadow=!0,re.receiveShadow=!0,e.add(re);let $=new rr,xe=[],Ee=[["#68665c","#aaa48c"],["#73756a","#b2aaa0"],["#646c66","#aca993"],["#8c7967","#c1ae91"],["#797b70","#bbaf91"]].map(D=>D.map(Ut));function be(D,j,J,ue,he,Ue,ge,Xe=0){let je=$.p.length/9,et=Ln(D,j)-.08*he-Xe,st=7+Math.floor(t()*4),Oe=t()*nn,Ye=Array.from({length:st},()=>gt(t,.82,1.15)),ze=Array.from({length:st},()=>gt(t,-.16,.16)),rt=Array.from({length:st},()=>gt(t,.78,1.19)),Ke=Math.cos(Ue),At=Math.sin(Ue),It=Ee[ge%Ee.length],Zt=Ut("#677872"),mt=gt(t,-.2,.2),Gt=gt(t,-.08,.08),zt=[[.76,-.14],[1,.13],[.91,.57],[.58,.86],[.29,.98]].map(([xt,cn],ms)=>Ye.map((di,fi)=>{let ji=Oe+(fi+ze[fi])/st*nn,pi=J*(Math.cos(ji)*xt*di+cn*mt),gr=ue*(Math.sin(ji)*xt*di+cn*Gt);return[D+Ke*pi-At*gr,et+he*(cn*rt[fi]+.052*Math.sin(ji*2)),j+At*pi+Ke*gr]}));for(let xt=0;xt<4;xt++)for(let cn=0;cn<st;cn++){let ms=(cn+1)%st,di=.2+xt*.15+.09*Math.cos(cn*2.9+xt*.41)+gt(t,-.07,.07),fi=Ai(It[0],It[1],di);et+he*xt/4<.09&&fi.lerp(Zt,.33),$.quad(zt[xt][cn],zt[xt+1][cn],zt[xt+1][ms],zt[xt][ms],fi)}let Nn=[D+J*mt*.9,et+he*1.03,j+ue*Gt*.9];for(let xt=0;xt<st;xt++)$.tri(zt[4][xt],Nn,zt[4][(xt+1)%st],Ai(It[0],It[1],.73+t()*.12));xe.push({first:je,end:$.p.length/9,last:-1/0})}function qe(D){return D.map(j=>[j[0]-ip(j[1]),...j.slice(1)])}let ke=qe([[-5.75,-5,1.72,1.18,1.82,-.39,1],[-3.92,-6.35,1.14,.95,1.12,.22,0],[-4.3,-4.82,.98,.8,.84,-.54,2],[-4.85,5.65,1.38,.94,1.21,.31,3],[-3.72,5.85,.94,.71,.7,-.3,0],[-5.57,6.69,.76,.55,.57,.42,1]]),it=[[1.35,6.45,.96,.73,.49,.22,0],[2.63,6.81,.69,.44,.38,-.25,1],[5.6,-4.15,1.15,.92,.78,.35,2],[6.8,-4.51,.74,.55,.62,.15,2],[7.72,-4.02,.6,.52,.42,-.24,0],[6.83,5.85,.69,.45,.37,.16,2],[2.9,-11.65,.72,.55,.49,.48,0],[10.6,-10.2,1.35,1.02,.8,.42,2],[11.4,-10.4,.69,.62,.52,-.27,1],[3.6,11.35,1.05,.79,.44,-.13,3],[11.1,9.8,1.17,.92,.66,.32,2],[11.9,9.5,.67,.61,.49,-.26,0]],Ne=qe([[-6.25,-10.8,1.1,.91,1.03,.34,1],[-4.7,-10.72,.81,.66,.61,.46,0],[-7.65,11.65,.79,.63,.61,-.56,1],[-4.95,11.35,.68,.57,.43,.38,3]]);for(let D of[...ke,...Ne,...it])be(...D);function G(D,j,J,ue,he,Ue){for(let ge=0;ge<j;ge++){let Xe=D[Math.floor(t()*D.length)],je=t()*nn,et=gt(t,.9,1.67),st=Xe[0]+Math.cos(je)*et*Xe[2],Oe=Xe[1]+Math.sin(je)*et*Xe[3],Ye=gt(t,J,ue),ze=Ln(st,Oe);Math.abs(st)>ep-.75||Math.abs(Oe)>no-.75||ze<he||ze>Ue||be(st,Oe,Ye*1.1,Ye*.8,Ye*gt(t,.4,.75),je,ge%5)}}G([...ke,...Ne],37,.065,.22,.08,5),G(it,77,.065,.24,-5,-.47);for(let D=0;D<98;D++){let j=gt(t,-no+.45,no-.45),J=io(j)-gt(t,.64,2.15)-.16*Math.sin(j*1.6),ue=gt(t,.025,.091);.5+.5*Math.sin(j*1.44)<.2&&t()<.8||be(J,j,ue*1.3,ue*.74,ue*gt(t,.25,.51),t()*nn,D%5)}let ne=n.clone(),_e={value:new nt(-1,0)};ne.onBeforeCompile=D=>{D.uniforms.uWeatheredDetail=l,D.uniforms.uStoneTap=_e,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
attribute float stoneId;varying vec3 vStoneP;varying float vStoneId;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP=position;vStoneId=stoneId;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uWeatheredDetail;uniform vec2 uStoneTap;varying vec3 vStoneP;varying float vStoneId;`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 p=vStoneP,w=abs(normalize(cross(dFdx(p),dFdy(p))));w=max(w,vec3(.0001));w/=w.x+w.y+w.z;
      float grain=dot(vec3(texture2D(uWeatheredDetail,p.yz*.88).r,texture2D(uWeatheredDetail,p.xz*.88).r,texture2D(uWeatheredDetail,p.xy*.88).r),w)-.3831;
      diffuseColor.rgb*=1.+.72*grain+.035*sin(p.x*5.2+p.y*8.5+p.z*1.54)*grain;
      // A readable, quick warm highlight affects only the tapped stone. No
      // geometry displacement, no collision, depth or shadow silhouette change.
      float tapped=(1.-step(.35,abs(vStoneId-uStoneTap.x)))*uStoneTap.y;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.6+vec3(.080,.050,.025),tapped);
    `)},ne.customProgramCacheKey=()=>"coast-realstone-tap-v2";let Ce=jo($,ne,"Weathered reef and sandstone ledges",e,!0),Ae=new Float32Array(Ce.geometry.attributes.position.count);for(let D=0;D<xe.length;D++)Ae.fill(D,xe[D].first*3,xe[D].end*3);Ce.geometry.setAttribute("stoneId",new bt(Ae,1));let z=new rr,fe=new rr,E=["#728747","#87954d","#9ba353","#668258","#81a26a","#b4a263"].map(Ut),ye=["#4f8471","#66917c","#568877","#79957b"].map(Ut),De=["#416f5c","#518668","#6c9766","#6e9e71","#849f69","#548869"].map(Ut);function Te(D,j,J,ue,he,Ue=!1){let ge=Ln(D,j)-.014,Xe=3+Math.floor(t()*6),je=he?ye:E;for(let et=0;et<Xe;et++){let st=nn*(et+t()*.6)/Xe,Oe=Math.cos(st),Ye=Math.sin(st),ze=ue*gt(t,.13,.4),rt=gt(t,0,ue*.29),Ke=D+Oe*rt,At=j+Ye*rt,It=J*gt(t,.48,1.16),Zt=ue*gt(t,.69,1.65),mt=[Ke-Ye*ze,ge,At+Oe*ze],Gt=[Ke+Ye*ze,ge,At-Oe*ze],Wt=[Ke+Oe*Zt*.28,ge+It*.61,At+Ye*Zt*.28],zt=[Ke+Oe*Zt*(Ue?.65:1),ge+It,At+Ye*Zt],Nn=je[Math.floor(t()*je.length)],xt=Nn.clone().multiplyScalar(.75);z.tri(mt,Wt,zt,Nn),z.tri(Gt,zt,Wt,xt),z.tri(mt,Gt,Wt,xt)}}for(let D=0;D<1320;D++){let j=gt(t,-14+.42,-3.1),J=gt(t,-14+.42,14-.42),ue=x(j,J);if(ue<.12||t()>ue*(.4+.27*Math.cos(j*.69-J*.81)))continue;let he=.79+.22*Math.sin(j*.43+J*.26);Te(j,J,gt(t,.16,.38)*he,gt(t,.08,.2),!1)}for(let D=0;D<54;D++){let j=gt(t,-no+.46,no-.46),J=io(j)-gt(t,4.3,6.55);J<-14+.5||Te(J,j,gt(t,.18,.43),gt(t,.1,.22),!1,!0)}for(let D=0;D<145;D++){let j=[[7,-4.4],[7,5.3],[10.6,-10.2],[10.9,10],[.3,-8.8],[-.4,8.4]][Math.floor(t()*6)],J=j[0]+gt(t,-1.95,1.95),ue=j[1]+gt(t,-1.65,1.65);Math.abs(J)>ep-.56||Math.abs(ue)>no-.56||Ln(J,ue)>-.42||Te(J,ue,gt(t,.15,.46),gt(t,.09,.21),!0)}let Me=["#5f8759","#75985d","#8d9c56","#567754","#a0a66a"].map(Ut);function Fe(D,j,J){let ue=Ln(D,j)-.02,he=7+Math.floor(t()*6);for(let Ue=0;Ue<he;Ue++){let ge=Ue/he*nn+t()*.4,Xe=gt(t,.32,.59)*J,je=Math.cos(ge),et=Math.sin(ge),st=[D+je*Xe*.11,ue+J*.11,j+et*Xe*.11],Oe=[D+je*Xe*.85,ue+J*gt(t,.33,.56),j+et*Xe*.85],Ye=[D+je*Xe*1.25,ue+J*gt(t,.58,.84),j+et*Xe*1.25];z.tri(st,[Oe[0]-et*.024*J,Oe[1],Oe[2]+je*.024*J],Ye,Ut("#887654"));for(let ze=0;ze<4;ze++){let rt=.18+.19*ze,Ke=st.map((fi,ji)=>Kh(fi,Ye[ji],rt)),At=Ke[0],It=Ke[2],Zt=ge+(ze%2?1:-1)*gt(t,.65,1.45),mt=Math.cos(Zt),Gt=Math.sin(Zt),Wt=gt(t,.12,.21)*J,zt=gt(t,.24,.39)*J,Nn=[At+mt*zt,Ke[1]+zt*.29,It+Gt*zt],xt=[At+mt*zt*.47,Ke[1]+zt*.27,It+Gt*zt*.47],cn=[xt[0]-Gt*Wt,xt[1]-.035*J,xt[2]+mt*Wt],ms=[xt[0]+Gt*Wt,xt[1]-.038*J,xt[2]-mt*Wt],di=Me[(Ue+ze)%Me.length];z.tri(Ke,cn,xt,di),z.tri(cn,Nn,xt,di),z.tri(Ke,xt,ms,di.clone().multiplyScalar(.82)),z.tri(ms,xt,Nn,di.clone().multiplyScalar(.82))}}}[[-11.35,-8.55,.68],[-11.2,8.9,.72],[-9.85,11.1,.61],[-11.75,3.8,.67]].forEach(D=>Fe(...D));let Ie=tp(290173),Ge=[];function Ze(D,j,J,ue){let he=z.p.length/9;ue();let Ue=z.p.length/9;Ue>he&&Ge.push({kind:D,x:j,z:J,first:he,end:Ue})}let Qe=(D,j,J)=>[D,Ln(D,j)+J,j],R=Ut("#e7cea8"),_=Ut("#ad794c"),q=Ut("#d6a192");function F(D,j,J,ue,he){Ze("scallop",D,j,()=>{let Ue=Math.cos(ue),ge=Math.sin(ue),Xe=he%2?q:R,je=32,et=5,st=(Oe,Ye)=>{let ze=Oe/et,rt=Kh(-1.09,1.09,Ye/je),Ke=.5+.5*Math.cos(Ye/je*nn*10),At=J*ze*(1+.036*Ke*ze),It=At*Math.cos(rt)-.42*J,Zt=At*Math.sin(rt)*.77,mt=D+Ue*It-ge*Zt,Gt=j+ge*It+Ue*Zt,Wt=.027+.12*J*Math.sin(ze*Math.PI*.9)*(.75+.36*Math.cos(rt))+.015*J*Ke;return Qe(mt,Gt,Wt)};for(let Oe=0;Oe<et;Oe++)for(let Ye=0;Ye<je;Ye++){let ze=st(Oe,Ye),rt=st(Oe+1,Ye),Ke=st(Oe+1,Ye+1),At=st(Oe,Ye+1),It=.5+.5*Math.cos((Ye+.48)/je*nn*10),Zt=Ai(_,Xe,(.4+.57*It)*(.78+.21*Oe/et)).multiplyScalar(.95+.07*Ie());z.tri(ze,Ke,rt,Zt),Oe&&z.tri(ze,At,Ke,Zt)}})}let H=[[-11.9,-1.02,.2,.78,0],[-11.43,-1.48,.145,-.63,1],[-12.22,-.83,.118,1.9,0],[-4.65,-1.23,.19,-.21,1],[-4.26,-.84,.14,.55,0],[5.15,-.92,.19,1.12,0],[5.68,-.91,.125,-1.04,1],[12.35,-1.44,.21,.22,1],[12.78,-1.02,.142,-.91,0],[12.1,-1.15,.11,2.4,0]];for(let[D,j,J,ue,he]of H)F(io(D)+j,D,J,ue,he);function k(D,j,J,ue,he){Ze("sea-star",D,j,()=>{let ge=Qe(D,j,.047),Xe=Ut(he?13007458:10311230),je=Ut(he?15052421:14258786),et=Ut(15780245),st=(Oe,Ye)=>{let ze=Oe/50*nn+ue,rt=Math.pow(.5+.5*Math.cos(Oe/50*nn*5),2.35),Ke=J*Ye*(.38+.62*rt),At=D+Math.cos(ze)*Ke,It=j+Math.sin(ze)*Ke,Zt=.007*Math.sin(Oe*1.57)*rt;return Qe(At,It,(Ye===1?.009:.039+.007*rt)+Zt)};for(let Oe=0;Oe<50;Oe++){let Ye=st(Oe,.55),ze=st(Oe+1,.55),rt=st(Oe,1),Ke=st(Oe+1,1);z.tri(ge,ze,Ye,je,et,je),z.tri(Ye,ze,rt,je,je,Xe),z.tri(rt,ze,Ke,Xe,je,Xe)}})}k(-1.23,-8.21,.218,.7,0),k(-1.72,6.34,.194,.37,1);let le=[Ut("#916250"),Ut("#937c58")],ie=[Ut("#e2a897"),Ut("#e7d0a0")],ve=[Ut("#c17f6d"),Ut("#bc976d")];function Re(D,j,J){let he=[],Ue=D.map(ge=>new L(...ge));for(let ge=0;ge<Ue.length;ge++){let Xe=Ue[ge],je=Ue[Math.min(Ue.length-1,ge+1)].clone().sub(Ue[Math.max(0,ge-1)]).normalize(),et=new L(Math.abs(je.y)<.85?0:1,Math.abs(je.y)<.85?1:0,0).cross(je).normalize(),st=new L().crossVectors(je,et),Oe=j[ge],Ye=[];for(let ze=0;ze<7;ze++){let rt=ze/7*nn,Ke=Oe*(.94+.11*Ie());Ye.push(Xe.clone().addScaledVector(et,Math.cos(rt)*Ke).addScaledVector(st,Math.sin(rt)*Ke).toArray())}he.push(Ye)}for(let ge=0;ge<he.length-1;ge++)for(let Xe=0;Xe<7;Xe++){let je=(Xe+1)%7,et=ge/(he.length-1),st=et<.52?Ai(le[J],ve[J],et/.52):Ai(ve[J],ie[J],(et-.52)/.48);st.multiplyScalar(.95+.13*Ie()),z.quad(he[ge][Xe],he[ge+1][Xe],he[ge+1][je],he[ge][je],st)}for(let ge=0;ge<7;ge++)z.tri(he.at(-1)[ge],Ue.at(-1).toArray(),he.at(-1)[(ge+1)%7],ie[J])}function pe(D,j,J,ue,he){Ze("branch-coral",D,j,()=>{let Ue=Ln(D,j)-.018,ge=(Ye,ze,rt)=>[D+Math.cos(Ye)*ze*J,Ue+rt*J,j+Math.sin(Ye)*ze*J],Xe=ge(ue,.02,0),je=ge(ue,.08,.28),et=ge(ue,.11,.51),st=ge(ue,.18,.72);Re([Xe,je,et,st],[.145*J,.121*J,.095*J,.056*J],he);let Oe=5;for(let Ye=0;Ye<Oe;Ye++){let ze=ue+Ye/Oe*nn+.27*Ie(),rt=.39+.29*Ie(),Ke=.71+.25*Ie(),At=Ye%2?je:et,It=ge(ze,rt*.42,.53),Zt=ge(ze,rt*.77,Ke*.83),mt=ge(ze+.13,rt,Ke);if(Re([At,It,Zt,mt],[.087*J,.067*J,.052*J,.032*J],he),Ye!==Oe-1){let Gt=ze+(Ye%2?1:-1)*.67,Wt=ge(Gt,rt*.95,Ke*.95),zt=ge(Gt,rt*1.13,Math.min(1,Ke+.12));Re([It,Wt,zt],[.065*J,.041*J,.024*J],he)}}})}let B=Ut("#98785d"),Z=Ut("#e1ba9b"),ee=Ut("#ca998a");function oe(D,j,J,ue){Ze("plate-coral",D,j,()=>{let he=Ln(D,j)-.014;for(let Ue=0;Ue<2;Ue++){let ge=J*(Ue===0?1:.7),Xe=Ue===0?0:Math.cos(ue)*J*.28,je=Ue===0?0:Math.sin(ue)*J*.28,et=J*(Ue===0?.38:.79),st=22,Oe=(ze,rt)=>{let Ke=rt/st*nn+ue,At=.94+.08*Math.sin(Ke*4+Ue)+.045*Math.sin(Ke*8+ue),It=D+Xe+Math.cos(Ke)*ge*ze*At,Zt=j+je+Math.sin(Ke)*ge*ze*At,mt=he+et+ge*(.22*Math.pow(ze,2)+.07*Math.sin(Ke*5+ue)*ze*ze);return[It,mt,Zt]},Ye=[D+Xe,he+et+J*.025,j+je];Re([[D+Xe,he,j+je],Ye],[J*.15,J*.1],1);for(let ze=0;ze<st;ze++){let rt=Oe(.37,ze),Ke=Oe(.37,ze+1),At=Oe(.82,ze),It=Oe(.82,ze+1),Zt=Oe(1,ze),mt=Oe(1,ze+1),Gt=Ai(B,ee,.48+.33*Math.sin((ze+.3)*nn/st*3+ue));z.tri(Ye,Ke,rt,Gt),z.quad(rt,Ke,It,At,Gt),z.tri(At,It,mt,ee,ee,Z),z.tri(At,mt,Zt,ee,Z,Z)}}})}pe(-.33,-8.49,.42,.69,0),oe(.33,-8.91,.29,1.17),pe(.8,-8.37,.3,2.1,1),oe(.42,8.51,.31,2.35),pe(1.08,8.71,.34,1.24,0),pe(.06,7.93,.27,.29,1);let we=jo(z,n,"Dune marram, sea-grapes, salt grass and eelgrass",e,!0),P=[];function Q(D,j,J,ue,he,Ue){let ge=fe.p.length/9,Xe=Ln(D,j)-.04,je=26,et=9,st=t()*nn,Oe=mt=>[D+ue*mt*mt+.16*Math.sin(mt*3.1),Xe+J*mt,j+he*mt*mt],Ye=(mt,Gt)=>{let Wt=Gt/et*nn+st,zt=Oe(mt),Nn=(.135+.081*(1-mt)+.076*Math.pow(1-mt,9))*(.97+.04*Math.sin(Gt*2+1));return[zt[0]+Nn*Math.cos(Wt),zt[1],zt[2]+Nn*Math.sin(Wt)]};for(let mt=0;mt<je;mt++){let Gt=mt/je,Wt=(mt+1)/je,zt=Gt+(Wt-Gt)*.82,Nn=Ai(Ut("#8e7259"),Ut("#a78c68"),.5+.35*Math.sin(mt*.61));for(let xt=0;xt<et;xt++){let cn=Nn.clone().multiplyScalar(1+.07*Math.sin(xt*2.13));fe.quad(Ye(Gt,xt),Ye(zt,xt),Ye(zt,xt+1),Ye(Gt,xt+1),cn),fe.quad(Ye(zt,xt),Ye(Wt,xt),Ye(Wt,xt+1),Ye(zt,xt+1),cn.clone().multiplyScalar(.8))}}let ze=Oe(1),rt=new en;rt.position.fromArray(ze),e.add(rt);let Ke=new rr,At=J/4.85,It=(mt,Gt,Wt)=>{let zt=mt/Gt*nn+Ue+(Wt?.29:0)+gt(t,-.08,.08),Nn=Math.cos(zt),xt=Math.sin(zt),cn=(Wt?gt(t,1.22,1.77):gt(t,1.86,2.52))*At,ms=(Wt?gt(t,.75,1.15):gt(t,.69,1))*At,di=(Wt?gt(t,.02,.36):gt(t,.37,.98))*At,fi=gt(t,-.27,.27)*At,ji=De[(mt+(Wt?1:0))%De.length],pi=(Un,gs=0,ua=0)=>[Nn*cn*Un-xt*(fi*Un*Un+gs),Math.sin(Un*Math.PI*.95)*ms-Un*Un*di+ua,xt*cn*Un+Nn*(fi*Un*Un+gs)],gr=Wt?15:20;for(let Un=0;Un<gr;Un++){let gs=Un/gr,ua=(Un+1)/gr,da=(.018+.019*(1-gs))*At;if(Ke.quad(pi(gs,-da),pi(ua,-da*.84),pi(ua,da*.84),pi(gs,da),Ai(ji,Ut("#bdac66"),.26)),Un===0)continue;let om=(.11+.36*Math.pow(Math.sin(gs*Math.PI),.75))*(Wt?.8:1)*At;for(let fa of[-1,1]){let pa=gs+gt(t,-.008,.01),ma=om*gt(t,.88,1.1),am=pa+.042,Vu=pi(pa-.01,fa*.016),Gu=pi(pa+.045,fa*.018),Ml=pi(am,fa*ma*.61,-ma*.065),Wu=pi(pa+.096,fa*ma,-ma*.43),Xu=ji.clone().multiplyScalar(gt(t,.97,1.07)),cm=ji.clone().multiplyScalar(.87);Ke.tri(Vu,Wu,Ml,Xu),Ke.tri(Gu,Ml,Wu,cm),Ke.tri(Vu,Ml,Gu,Xu)}}};for(let mt=0;mt<10;mt++)It(mt,10,!1);for(let mt=0;mt<6;mt++)It(mt,6,!0);let Zt=jo(Ke,n,"Folded palm fronds",rt,!0);P.push({can:rt,fronds:Zt,first:ge,end:fe.p.length/9,last:-1/0,phase:Ue,speed:gt(t,.64,.88)})}Q(-10.65,-4.65,4.25,.75,.28,.13),Q(-10.95,8.85,3.52,.52,-.38,1.29),Q(-11.15,-9.85,3,.42,.33,.77);let de=jo(fe,n,"Ringed palm trunks",e,!0),me=new rr,te=Ut("#f2e0bc"),se=Ut("#c96f50"),Pe={x:5.28,z:-8.5},We=.368,ut=.112,at=64,wt=12;function Bt(D,j){let J=D/at*nn,ue=j/wt*nn,he=We+ut*Math.cos(ue);return[he*Math.cos(J),ut*Math.sin(ue),he*Math.sin(J)]}for(let D=0;D<at;D++)for(let j=0;j<wt;j++){let J=Math.floor(D/8)%2,ue=(J?se:te).clone().multiplyScalar(.94+.06*Math.sin(j/wt*nn));me.quad(Bt(D,j),Bt(D,j+1),Bt(D+1,j+1),Bt(D+1,j),ue)}let an=jo(me,n,"Quiet striped floating swim ring",e,!1);an.userData.excludeFromRefraction=!0;function Sn(D){let j=an.visible;an.visible=!1;try{return D()}finally{an.visible=j}}let Qt=null,$n=new L(0,1,0),Se=new L,Be=new rn,ft=new rn,vt=(D,j)=>{let J=Qt?.(D,j);return Number.isFinite(J)?J:0};function jt(D){let j=Pe.x+.055*Math.sin(D*.43),J=Pe.z+.062*Math.sin(D*.36+.9),ue=.36,he=vt(j,J),Ue=vt(j-ue,J),ge=vt(j+ue,J),Xe=vt(j,J+ue),je=vt(j,J-ue),et=Oe=>Math.max(-.33,Math.min(.33,Oe)),st=.52*he+.12*(Ue+ge+Xe+je);Se.set(-et((ge-Ue)/(2*ue)),1,-et((Xe-je)/(2*ue))).normalize(),Be.setFromUnitVectors($n,Se),ft.setFromAxisAngle($n,.44+.12*Math.sin(D*.29)),an.position.set(j,st+.043,J),an.quaternion.copy(Be).multiply(ft)}function ui(D){Qt=typeof D=="function"?D:null,jt(Number.isFinite(K)?K:0)}jt(0);let Qn=8,gn=new en;gn.name="Momentary diorama feedback",i.add(gn);function vl(D){let J=new Uint8Array(1024);for(let he=0;he<16;he++)for(let Ue=0;Ue<16;Ue++){let ge=(Ue+.5)/16*2-1,Xe=(he+.5)/16*2-1,je=(he*16+Ue)*4,et=ge*.77+Xe*.64,st=Xe*.77-ge*.64,Oe=D?Math.hypot(et*2.3,st*.95):Math.hypot(ge,Xe);J[je]=J[je+1]=J[je+2]=255,J[je+3]=Math.round(255*(1-Mn(.56,1.01,Oe)))}let ue=new Ni(J,16,16,zn);return ue.minFilter=ue.magFilter=$t,ue.needsUpdate=!0,ue}function ha(D){let j=new Nt,J=new Float32Array(Qn*3),ue=new bt(J,3).setUsage(Jt);j.setAttribute("position",ue);let he=vl(D),Ue=new Ts({size:D?6.2:5.2,sizeAttenuation:!1,color:D?10073707:13744013,map:he,transparent:!0,depthWrite:!1,alphaTest:.035,opacity:.84}),ge=new Si(j,Ue);return ge.frustumCulled=!1,ge.visible=!1,ge.name=D?"Petal-size leaf gust":"Stone grains",gn.add(ge),{points:ge,geo:j,attr:ue,mat:Ue,tex:he,coordinates:J,origin:new L,start:-1/0,wet:!1}}let Fs=ha(!0),Ci=ha(!1),S=new L,Y=[Ce,de,...P.map(D=>D.fronds)],ae=[w,re,we,an].filter(Boolean),ce=new Map(P.map((D,j)=>[D.fronds,j])),K=0,Le=-1,He=-1/0;function tt(D,j){if(!Number.isInteger(j))return-1;let J=0,ue=D.length-1;for(;J<=ue;){let he=J+ue>>1,Ue=D[he];if(j<Ue.first)ue=he-1;else if(j>=Ue.end)J=he+1;else return he}return-1}function Je(D){return!a||!D?.intersectObjects?1/0:(e.updateWorldMatrix(!0,!0),D.intersectObjects([...ae,...Y],!1)[0]?.distance??1/0)}function dt(D){if(!a||!D?.intersectObjects)return null;e.updateWorldMatrix(!0,!0);let j=D.intersectObjects(Y,!1)[0];if(!j)return null;let J=D.intersectObjects(ae,!1)[0];if(J&&J.distance<j.distance-1e-4)return null;let ue=j.object===Ce,he=ue?tt(xe,j.faceIndex):j.object===de?tt(P,j.faceIndex):ce.get(j.object);return!Number.isInteger(he)||he<0?null:{kind:ue?"stone":"tree",index:he,distance:j.distance,point:j.point.clone()}}function pt(D,j=K){if(!a||!D||!Number.isFinite(j)||!Number.isInteger(D.index)||!D.point?.isVector3||![D.point.x,D.point.y,D.point.z].every(Number.isFinite))return!1;let J=D.kind==="tree",ue=D.kind==="stone";if(!J&&!ue)return!1;let he=(J?P:xe)[D.index];if(!he)return!1;let Ue=J?2.25:1.25;return j>=he.last&&j-he.last<Ue||(K=j,he.last=j,J?(he.can.getWorldPosition(S),Fs.origin.copy(S),Fs.start=j,Fs.points.visible=!0):(Le=D.index,He=j,_e.value.set(Le,.9),Ci.origin.copy(D.point),Ci.start=j,Ci.wet=D.point.y<0,Ci.mat.color.setHex(Ci.wet?12181964:14137998),Ci.points.visible=!0),Et(j)),!0}function ot(D,j,J){if(!D.points.visible)return;let ue=j-D.start,he=J?2:1.05;if(ue<0||ue>=he){D.points.visible=!1;return}let Ue=ue/he;D.mat.opacity=(J?.88:.92)*(1-Mn(.38,1,Ue));for(let ge=0;ge<Qn;ge++){let Xe=ge*2.39996,je=Math.cos(Xe),et=Math.sin(Xe),st=D.origin,Oe=.2*Math.sin(ue*4.7+ge*1.4)*(J?Ue:.4),Ye=J?.17+.54*Ue:(.035+.26*Ue)*(1+ge*.04),ze=st.x+je*Ye+Oe,rt=st.z+et*Ye+.12*Ue,Ke;J?Ke=st.y+.18+.14*Math.cos(Xe)-(.32+.38*(ge%3))*ue:D.wet?Ke=Math.min(0-.03,st.y+.02+(.24+.12*(ge%3))*ue):Ke=st.y+.04+(.28+.035*ge)*Math.sin(Math.PI*Ue)-.04*Ue,ze=Math.max(-14+.03,Math.min(14-.03,ze)),rt=Math.max(-14+.03,Math.min(14-.03,rt)),Ke=Math.max(Zh+.04,Ke),D.coordinates[3*ge]=ze,D.coordinates[3*ge+1]=Ke,D.coordinates[3*ge+2]=rt}D.attr.needsUpdate=!0}function Et(D){let j=D-He;if(Le>=0&&j>=0&&j<.92){let J=j/.92;_e.value.set(Le,(1-Mn(.22,1,J))*(.78+.22*Math.cos(J*Math.PI)))}else Le=-1,_e.value.set(-1,0);ot(Fs,D,!0),ot(Ci,D,!1)}return{root:e,ground:w,cutFace:re,heightAt:Ln,shorelineAt:io,reefObstacles:jh,tideDetails:Ge,ring:an,ringCenter:Pe,setWaveSampler:ui,withRefractionProps:Sn,pickInteraction:dt,triggerInteraction:pt,occlusionDistance:Je,update(D,j){if(!(!Number.isFinite(j)||!a)){K=j;for(let{can:J,phase:ue,speed:he,last:Ue}of P){let ge=j-Ue,Xe=ge/1.55,je=ge>=0&&Xe<1,et=je?Math.sin(Xe*Math.PI)*Math.exp(-Xe*1.8):0;J.scale.setScalar(1+.18*et*(1+.18*(je?Math.cos(ge*11):0))),J.rotation.z=Math.sin(j*he+ue)*.023+Math.sin(j*1.33+ue)*.004+(je?.22*et*Math.sin(ge*12):0),J.rotation.x=.012*Math.sin(j*.73+ue+.9)+(je?.13*et*Math.cos(ge*9):0)}jt(j),Et(j)}},dispose(){a=!1,o?.dispose(),r.dispose(),i.remove(e),i.remove(gn),e.traverse(D=>D.geometry?.dispose()),n.dispose(),s.dispose(),C.dispose(),ne.dispose();for(let D of[Fs,Ci])D.geo.dispose(),D.mat.dispose(),D.tex.dispose()}}}var ht=Kn,ar=ht*ht,on=.2,or=9.81,rp=1/70,wn=i=>Math.max(0,Math.min(1,i)),cr=(i,e,t)=>Math.max(e,Math.min(t,i)),bn=()=>new Float32Array(ar),op=.78,$h=op,al=8e-5;function Jh(i,e,t){let n=cr((e- -14)/on,0,ht-1),s=cr((t- -14)/on,0,ht-1),r=Math.min(ht-2,Math.floor(n)),o=Math.min(ht-2,Math.floor(s)),a=o*ht+r,l=n-r,c=s-o;return(i[a]*(1-l)+i[a+1]*l)*(1-c)+(i[a+ht]*(1-l)+i[a+ht+1]*l)*c}function ap(i,{forcing:e=!0,initialWaves:t=e}={}){let n=bn(),s=bn(),r=bn(),o=bn(),a=bn(),l=bn(),c=bn(),u=bn(),h=bn(),d=bn(),f=bn(),g=bn(),x=bn(),m=bn(),p=new Float32Array(ht),M=bn(),T=bn(),v=bn(),A=bn(),w=new Uint8Array(ar),C=new Uint8Array(ar),O=new Uint8Array(ar),b=new Float64Array(ht),y=new Float64Array(ht),I=0,N=.47,W=0,X=0,U=0;for(let z=0;z<ht;z++){let fe=-14+z*on;b[z]=fe*.135+.44*Math.sin(fe*.39),y[z]=-fe*.21+.69*Math.sin(fe*.25+1.5);for(let E=0;E<ht;E++){let ye=z*ht+E,De=i(-14+E*on,fe);n[ye]=Number.isFinite(De)?De:0,s[ye]=n[ye]-0,r[ye]=Math.max(0,-s[ye]),I=Math.max(I,r[ye]),w[ye]=s[ye]<op?1:0,w[ye]&&(o[ye]=r[ye],M[ye]=Math.sqrt(or*o[ye]))}}let V=Math.min(rp,.9*on/Math.sqrt(2*or*Math.max(.12,I+.5))),re=V/rp,$=V/on,xe=Math.exp(-V/1.15),Ee=Math.exp(-V/.5),be=ht-7;for(let z=be;z<ht;z++)if(z>=0){let fe=(z-(be-1))/7;p[z]=1-Math.pow(1-.31*fe*fe,re)}for(let z=0;z<ht;z++)for(let fe=0;fe<ht;fe++){let E=z*ht+fe;if(!w[E])continue;C[E]=fe+1<ht&&w[E+1]?1:0,O[E]=z+1<ht&&w[E+ht]?1:0;let ye=Math.min(z,ht-1-z)*on,De=fe*on,Te=s[z*ht+Math.min(ht-1,fe+1)]-s[z*ht+Math.max(0,fe-1)],Me=s[Math.min(ht-1,z+1)*ht+fe]-s[Math.max(0,z-1)*ht+fe],Fe=Math.hypot(Te,Me);Fe>1e-6&&(T[E]=Te/Fe,v[E]=Me/Fe),x[E]=Math.exp(-V*(.024+(e?.95:0)*wn(1-ye/1.45)**2+(e?1.1:0)*wn(1-De/1.5)**2))}function qe(z,fe){let E=.74+.26*Math.sin(.39*z-.061*fe+.4),ye=Math.sin(z*2.63+b[fe]),De=Math.sin(z*3.41+y[fe]+.8),Te=Math.sin(z*1.94+.21*Math.sin(fe*.1)-.09*fe),Me=Math.sin(z*4.51+b[fe]*1.9+1.8);return(.042+.125*N)*E*(.72*ye+.24*De+.17*Te+.085*Me+.125*(ye*ye-.5))}function ke(){for(let z=0;z<ar;z++){let fe=s[z]+o[z];l[z]=o[z]>al?fe:0,c[z]=fe}}if(t)for(let z=0;z<ht;z++){let fe=0;for(let E=ht-1;E>=0;E--){let ye=z*ht+E,De=r[ye];if(fe+=on/Math.sqrt(or*Math.max(.13,De)),!w[ye]||De<.025)continue;let Te=qe(-fe,z)*wn(De*4);o[ye]=Math.max(0,De+Te),C[ye]&&(u[ye]=-Math.sqrt(or*De)*Te)}}ke();function it(z,fe,E){let ye=Math.max(s[z],s[fe]),De=Math.max(0,c[z]-ye),Te=Math.max(0,c[fe]-ye),Me=.5*(De+Te);if(Me<al)return 0;let Fe=(E-or*$*Me*(c[fe]-c[z]))*x[z];Fe/=1+V*(.045+.105/(Me+.045))*Math.abs(Fe)/(Me+.035);let Ie=Math.sqrt(or*Me),Ge=1.45*Me*Ie;if(Math.abs(Fe)>Ge){let Ze=wn((Math.abs(Fe)-Ge)/(Ge+.005)),Qe=Fe>0?z:fe;m[Qe]=Math.max(m[Qe],Ze),Fe=Math.sign(Fe)*Ge}return Fe}function Ne(){X+=V,m.fill(0);for(let z=0;z<ar;z++)u[z]=C[z]?it(z,z+1,u[z]):0,h[z]=O[z]?it(z,z+ht,h[z]):0;for(let z=0;z<ht;z++)for(let fe=0;fe<ht;fe++){let E=z*ht+fe,ye=Math.max(u[E],0)+Math.max(h[E],0);fe&&(ye+=Math.max(-u[E-1],0)),z&&(ye+=Math.max(-h[E-ht],0)),g[E]=Math.min(1,o[E]/Math.max(1e-12,$*ye))}for(let z=0;z<ar;z++)C[z]&&(u[z]*=u[z]>=0?g[z]:g[z+1]),O[z]&&(h[z]*=h[z]>=0?g[z]:g[z+ht]);for(let z=0;z<ht;z++)for(let fe=0;fe<ht;fe++){let E=z*ht+fe;if(A[E]=0,!w[E]){a[E]=0,f[E]=0;continue}let ye=u[E],De=fe?u[E-1]:0,Te=h[E],Me=z?h[E-ht]:0,Fe=Math.max(0,o[E]-$*(ye-De+Te-Me));if(a[E]=Fe,Fe<al){f[E]=0;continue}let Ie=o[E]*d[E];Ie-=$*((ye>=0?ye*d[E]:ye*d[E+1])-(De>=0&&fe?De*d[E-1]:De*d[E])+(Te>=0?Te*d[E]:Te*d[E+ht])-(Me>=0&&z?Me*d[E-ht]:Me*d[E]));let Ge=(ye+De)/(2*Math.max(.03,Fe)),Ze=(Te+Me)/(2*Math.max(.03,Fe)),Qe=Math.hypot(Ge,Ze),R=Qe/Math.sqrt(or*Math.max(.035,Fe)),_=Math.max(0,(De-ye+Me-Te)/(on*Math.max(.035,Fe))),q=1-wn((Fe-.07)/.72),F=o[E]<.015&&Fe>.017?wn(Qe*.9):0,H=q*Math.max(m[E]*.6,F*.62,wn((R-.33)*1.8)*wn(_*.62+Math.max(0,Qe-.35)*.42)),k=0;if(Fe>.26&&Fe<2.05&&c[E]>.032&&_>.025){let ve=Ge*T[E]+Ze*v[E],Re=wn((Fe-.26)/.38)*wn((2.05-Fe)/.63),pe=wn((c[E]-.032)/.074),B=wn((ve-.048)/.16),Z=wn((_-.025)/.2);k=Re*pe*B*Z,k*=.69+.45*N}A[E]=k;let le=xe+(Ee-xe)*wn((Fe-.28)/.5),ie=wn(Math.max(0,Ie)/Math.max(al,Fe))*le;f[E]=wn(ie+(1-ie)*Math.max(H*5.5,k*5.6)*V)}if(o.set(a),d.set(f),e)for(let z=0;z<ht;z++){let fe=qe(X,z);for(let E=be;E<ht;E++)if(E>=0){let ye=z*ht+E;if(!w[ye]||r[ye]<.02)continue;let De=Math.max(0,r[ye]+fe),Te=o[ye];o[ye]+=(De-Te)*p[E],U+=(o[ye]-Te)*on*on,u[ye]+=(-M[ye]*fe-u[ye])*p[E]}}ke()}function G(z){if(!(!Number.isFinite(z)||z<=0))for(W+=Math.min(.12,z);W+1e-12>=V;)Ne(),W-=V}function ne(z,fe,E,ye,De,Te){if(!Number.isFinite(z)||!Number.isFinite(fe)||z<-14||z>14||fe<-14||fe>14||Jh(o,z,fe)<.008)return!1;let Me=E,Fe=cr(Math.floor((z- -14-ye)/on),0,ht-1),Ie=cr(Math.ceil((z- -14+ye)/on),0,ht-1),Ge=cr(Math.floor((fe- -14-ye)/on),0,ht-1),Ze=cr(Math.ceil((fe- -14+ye)/on),0,ht-1),Qe=[],R=0,_=0;for(let k=Ge;k<=Ze;k++)for(let le=Fe;le<=Ie;le++){let ie=k*ht+le;if(o[ie]<.004)continue;let ve=((-14+le*on-z)**2+(-14+k*on-fe)**2)/De;if(ve>7)continue;let Re=Me*.27*(1-ve)*Math.exp(-ve);Qe.push({i:ie,v:Re,r2:ve}),Re>0?R+=Re:_+=Math.min(-Re,o[ie])}if(!(R>0&&_>0))return!1;let q=Math.min(R,_),F=q/R,H=q/_;for(let{i:k,v:le,r2:ie}of Qe)o[k]+=le>=0?le*F:-Math.min(-le,o[k])*H,Te>0&&(d[k]=Math.max(d[k],Math.min(1,Me*Te*Math.exp(-ie*.55))));return ke(),!0}function _e(z,fe,E=1){return ne(z,fe,cr(Number.isFinite(E)?E:1,.12,2),1.15,.17,.58)}function Ce(z,fe){return ne(z,fe,.055,.78,.08,0)}function Ae(){let z=0;for(let fe of o)z+=fe;return z*on*on}return{bed:n,depth:r,wetDepth:o,eta:l,surface:c,foam:d,breakers:A,advance:G,disturb:_e,hoverRipple:Ce,heightAt:(z,fe)=>0+Jh(c,z,fe),waterDepthAt:(z,fe)=>Jh(o,z,fe),timeStep:V,maxModelDepth:I,get volumeExchange(){return U},volume:Ae,setWind(z){Number.isFinite(z)&&(N=wn(z))},get wind(){return N},get time(){return X}}}var Ky=Object.freeze([Object.freeze({x:6,z:5.05,rx:1.83,rz:1.24,ry:.62,extinction:.45,phase:.8}),Object.freeze({x:8.45,z:-3.1,rx:1.49,rz:1.76,ry:.68,extinction:.425,phase:3.2}),Object.freeze({x:1,z:8.4,rx:1.02,rz:.72,ry:.31,extinction:.255,phase:5})]),cl=.12;function cp(i){return Ky.map(e=>{let t=1/0;for(let l=-4;l<=4;l++)for(let c=-4;c<=4;c++){let u=e.x+c/4*(e.rx+cl),h=e.z+l/4*(e.rz+cl),d=i(u,h);u<-14||u>14||h<-14||h>14||!Number.isFinite(d)?t=0:t=Math.min(t,0-d)}let n=0-.31,s=0-t+.12,r=n-s,o=r>.17,a=o?Math.min(e.ry,r*.37):.08;return{...e,minDepth:t,cy:o?s+r*.41:0-.5,ry:a,extinction:o?e.extinction:0}})}function Qh(i,e,t=.55){let n=Number.isFinite(e)?e:0,s=Math.max(0,Math.min(1,t));return[i.x+cl*(.45+.55*s)*Math.sin(n*.115+i.phase),i.cy,i.z+cl*(.4+.6*s)*Math.sin(n*.091+i.phase*1.7),i.extinction*(.92+.15*s)]}var jy=9.81,ll=2*Math.PI,Jn=Kn,Jo=Jn*Jn,lp=(i,e,t)=>Math.min(t,Math.max(e,i)),Jy=(i,e,t)=>{let n=lp((t-i)/(e-i),0,1);return n*n*(3-2*n)},$y=Object.freeze([[4.65,.109,-.24,.38],[3.73,.089,.53,2.69],[2.77,.066,.96,4.81],[2.05,.043,-.78,1.38],[1.5,.021,1.12,5.46],[1.24,.014,-.33,3.83],[3.16,.05,-1.02,2.21]].map(Object.freeze));function Qy(i,e){let t=ll/i,n=Math.sqrt(jy*t*Math.tanh(t*e)),s=t*e,r=n/t*.5*(1+2*s/Math.sinh(2*s));return{k:t,omega:n,celerity:n/t,period:ll/n,groupVelocity:r}}function hp(i,e=!0){if(i.length!==Jo)throw new RangeError("wave bed must share world grid");let t=new Float32Array(Jo),n=new Float32Array(Jo),s=new Int16Array(Jn*2),r=0,o=0,a=.55,l=NaN;for(let f=0;f<Jn;f++){let g=Jn,x=-1;for(let m=0;m<Jn;m++){let p=f*Jn+m,M=0-i[p],T=e?Jy(.58,1.52,M):0;t[p]=T,r+=T,T>0&&(g=Math.min(g,m),x=Math.max(x,m))}s[2*f]=g,s[2*f+1]=x}let c=2.4;function u(f,g,x){let m=new Float32Array(Jn),p=new Float32Array(Jn),M=new Float32Array(Jn),T=new Float32Array(Jn);for(let v=0;v<Jn;v++){let A=f*(-14+v*.2),w=g*(-14+v*.2)+x;m[v]=Math.cos(A),p[v]=Math.sin(A),M[v]=Math.cos(w),T[v]=Math.sin(w)}return{cx:m,sx:p,cz:M,sz:T}}let h=$y.map(([f,g,x,m],p)=>{let{k:M,omega:T,celerity:v,period:A,groupVelocity:w}=Qy(f,c),C=-Math.cos(x),O=Math.sin(x),b=ll/(6.3+1.17*(p*3%5)),y=ll/(3.6+2.9*f),I=m*1.61+p*.77,N=m*2.13-p*.63,W=u(M*C,M*O,m),X=u(-b*O,b*C,I),U=u(y*C,y*O,N);return{wavelength:f,a:g,k:M,omega:T,celerity:v,period:A,groupVelocity:w,direction:[C,O],phase:m,...W,cross:X,packet:U,crossK:b,packetK:y,crossPhase:I,packetPhase:N,nonlinear:f>=2.7}});function d(f,g){if(!Number.isFinite(f)||!r)return n;let x=Number.isFinite(g)?lp(g,0,1):.55;Number.isFinite(l)?a+=(x-a)*(1-Math.exp(-Math.max(0,Math.min(.15,f-l))/.32)):a=x,l=f;let m=.4+1.06*a;n.fill(0);for(let M of h){let T=Math.cos(M.omega*f),v=Math.sin(M.omega*f),A=M.packetK*M.groupVelocity*f,w=Math.cos(A),C=Math.sin(A),O=M.a*m,b=M.nonlinear?.5*M.k*O*O:0;for(let y=0;y<Jn;y++){let I=M.cz[y]*T+M.sz[y]*v,N=M.sz[y]*T-M.cz[y]*v,W=M.packet.cz[y]*w+M.packet.sz[y]*C,X=M.packet.sz[y]*w-M.packet.cz[y]*C,U=M.cross.cz[y],V=M.cross.sz[y],re=y*Jn,$=s[2*y],xe=s[2*y+1];for(let Ee=$;Ee<=xe;Ee++){let be=I*M.cx[Ee]-N*M.sx[Ee],qe=.5+.5*(U*M.cross.cx[Ee]-V*M.cross.sx[Ee]),ke=W*M.packet.cx[Ee]-X*M.packet.sx[Ee],it=(.38+.62*qe*qe)*(.86+.14*ke);n[re+Ee]+=O*it*be+b*it*it*(2*be*be-1)}}}let p=0;for(let M=0;M<Jo;M++)t[M]>0&&(p+=n[M]*t[M]);o=p/r;for(let M=0;M<Jo;M++)n[M]=t[M]>0?(n[M]-o)*t[M]:0;return n}return{update:d,field:n,weight:t,get effectiveWind(){return a},get removedMean(){return o},info:h.map(({wavelength:f,a:g,k:x,omega:m,celerity:p,period:M,groupVelocity:T,direction:v,phase:A,crossK:w,crossPhase:C,packetK:O,packetPhase:b,nonlinear:y})=>({wavelength:f,a:g,k:x,omega:m,celerity:p,period:M,groupVelocity:T,direction:v,phase:A,crossK:w,crossPhase:C,packetK:O,packetPhase:b,nonlinear:y}))}}var li=Kn,nS=li*li,$o=9.81,ci=64,hl=(i,e,t)=>Math.max(e,Math.min(t,i)),up=i=>hl(i,0,1);function Ri(i,e,t){let n=up((t-i)/(e-i));return n*n*(3-2*n)}function Qo(i,e,t){let n=hl((e- -14)/.2,0,li-1),s=hl((t- -14)/.2,0,li-1),r=Math.min(li-2,Math.floor(n)),o=Math.min(li-2,Math.floor(s)),a=n-r,l=s-o,c=o*li+r;return(i[c]*(1-a)+i[c+1]*a)*(1-l)+(i[c+li]*(1-a)+i[c+li+1]*a)*l}var ev=`
attribute vec2 mistSizeAlpha;
uniform vec2 uCapturePixels;
varying float vA,vP;
void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*mv;
  float scale=abs(projectionMatrix[1][1])*uCapturePixels.y*.5;
  vP=clamp(mistSizeAlpha.x*scale/(isOrthographic?1.:max(.1,-mv.z)),1.9,10.);
  gl_PointSize=vP;
  vA=mistSizeAlpha.y;
  if(vA<.001){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;}
}`,tv=`
uniform vec3 uSunColor;uniform float uSkyPower,uSunPower,uNight;
varying float vA,vP;
void main(){
  vec2 q=gl_PointCoord*2.-1.;
  // The body of a fling droplet is a short oval with a tiny lit face,
  // not a soft volume cloud or a solid white rectangle.
  vec2 r=q*vec2(1.13,.88);
  float d=dot(r,r),soft=1.-smoothstep(.42,1.,d);
  float edge=smoothstep(.10,.45,d)*(1.-smoothstep(.62,1.,d));
  float catchlight=max(0.,1.-dot(q-vec2(-.22,-.31),q-vec2(-.22,-.31))*3.5);
  vec3 base=vec3(.66,.78,.82)*uSkyPower+uSunColor*.09*uSunPower;
  base=mix(base,base*vec3(.55,.68,.88)*.72,uNight);
  vec3 color=base*(.91+.22*edge)+uSunColor*catchlight*.18*uSunPower;
  // At <3 physical pixels retain the short coherent silhouette.
  float body=mix(1.-smoothstep(.28,1.,dot(q,q)),soft,smoothstep(2.,3.,vP));
  gl_FragColor=vec4(color,vA*body);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function dp(i,e,t,n,s,r){let o=new Float32Array(ci*3),a=new Float32Array(ci*2),l=new Float32Array(ci*3),c=new Float32Array(ci),u=new Float32Array(ci),h=new Float32Array(ci),d=new Uint8Array(ci),f=new Nt,g=new bt(o,3).setUsage(Jt),x=new bt(a,2).setUsage(Jt);f.setAttribute("position",g),f.setAttribute("mistSizeAlpha",x);let m=new tn({vertexShader:ev,fragmentShader:tv,uniforms:r,transparent:!0,depthTest:!0,depthWrite:!1,blending:ni}),p=new Si(f,m);p.name="Coastal crest \xB7 ballistic droplets",p.renderOrder=6,p.frustumCulled=!1,p.visible=!1,p.castShadow=!1,p.receiveShadow=!1,p.userData.nonInteractive=!0,p.raycast=()=>{},i.add(p);let M=[];for(let Ne=1;Ne<li-1;Ne++)for(let G=1;G<li-1;G++){let ne=Ne*li+G,_e=e.bed[ne]-0,Ce=Math.hypot(n[ne*2],n[ne*2+1]);_e>=-1.28&&_e<=.185&&Ce>=.035&&M.push(ne)}let T=new Float32Array(M.length),v=new Float32Array(M.length);M.forEach((Ne,G)=>T[G]=e.wetDepth[Ne]);let A=81941,w=0,C=0,O=0,b=!1,y=0,I=0,N=0,W=0,X=0,U=0,V=null,re=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function $(Ne){y=0,I=0;for(let G=0;G<M.length;G++){let ne=M[G],_e=e.wetDepth[ne],Ce=e.foam[ne],Ae=(_e-T[G])/Ne;T[G]=_e;let z=0;if(_e>=.026&&_e<=1.04){let E=Ri(.026,.073,_e)*(1-Ri(.24,.65,_e))*Ri(.052,.31,Ae)*Ri(.035,.21,Ce),ye=Ri(.085,.36,e.breakers[ne])*Ri(.17,.32,_e)*(1-Ri(.64,1.04,_e))*(.5+.5*Ri(.025,.21,Ce));z=Math.max(E,ye)}z=z>.075?z:0,v[G]=z,z&&(y++,I+=z)}}function xe(){let Ne=re()*I;for(let G=0;G<v.length;G++)if(v[G]&&(Ne-=v[G],Ne<=0))return G;return-1}function Ee(){for(let Ne=0;Ne<ci;Ne++){let G=(C+Ne)%ci;if(!d[G]&&(u[G]<=0||c[G]>=u[G]))return C=(G+1)%ci,G}return-1}function be(Ne,G,ne){let _e=Ee();if(_e<0)return!1;let Ce=n[Ne*2],Ae=n[Ne*2+1],z=Math.hypot(Ce,Ae)||1,fe=Ce/z,E=Ae/z,ye=-E,De=fe,Te=t[Ne*3],Me=t[Ne*3+2],Fe=Te+(re()-.5)*.105,Ie=Me+(re()-.5)*.105;Qo(e.wetDepth,Fe,Ie)<.018&&(Fe=Te,Ie=Me);let Ge=Qo(e.wetDepth,Fe,Ie);if(Ge<.018||Fe<=-14+.035||Fe>=14-.035||Ie<=-14+.035||Ie>=14-.035)return!1;let Ze=_e*3,Qe=_e*2,R=.028+.046*re()+.02*G,_=Qo(e.bed,Fe,Ie),q=s(Fe,Ie),F=Math.max(_,q)+Math.max(.027,R*.62),H=.25+.61*re()+.27*G,k=(re()-.5)*.62,le=.78+.6*re()+.54*G+.13*(ne%3);return o[Ze]=Fe,o[Ze+1]=F,o[Ze+2]=Ie,l[Ze]=fe*H+ye*k,l[Ze+1]=le,l[Ze+2]=E*H+De*k,c[_e]=0,u[_e]=Math.min(.58,(le+Math.sqrt(le*le+2*$o*.06))/$o+.045),h[_e]=G,a[Qe]=R,a[Qe+1]=.06,W++,V={x:Fe,z:Ie,source:Ne,score:G,wetDepth:Ge},!0}function qe(Ne){c[Ne]=u[Ne],a[2*Ne+1]=0}function ke(Ne,G){if(b||!Number.isFinite(Ne)||Ne<=0)return;let ne=Math.min(.12,Ne),_e=0;d.fill(0);for(let Ce=0;Ce<ci;Ce++){let Ae=Ce*3,z=Ce*2;if(u[Ce]<=0||c[Ce]>=u[Ce]){a[z+1]=0;continue}d[Ce]=1;let fe=c[Ce]+ne;if(c[Ce]=fe,fe>=u[Ce]){qe(Ce);continue}let E=o[Ae]+l[Ae]*ne,ye=o[Ae+2]+l[Ae+2]*ne,De=o[Ae+1]+l[Ae+1]*ne-.5*$o*ne*ne;l[Ae+1]-=$o*ne;let Te=Math.exp(-ne*.52);l[Ae]*=Te,l[Ae+2]*=Te;let Me=.37*a[z];if(E<=-14+.012||E>=14-.012||ye<=-14+.012||ye>=14-.012){qe(Ce),X++;continue}let Fe=Qo(e.bed,E,ye),Ge=Qo(e.wetDepth,E,ye)>.009?s(E,ye):Fe,Ze=De-Math.max(Fe,Ge);if(Ze<=Me){qe(Ce),X++;continue}o[Ae]=E,o[Ae+1]=De,o[Ae+2]=ye;let Qe=Ri(0,.034,fe),R=1-Ri(u[Ce]*.57,u[Ce],fe);if(a[z+1]=(.38+.33*h[Ce])*Qe*R*(1-Ri(.28,.425,Ze)),Ze>=.425){qe(Ce);continue}a[z+1]>.002&&_e++}if($(ne),I>0){let Ce=hl(Number.isFinite(e.wind)?e.wind:.55,0,1);for(w+=ne*(7+8*Ce)*up(I/12);w>=1;){w-=1;let Ae=xe();if(Ae<0)break;let z=M[Ae],fe=v[Ae],E=3+ +(fe>.46)+ +(fe>.8&&re()>.5),ye=0;for(let De=0;De<E;De++)be(z,fe,De)&&ye++;ye&&(N++,_e+=ye)}}else w=Math.min(.25,w);O=_e,U=Math.max(U,_e),p.visible=O>0,g.needsUpdate=x.needsUpdate=!0}function it(){b||(b=!0,p.removeFromParent(),f.dispose(),m.dispose())}return{points:p,update:ke,dispose:it,get info(){return{active:O,capacity:ci,maxActive:U,emittedBursts:N,spawnedDroplets:W,landed:X,eligible:y,weight:I,lastSpawn:V,drawBatches:1,bufferBytes:o.byteLength+a.byteLength,textures:0,gravity:$o}}}}var eu=(i,e,t)=>Math.min(t,Math.max(e,i));function fp(i=1){let e=Number.isFinite(i)?eu(i,.5,1.25):1,t=e,n=e,s=0,r=0,o=!1;function a(c){return Number.isFinite(c)&&(n=eu(c,.5,1.25)),n}function l(c,u){let h=Number.isFinite(c)?eu(c,0,.12):0;if(!h)return{delta:0,realDelta:h,time:s,realTime:r};if(!o){let g=Number.isFinite(u)?u-h:0;s=g,r=g,o=!0}let d=-Math.expm1(-h/.24),f=n*h+(t-n)*.24*d;return t+=(n-t)*d,s+=f,r=Number.isFinite(u)?u:r+h,{delta:f,realDelta:h,time:s,realTime:r}}return{setFactor:a,advance:l,get info(){return{target:n,current:t,time:s}}}}var _t=Kn,Hn=Kn,Is=_t*Hn,kn=.2,uS=1/70;var dS=Math.max(.035,0- -8.5+.1),nv=.075,fS=Object.freeze({x0:-14,x1:14,z0:-14,z1:14,nx:_t,nz:Hn,cell:kn,seaY:0,baseY:-8.5}),fs=(i,e,t)=>Math.max(e,Math.min(t,i)),ul=i=>fs(i,0,1),tu=(i,e,t)=>i+(e-i)*t;function pp(i,e,t){let n=fs((e- -14)/kn,0,_t-1),s=fs((t- -14)/kn,0,Hn-1),r=Math.min(_t-2,Math.floor(n)),o=Math.min(Hn-2,Math.floor(s)),a=o*_t+r,l=n-r,c=s-o;return tu(tu(i[a],i[a+1],l),tu(i[a+_t],i[a+_t+1],l),c)}var iv=()=>new Float32Array(Is);function sv(i,e,t,n,s=nv){let r={x:0,y:0,width:t,height:n};if(!i?.matrixWorldInverse||!i?.projectionMatrix||!e||![e.minX,e.maxX,e.minY,e.maxY,e.minZ,e.maxZ].every(Number.isFinite))return r;let o=new lt().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),a=1/0,l=1/0,c=-1/0,u=-1/0;for(let x of[e.minX,e.maxX])for(let m of[e.minY,e.maxY])for(let p of[e.minZ,e.maxZ]){let M=new Mt(x,m,p,1).applyMatrix4(o);if(!(M.w>0)||M.z<-M.w)return r;let T=M.x/M.w*.5+.5,v=M.y/M.w*.5+.5;a=Math.min(T,a),c=Math.max(T,c),l=Math.min(v,l),u=Math.max(v,u)}let h=fs(Math.floor((a-s)*t)-2,0,t),d=fs(Math.ceil((c+s)*t)+2,0,t),f=fs(Math.floor((l-s)*n)-2,0,n),g=fs(Math.ceil((u+s)*n)+2,0,n);return d<=h||g<=f?r:{x:h,y:f,width:d-h,height:g-f}}function rv(i,e){return ap(i,e)}var ov=`
float hash21(vec2 p){ p=fract(p*vec2(.1031,.11369));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+1.),f.x),f.y);}
`,av=`
vec3 waterHGrad(vec2 p){
  vec2 i=floor(p),f=fract(p);
  vec2 u=f*f*f*(10.+f*(-15.+6.*f)),du=30.*f*f*(1.-f)*(1.-f);
  float a=hash21(i),b=hash21(i+vec2(1,0)),c=hash21(i+vec2(0,1)),d=hash21(i+1.);
  float h=mix(mix(a,b,u.x),mix(c,d,u.x),u.y)-.5;
  return vec3(h,du*vec2(mix(b-a,d-c,u.y),mix(c-a,d-b,u.x)));
}

`,mp=`
uniform float uTime,uWind,uRefract,uDepthReady,uProjectionReady,uSeaLevel,uBaseY;
uniform vec4 uBounds;
uniform vec2 uCapturePixels;
uniform sampler2D uScene,uDepth;
uniform mat4 uClipToWorld,uViewToClip;
uniform vec3 uSun,uSunColor;
uniform float uSunPower,uSkyPower,uReflectionReady,uNight;
uniform sampler2D uMirror;
uniform mat4 uMirrorVP;
uniform vec4 uSuspensionSites[3];uniform vec3 uSuspensionInvR[3];
float waterCosT(float c){return sqrt(max(0.,1.-(1.-c*c)/(1.333*1.333)));}
float waterFresnel(float c){
  c=clamp(c,0.,1.);float ct=waterCosT(c);
  float rs=(c-1.333*ct)/(c+1.333*ct),rp=(1.333*c-ct)/(1.333*c+ct);
  return .5*(rs*rs+rp*rp);
}
vec3 eyeRay(vec3 p){
  return isOrthographic?normalize(vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2])):
         normalize(cameraPosition-p);
}
vec3 oceanSky(vec3 r,float day){
  float e=smoothstep(-.04,.86,r.y);
  vec3 hor=mix(vec3(.33,.19,.145),vec3(.43,.57,.72),day);
  vec3 zen=mix(vec3(.048,.081,.18),vec3(.085,.24,.52),day);
  hor=mix(hor,vec3(.026,.040,.064),uNight);zen=mix(zen,vec3(.011,.019,.033),uNight);
  float aureole=pow(max(0.,dot(r,uSun)),10.);
  vec3 sky=mix(hor,zen,e)*uSkyPower+uSunColor*aureole*.10*uSunPower;
  // Reflect a few broad areas of brighter diffuse sky. Their radiance
  // depends only on reflected direction (not world-water noise or an
  // animated mask). Passing real crests turn these directional highlights
  // into moving surface structure even away from the solar disk.
  float lightPatches=max(.93*pow(max(0.,dot(r,vec3(-.547,.748,.376))),23.),
      .72*pow(max(0.,dot(r,vec3(.634,.752,-.182))),20.));
  lightPatches=max(lightPatches,.68*pow(max(0.,dot(r,vec3(-.132,.938,-.320))),30.));
  vec3 cloudRadiance=mix(vec3(.91,.72,.64),vec3(1.85,2.10,2.30),day);
  sky+=cloudRadiance*lightPatches*uSkyPower*(1.-uNight)*smoothstep(.04,.46,r.y);
  return sky;
}
vec3 submergedHit(vec2 uv,out float z){
  z=texture2D(uDepth,uv).r;
  vec4 hit=uClipToWorld*vec4(uv*2.-1.,z*2.-1.,1.);
  return hit.xyz/max(hit.w,1e-7);
}
vec4 projectWorld(vec3 p){return uViewToClip*viewMatrix*vec4(p,1.);}
// Actual path through the bounded water volume. The far vertical section
// can be reached before a refracted ray encounters the illuminated bed.
float nightVolumeExit(vec3 p,vec3 ray){
  float far=12.;
  if(ray.x>1e-5)far=min(far,(uBounds.y-p.x)/ray.x);
  else if(ray.x< -1e-5)far=min(far,(uBounds.x-p.x)/ray.x);
  if(ray.z>1e-5)far=min(far,(uBounds.w-p.z)/ray.z);
  else if(ray.z< -1e-5)far=min(far,(uBounds.z-p.z)/ray.z);
  if(ray.y>1e-5)far=min(far,(uSeaLevel-p.y)/ray.y);
  else if(ray.y< -1e-5)far=min(far,(uBaseY-p.y)/ray.y);
  return clamp(far,.002,12.);
}

bool visibleUV(vec2 uv,vec2 origin){
  return all(greaterThanEqual(uv,vec2(.002)))&&all(lessThanEqual(uv,vec2(.998)))&&
         all(lessThanEqual(abs(uv-origin),vec2(.075)));
}
// Continuous refracted-plane mapping, then measure actual hit depth.
// A naive discrete screen-space intersection search chooses different
// foreground/background depths on each adjacent fish pixel, breaking small
// silhouettes into ghosts. Instead use the physically bent ray against
// the continuous bathymetry reference plane for UVs, and sample the actual
// hit only for absorption. This preserves native fish/reef geometry.
// It is a stable screen-space approximation, not full hidden-scene tracing.
vec2 refractedLookup(vec3 P,vec3 T,vec2 origin,float bedDepth,out float path,out float hydDepth,out vec3 mediumRay){
  float cosWet=max(.28,-T.y);
  float reference=clamp(bedDepth,.004,4.8);
  hydDepth=reference;path=hydDepth/cosWet;
  // The artificial vertical section is not another glass wall. Ease the
  // displaced projection back to its direct viewing ray at the cut so the
  // shared optical volume meets the side without a double image.
  float edge=min(min(P.x-uBounds.x,uBounds.y-P.x),min(P.z-uBounds.z,uBounds.w-P.z));
  vec4 q=projectWorld(P+T*path);
  vec2 shift=q.xy/max(q.w,1e-7)*.5+.5-origin;
  float amount=max(abs(shift.x),abs(shift.y));
  float limit=min(1.,.058/max(amount,1e-6));
  // To avoid mapping two water points onto the same fish near a cut, the
  // taper width MUST grow with actual bend displacement. Smoothstep's max
  // slope is 1.5/width; keeping width > 3 * horizontal deflection prevents
  // inversion/folding of the optical map at the section boundary.
  vec3 V=eyeRay(P);
  vec2 straight=-V.xz*reference/max(.045,V.y);
  vec2 bent=T.xz*path;
  float fadeWidth=max(1.35,3.6*length(bent-straight)*limit);
  float seam=smoothstep(.015,fadeWidth,edge)*smoothstep(.012,.23,bedDepth);
  shift*=limit*seam;
  // Bound each outgoing ray in its direction, not by the opposite viewport
  // edge; the cut taper above avoids double images before this limit.
  vec2 safeEdge=mix(origin-vec2(.002),vec2(.998)-origin,step(vec2(0.),shift));
  float fit=min(1.,min(safeEdge.x/(abs(shift.x)+1e-6),safeEdge.y/(abs(shift.y)+1e-6)));
  shift*=max(0.,fit);
  vec2 uv=clamp(origin+shift,.002,.998);
  float z;vec3 hit=submergedHit(uv,z);
  float actualBend=1.;
  // Only above-water occluders warrant a retry; internal depth boundaries
  // never change the mapping, so fish fins remain one coherent silhouette.
  if(z>=.999999||hit.y>P.y+.045){
    uv=clamp(origin+shift*.38,.002,.998);actualBend=.38;
    hit=submergedHit(uv,z);
    if(z>=.999999||hit.y>P.y+.045){uv=origin;actualBend=0.;hit=submergedHit(uv,z);}
  }
  if(z<.999999&&hit.y<=P.y+.045)
    hydDepth=clamp(P.y-hit.y,.002,reference+.65);
  // At a subpixel fish edge the color sample is bilinear while depth is
  // nearest. Blend ONLY optical path in that thin depth transition; never
  // resample/blur the fish color. Prevents colored absorption halos.
  float depthChange=length(vec2(dFdx(hydDepth),dFdy(hydDepth)));
  if(depthChange>.11&&min(uCapturePixels.x,uCapturePixels.y)>2.){
    vec2 texel=uv*uCapturePixels-.5,base=floor(texel),w=fract(texel);
    float sum=0.,weight=0.;
    for(int j=0;j<2;j++)for(int i=0;i<2;i++){
      vec2 a=vec2(float(i),float(j));
      vec2 tap=clamp((base+a+.5)/uCapturePixels,.002,.998);
      float zd;vec3 hh=submergedHit(tap,zd);
      float ww=mix(1.-w.x,w.x,a.x)*mix(1.-w.y,w.y,a.y);
      float hd=(zd<.999999&&hh.y<=P.y+.045)?clamp(P.y-hh.y,.002,reference+.65):hydDepth;
      sum+=ww*hd;weight+=ww;
    }
    hydDepth=sum/max(.001,weight);
  }
  path=clamp(hydDepth/cosWet,.002,8.);
  mediumRay=normalize(mix(-V,T,seam*limit*max(0.,fit)*actualBend));
  // Use the actual bounded viewing path for all light presets, rather
  // than measuring stronger depth extinction along an unbent ray where
  // the physical cut's stable screen mapping tapers back to a straight ray.
  // This keeps near-vertical and oblique water consistent with the side.
  float cosine=max(.08,-mediumRay.y);
  path=clamp(min(hydDepth/cosine,nightVolumeExit(P,mediumRay)),.002,12.);
  hydDepth=min(hydDepth,path*cosine);
  return uv;
}
// Compact, vertically stratified suspension. Exact integral through each
// ellipsoid; no extra texture samples or high-frequency screen pattern.
float integrateSuspension(vec3 p,vec3 ray,float lengthIn,vec4 site,vec3 invR){
  if(site.w<=0.||lengthIn<=.005)return 0.;
  vec3 o=(p-site.xyz)*invR,rd=ray*invR;
  float A=dot(rd,rd),B=dot(o,rd),C=dot(o,o),disc=B*B-A*(C-1.);
  if(disc<=0.||A<=1e-10)return 0.;
  float r=sqrt(disc),lo=max(0.,(-B-r)/A),hi=min(lengthIn,(-B+r)/A);
  if(hi<=lo)return 0.;
  float m=(lo+hi)*.5,h=(hi-lo)*.5,h2=h*h;
  vec3 q=o+rd*m;
  float cq=1.-dot(q,q),bq=-2.*dot(q,rd);
  float w0=1.-.68*q.y,w1=-.68*rd.y;
  return site.w*max(0.,2.*h*(w0*(cq*cq+(bq*bq-2.*cq*A)*h2/3.+A*A*h2*h2/5.)
       +w1*(2.*cq*bq*h2/3.-2.*A*bq*h2*h2/5.)));
}
float suspensionOpticalDepth(vec3 entry,vec3 ray,float distanceIn){
  if(uDepthReady<.5||distanceIn<=.03)return 0.;
  float t=min(distanceIn,12.);
  if(t<=.03)return 0.;
  float column=0.;
  for(int i=0;i<3;i++)column+=integrateSuspension(entry,ray,t,uSuspensionSites[i],uSuspensionInvR[i]);
  return min(.50,column);
}
vec3 mediumColor(vec3 radiance,float path,float hydDepth,float day,vec3 entry,vec3 ray,float rayLength,out vec3 trans){
  // Clear seawater: red attenuates far more strongly than green/blue.
  // Both incoming daylight and outgoing camera path matter; backscatter
  // follows diffuse skylight and optical path, not a screen-uniform tint.
  // Preserve the pale cyan shallows and increase blue separation only
  // with physical depth. This remains the same volume on top and cut.
  float blueWater=smoothstep(.52,2.10,hydDepth);
  vec3 absorption=mix(vec3(.52,.072,.028),vec3(.59,.145,.039),blueWater);
  vec3 scatter=mix(vec3(.034,.047,.061),vec3(.036,.058,.094),blueWater);
  vec3 extinction=absorption+scatter;
  float sunPath=hydDepth/waterCosT(clamp(uSun.y,.04,1.));
  trans=exp(-extinction*(max(0.,path)+.78*max(0.,sunPath)));
  vec3 skyIn=mix(vec3(.075,.142,.245),vec3(.115,.225,.37),day)*mix(.87,1.,uSkyPower);
  skyIn.b*=1.+.07*blueWater;
  skyIn=mix(skyIn,vec3(.020,.037,.060)*mix(.70,1.,uSkyPower),uNight);
  vec3 inscatter=skyIn*(scatter/extinction)*(1.-exp(-extinction*max(0.,path)));
  vec3 clearColor=radiance*trans+inscatter;
  float tau=suspensionOpticalDepth(entry,ray,rayLength);
  if(tau<=1e-6)return clearColor;
  // Bounded HG-inspired forward scattering. Incoming illumination is
  // attenuated by the actual column; particles are not self-emissive.
  float mu=clamp(dot(uSun,ray),-1.,1.),g=.48;
  float phase=min(1.8,(1.-g*g)/pow(max(.14,1.+g*g-2.*g*mu),1.5));
  float nearLight=max(0.,uSeaLevel-(entry+ray*rayLength*.40).y);
  float diffuseLuma=dot(skyIn,vec3(.2126,.7152,.0722));
  vec3 softLit=(skyIn*.65+vec3(diffuseLuma)*.34+uSunColor*(.046*uSunPower*phase))*
       exp(-extinction*nearLight/max(.48,waterCosT(clamp(uSun.y,.04,1.))));
  vec3 particleT=exp(-tau*vec3(.97,1.0,1.035));
  trans*=particleT;
  return clearColor*particleT+softLit*(1.-particleT);
}
vec3 reflectedEnvironment(vec3 p,vec3 r,vec3 v,float day){
  vec3 sky=oceanSky(r,day);
  if(uReflectionReady>.5){
    vec4 c=uMirrorVP*vec4(p.x,uSeaLevel,p.z,1.);
    vec3 flatR=reflect(-v,vec3(0,1,0));
    vec4 delta=uMirrorVP*vec4((r-flatR)*3.5,0.);
    vec2 uv=(c.xy+delta.xy)/max(c.w,1e-7)*.5+.5;
    if(c.w>0.&&all(greaterThanEqual(uv,vec2(.002)))&&all(lessThanEqual(uv,vec2(.998)))){
      vec4 captured=texture2D(uMirror,uv);
      float border=1.-smoothstep(.84,.995,max(abs(uv.x*2.-1.),abs(uv.y*2.-1.)));
      sky=mix(sky,captured.rgb/max(captured.a,.001),smoothstep(.03,.8,captured.a)*border);
    }
  }
  return sky;
}
`,cv=`
attribute float floorY;attribute vec4 swell;
uniform float uSeaLevel;
varying vec3 vP;varying vec4 vS;varying float vFloor;varying vec4 vClip;
void main(){
  vS=swell;vFloor=floorY;
  vP=vec3(position.x,uSeaLevel+swell.x,position.z);
  vClip=projectionMatrix*modelViewMatrix*vec4(vP,1);gl_Position=vClip;
}`,lv=`
varying vec3 vP;varying vec4 vS;varying float vFloor;varying vec4 vClip;
${ov}
${av}
${mp}
float rippleAA(vec2 q){
  float footprint=max(length(dFdx(q)),length(dFdy(q)));
  return 1.-smoothstep(.30,1.0,footprint);
}
// Irregular overlapping round bubble rims replace the former square-cell
// value-noise threshold. Evaluated only on foam-bearing, resolved pixels.
float bubbleLace(vec2 q,float pixel){
  vec2 i=floor(q),f=fract(q);float bubbles=0.;
  float aa=clamp(pixel*.65,.025,.24);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 k=vec2(float(x),float(y)),cell=i+k;
    float h=hash21(cell+vec2(2.7,11.2));
    vec2 ctr=.14+.72*vec2(hash21(cell),hash21(cell+vec2(31.8,8.3)));
    float r=.16+.27*h,dist=length((k+ctr-f)*vec2(1.,.86+.28*h));
    float edge=smoothstep(r*.44-aa,r*.75+aa,dist)*(1.-smoothstep(r-aa,r+aa,dist));
    float film=(1.-smoothstep(r*.52-aa,r+aa,dist))*.28;
    bubbles=max(bubbles,max(edge,film));
  }
  return .23+.77*bubbles;
}
void main(){
  float d=vP.y-vFloor;if(d<.001)discard;
  vec2 p=vP.xz;float t=uTime;
  vec2 pr=p+1.25*vec2(noise2(p*.43+vec2(.067*t,2.1))-.5,
                        noise2(p*.39+vec2(7.4,-.049*t))-.5);
  mat2 A=mat2(.87,.493,-.493,.87),B=mat2(.39,-.921,.921,.39);
  vec2 qa=A*pr*vec2(2.3,3.5)+vec2(-1.71,.65)*t;
  vec2 qb=B*pr*vec2(4.5,6.8)+vec2(1.60,-3.1)*t+vec2(17.4,9.2);
  // A coat of slowly scrolling noise dominated the old surface normals.
  // Give the resolved travelling mesh waves priority; unresolved capillary
  // detail is now a smaller, quicker, derivative-filtered residual.
  vec2 micros=(transpose(A)*(waterHGrad(qa).yz*vec2(.034,.048))*rippleAA(qa)
              +transpose(B)*(waterHGrad(qb).yz*vec2(.017,.023))*rippleAA(qb));
  micros*=(.54+.86*uWind)*smoothstep(.018,.27,d)*mix(1.,.78,smoothstep(.65,1.8,d));
  vec2 slope=vS.yz+micros;
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
  vec3 V=eyeRay(vP),R=reflect(-V,n);
  float nv=clamp(dot(n,V),.003,1.);
  // This vertical cut is a display section, not a second refracting glass
  // interface. Match its overhead sky direction and Fresnel right at the
  // edge, then smoothly restore full physical wave optics within the bay.
  // The actual geometry, cut silhouette and time-dependent height are never
  // flattened or tapered by this purely optical continuity adjustment.
  float edge=min(min(p.x-uBounds.x,uBounds.y-p.x),min(p.y-uBounds.z,uBounds.w-p.y));
  float edgeOptics=smoothstep(.02,.78,edge);
  vec3 flatR=reflect(-V,vec3(0.,1.,0.));
  float fres=mix(waterFresnel(clamp(V.y,.003,1.)),waterFresnel(nv),edgeOptics);
  R=normalize(mix(flatR,R,edgeOptics));
  float daylight=smoothstep(.36,.74,max(0.,uSun.y));
  // A screen-space refraction lookup cannot resolve foldovers of the
  // smallest steep crests. Keep a wider effective refracting footprint
  // offshore while reflecting the true local geometry normal above.
  vec2 rslope=vS.yz*mix(1.,.61,smoothstep(.58,1.52,d))+micros*.18;
  vec3 rn=normalize(vec3(-rslope.x,1.,-rslope.y));
  vec3 T=refract(-V,rn,1./1.333);
  vec2 rawUV=vClip.xy/vClip.w*.5+.5,uv=clamp(rawUV,.002,.998);
  float hydDepth=d,path=d/max(.28,-T.y);
  vec2 refrUV=uv;vec3 mediumRay=T;
  if(uDepthReady>.5&&uProjectionReady>.5){
    refrUV=refractedLookup(vP,T,uv,d,path,hydDepth,mediumRay);
  }else if(uProjectionReady>.5){
    vec4 q=projectWorld(vP+T*path);
    vec2 extra=clamp(q.xy/max(q.w,.001)*.5+.5-uv,vec2(-.075),vec2(.075));
    refrUV=clamp(uv+extra,.002,.998);
  }else{
    // Standalone diagnostic / unsupported depth and projection fallback.
    vec3 flatT=refract(-V,vec3(0,1,0),1./1.333);
    vec2 offset=(viewMatrix*vec4((T-flatT)*min(path,1.8),0)).xy*.07;
    refrUV=clamp(uv+clamp(offset,vec2(-.013),vec2(.013)),.002,.998);
  }
  vec4 bg=texture2D(uScene,refrUV);
  vec3 trans;
  float mediumLength=hydDepth/max(.045,-mediumRay.y);
  vec3 refr=mediumColor(bg.rgb,path,hydDepth,daylight,vP,mediumRay,mediumLength,trans);
  vec3 sky=reflectedEnvironment(vP,R,V,daylight);
  // GGX-shaped sunlight integrates a distribution of real moving slopes.
  // Roughness adapts to the pixel's slope variance; soft peak compression
  // preserves small bright glints without an all-white mirror strip.
  // Orthographic diorama optics: keep the true constant camera ray for
  // Fresnel/transmission, but use a finite observer for the sun-disk
  // highlight footprint. Otherwise a directional sunset aligned with an
  // orthographic camera puts the *whole* 28 m plane into the mirror lobe.
  // Local light paths appear in space rather than a uniform orange film.
  vec3 solarV=isOrthographic?normalize(cameraPosition-vP):V;
  vec3 halfV=normalize(uSun+solarV);float nh=clamp(dot(n,halfV),0.,1.);
  float nl=max(.002,dot(n,uSun)),sunNV=clamp(dot(n,solarV),.025,1.);
  float alpha=.055+.068*uWind+min(.085,.46*length(fwidth(n)));
  float a2=alpha*alpha,den=1.+(a2-1.)*nh*nh;
  float D=a2/(3.14159265*den*den);
  float gv=2.*sunNV/(sunNV+sqrt(a2+(1.-a2)*sunNV*sunNV));
  float gl=2.*nl/(nl+sqrt(a2+(1.-a2)*nl*nl));
  float hf=waterFresnel(clamp(dot(halfV,solarV),.006,1.));
  float sunAtmosphere=mix(.32,1.,smoothstep(.28,.78,max(0.,uSun.y)));
  float sun=hf*D*gv*gl*uSunPower*sunAtmosphere/(4.*max(.09,sunNV));
  // A tiny bright solar disk should appear as intermittent facet hits, not
  // as the broad GGX tail painted over every underwater object. Separate
  // the weak broad sheen from a tighter, spatially varying disk footprint.
  // Noise modulates unresolved facet occupancy, never the transmitted color.
  float disk=exp(-(1.-nh*nh)/max(.00035,.34*a2));
  float occupancy=smoothstep(.31,.78,noise2(pr*3.2+vec2(-.17*t,.11*t)));
  float glint=(.038*sun/(.038+sun)+min(.24,.106*uSunPower)*sunAtmosphere*disk*mix(.16,1.,occupancy))*mix(1.,.44,uNight)*mix(.22,1.,edgeOptics);
  // Real bright directional lobe, not a Fresnel bias or surface color mask.
  vec3 fallback=mix(vec3(.014,.105,.17),vec3(.012,.026,.044),uNight)*(1.-trans)+sky*.025;
  float has=uRefract*step(.4,bg.a);
  vec3 color=(1.-fres)*mix(fallback,refr,has)+sky*fres+uSunColor*glint;
  // Advected foam remains tied to the actual shallow-water state. Narrow
  // patches separated by gaps, rather than a cloudy white strip glued to land.
  vec2 shear=vec2(p.x*.88+p.y*.23,p.y*.76-p.x*.12)+.22*vec2(noise2(p*1.2+7.1)-.5,noise2(p*1.3-4.2)-.5);
  float blobs=.57*noise2(shear*1.95+vec2(.13*t,.012*t))+.29*noise2(shear*4.5-vec2(.22*t,.07*t))+.14*noise2(shear*10.2+.19*t);
  float froth=clamp(vS.w,0.,1.);
  float breakup=smoothstep(.37,.69,blobs+.22*froth);
  vec2 bubbleCoord=(shear+.055*vec2(noise2(shear*7.1)-.5,noise2(shear*6.4+4.3)-.5))*13.5+vec2(t*.17,.09*t);
  float bubbleAA=rippleAA(bubbleCoord);
  float bubblePixel=max(length(dFdx(bubbleCoord)),length(dFdy(bubbleCoord)));
  float lace=.5;
  if(froth>.018&&bubbleAA>.025)
    lace=mix(.5,bubbleLace(bubbleCoord,bubblePixel),bubbleAA);
  float lip=(1.-smoothstep(.008,.06,d))*froth*breakup;
  // Large irregular lace holes rather than a broad uniform white haze.
  // At far distances the same anti-alias filter collapses unresolved
  // bubbles to integrated coverage, not flickering square pixels.
  float foam=clamp(froth*(.15+.91*breakup)+lip*.26,0.,.87)*(.37+.63*smoothstep(.16,.71,lace));
  // Offshore short whitecaps concentrate at the compressed, advected
  // crest and break up into irregular patches. No independent wave lines.
  float openShelf=smoothstep(.28,.65,d);
  vec2 streakCoord=shear*vec2(4.9,1.85)+vec2(.17*t,-.043*t);
  float streaks=.62*noise2(streakCoord)+.38*noise2(streakCoord*2.3+vec2(.14*t,8.3));
  float flake=mix(blobs,streaks,.56)+.24*froth;
  float aa=max(.035,fwidth(flake));
  float crestLace=smoothstep(.10,.30,froth)*smoothstep(.49-aa,.69+aa,flake);
  foam=mix(foam,max(foam*.66,crestLace*.39*(.50+.5*lace)),openShelf);
  vec3 foamRadiance=vec3(.72,.79,.77)*mix(vec3(.57,.61,.72),vec3(1.),daylight)*uSkyPower+uSunColor*.10*uSunPower;
  // Foam is a passive light-scattering surface, not a glowing white strip.
  // A moonlit foam patch reflects the same reduced lights as the bed.
  vec3 moonFoam=vec3(.56,.61,.65)*(uSkyPower*.39+uSunPower*.25);
  foamRadiance=mix(foamRadiance,moonFoam,uNight);
  color=mix(color,foamRadiance,foam*.88);
  float opacity=clamp(1.-(1.-fres)*dot(trans,vec3(.2126,.7152,.0722))+foam*.63+glint*.15,.035,.97);
  // A thin wet film rapidly becomes invisible. Interior water is composited
  // once against its native capture, never over an already tinted side.
  float coverage=smoothstep(.001,.039,d);
  gl_FragColor=vec4(color,mix(opacity,1.,has)*coverage);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,hv=`
attribute float floorY;attribute float upper;attribute float topY;
attribute vec2 outward;
varying float vD,vBed,vLight;varying vec3 vPos;varying vec3 vN;varying vec4 vSideClip;
void main(){
  float y=mix(floorY,topY,upper);vPos=vec3(position.x,y,position.z);vD=topY-y;vBed=floorY;vLight=upper;
  vN=vec3(outward.x,0,outward.y);
  vSideClip=projectionMatrix*modelViewMatrix*vec4(vPos,1.);gl_Position=vSideClip;
}`,uv=`
varying float vD,vBed,vLight;varying vec3 vPos,vN;varying vec4 vSideClip;
${mp}
// Length of the viewing ray inside the bounded cutaway water. The artificial
// vertical cut is not a second real air/glass interface. We show the
// medium directly, with no dark/bright extra tint or double compositing.
float cutPath(vec3 p,vec3 ray){
  float far=20.;
  if(ray.x>1e-5)far=min(far,(uBounds.y-p.x)/ray.x);
  else if(ray.x< -1e-5)far=min(far,(uBounds.x-p.x)/ray.x);
  if(ray.z>1e-5)far=min(far,(uBounds.w-p.z)/ray.z);
  else if(ray.z< -1e-5)far=min(far,(uBounds.z-p.z)/ray.z);
  if(ray.y>1e-5)far=min(far,(uSeaLevel-p.y)/ray.y);
  else if(ray.y< -1e-5)far=min(far,(uBaseY-p.y)/ray.y);
  return clamp(far,.001,9.);
}
void main(){
  vec2 uv=clamp(vSideClip.xy/vSideClip.w*.5+.5,.002,.998);
  vec3 V=eyeRay(vPos),ray=-V;
  float exitDist=nightVolumeExit(vPos,ray);
  // A ray seeing no opaque bed/reef exits the bounded water volume. The
  // path is the same in all lighting modes, not a side-only tint/opacity.
  float path=exitDist,hydDepth=max(0.,uSeaLevel-(vPos+ray*path).y);
  if(uDepthReady>.5){
    float z;vec3 hit=submergedHit(uv,z);
    if(z<.999999){
      float toHit=max(0.,dot(hit-vPos,ray));
      path=min(exitDist,toHit);
      hydDepth=max(0.,uSeaLevel-(vPos+ray*path).y);
    }
  }
  vec4 bg=texture2D(uScene,uv);
  float day=smoothstep(.36,.74,uSun.y);
  vec3 trans;vec3 thru=mediumColor(bg.rgb,path,hydDepth,day,vPos,ray,path,trans);
  vec3 sky=oceanSky(reflect(-V,vec3(0,1,0)),day);
  // The cutaway is a display section: use the same overhead environment
  // contribution (small) at the wet top edge, rather than a grazing mirror.
  float fres=waterFresnel(clamp(abs(V.y),.05,1.));
  vec3 color=thru*(1.-fres)+sky*fres;
  float has=uRefract*step(.4,bg.a);
  vec3 fallback=mix(vec3(.018,.105,.17),vec3(.012,.026,.044),uNight)*(1.-trans)+sky*.035;
  color=mix(fallback,color,has);
  float opacity=clamp(1.-dot(trans,vec3(.2126,.7152,.0722))+fres,.05,.92);
  gl_FragColor=vec4(color,mix(opacity,1.,has));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,dv=`
attribute float floorY;attribute vec4 swell;
attribute vec4 curvature;attribute vec2 bedSlope;
uniform float uSeaLevel,uTime,uWind;
uniform vec4 uBounds;
uniform vec3 uSun;
varying float vFocus,vBed;
vec2 rayLanding(vec2 p,vec2 slope,float d){
  d=max(0.,d);
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
  vec3 ray=refract(-normalize(uSun),n,1./1.333);
  return p+ray.xz*(d/max(.30,-ray.y));
}
void main(){
  vec2 p=position.xz;vBed=floorY;
  float d=max(0.,uSeaLevel+swell.x-floorY);
  // Local smooth ray differential at each simulation sample. Taking the
  // screen derivatives of a vertex-interpolated ray position used to make
  // the entire triangle a CONSTANT bright patch. Instead compute the local
  // continuous curvature and depth gradient, then interpolate the Jacobian
  // gain across every triangle. This retains physically moving focus while
  // eliminating especially obvious polygonal click-ripple flashes.
  const float h=.10;
  vec2 dg=swell.yz-bedSlope;
  vec2 dx=(rayLanding(p+vec2(h,0),swell.yz+curvature.xy*h,d+dg.x*h)
          -rayLanding(p-vec2(h,0),swell.yz-curvature.xy*h,d-dg.x*h))/(2.*h);
  vec2 dz=(rayLanding(p+vec2(0,h),swell.yz+curvature.zw*h,d+dg.y*h)
          -rayLanding(p-vec2(0,h),swell.yz-curvature.zw*h,d-dg.y*h))/(2.*h);
  float J=abs(dx.x*dz.y-dx.y*dz.x);
  vFocus=clamp(max(0.,1./max(.28,J)-1.)*.48,0.,.34);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,floorY+.008,position.z,1);
}`,fv=`
varying float vFocus,vBed;
uniform float uTime,uSeaLevel,uSunPower;
uniform vec3 uSunColor,uSun;
void main(){
  float dep=uSeaLevel-vBed;if(dep<.055)discard;
  // Focus follows real swell slopes and is continuous across triangle
  // edges. A low-frequency transmission fade suppresses deep caustics.
  float depthFade=smoothstep(.06,.24,dep)*exp(-.80*dep);
  float gain=vFocus*depthFade*clamp(uSun.y/.65,.0,1.)*min(1.,uSunPower/2.35);
  gl_FragColor=vec4(uSunColor*.83,gain);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function pv(i,e=0){if(!i?.clone||!i.getWorldPosition||!i.getWorldDirection)return null;i.updateMatrixWorld(!0);let t=i.clone(),n=i.getWorldPosition(new L),s=i.getWorldDirection(new L),r=new L(0,1,0).transformDirection(i.matrixWorld);n.y=2*e-n.y,s.y*=-1,r.y*=-1,t.position.copy(n),t.up.copy(r),t.lookAt(n.clone().add(s)),t.updateMatrixWorld(!0),t.projectionMatrix.copy(i.projectionMatrix);let o=new In(new L(0,1,0),-e+.006);o.applyMatrix4(t.matrixWorldInverse);let a=new Mt(o.normal.x,o.normal.y,o.normal.z,o.constant),l=new lt().copy(t.projectionMatrix).invert(),c=new Mt(Math.sign(a.x)||1,Math.sign(a.y)||1,1,1).applyMatrix4(l),u=a.dot(c);if(!(u>1e-7))return null;a.multiplyScalar(2/u);let h=t.projectionMatrix.elements;return h[2]=a.x-h[3],h[6]=a.y-h[7],h[10]=a.z-h[11],h[14]=a.w-h[15],t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t}function gp(i,e,t,{dispersive:n=!0,initialWaveSpeedFactor:s=1}={}){let r=rv(t),o=fp(s),a=hp(r.bed,n),l=iv(),c=(B,Z)=>0+pp(r.surface,B,Z)+pp(a.field,B,Z),u=100,h=!1,d=!0,f=1,g=null,x={minX:1/0,maxX:-1/0,minY:0,maxY:0,minZ:1/0,maxZ:-1/0},m=new en;m.name="Tide \u2022 simulated surface and water cutaway",i.add(m);let p=new Float32Array(3*Is),M=new Float32Array(4*Is),T=[],v=new Uint8Array(Is);for(let B=0;B<Hn;B++)for(let Z=0;Z<_t;Z++){let ee=B*_t+Z;p[ee*3]=-14+Z*kn,p[ee*3+1]=0,p[ee*3+2]=-14+B*kn,Z+1<_t&&B+1<Hn&&Math.min(r.bed[ee],r.bed[ee+1],r.bed[ee+_t],r.bed[ee+_t+1])-0<$h&&(T.push(ee,ee+_t,ee+1,ee+1,ee+_t,ee+_t+1),v[ee]=v[ee+1]=v[ee+_t]=v[ee+_t+1]=1,x.minX=Math.min(x.minX,-14+Z*kn),x.maxX=Math.max(x.maxX,-14+(Z+1)*kn),x.minZ=Math.min(x.minZ,-14+B*kn),x.maxZ=Math.max(x.maxZ,-14+(B+1)*kn))}let A=new Nt;A.setIndex(T),A.setAttribute("position",new bt(p,3)),A.setAttribute("floorY",new bt(r.bed,1));let w=new bt(M,4).setUsage(Jt);A.setAttribute("swell",w);let C=new Float32Array(4*Is),O=new Float32Array(2*Is);for(let B=0;B<Hn;B++)for(let Z=0;Z<_t;Z++){let ee=B*_t+Z,oe=Z?ee-1:ee,we=Z+1<_t?ee+1:ee,P=B?ee-_t:ee,Q=B+1<Hn?ee+_t:ee;O[ee*2]=(r.bed[we]-r.bed[oe])/((we-oe)*kn),O[ee*2+1]=(r.bed[Q]-r.bed[P])/((Q-P)/_t*kn)}A.setAttribute("bedSlope",new bt(O,2));let b=new bt(C,4).setUsage(Jt);A.setAttribute("curvature",b);let y=new Ni(new Uint8Array([0,0,0,0]),1,1);y.needsUpdate=!0;let I=cp(t),N=I.map(B=>new Mt(...Qh(B,0,r.wind))),W=I.map(B=>new L(1/B.rx,1/B.ry,1/B.rz));function X(B){for(let Z=0;Z<I.length;Z++)N[Z].set(...Qh(I[Z],B,r.wind))}let U={uTime:{value:0},uSeaLevel:{value:0},uBaseY:{value:-8.5},uBounds:{value:new Mt(-14,14,-14,14)},uCapturePixels:{value:new nt(1,1)},uWind:{value:r.wind},uRefract:{value:0},uReflectionReady:{value:0},uNight:{value:0},uSuspensionSites:{value:N},uSuspensionInvR:{value:W},uMirror:{value:y},uMirrorVP:{value:new lt},uSun:{value:new L(-.46,.79,.4).normalize()},uSunColor:{value:new $e(16772557)},uSunPower:{value:2.35},uSkyPower:{value:1},uScene:{value:y},uDepthReady:{value:0},uProjectionReady:{value:0},uDepth:{value:y},uClipToWorld:{value:new lt},uViewToClip:{value:new lt}},V=new tn({vertexShader:cv,fragmentShader:lv,uniforms:U,transparent:!0,side:Pn,depthWrite:!0});V.forceSinglePass=!0;let re=new Ft(A,V);re.name="Ocean surface \xB7 variable-depth long waves",re.renderOrder=5,re.frustumCulled=!1,m.add(re);let $=new tn({vertexShader:dv,fragmentShader:fv,uniforms:U,transparent:!0,depthWrite:!1,blending:Ho,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),xe=new Ft(A,$);xe.name="Shallow sand \xB7 caustic light",xe.renderOrder=1,xe.frustumCulled=!1,i.add(xe);let Ee=[],be=[],qe=[],ke=[],it=[],Ne=[];function G(B,Z,ee){for(let oe=0;oe+1<B.length;oe++){let we=B[oe],P=B[oe+1];if(Math.min(r.bed[we],r.bed[P])-0>=$h)continue;let Q=qe.length;for(let[de,me]of[[we,0],[P,0],[we,1],[P,1]])Ee.push(p[de*3],0,p[de*3+2]),be.push(r.bed[de]),qe.push(me),ke.push(de),Ne.push(Z,ee);it.push(Q,Q+2,Q+1,Q+1,Q+2,Q+3)}}G(Array.from({length:_t},(B,Z)=>Z),0,-1),G(Array.from({length:Hn},(B,Z)=>Z*_t+_t-1),1,0),G(Array.from({length:_t},(B,Z)=>Is-1-Z),0,1),G(Array.from({length:Hn},(B,Z)=>(Hn-1-Z)*_t),-1,0);let ne=new Nt;ne.setIndex(it),ne.setAttribute("position",new Dt(Ee,3)),ne.setAttribute("floorY",new Dt(be,1)),ne.setAttribute("upper",new Dt(qe,1)),ne.setAttribute("outward",new Dt(Ne,2));let _e=new bt(new Float32Array(ke.length),1).setUsage(Jt);ne.setAttribute("topY",_e);let Ce=new tn({vertexShader:hv,fragmentShader:uv,uniforms:U,transparent:!0,depthWrite:!0,side:Pn});Ce.forceSinglePass=!0;let Ae=new Ft(ne,Ce);Ae.name="Cut edge \xB7 open water section",Ae.renderOrder=4,Ae.frustumCulled=!1,m.add(Ae);let z=dp(m,r,p,O,c,U),fe=z.points,E=0;for(let B of be)E=Math.min(E,B);function ye(B=r.time){let Z=r.wetDepth,ee=r.foam,oe=a.update(B,r.wind);for(let Q=0;Q<Is;Q++)l[Q]=r.surface[Q]+oe[Q];let we=l;x.minY=E,x.maxY=0+.04;for(let Q=0;Q<Hn;Q++)for(let de=0;de<_t;de++){let me=Q*_t+de,te=me*4,se=we[me];M[te]=se,v[me]&&(x.minY=Math.min(x.minY,0+se),x.maxY=Math.max(x.maxY,0+se+.04));let Pe=de&&Z[me-1]>.002?we[me-1]:se,We=de+1<_t&&Z[me+1]>.002?we[me+1]:se,ut=Q&&Z[me-_t]>.002?we[me-_t]:se,at=Q+1<Hn&&Z[me+_t]>.002?we[me+_t]:se;M[te+1]=(We-Pe)/(2*kn),M[te+2]=(at-ut)/(2*kn),M[te+3]=ee[me]}w.needsUpdate=!0;let P=ul((a.effectiveWind-.3)/.65);for(let Q=0;Q<Hn;Q++)for(let de=0;de<_t;de++){let me=Q*_t+de,te=4*me;if(!v[me]||Z[me]<.008){C[te]=C[te+1]=C[te+2]=C[te+3]=0;continue}let se=de&&Z[me-1]>.008?te-4:te,Pe=de+1<_t&&Z[me+1]>.008?te+4:te,We=Q&&Z[me-_t]>.008?te-4*_t:te,ut=Q+1<Hn&&Z[me+_t]>.008?te+4*_t:te,at=se===Pe?0:4/((Pe-se)*kn),wt=We===ut?0:4*_t/((ut-We)*kn);if(C[te]=(M[Pe+1]-M[se+1])*at,C[te+1]=(M[Pe+2]-M[se+2])*at,C[te+2]=(M[ut+1]-M[We+1])*wt,C[te+3]=(M[ut+2]-M[We+2])*wt,P>0&&oe[me]>.095&&-C[te]-C[te+3]>.26){let Bt=a.weight[me]*ul((oe[me]-.095)/.075)*ul((-C[te]-C[te+3]-.26)/.62)*ul((Math.hypot(M[te+1],M[te+2])-.105)/.18)*P;M[te+3]=Math.max(M[te+3],.58*Bt)}}b.needsUpdate=!0;for(let Q=0;Q<ke.length;Q++)_e.array[Q]=Math.max(r.bed[ke[Q]],0+we[ke[Q]]);_e.needsUpdate=!0}ye();function De(){if(!i?.children)return;let B=null,Z=null;for(let ee of i.children)ee.isDirectionalLight&&(!B||ee.intensity>B.intensity)&&(B=ee),ee.isHemisphereLight&&(Z=ee);B&&(U.uSunColor.value.copy(B.color),U.uSunPower.value=B.intensity),Z&&(U.uSkyPower.value=fs(Z.intensity/1.55,.45,1.5))}De();let Te=null,Me=0,Fe=0,Ie=!0,Ge=null,Ze="";function Qe(B,Z,ee){let oe=new oi(B,Z,{minFilter:$t,magFilter:$t,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,type:ee.hdr?Vi:si});return ee.depth&&(oe.depthTexture=new Ys(B,Z,Hi),oe.depthTexture.minFilter=oe.depthTexture.magFilter=ln,oe.depthTexture.name="Water \u2022 refracted opaque depth"),oe.texture.name="Water \u2022 refracted scene",oe}let R=new $e().setRGB(.014,.038,.056),_=new nt,q=new lt,F=new lt,H=null,k=!1,le=100,ie=!1,ve=null;function Re(B,Z,ee,oe){if(!ie||k||!B.getWorldDirection||!e?.getClearColor||!e?.setClearColor||!e?.getClearAlpha){U.uReflectionReady.value=0;return}let we=B.getWorldDirection(new L);if(Math.abs(we.y)>.74){U.uReflectionReady.value=0;return}if(le<1/12&&!oe&&U.uReflectionReady.value)return;let P=pv(B);if(!P){U.uReflectionReady.value=0;return}let Q=Math.min(.46,896/Math.max(1,Z,ee)),de=Math.max(4,Math.floor(Z*Q)),me=Math.max(4,Math.floor(ee*Q));if(!H||H.width!==de||H.height!==me){H?.dispose(),H=null;let ut=Ge?.hdr;for(let at of ut?[!0,!1]:[!1]){let wt=Qe(de,me,{hdr:at,depth:!1});try{e.setRenderTarget(wt);let Bt=e.getContext?.();if(Bt?.checkFramebufferStatus&&Bt.checkFramebufferStatus(Bt.FRAMEBUFFER)!==Bt.FRAMEBUFFER_COMPLETE){e.setRenderTarget(Te),wt.dispose();continue}H=wt;break}catch{e.setRenderTarget(Te),wt.dispose()}}if(!H){k=!0,U.uReflectionReady.value=0;return}H.texture.name="Water \u2022 planar coast reflection"}let te=i.background,se=e.getClearColor(new $e).clone(),Pe=e.getClearAlpha(),We=xe.visible;try{i.background=null,e.setClearColor(0,0),xe.visible=!1,e.setRenderTarget(H),e.state?.buffers?.depth?.setMask?.(!0),e.render(i,P),U.uMirror.value=H.texture,U.uMirrorVP.value.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),U.uReflectionReady.value=1,le=0,ve={width:de,height:me,updateHz:12}}catch{U.uReflectionReady.value=0,k=!0}finally{xe.visible=We,i.background=te,e.setClearColor(se,Pe)}}function pe(B,Z=!1){if(h||!e?.isWebGLRenderer||!B||!m.visible||e.getRenderTarget())return!1;B.updateMatrixWorld(),De();let ee=!q.equals(B.matrixWorld)||!F.equals(B.projectionMatrix);e.getDrawingBufferSize(_);let oe=e.capabilities?.maxTextureSize||1/0,we=Math.min(f,oe/Math.max(1,_.x,_.y)),P=Math.max(1,Math.floor(_.x*we)),Q=Math.max(1,Math.floor(_.y*we)),de=P!==Me||Q!==Fe,me=P+"x"+Q;if(Ze===me||!Z&&!Ie&&!d&&!de&&u<1/19&&!ee)return!1;let te=sv(B,x,P,Q),se=i.background,Pe=[],We=e.getRenderTarget(),ut=e.shadowMap.autoUpdate,at=e.autoClear,wt=e.getScissorTest(),Bt=e.getViewport(new Mt),an=e.getScissor(new Mt);function Sn(Qt){Qt.scissor.set(te.x,te.y,te.width,te.height),Qt.scissorTest=te.width<P||te.height<Q,e.setRenderTarget(Qt)}try{if(m.visible=!1,e.shadowMap.autoUpdate=!1,e.autoClear=!0,U.uNight.value>.5){i.background=R;for(let Se of i.children||[])Se.userData?.waterBackdrop&&Se.visible&&(Pe.push(Se),Se.visible=!1)}if(!Te||de){Te&&(Te.dispose(),Te=null);let Se=!!(e.extensions?.has("EXT_color_buffer_float")||e.extensions?.has("EXT_color_buffer_half_float")),Be=new Set;for(let ft of[Ge,{hdr:Se,depth:!0},{hdr:!1,depth:!0},{hdr:!1,depth:!1}]){if(!ft||Be.has(String(ft.hdr)+ft.depth))continue;Be.add(String(ft.hdr)+ft.depth);let vt;try{vt=Qe(P,Q,ft),Sn(vt);let jt=e.getContext?.();if(jt?.checkFramebufferStatus&&jt.checkFramebufferStatus(jt.FRAMEBUFFER)!==jt.FRAMEBUFFER_COMPLETE){e.setRenderTarget(We),vt.dispose();continue}Te=vt,Ge=ft;break}catch{e.setRenderTarget(We),vt?.dispose()}}if(!Te)return U.uScene.value=U.uDepth.value=y,U.uRefract.value=U.uDepthReady.value=U.uProjectionReady.value=U.uReflectionReady.value=0,Ze=me,g={width:P,height:Q,scale:we,scissor:te,available:!1,reason:"framebuffer-incomplete",depthTexture:!1,estimatedMiB:0},!1;Me=P,Fe=Q,Ze=""}else Sn(Te);e.render(i,B),U.uScene.value=Te.texture,U.uRefract.value=1,U.uCapturePixels.value.set(P,Q),U.uDepth.value=Te.depthTexture||y,B.projectionMatrixInverse&&B.matrixWorld?(U.uClipToWorld.value.multiplyMatrices(B.matrixWorld,B.projectionMatrixInverse),U.uViewToClip.value.copy(B.projectionMatrix),U.uProjectionReady.value=1,U.uDepthReady.value=Te.depthTexture?1:0):U.uDepthReady.value=U.uProjectionReady.value=0;let Qt=P*Q,$n=Te.texture.type===Vi?12:8;return g={width:P,height:Q,scale:we,scissor:te,available:!0,sampledPixels:Qt,shadedPixelUpperBound:te.width*te.height,colorPrecision:Te.texture.type===Vi?"RGBA16F":"RGBA8",depthTexture:!!Te.depthTexture,estimatedMiB:Qt*$n/(1024*1024)},Re(B,P,Q,Z),g.mirror=U.uReflectionReady.value?ve:null,Ie=!1,d=!1,u=0,q.copy(B.matrixWorld),F.copy(B.projectionMatrix),!0}finally{if(e.setRenderTarget(We),e.setViewport(Bt),e.setScissor(an),e.setScissorTest(wt),e.autoClear=at,e.shadowMap.autoUpdate=ut,m.visible=!0,U.uNight.value>.5){i.background=se;for(let Qt of Pe)Qt.visible=!0}}}return{update(B,Z){if(h)return;let ee=o.advance(B,Z);if(!ee.realDelta)return;let oe=ee.delta,we=ee.time-ee.delta;for(;oe>1e-12;){let P=Math.min(.12,oe);oe-=P,we=oe>1e-12?we+P:ee.time,r.advance(P),ye(we),z.update(P,we)}U.uTime.value=ee.time,X(ee.realTime),u+=ee.realDelta,le+=ee.realDelta},setWaveSpeedFactor(B){return o.setFactor(B)},get waveSpeedInfo(){return o.info},disturb(B,Z,ee){return r.disturb(B,Z,ee)},hoverRipple(B,Z){return r.hoverRipple(B,Z)},heightAt:c,get dispersiveInfo(){return{waves:a.info,effectiveWind:a.effectiveWind,removedMean:a.removedMean}},setWind(B){r.setWind(B),U.uWind.value=r.wind},captureRefraction:pe,setRefractionQuality(B){Number.isFinite(B)&&(f=fs(B,.5,1),d=!0,Ze="")},setPlanarReflections(B){ie=!!B,ie?(k=!1,le=100,d=!0):(U.uReflectionReady.value=0,U.uMirror.value=y,H?.dispose(),H=null,ve=null,g&&(g.mirror=null))},get refractionInfo(){return g?{...g,scissor:{...g.scissor}}:null},setLightMode(B){let Z=B==="night"?1:0;U.uNight.value!==Z&&(U.uNight.value=Z,d=!0)},setSunDirection(B,Z,ee){if(B?.isVector3)U.uSun.value.copy(B).normalize();else if([B,Z,ee].every(Number.isFinite))U.uSun.value.set(B,Z,ee).normalize();else return;d=!0,De()},get suspensionInfo(){return I.map((B,Z)=>({...B,center:N[Z].toArray(),inverseR:W[Z].toArray()}))},get sprayInfo(){return z.info},group:m,surface:re,walls:Ae,caustics:xe,mist:fe,dispose(){h||(h=!0,i.remove(m,xe),A.dispose(),ne.dispose(),V.dispose(),Ce.dispose(),$.dispose(),z.dispose(),Te?.dispose(),H?.dispose(),y.dispose())}}}function nu(i,e){if(e===vh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Jr||e===Yo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Jr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ta=class extends zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Su(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ls.extractUrlBase(e);o=ls.resolveURL(c,this.path)}else o=ls.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Xr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Mp){try{o[Rt.KHR_BINARY_GLTF]=new Eu(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Pu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Rt.KHR_MATERIALS_UNLIT:o[h]=new au;break;case Rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Tu(r,this.dracoLoader);break;case Rt.KHR_TEXTURE_TRANSFORM:o[h]=new wu;break;case Rt.KHR_MESH_QUANTIZATION:o[h]=new Au;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function mv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ou=class{constructor(e){this.parser=e,this.name=Rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new $e(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],En);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new As(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bo(u),c.distance=h;break;case"spot":c=new Oo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},au=class{constructor(){this.name=Rt.KHR_MATERIALS_UNLIT}getMaterialType(){return On}extendParams(e,t,n){let s=[];e.color=new $e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],En),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Kt))}return Promise.all(s)}},cu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},lu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new nt(a,a)}return Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},uu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new $e(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],En)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Kt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new $e().setRGB(a[0],a[1],a[2],En),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},gu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new $e().setRGB(a[0],a[1],a[2],En),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Kt)),Promise.all(r)}},xu=class{constructor(e){this.parser=e,this.name=Rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=Rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},vu=class{constructor(e){this.parser=e,this.name=Rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Mu=class{constructor(e){this.parser=e,this.name=Rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},bu=class{constructor(e){this.name=Rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Su=class{constructor(e){this.name=Rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==hi.TRIANGLES&&c.mode!==hi.TRIANGLE_STRIP&&c.mode!==hi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let x=new lt,m=new L,p=new rn,M=new L(1,1,1),T=new ss(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&M.fromBufferAttribute(l.SCALE,v),T.setMatrixAt(v,x.compose(m,p,M));for(let v in l)if(v==="_COLOR_0"){let A=l[v];T.instanceColor=new bi(A.array,A.itemSize,A.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Yt.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Mp="glTF",ea=12,xp={JSON:1313821514,BIN:5130562},Eu=class{constructor(e){this.name=Rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ea,r=new DataView(e,ea),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===xp.JSON){let c=new Uint8Array(e,ea+o,a);this.content=n.decode(c)}else if(l===xp.BIN){let c=ea+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Tu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Cu[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Cu[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=so[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(f)},a,c,En,d)})})}},wu=class{constructor(){this.name=Rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Au=class{constructor(){this.name=Rt.KHR_MESH_QUANTIZATION}},dl=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,M=1-m,T=p-d+h;for(let v=0;v!==a;v++){let A=o[x+v+a],w=o[x+v+l]*u,C=o[g+v+a],O=o[g+v]*u;r[v]=M*A+T*w+m*C+p*O}return r}},gv=new rn,Ru=class extends dl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return gv.fromArray(r).normalize().toArray(r),r}},hi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},so={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_p={9728:ln,9729:$t,9984:xc,9985:Yr,9986:Qs,9987:Ti},yp={33071:Ii,33648:Dr,10497:Di},iu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},xv={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Gs},su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _v(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new vn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pn})),i.DefaultMaterial}function lr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yv(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function vv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Mv(i){let e,t=i.extensions&&i.extensions[Rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ru(t.attributes):e=i.indices+":"+ru(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ru(i.targets[n]);return e}function ru(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Iu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Sv=new lt,Pu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Zs(this.options.manager):this.textureLoader=new zo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return lr(r,a,s),Xi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ls.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=iu[s.type],a=so[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new bt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=iu[s.type],c=so[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,T=t.cache.get(M);T||(x=new c(a,p*f,s.count*f/u),T=new kr(x,f/u),t.cache.add(M,T)),m=new Hr(T,l,d%f/u,g)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),m=new bt(x,l,g);if(s.sparse!==void 0){let p=iu.SCALAR,M=so[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,A=new M(o[1],T,s.sparse.count*p),w=new c(o[2],v,s.sparse.count*l);a!==null&&(m=new bt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,O=A.length;C<O;C++){let b=A[C];if(m.setX(b,w[C*l]),l>=2&&m.setY(b,w[C*l+1]),l>=3&&m.setZ(b,w[C*l+2]),l>=4&&m.setW(b,w[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=_p[d.magFilter]||$t,u.minFilter=_p[d.minFilter]||Ti,u.wrapS=yp[d.wrapS]||Di,u.wrapT=yp[d.wrapT]||Di,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ln&&u.minFilter!==$t,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new hn(x);m.needsUpdate=!0,d(m)}),t.load(ls.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Xi(h,o),h.userData.mimeType=o.mimeType||bv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ts,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wr,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return vn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Rt.KHR_MATERIALS_UNLIT]){let h=s[Rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new $e(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],En),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Kt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=un);let u=r.alphaMode||su.OPAQUE;if(u===su.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===su.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==On&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new nt(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==On&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==On){let h=r.emissiveFactor;a.emissive=new $e().setRGB(h[0],h[1],h[2],En)}return r.emissiveTexture!==void 0&&o!==On&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Kt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Xi(h,r),t.associations.set(h,{materials:e}),r.extensions&&lr(s,h,r),h})}createUniqueName(e){let t=qt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return vp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Mv(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[Rt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=vp(new Nt,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?_v(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,M=c[f];if(m.mode===hi.TRIANGLES||m.mode===hi.TRIANGLE_STRIP||m.mode===hi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new wo(x,M):new Ft(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===hi.TRIANGLE_STRIP?p.geometry=nu(p.geometry,Yo):m.mode===hi.TRIANGLE_FAN&&(p.geometry=nu(p.geometry,Jr));else if(m.mode===hi.LINES)p=new Ro(x,M);else if(m.mode===hi.LINE_STRIP)p=new qs(x,M);else if(m.mode===hi.LINE_LOOP)p=new Co(x,M);else if(m.mode===hi.POINTS)p=new Si(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&vv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Xi(p,r),m.extensions&&lr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&lr(s,h[0],r),h[0];let d=new en;r.extensions&&lr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _n(Zo.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new cs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new lt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ao(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let T=0,v=d.length;T<v;T++){let A=d[T],w=f[T],C=g[T],O=x[T],b=m[T];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let y=n._createAnimationTracks(A,w,C,O,b);if(y)for(let I=0;I<y.length;I++)p.push(y[I])}let M=new No(r,void 0,p);return Xi(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Sv)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Vr:c.length>1?u=new en:c.length===1?u=c[0]:u=new Yt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Xi(u,r),r.extensions&&lr(n,u,r),r.matrix!==void 0){let h=new lt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new en;n.name&&(r.name=s.createUniqueName(n.name)),Xi(r,n),n.extensions&&lr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Xn||d instanceof hn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ps[r.path]===Ps.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Ps[r.path]){case Ps.weights:c=Fi;break;case Ps.rotation:c=Oi;break;case Ps.translation:case Ps.scale:c=Bi;break;default:switch(n.itemSize){case 1:c=Fi;break;case 2:case 3:default:c=Bi;break}break}let u=s.interpolation!==void 0?xv[s.interpolation]:Ws,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Ps[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Iu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Oi?Ru:dl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ev(i,e,t){let n=e.attributes,s=new yn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=Iu(so[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Iu(so[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Wn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function vp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Cu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Pt.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Pt.workingColorSpace}" not supported.`),Xi(i,e),Ev(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?yv(i,e.targets,t):i})}var bp=Object.freeze([Object.freeze({x:6,z:5.05,radius:.94,bubbles:6,grains:10}),Object.freeze({x:8.45,z:-3.1,radius:.96,bubbles:6,grains:10}),Object.freeze({x:1,z:8.4,radius:.72,bubbles:0,grains:6})]),Du=Math.PI*2,hr=(i,e,t)=>Math.max(e,Math.min(t,i)),Tv=i=>hr(i,0,1);function ro(i,e,t){let n=Tv((t-i)/(e-i));return n*n*(3-2*n)}function wv(i){let e=Math.sin(i*12.9898+78.233)*43758.5453123;return e-Math.floor(e)}var Vn=(i,e)=>wv(i*1.173+e*19.19),Av=`
attribute vec4 particleStyle;
uniform float uDrawHeight;
varying float vKind,vAlpha,vSize,vTint;
void main(){
  vec4 eye=modelViewMatrix*vec4(position,1.0);
  gl_Position=projectionMatrix*eye;
  vKind=particleStyle.z;vAlpha=particleStyle.y;vTint=particleStyle.w;
  float p=particleStyle.x*abs(projectionMatrix[1][1])*uDrawHeight*.5;
  if(!isOrthographic)p/=max(.05,-eye.z);
  vSize=clamp(p,mix(1.90,1.03,step(.5,vKind)),10.0);
  gl_PointSize=vSize;
  if(vAlpha<=.0005){gl_Position=vec4(2.0,2.0,2.0,1.0);gl_PointSize=1.;}
}`,Rv=`
uniform float uLight,uTime;
uniform vec3 uTint;
varying float vKind,vAlpha,vSize,vTint;
void main(){
  vec2 q=gl_PointCoord*2.0-1.0;
  float r=length(q),aa=max(.09,1.2/max(1.,vSize));
  float disc=1.-smoothstep(max(.10,.92-aa),1.,r);
  if(disc<.001)discard;
  float a;vec3 color;
  if(vKind<.5){
    // Clear core, bright refracting rim and one small moving highlight;
    // not a white opaque dot or a sprite showing a painted halo.
    float shell=smoothstep(max(.05,.59-aa*.55),.84,r)*disc;
    float angle=6.283185*vTint+.26*sin(uTime*1.9+vTint*13.);
    vec2 key=vec2(cos(angle),sin(angle));
    float glint=pow(max(0.,dot(q/max(.001,r),key)),6.);
    float opposite=max(0.,-dot(q/max(.001,r),key));
    float ring=shell*(.43+.55*glint+.08*opposite);
    float tiny=disc*(.58+.32*glint);
    a=vAlpha*mix(tiny,ring+disc*.038,smoothstep(2.,4.,vSize));
    // A tiny physical glint is brighter than diffuse sediment, not
    // an emissive body. Subpixel bubbles retain one specular sample.
    float highlight=max(.16+.82*glint,.48*(1.-smoothstep(2.,4.,vSize)));
    color=mix(vec3(.52,.72,.73),vec3(1.22,1.39,1.32),highlight);
  }else{
    // Subtle warm mineral fragments and muted organic flecks. No light
    // emission, bloom, or large white foreground 'snow'.
    float spot=disc*(.72+.28*(1.-r));
    a=vAlpha*spot;
    color=mix(vec3(.55,.51,.37),vec3(.69,.72,.62),vTint);
  }
  gl_FragColor=vec4(color*uLight*uTint,clamp(a,0.,.86));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Sp(i,e,t,n=e){let s=[],r=0,o=0;bp.forEach((y,I)=>{for(let N=0;N<y.bubbles;N++){let W=217+71*I+N*11,X=.24+.13*Vn(W,1),U=Math.max(.4,0-n(y.x,y.z)),V=Math.max(2.6,(U-.24)/X);s.push({kind:0,patch:y,seed:W,speed:X,duration:V,period:V+1.7+Vn(W,4)*1.45,offset:V*(N+.36*Vn(W,2))/Math.max(1,y.bubbles),size:.046+.043*Vn(W,5)}),r++}for(let N=0;N<y.grains;N++){let W=541+97*I+N*17,X=y.radius*.8*Math.sqrt(Vn(W,1)),U=Du*Vn(W,2);s.push({kind:1,patch:y,seed:W,ox:Math.cos(U)*X,oz:Math.sin(U)*X,vertical:.16+.58*Vn(W,3),rate:.13+.22*Vn(W,4),size:.013+.014*Vn(W,5),tint:Vn(W,6)}),o++}});let a=s.length,l=new Float32Array(a*3),c=new Float32Array(a*4),u=new Nt,h=new bt(l,3).setUsage(Jt),d=new bt(c,4).setUsage(Jt);u.setAttribute("position",h),u.setAttribute("particleStyle",d);let f={uDrawHeight:{value:720},uLight:{value:1},uTint:{value:new $e(1,1,1)},uTime:{value:0}},g=new tn({uniforms:f,vertexShader:Av,fragmentShader:Rv,transparent:!0,depthTest:!0,depthWrite:!1,blending:ni}),x=new Si(u,g);x.name="Local reef \xB7 underwater air and suspended grains",x.userData.underwaterParticles=!0,x.userData.nonInteractive=!0,x.renderOrder=2,x.frustumCulled=!1,x.castShadow=!1,x.receiveShadow=!1,x.raycast=()=>{};let m=i.children?.find(y=>y.isDirectionalLight&&y.castShadow),p=i.children?.find(y=>y.isHemisphereLight),M=new nt;x.onBeforeRender=y=>{let N=y.getRenderTarget?.()?.height||y.getDrawingBufferSize?.(M)?.y||720;f.uDrawHeight.value=N,f.uLight.value=m||p?hr(.15+.23*(m?.intensity||0)+.15*(p?.intensity||0),.14,1.05):.96,m&&f.uTint.value.setRGB(.82+.18*m.color.r,.82+.18*m.color.g,.82+.18*m.color.b)},i.add(x);let T=(y,I)=>{let N=t?.(y,I);return Number.isFinite(N)?N:0},v=!0,A=0,w=0,C=NaN;function O(y){if(!(!v||!Number.isFinite(y)||y===C)){C=y,f.uTime.value=y,A=w=0;for(let I=0;I<a;I++){let N=s[I],W=N.patch,X,U,V,re,$,xe;if(N.kind===0){let ke=Math.floor((y+N.offset)/N.period),it=y+N.offset-ke*N.period,Ne=N.seed+ke*29.7,G=Du*Vn(Ne,9),ne=.1+.24*Vn(Ne,8),_e=W.x+Math.cos(G)*ne,Ce=W.z+Math.sin(G)*ne,Ae=hr(it/N.duration,0,1),z=Vn(Ne,6)*Du;X=_e+.09*Ae*Math.sin(it*1.73+z)+.17*Ae*Math.cos(G+.6),V=Ce+.09*Ae*Math.cos(it*1.47+z)+.17*Ae*Math.sin(G+.6);let fe=n(X,V),E=T(X,V),ye=n(_e,Ce)+.115,De=fe+.075,Te=E-.105;U=ye+N.speed*it,re=(.6+.18*Vn(Ne,3))*ro(0,.3,it)*(1-ro(N.duration-.7,N.duration,it)),re*=ro(.07,.19,U-fe)*ro(.11,.25,E-U),Te<=De&&(re=0),U=hr(U,Math.min(De,Te),Math.max(De,Te)),$=N.size*(.84+.26*Ae),xe=Vn(Ne,5)}else{let ke=y*N.rate+N.seed*.023;X=W.x+N.ox+.105*Math.sin(ke)+.048*Math.sin(ke*1.8+N.seed),V=W.z+N.oz+.098*Math.cos(ke*1.13)+.052*Math.sin(ke*.61-N.seed);let it=n(X,V),Ne=T(X,V),G=Ne-it,ne=it+.09,_e=Ne-.11;U=it+hr(N.vertical+.055*Math.sin(ke*.91+N.seed),.11,Math.max(.11,G*.72)),re=(.15+.1*N.tint)*(.72+.28*Math.sin(ke*1.39+N.seed)),_e<=ne&&(re=0),re*=ro(.1,.23,Ne-U)*ro(.075,.14,U-it),U=hr(U,Math.min(ne,_e),Math.max(ne,_e)),$=N.size,xe=N.tint}(!Number.isFinite(X+U+V+re)||Math.abs(X)>14-.15||Math.abs(V)>14-.15)&&(X=W.x,V=W.z,U=0-.2,re=0);let Ee=I*3,be=I*4,qe=hr(re,0,.8);l[Ee]=X,l[Ee+1]=U,l[Ee+2]=V,c[be]=$,c[be+1]=qe,c[be+2]=N.kind,c[be+3]=xe,qe>=.012&&(N.kind===0?A++:w++)}h.needsUpdate=!0,d.needsUpdate=!0}}function b(){v&&(v=!1,x.removeFromParent(),u.dispose(),g.dispose())}return O(0),{points:x,update:O,dispose:b,patches:bp,get info(){return{bubbleCapacity:r,grainCapacity:o,activeBubbles:A,activeGrains:w,drawBatches:1,bufferBytes:l.byteLength+c.byteLength,textures:0}}}}var Cv=2*Math.PI;var Yi=i=>Math.max(0,Math.min(1,i)),mn=(i,e,t)=>new L(i,e,t),Iv=mn(0,1,0),Gn=new Yt,Pv=new rn,Ep={},sa=class{constructor(){this.p=[],this.c=[],this.n=[],this.a=[]}add(e,t,n=[0,0],s=null){let r=e.index?e.toNonIndexed():e,o=r.attributes.position,a=r.attributes.normal,l=Ep[t]||(Ep[t]=new $e(t));for(let c=0;c<o.count;c++){let u=o.getX(c),h=o.getY(c),d=o.getZ(c),f=s?s(u,h,d):l;this.p.push(u,h,d),this.c.push(f.r,f.g,f.b),this.n.push(a.getX(c),a.getY(c),a.getZ(c)),this.a.push(n[0],n[1])}r!==e&&r.dispose(),e.dispose()}ell(e,t,n,s=[0,0],r=null,o=null){let a=new Do(1,12,9);a.scale(...t),o&&a.applyQuaternion(o),a.translate(...e),this.add(a,n,s,r)}limb(e,t,n,s,r,o=[0,0]){let a=mn(...t).sub(mn(...e)),l=a.length();if(l<1e-5)return;let c=new Po(s,n,l,7,1);c.applyQuaternion(Pv.setFromUnitVectors(Iv,a.normalize())),c.translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),this.add(c,r,o)}fin(e,t,n,s){let o=e,a=t,l=n,c=[],u=(x,m,p)=>c.push(...x,...m,...p),h=(x,m)=>[x[0],x[1],x[2]+m],d=[o,a,l].map(x=>h(x,.009)),f=[o,a,l].map(x=>h(x,-.009));u(d[0],d[1],d[2]),u(f[2],f[1],f[0]);for(let x=0;x<3;x++){let m=(x+1)%3;u(d[x],f[x],d[m]),u(d[m],f[x],f[m])}let g=new Nt;g.setAttribute("position",new Dt(c,3)),g.computeVertexNormals(),this.add(g,s)}geo(){let e=new Nt;for(let[t,n,s]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["lifePart",this.a,2]])e.setAttribute(t,new Dt(n,s));return e.computeBoundingSphere(),e}},Pp=[{back:"#345a70",lateral:"#91d9d2",belly:"#f5e2aa",fin:"#efb24d",accent:"#426b78",shape:1},{back:"#ad5934",lateral:"#f5b45b",belly:"#ffe8a4",fin:"#a84a31",accent:"#926344",shape:1.17},{back:"#385c62",lateral:"#aad0ae",belly:"#dbdbba",fin:"#728773",accent:"#538a83",shape:.88}];function Dv(i){let e=new sa,t=Pp[i],n=t.shape,s=[t.back,t.lateral,t.belly,t.accent].map(o=>new $e(o)),r=new $e;e.ell([.018,0,0],[.39,.152*n,.116],t.lateral,[0,0],(o,a,l)=>{let c=a/(.152*n);if(r.copy(s[1]).lerp(c>0?s[0]:s[2],c>0?Yi(c*1.35):Yi(-c*1.5)),o<.18&&c>-.22&&c<.82){let u=Math.pow(Math.max(0,Math.cos(o*59+c*.82)),6);r.lerp(s[3],u*(i===1?.72:.36)*(1-Yi(Math.abs(c-.32)*1.4)))}return r}),e.ell([-.32,.013,0],[.155,.062,.046],t.lateral),e.fin([-.365,.02,0],[-.597,.196,.012],[-.5,.006,.005],t.fin),e.fin([-.365,.02,0],[-.5,.006,.005],[-.571,-.145,.013],t.fin),e.fin([.115,.112*n,0],[-.13,.244*n,0],[-.238,.075*n,0],t.back),e.fin([-.11,-.1*n,0],[-.28,-.19*n,0],[-.23,-.046,0],t.fin);for(let o of[-1,1]){let a=o*.086;e.fin([.13,-.04,a],[-.045,-.125,a+o*.065],[.018,.02,a+o*.023],t.fin),e.ell([.279,.04,o*.084],[.033,.035,.02],"#efdfaf"),e.ell([.282,.041,o*.099],[.022,.024,.015],"#102d37")}return e.geo()}function Lv(){let i=new sa,e="#748d98",t="#344c56",n="#dedbcb",s="#718c9a",r="#26363e",o=[[-.415,.024,.022],[-.3,.041,.032],[-.17,.077,.062],[-.04,.087,.081],[.11,.094,.092],[.25,.08,.082],[.38,.048,.057],[.47,.017,.021],[.5,.004,.004]],a=[],l=[],c=16;for(let[f,g,x]of o)for(let m=0;m<c;m++){let p=m/c*Cv;a.push(f,g*Math.cos(p)-.007,x*Math.sin(p))}for(let f=0;f<o.length-1;f++)for(let g=0;g<c;g++){let x=f*c+g,m=f*c+(g+1)%c,p=x+c,M=m+c;l.push(x,m,p,m,M,p)}let u=new Nt;u.setAttribute("position",new Dt(a,3)),u.setIndex(l),u.computeVertexNormals();let h=[e,t,n,r].map(f=>new $e(f)),d=new $e;i.add(u,e,[0,0],(f,g)=>d.copy(h[0]).lerp(g<-.018?h[2]:h[1],g<-.018?Yi((-g-.02)*19):Yi(g*8)*.8)),i.fin([.06,.062,0],[-.07,.194,0],[-.142,.066,0],s),i.fin([-.035,.144,0],[-.07,.194,0],[-.09,.129,0],r),i.fin([-.27,.035,0],[-.316,.077,0],[-.345,.02,0],s),i.fin([-.378,.004,0],[-.5,.155,0],[-.463,.005,0],s),i.fin([-.378,.004,0],[-.463,.005,0],[-.489,-.1,0],e),i.fin([-.463,.107,0],[-.5,.155,0],[-.488,.073,0],r);for(let f of[-1,1]){let g=[.1,-.046,.059*f],x=[-.192,-.09,.186*f],m=[-.082,-.054,.071*f],p=[-.016,-.054,.16*f],M=[g,x,m,g,p,x],T=[];for(let A=0;A<M.length;A+=3){let w=M.slice(A,A+3);T.push(...w.flat(),...w.slice().reverse().map(C=>[C[0],C[1]-.007,C[2]]).flat())}let v=new Nt;v.setAttribute("position",new Dt(T,3)),v.computeVertexNormals(),i.add(v,e,[0,0],(A,w,C)=>d.copy(h[0]).lerp(h[3],Yi((Math.abs(C)-.12)*16))),i.ell([.294,.022,f*.068],[.016,.017,.009],"#253036");for(let A=0;A<4;A++)i.limb([.2-A*.029,.035,f*.082],[.18-A*.027,-.026,f*.082],.0028,.0028,"#425963")}return i.geo()}function Nv(){let i=new sa,e="#c95c34",t="#f3ab6e",n="#ae5138",s="#6d4033",r="#edb67b";i.ell([0,.195,0],[.363,.143,.252],e,[0,0],(o,a,l)=>new $e(e).lerp(new $e("#f48d50"),Yi((a-.21)*7)*.58).lerp(new $e(s),Yi((l+.14)*.9+(-a+.18)*2)*.38)),i.ell([0,.14,.119],[.267,.069,.15],r);for(let o of[-1,1]){for(let g=0;g<4;g++){let x=.09-g*.095,m=1-Math.abs(g-1.5)*.23,p=(g-1.5)*-.097,M=[o*.236,.165,x],T=[o*(.372+.056*m),.184,x+p*.36],v=[o*(.474+.115*m),.083,x+p],A=[o*(.572+.09*m),.022,x+p*1.17],w=[1,(o>0?0:Math.PI)+g*2.34];i.limb(M,T,.045,.038,n,w),i.limb(T,v,.04,.029,e,w),i.limb(v,A,.03,.007,t,w)}let a=o>0?1:.85,l=[o*.231,.166,.1],c=[o*.397,.21,.238],u=[o*(.357+.074*a),.287,.36];i.limb(l,c,.068,.059,s,[2,0]),i.limb(c,u,.069,.058,e,[2,0]),i.ell(u,[.11*a,.095*a,.118*a],e,[2,0]);let h=[o*.399,.29,.443],d=[o*.409,.302,.563],f=[o*.374,.307,.588];i.limb(h,d,.059,.028,e,[2,0]),i.limb(d,f,.029,.004,t,[2,0]),i.limb([o*.373,.322,.409],[o*.303,.348,.49],.043,.029,t,[2,0]),i.limb([o*.303,.348,.49],[o*.318,.329,.54],.031,.005,t,[2,0]),i.limb([o*.104,.253,.151],[o*.117,.339,.214],.029,.024,r),i.ell([o*.117,.347,.216],[.034,.033,.036],"#252e28"),i.ell([o*.123,.36,.232],[.01,.01,.011],"#fff0bf");for(let g=0;g<4;g++)i.limb([o*(.3-g*.014),.204,-.09+g*.061],[o*(.368-g*.009),.22,-.09+g*.065],.039,.005,"#e68b53");for(let g=0;g<4;g++){let x=.115+.073*g,m=.195+.137*Math.sqrt(Math.max(0,1-(x/.363)**2));i.ell([o*x,m,-.043+g*.016],[.016+.006*(g%2),.007,.018],g%2?s:r)}}return i.geo()}function fl(i,e,t){return i.onBeforeCompile=n=>{n.uniforms.lifeTime=t;let s=(e==="crab"?"attribute vec2 lifePart; attribute vec2 scuttle; ":"")+"attribute float reaction;",r=e==="crab"?`
      if(lifePart.x>.5 && lifePart.x<1.5){
        float w=smoothstep(.22,.62,abs(position.x)); float a=lifeTime*14.0+lifePart.y+scuttle.y;
        transformed.x+=w*sin(a)*.105*scuttle.x;
        transformed.y+=w*max(0.0,cos(a))*.09*scuttle.x;
      }
      if(lifePart.x>1.5){
        float w=smoothstep(.16,.55,position.z);
        transformed.y+=w*.023*sin(lifeTime*2.8+scuttle.y+position.x*2.) + w*.080*reaction*(.62+.38*sin(lifeTime*8.));
        transformed.z-=w*.012*sin(lifeTime*2.8+scuttle.y);
      }`:e==="shark"?`
      float w=clamp((.20-position.x)*1.5,0.,1.);
      float beat=lifeTime*4.35+position.x*7.6+1.1*reaction;
      transformed.z+=sin(beat)*w*w*.13;
      transformed.y+=sin(beat*.54+position.z*4.)*.010*smoothstep(.10,.21,abs(position.z));`:`
      float tailW=clamp((.32-position.x)*1.18,0.,1.);
      float beat=lifeTime*5.8+instanceMatrix[3].x*.63+instanceMatrix[3].z*.22+position.x*6.6+1.8*reaction;
      transformed.z+=sin(beat)*tailW*tailW*.164;
      transformed.y+=cos(beat*.50)*tailW*.006;`;n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float lifeTime;
`+s).replace("#include <begin_vertex>",`#include <begin_vertex>
`+r)},i.customProgramCacheKey=()=>"cove-"+e+"-v3",i}var qi=i=>Number.isFinite(i)?i:0,na=(i,e,t)=>Math.max(e,Math.min(t,i)),ia=[{n:8,x:5.55,z:2.1,rx:1.92,rz:1.5,w:.22,phase:.7,depth:.64,size:1.08,col:0},{n:6,x:7.46,z:-.58,rx:1.92,rz:1.14,w:-.18,phase:3,depth:.92,size:.96,col:1},{n:3,x:7.86,z:4.07,rx:1.38,rz:1.62,w:.16,phase:-.4,depth:1.33,size:1.33,col:2},{n:4,x:8.05,z:9.55,rx:1.25,rz:1.38,w:-.22,phase:1.5,depth:.79,size:.94,col:0}],Ds=[{z:2.42,dz:.66,offset:-.96,dx:.5,w:.29,phase:1.1,size:.33},{z:-2.04,dz:.72,offset:-1.32,dx:.49,w:.23,phase:3.1,size:.29},{z:.57,dz:.19,offset:.24,dx:.21,w:.35,phase:.3,size:.27},{z:10.5,dz:.45,offset:-1.15,dx:.39,w:.25,phase:2.2,size:.31}],pl=Pp.map((i,e)=>ia.reduce((t,n)=>t+(n.col===e?n.n:0),0));function Tp(i,e,t,n){let s=Math.floor((e+1)/2),r=e===0?0:e%2?1:-1,o=i.w*t+i.phase-.19*s;n.x=i.x+(i.rx+r*.38*s)*Math.cos(o)+.21*Math.sin(o*2.6+e*.49),n.z=i.z+(i.rz+r*.29*s)*Math.sin(o)+.32*Math.sin(o*1.74+e*.44)}function gl(i,e,t){let n=i(e,t);for(let[s,r,o,a]of jh){let l=Math.hypot(s-e,r-t);l<o+.19&&(n=Math.max(n,i(s,r)+a*(1-.22*Yi(l/o))))}return n}function Uu(i,e){let t=-14,n=14;for(let s=0;s<20;s++){let r=(t+n)/2;i(r,e)>0?t=r:n=r}return(t+n)/2}var Uv=[[0,0],[.57,0],[-.63,0],[0,.27],[0,-.27],[.4,.18],[.4,-.18],[-.52,.27],[-.52,-.27]];function wp(i,e,t,n,s,r,o,a){let l=-1/0,c=1/0;for(let[u,h]of Uv){let d=t+(s*u-r*h)*o,f=n+(r*u+s*h)*o;l=Math.max(l,gl(i,d,f)),c=Math.min(c,qi(e?.(d,f)))}a.low=l+.29*o+.055,a.top=c-.32*o-.055}var dr=1.95,Fv=[[-.52,0],[-.48,.18],[-.48,-.18],[-.25,.19],[-.25,-.19],[-.08,.23],[-.08,-.23],[.12,.18],[.12,-.18],[.32,.11],[.32,-.11],[.5,0],[0,0]];function Ap(i,e){let t=i*.183+.55;e.x=.36+1.03*Math.cos(t)+.13*Math.sin(2*t+.4),e.z=.05+2.83*Math.sin(t)+.1*Math.sin(2*t-.2)}function Rp(i,e,t,n){let s=-1/0,r=1/0;for(let[o,a]of Fv){let l=t.x+(t.hx*o-t.hz*a)*dr,c=t.z+(t.hz*o+t.hx*a)*dr;s=Math.max(s,gl(i,l,c)),r=Math.min(r,qi(e?.(l,c)))}n.low=s+.19*dr+.055,n.top=r-.25*dr-.05}function Cp(i,e){let t=1/0,n=0,s=0,r=.54*i.scale,o=.53*dr;for(let d of[-1,-.5,0,.5,1]){let f=i.x+i.hx*r*d,g=i.z+i.hz*r*d,x=na(((f-e.x)*e.hx+(g-e.z)*e.hz)/o,-1,1),m=f-(e.x+e.hx*o*x),p=g-(e.z+e.hz*o*x),M=m*m+p*p;M<t&&(t=M,n=m,s=p)}let a=Math.sqrt(t),l=i.y-e.y,c=.235*i.scale+.245*dr+.1,u=Math.sqrt(Math.max(0,c*c-l*l));if(a>=u)return!1;a<1e-5?(n=-e.hz,s=e.hx):(n/=a,s/=a);let h=u-a+.015;return i.x+=h*n,i.z+=h*s,!0}function Ip(i,e,t,n){let s=t*e.w+e.phase,r=Math.tanh(Math.sin(s)*2.85);n.z=e.z+r*e.dz+.1*Math.sin(t*.24+e.phase),n.x=Uu(i,n.z)+e.offset+r*e.dx}var ur=mn(0,1,0),Lu=mn(1,0,0),oo=mn(0,0,1),Ov=new lt,Dp={fish:.93,shark:1.35,crab:1.12};function Ls(i,e,t){let n=Yi((t-i)/(e-i));return n*n*(3-2*n)}function ml(i,e,t){let n=(e-i)/Dp[t];return n<0||n>=1?0:Ls(0,.14,n)*(1-Ls(.14,.53,n))+.32*Ls(.53,.67,n)*(1-Ls(.67,1,n))}function Nu(i){let e=new bi(new Float32Array(i),1);return e.setUsage(Jt),e}function Lp(i,e,t){let n=new en;n.name="Cove \xB7 schools, shore crabs and a reef shark",i.add(n);let s=Sp(i,e,t,(F,H)=>gl(e,F,H)),r={value:0},o=typeof document<"u"?document.baseURI:null,a={model:"procedural",schoolCount:ia.length,fishCount:ia.reduce((F,H)=>F+H.n,0),crabCount:Ds.length,sharkCount:1,sharkModel:"procedural"},l=[],c=[];for(let F=0;F<pl.length;F++){let H=Dv(F),k=fl(new vn({vertexColors:!0,roughness:.63,metalness:.035,side:un}),"fish",r),le=Nu(pl[F]);H.setAttribute("reaction",le),c.push(le);let ie=new ss(H,k,pl[F]);ie.name=["Schools \xB7 silver flanks / gold tail","School \xB7 amber reef fish","School \xB7 Barramundi"][F],ie.instanceMatrix.setUsage(Jt),ie.frustumCulled=!1,ie.castShadow=!1,ie.receiveShadow=!0,n.add(ie),l.push(ie)}let u=Lv(),h=fl(new vn({vertexColors:!0,roughness:.6,metalness:.015,side:un}),"shark",r),d=Nu(1);u.setAttribute("reaction",d);let f=new ss(u,h,1);f.name="Blacktip-inspired reef shark",f.instanceMatrix.setUsage(Jt),f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!0,n.add(f);let g=Nv(),x=fl(new vn({vertexColors:!0,roughness:.71,metalness:.045}),"crab",r),m=new ss(g,x,Ds.length);m.name="Shore crabs \xB7 articulated legs and chelae",m.frustumCulled=!1,m.castShadow=!0,m.receiveShadow=!0,m.instanceMatrix.setUsage(Jt);let p=new bi(new Float32Array(Ds.length*2),2);p.setUsage(Jt),g.setAttribute("scuttle",p);let M=Nu(Ds.length);g.setAttribute("reaction",M),n.add(m);let T={x:0,z:0},v={x:0,z:0},A=[],w={low:0,top:0},C=new Int16Array(pl.length),O={x:0,y:0,z:0,hx:1,hz:0,last:-1/0},b=ia.map(()=>-1/0),y=Ds.map(()=>-1/0),I=ia.flatMap((F,H)=>Array.from({length:F.n},(k,le)=>({s:F,k:H,j:le,x:0,y:0,z:0,hx:0,hz:0,scale:F.size,bound:14-F.size,preferred:0,visibleScale:F.size,dirty:!1,last:-1/0,poolIndex:0})));function N(F){let{hx:H,hz:k,scale:le,bound:ie}=F;F.x=na(F.x,-ie,ie),F.z=na(F.z,-ie,ie),wp(e,t,F.x,F.z,H,k,le,w);for(let pe=0;pe<6&&w.top-w.low<.015;pe++)F.x=Math.min(ie,F.x+le*.26),wp(e,t,F.x,F.z,H,k,le,w);let{low:ve,top:Re}=w;F.y=Math.max(ve,Math.min(Re,F.preferred)),F.visibleScale=ve>=Re?1e-5:le}let W=!0,X=0;if(o&&!o.startsWith("about:"))try{let F=new URL("assets/fish.glb",o).href;a.model="loading",new ta().load(F,H=>{let k=null;if(H.scene.traverse(ee=>{!k&&ee.isMesh&&(k=ee)}),!k||!W){a.model="procedural";return}let le=k.geometry.clone();le.rotateY(-Math.PI/2),le.computeBoundingBox();let ie=le.boundingBox.getCenter(new L),ve=le.boundingBox.max.x-le.boundingBox.min.x;if(!Number.isFinite(ve)||ve<=.001){le.dispose(),a.model="procedural";return}le.translate(-ie.x,-ie.y,-ie.z),le.scale(1/ve,1/ve,1/ve),le.computeBoundingSphere();let Re=k.material.clone();Re.metalness=.04,Re.roughness=.85,Re.normalScale&&Re.normalScale.setScalar(.64),Re.color.multiplyScalar(1.25),fl(Re,"fish",r),le.setAttribute("reaction",c[2]);let pe=l[2],B=pe.geometry,Z=pe.material;pe.geometry=le,pe.material=Re,B.dispose(),Z.dispose(),H.scene.traverse(ee=>{ee.isMesh&&(ee.geometry.dispose(),ee.material.dispose())});for(let ee of["map","normalMap","roughnessMap","metalnessMap","aoMap"])Re[ee]&&!A.includes(Re[ee])&&A.push(Re[ee]);a.model="BarramundiFish \u2022 CC0"},void 0,()=>{a.model="procedural"})}catch{a.model="procedural"}if(o&&!o.startsWith("about:"))try{a.sharkModel="loading",new ta().load(new URL("assets/shark.glb",o).href,F=>{let H=null;if(F.scene.traverse(k=>{!H&&k.isMesh&&(H=k)}),H&&W&&H.geometry.getAttribute("color")){let k=f.geometry;f.geometry=H.geometry.clone(),f.geometry.computeBoundingSphere(),k.dispose(),f.geometry.setAttribute("reaction",d),a.sharkModel="Quaternius \u2022 CC0"}else a.sharkModel="procedural";F.scene.traverse(k=>{k.isMesh&&(k.geometry.dispose(),k.material.dispose())})},void 0,()=>{a.sharkModel="procedural"})}catch{a.sharkModel="procedural"}function U(F,H){if(!W)return;X=typeof H=="number"?H:X+qi(F),r.value=X,H=X,s.update(H),Ap(H,T),Ap(H+.08,v);let k=v.x-T.x,le=v.z-T.z,ie=Math.max(1e-4,Math.hypot(k,le)),ve=O;ve.x=T.x,ve.z=T.z,ve.hx=k/ie,ve.hz=le/ie,Rp(e,t,ve,w);for(let B=0;B<7&&w.top-w.low<.025;B++)ve.x=Math.min(14-1.4,ve.x+.25),Rp(e,t,ve,w);ve.y=Math.max(w.low,Math.min(w.top,0-.87-.06*Math.sin(H*.29)));let Re=w.top>w.low?dr:1e-5,pe=ml(ve.last,H,"shark");d.setX(0,pe),d.needsUpdate=!0,Gn.position.set(ve.x,ve.y,ve.z),Gn.scale.setScalar(Re*(1-.11*pe)),Gn.rotation.set(.052*Math.sin(H*.51),-Math.atan2(ve.hz,ve.hx),.022*Math.sin(H*.61),"YXZ"),Gn.updateMatrix(),f.setMatrixAt(0,Gn.matrix),f.instanceMatrix.needsUpdate=!0,C.fill(0);for(let B of I){let{s:Z,k:ee,j:oe}=B;Tp(Z,oe,H,T),Tp(Z,oe,H+.09,v),B.scale=Z.size*(.88+.13*Math.sin((oe+1)*53.3+ee*.42));let we=v.x-T.x,P=v.z-T.z,Q=Math.max(1e-5,Math.hypot(we,P));B.hx=we/Q,B.hz=P/Q,B.bound=14-.83*B.scale,B.x=T.x,B.z=T.z,B.preferred=qi(t?.(T.x,T.z))-Z.depth+.1*Math.sin(.62*H+oe*.9)+.09*Math.sin(Z.w*H+oe),N(B),Cp(B,O)&&N(B)}for(let B=0;B<5;B++){for(let Z of I)Z.dirty=!1;for(let Z=0;Z<I.length;Z++)for(let ee=Z+1;ee<I.length;ee++){let oe=I[Z],we=I[ee],P=we.x-oe.x,Q=we.z-oe.z,de=we.y-oe.y,me=Math.hypot(P,Q),te=(oe.scale+we.scale)*.5;if(Math.abs(de)>.47*te||me>1.3*te)continue;let se=me>1e-5?P/me:Math.cos(Z*3.21+ee*.23),Pe=me>1e-5?Q/me:Math.sin(Z*3.21+ee*.23),We=Math.hypot(.53*(oe.hx*se+oe.hz*Pe),.205*(oe.hx*Pe-oe.hz*se))*oe.scale,ut=Math.hypot(.53*(we.hx*se+we.hz*Pe),.205*(we.hx*Pe-we.hz*se))*we.scale,at=(We+ut)*Math.sqrt(Math.max(0,1-(de/(.47*te))**2))+.035,wt=Math.min(.21*te,Math.max(0,(at-me)*.49));wt<5e-4||(oe.x-=se*wt,oe.z-=Pe*wt,we.x+=se*wt,we.z+=Pe*wt,oe.dirty=we.dirty=!0)}for(let Z of I)Z.dirty&&N(Z),Cp(Z,O)&&N(Z)}for(let B of I){let{s:Z,k:ee,j:oe,x:we,y:P,z:Q,hx:de,hz:me,visibleScale:te}=B,se=ml(B.last,H,"fish"),Pe=ml(b[ee],H,"fish");B.poolIndex=C[Z.col],c[Z.col].setX(B.poolIndex,Math.max(se,.4*Pe)),Gn.position.set(we,P,Q),Gn.scale.setScalar(te*(1-.135*se)),Gn.rotation.set(0,-Math.atan2(me,de),.072*Math.cos(H*.62+oe*.9),"YXZ"),Gn.updateMatrix(),l[Z.col].setMatrixAt(C[Z.col]++,Gn.matrix)}for(let B=0;B<l.length;B++)l[B].instanceMatrix.needsUpdate=!0,c[B].needsUpdate=!0;for(let B=0;B<Ds.length;B++){let Z=Ds[B],ee=Z.size;Ip(e,Z,H,T),Ip(e,Z,H+.065,v);let oe=T.x,we=T.z,P=e(oe,we),Q=.075,de=(e(oe+Q,we)-e(oe-Q,we))/(2*Q),me=(e(oe,we+Q)-e(oe,we-Q))/(2*Q);ur.set(-de,1,-me).normalize();let te=(Uu(e,we+Q)-Uu(e,we-Q))/(2*Q);oo.set(1,0,-te),oo.addScaledVector(ur,-oo.dot(ur)).normalize(),Lu.crossVectors(ur,oo).normalize(),oo.crossVectors(Lu,ur);let se=Math.hypot(v.x-oe,v.z-we)/.065,Pe=ml(y[B],H,"crab");M.setX(B,Pe);let We=ee*(1-.13*Pe);Gn.position.set(oe,P-.01632*We*ur.y+.0016+Math.min(.0018,se*.004),we),Gn.scale.setScalar(We),Gn.quaternion.setFromRotationMatrix(Ov.makeBasis(Lu,ur,oo)),Gn.updateMatrix(),m.setMatrixAt(B,Gn.matrix),p.setXY(B,Math.min(1,se*2.15),B*1.83)}p.needsUpdate=!0,M.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0}let V=[[.025,0,0,.405,.177,.133],[-.48,0,0,.133,.17,.08],[-.045,.145,0,.175,.12,.055],[.04,-.07,.085,.118,.075,.083],[.04,-.07,-.085,.118,.075,.083]],re=[[.045,0,0,.406,.209,.125],[-.407,.015,0,.118,.176,.081],[-.025,.139,0,.175,.103,.045]],$=[[.065,-.008,0,.39,.112,.115],[-.35,0,0,.17,.056,.051],[-.444,.021,0,.084,.158,.052],[-.055,.11,0,.125,.112,.041],[-.064,-.057,.128,.157,.042,.082],[-.064,-.057,-.128,.157,.042,.082]],xe=[[0,.195,0,.372,.15,.26],[.406,.3,.405,.128,.103,.159],[-.406,.3,.405,.128,.103,.159],[.48,.085,-.055,.177,.095,.26],[-.48,.085,-.055,.177,.095,.26]],Ee={},be=new lt,qe=new lt,ke=new ii,it=new ii,Ne=new js,G=mn(0,0,0),ne=mn(0,0,0),_e=mn(0,0,0),Ce=mn(0,0,0),Ae=mn(0,0,0),z=mn(0,0,0),fe=mn(0,0,0),E=mn(0,0,0),ye=mn(0,0,0),De=mn(0,0,0),Te=new nt,Me=mn(0,0,0),Fe=new yn(mn(-14,-10,-14),mn(14,10,14));function Ie(F,H){if(F.direction.y>=-.05)return null;let k=(0-F.origin.y)/F.direction.y;if(k<=0)return null;for(let de=0;de<4;de++)F.at(k,G),k=(qi(t?.(G.x,G.z))-F.origin.y)/F.direction.y;if(k<=0||(F.at(k,G),Math.abs(G.x)>=14||Math.abs(G.z)>=14))return null;let le=G.y-e(G.x,G.z);if(le<.035)return null;let ie=.2;z.set(-(qi(t?.(G.x+ie,G.z))-qi(t?.(G.x-ie,G.z)))/(2*ie),1,-(qi(t?.(G.x,G.z+ie))-qi(t?.(G.x,G.z-ie)))/(2*ie)).normalize();let ve=1/1.333,Re=F.direction.dot(z),pe=Math.sqrt(Math.max(0,1-ve*ve*(1-Re*Re)));ne.copy(F.direction).multiplyScalar(ve).addScaledVector(z,-(ve*Re+pe)).normalize();let B=na(le,.004,4.8),Z=B/Math.max(.28,-ne.y);_e.copy(G).addScaledVector(ne,Z);let ee=ne.x*Z-F.direction.x*B/Math.max(.045,-F.direction.y),oe=ne.z*Z-F.direction.z*B/Math.max(.045,-F.direction.y),we=1;if(H?.isCamera){ye.copy(G).project(H),De.copy(_e).project(H);let de=De.x-ye.x,me=De.y-ye.y;we=Math.min(1,.116/Math.max(Math.abs(de),Math.abs(me),1e-6));let te=14-Math.max(Math.abs(G.x),Math.abs(G.z)),se=Math.max(1.35,3.6*Math.hypot(ee,oe)*we),Pe=Ls(.015,se,te)*Ls(.012,.23,le)*we,We=de*Pe,ut=me*Pe,at=Math.min(1,(We>0?.996-ye.x:.996+ye.x)/(Math.abs(We)+1e-6),(ut>0?.996-ye.y:.996+ye.y)/(Math.abs(ut)+1e-6));return Pe*=Math.max(0,at),Te.set(ye.x+de*Pe,ye.y+me*Pe),Ne.setFromCamera(Te,H),it.copy(Ne.ray),k}let P=14-Math.max(Math.abs(G.x),Math.abs(G.z)),Q=Ls(.015,Math.max(1.35,3.6*Math.hypot(ee,oe)),P)*Ls(.012,.23,le);return it.copy(F),it.origin.x+=ee*Q,it.origin.z+=oe*Q,k}function Ge(F,H,k,le){qe.copy(k).invert(),ke.copy(F).applyMatrix4(qe);let ie=1/Math.max(1e-4,Math.hypot(k.elements[0],k.elements[1],k.elements[2])),ve=le*ie,Re=1/0;for(let[pe,B,Z,ee,oe,we]of H){let P=ee+ve,Q=oe+ve,de=we+ve,me=(ke.origin.x-pe)/P,te=(ke.origin.y-B)/Q,se=(ke.origin.z-Z)/de,Pe=ke.direction.x/P,We=ke.direction.y/Q,ut=ke.direction.z/de,at=Pe*Pe+We*We+ut*ut,wt=me*Pe+te*We+se*ut,Bt=me*me+te*te+se*se-1,an=wt*wt-at*Bt;if(an<0)continue;let Sn=Math.sqrt(an),Qt=(-wt-Sn)/at,$n=(-wt+Sn)/at;Qt>=0?Re=Math.min(Re,Qt):$n>=0&&(Re=Math.min(Re,$n))}return Number.isFinite(Re)?(ke.at(Re,E).applyMatrix4(k),!0):!1}function Ze(F,H){let k=0,le=F.intersectBox(Fe,Ce);if(!le&&!Fe.containsPoint(F.origin))return!1;!Fe.containsPoint(F.origin)&&le&&(k=Math.max(0,Ce.sub(F.origin).dot(F.direction)));for(let ie=k+.1;ie<H-.18;ie+=.19)if(F.at(ie,fe),!(Math.abs(fe.x)>14||Math.abs(fe.z)>14)&&fe.y<gl(e,fe.x,fe.z)-.1)return!0;return!1}function Qe(F,H={}){if(!W||!F?.origin||!F?.direction)return null;let k=H.camera,le=Math.max(1,H.viewportHeight||720),ie=k?.isOrthographicCamera?(k.top-k.bottom)/(k.zoom*le):.035,ve=na(ie*(H.pointerType==="touch"?8:4),.035,.17),Re=Ie(F,k),pe=null;function B(Z,ee,oe,we,P){if(oe.getMatrixAt(we,be),Me.setFromMatrixPosition(be),Math.hypot(be.elements[0],be.elements[1],be.elements[2])<.05)return;let de=Me.y+(Z==="crab"?.19*Math.hypot(be.elements[0],be.elements[1],be.elements[2]):0)<qi(t?.(Me.x,Me.z))-.025,me=de&&Re!=null?it:F;if(!Ge(me,P,be,ve+(de&&Re!=null?.075:0)))return;let te=_e.copy(E).sub(F.origin).dot(F.direction);if(te<=0||pe&&te>=pe.distance)return;let se=_e.copy(E).sub(me.origin).dot(me.direction);se<=0||Ze(me,se)||de&&Re!=null&&Ze(F,Re)||(pe={kind:Z,index:ee,distance:te,owner:Ee})}I.forEach((Z,ee)=>B("fish",ee,l[Z.s.col],Z.poolIndex,Z.s.col===2?re:V)),B("shark",0,f,0,$);for(let Z=0;Z<Ds.length;Z++)B("crab",Z,m,Z,xe);return pe}function R(F){if(!W||F?.owner!==Ee)return!1;let{kind:H,index:k}=F,le=X,ie=Dp[H]+.42;if(H==="fish"){let ve=I[k];if(!ve)return!1;le-ve.last>=ie&&(ve.last=le,b[ve.k]=le)}else if(H==="shark"&&k===0)le-O.last>=ie&&(O.last=le);else if(H==="crab"&&k>=0&&k<y.length)le-y[k]>=ie&&(y[k]=le);else return!1;return!0}function _(F,H){return R(Qe(F,H))}function q(){W=!1,s.dispose(),n.removeFromParent();for(let F of[...l,f,m])F.geometry.dispose(),F.material.dispose(),F.dispose();for(let F of A)F.dispose()}return U(0,0),{update:U,dispose:q,pick:Qe,activate:R,touch:_,group:n,state:a,particles:s}}var xl=3,Ns=22,ra=(Ns+1)*2,Bv=Math.PI*2,oa=(i,e,t)=>Math.max(e,Math.min(t,i)),Zi=(i,e,t)=>i+(e-i)*t;function fr(i,e,t){let n=oa((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Ki(i){let e=Math.sin(i*127.1+311.7)*43758.5453123;return e-Math.floor(e)}var Np=Object.freeze({day:1,dusk:.82,night:.33}),zv=`
attribute vec3 streakTangent;
attribute vec3 streakStyle;
uniform vec2 uViewport;
uniform float uLightOpacity;
varying float vAcross,vAlpha;
void main(){
  vec4 eye=modelViewMatrix*vec4(position,1.);
  vec4 clip=projectionMatrix*eye;
  vec4 tangent=projectionMatrix*(modelViewMatrix*vec4(streakTangent,0.));
  vec2 pixelTangent=(tangent.xy*clip.w-clip.xy*tangent.w)
    /max(1e-5,clip.w*clip.w)*uViewport*.5;
  float tangentLength=length(pixelTangent);
  vec2 normal=vec2(-pixelTangent.y,pixelTangent.x)/max(1e-5,tangentLength);
  // A soft pixel floor keeps a tiny real metre-scale ribbon readable on
  // phone DPR/resolution changes; a strict cap never turns it into a HUD.
  float scale=abs(projectionMatrix[1][1])*uViewport.y*.5/max(.01,abs(clip.w));
  float px=clamp(streakStyle.y*scale,.60,2.05);
  clip.xy+=normal*streakStyle.x*px*2./max(vec2(1.),uViewport)*clip.w;
  gl_Position=clip;
  vAcross=streakStyle.x;
  // An end-on line is allowed to quietly disappear.
  vAlpha=streakStyle.z*uLightOpacity*smoothstep(.25,2.0,tangentLength);
}`,kv=`
varying float vAcross,vAlpha;
void main(){
  float feather=1.-smoothstep(.20,.98,abs(vAcross));
  float alpha=vAlpha*feather;
  if(alpha<.002)discard;
  // Unlit pure white, but semi-transparent and deliberately un-emissive.
  gl_FragColor=vec4(1.,1.,1.,alpha);
  #include <colorspace_fragment>
}`;function Up(i,e,t){let n=new en;n.name="A few threads of onshore breeze",n.userData.nonInteractive=!0,n.userData.excludeFromRefraction=!0;let s=new Float32Array(xl*ra*3),r=new Float32Array(s.length),o=new Float32Array(s.length),a=[];for(let U=0;U<xl;U++)for(let V=0;V<Ns;V++){let re=U*ra+V*2;a.push(re,re+1,re+2,re+1,re+3,re+2)}let l=new Nt,c=new bt(s,3).setUsage(Jt),u=new bt(r,3).setUsage(Jt),h=new bt(o,3).setUsage(Jt);l.setAttribute("position",c),l.setAttribute("streakTangent",u),l.setAttribute("streakStyle",h),l.setIndex(a);let d={uViewport:{value:new nt(1280,720)},uLightOpacity:{value:1}},f=new tn({uniforms:d,vertexShader:zv,fragmentShader:kv,transparent:!0,depthTest:!0,depthWrite:!1,side:un,toneMapped:!1,blending:ni}),g=new Ft(l,f);g.name="Sparse white air trails",g.renderOrder=7,g.castShadow=!1,g.receiveShadow=!1,g.frustumCulled=!1,g.visible=!1,g.raycast=()=>{},g.userData.nonInteractive=!0,g.userData.excludeFromRefraction=!0,g.onBeforeRender=U=>{let V=U.getRenderTarget?.();V?.width&&V?.height?d.uViewport.value.set(V.width,V.height):U.getDrawingBufferSize?.(d.uViewport.value)},n.add(g),i.add(n);let x=[{cycle:10.4,offset:0,zBias:-5.6},{cycle:12.1,offset:6.72,zBias:5.4},{cycle:20.2,offset:11.7,zBias:0}],m=new Float64Array((Ns+1)*3),p=!0,M=NaN,T=1.1,v=.55,A=0,w="day";function C(U){w=Object.hasOwn(Np,U)?U:"day",d.uLightOpacity.value=Np[w]}let O=(U,V)=>{let re=e?.(U,V);return Number.isFinite(re)?re:0},b=(U,V)=>{let re=t?.(U,V);return Number.isFinite(re)?re:0};function y(U){for(let V=U*ra;V<(U+1)*ra;V++)o[V*3+2]=0}function I(U,V){let re=x[U],$=V+re.offset,xe=Math.floor($/re.cycle),Ee=$-xe*re.cycle,be=U*472.1+xe*13.17+53.7,qe=Zi(6,7.3,Ki(be+2));if(Ee>=qe||v<.055)return y(U),!1;let ke=Ee/qe,it=fr(0,.17,ke),G=fr(.01,.14,ke)*(1-fr(.73,1,ke))*fr(.055,.31,v)*Zi(.095,.235,v)*Zi(.83,1.07,Ki(be+4));if(G<.004)return y(U),!1;let ne=Zi(9.25,10.8,Ki(be+8)),_e=Zi(-10.7,-9.4,Ki(be+9)),Ce=ne-_e,Ae=Zi(1.7,3.7,Ki(be+10)),z=Math.min(Ae*it,Ce*ke+.002),fe=re.zBias+Zi(-2.05,2.05,Ki(be+11)),E=Zi(-.115,.115,Ki(be+12)),ye=Ki(be+13)*Bv,De=Zi(.62,1.08,Ki(be+14)),Te=Zi(.026,.059,Ki(be+15));for(let Me=0;Me<=Ns;Me++){let Fe=Me/Ns,Ie=Ce*ke-z*(1-Fe),Ge=Ie/Ce,Ze=ne-Ie,Qe=fe+E*Ie+.38*Math.sin(Ge*4.7+ye)+.15*Math.sin(Ge*11.4-ye*.8),R=O(Ze,Qe),_=Math.max(0,b(Ze,Qe)),q=.42*fr(0,1,oa((-Ze-2)/10,0,1)),F=Math.max(Math.max(0,R)+.36,_+De+q)+.09*Math.sin(Ge*5.5+ye*.64),H=Me*3;m[H]=Ze,m[H+1]=F,m[H+2]=oa(Qe,-14+.5,14-.5)}for(let Me=0;Me<=Ns;Me++){let Fe=Me*3,Ie=Math.max(0,Me-1)*3,Ge=Math.min(Ns,Me+1)*3,Ze=m[Ge]-m[Ie],Qe=m[Ge+1]-m[Ie+1],R=m[Ge+2]-m[Ie+2],_=Math.hypot(Ze,Qe,R);_>1e-6?(Ze/=_,Qe/=_,R/=_):(Ze=-1,Qe=R=0);let q=Me/Ns,F=Math.pow(Math.max(0,Math.sin(q*Math.PI)),.68),H=G*fr(0,.19,q)*(1-fr(.8,1,q)),k=Te*(.24+.76*F)*(.92+.08*Math.sin(q*5.1+ye));for(let le=0;le<2;le++){let ie=(U*ra+Me*2+le)*3;s[ie]=m[Fe],s[ie+1]=m[Fe+1],s[ie+2]=m[Fe+2],r[ie]=Ze,r[ie+1]=Qe,r[ie+2]=R,o[ie]=le?1:-1,o[ie+1]=k,o[ie+2]=H}}return!0}function N(U,V,re=.55,$=w){if(!p||(C($),!Number.isFinite(V)||V===M))return;let xe=Number.isFinite(M)?oa(Number.isFinite(U)?U:0,0,.15):0;M=V;let Ee=oa(Number.isFinite(re)?re:.55,0,1);v+=(Ee-v)*(1-Math.exp(-xe/.32)),T+=xe*(.51+.92*v),A=0;for(let be=0;be<xl;be++)I(be,T)&&A++;c.needsUpdate=!0,u.needsUpdate=!0,h.needsUpdate=!0,g.visible=A>0}function W(U){let V=n.visible;n.visible=!1;try{return U()}finally{n.visible=V}}function X(){p&&(p=!1,i.remove(n),l.dispose(),f.dispose())}return N(0,0,.55,"day"),{group:n,mesh:g,update:N,setLightMode:C,withRefractionProps:W,dispose:X,get info(){return{active:A,capacity:xl,triangles:a.length/3,flowTime:T,effectiveWind:v,lightMode:w,lightOpacity:d.uLightOpacity.value}}}}var Fp="tidal-coast:wave-speed:v1";function _l(i){if(typeof i!="number"&&typeof i!="string"||String(i).trim()==="")return .8;let e=Number(i);return Number.isFinite(e)?Math.round(Math.max(.5,Math.min(1.25,e))*20)/20:.8}function Hv(i){return _l(i).toFixed(2)+"\xD7"}var Fu=()=>globalThis.localStorage;function Ou(i=Fu){try{return _l(i()?.getItem(Fp))}catch{return .8}}function Vv(i,e=Fu){try{let t=e();return t?.setItem?(t.setItem(Fp,String(_l(i))),!0):!1}catch{return!1}}function Op({input:i,output:e,reset:t,onChange:n,storage:s=Fu,initialSpeed:r}){let o=.8;function a(l,c){o=_l(l),i.value=String(Math.round(o*100)),e.value=Hv(o),i.setAttribute("aria-valuetext",o.toFixed(2)+" \u500D"),n(o),c&&Vv(o,s)}return i.oninput=()=>a(Number(i.value)/100,!0),t.onclick=()=>a(.8,!0),a(r===void 0?Ou(s):r,!1),{get speed(){return o},reset:()=>a(.8,!0)}}function Bu(i,e,t=-4.57){i.updateWorldMatrix(!0,!1),i.target.updateWorldMatrix(!0,!1);let n=i.getWorldPosition(new L),s=i.target.getWorldPosition(new L),r=n.clone().sub(s).normalize(),o=i.shadow.camera;o.position.copy(n),o.lookAt(s),o.updateMatrixWorld(!0);let a=new L(1/0,1/0,1/0),l=new L(-1/0,-1/0,-1/0),c=new L,u=new L,h=()=>{u.copy(c).applyMatrix4(o.matrixWorldInverse),a.min(u),l.max(u)};for(let g of[e.min.x,e.max.x])for(let x of[e.min.y,e.max.y])for(let m of[e.min.z,e.max.z])c.set(g,x,m),h(),x>t&&r.y>.08&&(c.addScaledVector(r,-(x-t)/r.y),h());let d=.65,f=2;return o.left=a.x-d,o.right=l.x+d,o.bottom=a.y-d,o.top=l.y+d,o.near=Math.max(.1,-l.z-f),o.far=Math.max(o.near+1,-a.z+f),o.updateProjectionMatrix(),i.shadow.updateMatrices(i),i.shadow.needsUpdate=!0,{left:o.left,right:o.right,bottom:o.bottom,top:o.top,near:o.near,far:o.far}}var aa=Math.atan(1/Math.sqrt(2)),Bp=Math.PI/4,pr=-8.5-.07;function zp(i){let e=new yn(new L(-14,-8.5,-14),new L(14,0+.8,14));return i&&e.union(new yn().setFromObject(i)),e.expandByScalar(.45)}function kp(i){let e=i.getCenter(new L),t=i.getSize(new L).multiplyScalar(.5),n=t.length(),s=Math.max(2.35*n,42),r=new L(Math.cos(aa)*Math.sin(Bp),Math.sin(aa),Math.cos(aa)*Math.cos(Bp));return{center:e,half:t,radius:n,distance:s,position:e.clone().addScaledVector(r,s)}}function Hp(i,e,t,n){let s=Math.max(1,t),r=Math.max(1,n),o=s/r,a=s<700,c=r<475?.88:a?.67:.78,u=a?.88:.85,h=Math.hypot(e.half.x,e.half.z),d=h*Math.sin(aa)+e.half.y*Math.cos(aa),f=Math.hypot(h,e.half.y),g=Math.max(d/c,f/.94,h/(u*o));return Object.assign(i,{left:-g*o,right:g*o,top:g,bottom:-g,near:.1,far:Math.max(200,e.distance+e.radius*4+2*g*Math.max(1,o))}),i.updateProjectionMatrix(),{width:2*g*o,height:2*g,aspect:o,compact:a}}function Vp({windowMs:i=700,smoothingMs:e=550,maxGapMs:t=2e3}={}){let n=null,s=0,r=0,o=null;function a(){n=null,s=0,r=0,o=null}function l(c){if(!Number.isFinite(c))return a(),!0;if(n===null)return n=c,!1;let u=c-n;if(n=c,u<=0||u>t)return s=0,r=0,o=null,!0;if(s+=u,r++,s<i||r<2)return!1;let h=s/r;return o=o===null?h:o+(h-o)*(1-Math.exp(-s/e)),s=0,r=0,!0}return{sample:l,reset:a,get fps(){return o===null?null:1e3/o},get frameMs(){return o}}}function Gp(i,e=!1,t=!1){return e?"\u5DF2\u6682\u505C":t||!Number.isFinite(i)||i<=0?"\u91C7\u6837\u4E2D":i<10?i.toFixed(1):String(Math.round(i))}var ps=(i,e)=>Number.isFinite(i)&&i>0?i:e;function Wp({width:i,height:e,screenWidth:t,screenHeight:n,coarse:s=!1,hoverNone:r=!1,touchPoints:o=0}){let a=Math.min(ps(i,1e4),ps(e,1e4)),l=Math.min(ps(t,1e4),ps(n,1e4));return!!(s&&r&&(o>0||a<=1024)||o>0&&l<=850&&a<=850)}function Xp({width:i,height:e,dpr:t=1,mobile:n=!1,quality:s="auto",autoScale:r=1,maxWidth:o=1/0,maxHeight:a=1/0}){let l=Math.max(1,Math.floor(ps(i,1))),c=Math.max(1,Math.floor(ps(e,1))),u=["auto","clear","fluid"].includes(s)?s:"auto",h=n?{auto:[1.7,135e4],clear:[2.15,225e4],fluid:[1.25,85e4]}:{auto:[l<700?1.5:1.75,1/0],clear:[2.15,85e5],fluid:[1.25,25e5]},[d,f]=h[u],g=Math.min(ps(t,1),d,Math.sqrt(f/(l*c)));u==="auto"&&n&&(g=Math.max(Math.min(g,1),g*Math.min(1,Math.max(.55,r))));let x=Math.min(ps(o,1/0)/l,ps(a,1/0)/c),m=Math.min(g,x),p=Math.max(1,Math.floor(l*m)),M=Math.max(1,Math.floor(c*m));return{mobile:n,quality:u,width:l,height:c,ratio:m,drawWidth:p,drawHeight:M,pixels:p*M,gpuLimited:x<g,budget:f===1/0?null:f}}function qp(){let i=1,e=0,t=0,n=-1/0;function s(){i=1,e=0,t=0,n=-1/0}function r(){e=0,t=0}function o(a,l,c){return!c?.mobile||c.quality!=="auto"||!Number.isFinite(a)||!Number.isFinite(l)?(r(),!1):(a>42?(e++,t=0):a<19?(t++,e=0):r(),e>=3&&l-n>=5500&&c.ratio>1.015&&i>.55?(i=Math.max(.55,i*.88),n=l,r(),!0):t>=7&&l-n>=1e4&&i<.995?(i=Math.min(1,i+.09),n=l,r(),!0):!1)}return{reset:s,clearHistory:r,observe:o,get scale(){return i}}}function Yp({mouseThreshold:i=5,touchThreshold:e=8,maxDurationMs:t=650}={}){let n=new Set,s=null,r=!1;function o(){n.clear(),s=null,r=!1}function a(h,d=!1){if(n.size===0&&(r=!1,s=null),n.add(h.pointerId),n.size!==1||d||h.button!==0){r=!0,s=null;return}r||(s={id:h.pointerId,x:h.clientX,y:h.clientY,time:h.timeStamp,pointerType:h.pointerType})}function l(h){if(!s||s.id!==h.pointerId)return;let d=s.pointerType==="mouse"?i:e;Math.hypot(h.clientX-s.x,h.clientY-s.y)>d&&(r=!0,s=null)}function c(h){if(!n.has(h.pointerId))return!1;l(h);let d=s?h.timeStamp-s.time:1/0,f=!r&&n.size===1&&s?.id===h.pointerId&&d>=0&&d<=t;return n.delete(h.pointerId),s=null,n.size===0&&(r=!1),!!f}function u(h){n.has(h.pointerId)&&(n.delete(h.pointerId),s=null,r=n.size!==0)}return{start:a,move:l,finish:c,cancel:u,reset:o}}function Zp(i,e=1/0){let t=i.filter(n=>n?.hit&&Number.isFinite(n.hit.distance)&&n.hit.distance>=0&&(!Number.isFinite(e)||n.hit.distance<=e+.08)).sort((n,s)=>n.hit.distance-s.hit.distance);for(let n of t)if(n.activate(n.hit)!==!1)return!0;return!1}var zu=Object.freeze(["day","dusk","night"]),ca=Object.freeze({day:Object.freeze({label:"\u65E5\u5149",icon:"sun",hemi:14677247,ground:15910810,hemiPower:1.55,sun:16772557,sunPower:2.35,direction:Object.freeze([-17,28,13]),rim:12905983,rimPower:.66,background:15198172,floor:15066843}),dusk:Object.freeze({label:"\u9EC4\u660F",icon:"dusk",hemi:14731501,ground:13277055,hemiPower:1.02,sun:16757363,sunPower:2.08,direction:Object.freeze([-23,13,-2]),rim:11779309,rimPower:.66,background:14537156,floor:13155249}),night:Object.freeze({label:"\u591C\u665A",icon:"moon",hemi:11387866,ground:6845313,hemiPower:.52,sun:14806015,sunPower:.28,direction:Object.freeze([-17,24,8]),rim:12440302,rimPower:.15,background:395534,floor:1582133})});function ku(i){return zu[(zu.indexOf(i)+1)%zu.length]}function Gv(i=3607209713){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var yl=[[0,[139,151,177]],[.19,[172,170,186]],[.49,[196,152,155]],[.73,[139,124,141]],[1,[91,86,104]]],Wv=i=>i*i*(3-2*i);function Xv(i){for(let e=1;e<yl.length;e++){let[t,n]=yl[e],[s,r]=yl[e-1];if(i<=t){let o=Wv(Math.max(0,Math.min(1,(i-s)/(t-s))));return r.map((a,l)=>a+(n[l]-a)*o)}}return yl.at(-1)[1]}function qv(i,e){i=Math.max(1,i),e=Math.max(1,e);let t=Math.min(1,1440/Math.max(i,e));return{width:Math.max(1,Math.round(i*t)),height:Math.max(1,Math.round(e*t))}}function Kp(i,e,t){let n=qv(e,t);i.width=n.width,i.height=n.height;let s=i.getContext("2d");if(!s)return!1;let r=s.createImageData(n.width,n.height),o=r.data,a=Float32Array.from({length:n.width},(l,c)=>Math.exp(-((((c+.5)/n.width-.3)/.5)**2)));for(let l=0,c=0;l<n.height;l++){let u=(l+.5)/n.height,h=Xv(u),d=.57*Math.exp(-(((u-.375)/.205)**2));for(let f=0;f<n.width;f++,c+=4){let g=d*a[f],x=((Math.imul(f+1,2654435761)^Math.imul(l+1,2246822507))>>>24)/255-.5;o[c]=h[0]+(241-h[0])*g+x,o[c+1]=h[1]+(181-h[1])*g+x,o[c+2]=h[2]+(131-h[2])*g+x,o[c+3]=255}}return s.putImageData(r,0,0),!0}function Yv(i,e){i=Math.max(1,i),e=Math.max(1,e);let t=Math.min(1,1440/Math.max(i,e)),n=Math.max(1,Math.round(i*t)),s=Math.max(1,Math.round(e*t)),r=Math.round(Math.max(24,Math.min(124,i*e/14500))),o=Gv(),a=[];for(let l=0;l<r*12&&a.length<r;l++){let c=o(),u=.015+o()*.465,h=Math.pow(1-u/.48,1.25);if(o()>h)continue;let d=o(),f=(d>.96?1.25:.42+o()*.53)*Math.max(.68,t),g=(d>.96?.78:.28+o()*.28)*(.58+.42*h);a.push({x:c*n,y:u*s,radius:f,alpha:g,tint:o()>.82?"220,218,208":"192,210,231"})}return{width:n,height:s,stars:a}}function jp(i,e,t){let n=Yv(e,t);i.width=n.width,i.height=n.height;let s=i.getContext("2d");if(!s)return!1;let r=s.createLinearGradient(0,0,0,n.height);r.addColorStop(0,"#152338"),r.addColorStop(.22,"#101c2c"),r.addColorStop(.5,"#0a1019"),r.addColorStop(.78,"#06090e"),r.addColorStop(1,"#040609"),s.fillStyle=r,s.fillRect(0,0,n.width,n.height);let o=s.createRadialGradient(n.width*.29,n.height*.43,0,n.width*.29,n.height*.43,n.height*.27);o.addColorStop(0,"rgba(117,79,72,.055)"),o.addColorStop(.48,"rgba(117,79,72,.022)"),o.addColorStop(1,"rgba(117,79,72,0)"),s.fillStyle=o,s.fillRect(0,0,n.width,n.height);for(let a of n.stars)s.fillStyle="rgba("+a.tint+","+a.alpha+")",s.beginPath(),s.arc(a.x,a.y,a.radius,0,Math.PI*2),s.fill();return!0}function Jp(i){i.width=i.height=128;let e=i.getContext("2d");if(!e)return!1;let t=e.createRadialGradient(64,64,8,64,64,64);for(let[n,s]of[[0,1],[.48,.84],[.75,.23],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),!0}var $p=.52,mr=44;function Qp(i,e=14){i.width=i.height=128;let t=i.getContext("2d");if(!t)return!1;let n=t.createImageData(128,128);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=Math.max(0,Math.abs((r+.5)/128*mr-mr/2)-e),a=Math.max(0,Math.abs((s+.5)/128*mr-mr/2)-e),l=Math.hypot(o,a),c=(.3*Math.exp(-((l/.82)**2))+.13*Math.exp(-((l/2.5)**2)))*(1-Math.min(1,Math.max(0,(l-4.5)/2.5)));n.data[(s*128+r)*4+3]=Math.round(255*c)}return t.putImageData(n,0,0),!0}function em(i,e,t,n,s){let r=i.background,o=t.visible,a=n.visible;try{return i.background=e,t.visible=!0,n.visible=!1,s()}finally{i.background=r,t.visible=o,n.visible=a}}function tm({minIntervalMs:i=1600,minScreenTravel:e=46,minWorldTravel:t=.85,maxInWindow:n=4,windowMs:s=2e4,idleGapMs:r=520,probeIntervalMs:o=180}={}){let a=null,l=null,c=-1/0,u=-1/0,h=null,d=[];function f(){a=null,l=null}function g(m){return d=d.filter(p=>m-p<s&&m>=p),d.length}function x(m,{now:p,allowed:M,resolve:T,emit:v}){if(!M||m.pointerType!=="mouse"||m.buttons!==0||m.isPrimary===!1||![m.clientX,m.clientY,p].every(Number.isFinite))return f(),!1;let A={x:m.clientX,y:m.clientY};if(l===null||p-l>r||p<l||!a)return a=A,l=p,!1;if(l=p,Math.hypot(A.x-a.x,A.y-a.y)<e||p-c<o||p-u<i||g(p)>=n)return!1;c=p,a=A;let w;try{w=T()}catch{return!1}if(!w||!Number.isFinite(w.x)||!Number.isFinite(w.z)||h&&Math.hypot(w.x-h.x,w.z-h.z)<t)return!1;try{if(v(w)!==!0)return!1}catch{return!1}return u=p,h={x:w.x,z:w.z},d.push(p),!0}return{move:x,resetMotion:f,get recentCount(){return d.length}}}function nm(i,...e){return!i||e.some(t=>t&&Number.isFinite(t.distance)&&t.distance>=0)?null:{x:i.x,z:i.z}}function im({ray:i,plane:e,out:t,heightAt:n,opaqueDistance:s=1/0,seaY:r,x0:o,x1:a,z0:l,z1:c}){let u=()=>t.x<=o||t.x>=a||t.z<=l||t.z>=c;if(e.constant=-r,!i.intersectPlane(e,t))return null;for(let h=0;h<2;h++){if(u())return null;let d=n(t.x,t.z);if(!Number.isFinite(d)||Math.abs(d-r)>1.2)break;if(e.constant=-d,!i.intersectPlane(e,t))return null}return u()||i.origin.distanceTo(t)>s+.065?null:t}function sm({paused:i,hidden:e,settingsOpen:t,autoRotate:n,cameraIdleMs:s,targetIsCanvas:r}){return!i&&!e&&!t&&!n&&Number.isFinite(s)&&s>260&&r===!0}function rm(i,e,t){return t.some(n=>n.width>0&&n.height>0&&i>=n.left&&i<=n.right&&e>=n.top&&e<=n.bottom)}var Ct=i=>document.getElementById(i),Us=Ct("sea"),la=Ct("state"),Zv={home:'<path d="m3 10 9-7 9 7v10H5V10"/><path d="M9 20v-7h6v7"/>',pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="m8 4 11 8-11 8z"/>',orbit:'<ellipse cx="12" cy="13" rx="9" ry="5" transform="rotate(-23 12 13)"/><path d="m17 3 2 3-4 1"/><circle cx="12" cy="13" r="1.6"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M18 18l1.5 1.5M5 19l1.4-1.4M18 6l1.5-1.5"/>',dusk:'<path d="M2 17h20M5 21h14M6 16a6 6 0 1 1 12 0M12 3v3m-9 4 2 1m14 0 2-1"/>',moon:'<path d="M19.8 15.2A8.6 8.6 0 0 1 8.8 4.1a8.8 8.8 0 1 0 11 11.1Z"/><path d="M16 3v5m-2.5-2.5h5M21 8v3m-1.5-1.5h3"/>',sliders:'<path d="M3 7h6m4 0h8M3 17h11m4 0h3"/><circle cx="11" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>',frame:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>'};function Hu(i,e){i.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+Zv[e]+"</svg>"}document.querySelectorAll("[data-icon]").forEach(i=>Hu(i,i.dataset.icon));function Kv(i){document.body.classList.add("failed"),la.hidden=!1,la.textContent="\u6682\u65F6\u65E0\u6CD5\u7ED8\u5236\u6D77\u5CB8\u3002\u6B64\u7F51\u9875\u9700\u8981 WebGL 2 \u56FE\u5F62\u652F\u6301\u3002\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u65B0\u7248\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u56FE\u5F62\u52A0\u901F\uFF1B\u82E5\u8BBE\u5907\u4E0D\u652F\u6301\uFF0C\u4ECD\u53EF\u5728\u5176\u4ED6\u8BBE\u5907\u67E5\u770B\u3002",window.__diorama={ready:!1,error:String(i)},console.error(i)}function jv(){let i=new il({canvas:Us,antialias:!0,alpha:!1,powerPreference:"high-performance"});i.shadowMap.enabled=!0,i.shadowMap.type=oc,i.outputColorSpace=Kt,i.toneMapping=pc,i.toneMappingExposure=1.04;let e=new To;e.background=new $e(15198172);let t=new cs(-14,14,14,-14,.1,200),n=new Uo(14677247,15910810,1.55);e.add(n);let s=new As(16772557,2.35);s.position.set(-17,28,13),s.castShadow=!0,s.shadow.mapSize.set(1536,1536),s.shadow.normalBias=.025,s.shadow.bias=-22e-5,e.add(s,s.target);let r=new As(12905983,.66);r.position.set(14,10,-18),e.add(r);let o=new Ft(new Ui(450,450),new vn({color:15066843,roughness:1,metalness:0}));o.rotation.x=-Math.PI/2,o.position.y=pr,o.receiveShadow=!0,e.add(o);let a=e.background,l=document.createElement("canvas"),c=document.createElement("canvas"),u=null,h="",d=Jp(c)?new ws(c):null;d&&(d.colorSpace=Kt);let f=new Ft(new Ui(78,78),new On({color:ca.night.floor,map:d,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:d?.isTexture?.7:0}));f.rotation.x=-Math.PI/2,f.position.y=pr,f.receiveShadow=!1,f.visible=!1,f.renderOrder=-1,f.userData.waterBackdrop=!0,e.add(f);let g=new Ft(f.geometry,new vn({color:ca.dusk.floor,roughness:1,metalness:0,map:d,transparent:!0,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.y=pr,g.receiveShadow=!0,g.visible=!1,g.renderOrder=-1,g.userData.waterBackdrop=!0,e.add(g);let x=document.createElement("canvas"),m=Qp(x,14)?new ws(x):null;m&&(m.colorSpace=Kt);let p=new Ft(new Ui(mr,mr),new On({color:16777215,map:m,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:m?1:0}));p.rotation.x=-Math.PI/2,p.position.y=pr+.012,p.visible=!1,p.renderOrder=0,p.userData.waterBackdrop=!0,e.add(p);function M(Se,Be,ft){let vt=Se+":"+Be+"x"+ft;if(vt!==h){if(!(Se==="night"?jp:Kp)(l,Be,ft))return e.background=a,!1;u||(u=new ws(l),u.colorSpace=Kt,u.generateMipmaps=!1,u.minFilter=$t),u.needsUpdate=!0,h=vt}return e.background=u,!0}function T(Se,Be){let ft=M("dusk",Se,Be)&&!!d;g.visible=ft,o.visible=!ft,ft||(e.background=a)}let v=document.createElement("canvas");v.width=v.height=128;let A=v.getContext("2d"),w=null;if(A){let Se=A.createRadialGradient(64,64,10,64,64,64);Se.addColorStop(0,"rgba(39,46,39,.37)"),Se.addColorStop(.55,"rgba(39,46,39,.24)"),Se.addColorStop(1,"rgba(39,46,39,0)"),A.fillStyle=Se,A.fillRect(0,0,128,128);let Be=new Ft(new Ui(28*1.54,28*1.54),new On({map:new ws(v),transparent:!0,depthWrite:!1}));Be.rotation.x=-Math.PI/2,Be.position.set(.3,pr+.017,.25),e.add(Be),w=Be}let C=Ou(),O=sp(e),b=gp(e,i,Ln,{initialWaveSpeedFactor:C}),y=Lp(e,Ln,(Se,Be)=>b.heightAt(Se,Be));O.setWaveSampler?.((Se,Be)=>b.heightAt(Se,Be));let I=Up(e,Ln,(Se,Be)=>b.heightAt(Se,Be));b.setSunDirection?.(s.position),b.setLightMode?.("day"),b.setPlanarReflections?.(!1);let N=zp(O.root),W=kp(N);t.position.copy(W.position),t.lookAt(W.center);let X=new ol(t,Us);X.target.copy(W.center),X.enableDamping=!0,X.dampingFactor=.095,X.enablePan=!1,X.rotateSpeed=.62,X.zoomSpeed=.95,X.minPolarAngle=Math.PI*.12,X.maxPolarAngle=Math.PI*.48,X.minZoom=.68,X.maxZoom=3.5,X.autoRotateSpeed=.7,X.touches.ONE=Ei.ROTATE,X.touches.TWO=Ei.DOLLY_PAN,X.update(),X.saveState();let U=Bu(s,N,o.position.y),V=2,re,$,xe=!1,Ee="day",be=!1,qe=0,ke=.55,it=C,Ne=!1,G=!1,ne="auto",_e=Vp(),Ce=qp(),Ae=Yp(),z=tm();function fe(){let Se=Ct("fps-hud");Se.hidden=!G,G&&(Ct("fps-output").value=Gp(_e.fps,xe,document.hidden))}let E=i.getContext(),ye=E.getParameter(E.MAX_VIEWPORT_DIMS),De=E.getParameter(E.MAX_RENDERBUFFER_SIZE),Te=Math.min(i.capabilities.maxTextureSize,De,ye[0]),Me=Math.min(i.capabilities.maxTextureSize,De,ye[1]),Fe=matchMedia("(pointer: coarse)"),Ie=matchMedia("(hover: none)"),Ge=()=>({screenWidth:window.screen?.width,screenHeight:window.screen?.height}),Ze=0,Qe=0,R="",_=!1;function q(){if(!$)return;let Se=b.refractionInfo,ft=($.mobile?"\u89E6\u5C4F\u8BBE\u5907":"\u7535\u8111\u6D4F\u89C8\u5668")+($.gpuLimited?" \xB7 \u8BBE\u5907\u9650\u5E45":"")+($.mobile&&ne==="auto"&&Ce.scale<.995?" \xB7 \u81EA\u9002\u5E94":"")+(Se&&!Se.available?" \xB7 \u6C34\u4F53\u517C\u5BB9\u56DE\u9000":Se&&(Se.colorPrecision==="RGBA8"||!Se.depthTexture)?" \xB7 \u517C\u5BB9\u7F13\u51B2":""),vt=Ct("render-device");vt.textContent!==ft&&(vt.textContent=ft)}function F(){let Se=Ct("stage").getBoundingClientRect(),Be=Math.max(1,Math.floor(Se.width||innerWidth)),ft=Math.max(1,Math.floor(Se.height||innerHeight)),vt=devicePixelRatio||1,jt=Wp({width:Be,height:ft,...Ge(),coarse:Fe.matches,hoverNone:Ie.matches,touchPoints:navigator.maxTouchPoints||0}),ui=[Be,ft,vt,jt].join("x");ui!==R&&(R=ui,Ce.reset(),Ae.reset(),z.resetMotion(),_e.reset(),fe()),(Be!==Ze||ft!==Qe||!re)&&(Ze=Be,Qe=ft,re=Hp(t,W,Ze,Qe),Ee==="night"?M("night",Ze,Qe):Ee==="dusk"&&T(Ze,Qe));let Qn=Xp({width:Ze,height:Qe,dpr:vt,mobile:jt,quality:ne,autoScale:Ce.scale,maxWidth:Te,maxHeight:Me}),gn=!$||Qn.ratio!==$.ratio||Qn.width!==$.width||Qn.height!==$.height;$=Qn,document.body.classList.toggle("mobile-viewer",jt),gn&&(i.setDrawingBufferSize(Ze,Qe,$.ratio),V=2),Ct("render-resolution").value=i.domElement.width+" \xD7 "+i.domElement.height,q()}function H(){_||(_=!0,requestAnimationFrame(()=>{_=!1,F()}))}Ct("render-quality").value="auto",Ct("render-quality").onchange=()=>{ne=Ct("render-quality").value,Ce.reset(),_e.reset(),fe(),F()},Ct("fps-toggle").checked=!1,Ct("fps-toggle").onchange=()=>{G=Ct("fps-toggle").checked,fe()},fe(),F(),addEventListener("resize",H,{passive:!0}),addEventListener("orientationchange",H,{passive:!0}),window.visualViewport?.addEventListener("resize",H,{passive:!0}),Fe.addEventListener?.("change",H),Ie.addEventListener?.("change",H);let k=Ct("fullscreen-button");document.fullscreenEnabled&&document.documentElement.requestFullscreen&&(k.hidden=!1,k.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(Se){k.textContent="\u65E0\u6CD5\u5F00\u542F\u5168\u5C4F",console.warn(Se)}},document.addEventListener("fullscreenchange",()=>{k.textContent=document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F\u89C2\u770B",H()}));let le=(Se,Be)=>Ct(Se).setAttribute("aria-pressed",String(Be)),ie=()=>!Ct("panel").hidden;function ve(Se){Ct("panel").hidden=!Se,Ct("controls").setAttribute("aria-expanded",String(Se))}Ct("controls").onclick=()=>ve(!ie()),Ct("hide").onclick=()=>{be=!be,document.body.classList.toggle("clean",be),le("hide",be),Ct("hide").querySelector("span").textContent=be?"\u754C\u9762":"\u51C0\u89C8",be&&ve(!1)},Ct("reset").onclick=()=>{Ne=!1,X.autoRotate=!1,le("orbit",!1),X.enableDamping=!1,X.reset(),X.target.copy(W.center),t.position.copy(W.position),t.zoom=1,t.updateProjectionMatrix(),X.update(),X.enableDamping=!0},Ct("pause").onclick=()=>{xe=!xe,_e.reset(),Ce.clearHistory(),Ae.reset(),z.resetMotion(),fe(),le("pause",xe),Ct("pause").querySelector("span").textContent=xe?"\u7EE7\u7EED":"\u6682\u505C",Hu(Ct("pause").querySelector("i"),xe?"play":"pause")},Ct("orbit").onclick=()=>{Ne=!Ne,X.autoRotate=Ne,le("orbit",Ne)};function Re(Se){Ee=Se;let Be=ca[Se],ft=Se==="night";document.body.classList.toggle("night",Se==="dusk"),document.body.classList.toggle("moonlight",ft);let vt=Ct("light"),jt=ca[ku(Se)];vt.querySelector("span").textContent=Be.label,Hu(vt.querySelector("i"),Be.icon),vt.title="\u5F53\u524D"+Be.label+"\uFF0C\u5207\u6362\u81F3"+jt.label,vt.setAttribute("aria-label",vt.title),n.color.setHex(Be.hemi),n.groundColor.setHex(Be.ground),n.intensity=Be.hemiPower,s.color.setHex(Be.sun),s.intensity=Be.sunPower,s.position.set(...Be.direction),s.shadow.intensity=ft?$p:1,r.color.setHex(Be.rim),r.intensity=Be.rimPower,U=Bu(s,N,pr),o.visible=!ft,g.visible=!1,f.visible=ft,p.visible=ft,w&&(w.visible=!ft),a.setHex(Be.background),o.material.color.setHex(Be.floor),ft?M("night",Ze,Qe):Se==="dusk"?T(Ze,Qe):e.background=a,document.querySelector('meta[name="theme-color"]')?.setAttribute("content",ft?"#06090e":Se==="dusk"?"#8b97b1":"#e7e7dc"),b.setLightMode?.(Se),b.setSunDirection?.(s.position),I.setLightMode(Se),V=2}Ct("light").onclick=()=>Re(ku(Ee)),Ct("wind").oninput=()=>{ke=Number(Ct("wind").value)/100,Ct("windval").value=Math.round(ke*100)+"%",b.setWind(ke)},b.setWind(ke),Op({input:Ct("wave-speed"),output:Ct("wave-speed-value"),reset:Ct("wave-speed-reset"),initialSpeed:C,onChange:Se=>{it=Se,b.setWaveSpeedFactor(Se)}}),addEventListener("keydown",Se=>{Se.repeat||Se.ctrlKey||Se.metaKey||Se.altKey||["INPUT","TEXTAREA","SELECT","BUTTON","A","SUMMARY"].includes(Se.target.tagName)||(Se.code==="KeyH"&&Ct("hide").click(),Se.code==="KeyR"&&Ct("reset").click(),Se.code==="Space"&&(Se.preventDefault(),Ct("pause").click()),Se.code==="Escape"&&ve(!1))});let pe=new js,B=new In(new L(0,1,0),-0),Z=new L,ee=0,oe=0,we=0,P=performance.now(),Q=()=>{P=performance.now(),z.resetMotion()};for(let Se of["start","change","end"])X.addEventListener(Se,Q);let de=[...document.querySelectorAll(".hud,.quiet,#state")],me=Se=>rm(Se.clientX,Se.clientY,de.map(Be=>Be.getBoundingClientRect()));function te(Se){let Be=Us.getBoundingClientRect();if(Be.width<1||Be.height<1||Se.clientX<Be.left||Se.clientX>Be.right||Se.clientY<Be.top||Se.clientY>Be.bottom)return null;let ft=new nt((Se.clientX-Be.left)/Be.width*2-1,1-(Se.clientY-Be.top)/Be.height*2);return t.updateMatrixWorld(),pe.setFromCamera(ft,t),{camera:t,viewportHeight:Be.height,pointerType:Se.pointerType,ndc:ft,screen:ft}}function se(Se){return im({ray:pe.ray,plane:B,out:Z,heightAt:b.heightAt,opaqueDistance:Se,seaY:0,x0:-14,x1:14,z0:-14,z1:14})}function Pe(Se){if(me(Se))return null;let Be=te(Se);if(!Be)return null;let ft=O.occlusionDistance?.(pe)??1/0,vt=se(ft);if(!vt)return null;let jt=O.pickInteraction?.(pe),ui=y.pick?.(pe.ray,Be);return nm(vt,jt,ui)}Us.addEventListener("pointermove",Se=>{let Be=performance.now(),ft=sm({paused:xe,hidden:document.hidden,settingsOpen:ie(),autoRotate:Ne,cameraIdleMs:Be-P,targetIsCanvas:Se.target===Us});z.move(Se,{now:Be,allowed:ft,resolve:()=>Pe(Se),emit:vt=>b.hoverRipple?.(vt.x,vt.z)===!0})&&we++},{passive:!0}),Us.addEventListener("pointerleave",()=>z.resetMotion(),{passive:!0}),Us.addEventListener("pointerdown",Se=>{z.resetMotion();let Be=ie();Ae.start(Se,Be),Be&&ve(!1)},{capture:!0}),addEventListener("pointermove",Se=>Ae.move(Se),{capture:!0,passive:!0}),addEventListener("pointercancel",Se=>{Ae.cancel(Se),z.resetMotion()},{capture:!0,passive:!0}),addEventListener("blur",()=>{Ae.reset(),z.resetMotion()}),addEventListener("pointerup",Se=>{if(!Ae.finish(Se)||xe||document.hidden)return;let Be=te(Se);if(!Be)return;let ft=1/0,vt=null,jt=null;try{ft=O.occlusionDistance?.(pe)??1/0,vt=O.pickInteraction?.(pe)??null}catch(gn){console.warn("Terrain interaction unavailable:",gn)}try{jt=y.pick?.(pe.ray,Be)??null}catch(gn){console.warn("Life interaction unavailable:",gn)}let ui=[{hit:vt,activate:gn=>O.triggerInteraction?.(gn,qe)??!1},{hit:jt,activate:gn=>y.activate?.(gn)??!1}];try{if(Zp(ui,ft)){oe++;return}}catch(gn){console.warn("Interaction cancelled:",gn)}let Qn=se(ft);Qn&&b.disturb(Qn.x,Qn.z)!==!1&&ee++},{capture:!0,passive:!0});let We=0,ut=0,at=performance.now(),wt=0;document.addEventListener("visibilitychange",()=>{at=performance.now(),_e.reset(),Ce.clearHistory(),Ae.reset(),z.resetMotion(),fe()});let Bt={ready:!0,threeRevision:"180",camera:t,scene:e,renderer:i,terrain:O,water:b,life:y,windStreaks:I,controls:X,get state(){return{paused:xe,evening:Ee==="dusk",night:Ee==="night",lightMode:Ee,wind:ke,waveSpeed:it,waveSpeedInfo:b.waveSpeedInfo,windStreaks:I.info,auto:Ne,t:qe,taps:ee,interactionHits:oe,hoverRipples:we,frames:We,refractionFrames:wt,width:Ze,height:Qe,profile:{...$},refraction:b.refractionInfo??null,pixelRatio:i.getPixelRatio(),drawingBufferWidth:i.domElement.width,drawingBufferHeight:i.domElement.height,shadowProjection:{...U},shadowMapSize:s.shadow.mapSize.toArray(),world:{x:[-14,14],z:[-14,14],baseY:-8.5,seaY:0,cell:.2,grid:Kn},frame:{...re,center:W.center.toArray(),bounds:[N.min.toArray(),N.max.toArray()]},frameMs:_e.frameMs,fps:_e.fps,fpsHud:G,drawCalls:i.info.render.calls,triangles:i.info.render.triangles}}};window.__diorama=Bt,Us.addEventListener("webglcontextlost",Se=>{Se.preventDefault(),document.body.classList.add("failed"),la.hidden=!1,la.textContent="\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u4E2D\u65AD\u3002\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\uFF1B\u82E5\u624B\u673A\u8F83\u6162\uFF0C\u53EF\u5728\u8BBE\u7F6E\u9009\u62E9\u6D41\u7545\u6863\u3002",Bt.ready=!1,_e.reset(),fe()});let an=()=>b.captureRefraction(t,V>0),Sn=()=>O.withRefractionProps?O.withRefractionProps(an):an(),Qt=()=>I.withRefractionProps(Sn),$n=Se=>{if(!Bt.ready)return;if(requestAnimationFrame($n),document.hidden){at=Se;return}ut=Math.max(0,Se-at),at=Se;let Be=Math.min(.05,ut*.001);X.autoRotate=Ne&&!xe,X.update(Be),xe||(qe+=Be,b.update?.(Be,qe),O.update?.(Be,qe),y.update?.(Be,qe),I.update(Be,qe,ke,Ee)),b.captureRefraction&&(Ee==="dusk"&&g.visible?em(e,a,o,g,Qt):Qt())&&(wt++,V=Math.max(0,V-1)),i.render(e,t),We++,We===1&&(la.hidden=!0,q()),!xe&&_e.sample(Se)&&(Ce.observe(_e.frameMs,Se,$)&&(F(),_e.reset()),fe(),q())};requestAnimationFrame($n)}try{jv()}catch(i){Kv(i)}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
