var Bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Oi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$d=0,Sh=1,Qd=2;var wh=1,_c=2,Ji=3,Gn=0,Kn=1,ln=2,Ms=0,pi=1,eo=2,Eh=3,Th=4,Mc=5,Li=100,ef=101,tf=102,nf=103,sf=104,rf=200,lr=201,af=202,of=203,tc=204,nc=205,cf=206,lf=207,hf=208,uf=209,df=210,ff=211,pf=212,mf=213,gf=214,bc=0,Sc=1,wc=2,$s=3,Ec=4,Tc=5,Ac=6,Rc=7,Ah=0,xf=1,vf=2,bs=0,yf=1,_f=2,Mf=3,Cc=4,bf=5,Sf=6,wf=7,uh="attached",Ef="detached",Rh=300,hr=301,ur=302,Pc=303,Ic=304,to=306,Wi=1e3,Vi=1001,qr=1002,cn=1003,Dc=1004;var dr=1005;var $t=1006,oa=1007;var gi=1008;var Fn=1009,Ch=1010,Ph=1011,ca=1012,Lc=1013,$i=1014,oi=1015,Qi=1016,Nc=1017,Fc=1018,la=1020,Ih=35902,Dh=35899,Lh=1021,Nh=1022,Un=1023,Yr=1026,ha=1027,ua=1028,Uc=1029,Fh=1030,Oc=1031;var Bc=1033,no=33776,io=33777,so=33778,ro=33779,zc=35840,kc=35841,Hc=35842,Vc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,Zc=37810,Kc=37811,jc=37812,Jc=37813,$c=37814,Qc=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,al=36492,ol=36494,cl=36495,ll=36283,hl=36284,ul=36285,dl=36286;var Qs=2300,er=2301,ec=2302,dh=2400,fh=2401,ph=2402,Tf=2500;var Uh=0,ao=1,da=2,Af=3200,Rf=3201;var Oh=0,Cf=1,Bi="",nn="srgb",Nn="srgb-linear",La="linear",Vt="srgb";var Js=7680;var mh=519,Pf=512,If=513,Df=514,Bh=515,Lf=516,Nf=517,Ff=518,Uf=519,ic=35044,sn=35048;var zh="300 es",Ii=2e3,Na=2001;var Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pd=1234567,Ia=Math.PI/180,tr=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function kh(i,e){return(i%e+e)%e}function Hm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Vm(i,e,t){return i!==e?(t-i)/(e-i):0}function Da(i,e,t){return(1-t)*i+t*e}function Gm(i,e,t,n){return Da(i,e,1-Math.exp(-t*n))}function Wm(i,e=1){return e-Math.abs(kh(i,e*2)-e)}function Xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ym(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zm(i,e){return i+Math.random()*(e-i)}function Km(i){return i*(.5-Math.random())}function jm(i){i!==void 0&&(pd=i);let e=pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jm(i){return i*Ia}function $m(i){return i*tr}function Qm(i){return(i&i-1)===0&&i!==0}function eg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ng(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var oo={DEG2RAD:Ia,RAD2DEG:tr,generateUUID:Di,clamp:Et,euclideanModulo:kh,mapLinear:Hm,inverseLerp:Vm,lerp:Da,damp:Gm,pingpong:Wm,smoothstep:Xm,smootherstep:qm,randInt:Ym,randFloat:Zm,randFloatSpread:Km,seededRandom:jm,degToRad:Jm,radToDeg:$m,isPowerOfTwo:Qm,ceilPowerOfTwo:eg,floorPowerOfTwo:tg,setQuaternionFromProperEuler:ng,normalize:Ht,denormalize:Pi},tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-o,p=l*d+c*f+u*g+h*x,b=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let R=Math.sqrt(w),T=Math.atan2(R,p*b);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}let y=o*b;if(l=l*m+d*y,c=c*m+f*y,u=u*m+g*y,h=h*m+x*y,m===1-o){let R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new U,md=new pn,Mt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],b=s[1],w=s[4],y=s[7],R=s[2],T=s[5],P=s[8];return r[0]=a*x+o*b+l*R,r[3]=a*m+o*w+l*T,r[6]=a*p+o*y+l*P,r[1]=c*x+u*b+h*R,r[4]=c*m+u*w+h*T,r[7]=c*p+u*y+h*P,r[2]=d*x+f*b+g*R,r[5]=d*m+f*w+g*T,r[8]=d*p+f*y+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(zl.makeScale(e,t)),this}rotate(e){return this.premultiply(zl.makeRotation(-e)),this}translate(e,t){return this.premultiply(zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zl=new Mt;function Hh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=Zr("canvas");return i.style.display="block",i}var gd={};function Kr(i){i in gd||(gd[i]=!0,console.warn(i))}function Bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xd=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ig(){let i={enabled:!0,workingColorSpace:Nn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Vt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Vt&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nn]:{primaries:e,whitePoint:n,transfer:La,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var Rt=ig();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ir,sc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ir===void 0&&(Ir=Zr("canvas")),Ir.width=e.width,Ir.height=e.height;let s=Ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sg=0,jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kl(s[a].image)):r.push(kl(s[a]))}else r=kl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rg=0,Hl=new U,yn=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=$t,a=gi,o=Un,l=Fn,c=i.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Di(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Rh;yn.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(f+1)/2,R=(p+1)/2,T=(u+d)/4,P=(h+x)/4,O=(g+m)/4;return w>y&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=P/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=O/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=P/r,s=O/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-x)/b,this.z=(d-u)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new yn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fa=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ai):Ai.fromBufferAttribute(r,a),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),Io.subVectors(this.max,Sa),Dr.subVectors(e.a,Sa),Lr.subVectors(e.b,Sa),Nr.subVectors(e.c,Sa),Rs.subVectors(Lr,Dr),Cs.subVectors(Nr,Lr),Ys.subVectors(Dr,Nr);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-Ys.z,Ys.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,Ys.z,0,-Ys.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-Ys.y,Ys.x,0];return!Vl(t,Dr,Lr,Nr,Io)||(t=[1,0,0,0,1,0,0,0,1],!Vl(t,Dr,Lr,Nr,Io))?!1:(Do.crossVectors(Rs,Cs),t=[Do.x,Do.y,Do.z],Vl(t,Dr,Lr,Nr,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new U,new U,new U,new U,new U,new U,new U,new U],Ai=new U,Po=new Rn,Dr=new U,Lr=new U,Nr=new U,Rs=new U,Cs=new U,Ys=new U,Sa=new U,Io=new U,Do=new U,Zs=new U;function Vl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zs.fromArray(i,r);let o=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),u=n.dot(Zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ag=new Rn,wa=new U,Gl=new U,ni=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ag.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Gl)),this.expandByPoint(wa.copy(e.center).sub(Gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ls=new U,Wl=new U,Lo=new U,Ps=new U,Xl=new U,No=new U,ql=new U,mi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wl.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Ps.copy(this.origin).sub(Wl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Lo),o=Ps.dot(this.direction),l=-Ps.dot(Lo),c=Ps.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Wl).addScaledVector(Lo,d),f}intersectSphere(e,t){ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,s,r){Xl.subVectors(t,e),No.subVectors(n,e),ql.crossVectors(Xl,No);let a=this.direction.dot(ql),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ps.subVectors(this.origin,e);let l=o*this.direction.dot(No.crossVectors(Ps,No));if(l<0)return null;let c=o*this.direction.dot(Xl.cross(Ps));if(c<0||l+c>a)return null;let u=-o*Ps.dot(ql);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,x,m)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),a=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(og,e,cg)}lookAt(e,t,n){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Is.crossVectors(n,di),Is.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Is.crossVectors(n,di)),Is.normalize(),Fo.crossVectors(di,Is),s[0]=Is.x,s[4]=Fo.x,s[8]=di.x,s[1]=Is.y,s[5]=Fo.y,s[9]=di.y,s[2]=Is.z,s[6]=Fo.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],w=n[7],y=n[11],R=n[15],T=s[0],P=s[4],O=s[8],S=s[12],v=s[1],I=s[5],D=s[9],B=s[13],Z=s[2],W=s[6],k=s[10],le=s[14],N=s[3],be=s[7],Te=s[11],_e=s[15];return r[0]=a*T+o*v+l*Z+c*N,r[4]=a*P+o*I+l*W+c*be,r[8]=a*O+o*D+l*k+c*Te,r[12]=a*S+o*B+l*le+c*_e,r[1]=u*T+h*v+d*Z+f*N,r[5]=u*P+h*I+d*W+f*be,r[9]=u*O+h*D+d*k+f*Te,r[13]=u*S+h*B+d*le+f*_e,r[2]=g*T+x*v+m*Z+p*N,r[6]=g*P+x*I+m*W+p*be,r[10]=g*O+x*D+m*k+p*Te,r[14]=g*S+x*B+m*le+p*_e,r[3]=b*T+w*v+y*Z+R*N,r[7]=b*P+w*I+y*W+R*be,r[11]=b*O+w*D+y*k+R*Te,r[15]=b*S+w*B+y*le+R*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*u-r*l*u)+m*(+t*c*h-t*o*f-r*a*h+n*a*f+r*o*u-n*c*u)+p*(-s*o*u-t*l*h+t*o*d+s*a*h-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=h*m*c-x*d*c+x*l*f-o*m*f-h*l*p+o*d*p,w=g*d*c-u*m*c-g*l*f+a*m*f+u*l*p-a*d*p,y=u*x*c-g*h*c+g*o*f-a*x*f-u*o*p+a*h*p,R=g*h*l-u*x*l-g*o*d+a*x*d+u*o*m-a*h*m,T=t*b+n*w+s*y+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=b*P,e[1]=(x*d*r-h*m*r-x*s*f+n*m*f+h*s*p-n*d*p)*P,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*P,e[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*f-n*l*f)*P,e[4]=w*P,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*P,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*P,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*f+t*l*f)*P,e[8]=y*P,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*P,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*p+t*o*p)*P,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*f-t*o*f)*P,e[12]=R*P,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*P,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*m-t*o*m)*P,e[15]=(a*h*s-u*o*s+u*n*l-t*h*l-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,x=a*u,m=a*h,p=o*h,b=l*c,w=l*u,y=l*h,R=n.x,T=n.y,P=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+y)*R,s[2]=(g-w)*R,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(d+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+w)*P,s[9]=(m-b)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fr.set(s[0],s[1],s[2]).length(),a=Fr.set(s[4],s[5],s[6]).length(),o=Fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ri.copy(this);let c=1/r,u=1/a,h=1/o;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=h,Ri.elements[9]*=h,Ri.elements[10]*=h,t.setFromRotationMatrix(Ri),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Ii,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Ii)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Na)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ii,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Ii)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Na)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fr=new U,Ri=new ht,og=new U(0,0,0),cg=new U(1,1,1),Is=new U,Fo=new U,di=new U,yd=new ht,_d=new pn,Ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lg=0,Md=new U,Ur=new pn,hs=new ht,Uo=new U,Ea=new U,hg=new U,ug=new pn,bd=new U(1,0,0),Sd=new U(0,1,0),wd=new U(0,0,1),Ed={type:"added"},dg={type:"removed"},Or={type:"childadded",child:null},Yl={type:"childremoved",child:null},Qt=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Ni,n=new pn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Mt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uo.copy(e):Uo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Ea,Uo,this.up):hs.lookAt(Uo,Ea,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(hs),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),Or.child=e,this.dispatchEvent(Or),Or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dg),Yl.child=e,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new U(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new U,us=new U,Zl=new U,ds=new U,Br=new U,zr=new U,Td=new U,Kl=new U,jl=new U,Jl=new U,$l=new xt,Ql=new xt,eh=new xt,Ns=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ci.subVectors(s,t),us.subVectors(n,t),Zl.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(us),l=Ci.dot(Zl),c=us.dot(us),u=us.dot(Zl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ds.x),l.addScaledVector(a,ds.y),l.addScaledVector(o,ds.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return $l.setScalar(0),Ql.setScalar(0),eh.setScalar(0),$l.fromBufferAttribute(e,t),Ql.fromBufferAttribute(e,n),eh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($l,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(eh,r.z),a}static isFrontFacing(e,t,n,s){return Ci.subVectors(n,t),us.subVectors(e,t),Ci.cross(us).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ci.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Br.subVectors(s,n),zr.subVectors(r,n),Kl.subVectors(e,n);let l=Br.dot(Kl),c=zr.dot(Kl);if(l<=0&&c<=0)return t.copy(n);jl.subVectors(e,s);let u=Br.dot(jl),h=zr.dot(jl);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Br,a);Jl.subVectors(e,r);let f=Br.dot(Jl),g=zr.dot(Jl);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(zr,o);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Td.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Td,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(Br,a).addScaledVector(zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=kh(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=th(a,r,e+1/3),this.g=th(a,r,e),this.b=th(a,r,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=zf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return Rt.workingToColorSpace(Hn.copy(this),e),Math.round(Et(Hn.r*255,0,255))*65536+Math.round(Et(Hn.g*255,0,255))*256+Math.round(Et(Hn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,s=Hn.g,r=Hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=nn){Rt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,s=Hn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ds),this.setHSL(Ds.h+e,Ds.s+t,Ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ds),e.getHSL(Oo);let n=Da(Ds.h,Oo.h,t),s=Da(Ds.s,Oo.s,t),r=Da(Ds.l,Oo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Qe;Qe.NAMES=zf;var fg=0,ii=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=pi,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tc&&(n.blendSrc=this.blendSrc),this.blendDst!==nc&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zn=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var fn=new U,Bo=new tt,pg=0,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ic,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Bo.fromBufferAttribute(this,t),Bo.applyMatrix3(e),this.setXY(t,Bo.x,Bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ic&&(e.usage=this.usage),e}};var Ua=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oa=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},mg=0,vi=new ht,nh=new Qt,kr=new U,fi=new Rn,Ta=new Rn,Tn=new U,Pt=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hh(e)?Oa:Ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,n){return vi.makeTranslation(e,t,n),this.applyMatrix4(vi),this}scale(e,t,n){return vi.makeScale(e,t,n),this.applyMatrix4(vi),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(fi.min,Ta.min),fi.expandByPoint(Tn),Tn.addVectors(fi.max,Ta.max),fi.expandByPoint(Tn)):(fi.expandByPoint(Ta.min),fi.expandByPoint(Ta.max))}fi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Tn.fromBufferAttribute(o,c),l&&(kr.fromBufferAttribute(e,c),Tn.add(kr)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let O=0;O<n.count;O++)o[O]=new U,l[O]=new U;let c=new U,u=new U,h=new U,d=new tt,f=new tt,g=new tt,x=new U,m=new U;function p(O,S,v){c.fromBufferAttribute(n,O),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,O),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),o[O].add(x),o[S].add(x),o[v].add(x),l[O].add(m),l[S].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let O=0,S=b.length;O<S;++O){let v=b[O],I=v.start,D=v.count;for(let B=I,Z=I+D;B<Z;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let w=new U,y=new U,R=new U,T=new U;function P(O){R.fromBufferAttribute(s,O),T.copy(R);let S=o[O];w.copy(S),w.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(T,S);let I=y.dot(l[O])<0?-1:1;a.setXYZW(O,w.x,w.y,w.z,I)}for(let O=0,S=b.length;O<S;++O){let v=b[O],I=v.start,D=v.count;for(let B=I,Z=I+D;B<Z;B+=3)P(e.getX(B+0)),P(e.getX(B+1)),P(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new yt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ad=new ht,Ks=new mi,zo=new ni,Rd=new U,ko=new U,Ho=new U,Vo=new U,ih=new U,Go=new U,Cd=new U,Wo=new U,Dt=class extends Qt{constructor(e=new Pt,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(ih.fromBufferAttribute(h,e),a?Go.addScaledVector(ih,u):Go.addScaledVector(ih.sub(t),u))}t.add(Go)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(zo.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(zo,Rd)===null||Ks.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Ad.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,R=w;y<R;y+=3){let T=o.getX(y),P=o.getX(y+1),O=o.getX(y+2);s=Xo(this,p,e,n,c,u,h,T,P,O),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);s=Xo(this,a,e,n,c,u,h,b,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,R=w;y<R;y+=3){let T=y,P=y+1,O=y+2;s=Xo(this,p,e,n,c,u,h,T,P,O),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=m,w=m+1,y=m+2;s=Xo(this,a,e,n,c,u,h,b,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gg(i,e,t,n,s,r,a,o){let l;if(e.side===Kn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Gn,o),l===null)return null;Wo.copy(o),Wo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wo);return c<t.near||c>t.far?null:{distance:c,point:Wo.clone(),object:i}}function Xo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ko),i.getVertexPosition(l,Ho),i.getVertexPosition(c,Vo);let u=gg(i,e,t,n,ko,Ho,Vo,Cd);if(u){let h=new U;Ns.getBarycoord(Cd,ko,Ho,Vo,h),s&&(u.uv=Ns.getInterpolatedAttribute(s,o,l,c,h,new tt)),r&&(u.uv1=Ns.getInterpolatedAttribute(r,o,l,c,h,new tt)),a&&(u.normal=Ns.getInterpolatedAttribute(a,o,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Ns.getNormal(ko,Ho,Vo,d.normal),u.face=d,u.barycoord=h}return u}var $r=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(h,2));function g(x,m,p,b,w,y,R,T,P,O,S){let v=y/P,I=R/O,D=y/2,B=R/2,Z=T/2,W=P+1,k=O+1,le=0,N=0,be=new U;for(let Te=0;Te<k;Te++){let _e=Te*I-B;for(let Ie=0;Ie<W;Ie++){let Ve=Ie*v-D;be[x]=Ve*b,be[m]=_e*w,be[p]=Z,c.push(be.x,be.y,be.z),be[x]=0,be[m]=0,be[p]=T>0?1:-1,u.push(be.x,be.y,be.z),h.push(Ie/P),h.push(1-Te/O),le+=1}}for(let Te=0;Te<O;Te++)for(let _e=0;_e<P;_e++){let Ie=d+_e+W*Te,Ve=d+_e+W*(Te+1),Xe=d+(_e+1)+W*(Te+1),Le=d+(_e+1)+W*Te;l.push(Ie,Ve,Le),l.push(Ve,Xe,Le),N+=6}o.addGroup(f,N,S),f+=N,d+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=fr(i[t]);for(let s in n)e[s]=n[s]}return e}function xg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var kf={clone:fr,merge:Wn},vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vg,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},nr=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ls=new U,Pd=new tt,Id=new tt,An=class extends nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,Pd,Id),t.subVectors(Id,Pd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hr=-90,Vr=1,oc=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Hr,Vr,e,t);s.layers=this.layers,this.add(s);let r=new An(Hr,Vr,e,t);r.layers=this.layers,this.add(r);let a=new An(Hr,Vr,e,t);a.layers=this.layers,this.add(a);let o=new An(Hr,Vr,e,t);o.layers=this.layers,this.add(o);let l=new An(Hr,Vr,e,t);l.layers=this.layers,this.add(l);let c=new An(Hr,Vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ba=class extends yn{constructor(e=[],t=hr,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cc=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ba(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $r(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kn,blending:Ms});r.uniforms.tEquirect.value=t;let a=new Dt(s,r),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=$t),new oc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},on=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ir=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yn=new U,ta=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Dd=new U,Ld=new xt,Nd=new xt,Mg=new U,Fd=new ht,qo=new U,sh=new ni,Ud=new ht,rh=new mi,za=class extends Dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uh,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingBox.expandByPoint(qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingSphere.expandByPoint(qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sh.copy(this.boundingSphere),sh.applyMatrix4(s),e.ray.intersectsSphere(sh)!==!1&&(Ud.copy(s).invert(),rh.copy(e.ray).applyMatrix4(Ud),!(this.boundingBox!==null&&rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ef?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ld.fromBufferAttribute(s.attributes.skinIndex,e),Nd.fromBufferAttribute(s.attributes.skinWeight,e),Dd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Nd.getComponent(r);if(a!==0){let o=Ld.getComponent(r);Fd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Mg.copy(Dd).applyMatrix4(Fd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},na=class extends Qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},si=class extends yn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=cn,u=cn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Od=new ht,bg=new ht,ka=class i{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:bg;Od.multiplyMatrices(o,t[r]),Od.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new si(t,e,e,Un,oi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new na),this.bones.push(a),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Fi=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new ht,Bd=new ht,Yo=[],zd=new Rn,Sg=new ht,Aa=new Dt,Ra=new ni,ms=class extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),zd.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),Ra.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),e.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),Bd.multiplyMatrices(n,Gr),Aa.matrixWorld=Bd,Aa.raycast(e,Yo);for(let a=0,o=Yo.length;a<o;a++){let l=Yo[a];l.instanceId=r,l.object=this,t.push(l)}Yo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(s*this.count),s,this.count,ua,oi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ah=new U,wg=new U,Eg=new Mt,Vn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ah.subVectors(n,t).cross(wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ah),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Eg.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},js=new ni,Tg=new tt(.5,.5),Zo=new U,ia=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ii,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],b=r[12],w=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-a,f-u,p-g,R-b).normalize(),s[1].setComponents(c+a,f+u,p+g,R+b).normalize(),s[2].setComponents(c+o,f+h,p+x,R+w).normalize(),s[3].setComponents(c-o,f-h,p-x,R-w).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,p-m,R-y).normalize();else if(s[4].setComponents(c-l,f-d,p-m,R-y).normalize(),t===Ii)s[5].setComponents(c+l,f+d,p+m,R+y).normalize();else if(t===Na)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=Tg.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zo.x=s.normal.x>0?e.max.x:e.min.x,Zo.y=s.normal.y>0?e.max.y:e.min.y,Zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sa=class extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lc=new U,hc=new U,kd=new ht,Ca=new mi,Ko=new ni,oh=new U,Hd=new U,sr=class extends Qt{constructor(e=new Pt,t=new sa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)lc.fromBufferAttribute(t,s-1),hc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=lc.distanceTo(hc);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,e.ray.intersectsSphere(Ko)===!1)return;kd.copy(s).invert(),Ca.copy(e.ray).applyMatrix4(kd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=u.getX(x),b=u.getX(x+1),w=jo(this,e,Ca,l,p,b,x);w&&t.push(w)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=jo(this,e,Ca,l,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=jo(this,e,Ca,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=jo(this,e,Ca,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(lc.fromBufferAttribute(o,s),hc.fromBufferAttribute(o,r),t.distanceSqToSegment(lc,hc,oh,Hd)>n)return;oh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oh);if(!(c<e.near||c>e.far))return{distance:c,point:Hd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Vd=new U,Gd=new U,Ha=class extends sr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vd.fromBufferAttribute(t,s),Gd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vd.distanceTo(Gd);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Va=class extends sr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fs=class extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wd=new ht,gh=new mi,Jo=new ni,$o=new U,Ui=class extends Qt{constructor(e=new Pt,t=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Wd.copy(s).invert(),gh.copy(e.ray).applyMatrix4(Wd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);$o.fromBufferAttribute(h,m),Xd($o,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,x=f;g<x;g++)$o.fromBufferAttribute(h,g),Xd($o,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xd(i,e,t,n,s,r,a){let o=gh.distanceSqToPoint(i);if(o<t){let l=new U;gh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Us=class extends yn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},rr=class extends yn{constructor(e,t,n=$i,s,r,a,o=cn,l=cn,c,u=Yr,h=1){if(u!==Yr&&u!==ha)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ga=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wa=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;b(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ct(h,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(f,2));function b(){let y=new U,R=new U,T=0,P=(t-e)/n;for(let O=0;O<=r;O++){let S=[],v=O/r,I=v*(t-e)+e;for(let D=0;D<=s;D++){let B=D/s,Z=B*l+o,W=Math.sin(Z),k=Math.cos(Z);R.x=I*W,R.y=-v*n+m,R.z=I*k,h.push(R.x,R.y,R.z),y.set(W,P,k).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-v),S.push(g++)}x.push(S)}for(let O=0;O<s;O++)for(let S=0;S<r;S++){let v=x[S][O],I=x[S+1][O],D=x[S+1][O+1],B=x[S][O+1];(e>0||S!==0)&&(u.push(v,I,B),T+=3),(t>0||S!==r-1)&&(u.push(I,D,B),T+=3)}c.addGroup(p,T,0),p+=T}function w(y){let R=g,T=new tt,P=new U,O=0,S=y===!0?e:t,v=y===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let I=g;for(let D=0;D<=s;D++){let Z=D/s*l+o,W=Math.cos(Z),k=Math.sin(Z);P.x=S*k,P.y=m*v,P.z=S*W,h.push(P.x,P.y,P.z),d.push(0,v,0),T.x=W*.5+.5,T.y=k*.5*v+.5,f.push(T.x,T.y),g++}for(let D=0;D<s;D++){let B=R+D,Z=I+D;y===!0?u.push(Z,Z+1,B):u.push(Z+1,Z,B),O+=3}c.addGroup(p,O,y===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qi=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let b=p*d-a;for(let w=0;w<c;w++){let y=w*h-r;g.push(y,-b,0),x.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let w=b+c*p,y=b+c*(p+1),R=b+1+c*(p+1),T=b+1+c*p;f.push(w,y,T),f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xa=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new U,d=new U,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],w=p/n,y=0;p===0&&a===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let T=R/t;h.x=-e*Math.cos(s+T*r)*Math.sin(a+w*o),h.y=e*Math.cos(a+w*o),h.z=e*Math.sin(s+T*r)*Math.sin(a+w*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(T+y,1-w),b.push(c++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let w=u[p][b+1],y=u[p][b],R=u[p+1][b],T=u[p+1][b+1];(p!==0||a>0)&&f.push(w,y,T),(p!==n-1||l<Math.PI)&&f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ri=class extends Cn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var uc=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ag(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function qd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Hf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=e,o=2*t-n;break;case ph:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:a=e,l=2*n-t;break;case ph:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+b*a[c+R]+w*a[l+R]+y*a[h+R];return r}},pc=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},mc=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qo(t,this.TimeBufferType),this.values=Qo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qo(e.times,Array),values:Qo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ag(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ec,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=er;var xs=class extends ai{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Qs;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="color";var Yi=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};Yi.prototype.ValueTypeName="number";var gc=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zi=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};Zi.prototype.ValueTypeName="quaternion";Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ai{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Qs;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};Ki.prototype.ValueTypeName="vector";var Ya=class{constructor(e="",t=-1,n=[],s=Tf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Pg(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Rg(l);l=qd(l,1,u),c=qd(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Yi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];Hf(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let b=0;b!==d[g].morphTargets.length;++b){let w=d[g];m.push(w.time),p.push(w.morphTarget===x?1:0)}s.push(new Yi(".morphTargetInfluence["+x+"]",m,p))}l=f.length*a}else{let f=".bones["+t[h].name+"]";n(Ki,f+".position",d,"pos",s),n(Zi,f+".quaternion",d,"rot",s),n(Ki,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Cg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yi;case"vector":case"vector2":case"vector3":case"vector4":return Ki;case"color":return qa;case"quaternion":return Zi;case"bool":case"boolean":return xs;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Pg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Cg(i.type);if(i.times===void 0){let t=[],n=[];Hf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vf=new xc,ji=class{constructor(e){this.manager=e!==void 0?e:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs={},xh=class extends Error{constructor(e,t){super(e),this.response=t}},ra=class extends ji{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fs[e]!==void 0){fs[e].push({onLoad:t,onProgress:n,onError:s});return}fs[e]=[],fs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=fs[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){b();function b(){h.read().then(({done:w,value:y})=>{if(w)p.close();else{x+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let T=0,P=u.length;T<P;T++){let O=u[T];O.onProgress&&O.onProgress(R)}p.enqueue(y),b()}},w=>{p.error(w)})}}});return new Response(m)}else throw new xh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Gi.add(`file:${e}`,c);let u=fs[e];delete fs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=fs[e];if(u===void 0)throw this.manager.itemError(e),c;delete fs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wr=new WeakMap,vc=class extends ji{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Wr.get(a);h===void 0&&(h=[],Wr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Zr("img");function l(){u(),t&&t(this);let h=Wr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Wr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Gi.remove(`image:${e}`);let d=Wr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var ar=class extends ji{constructor(e){super(e)}load(e,t,n,s){let r=new yn,a=new vc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},or=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Za=class extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ch=new ht,Yd=new U,Zd=new U,Ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ia,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vh=class extends Ka{constructor(){super(new An(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ja=class extends or{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new vh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Kd=new ht,Pa=new U,lh=new U,yh=class extends Ka{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Pa),lh.copy(n.position),lh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(lh),n.updateMatrixWorld(),s.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Kd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kd,n.coordinateSystem,n.reversedDepth)}},Ja=class extends or{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ys=class extends nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_h=class extends Ka{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new _h}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _s=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var hh=new WeakMap,$a=class extends ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(hh.has(a)===!0)s&&s(hh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),hh.set(l,c),Gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yc=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Gh="\\[\\]\\.:\\/",Ig=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",Dg="[^"+Gh.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",Wh),Ng=/(WCOD+)?/.source.replace("WCOD",Dg),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),Og=new RegExp("^"+Lg+Ng+Fg+Ug+"$"),Bg=["material","materials","bones","map"],Mh=class{constructor(e,t,n){let s=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(e){let t=Og.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=Mh;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U1=new Float32Array(1);var jd=new ht,cr=class{constructor(e,t,n=0,s=1/0){this.ray=new mi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jd),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(Jd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,n,t);return n.sort(Jd),n}};function Jd(i,e){return i.distance-e.distance}function bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)bh(r[a],e,t,!0)}}var aa=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qa=class extends Xi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Xh(i,e,t,n){let s=zg(n);switch(t){case Lh:return i*e;case ua:return i*e/s.components*s.byteLength;case Uc:return i*e/s.components*s.byteLength;case Fh:return i*e*2/s.components*s.byteLength;case Oc:return i*e*2/s.components*s.byteLength;case Nh:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case Bc:return i*e*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:case Vc:return Math.max(i,16)*Math.max(e,8)/4;case zc:case Hc:return Math.max(i,8)*Math.max(e,8)/2;case Gc:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case al:case ol:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ll:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ul:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zg(i){switch(i){case Fn:case Ch:return{byteLength:1,components:1};case ca:case Ph:case Qi:return{byteLength:2,components:1};case Nc:case Fc:return{byteLength:2,components:4};case $i:case Lc:case oi:return{byteLength:4,components:1};case Ih:case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kg(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kg=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h0=`#define PI 3.141592653589793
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
} // validated`,u0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,z0=`struct PhysicalMaterial {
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
}`,k0=`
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ex=`float getShadowMask() {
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hx=`uniform sampler2D t2D;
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,Zx=`#define DISTANCE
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
}`,Kx=`#define DISTANCE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,av=`#define NORMAL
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
}`,ov=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,lv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,uv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,fv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,xv=`uniform vec3 color;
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
}`,vv=`uniform float rotation;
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
}`,yv=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Hg,alphahash_pars_fragment:Vg,alphamap_fragment:Gg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:Yg,aomap_pars_fragment:Zg,batching_pars_vertex:Kg,batching_vertex:jg,begin_vertex:Jg,beginnormal_vertex:$g,bsdfs:Qg,iridescence_fragment:e0,bumpmap_pars_fragment:t0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:a0,color_pars_fragment:o0,color_pars_vertex:c0,color_vertex:l0,common:h0,cube_uv_reflection_fragment:u0,defaultnormal_vertex:d0,displacementmap_pars_vertex:f0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:x0,colorspace_pars_fragment:v0,envmap_fragment:y0,envmap_common_pars_fragment:_0,envmap_pars_fragment:M0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:L0,envmap_vertex:S0,fog_vertex:w0,fog_pars_vertex:E0,fog_fragment:T0,fog_pars_fragment:A0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:C0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:I0,lights_pars_begin:D0,lights_toon_fragment:N0,lights_toon_pars_fragment:F0,lights_phong_fragment:U0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:z0,lights_fragment_begin:k0,lights_fragment_maps:H0,lights_fragment_end:V0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:q0,map_fragment:Y0,map_pars_fragment:Z0,map_particle_fragment:K0,map_particle_pars_fragment:j0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:$0,morphinstance_vertex:Q0,morphcolor_vertex:ex,morphnormal_vertex:tx,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ax,normal_pars_vertex:ox,normal_vertex:cx,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:dx,iridescence_pars_fragment:fx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:vx,dithering_pars_fragment:yx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:bx,shadowmap_pars_vertex:Sx,shadowmap_vertex:wx,shadowmask_pars_fragment:Ex,skinbase_vertex:Tx,skinning_pars_vertex:Ax,skinning_vertex:Rx,skinnormal_vertex:Cx,specularmap_fragment:Px,specularmap_pars_fragment:Ix,tonemapping_fragment:Dx,tonemapping_pars_fragment:Lx,transmission_fragment:Nx,transmission_pars_fragment:Fx,uv_pars_fragment:Ux,uv_pars_vertex:Ox,uv_vertex:Bx,worldpos_vertex:zx,background_vert:kx,background_frag:Hx,backgroundCube_vert:Vx,backgroundCube_frag:Gx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:Yx,distanceRGBA_vert:Zx,distanceRGBA_frag:Kx,equirect_vert:jx,equirect_frag:Jx,linedashed_vert:$x,linedashed_frag:Qx,meshbasic_vert:ev,meshbasic_frag:tv,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:av,meshnormal_frag:ov,meshphong_vert:cv,meshphong_frag:lv,meshphysical_vert:hv,meshphysical_frag:uv,meshtoon_vert:dv,meshtoon_frag:fv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:xv,sprite_vert:vv,sprite_frag:yv},Ke={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},es={basic:{uniforms:Wn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Wn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Qe(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Wn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Wn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Wn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new Qe(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Wn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Wn([Ke.points,Ke.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Wn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Wn([Ke.common,Ke.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Wn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Wn([Ke.sprite,Ke.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:Wn([Ke.common,Ke.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:Wn([Ke.lights,Ke.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};es.physical={uniforms:Wn([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var fl={r:0,b:0,g:0},pr=new Ni,_v=new ht;function Mv(i,e,t,n,s,r,a){let o=new Qe(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?t:e).get(y)),y}function x(w){let y=!1,R=g(w);R===null?p(o,l):R&&R.isColor&&(p(R,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,y){let R=g(y);R&&(R.isCubeTexture||R.mapping===to)?(u===void 0&&(u=new Dt(new $r(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:fr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,P,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),pr.copy(y.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_v.makeRotationFromEuler(pr)),u.material.toneMapped=Rt.getTransfer(R.colorSpace)!==Vt,(h!==R||d!==R.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=R,d=R.version,f=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Dt(new qi(2,2),new rn({name:"BackgroundMaterial",uniforms:fr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(R.colorSpace)!==Vt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||d!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=R,d=R.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,y){w.getRGB(fl,Vh(i)),n.buffers.color.setClear(fl.r,fl.g,fl.b,y,a)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:x,addToRenderList:m,dispose:b}}function bv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(v,I,D,B,Z){let W=!1,k=h(B,D,I);r!==k&&(r=k,c(r.object)),W=f(v,B,D,Z),W&&g(v,B,D,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(v,I,D,B),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,I,D){let B=D.wireframe===!0,Z=n[v.id];Z===void 0&&(Z={},n[v.id]=Z);let W=Z[I.id];W===void 0&&(W={},Z[I.id]=W);let k=W[B];return k===void 0&&(k=d(l()),W[B]=k),k}function d(v){let I=[],D=[],B=[];for(let Z=0;Z<t;Z++)I[Z]=0,D[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:B,object:v,attributes:{},index:null}}function f(v,I,D,B){let Z=r.attributes,W=I.attributes,k=0,le=D.getAttributes();for(let N in le)if(le[N].location>=0){let Te=Z[N],_e=W[N];if(_e===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(_e=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(_e=v.instanceColor)),Te===void 0||Te.attribute!==_e||_e&&Te.data!==_e.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function g(v,I,D,B){let Z={},W=I.attributes,k=0,le=D.getAttributes();for(let N in le)if(le[N].location>=0){let Te=W[N];Te===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(Te=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(Te=v.instanceColor));let _e={};_e.attribute=Te,Te&&Te.data&&(_e.data=Te.data),Z[N]=_e,k++}r.attributes=Z,r.attributesNum=k,r.index=B}function x(){let v=r.newAttributes;for(let I=0,D=v.length;I<D;I++)v[I]=0}function m(v){p(v,0)}function p(v,I){let D=r.newAttributes,B=r.enabledAttributes,Z=r.attributeDivisors;D[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),Z[v]!==I&&(i.vertexAttribDivisor(v,I),Z[v]=I)}function b(){let v=r.newAttributes,I=r.enabledAttributes;for(let D=0,B=I.length;D<B;D++)I[D]!==v[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function w(v,I,D,B,Z,W,k){k===!0?i.vertexAttribIPointer(v,I,D,Z,W):i.vertexAttribPointer(v,I,D,B,Z,W)}function y(v,I,D,B){x();let Z=B.attributes,W=D.getAttributes(),k=I.defaultAttributeValues;for(let le in W){let N=W[le];if(N.location>=0){let be=Z[le];if(be===void 0&&(le==="instanceMatrix"&&v.instanceMatrix&&(be=v.instanceMatrix),le==="instanceColor"&&v.instanceColor&&(be=v.instanceColor)),be!==void 0){let Te=be.normalized,_e=be.itemSize,Ie=e.get(be);if(Ie===void 0)continue;let Ve=Ie.buffer,Xe=Ie.type,Le=Ie.bytesPerElement,X=Xe===i.INT||Xe===i.UNSIGNED_INT||be.gpuType===Lc;if(be.isInterleavedBufferAttribute){let oe=be.data,ge=oe.stride,Ce=be.offset;if(oe.isInstancedInterleavedBuffer){for(let Re=0;Re<N.locationSize;Re++)p(N.location+Re,oe.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Re=0;Re<N.locationSize;Re++)m(N.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let Re=0;Re<N.locationSize;Re++)w(N.location+Re,_e/N.locationSize,Xe,Te,ge*Le,(Ce+_e/N.locationSize*Re)*Le,X)}else{if(be.isInstancedBufferAttribute){for(let oe=0;oe<N.locationSize;oe++)p(N.location+oe,be.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let oe=0;oe<N.locationSize;oe++)m(N.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let oe=0;oe<N.locationSize;oe++)w(N.location+oe,_e/N.locationSize,Xe,Te,_e*Le,_e/N.locationSize*oe*Le,X)}}else if(k!==void 0){let Te=k[le];if(Te!==void 0)switch(Te.length){case 2:i.vertexAttrib2fv(N.location,Te);break;case 3:i.vertexAttrib3fv(N.location,Te);break;case 4:i.vertexAttrib4fv(N.location,Te);break;default:i.vertexAttrib1fv(N.location,Te)}}}}b()}function R(){O();for(let v in n){let I=n[v];for(let D in I){let B=I[D];for(let Z in B)u(B[Z].object),delete B[Z];delete I[D]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let D in I){let B=I[D];for(let Z in B)u(B[Z].object),delete B[Z];delete I[D]}delete n[v.id]}function P(v){for(let I in n){let D=n[I];if(D[v.id]===void 0)continue;let B=D[v.id];for(let Z in B)u(B[Z].object),delete B[Z];delete D[v.id]}}function O(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Sv(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function wv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Un&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let O=P===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Fn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==oi&&!O)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:R,maxSamples:T}}function Ev(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vn,o=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let b=r?0:n,w=b*4,y=p.clippingState||null;l.value=y,y=u(g,d,w,f);for(let R=0;R!==w;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=f;w!==x;++w,y+=4)a.copy(h[w]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Tv(i){let e=new WeakMap;function t(a,o){return o===Pc?a.mapping=hr:o===Ic&&(a.mapping=ur),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Pc||o===Ic)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new cc(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var pa=4,Gf=[.125,.215,.35,.446,.526,.582],xr=20,qh=new ys,Wf=new Qe,Yh=null,Zh=0,Kh=0,jh=!1,gr=(1+Math.sqrt(5))/2,fa=1/gr,Xf=[new U(-gr,fa,0),new U(gr,fa,0),new U(-fa,0,gr),new U(fa,0,gr),new U(0,gr,-fa),new U(0,gr,fa),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Av=new U,gl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Av}=r;Yh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yh,Zh,Kh),this._renderer.xr.enabled=jh,e.scissorTest=!1,pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Qi,format:Un,colorSpace:Nn,depthBuffer:!1},s=qf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rv(r)),this._blurMaterial=Cv(r,e,t)}return s}_compileMaterial(e){let t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,qh)}_sceneToCubeUV(e,t,n,s,r){let l=new An(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Wf),h.toneMapping=bs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Zn({name:"PMREM.Background",side:Kn,depthWrite:!1,depthTest:!1}),m=new Dt(new $r,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(Wf),p=!0);for(let w=0;w<6;w++){let y=w%3;y===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):y===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let R=this._cubeSize;pl(s,y*R,w>2?R:0,R,R),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===hr||e.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Dt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;pl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,qh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xf[(s-r-1)%Xf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Dt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xr-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):xr;m>xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xr}`);let p=[],b=0;for(let P=0;P<xr;++P){let O=P/x,S=Math.exp(-O*O/2);p.push(S),P===0?b+=S:P<m&&(b+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let y=this._sizeLods[s],R=3*y*(s>w-pa?s-w+pa:0),T=4*(this._cubeSize-y);pl(t,R,T,3*y,2*y),l.setRenderTarget(t),l.render(h,qh)}};function Rv(i){let e=[],t=[],n=[],s=i,r=i-pa+1+Gf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-pa?l=Gf[a-i+pa-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),w=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let T=0;T<f;T++){let P=T%3*2/3-1,O=T>2?0:-1,S=[P,O,0,P+2/3,O,0,P+2/3,O+1,0,P,O,0,P+2/3,O+1,0,P,O+1,0];b.set(S,x*g*T),w.set(d,m*g*T);let v=[T,T,T,T,T,T];y.set(v,p*g*T)}let R=new Pt;R.setAttribute("position",new yt(b,x)),R.setAttribute("uv",new yt(w,m)),R.setAttribute("faceIndex",new yt(y,p)),e.push(R),s>pa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qf(i,e,t){let n=new ti(i,e,t);return n.texture.mapping=to,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cv(i,e,t){let n=new Float32Array(xr),s=new U(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ou(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Yf(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ou(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Zf(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function ou(){return`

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
	`}function Pv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Pc||l===Ic,u=l===hr||l===ur;if(c||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new gl(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new gl(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Iv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Kr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Dv(i,e,t,n){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let w=0,y=b.length;w<y;w+=3){let R=b[w+0],T=b[w+1],P=b[w+2];d.push(R,T,T,P,P,R)}}else if(g!==void 0){let b=g.array;x=g.version;for(let w=0,y=b.length/3-1;w<y;w+=3){let R=w+0,T=w+1,P=w+2;d.push(R,T,T,P,P,R)}}else return;let m=new(Hh(d)?Oa:Ua)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Lv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*x[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Nv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fv(i,e,t){let n=new WeakMap,s=new xt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*R*4*h),P=new Fa(T,y,R,h);P.type=oi,P.needsUpdate=!0;let O=w*4;for(let v=0;v<h;v++){let I=m[v],D=p[v],B=b[v],Z=y*R*4*v;for(let W=0;W<I.count;W++){let k=W*O;f===!0&&(s.fromBufferAttribute(I,W),T[Z+k+0]=s.x,T[Z+k+1]=s.y,T[Z+k+2]=s.z,T[Z+k+3]=0),g===!0&&(s.fromBufferAttribute(D,W),T[Z+k+4]=s.x,T[Z+k+5]=s.y,T[Z+k+6]=s.z,T[Z+k+7]=0),x===!0&&(s.fromBufferAttribute(B,W),T[Z+k+8]=s.x,T[Z+k+9]=s.y,T[Z+k+10]=s.z,T[Z+k+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:P,size:new tt(y,R)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Uv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var fp=new yn,Kf=new rr(1,1),pp=new Fa,mp=new ac,gp=new Ba,jf=[],Jf=[],$f=new Float32Array(16),Qf=new Float32Array(9),ep=new Float32Array(4);function ga(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=jf[s];if(r===void 0&&(r=new Float32Array(s),jf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vl(i,e){let t=Jf[e];t===void 0&&(t=new Int32Array(e),Jf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function Hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;ep.set(n),i.uniformMatrix2fv(this.addr,!1,ep),Mn(t,n)}}function Vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;Qf.set(n),i.uniformMatrix3fv(this.addr,!1,Qf),Mn(t,n)}}function Gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;$f.set(n),i.uniformMatrix4fv(this.addr,!1,$f),Mn(t,n)}}function Wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function Zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function $v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kf.compareFunction=Bh,r=Kf):r=fp,t.setTexture2D(e||r,s)}function Qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mp,s)}function ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||gp,s)}function ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pp,s)}function ny(i){switch(i){case 5126:return Ov;case 35664:return Bv;case 35665:return zv;case 35666:return kv;case 35674:return Hv;case 35675:return Vv;case 35676:return Gv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return Zv;case 36294:return Kv;case 36295:return jv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}}function iy(i,e){i.uniform1fv(this.addr,e)}function sy(i,e){let t=ga(e,this.size,2);i.uniform2fv(this.addr,t)}function ry(i,e){let t=ga(e,this.size,3);i.uniform3fv(this.addr,t)}function ay(i,e){let t=ga(e,this.size,4);i.uniform4fv(this.addr,t)}function oy(i,e){let t=ga(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cy(i,e){let t=ga(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ly(i,e){let t=ga(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hy(i,e){i.uniform1iv(this.addr,e)}function uy(i,e){i.uniform2iv(this.addr,e)}function dy(i,e){i.uniform3iv(this.addr,e)}function fy(i,e){i.uniform4iv(this.addr,e)}function py(i,e){i.uniform1uiv(this.addr,e)}function my(i,e){i.uniform2uiv(this.addr,e)}function gy(i,e){i.uniform3uiv(this.addr,e)}function xy(i,e){i.uniform4uiv(this.addr,e)}function vy(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||fp,r[a])}function yy(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mp,r[a])}function _y(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||gp,r[a])}function My(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pp,r[a])}function by(i){switch(i){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return ay;case 35674:return oy;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return dy;case 35669:case 35673:return fy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return My}}var $h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ny(t.type)}},Qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=by(t.type)}},eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function tp(i,e){i.seq.push(e),i.map[e.id]=e}function Sy(i,e,t){let n=i.name,s=n.length;for(Jh.lastIndex=0;;){let r=Jh.exec(n),a=Jh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){tp(t,c===void 0?new $h(o,i,e):new Qh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new eu(o),tp(t,h)),t=h}}}var ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Sy(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function np(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var wy=37297,Ey=0;function Ty(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ip=new Mt;function Ay(i){Rt._getMatrix(ip,Rt.workingColorSpace,i);let e=`mat3( ${ip.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case La:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ty(i.getShaderSource(e),o)}else return r}function Ry(i,e){let t=Ay(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cy(i,e){let t;switch(e){case yf:t="Linear";break;case _f:t="Reinhard";break;case Mf:t="Cineon";break;case Cc:t="ACESFilmic";break;case Sf:t="AgX";break;case wf:t="Neutral";break;case bf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ml=new U;function Py(){Rt.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function Dy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ly(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function co(i){return i!==""}function rp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ap(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(i){return i.replace(Ny,Uy)}var Fy=new Map;function Uy(i,e){let t=bt[e];if(t===void 0){let n=Fy.get(e);if(n!==void 0)t=bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return tu(t)}var Oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(i){return i.replace(Oy,By)}function By(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function zy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_c?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function ky(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hr:case ur:e="ENVMAP_TYPE_CUBE";break;case to:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Hy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ur:e="ENVMAP_MODE_REFRACTION";break}return e}function Vy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ah:e="ENVMAP_BLENDING_MULTIPLY";break;case xf:e="ENVMAP_BLENDING_MIX";break;case vf:e="ENVMAP_BLENDING_ADD";break}return e}function Gy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Wy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=zy(t),c=ky(t),u=Hy(t),h=Vy(t),d=Gy(t),f=Iy(t),g=Dy(r),x=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(co).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(co).join(`
`),p.length>0&&(p+=`
`)):(m=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),p=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bs?"#define TONE_MAPPING":"",t.toneMapping!==bs?bt.tonemapping_pars_fragment:"",t.toneMapping!==bs?Cy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Ry("linearToOutputTexel",t.outputColorSpace),Py(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),a=tu(a),a=rp(a,t),a=ap(a,t),o=tu(o),o=rp(o,t),o=ap(o,t),a=op(a),o=op(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=b+m+a,y=b+p+o,R=np(s,s.VERTEX_SHADER,w),T=np(s,s.FRAGMENT_SHADER,y);s.attachShader(x,R),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(R)||"",Z=s.getShaderInfoLog(T)||"",W=D.trim(),k=B.trim(),le=Z.trim(),N=!0,be=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,T);else{let Te=sp(s,R,"vertex"),_e=sp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+Te+`
`+_e)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(k===""||le==="")&&(be=!1);be&&(I.diagnostics={runnable:N,programLog:W,vertexShader:{log:k,prefix:m},fragmentShader:{log:le,prefix:p}})}s.deleteShader(R),s.deleteShader(T),O=new ma(s,x),S=Ly(s,x)}let O;this.getUniforms=function(){return O===void 0&&P(this),O};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,wy)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ey++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=T,this}var Xy=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iu(e),t.set(e,n)),n}},iu=class{constructor(e){this.id=Xy++,this.code=e,this.usedTimes=0}};function qy(i,e,t,n,s,r,a){let o=new Jr,l=new nu,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,I,D,B){let Z=D.fog,W=B.geometry,k=S.isMeshStandardMaterial?D.environment:null,le=(S.isMeshStandardMaterial?t:e).get(S.envMap||k),N=le&&le.mapping===to?le.image.height:null,be=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let Te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=Te!==void 0?Te.length:0,Ie=0;W.morphAttributes.position!==void 0&&(Ie=1),W.morphAttributes.normal!==void 0&&(Ie=2),W.morphAttributes.color!==void 0&&(Ie=3);let Ve,Xe,Le,X;if(be){let st=es[be];Ve=st.vertexShader,Xe=st.fragmentShader}else Ve=S.vertexShader,Xe=S.fragmentShader,l.update(S),Le=l.getVertexShaderID(S),X=l.getFragmentShaderID(S);let oe=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Ce=B.isInstancedMesh===!0,Re=B.isBatchedMesh===!0,V=!!S.map,he=!!S.matcap,E=!!le,xe=!!S.aoMap,Ae=!!S.lightMap,J=!!S.bumpMap,Y=!!S.normalMap,Ee=!!S.displacementMap,ce=!!S.emissiveMap,ze=!!S.metalnessMap,ke=!!S.roughnessMap,Fe=S.anisotropy>0,A=S.clearcoat>0,M=S.dispersion>0,q=S.iridescence>0,L=S.sheen>0,K=S.transmission>0,G=Fe&&!!S.anisotropyMap,pe=A&&!!S.clearcoatMap,re=A&&!!S.clearcoatNormalMap,ve=A&&!!S.clearcoatRoughnessMap,Se=q&&!!S.iridescenceMap,de=q&&!!S.iridescenceThicknessMap,ue=L&&!!S.sheenColorMap,Me=L&&!!S.sheenRoughnessMap,Pe=!!S.specularMap,me=!!S.specularColorMap,Be=!!S.specularIntensityMap,F=K&&!!S.transmissionMap,z=K&&!!S.thicknessMap,Q=!!S.gradientMap,ne=!!S.alphaMap,ae=S.alphaTest>0,se=!!S.alphaHash,ye=!!S.extensions,Ue=bs;S.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let Ge={shaderID:be,shaderType:S.type,shaderName:S.name,vertexShader:Ve,fragmentShader:Xe,defines:S.defines,customVertexShaderID:Le,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Re,batchingColor:Re&&B._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&B.instanceColor!==null,instancingMorph:Ce&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Nn,alphaToCoverage:!!S.alphaToCoverage,map:V,matcap:he,envMap:E,envMapMode:E&&le.mapping,envMapCubeUVHeight:N,aoMap:xe,lightMap:Ae,bumpMap:J,normalMap:Y,displacementMap:d&&Ee,emissiveMap:ce,normalMapObjectSpace:Y&&S.normalMapType===Cf,normalMapTangentSpace:Y&&S.normalMapType===Oh,metalnessMap:ze,roughnessMap:ke,anisotropy:Fe,anisotropyMap:G,clearcoat:A,clearcoatMap:pe,clearcoatNormalMap:re,clearcoatRoughnessMap:ve,dispersion:M,iridescence:q,iridescenceMap:Se,iridescenceThicknessMap:de,sheen:L,sheenColorMap:ue,sheenRoughnessMap:Me,specularMap:Pe,specularColorMap:me,specularIntensityMap:Be,transmission:K,transmissionMap:F,thicknessMap:z,gradientMap:Q,opaque:S.transparent===!1&&S.blending===pi&&S.alphaToCoverage===!1,alphaMap:ne,alphaTest:ae,alphaHash:se,combine:S.combine,mapUv:V&&x(S.map.channel),aoMapUv:xe&&x(S.aoMap.channel),lightMapUv:Ae&&x(S.lightMap.channel),bumpMapUv:J&&x(S.bumpMap.channel),normalMapUv:Y&&x(S.normalMap.channel),displacementMapUv:Ee&&x(S.displacementMap.channel),emissiveMapUv:ce&&x(S.emissiveMap.channel),metalnessMapUv:ze&&x(S.metalnessMap.channel),roughnessMapUv:ke&&x(S.roughnessMap.channel),anisotropyMapUv:G&&x(S.anisotropyMap.channel),clearcoatMapUv:pe&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Me&&x(S.sheenRoughnessMap.channel),specularMapUv:Pe&&x(S.specularMap.channel),specularColorMapUv:me&&x(S.specularColorMap.channel),specularIntensityMapUv:Be&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:z&&x(S.thicknessMap.channel),alphaMapUv:ne&&x(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Y||Fe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(V||ne),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ie,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:V&&S.map.isVideoTexture===!0&&Rt.getTransfer(S.map.colorSpace)===Vt,decodeVideoTextureEmissive:ce&&S.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(S.emissiveMap.colorSpace)===Vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ln,flipSided:S.side===Kn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ye&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&S.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)v.push(I),v.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(b(v,S),w(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function b(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function w(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let v=g[S.type],I;if(v){let D=es[v];I=kf.clone(D.uniforms)}else I=S.uniforms;return I}function R(S,v){let I;for(let D=0,B=u.length;D<B;D++){let Z=u[D];if(Z.cacheKey===v){I=Z,++I.usedTimes;break}}return I===void 0&&(I=new Wy(i,v,S,r),u.push(I)),I}function T(S){if(--S.usedTimes===0){let v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function P(S){l.remove(S)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:P,programs:u,dispose:O}}function Yy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function lp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function o(h,d,f,g,x,m){let p=a(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,x,m){let p=a(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Zy),n.length>1&&n.sort(d||lp),s.length>1&&s.sort(d||lp)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Ky(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hp,i.set(n,[a])):s>=r.length?(a=new hp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Qe};break;case"SpotLight":t={position:new U,direction:new U,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Jy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $y=0;function Qy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e_(i){let e=new jy,t=Jy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new ht,a=new ht;function o(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,b=0,w=0,y=0,R=0,T=0,P=0;c.sort(Qy);for(let S=0,v=c.length;S<v;S++){let I=c[S],D=I.color,B=I.intensity,Z=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=D.r*B,h+=D.g*B,d+=D.b*B;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],B);P++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let le=I.shadow,N=t.get(I);N.shadowIntensity=le.intensity,N.shadowBias=le.bias,N.shadowNormalBias=le.normalBias,N.shadowRadius=le.radius,N.shadowMapSize=le.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=k,f++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(D).multiplyScalar(B),k.distance=Z,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[x]=k;let le=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,le.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=le.matrix,I.castShadow){let N=t.get(I);N.shadowIntensity=le.intensity,N.shadowBias=le.bias,N.shadowNormalBias=le.normalBias,N.shadowRadius=le.radius,N.shadowMapSize=le.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=W,y++}x++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(D).multiplyScalar(B),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=k,m++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let le=I.shadow,N=t.get(I);N.shadowIntensity=le.intensity,N.shadowBias=le.bias,N.shadowNormalBias=le.normalBias,N.shadowRadius=le.radius,N.shadowMapSize=le.mapSize,N.shadowCameraNear=le.camera.near,N.shadowCameraFar=le.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=k,g++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(B),k.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let O=n.hash;(O.directionalLength!==f||O.pointLength!==g||O.spotLength!==x||O.rectAreaLength!==m||O.hemiLength!==p||O.numDirectionalShadows!==b||O.numPointShadows!==w||O.numSpotShadows!==y||O.numSpotMaps!==R||O.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,O.directionalLength=f,O.pointLength=g,O.spotLength=x,O.rectAreaLength=m,O.hemiLength=p,O.numDirectionalShadows=b,O.numPointShadows=w,O.numSpotShadows=y,O.numSpotMaps=R,O.numLightProbes=P,n.version=$y++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let w=c[p];if(w.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(w.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function up(i){let e=new e_(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function t_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new up(i),e.set(s,[o])):r>=a.length?(o=new up(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`;function s_(i,e,t){let n=new ia,s=new tt,r=new tt,a=new xt,o=new uc({depthPacking:Rf}),l=new dc,c={},u=t.maxTextureSize,h={[Gn]:Kn,[Kn]:Gn,[ln]:ln},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wh;let p=this.type;this.render=function(T,P,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ms),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=p!==Ji&&this.type===Ji,Z=p===Ji&&this.type!==Ji;for(let W=0,k=T.length;W<k;W++){let le=T[W],N=le.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let be=N.getFrameExtents();if(s.multiply(be),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/be.x),s.x=r.x*be.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/be.y),s.y=r.y*be.y,N.mapSize.y=r.y)),N.map===null||B===!0||Z===!0){let _e=this.type!==Ji?{minFilter:cn,magFilter:cn}:{};N.map!==null&&N.map.dispose(),N.map=new ti(s.x,s.y,_e),N.map.texture.name=le.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let Te=N.getViewportCount();for(let _e=0;_e<Te;_e++){let Ie=N.getViewport(_e);a.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),D.viewport(a),N.updateMatrices(le,_e),n=N.getFrustum(),y(P,O,N.camera,le,this.type)}N.isPointLightShadow!==!0&&this.type===Ji&&b(N,O),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,I)};function b(T,P){let O=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ti(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,O,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,O,f,x,null)}function w(T,P,O,S){let v=null,I=O.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)v=I;else if(v=O.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let D=v.uuid,B=P.uuid,Z=c[D];Z===void 0&&(Z={},c[D]=Z);let W=Z[B];W===void 0&&(W=v.clone(),Z[B]=W,P.addEventListener("dispose",R)),v=W}if(v.visible=P.visible,v.wireframe=P.wireframe,S===Ji?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:h[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,O.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=i.properties.get(v);D.light=O}return v}function y(T,P,O,S,v){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Ji)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,T.matrixWorld);let B=e.update(T),Z=T.material;if(Array.isArray(Z)){let W=B.groups;for(let k=0,le=W.length;k<le;k++){let N=W[k],be=Z[N.materialIndex];if(be&&be.visible){let Te=w(T,be,S,v);T.onBeforeShadow(i,T,P,O,B,Te,N),i.renderBufferDirect(O,null,B,Te,T,N),T.onAfterShadow(i,T,P,O,B,Te,N)}}}else if(Z.visible){let W=w(T,Z,S,v);T.onBeforeShadow(i,T,P,O,B,W,null),i.renderBufferDirect(O,null,B,W,T,null),T.onAfterShadow(i,T,P,O,B,W,null)}}let D=T.children;for(let B=0,Z=D.length;B<Z;B++)y(D[B],P,O,S,v)}function R(T){T.target.removeEventListener("dispose",R);for(let O in c){let S=c[O],v=T.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var r_={[bc]:Sc,[wc]:Ac,[Ec]:Rc,[$s]:Tc,[Sc]:bc,[Ac]:wc,[Rc]:Ec,[Tc]:$s};function a_(i,e){function t(){let F=!1,z=new xt,Q=null,ne=new xt(0,0,0,0);return{setMask:function(ae){Q!==ae&&!F&&(i.colorMask(ae,ae,ae,ae),Q=ae)},setLocked:function(ae){F=ae},setClear:function(ae,se,ye,Ue,Ge){Ge===!0&&(ae*=Ue,se*=Ue,ye*=Ue),z.set(ae,se,ye,Ue),ne.equals(z)===!1&&(i.clearColor(ae,se,ye,Ue),ne.copy(z))},reset:function(){F=!1,Q=null,ne.set(-1,0,0,0)}}}function n(){let F=!1,z=!1,Q=null,ne=null,ae=null;return{setReversed:function(se){if(z!==se){let ye=e.get("EXT_clip_control");se?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),z=se;let Ue=ae;ae=null,this.setClear(Ue)}},getReversed:function(){return z},setTest:function(se){se?oe(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(se){Q!==se&&!F&&(i.depthMask(se),Q=se)},setFunc:function(se){if(z&&(se=r_[se]),ne!==se){switch(se){case bc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case Ac:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=se}},setLocked:function(se){F=se},setClear:function(se){ae!==se&&(z&&(se=1-se),i.clearDepth(se),ae=se)},reset:function(){F=!1,Q=null,ne=null,ae=null,z=!1}}}function s(){let F=!1,z=null,Q=null,ne=null,ae=null,se=null,ye=null,Ue=null,Ge=null;return{setTest:function(st){F||(st?oe(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(st){z!==st&&!F&&(i.stencilMask(st),z=st)},setFunc:function(st,ft,et){(Q!==st||ne!==ft||ae!==et)&&(i.stencilFunc(st,ft,et),Q=st,ne=ft,ae=et)},setOp:function(st,ft,et){(se!==st||ye!==ft||Ue!==et)&&(i.stencilOp(st,ft,et),se=st,ye=ft,Ue=et)},setLocked:function(st){F=st},setClear:function(st){Ge!==st&&(i.clearStencil(st),Ge=st)},reset:function(){F=!1,z=null,Q=null,ne=null,ae=null,se=null,ye=null,Ue=null,Ge=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,w=null,y=null,R=null,T=null,P=new Qe(0,0,0),O=0,S=!1,v=null,I=null,D=null,B=null,Z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,le=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=le>=1):N.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=le>=2);let be=null,Te={},_e=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Ve=new xt().fromArray(_e),Xe=new xt().fromArray(Ie);function Le(F,z,Q,ne){let ae=new Uint8Array(4),se=i.createTexture();i.bindTexture(F,se),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<Q;ye++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(z,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(z+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return se}let X={};X[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc($s),J(!1),Y(Sh),oe(i.CULL_FACE),xe(Ms);function oe(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function ge(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Ce(F,z){return h[F]!==z?(i.bindFramebuffer(F,z),h[F]=z,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=z),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=z),!0):!1}function Re(F,z){let Q=f,ne=!1;if(F){Q=d.get(z),Q===void 0&&(Q=[],d.set(z,Q));let ae=F.textures;if(Q.length!==ae.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let se=0,ye=ae.length;se<ye;se++)Q[se]=i.COLOR_ATTACHMENT0+se;Q.length=ae.length,ne=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ne=!0);ne&&i.drawBuffers(Q)}function V(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let he={[Li]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};he[nf]=i.MIN,he[sf]=i.MAX;let E={[rf]:i.ZERO,[lr]:i.ONE,[af]:i.SRC_COLOR,[tc]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[cf]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[nc]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(F,z,Q,ne,ae,se,ye,Ue,Ge,st){if(F===Ms){x===!0&&(ge(i.BLEND),x=!1);return}if(x===!1&&(oe(i.BLEND),x=!0),F!==Mc){if(F!==m||st!==S){if((p!==Li||y!==Li)&&(i.blendEquation(i.FUNC_ADD),p=Li,y=Li),st)switch(F){case pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eo:i.blendFunc(i.ONE,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Eh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,w=null,R=null,T=null,P.set(0,0,0),O=0,m=F,S=st}return}ae=ae||z,se=se||Q,ye=ye||ne,(z!==p||ae!==y)&&(i.blendEquationSeparate(he[z],he[ae]),p=z,y=ae),(Q!==b||ne!==w||se!==R||ye!==T)&&(i.blendFuncSeparate(E[Q],E[ne],E[se],E[ye]),b=Q,w=ne,R=se,T=ye),(Ue.equals(P)===!1||Ge!==O)&&(i.blendColor(Ue.r,Ue.g,Ue.b,Ge),P.copy(Ue),O=Ge),m=F,S=!1}function Ae(F,z){F.side===ln?ge(i.CULL_FACE):oe(i.CULL_FACE);let Q=F.side===Kn;z&&(Q=!Q),J(Q),F.blending===pi&&F.transparent===!1?xe(Ms):xe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ne=F.stencilWrite;o.setTest(ne),ne&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ce(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(F){v!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),v=F)}function Y(F){F!==$d?(oe(i.CULL_FACE),F!==I&&(F===Sh?i.cullFace(i.BACK):F===Qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),I=F}function Ee(F){F!==D&&(k&&i.lineWidth(F),D=F)}function ce(F,z,Q){F?(oe(i.POLYGON_OFFSET_FILL),(B!==z||Z!==Q)&&(i.polygonOffset(z,Q),B=z,Z=Q)):ge(i.POLYGON_OFFSET_FILL)}function ze(F){F?oe(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function ke(F){F===void 0&&(F=i.TEXTURE0+W-1),be!==F&&(i.activeTexture(F),be=F)}function Fe(F,z,Q){Q===void 0&&(be===null?Q=i.TEXTURE0+W-1:Q=be);let ne=Te[Q];ne===void 0&&(ne={type:void 0,texture:void 0},Te[Q]=ne),(ne.type!==F||ne.texture!==z)&&(be!==Q&&(i.activeTexture(Q),be=Q),i.bindTexture(F,z||X[F]),ne.type=F,ne.texture=z)}function A(){let F=Te[be];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function L(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(F){Ve.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ve.copy(F))}function Me(F){Xe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Xe.copy(F))}function Pe(F,z){let Q=c.get(z);Q===void 0&&(Q=new WeakMap,c.set(z,Q));let ne=Q.get(F);ne===void 0&&(ne=i.getUniformBlockIndex(z,F.name),Q.set(F,ne))}function me(F,z){let ne=c.get(z).get(F);l.get(z)!==ne&&(i.uniformBlockBinding(z,ne,F.__bindingPointIndex),l.set(z,ne))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},be=null,Te={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,w=null,y=null,R=null,T=null,P=new Qe(0,0,0),O=0,S=!1,v=null,I=null,D=null,B=null,Z=null,Ve.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:ge,bindFramebuffer:Ce,drawBuffers:Re,useProgram:V,setBlending:xe,setMaterial:Ae,setFlipSided:J,setCullFace:Y,setLineWidth:Ee,setPolygonOffset:ce,setScissorTest:ze,activeTexture:ke,bindTexture:Fe,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:q,texImage2D:Se,texImage3D:de,updateUBOMapping:Pe,uniformBlockBinding:me,texStorage2D:re,texStorage3D:ve,texSubImage2D:L,texSubImage3D:K,compressedTexSubImage2D:G,compressedTexSubImage3D:pe,scissor:ue,viewport:Me,reset:Be}}function o_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):Zr("canvas")}function x(A,M,q){let L=1,K=Fe(A);if((K.width>q||K.height>q)&&(L=q/Math.max(K.width,K.height)),L<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let G=Math.floor(L*K.width),pe=Math.floor(L*K.height);h===void 0&&(h=g(G,pe));let re=M?g(G,pe):h;return re.width=G,re.height=pe,re.getContext("2d").drawImage(A,0,0,G,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+G+"x"+pe+")."),re}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,M,q,L,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let G=M;if(M===i.RED&&(q===i.FLOAT&&(G=i.R32F),q===i.HALF_FLOAT&&(G=i.R16F),q===i.UNSIGNED_BYTE&&(G=i.R8)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(G=i.R8UI),q===i.UNSIGNED_SHORT&&(G=i.R16UI),q===i.UNSIGNED_INT&&(G=i.R32UI),q===i.BYTE&&(G=i.R8I),q===i.SHORT&&(G=i.R16I),q===i.INT&&(G=i.R32I)),M===i.RG&&(q===i.FLOAT&&(G=i.RG32F),q===i.HALF_FLOAT&&(G=i.RG16F),q===i.UNSIGNED_BYTE&&(G=i.RG8)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(G=i.RG8UI),q===i.UNSIGNED_SHORT&&(G=i.RG16UI),q===i.UNSIGNED_INT&&(G=i.RG32UI),q===i.BYTE&&(G=i.RG8I),q===i.SHORT&&(G=i.RG16I),q===i.INT&&(G=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(G=i.RGB8UI),q===i.UNSIGNED_SHORT&&(G=i.RGB16UI),q===i.UNSIGNED_INT&&(G=i.RGB32UI),q===i.BYTE&&(G=i.RGB8I),q===i.SHORT&&(G=i.RGB16I),q===i.INT&&(G=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),q===i.UNSIGNED_INT&&(G=i.RGBA32UI),q===i.BYTE&&(G=i.RGBA8I),q===i.SHORT&&(G=i.RGBA16I),q===i.INT&&(G=i.RGBA32I)),M===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),M===i.RGBA){let pe=K?La:Rt.getTransfer(L);q===i.FLOAT&&(G=i.RGBA32F),q===i.HALF_FLOAT&&(G=i.RGBA16F),q===i.UNSIGNED_BYTE&&(G=pe===Vt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function y(A,M){let q;return A?M===null||M===$i||M===la?q=i.DEPTH24_STENCIL8:M===oi?q=i.DEPTH32F_STENCIL8:M===ca&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$i||M===la?q=i.DEPTH_COMPONENT24:M===oi?q=i.DEPTH_COMPONENT32F:M===ca&&(q=i.DEPTH_COMPONENT16),q}function R(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==cn&&A.minFilter!==$t?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){let M=A.target;M.removeEventListener("dispose",T),O(M),M.isVideoTexture&&u.delete(M)}function P(A){let M=A.target;M.removeEventListener("dispose",P),v(M)}function O(A){let M=n.get(A);if(M.__webglInit===void 0)return;let q=A.source,L=d.get(q);if(L){let K=L[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(A),Object.keys(L).length===0&&d.delete(q)}n.remove(A)}function S(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let q=A.source,L=d.get(q);delete L[M.__cacheKey],a.memory.textures--}function v(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(M.__webglFramebuffer[L]))for(let K=0;K<M.__webglFramebuffer[L].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[L][K]);else i.deleteFramebuffer(M.__webglFramebuffer[L]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[L])}else{if(Array.isArray(M.__webglFramebuffer))for(let L=0;L<M.__webglFramebuffer.length;L++)i.deleteFramebuffer(M.__webglFramebuffer[L]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let L=0;L<M.__webglColorRenderbuffer.length;L++)M.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[L]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=A.textures;for(let L=0,K=q.length;L<K;L++){let G=n.get(q[L]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(q[L])}n.remove(A)}let I=0;function D(){I=0}function B(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function Z(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function W(A,M){let q=n.get(A);if(A.isVideoTexture&&ze(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&q.__version!==A.version){let L=A.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(q,A,M);return}}else A.isExternalTexture&&(q.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function k(A,M){let q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){X(q,A,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function le(A,M){let q=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){X(q,A,M);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function N(A,M){let q=n.get(A);if(A.version>0&&q.__version!==A.version){oe(q,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}let be={[Wi]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},Te={[cn]:i.NEAREST,[Dc]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},_e={[Pf]:i.NEVER,[Uf]:i.ALWAYS,[If]:i.LESS,[Bh]:i.LEQUAL,[Df]:i.EQUAL,[Ff]:i.GEQUAL,[Lf]:i.GREATER,[Nf]:i.NOTEQUAL};function Ie(A,M){if(M.type===oi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===$t||M.magFilter===oa||M.magFilter===dr||M.magFilter===gi||M.minFilter===$t||M.minFilter===oa||M.minFilter===dr||M.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,be[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,be[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,be[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Te[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Te[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,_e[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===cn||M.minFilter!==dr&&M.minFilter!==gi||M.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ve(A,M){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));let L=M.source,K=d.get(L);K===void 0&&(K={},d.set(L,K));let G=Z(M);if(G!==A.__cacheKey){K[G]===void 0&&(K[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),K[G].usedTimes++;let pe=K[A.__cacheKey];pe!==void 0&&(K[A.__cacheKey].usedTimes--,pe.usedTimes===0&&S(M)),A.__cacheKey=G,A.__webglTexture=K[G].texture}return q}function Xe(A,M,q){return Math.floor(Math.floor(A/q)/M)}function Le(A,M,q,L){let G=A.updateRanges;if(G.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,q,L,M.data);else{G.sort((de,ue)=>de.start-ue.start);let pe=0;for(let de=1;de<G.length;de++){let ue=G[pe],Me=G[de],Pe=ue.start+ue.count,me=Xe(Me.start,M.width,4),Be=Xe(ue.start,M.width,4);Me.start<=Pe+1&&me===Be&&Xe(Me.start+Me.count-1,M.width,4)===me?ue.count=Math.max(ue.count,Me.start+Me.count-ue.start):(++pe,G[pe]=Me)}G.length=pe+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),ve=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let de=0,ue=G.length;de<ue;de++){let Me=G[de],Pe=Math.floor(Me.start/4),me=Math.ceil(Me.count/4),Be=Pe%M.width,F=Math.floor(Pe/M.width),z=me,Q=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Be,F,z,Q,q,L,M.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function X(A,M,q){let L=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(L=i.TEXTURE_3D);let K=Ve(A,M),G=M.source;t.bindTexture(L,A.__webglTexture,i.TEXTURE0+q);let pe=n.get(G);if(G.version!==pe.__version||K===!0){t.activeTexture(i.TEXTURE0+q);let re=Rt.getPrimaries(Rt.workingColorSpace),ve=M.colorSpace===Bi?null:Rt.getPrimaries(M.colorSpace),Se=M.colorSpace===Bi||re===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let de=x(M.image,!1,s.maxTextureSize);de=ke(M,de);let ue=r.convert(M.format,M.colorSpace),Me=r.convert(M.type),Pe=w(M.internalFormat,ue,Me,M.colorSpace,M.isVideoTexture);Ie(L,M);let me,Be=M.mipmaps,F=M.isVideoTexture!==!0,z=pe.__version===void 0||K===!0,Q=G.dataReady,ne=R(M,de);if(M.isDepthTexture)Pe=y(M.format===ha,M.type),z&&(F?t.texStorage2D(i.TEXTURE_2D,1,Pe,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Pe,de.width,de.height,0,ue,Me,null));else if(M.isDataTexture)if(Be.length>0){F&&z&&t.texStorage2D(i.TEXTURE_2D,ne,Pe,Be[0].width,Be[0].height);for(let ae=0,se=Be.length;ae<se;ae++)me=Be[ae],F?Q&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,me.width,me.height,ue,Me,me.data):t.texImage2D(i.TEXTURE_2D,ae,Pe,me.width,me.height,0,ue,Me,me.data);M.generateMipmaps=!1}else F?(z&&t.texStorage2D(i.TEXTURE_2D,ne,Pe,de.width,de.height),Q&&Le(M,de,ue,Me)):t.texImage2D(i.TEXTURE_2D,0,Pe,de.width,de.height,0,ue,Me,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,Pe,Be[0].width,Be[0].height,de.depth);for(let ae=0,se=Be.length;ae<se;ae++)if(me=Be[ae],M.format!==Un)if(ue!==null)if(F){if(Q)if(M.layerUpdates.size>0){let ye=Xh(me.width,me.height,M.format,M.type);for(let Ue of M.layerUpdates){let Ge=me.data.subarray(Ue*ye/me.data.BYTES_PER_ELEMENT,(Ue+1)*ye/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ue,me.width,me.height,1,ue,Ge)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,me.width,me.height,de.depth,ue,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Pe,me.width,me.height,de.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,me.width,me.height,de.depth,ue,Me,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Pe,me.width,me.height,de.depth,0,ue,Me,me.data)}else{F&&z&&t.texStorage2D(i.TEXTURE_2D,ne,Pe,Be[0].width,Be[0].height);for(let ae=0,se=Be.length;ae<se;ae++)me=Be[ae],M.format!==Un?ue!==null?F?Q&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,me.width,me.height,ue,me.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Pe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Q&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,me.width,me.height,ue,Me,me.data):t.texImage2D(i.TEXTURE_2D,ae,Pe,me.width,me.height,0,ue,Me,me.data)}else if(M.isDataArrayTexture)if(F){if(z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,Pe,de.width,de.height,de.depth),Q)if(M.layerUpdates.size>0){let ae=Xh(de.width,de.height,M.format,M.type);for(let se of M.layerUpdates){let ye=de.data.subarray(se*ae/de.data.BYTES_PER_ELEMENT,(se+1)*ae/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,de.width,de.height,1,ue,Me,ye)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,ue,Me,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,de.width,de.height,de.depth,0,ue,Me,de.data);else if(M.isData3DTexture)F?(z&&t.texStorage3D(i.TEXTURE_3D,ne,Pe,de.width,de.height,de.depth),Q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,ue,Me,de.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,de.width,de.height,de.depth,0,ue,Me,de.data);else if(M.isFramebufferTexture){if(z)if(F)t.texStorage2D(i.TEXTURE_2D,ne,Pe,de.width,de.height);else{let ae=de.width,se=de.height;for(let ye=0;ye<ne;ye++)t.texImage2D(i.TEXTURE_2D,ye,Pe,ae,se,0,ue,Me,null),ae>>=1,se>>=1}}else if(Be.length>0){if(F&&z){let ae=Fe(Be[0]);t.texStorage2D(i.TEXTURE_2D,ne,Pe,ae.width,ae.height)}for(let ae=0,se=Be.length;ae<se;ae++)me=Be[ae],F?Q&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ue,Me,me):t.texImage2D(i.TEXTURE_2D,ae,Pe,ue,Me,me);M.generateMipmaps=!1}else if(F){if(z){let ae=Fe(de);t.texStorage2D(i.TEXTURE_2D,ne,Pe,ae.width,ae.height)}Q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Me,de)}else t.texImage2D(i.TEXTURE_2D,0,Pe,ue,Me,de);m(M)&&p(L),pe.__version=G.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function oe(A,M,q){if(M.image.length!==6)return;let L=Ve(A,M),K=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+q);let G=n.get(K);if(K.version!==G.__version||L===!0){t.activeTexture(i.TEXTURE0+q);let pe=Rt.getPrimaries(Rt.workingColorSpace),re=M.colorSpace===Bi?null:Rt.getPrimaries(M.colorSpace),ve=M.colorSpace===Bi||pe===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Se=M.isCompressedTexture||M.image[0].isCompressedTexture,de=M.image[0]&&M.image[0].isDataTexture,ue=[];for(let se=0;se<6;se++)!Se&&!de?ue[se]=x(M.image[se],!0,s.maxCubemapSize):ue[se]=de?M.image[se].image:M.image[se],ue[se]=ke(M,ue[se]);let Me=ue[0],Pe=r.convert(M.format,M.colorSpace),me=r.convert(M.type),Be=w(M.internalFormat,Pe,me,M.colorSpace),F=M.isVideoTexture!==!0,z=G.__version===void 0||L===!0,Q=K.dataReady,ne=R(M,Me);Ie(i.TEXTURE_CUBE_MAP,M);let ae;if(Se){F&&z&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Be,Me.width,Me.height);for(let se=0;se<6;se++){ae=ue[se].mipmaps;for(let ye=0;ye<ae.length;ye++){let Ue=ae[ye];M.format!==Un?Pe!==null?F?Q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye,0,0,Ue.width,Ue.height,Pe,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye,Be,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye,0,0,Ue.width,Ue.height,Pe,me,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye,Be,Ue.width,Ue.height,0,Pe,me,Ue.data)}}}else{if(ae=M.mipmaps,F&&z){ae.length>0&&ne++;let se=Fe(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Be,se.width,se.height)}for(let se=0;se<6;se++)if(de){F?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ue[se].width,ue[se].height,Pe,me,ue[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Be,ue[se].width,ue[se].height,0,Pe,me,ue[se].data);for(let ye=0;ye<ae.length;ye++){let Ge=ae[ye].image[se].image;F?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye+1,0,0,Ge.width,Ge.height,Pe,me,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye+1,Be,Ge.width,Ge.height,0,Pe,me,Ge.data)}}else{F?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Pe,me,ue[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Be,Pe,me,ue[se]);for(let ye=0;ye<ae.length;ye++){let Ue=ae[ye];F?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye+1,0,0,Pe,me,Ue.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye+1,Be,Pe,me,Ue.image[se])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),G.__version=K.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ge(A,M,q,L,K,G){let pe=r.convert(q.format,q.colorSpace),re=r.convert(q.type),ve=w(q.internalFormat,pe,re,q.colorSpace),Se=n.get(M),de=n.get(q);if(de.__renderTarget=M,!Se.__hasExternalTextures){let ue=Math.max(1,M.width>>G),Me=Math.max(1,M.height>>G);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,G,ve,ue,Me,M.depth,0,pe,re,null):t.texImage2D(K,G,ve,ue,Me,0,pe,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ce(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,K,de.__webglTexture,0,Ee(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,K,de.__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(A,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let L=M.depthTexture,K=L&&L.isDepthTexture?L.type:null,G=y(M.stencilBuffer,K),pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=Ee(M);ce(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,G,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,G,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,G,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,A)}else{let L=M.textures;for(let K=0;K<L.length;K++){let G=L[K],pe=r.convert(G.format,G.colorSpace),re=r.convert(G.type),ve=w(G.internalFormat,pe,re,G.colorSpace),Se=Ee(M);q&&ce(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ve,M.width,M.height):ce(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ve,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ve,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=n.get(M.depthTexture);L.__renderTarget=M,(!L.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);let K=L.__webglTexture,G=Ee(M);if(M.depthTexture.format===Yr)ce(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(M.depthTexture.format===ha)ce(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function V(A){let M=n.get(A),q=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let L=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),L){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,L.removeEventListener("dispose",K)};L.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=L}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let L=A.texture.mipmaps;L&&L.length>0?Re(M.__webglFramebuffer[0],A):Re(M.__webglFramebuffer,A)}else if(q){M.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[L]),M.__webglDepthbuffer[L]===void 0)M.__webglDepthbuffer[L]=i.createRenderbuffer(),Ce(M.__webglDepthbuffer[L],A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,G)}}else{let L=A.texture.mipmaps;if(L&&L.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ce(M.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,G)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(A,M,q){let L=n.get(A);M!==void 0&&ge(L.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&V(A)}function E(A){let M=A.texture,q=n.get(A),L=n.get(M);A.addEventListener("dispose",P);let K=A.textures,G=A.isWebGLCubeRenderTarget===!0,pe=K.length>1;if(pe||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=M.version,a.memory.textures++),G){q.__webglFramebuffer=[];for(let re=0;re<6;re++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[re]=[];for(let ve=0;ve<M.mipmaps.length;ve++)q.__webglFramebuffer[re][ve]=i.createFramebuffer()}else q.__webglFramebuffer[re]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let re=0;re<M.mipmaps.length;re++)q.__webglFramebuffer[re]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(pe)for(let re=0,ve=K.length;re<ve;re++){let Se=n.get(K[re]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ce(A)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let re=0;re<K.length;re++){let ve=K[re];q.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[re]);let Se=r.convert(ve.format,ve.colorSpace),de=r.convert(ve.type),ue=w(ve.internalFormat,Se,de,ve.colorSpace,A.isXRRenderTarget===!0),Me=Ee(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,ue,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,q.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(q.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,M);for(let re=0;re<6;re++)if(M.mipmaps&&M.mipmaps.length>0)for(let ve=0;ve<M.mipmaps.length;ve++)ge(q.__webglFramebuffer[re][ve],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve);else ge(q.__webglFramebuffer[re],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let re=0,ve=K.length;re<ve;re++){let Se=K[re],de=n.get(Se),ue=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,de.__webglTexture),Ie(ue,Se),ge(q.__webglFramebuffer,A,Se,i.COLOR_ATTACHMENT0+re,ue,0),m(Se)&&p(ue)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,L.__webglTexture),Ie(re,M),M.mipmaps&&M.mipmaps.length>0)for(let ve=0;ve<M.mipmaps.length;ve++)ge(q.__webglFramebuffer[ve],A,M,i.COLOR_ATTACHMENT0,re,ve);else ge(q.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,re,0);m(M)&&p(re),t.unbindTexture()}A.depthBuffer&&V(A)}function xe(A){let M=A.textures;for(let q=0,L=M.length;q<L;q++){let K=M[q];if(m(K)){let G=b(A),pe=n.get(K).__webglTexture;t.bindTexture(G,pe),p(G),t.unbindTexture()}}}let Ae=[],J=[];function Y(A){if(A.samples>0){if(ce(A)===!1){let M=A.textures,q=A.width,L=A.height,K=i.COLOR_BUFFER_BIT,G=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(A),re=M.length>1;if(re)for(let Se=0;Se<M.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let ve=A.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Se]);let de=n.get(M[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,q,L,0,0,q,L,K,i.NEAREST),l===!0&&(Ae.length=0,J.length=0,Ae.push(i.COLOR_ATTACHMENT0+Se),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ae.push(G),J.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Se=0;Se<M.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Se]);let de=n.get(M[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ee(A){return Math.min(s.maxSamples,A.samples)}function ce(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ze(A){let M=a.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function ke(A,M){let q=A.colorSpace,L=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||q!==Nn&&q!==Bi&&(Rt.getTransfer(q)===Vt?(L!==Un||K!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function Fe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=k,this.setTexture3D=le,this.setTextureCube=N,this.rebindTextures=he,this.setupRenderTarget=E,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ce}function c_(i,e){function t(n,s=Bi){let r,a=Rt.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ch)return i.BYTE;if(n===Ph)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Nh)return i.RGB;if(n===Un)return i.RGBA;if(n===Yr)return i.DEPTH_COMPONENT;if(n===ha)return i.DEPTH_STENCIL;if(n===ua)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===Fh)return i.RG;if(n===Oc)return i.RG_INTEGER;if(n===Bc)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(a===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zc||n===kc||n===Hc||n===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Wc||n===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gc||n===Wc)return a===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qc||n===Yc||n===Zc||n===Kc||n===jc||n===Jc||n===$c||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ol||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return a===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===hl||n===ul||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===la?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:l_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends Xi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new su,p={},b=t.getContextAttributes(),w=null,y=null,R=[],T=[],P=new tt,O=null,S=new An;S.viewport=new xt;let v=new An;v.viewport=new xt;let I=[S,v],D=new yc,B=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let oe=R[X];return oe===void 0&&(oe=new Qr,R[X]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(X){let oe=R[X];return oe===void 0&&(oe=new Qr,R[X]=oe),oe.getGripSpace()},this.getHand=function(X){let oe=R[X];return oe===void 0&&(oe=new Qr,R[X]=oe),oe.getHandSpace()};function W(X){let oe=T.indexOf(X.inputSource);if(oe===-1)return;let ge=R[oe];ge!==void 0&&(ge.update(X.inputSource,X.frame,c||a),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",le);for(let X=0;X<R.length;X++){let oe=T[X];oe!==null&&(T[X]=null,R[X].disconnect(oe))}B=null,Z=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(w),f=null,d=null,h=null,s=null,y=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",k),s.addEventListener("inputsourceschange",le),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ce=null,Re=null;b.depth&&(Re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=b.stencil?ha:Yr,Ce=b.stencil?la:$i);let V={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(V),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ti(d.textureWidth,d.textureHeight,{format:Un,type:Fn,depthTexture:new rr(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ti(f.framebufferWidth,f.framebufferHeight,{format:Un,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(X){for(let oe=0;oe<X.removed.length;oe++){let ge=X.removed[oe],Ce=T.indexOf(ge);Ce>=0&&(T[Ce]=null,R[Ce].disconnect(ge))}for(let oe=0;oe<X.added.length;oe++){let ge=X.added[oe],Ce=T.indexOf(ge);if(Ce===-1){for(let V=0;V<R.length;V++)if(V>=T.length){T.push(ge),Ce=V;break}else if(T[V]===null){T[V]=ge,Ce=V;break}if(Ce===-1)break}let Re=R[Ce];Re&&Re.connect(ge)}}let N=new U,be=new U;function Te(X,oe,ge){N.setFromMatrixPosition(oe.matrixWorld),be.setFromMatrixPosition(ge.matrixWorld);let Ce=N.distanceTo(be),Re=oe.projectionMatrix.elements,V=ge.projectionMatrix.elements,he=Re[14]/(Re[10]-1),E=Re[14]/(Re[10]+1),xe=(Re[9]+1)/Re[5],Ae=(Re[9]-1)/Re[5],J=(Re[8]-1)/Re[0],Y=(V[8]+1)/V[0],Ee=he*J,ce=he*Y,ze=Ce/(-J+Y),ke=ze*-J;if(oe.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ke),X.translateZ(ze),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Re[10]===-1)X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Fe=he+ze,A=E+ze,M=Ee-ke,q=ce+(Ce-ke),L=xe*E/A*Fe,K=Ae*E/A*Fe;X.projectionMatrix.makePerspective(M,q,L,K,Fe,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function _e(X,oe){oe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(oe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let oe=X.near,ge=X.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),D.near=v.near=S.near=oe,D.far=v.far=S.far=ge,(B!==D.near||Z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,Z=D.far),D.layers.mask=X.layers.mask|6,S.layers.mask=D.layers.mask&3,v.layers.mask=D.layers.mask&5;let Ce=X.parent,Re=D.cameras;_e(D,Ce);for(let V=0;V<Re.length;V++)_e(Re[V],Ce);Re.length===2?Te(D,S,v):D.projectionMatrix.copy(S.projectionMatrix),Ie(X,D,Ce)};function Ie(X,oe,ge){ge===null?X.matrix.copy(oe.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(oe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=tr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(X){return p[X]};let Ve=null;function Xe(X,oe){if(u=oe.getViewerPose(c||a),g=oe,u!==null){let ge=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ce=!1;ge.length!==D.cameras.length&&(D.cameras.length=0,Ce=!0);for(let E=0;E<ge.length;E++){let xe=ge[E],Ae=null;if(f!==null)Ae=f.getViewport(xe);else{let Y=h.getViewSubImage(d,xe);Ae=Y.viewport,E===0&&(e.setRenderTargetTextures(y,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(y))}let J=I[E];J===void 0&&(J=new An,J.layers.enable(E),J.viewport=new xt,I[E]=J),J.matrix.fromArray(xe.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(xe.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),E===0&&(D.matrix.copy(J.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ce===!0&&D.cameras.push(J)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let E=h.getDepthInformation(ge[0]);E&&E.isValid&&E.texture&&m.init(E,s.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let E=0;E<ge.length;E++){let xe=ge[E].camera;if(xe){let Ae=p[xe];Ae||(Ae=new Ga,p[xe]=Ae);let J=h.getCameraImage(xe);Ae.sourceTexture=J}}}}for(let ge=0;ge<R.length;ge++){let Ce=T[ge],Re=R[ge];Ce!==null&&Re!==void 0&&Re.update(Ce,oe,c||a)}Ve&&Ve(X,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Le=new dp;Le.setAnimationLoop(Xe),this.setAnimationLoop=function(X){Ve=X},this.dispose=function(){}}},mr=new Ni,u_=new ht;function d_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,w,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),w=b.envMap,y=b.envMapRotation;w&&(m.envMap.value=w,mr.copy(y),mr.x*=-1,mr.y*=-1,mr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),m.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(mr)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let y=w.program;n.uniformBlockBinding(b,y)}function c(b,w){let y=s[b.id];y===void 0&&(g(b),y=u(b),s[b.id]=y,b.addEventListener("dispose",m));let R=w.program;n.updateUBOMapping(b,R);let T=e.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function u(b){let w=h();b.__bindingPointIndex=w;let y=i.createBuffer(),R=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let w=s[b.id],y=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,P=y.length;T<P;T++){let O=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,v=O.length;S<v;S++){let I=O[S];if(f(I,T,S,R)===!0){let D=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],Z=0;for(let W=0;W<B.length;W++){let k=B[W],le=x(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,D+Z,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,Z),Z+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,w,y,R){let T=b.value,P=w+"_"+y;if(R[P]===void 0)return typeof T=="number"||typeof T=="boolean"?R[P]=T:R[P]=T.clone(),!0;{let O=R[P];if(typeof T=="number"||typeof T=="boolean"){if(O!==T)return R[P]=T,!0}else if(O.equals(T)===!1)return O.copy(T),!0}return!1}function g(b){let w=b.uniforms,y=0,R=16;for(let P=0,O=w.length;P<O;P++){let S=Array.isArray(w[P])?w[P]:[w[P]];for(let v=0,I=S.length;v<I;v++){let D=S[v],B=Array.isArray(D.value)?D.value:[D.value];for(let Z=0,W=B.length;Z<W;Z++){let k=B[Z],le=x(k),N=y%R,be=N%le.boundary,Te=N+be;y+=be,Te!==0&&R-Te<le.storage&&(y+=R-Te),D.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=le.storage}}}let T=y%R;return T>0&&(y+=R-T),b.__size=y,b.__cache={},this}function x(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){let w=b.target;w.removeEventListener("dispose",m);let y=a.indexOf(w.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var xl=class{constructor(e={}){let{canvas:t=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=nn;let T=0,P=0,O=null,S=-1,v=null,I=new xt,D=new xt,B=null,Z=new Qe(0),W=0,k=t.width,le=t.height,N=1,be=null,Te=null,_e=new xt(0,0,k,le),Ie=new xt(0,0,k,le),Ve=!1,Xe=new ia,Le=!1,X=!1,oe=new ht,ge=new U,Ce=new xt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function he(){return O===null?N:1}let E=n;function xe(_,H){return t.getContext(_,H)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ne,!1),t.addEventListener("webglcontextcreationerror",ae,!1),E===null){let H="webgl2";if(E=xe(H,_),E===null)throw xe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ae,J,Y,Ee,ce,ze,ke,Fe,A,M,q,L,K,G,pe,re,ve,Se,de,ue,Me,Pe,me,Be;function F(){Ae=new Iv(E),Ae.init(),Pe=new c_(E,Ae),J=new wv(E,Ae,e,Pe),Y=new a_(E,Ae),J.reversedDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),Ee=new Nv(E),ce=new Yy,ze=new o_(E,Ae,Y,ce,J,Pe,Ee),ke=new Tv(y),Fe=new Pv(y),A=new kg(E),me=new bv(E,A),M=new Dv(E,A,Ee,me),q=new Uv(E,M,A,Ee),de=new Fv(E,J,ze),re=new Ev(ce),L=new qy(y,ke,Fe,Ae,J,me,re),K=new d_(y,ce),G=new Ky,pe=new t_(Ae),Se=new Mv(y,ke,Fe,Y,q,f,l),ve=new s_(y,q,J),Be=new f_(E,Ee,J,Y),ue=new Sv(E,Ae,Ee),Me=new Lv(E,Ae,Ee),Ee.programs=L.programs,y.capabilities=J,y.extensions=Ae,y.properties=ce,y.renderLists=G,y.shadowMap=ve,y.state=Y,y.info=Ee}F();let z=new ru(y,E);this.xr=z,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let _=Ae.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ae.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(_){_!==void 0&&(N=_,this.setSize(k,le,!1))},this.getSize=function(_){return _.set(k,le)},this.setSize=function(_,H,te=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=_,le=H,t.width=Math.floor(_*N),t.height=Math.floor(H*N),te===!0&&(t.style.width=_+"px",t.style.height=H+"px"),this.setViewport(0,0,_,H)},this.getDrawingBufferSize=function(_){return _.set(k*N,le*N).floor()},this.setDrawingBufferSize=function(_,H,te){k=_,le=H,N=te,t.width=Math.floor(_*te),t.height=Math.floor(H*te),this.setViewport(0,0,_,H)},this.getCurrentViewport=function(_){return _.copy(I)},this.getViewport=function(_){return _.copy(_e)},this.setViewport=function(_,H,te,ie){_.isVector4?_e.set(_.x,_.y,_.z,_.w):_e.set(_,H,te,ie),Y.viewport(I.copy(_e).multiplyScalar(N).round())},this.getScissor=function(_){return _.copy(Ie)},this.setScissor=function(_,H,te,ie){_.isVector4?Ie.set(_.x,_.y,_.z,_.w):Ie.set(_,H,te,ie),Y.scissor(D.copy(Ie).multiplyScalar(N).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(_){Y.setScissorTest(Ve=_)},this.setOpaqueSort=function(_){be=_},this.setTransparentSort=function(_){Te=_},this.getClearColor=function(_){return _.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(_=!0,H=!0,te=!0){let ie=0;if(_){let $=!1;if(O!==null){let De=O.texture.format;$=De===Bc||De===Oc||De===Uc}if($){let De=O.texture.type,He=De===Fn||De===$i||De===ca||De===la||De===Nc||De===Fc,nt=Se.getClearColor(),je=Se.getClearAlpha(),rt=nt.r,ut=nt.g,ct=nt.b;He?(g[0]=rt,g[1]=ut,g[2]=ct,g[3]=je,E.clearBufferuiv(E.COLOR,0,g)):(x[0]=rt,x[1]=ut,x[2]=ct,x[3]=je,E.clearBufferiv(E.COLOR,0,x))}else ie|=E.COLOR_BUFFER_BIT}H&&(ie|=E.DEPTH_BUFFER_BIT),te&&(ie|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ne,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Se.dispose(),G.dispose(),pe.dispose(),ce.dispose(),ke.dispose(),Fe.dispose(),q.dispose(),me.dispose(),Be.dispose(),L.dispose(),z.dispose(),z.removeEventListener("sessionstart",et),z.removeEventListener("sessionend",Ft),jt.stop()};function Q(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ne(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let _=Ee.autoReset,H=ve.enabled,te=ve.autoUpdate,ie=ve.needsUpdate,$=ve.type;F(),Ee.autoReset=_,ve.enabled=H,ve.autoUpdate=te,ve.needsUpdate=ie,ve.type=$}function ae(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function se(_){let H=_.target;H.removeEventListener("dispose",se),ye(H)}function ye(_){Ue(_),ce.remove(_)}function Ue(_){let H=ce.get(_).programs;H!==void 0&&(H.forEach(function(te){L.releaseProgram(te)}),_.isShaderMaterial&&L.releaseShaderCache(_))}this.renderBufferDirect=function(_,H,te,ie,$,De){H===null&&(H=Re);let He=$.isMesh&&$.matrixWorld.determinant()<0,nt=Ln(_,H,te,ie,$);Y.setMaterial(ie,He);let je=te.index,rt=1;if(ie.wireframe===!0){if(je=M.getWireframeAttribute(te),je===void 0)return;rt=2}let ut=te.drawRange,ct=te.attributes.position,St=ut.start*rt,Ot=(ut.start+ut.count)*rt;De!==null&&(St=Math.max(St,De.start*rt),Ot=Math.min(Ot,(De.start+De.count)*rt)),je!==null?(St=Math.max(St,0),Ot=Math.min(Ot,je.count)):ct!=null&&(St=Math.max(St,0),Ot=Math.min(Ot,ct.count));let tn=Ot-St;if(tn<0||tn===1/0)return;me.setup($,ie,nt,te,je);let Wt,Bt=ue;if(je!==null&&(Wt=A.get(je),Bt=Me,Bt.setIndex(Wt)),$.isMesh)ie.wireframe===!0?(Y.setLineWidth(ie.wireframeLinewidth*he()),Bt.setMode(E.LINES)):Bt.setMode(E.TRIANGLES);else if($.isLine){let C=ie.linewidth;C===void 0&&(C=1),Y.setLineWidth(C*he()),$.isLineSegments?Bt.setMode(E.LINES):$.isLineLoop?Bt.setMode(E.LINE_LOOP):Bt.setMode(E.LINE_STRIP)}else $.isPoints?Bt.setMode(E.POINTS):$.isSprite&&Bt.setMode(E.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Bt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))Bt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let C=$._multiDrawStarts,ee=$._multiDrawCounts,j=$._multiDrawCount,fe=je?A.get(je).bytesPerElement:1,Oe=ce.get(ie).currentProgram.getUniforms();for(let qe=0;qe<j;qe++)Oe.setValue(E,"_gl_DrawID",qe),Bt.render(C[qe]/fe,ee[qe])}else if($.isInstancedMesh)Bt.renderInstances(St,tn,$.count);else if(te.isInstancedBufferGeometry){let C=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ee=Math.min(te.instanceCount,C);Bt.renderInstances(St,tn,ee)}else Bt.render(St,tn)};function Ge(_,H,te){_.transparent===!0&&_.side===ln&&_.forceSinglePass===!1?(_.side=Kn,_.needsUpdate=!0,ei(_,H,te),_.side=Gn,_.needsUpdate=!0,ei(_,H,te),_.side=ln):ei(_,H,te)}this.compile=function(_,H,te=null){te===null&&(te=_),p=pe.get(te),p.init(H),w.push(p),te.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),_!==te&&_.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let ie=new Set;return _.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let De=$.material;if(De)if(Array.isArray(De))for(let He=0;He<De.length;He++){let nt=De[He];Ge(nt,te,$),ie.add(nt)}else Ge(De,te,$),ie.add(De)}),p=w.pop(),ie},this.compileAsync=function(_,H,te=null){let ie=this.compile(_,H,te);return new Promise($=>{function De(){if(ie.forEach(function(He){ce.get(He).currentProgram.isReady()&&ie.delete(He)}),ie.size===0){$(_);return}setTimeout(De,10)}Ae.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let st=null;function ft(_){st&&st(_)}function et(){jt.stop()}function Ft(){jt.start()}let jt=new dp;jt.setAnimationLoop(ft),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(_){st=_,z.setAnimationLoop(_),_===null?jt.stop():jt.start()},z.addEventListener("sessionstart",et),z.addEventListener("sessionend",Ft),this.render=function(_,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(H),H=z.getCamera()),_.isScene===!0&&_.onBeforeRender(y,_,H,O),p=pe.get(_,w.length),p.init(H),w.push(p),oe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Xe.setFromProjectionMatrix(oe,Ii,H.reversedDepth),X=this.localClippingEnabled,Le=re.init(this.clippingPlanes,X),m=G.get(_,b.length),m.init(),b.push(m),z.enabled===!0&&z.isPresenting===!0){let De=y.xr.getDepthSensingMesh();De!==null&&kt(De,H,-1/0,y.sortObjects)}kt(_,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(be,Te),V=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,V&&Se.addToRenderList(m,_),this.info.render.frame++,Le===!0&&re.beginShadows();let te=p.state.shadowsArray;ve.render(te,_,H),Le===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,$=m.transmissive;if(p.setupLights(),H.isArrayCamera){let De=H.cameras;if($.length>0)for(let He=0,nt=De.length;He<nt;He++){let je=De[He];xn(ie,$,_,je)}V&&Se.render(_);for(let He=0,nt=De.length;He<nt;He++){let je=De[He];Jt(m,_,je,je.viewport)}}else $.length>0&&xn(ie,$,_,H),V&&Se.render(_),Jt(m,_,H);O!==null&&P===0&&(ze.updateMultisampleRenderTarget(O),ze.updateRenderTargetMipmap(O)),_.isScene===!0&&_.onAfterRender(y,_,H),me.resetDefaultState(),S=-1,v=null,w.pop(),w.length>0?(p=w[w.length-1],Le===!0&&re.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function kt(_,H,te,ie){if(_.visible===!1)return;if(_.layers.test(H.layers)){if(_.isGroup)te=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(H);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Xe.intersectsSprite(_)){ie&&Ce.setFromMatrixPosition(_.matrixWorld).applyMatrix4(oe);let He=q.update(_),nt=_.material;nt.visible&&m.push(_,He,nt,te,Ce.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Xe.intersectsObject(_))){let He=q.update(_),nt=_.material;if(ie&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ce.copy(_.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Ce.copy(He.boundingSphere.center)),Ce.applyMatrix4(_.matrixWorld).applyMatrix4(oe)),Array.isArray(nt)){let je=He.groups;for(let rt=0,ut=je.length;rt<ut;rt++){let ct=je[rt],St=nt[ct.materialIndex];St&&St.visible&&m.push(_,He,St,te,Ce.z,ct)}}else nt.visible&&m.push(_,He,nt,te,Ce.z,null)}}let De=_.children;for(let He=0,nt=De.length;He<nt;He++)kt(De[He],H,te,ie)}function Jt(_,H,te,ie){let $=_.opaque,De=_.transmissive,He=_.transparent;p.setupLightsView(te),Le===!0&&re.setGlobalState(y.clippingPlanes,te),ie&&Y.viewport(I.copy(ie)),$.length>0&&dn($,H,te),De.length>0&&dn(De,H,te),He.length>0&&dn(He,H,te),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function xn(_,H,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new ti(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?Qi:Fn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));let De=p.state.transmissionRenderTarget[ie.id],He=ie.viewport||I;De.setSize(He.z*y.transmissionResolutionScale,He.w*y.transmissionResolutionScale);let nt=y.getRenderTarget(),je=y.getActiveCubeFace(),rt=y.getActiveMipmapLevel();y.setRenderTarget(De),y.getClearColor(Z),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),V&&Se.render(te);let ut=y.toneMapping;y.toneMapping=bs;let ct=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),Le===!0&&re.setGlobalState(y.clippingPlanes,ie),dn(_,te,ie),ze.updateMultisampleRenderTarget(De),ze.updateRenderTargetMipmap(De),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Ot=0,tn=H.length;Ot<tn;Ot++){let Wt=H[Ot],Bt=Wt.object,C=Wt.geometry,ee=Wt.material,j=Wt.group;if(ee.side===ln&&Bt.layers.test(ie.layers)){let fe=ee.side;ee.side=Kn,ee.needsUpdate=!0,xi(Bt,te,ie,C,ee,j),ee.side=fe,ee.needsUpdate=!0,St=!0}}St===!0&&(ze.updateMultisampleRenderTarget(De),ze.updateRenderTargetMipmap(De))}y.setRenderTarget(nt,je,rt),y.setClearColor(Z,W),ct!==void 0&&(ie.viewport=ct),y.toneMapping=ut}function dn(_,H,te){let ie=H.isScene===!0?H.overrideMaterial:null;for(let $=0,De=_.length;$<De;$++){let He=_[$],nt=He.object,je=He.geometry,rt=He.group,ut=He.material;ut.allowOverride===!0&&ie!==null&&(ut=ie),nt.layers.test(te.layers)&&xi(nt,H,te,je,ut,rt)}}function xi(_,H,te,ie,$,De){_.onBeforeRender(y,H,te,ie,$,De),_.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),$.onBeforeRender(y,H,te,ie,_,De),$.transparent===!0&&$.side===ln&&$.forceSinglePass===!1?($.side=Kn,$.needsUpdate=!0,y.renderBufferDirect(te,H,ie,$,_,De),$.side=Gn,$.needsUpdate=!0,y.renderBufferDirect(te,H,ie,$,_,De),$.side=ln):y.renderBufferDirect(te,H,ie,$,_,De),_.onAfterRender(y,H,te,ie,$,De)}function ei(_,H,te){H.isScene!==!0&&(H=Re);let ie=ce.get(_),$=p.state.lights,De=p.state.shadowsArray,He=$.state.version,nt=L.getParameters(_,$.state,De,H,te),je=L.getProgramCacheKey(nt),rt=ie.programs;ie.environment=_.isMeshStandardMaterial?H.environment:null,ie.fog=H.fog,ie.envMap=(_.isMeshStandardMaterial?Fe:ke).get(_.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&_.envMap===null?H.environmentRotation:_.envMapRotation,rt===void 0&&(_.addEventListener("dispose",se),rt=new Map,ie.programs=rt);let ut=rt.get(je);if(ut!==void 0){if(ie.currentProgram===ut&&ie.lightsStateVersion===He)return hi(_,nt),ut}else nt.uniforms=L.getUniforms(_),_.onBeforeCompile(nt,y),ut=L.acquireProgram(nt,je),rt.set(je,ut),ie.uniforms=nt.uniforms;let ct=ie.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ct.clippingPlanes=re.uniform),hi(_,nt),ie.needsLights=ui(_),ie.lightsStateVersion=He,ie.needsLights&&(ct.ambientLightColor.value=$.state.ambient,ct.lightProbe.value=$.state.probe,ct.directionalLights.value=$.state.directional,ct.directionalLightShadows.value=$.state.directionalShadow,ct.spotLights.value=$.state.spot,ct.spotLightShadows.value=$.state.spotShadow,ct.rectAreaLights.value=$.state.rectArea,ct.ltc_1.value=$.state.rectAreaLTC1,ct.ltc_2.value=$.state.rectAreaLTC2,ct.pointLights.value=$.state.point,ct.pointLightShadows.value=$.state.pointShadow,ct.hemisphereLights.value=$.state.hemi,ct.directionalShadowMap.value=$.state.directionalShadowMap,ct.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ct.spotShadowMap.value=$.state.spotShadowMap,ct.spotLightMatrix.value=$.state.spotLightMatrix,ct.spotLightMap.value=$.state.spotLightMap,ct.pointShadowMap.value=$.state.pointShadowMap,ct.pointShadowMatrix.value=$.state.pointShadowMatrix),ie.currentProgram=ut,ie.uniformsList=null,ut}function Hi(_){if(_.uniformsList===null){let H=_.currentProgram.getUniforms();_.uniformsList=ma.seqWithValue(H.seq,_.uniforms)}return _.uniformsList}function hi(_,H){let te=ce.get(_);te.outputColorSpace=H.outputColorSpace,te.batching=H.batching,te.batchingColor=H.batchingColor,te.instancing=H.instancing,te.instancingColor=H.instancingColor,te.instancingMorph=H.instancingMorph,te.skinning=H.skinning,te.morphTargets=H.morphTargets,te.morphNormals=H.morphNormals,te.morphColors=H.morphColors,te.morphTargetsCount=H.morphTargetsCount,te.numClippingPlanes=H.numClippingPlanes,te.numIntersection=H.numClipIntersection,te.vertexAlphas=H.vertexAlphas,te.vertexTangents=H.vertexTangents,te.toneMapping=H.toneMapping}function Ln(_,H,te,ie,$){H.isScene!==!0&&(H=Re),ze.resetTextureUnits();let De=H.fog,He=ie.isMeshStandardMaterial?H.environment:null,nt=O===null?y.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Nn,je=(ie.isMeshStandardMaterial?Fe:ke).get(ie.envMap||He),rt=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ut=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),ct=!!te.morphAttributes.position,St=!!te.morphAttributes.normal,Ot=!!te.morphAttributes.color,tn=bs;ie.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(tn=y.toneMapping);let Wt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Bt=Wt!==void 0?Wt.length:0,C=ce.get(ie),ee=p.state.lights;if(Le===!0&&(X===!0||_!==v)){let Je=_===v&&ie.id===S;re.setState(ie,_,Je)}let j=!1;ie.version===C.__version?(C.needsLights&&C.lightsStateVersion!==ee.state.version||C.outputColorSpace!==nt||$.isBatchedMesh&&C.batching===!1||!$.isBatchedMesh&&C.batching===!0||$.isBatchedMesh&&C.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&C.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&C.instancing===!1||!$.isInstancedMesh&&C.instancing===!0||$.isSkinnedMesh&&C.skinning===!1||!$.isSkinnedMesh&&C.skinning===!0||$.isInstancedMesh&&C.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&C.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&C.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&C.instancingMorph===!1&&$.morphTexture!==null||C.envMap!==je||ie.fog===!0&&C.fog!==De||C.numClippingPlanes!==void 0&&(C.numClippingPlanes!==re.numPlanes||C.numIntersection!==re.numIntersection)||C.vertexAlphas!==rt||C.vertexTangents!==ut||C.morphTargets!==ct||C.morphNormals!==St||C.morphColors!==Ot||C.toneMapping!==tn||C.morphTargetsCount!==Bt)&&(j=!0):(j=!0,C.__version=ie.version);let fe=C.currentProgram;j===!0&&(fe=ei(ie,H,$));let Oe=!1,qe=!1,Ne=!1,We=fe.getUniforms(),Ze=C.uniforms;if(Y.useProgram(fe.program)&&(Oe=!0,qe=!0,Ne=!0),ie.id!==S&&(S=ie.id,qe=!0),Oe||v!==_){Y.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),We.setValue(E,"projectionMatrix",_.projectionMatrix),We.setValue(E,"viewMatrix",_.matrixWorldInverse);let Ye=We.map.cameraPosition;Ye!==void 0&&Ye.setValue(E,ge.setFromMatrixPosition(_.matrixWorld)),J.logarithmicDepthBuffer&&We.setValue(E,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&We.setValue(E,"isOrthographic",_.isOrthographicCamera===!0),v!==_&&(v=_,qe=!0,Ne=!0)}if($.isSkinnedMesh){We.setOptional(E,$,"bindMatrix"),We.setOptional(E,$,"bindMatrixInverse");let Je=$.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),We.setValue(E,"boneTexture",Je.boneTexture,ze))}$.isBatchedMesh&&(We.setOptional(E,$,"batchingTexture"),We.setValue(E,"batchingTexture",$._matricesTexture,ze),We.setOptional(E,$,"batchingIdTexture"),We.setValue(E,"batchingIdTexture",$._indirectTexture,ze),We.setOptional(E,$,"batchingColorTexture"),$._colorsTexture!==null&&We.setValue(E,"batchingColorTexture",$._colorsTexture,ze));let at=te.morphAttributes;if((at.position!==void 0||at.normal!==void 0||at.color!==void 0)&&de.update($,te,fe),(qe||C.receiveShadow!==$.receiveShadow)&&(C.receiveShadow=$.receiveShadow,We.setValue(E,"receiveShadow",$.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Ze.envMap.value=je,Ze.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&H.environment!==null&&(Ze.envMapIntensity.value=H.environmentIntensity),qe&&(We.setValue(E,"toneMappingExposure",y.toneMappingExposure),C.needsLights&&zn(Ze,Ne),De&&ie.fog===!0&&K.refreshFogUniforms(Ze,De),K.refreshMaterialUniforms(Ze,ie,N,le,p.state.transmissionRenderTarget[_.id]),ma.upload(E,Hi(C),Ze,ze)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ma.upload(E,Hi(C),Ze,ze),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&We.setValue(E,"center",$.center),We.setValue(E,"modelViewMatrix",$.modelViewMatrix),We.setValue(E,"normalMatrix",$.normalMatrix),We.setValue(E,"modelMatrix",$.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let Je=ie.uniformsGroups;for(let Ye=0,ot=Je.length;Ye<ot;Ye++){let $e=Je[Ye];Be.update($e,fe),Be.bind($e,fe)}}return fe}function zn(_,H){_.ambientLightColor.needsUpdate=H,_.lightProbe.needsUpdate=H,_.directionalLights.needsUpdate=H,_.directionalLightShadows.needsUpdate=H,_.pointLights.needsUpdate=H,_.pointLightShadows.needsUpdate=H,_.spotLights.needsUpdate=H,_.spotLightShadows.needsUpdate=H,_.rectAreaLights.needsUpdate=H,_.hemisphereLights.needsUpdate=H}function ui(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(_,H,te){let ie=ce.get(_);ie.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),ce.get(_.texture).__webglTexture=H,ce.get(_.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:te,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,H){let te=ce.get(_);te.__webglFramebuffer=H,te.__useDefaultFramebuffer=H===void 0};let Es=E.createFramebuffer();this.setRenderTarget=function(_,H=0,te=0){O=_,T=H,P=te;let ie=!0,$=null,De=!1,He=!1;if(_){let je=ce.get(_);if(je.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(E.FRAMEBUFFER,null),ie=!1;else if(je.__webglFramebuffer===void 0)ze.setupRenderTarget(_);else if(je.__hasExternalTextures)ze.rebindTextures(_,ce.get(_.texture).__webglTexture,ce.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let ct=_.depthTexture;if(je.__boundDepthTexture!==ct){if(ct!==null&&ce.has(ct)&&(_.width!==ct.image.width||_.height!==ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(_)}}let rt=_.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(He=!0);let ut=ce.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(ut[H])?$=ut[H][te]:$=ut[H],De=!0):_.samples>0&&ze.useMultisampledRTT(_)===!1?$=ce.get(_).__webglMultisampledFramebuffer:Array.isArray(ut)?$=ut[te]:$=ut,I.copy(_.viewport),D.copy(_.scissor),B=_.scissorTest}else I.copy(_e).multiplyScalar(N).floor(),D.copy(Ie).multiplyScalar(N).floor(),B=Ve;if(te!==0&&($=Es),Y.bindFramebuffer(E.FRAMEBUFFER,$)&&ie&&Y.drawBuffers(_,$),Y.viewport(I),Y.scissor(D),Y.setScissorTest(B),De){let je=ce.get(_.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+H,je.__webglTexture,te)}else if(He){let je=H;for(let rt=0;rt<_.textures.length;rt++){let ut=ce.get(_.textures[rt]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+rt,ut.__webglTexture,te,je)}}else if(_!==null&&te!==0){let je=ce.get(_.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,je.__webglTexture,te)}S=-1},this.readRenderTargetPixels=function(_,H,te,ie,$,De,He,nt=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=ce.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&He!==void 0&&(je=je[He]),je){Y.bindFramebuffer(E.FRAMEBUFFER,je);try{let rt=_.textures[nt],ut=rt.format,ct=rt.type;if(!J.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=_.width-ie&&te>=0&&te<=_.height-$&&(_.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+nt),E.readPixels(H,te,ie,$,Pe.convert(ut),Pe.convert(ct),De))}finally{let rt=O!==null?ce.get(O).__webglFramebuffer:null;Y.bindFramebuffer(E.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(_,H,te,ie,$,De,He,nt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=ce.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&He!==void 0&&(je=je[He]),je)if(H>=0&&H<=_.width-ie&&te>=0&&te<=_.height-$){Y.bindFramebuffer(E.FRAMEBUFFER,je);let rt=_.textures[nt],ut=rt.format,ct=rt.type;if(!J.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,St),E.bufferData(E.PIXEL_PACK_BUFFER,De.byteLength,E.STREAM_READ),_.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+nt),E.readPixels(H,te,ie,$,Pe.convert(ut),Pe.convert(ct),0);let Ot=O!==null?ce.get(O).__webglFramebuffer:null;Y.bindFramebuffer(E.FRAMEBUFFER,Ot);let tn=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Bf(E,tn,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,St),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,De),E.deleteBuffer(St),E.deleteSync(tn),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,H=null,te=0){let ie=Math.pow(2,-te),$=Math.floor(_.image.width*ie),De=Math.floor(_.image.height*ie),He=H!==null?H.x:0,nt=H!==null?H.y:0;ze.setTexture2D(_,0),E.copyTexSubImage2D(E.TEXTURE_2D,te,0,0,He,nt,$,De),Y.unbindTexture()};let as=E.createFramebuffer(),we=E.createFramebuffer();this.copyTextureToTexture=function(_,H,te=null,ie=null,$=0,De=null){De===null&&($!==0?(Kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=$,$=0):De=0);let He,nt,je,rt,ut,ct,St,Ot,tn,Wt=_.isCompressedTexture?_.mipmaps[De]:_.image;if(te!==null)He=te.max.x-te.min.x,nt=te.max.y-te.min.y,je=te.isBox3?te.max.z-te.min.z:1,rt=te.min.x,ut=te.min.y,ct=te.isBox3?te.min.z:0;else{let at=Math.pow(2,-$);He=Math.floor(Wt.width*at),nt=Math.floor(Wt.height*at),_.isDataArrayTexture?je=Wt.depth:_.isData3DTexture?je=Math.floor(Wt.depth*at):je=1,rt=0,ut=0,ct=0}ie!==null?(St=ie.x,Ot=ie.y,tn=ie.z):(St=0,Ot=0,tn=0);let Bt=Pe.convert(H.format),C=Pe.convert(H.type),ee;H.isData3DTexture?(ze.setTexture3D(H,0),ee=E.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ze.setTexture2DArray(H,0),ee=E.TEXTURE_2D_ARRAY):(ze.setTexture2D(H,0),ee=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,H.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,H.unpackAlignment);let j=E.getParameter(E.UNPACK_ROW_LENGTH),fe=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Oe=E.getParameter(E.UNPACK_SKIP_PIXELS),qe=E.getParameter(E.UNPACK_SKIP_ROWS),Ne=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Wt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Wt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,rt),E.pixelStorei(E.UNPACK_SKIP_ROWS,ut),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ct);let We=_.isDataArrayTexture||_.isData3DTexture,Ze=H.isDataArrayTexture||H.isData3DTexture;if(_.isDepthTexture){let at=ce.get(_),Je=ce.get(H),Ye=ce.get(at.__renderTarget),ot=ce.get(Je.__renderTarget);Y.bindFramebuffer(E.READ_FRAMEBUFFER,Ye.__webglFramebuffer),Y.bindFramebuffer(E.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let $e=0;$e<je;$e++)We&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ce.get(_).__webglTexture,$,ct+$e),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ce.get(H).__webglTexture,De,tn+$e)),E.blitFramebuffer(rt,ut,He,nt,St,Ot,He,nt,E.DEPTH_BUFFER_BIT,E.NEAREST);Y.bindFramebuffer(E.READ_FRAMEBUFFER,null),Y.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if($!==0||_.isRenderTargetTexture||ce.has(_)){let at=ce.get(_),Je=ce.get(H);Y.bindFramebuffer(E.READ_FRAMEBUFFER,as),Y.bindFramebuffer(E.DRAW_FRAMEBUFFER,we);for(let Ye=0;Ye<je;Ye++)We?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,at.__webglTexture,$,ct+Ye):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,at.__webglTexture,$),Ze?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Je.__webglTexture,De,tn+Ye):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Je.__webglTexture,De),$!==0?E.blitFramebuffer(rt,ut,He,nt,St,Ot,He,nt,E.COLOR_BUFFER_BIT,E.NEAREST):Ze?E.copyTexSubImage3D(ee,De,St,Ot,tn+Ye,rt,ut,He,nt):E.copyTexSubImage2D(ee,De,St,Ot,rt,ut,He,nt);Y.bindFramebuffer(E.READ_FRAMEBUFFER,null),Y.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Ze?_.isDataTexture||_.isData3DTexture?E.texSubImage3D(ee,De,St,Ot,tn,He,nt,je,Bt,C,Wt.data):H.isCompressedArrayTexture?E.compressedTexSubImage3D(ee,De,St,Ot,tn,He,nt,je,Bt,Wt.data):E.texSubImage3D(ee,De,St,Ot,tn,He,nt,je,Bt,C,Wt):_.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,De,St,Ot,He,nt,Bt,C,Wt.data):_.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,De,St,Ot,Wt.width,Wt.height,Bt,Wt.data):E.texSubImage2D(E.TEXTURE_2D,De,St,Ot,He,nt,Bt,C,Wt);E.pixelStorei(E.UNPACK_ROW_LENGTH,j),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,fe),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Oe),E.pixelStorei(E.UNPACK_SKIP_ROWS,qe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ne),De===0&&H.generateMipmaps&&E.generateMipmap(ee),Y.unbindTexture()},this.initRenderTarget=function(_){ce.get(_).__webglFramebuffer===void 0&&ze.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?ze.setTextureCube(_,0):_.isData3DTexture?ze.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?ze.setTexture2DArray(_,0):ze.setTexture2D(_,0),Y.unbindTexture()},this.resetState=function(){T=0,P=0,O=null,Y.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var xp={type:"change"},lu={type:"start"},yp={type:"end"},yl=new mi,vp=new Vn,p_=Math.cos(70*oo.DEG2RAD),bn=new U,ci=2*Math.PI,Zt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cu=1e-6,_l=class extends Qa{constructor(e,t=null){super(e,t),this.state=Zt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bs.ROTATE,MIDDLE:Bs.DOLLY,RIGHT:Bs.PAN},this.touches={ONE:Oi.ROTATE,TWO:Oi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new pn,this._lastTargetPosition=new U,this._quat=new pn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new aa,this._sphericalDelta=new aa,this._scale=1,this._panOffset=new U,this._rotateStart=new tt,this._rotateEnd=new tt,this._rotateDelta=new tt,this._panStart=new tt,this._panEnd=new tt,this._panDelta=new tt,this._dollyStart=new tt,this._dollyEnd=new tt,this._dollyDelta=new tt,this._dollyDirection=new U,this._mouse=new tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=g_.bind(this),this._onPointerDown=m_.bind(this),this._onPointerUp=x_.bind(this),this._onContextMenu=w_.bind(this),this._onMouseWheel=__.bind(this),this._onKeyDown=M_.bind(this),this._onTouchStart=b_.bind(this),this._onTouchMove=S_.bind(this),this._onMouseDown=v_.bind(this),this._onMouseMove=y_.bind(this),this._interceptControlDown=E_.bind(this),this._interceptControlUp=T_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xp),this.update(),this.state=Zt.NONE}update(e=null){let t=this.object.position;bn.copy(t).sub(this.target),bn.applyQuaternion(this._quat),this._spherical.setFromVector3(bn),this.autoRotate&&this.state===Zt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ci:n>Math.PI&&(n-=ci),s<-Math.PI?s+=ci:s>Math.PI&&(s-=ci),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(bn.setFromSpherical(this._spherical),bn.applyQuaternion(this._quatInverse),t.copy(this.target).add(bn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=bn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=bn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(yl.origin.copy(this.object.position),yl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yl.direction))<p_?this.object.lookAt(this.target):(vp.setFromNormalAndCoplanarPoint(this.object.up,this.target),yl.intersectPlane(vp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>cu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cu||this._lastTargetPosition.distanceToSquared(this.target)>cu?(this.dispatchEvent(xp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ci/60*this.autoRotateSpeed*e:ci/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bn.setFromMatrixColumn(t,0),bn.multiplyScalar(-e),this._panOffset.add(bn)}_panUp(e,t){this.screenSpacePanning===!0?bn.setFromMatrixColumn(t,1):(bn.setFromMatrixColumn(t,0),bn.crossVectors(this.object.up,bn)),bn.multiplyScalar(e),this._panOffset.add(bn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;bn.copy(s).sub(this.target);let r=bn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/t.clientHeight),this._rotateUp(ci*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/t.clientHeight),this._rotateUp(ci*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new tt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function m_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function g_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function x_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yp),this.state=Zt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function v_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Zt.DOLLY;break;case Bs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Zt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Zt.ROTATE}break;case Bs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Zt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Zt.PAN}break;default:this.state=Zt.NONE}this.state!==Zt.NONE&&this.dispatchEvent(lu)}function y_(i){switch(this.state){case Zt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Zt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Zt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function __(i){this.enabled===!1||this.enableZoom===!1||this.state!==Zt.NONE||(i.preventDefault(),this.dispatchEvent(lu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yp))}function M_(i){this.enabled!==!1&&this._handleKeyDown(i)}function b_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Oi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Zt.TOUCH_ROTATE;break;case Oi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Zt.TOUCH_PAN;break;default:this.state=Zt.NONE}break;case 2:switch(this.touches.TWO){case Oi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Zt.TOUCH_DOLLY_PAN;break;case Oi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Zt.TOUCH_DOLLY_ROTATE;break;default:this.state=Zt.NONE}break;default:this.state=Zt.NONE}this.state!==Zt.NONE&&this.dispatchEvent(lu)}function S_(i){switch(this._trackPointer(i),this.state){case Zt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Zt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Zt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Zt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Zt.NONE}}function w_(i){this.enabled!==!1&&i.preventDefault()}function E_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function T_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Gt=Math.round(140)+1;var _p=14,xa=14,hu=-8.5,hn=Math.PI*2,bp=i=>Math.max(0,Math.min(1,i)),uu=(i,e,t)=>i+(e-i)*t,Pn=(i,e,t)=>{let n=bp((t-i)/(e-i));return n*n*(3-2*n)},zs=(i,e,t,n,s,r)=>Math.exp(-(((i-t)/s)**2+((e-n)/r)**2)),Sp=i=>2.8+.3*Math.cos(hn*i/28);function va(i){return-1.16-1.52*Math.cos((i-.48)*.43)+.43*Math.sin(i*.83+.4)+.15*Math.sin(i*1.64)+Pn(9,14,Math.abs(i))*(i<0?2.5:1.72)*Math.exp(-(((Math.abs(i)-12.8)/2.6)**2))-Sp(i)}function On(i,e){let t=i-va(e),n=-t;if(t>=0){let u=-3.42*(1-Math.exp(-t*.117))-.26*Pn(3,11,t),h=.6*zs(i,e,6,-4.8,3.35,2.1)+.28*zs(i,e,7.3,7.2,2.35,2.1),d=.07*Math.sin(.88*i+.27*e)*Math.sin(.65*e+.22*i)+.035*Math.sin(2.4*e+.82*i),f=Pn(9,10.8,Math.abs(e)),g=Pn(12,14,i),x=.54*zs(i,e,10.6,-10.2,2.8,1.5)+.42*zs(i,e,11.1,9.8,3,1.8);return 0+u+Pn(0,3.5,t)*(h+d+f*(x+.32*Math.sin(e*.65)*Math.sin(i*.51))-g*.11*Math.sin(e*.44))}let s=1.06*Pn(3.6,8.9,n),r=.16*n+(.42*Math.sin(e*.38-.5)+.16*Math.sin(i*.91+e*.37))*Pn(2.8,8,n),a=1.45*zs(i,e,-7.8,-6,3.45,2.6)+.6*zs(i,e,-8.2,6.1,2.8,2.4),o=Pn(9,11,Math.abs(e)),l=Pn(12,14,-i),c=.63*zs(i,e,-8.3,-10.5,3.6,2.5)+.48*zs(i,e,-8.8,10.9,2.7,2.4)+.28*Math.sin(.43*e-.81)*Math.cos(.66*i);return 0+s+r+Pn(.6,4.4,n)*a+Pn(.45,3.2,n)*(.035*Math.sin(1.72*i+e*.46)+.04*Math.sin(i*.64-e*1.3))+Pn(2.5,6.5,n)*(o*c-l*.3)}var du=[[5.6,-4.15,1.52,.77],[7.3,-4.15,1.5,.78],[1.95,6.65,1.3,.56],[6.8,5.85,.91,.47],[10.6,-10.2,1.7,.95],[11.1,9.8,1.55,.75],[2.9,-11.65,1,.54],[3.6,11.35,1.25,.52]],Nt=i=>new Qe(i);function Mp(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var vr=class{constructor(){this.p=[],this.col=[]}tri(e,t,n,s,r=s,a=s){this.p.push(...e,...t,...n),this.col.push(s.r,s.g,s.b,r.r,r.g,r.b,a.r,a.g,a.b)}quad(e,t,n,s,r){this.tri(e,t,n,r),this.tri(e,n,s,r)}geom(){let e=new Pt;return e.setAttribute("position",new Ct(this.p,3)),e.setAttribute("color",new Ct(this.col,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function lo(i,e,t,n,s=!1){if(!i.p.length)return null;let r=new Dt(i.geom(),e);return r.name=t,r.receiveShadow=!0,r.castShadow=s,n.add(r),r}var mt=(i,e,t)=>uu(e,t,i()),zi=(i,e,t)=>i.clone().lerp(e,bp(t));function wp(i){let e=new on;e.name="Tidal notch \xB7 earth / reef / palms",i.add(e);let t=Mp(1828317),n=new Cn({vertexColors:!0,roughness:.88,metalness:0,side:ln}),s=new Cn({vertexColors:!0,roughness:.94}),r=new si(new Uint8Array([98,98,98,255]),1,1);r.needsUpdate=!0;let a=null,o=!0,l={value:r};typeof document<"u"&&new ar().load("./assets/shore-sand-03.webp",C=>{if(!o){C.dispose();return}C.wrapS=C.wrapT=Wi,C.anisotropy=4,C.colorSpace=Bi,C.needsUpdate=!0,a=C,l.value=C},void 0,()=>{}),s.onBeforeCompile=C=>{C.uniforms.uShoreSand=l,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vShoreGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShoreGround = position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vShoreGround;
      uniform sampler2D uShoreSand;
      float shoreHash(vec2 p){ vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z); }
      float shoreNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(shoreHash(i),shoreHash(i+vec2(1,0)),f.x),mix(shoreHash(i+vec2(0,1)),shoreHash(i+1.),f.x),f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=vShoreGround.xz; float fy=vShoreGround.y;
      float px=max(length(dFdx(p)),length(dFdy(p)));
      float grain=(shoreNoise(p*43.)-.5)*(1.-smoothstep(.008,.045,px));
      float sedimentPatch=shoreNoise(p*.73);
      float localGrain=shoreNoise(p*3.)-.5;
      // Swash ripples belong to wet/dry sand around the waterline, not the
      // whole underwater shelf. A constant sin previously striped the bed
      // every ~0.5 m; camera rotation and refraction made those bands obvious.
      float swash=sin(p.x*12.+p.y*2.1+1.55*sedimentPatch+.42*sin(p.y*1.6));
      float mask=(1.-smoothstep(.52,1.34,fy))*(1.-smoothstep(.09,.24,px))*smoothstep(-.09,.28,fy);
      float sediment=texture2D(uShoreSand,p*.38).r-.3831;
      // Irregular, finite bed sediment patches retain a weak directional
      // grain without repetition. The existing CC0 sand and grain remain.
      vec2 bedCoord=mat2(.82,.572,-.572,.82)*p*vec2(1.5,3.6)+vec2(1.2*sedimentPatch,1.1*localGrain);
      float bedNoise=shoreNoise(bedCoord)-.5;
      float submerged=(1.-smoothstep(-.42,-.06,fy))*(1.-smoothstep(.06,.20,px));
      float bedDetail=.025*mix(localGrain,bedNoise,.55)*submerged;
      diffuseColor.rgb*=1.+sediment*(.25+.86*(1.-smoothstep(.8,2.2,fy)))+.115*grain+.029*swash*mask+.032*localGrain+bedDetail;
    `)},s.customProgramCacheKey=()=>"shoregrain-v4-waterline";let c=Nt(15387796),u=Nt(12033138),h=Nt(9868410),d=Nt(14143919),f=Nt(9218656),g=Nt(6785366);function x(C,ee){let j=va(ee)-C;return Pn(4.65,7.1,j+.45*Math.sin(ee*.88)+.38*Math.sin(ee*.39+C*1.4))}let m=Gt-1,p=Gt-1,b=[],w=[],y=[];for(let C=0;C<=p;C++){let ee=-14+C*.2;for(let j=0;j<=m;j++){let fe=-14+j*.2,Oe=On(fe,ee),qe=x(fe,ee);b.push(fe,Oe,ee);let Ne=.5+.26*Math.sin(fe*.88+ee*.4)+.18*Math.sin(ee*1.3-fe*.31),We=zi(u,c,Pn(.02,.53,Oe+.05*Math.sin(ee*1.46)));if(Oe<0&&We.lerp(zi(h,d,.4+Ne*.6),Pn(0,1.85,-Oe)),We.lerp(zi(g,f,Ne),qe).multiplyScalar(.96+.055*Ne),w.push(We.r,We.g,We.b),j<m&&C<p){let Ze=C*(m+1)+j,at=Ze+1,Je=Ze+m+1,Ye=Je+1;y.push(Ze,Je,at,at,Je,Ye)}}}let R=new Pt;R.setAttribute("position",new Ct(b,3)),R.setAttribute("color",new Ct(w,3)),R.setIndex(y),R.computeVertexNormals(),R.computeBoundingSphere();let T=new Dt(R,s);T.castShadow=!0,T.receiveShadow=!0,T.name="Continuous beach, grass dune and bathymetry",e.add(T);let P=new Cn({roughness:.98,metalness:0,side:Gn}),O=["#77776b","#8e8676","#ab9277","#857f70","#bbaa8a","#c8b38c","#7e7152","#a98d65"].map(Nt);P.onBeforeCompile=C=>{C.uniforms.uGeoColors={value:O},C.uniforms.uCutSand=l,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
      attribute vec2 cutProfile;varying vec3 vGeoP;varying vec2 vCutProfile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vGeoP=position;vCutProfile=cutProfile;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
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
    `)},P.customProgramCacheKey=()=>"coast-geology-v4";let S=[],v=[],I=[];function D(C,ee,j){let fe=S.length/3;return S.push(C,ee,j),v.push(On(C,j),x(C,j)),fe}let B=[];for(let C=0;C<m;C++)B.push(C);for(let C=0;C<p;C++)B.push(C*(m+1)+m);for(let C=m;C>0;C--)B.push(p*(m+1)+C);for(let C=p;C>0;C--)B.push(C*(m+1));for(let C=0;C<B.length;C++){let ee=B[C]*3,j=b[ee],fe=b[ee+2];D(j,hu,fe),D(j,b[ee+1],fe)}let Z=D(0,hu,0);for(let C=0;C<B.length;C++){let ee=(C+1)%B.length,j=C*2,fe=ee*2;I.push(j,j+1,fe,fe,j+1,fe+1,Z,j,fe)}let W=new Pt;W.setAttribute("position",new Ct(S,3)),W.setAttribute("cutProfile",new Ct(v,2)),W.setIndex(I);let k=W.toNonIndexed();W.dispose(),k.computeVertexNormals(),k.computeBoundingSphere();let le=new Dt(k,P);le.name="Continuous lithology \xB7 inclined sandstone, silt and weathered soil",le.castShadow=!0,le.receiveShadow=!0,e.add(le);let N=new vr,be=[],Te=[["#68665c","#aaa48c"],["#73756a","#b2aaa0"],["#646c66","#aca993"],["#8c7967","#c1ae91"],["#797b70","#bbaf91"]].map(C=>C.map(Nt));function _e(C,ee,j,fe,Oe,qe,Ne,We=0){let Ze=N.p.length/9,at=On(C,ee)-.08*Oe-We,Je=7+Math.floor(t()*4),Ye=t()*hn,ot=Array.from({length:Je},()=>mt(t,.82,1.15)),$e=Array.from({length:Je},()=>mt(t,-.16,.16)),vt=Array.from({length:Je},()=>mt(t,.78,1.19)),lt=Math.cos(qe),Ut=Math.sin(qe),Xt=Te[Ne%Te.length],en=Nt("#677872"),pt=mt(t,-.2,.2),qt=mt(t,-.08,.08),zt=[[.76,-.14],[1,.13],[.91,.57],[.58,.86],[.29,.98]].map(([gt,vn],Ts)=>ot.map((wi,Ei)=>{let os=Ye+(Ei+$e[Ei])/Je*hn,Ti=j*(Math.cos(os)*gt*wi+vn*pt),Pr=fe*(Math.sin(os)*gt*wi+vn*qt);return[C+lt*Ti-Ut*Pr,at+Oe*(vn*vt[Ei]+.052*Math.sin(os*2)),ee+Ut*Ti+lt*Pr]}));for(let gt=0;gt<4;gt++)for(let vn=0;vn<Je;vn++){let Ts=(vn+1)%Je,wi=.2+gt*.15+.09*Math.cos(vn*2.9+gt*.41)+mt(t,-.07,.07),Ei=zi(Xt[0],Xt[1],wi);at+Oe*gt/4<.09&&Ei.lerp(en,.33),N.quad(zt[gt][vn],zt[gt+1][vn],zt[gt+1][Ts],zt[gt][Ts],Ei)}let Xn=[C+j*pt*.9,at+Oe*1.03,ee+fe*qt*.9];for(let gt=0;gt<Je;gt++)N.tri(zt[4][gt],Xn,zt[4][(gt+1)%Je],zi(Xt[0],Xt[1],.73+t()*.12));be.push({first:Ze,end:N.p.length/9,last:-1/0})}function Ie(C){return C.map(ee=>[ee[0]-Sp(ee[1]),...ee.slice(1)])}let Ve=Ie([[-5.75,-5,1.72,1.18,1.82,-.39,1],[-3.92,-6.35,1.14,.95,1.12,.22,0],[-4.3,-4.82,.98,.8,.84,-.54,2],[-4.85,5.65,1.38,.94,1.21,.31,3],[-3.72,5.85,.94,.71,.7,-.3,0],[-5.57,6.69,.76,.55,.57,.42,1]]),Xe=[[1.35,6.45,.96,.73,.49,.22,0],[2.63,6.81,.69,.44,.38,-.25,1],[5.6,-4.15,1.15,.92,.78,.35,2],[6.8,-4.51,.74,.55,.62,.15,2],[7.72,-4.02,.6,.52,.42,-.24,0],[6.83,5.85,.69,.45,.37,.16,2],[2.9,-11.65,.72,.55,.49,.48,0],[10.6,-10.2,1.35,1.02,.8,.42,2],[11.4,-10.4,.69,.62,.52,-.27,1],[3.6,11.35,1.05,.79,.44,-.13,3],[11.1,9.8,1.17,.92,.66,.32,2],[11.9,9.5,.67,.61,.49,-.26,0]],Le=Ie([[-6.25,-10.8,1.1,.91,1.03,.34,1],[-4.7,-10.72,.81,.66,.61,.46,0],[-7.65,11.65,.79,.63,.61,-.56,1],[-4.95,11.35,.68,.57,.43,.38,3]]);for(let C of[...Ve,...Le,...Xe])_e(...C);function X(C,ee,j,fe,Oe,qe){for(let Ne=0;Ne<ee;Ne++){let We=C[Math.floor(t()*C.length)],Ze=t()*hn,at=mt(t,.9,1.67),Je=We[0]+Math.cos(Ze)*at*We[2],Ye=We[1]+Math.sin(Ze)*at*We[3],ot=mt(t,j,fe),$e=On(Je,Ye);Math.abs(Je)>_p-.75||Math.abs(Ye)>xa-.75||$e<Oe||$e>qe||_e(Je,Ye,ot*1.1,ot*.8,ot*mt(t,.4,.75),Ze,Ne%5)}}X([...Ve,...Le],37,.065,.22,.08,5),X(Xe,77,.065,.24,-5,-.47);for(let C=0;C<98;C++){let ee=mt(t,-xa+.45,xa-.45),j=va(ee)-mt(t,.64,2.15)-.16*Math.sin(ee*1.6),fe=mt(t,.025,.091);.5+.5*Math.sin(ee*1.44)<.2&&t()<.8||_e(j,ee,fe*1.3,fe*.74,fe*mt(t,.25,.51),t()*hn,C%5)}let oe=n.clone(),ge={value:new tt(-1,0)};oe.onBeforeCompile=C=>{C.uniforms.uWeatheredDetail=l,C.uniforms.uStoneTap=ge,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute float stoneId;varying vec3 vStoneP;varying float vStoneId;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP=position;vStoneId=stoneId;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uWeatheredDetail;uniform vec2 uStoneTap;varying vec3 vStoneP;varying float vStoneId;`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 p=vStoneP,w=abs(normalize(cross(dFdx(p),dFdy(p))));w=max(w,vec3(.0001));w/=w.x+w.y+w.z;
      float grain=dot(vec3(texture2D(uWeatheredDetail,p.yz*.88).r,texture2D(uWeatheredDetail,p.xz*.88).r,texture2D(uWeatheredDetail,p.xy*.88).r),w)-.3831;
      diffuseColor.rgb*=1.+.72*grain+.035*sin(p.x*5.2+p.y*8.5+p.z*1.54)*grain;
      // A readable, quick warm highlight affects only the tapped stone. No
      // geometry displacement, no collision, depth or shadow silhouette change.
      float tapped=(1.-step(.35,abs(vStoneId-uStoneTap.x)))*uStoneTap.y;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.6+vec3(.080,.050,.025),tapped);
    `)},oe.customProgramCacheKey=()=>"coast-realstone-tap-v2";let Ce=lo(N,oe,"Weathered reef and sandstone ledges",e,!0),Re=new Float32Array(Ce.geometry.attributes.position.count);for(let C=0;C<be.length;C++)Re.fill(C,be[C].first*3,be[C].end*3);Ce.geometry.setAttribute("stoneId",new yt(Re,1));let V=new vr,he=new vr,E=["#728747","#87954d","#9ba353","#668258","#81a26a","#b4a263"].map(Nt),xe=["#4f8471","#66917c","#568877","#79957b"].map(Nt),Ae=["#416f5c","#518668","#6c9766","#6e9e71","#849f69","#548869"].map(Nt);function J(C,ee,j,fe,Oe,qe=!1){let Ne=On(C,ee)-.014,We=3+Math.floor(t()*6),Ze=Oe?xe:E;for(let at=0;at<We;at++){let Je=hn*(at+t()*.6)/We,Ye=Math.cos(Je),ot=Math.sin(Je),$e=fe*mt(t,.13,.4),vt=mt(t,0,fe*.29),lt=C+Ye*vt,Ut=ee+ot*vt,Xt=j*mt(t,.48,1.16),en=fe*mt(t,.69,1.65),pt=[lt-ot*$e,Ne,Ut+Ye*$e],qt=[lt+ot*$e,Ne,Ut-Ye*$e],Yt=[lt+Ye*en*.28,Ne+Xt*.61,Ut+ot*en*.28],zt=[lt+Ye*en*(qe?.65:1),Ne+Xt,Ut+ot*en],Xn=Ze[Math.floor(t()*Ze.length)],gt=Xn.clone().multiplyScalar(.75);V.tri(pt,Yt,zt,Xn),V.tri(qt,zt,Yt,gt),V.tri(pt,qt,Yt,gt)}}for(let C=0;C<1320;C++){let ee=mt(t,-14+.42,-3.1),j=mt(t,-14+.42,14-.42),fe=x(ee,j);if(fe<.12||t()>fe*(.4+.27*Math.cos(ee*.69-j*.81)))continue;let Oe=.79+.22*Math.sin(ee*.43+j*.26);J(ee,j,mt(t,.16,.38)*Oe,mt(t,.08,.2),!1)}for(let C=0;C<54;C++){let ee=mt(t,-xa+.46,xa-.46),j=va(ee)-mt(t,4.3,6.55);j<-14+.5||J(j,ee,mt(t,.18,.43),mt(t,.1,.22),!1,!0)}for(let C=0;C<145;C++){let ee=[[7,-4.4],[7,5.3],[10.6,-10.2],[10.9,10],[.3,-8.8],[-.4,8.4]][Math.floor(t()*6)],j=ee[0]+mt(t,-1.95,1.95),fe=ee[1]+mt(t,-1.65,1.65);Math.abs(j)>_p-.56||Math.abs(fe)>xa-.56||On(j,fe)>-.42||J(j,fe,mt(t,.15,.46),mt(t,.09,.21),!0)}let Y=["#5f8759","#75985d","#8d9c56","#567754","#a0a66a"].map(Nt);function Ee(C,ee,j){let fe=On(C,ee)-.02,Oe=7+Math.floor(t()*6);for(let qe=0;qe<Oe;qe++){let Ne=qe/Oe*hn+t()*.4,We=mt(t,.32,.59)*j,Ze=Math.cos(Ne),at=Math.sin(Ne),Je=[C+Ze*We*.11,fe+j*.11,ee+at*We*.11],Ye=[C+Ze*We*.85,fe+j*mt(t,.33,.56),ee+at*We*.85],ot=[C+Ze*We*1.25,fe+j*mt(t,.58,.84),ee+at*We*1.25];V.tri(Je,[Ye[0]-at*.024*j,Ye[1],Ye[2]+Ze*.024*j],ot,Nt("#887654"));for(let $e=0;$e<4;$e++){let vt=.18+.19*$e,lt=Je.map((Ei,os)=>uu(Ei,ot[os],vt)),Ut=lt[0],Xt=lt[2],en=Ne+($e%2?1:-1)*mt(t,.65,1.45),pt=Math.cos(en),qt=Math.sin(en),Yt=mt(t,.12,.21)*j,zt=mt(t,.24,.39)*j,Xn=[Ut+pt*zt,lt[1]+zt*.29,Xt+qt*zt],gt=[Ut+pt*zt*.47,lt[1]+zt*.27,Xt+qt*zt*.47],vn=[gt[0]-qt*Yt,gt[1]-.035*j,gt[2]+pt*Yt],Ts=[gt[0]+qt*Yt,gt[1]-.038*j,gt[2]-pt*Yt],wi=Y[(qe+$e)%Y.length];V.tri(lt,vn,gt,wi),V.tri(vn,Xn,gt,wi),V.tri(lt,gt,Ts,wi.clone().multiplyScalar(.82)),V.tri(Ts,gt,Xn,wi.clone().multiplyScalar(.82))}}}[[-11.35,-8.55,.68],[-11.2,8.9,.72],[-9.85,11.1,.61],[-11.75,3.8,.67]].forEach(C=>Ee(...C));let ce=Mp(290173),ze=[];function ke(C,ee,j,fe){let Oe=V.p.length/9;fe();let qe=V.p.length/9;qe>Oe&&ze.push({kind:C,x:ee,z:j,first:Oe,end:qe})}let Fe=(C,ee,j)=>[C,On(C,ee)+j,ee],A=Nt("#e7cea8"),M=Nt("#ad794c"),q=Nt("#d6a192");function L(C,ee,j,fe,Oe){ke("scallop",C,ee,()=>{let qe=Math.cos(fe),Ne=Math.sin(fe),We=Oe%2?q:A,Ze=32,at=5,Je=(Ye,ot)=>{let $e=Ye/at,vt=uu(-1.09,1.09,ot/Ze),lt=.5+.5*Math.cos(ot/Ze*hn*10),Ut=j*$e*(1+.036*lt*$e),Xt=Ut*Math.cos(vt)-.42*j,en=Ut*Math.sin(vt)*.77,pt=C+qe*Xt-Ne*en,qt=ee+Ne*Xt+qe*en,Yt=.027+.12*j*Math.sin($e*Math.PI*.9)*(.75+.36*Math.cos(vt))+.015*j*lt;return Fe(pt,qt,Yt)};for(let Ye=0;Ye<at;Ye++)for(let ot=0;ot<Ze;ot++){let $e=Je(Ye,ot),vt=Je(Ye+1,ot),lt=Je(Ye+1,ot+1),Ut=Je(Ye,ot+1),Xt=.5+.5*Math.cos((ot+.48)/Ze*hn*10),en=zi(M,We,(.4+.57*Xt)*(.78+.21*Ye/at)).multiplyScalar(.95+.07*ce());V.tri($e,lt,vt,en),Ye&&V.tri($e,Ut,lt,en)}})}let K=[[-11.9,-1.02,.2,.78,0],[-11.43,-1.48,.145,-.63,1],[-12.22,-.83,.118,1.9,0],[-4.65,-1.23,.19,-.21,1],[-4.26,-.84,.14,.55,0],[5.15,-.92,.19,1.12,0],[5.68,-.91,.125,-1.04,1],[12.35,-1.44,.21,.22,1],[12.78,-1.02,.142,-.91,0],[12.1,-1.15,.11,2.4,0]];for(let[C,ee,j,fe,Oe]of K)L(va(C)+ee,C,j,fe,Oe);function G(C,ee,j,fe,Oe){ke("sea-star",C,ee,()=>{let Ne=Fe(C,ee,.047),We=Nt(Oe?13007458:10311230),Ze=Nt(Oe?15052421:14258786),at=Nt(15780245),Je=(Ye,ot)=>{let $e=Ye/50*hn+fe,vt=Math.pow(.5+.5*Math.cos(Ye/50*hn*5),2.35),lt=j*ot*(.38+.62*vt),Ut=C+Math.cos($e)*lt,Xt=ee+Math.sin($e)*lt,en=.007*Math.sin(Ye*1.57)*vt;return Fe(Ut,Xt,(ot===1?.009:.039+.007*vt)+en)};for(let Ye=0;Ye<50;Ye++){let ot=Je(Ye,.55),$e=Je(Ye+1,.55),vt=Je(Ye,1),lt=Je(Ye+1,1);V.tri(Ne,$e,ot,Ze,at,Ze),V.tri(ot,$e,vt,Ze,Ze,We),V.tri(vt,$e,lt,We,Ze,We)}})}G(-1.23,-8.21,.218,.7,0),G(-1.72,6.34,.194,.37,1);let pe=[Nt("#916250"),Nt("#937c58")],re=[Nt("#e2a897"),Nt("#e7d0a0")],ve=[Nt("#c17f6d"),Nt("#bc976d")];function Se(C,ee,j){let Oe=[],qe=C.map(Ne=>new U(...Ne));for(let Ne=0;Ne<qe.length;Ne++){let We=qe[Ne],Ze=qe[Math.min(qe.length-1,Ne+1)].clone().sub(qe[Math.max(0,Ne-1)]).normalize(),at=new U(Math.abs(Ze.y)<.85?0:1,Math.abs(Ze.y)<.85?1:0,0).cross(Ze).normalize(),Je=new U().crossVectors(Ze,at),Ye=ee[Ne],ot=[];for(let $e=0;$e<7;$e++){let vt=$e/7*hn,lt=Ye*(.94+.11*ce());ot.push(We.clone().addScaledVector(at,Math.cos(vt)*lt).addScaledVector(Je,Math.sin(vt)*lt).toArray())}Oe.push(ot)}for(let Ne=0;Ne<Oe.length-1;Ne++)for(let We=0;We<7;We++){let Ze=(We+1)%7,at=Ne/(Oe.length-1),Je=at<.52?zi(pe[j],ve[j],at/.52):zi(ve[j],re[j],(at-.52)/.48);Je.multiplyScalar(.95+.13*ce()),V.quad(Oe[Ne][We],Oe[Ne+1][We],Oe[Ne+1][Ze],Oe[Ne][Ze],Je)}for(let Ne=0;Ne<7;Ne++)V.tri(Oe.at(-1)[Ne],qe.at(-1).toArray(),Oe.at(-1)[(Ne+1)%7],re[j])}function de(C,ee,j,fe,Oe){ke("branch-coral",C,ee,()=>{let qe=On(C,ee)-.018,Ne=(ot,$e,vt)=>[C+Math.cos(ot)*$e*j,qe+vt*j,ee+Math.sin(ot)*$e*j],We=Ne(fe,.02,0),Ze=Ne(fe,.08,.28),at=Ne(fe,.11,.51),Je=Ne(fe,.18,.72);Se([We,Ze,at,Je],[.145*j,.121*j,.095*j,.056*j],Oe);let Ye=5;for(let ot=0;ot<Ye;ot++){let $e=fe+ot/Ye*hn+.27*ce(),vt=.39+.29*ce(),lt=.71+.25*ce(),Ut=ot%2?Ze:at,Xt=Ne($e,vt*.42,.53),en=Ne($e,vt*.77,lt*.83),pt=Ne($e+.13,vt,lt);if(Se([Ut,Xt,en,pt],[.087*j,.067*j,.052*j,.032*j],Oe),ot!==Ye-1){let qt=$e+(ot%2?1:-1)*.67,Yt=Ne(qt,vt*.95,lt*.95),zt=Ne(qt,vt*1.13,Math.min(1,lt+.12));Se([Xt,Yt,zt],[.065*j,.041*j,.024*j],Oe)}}})}let ue=Nt("#98785d"),Me=Nt("#e1ba9b"),Pe=Nt("#ca998a");function me(C,ee,j,fe){ke("plate-coral",C,ee,()=>{let Oe=On(C,ee)-.014;for(let qe=0;qe<2;qe++){let Ne=j*(qe===0?1:.7),We=qe===0?0:Math.cos(fe)*j*.28,Ze=qe===0?0:Math.sin(fe)*j*.28,at=j*(qe===0?.38:.79),Je=22,Ye=($e,vt)=>{let lt=vt/Je*hn+fe,Ut=.94+.08*Math.sin(lt*4+qe)+.045*Math.sin(lt*8+fe),Xt=C+We+Math.cos(lt)*Ne*$e*Ut,en=ee+Ze+Math.sin(lt)*Ne*$e*Ut,pt=Oe+at+Ne*(.22*Math.pow($e,2)+.07*Math.sin(lt*5+fe)*$e*$e);return[Xt,pt,en]},ot=[C+We,Oe+at+j*.025,ee+Ze];Se([[C+We,Oe,ee+Ze],ot],[j*.15,j*.1],1);for(let $e=0;$e<Je;$e++){let vt=Ye(.37,$e),lt=Ye(.37,$e+1),Ut=Ye(.82,$e),Xt=Ye(.82,$e+1),en=Ye(1,$e),pt=Ye(1,$e+1),qt=zi(ue,Pe,.48+.33*Math.sin(($e+.3)*hn/Je*3+fe));V.tri(ot,lt,vt,qt),V.quad(vt,lt,Xt,Ut,qt),V.tri(Ut,Xt,pt,Pe,Pe,Me),V.tri(Ut,pt,en,Pe,Me,Me)}}})}de(-.33,-8.49,.42,.69,0),me(.33,-8.91,.29,1.17),de(.8,-8.37,.3,2.1,1),me(.42,8.51,.31,2.35),de(1.08,8.71,.34,1.24,0),de(.06,7.93,.27,.29,1);let Be=lo(V,n,"Dune marram, sea-grapes, salt grass and eelgrass",e,!0),F=[];function z(C,ee,j,fe,Oe,qe){let Ne=he.p.length/9,We=On(C,ee)-.04,Ze=26,at=9,Je=t()*hn,Ye=pt=>[C+fe*pt*pt+.16*Math.sin(pt*3.1),We+j*pt,ee+Oe*pt*pt],ot=(pt,qt)=>{let Yt=qt/at*hn+Je,zt=Ye(pt),Xn=(.135+.081*(1-pt)+.076*Math.pow(1-pt,9))*(.97+.04*Math.sin(qt*2+1));return[zt[0]+Xn*Math.cos(Yt),zt[1],zt[2]+Xn*Math.sin(Yt)]};for(let pt=0;pt<Ze;pt++){let qt=pt/Ze,Yt=(pt+1)/Ze,zt=qt+(Yt-qt)*.82,Xn=zi(Nt("#8e7259"),Nt("#a78c68"),.5+.35*Math.sin(pt*.61));for(let gt=0;gt<at;gt++){let vn=Xn.clone().multiplyScalar(1+.07*Math.sin(gt*2.13));he.quad(ot(qt,gt),ot(zt,gt),ot(zt,gt+1),ot(qt,gt+1),vn),he.quad(ot(zt,gt),ot(Yt,gt),ot(Yt,gt+1),ot(zt,gt+1),vn.clone().multiplyScalar(.8))}}let $e=Ye(1),vt=new on;vt.position.fromArray($e),e.add(vt);let lt=new vr,Ut=j/4.85,Xt=(pt,qt,Yt)=>{let zt=pt/qt*hn+qe+(Yt?.29:0)+mt(t,-.08,.08),Xn=Math.cos(zt),gt=Math.sin(zt),vn=(Yt?mt(t,1.22,1.77):mt(t,1.86,2.52))*Ut,Ts=(Yt?mt(t,.75,1.15):mt(t,.69,1))*Ut,wi=(Yt?mt(t,.02,.36):mt(t,.37,.98))*Ut,Ei=mt(t,-.27,.27)*Ut,os=Ae[(pt+(Yt?1:0))%Ae.length],Ti=(qn,As=0,Eo=0)=>[Xn*vn*qn-gt*(Ei*qn*qn+As),Math.sin(qn*Math.PI*.95)*Ts-qn*qn*wi+Eo,gt*vn*qn+Xn*(Ei*qn*qn+As)],Pr=Yt?15:20;for(let qn=0;qn<Pr;qn++){let As=qn/Pr,Eo=(qn+1)/Pr,To=(.018+.019*(1-As))*Ut;if(lt.quad(Ti(As,-To),Ti(Eo,-To*.84),Ti(Eo,To*.84),Ti(As,To),zi(os,Nt("#bdac66"),.26)),qn===0)continue;let Bm=(.11+.36*Math.pow(Math.sin(As*Math.PI),.75))*(Yt?.8:1)*Ut;for(let Ao of[-1,1]){let Ro=As+mt(t,-.008,.01),Co=Bm*mt(t,.88,1.1),zm=Ro+.042,hd=Ti(Ro-.01,Ao*.016),ud=Ti(Ro+.045,Ao*.018),Ol=Ti(zm,Ao*Co*.61,-Co*.065),dd=Ti(Ro+.096,Ao*Co,-Co*.43),fd=os.clone().multiplyScalar(mt(t,.97,1.07)),km=os.clone().multiplyScalar(.87);lt.tri(hd,dd,Ol,fd),lt.tri(ud,Ol,dd,km),lt.tri(hd,Ol,ud,fd)}}};for(let pt=0;pt<10;pt++)Xt(pt,10,!1);for(let pt=0;pt<6;pt++)Xt(pt,6,!0);let en=lo(lt,n,"Folded palm fronds",vt,!0);F.push({can:vt,fronds:en,first:Ne,end:he.p.length/9,last:-1/0,phase:qe,speed:mt(t,.64,.88)})}z(-10.65,-4.65,4.25,.75,.28,.13),z(-10.95,8.85,3.52,.52,-.38,1.29),z(-11.15,-9.85,3,.42,.33,.77);let Q=lo(he,n,"Ringed palm trunks",e,!0),ne=new vr,ae=Nt("#f2e0bc"),se=Nt("#c96f50"),ye={x:5.28,z:-8.5},Ue=.368,Ge=.112,st=64,ft=12;function et(C,ee){let j=C/st*hn,fe=ee/ft*hn,Oe=Ue+Ge*Math.cos(fe);return[Oe*Math.cos(j),Ge*Math.sin(fe),Oe*Math.sin(j)]}for(let C=0;C<st;C++)for(let ee=0;ee<ft;ee++){let j=Math.floor(C/8)%2,fe=(j?se:ae).clone().multiplyScalar(.94+.06*Math.sin(ee/ft*hn));ne.quad(et(C,ee),et(C,ee+1),et(C+1,ee+1),et(C+1,ee),fe)}let Ft=lo(ne,n,"Quiet striped floating swim ring",e,!1);Ft.userData.excludeFromRefraction=!0;function jt(C){let ee=Ft.visible;Ft.visible=!1;try{return C()}finally{Ft.visible=ee}}let kt=[Q,...F.map(C=>C.fronds)];for(let C of kt)C.userData.excludeFromNativeRefraction=!0;let Jt=1/0,xn=Q.geometry.attributes.position;for(let C=0;C<xn.count;C++)Jt=Math.min(Jt,xn.getY(C));for(let{can:C,fronds:ee}of F){let j=ee.geometry.attributes.position,fe=0;for(let Oe=0;Oe<j.count;Oe++)fe=Math.max(fe,Math.hypot(j.getX(Oe),j.getY(Oe),j.getZ(Oe)));Jt=Math.min(Jt,C.position.y-1.213*fe)}Jt-=.05;function dn(C,ee=1/0){if(!Number.isFinite(ee)||ee>=Jt)return C();let j=0;for(let fe=0;fe<kt.length;fe++)kt[fe].visible&&(j|=1<<fe),kt[fe].visible=!1;try{return C()}finally{for(let fe=0;fe<kt.length;fe++)kt[fe].visible=!!(j&1<<fe)}}let xi=null,ei=new U(0,1,0),Hi=new U,hi=new pn,Ln=new pn,zn=(C,ee)=>{let j=xi?.(C,ee);return Number.isFinite(j)?j:0};function ui(C){let ee=ye.x+.055*Math.sin(C*.43),j=ye.z+.062*Math.sin(C*.36+.9),fe=.36,Oe=zn(ee,j),qe=zn(ee-fe,j),Ne=zn(ee+fe,j),We=zn(ee,j+fe),Ze=zn(ee,j-fe),at=Ye=>Math.max(-.33,Math.min(.33,Ye)),Je=.52*Oe+.12*(qe+Ne+We+Ze);Hi.set(-at((Ne-qe)/(2*fe)),1,-at((We-Ze)/(2*fe))).normalize(),hi.setFromUnitVectors(ei,Hi),Ln.setFromAxisAngle(ei,.44+.12*Math.sin(C*.29)),Ft.position.set(ee,Je+.043,j),Ft.quaternion.copy(hi).multiply(Ln)}function Es(C){xi=typeof C=="function"?C:null,ui(Number.isFinite(je)?je:0)}ui(0);let as=8,we=new on;we.name="Momentary diorama feedback",i.add(we);function _(C){let j=new Uint8Array(1024);for(let Oe=0;Oe<16;Oe++)for(let qe=0;qe<16;qe++){let Ne=(qe+.5)/16*2-1,We=(Oe+.5)/16*2-1,Ze=(Oe*16+qe)*4,at=Ne*.77+We*.64,Je=We*.77-Ne*.64,Ye=C?Math.hypot(at*2.3,Je*.95):Math.hypot(Ne,We);j[Ze]=j[Ze+1]=j[Ze+2]=255,j[Ze+3]=Math.round(255*(1-Pn(.56,1.01,Ye)))}let fe=new si(j,16,16,Un);return fe.minFilter=fe.magFilter=$t,fe.needsUpdate=!0,fe}function H(C){let ee=new Pt,j=new Float32Array(as*3),fe=new yt(j,3).setUsage(sn);ee.setAttribute("position",fe);let Oe=_(C),qe=new Fs({size:C?6.2:5.2,sizeAttenuation:!1,color:C?10073707:13744013,map:Oe,transparent:!0,depthWrite:!1,alphaTest:.035,opacity:.84}),Ne=new Ui(ee,qe);return Ne.frustumCulled=!1,Ne.visible=!1,Ne.name=C?"Petal-size leaf gust":"Stone grains",we.add(Ne),{points:Ne,geo:ee,attr:fe,mat:qe,tex:Oe,coordinates:j,origin:new U,start:-1/0,wet:!1}}let te=H(!0),ie=H(!1),$=new U,De=[Ce,Q,...F.map(C=>C.fronds)],He=[T,le,Be,Ft].filter(Boolean),nt=new Map(F.map((C,ee)=>[C.fronds,ee])),je=0,rt=-1,ut=-1/0;function ct(C,ee){if(!Number.isInteger(ee))return-1;let j=0,fe=C.length-1;for(;j<=fe;){let Oe=j+fe>>1,qe=C[Oe];if(ee<qe.first)fe=Oe-1;else if(ee>=qe.end)j=Oe+1;else return Oe}return-1}function St(C){return!o||!C?.intersectObjects?1/0:(e.updateWorldMatrix(!0,!0),C.intersectObjects([...He,...De],!1)[0]?.distance??1/0)}function Ot(C){if(!o||!C?.intersectObjects)return null;e.updateWorldMatrix(!0,!0);let ee=C.intersectObjects(De,!1)[0];if(!ee)return null;let j=C.intersectObjects(He,!1)[0];if(j&&j.distance<ee.distance-1e-4)return null;let fe=ee.object===Ce,Oe=fe?ct(be,ee.faceIndex):ee.object===Q?ct(F,ee.faceIndex):nt.get(ee.object);return!Number.isInteger(Oe)||Oe<0?null:{kind:fe?"stone":"tree",index:Oe,distance:ee.distance,point:ee.point.clone()}}function tn(C,ee=je){if(!o||!C||!Number.isFinite(ee)||!Number.isInteger(C.index)||!C.point?.isVector3||![C.point.x,C.point.y,C.point.z].every(Number.isFinite))return!1;let j=C.kind==="tree",fe=C.kind==="stone";if(!j&&!fe)return!1;let Oe=(j?F:be)[C.index];if(!Oe)return!1;let qe=j?2.25:1.25;return ee>=Oe.last&&ee-Oe.last<qe||(je=ee,Oe.last=ee,j?(Oe.can.getWorldPosition($),te.origin.copy($),te.start=ee,te.points.visible=!0):(rt=C.index,ut=ee,ge.value.set(rt,.9),ie.origin.copy(C.point),ie.start=ee,ie.wet=C.point.y<0,ie.mat.color.setHex(ie.wet?12181964:14137998),ie.points.visible=!0),Bt(ee)),!0}function Wt(C,ee,j){if(!C.points.visible)return;let fe=ee-C.start,Oe=j?2:1.05;if(fe<0||fe>=Oe){C.points.visible=!1;return}let qe=fe/Oe;C.mat.opacity=(j?.88:.92)*(1-Pn(.38,1,qe));for(let Ne=0;Ne<as;Ne++){let We=Ne*2.39996,Ze=Math.cos(We),at=Math.sin(We),Je=C.origin,Ye=.2*Math.sin(fe*4.7+Ne*1.4)*(j?qe:.4),ot=j?.17+.54*qe:(.035+.26*qe)*(1+Ne*.04),$e=Je.x+Ze*ot+Ye,vt=Je.z+at*ot+.12*qe,lt;j?lt=Je.y+.18+.14*Math.cos(We)-(.32+.38*(Ne%3))*fe:C.wet?lt=Math.min(0-.03,Je.y+.02+(.24+.12*(Ne%3))*fe):lt=Je.y+.04+(.28+.035*Ne)*Math.sin(Math.PI*qe)-.04*qe,$e=Math.max(-14+.03,Math.min(14-.03,$e)),vt=Math.max(-14+.03,Math.min(14-.03,vt)),lt=Math.max(hu+.04,lt),C.coordinates[3*Ne]=$e,C.coordinates[3*Ne+1]=lt,C.coordinates[3*Ne+2]=vt}C.attr.needsUpdate=!0}function Bt(C){let ee=C-ut;if(rt>=0&&ee>=0&&ee<.92){let j=ee/.92;ge.value.set(rt,(1-Pn(.22,1,j))*(.78+.22*Math.cos(j*Math.PI)))}else rt=-1,ge.value.set(-1,0);Wt(te,C,!0),Wt(ie,C,!1)}return{root:e,ground:T,cutFace:le,heightAt:On,shorelineAt:va,reefObstacles:du,tideDetails:ze,ring:Ft,ringCenter:ye,setWaveSampler:Es,withRefractionProps:jt,withNativeRefractionProps:dn,pickInteraction:Ot,triggerInteraction:tn,occlusionDistance:St,update(C,ee){if(!(!Number.isFinite(ee)||!o)){je=ee;for(let{can:j,phase:fe,speed:Oe,last:qe}of F){let Ne=ee-qe,We=Ne/1.55,Ze=Ne>=0&&We<1,at=Ze?Math.sin(We*Math.PI)*Math.exp(-We*1.8):0;j.scale.setScalar(1+.18*at*(1+.18*(Ze?Math.cos(Ne*11):0))),j.rotation.z=Math.sin(ee*Oe+fe)*.023+Math.sin(ee*1.33+fe)*.004+(Ze?.22*at*Math.sin(Ne*12):0),j.rotation.x=.012*Math.sin(ee*.73+fe+.9)+(Ze?.13*at*Math.cos(Ne*9):0)}ui(ee),Bt(ee)}},dispose(){o=!1,a?.dispose(),r.dispose(),i.remove(e),i.remove(we),e.traverse(C=>C.geometry?.dispose()),n.dispose(),s.dispose(),P.dispose(),oe.dispose();for(let C of[te,ie])C.geo.dispose(),C.mat.dispose(),C.tex.dispose()}}}var dt=Gt,_r=dt*dt,mn=.2,yr=9.81,Ep=1/70,Bn=i=>Math.max(0,Math.min(1,i)),Mr=(i,e,t)=>Math.max(e,Math.min(t,i)),In=()=>new Float32Array(_r),Tp=1.45,pu=Tp,Ml=8e-5;function fu(i,e,t){let n=Mr((e- -14)/mn,0,dt-1),s=Mr((t- -14)/mn,0,dt-1),r=Math.min(dt-2,Math.floor(n)),a=Math.min(dt-2,Math.floor(s)),o=a*dt+r,l=n-r,c=s-a;return(i[o]*(1-l)+i[o+1]*l)*(1-c)+(i[o+dt]*(1-l)+i[o+dt+1]*l)*c}function Ap(i,{forcing:e=!0,initialWaves:t=e}={}){let n=In(),s=In(),r=In(),a=In(),o=In(),l=In(),c=In(),u=In(),h=In(),d=In(),f=In(),g=In(),x=In(),m=In(),p=new Float32Array(dt),b=In(),w=In(),y=In(),R=In(),T=new Uint8Array(_r),P=new Uint8Array(_r),O=new Uint8Array(_r),S=new Float64Array(dt),v=new Float64Array(dt),I=0,D=.47,B=0,Z=0,W=0;for(let V=0;V<dt;V++){let he=-14+V*mn;S[V]=he*.135+.44*Math.sin(he*.39),v[V]=-he*.21+.69*Math.sin(he*.25+1.5);for(let E=0;E<dt;E++){let xe=V*dt+E,Ae=i(-14+E*mn,he);n[xe]=Number.isFinite(Ae)?Ae:0,s[xe]=n[xe]-0,r[xe]=Math.max(0,-s[xe]),I=Math.max(I,r[xe]),T[xe]=s[xe]<Tp?1:0,T[xe]&&(a[xe]=r[xe],b[xe]=Math.sqrt(yr*a[xe]))}}let k=Math.min(Ep,.9*mn/Math.sqrt(2*yr*Math.max(.12,I+.5))),le=k/Ep,N=k/mn,be=Math.exp(-k/1.15),Te=Math.exp(-k/.5),_e=dt-7;for(let V=_e;V<dt;V++)if(V>=0){let he=(V-(_e-1))/7;p[V]=1-Math.pow(1-.31*he*he,le)}for(let V=0;V<dt;V++)for(let he=0;he<dt;he++){let E=V*dt+he;if(!T[E])continue;P[E]=he+1<dt&&T[E+1]?1:0,O[E]=V+1<dt&&T[E+dt]?1:0;let xe=Math.min(V,dt-1-V)*mn,Ae=he*mn,J=s[V*dt+Math.min(dt-1,he+1)]-s[V*dt+Math.max(0,he-1)],Y=s[Math.min(dt-1,V+1)*dt+he]-s[Math.max(0,V-1)*dt+he],Ee=Math.hypot(J,Y);Ee>1e-6&&(w[E]=J/Ee,y[E]=Y/Ee),x[E]=Math.exp(-k*(.024+(e?.95:0)*Bn(1-xe/1.45)**2+(e?1.1:0)*Bn(1-Ae/1.5)**2))}function Ie(V,he){let E=.74+.26*Math.sin(.39*V-.061*he+.4),xe=Math.sin(V*2.63+S[he]),Ae=Math.sin(V*3.41+v[he]+.8),J=Math.sin(V*1.94+.21*Math.sin(he*.1)-.09*he),Y=Math.sin(V*4.51+S[he]*1.9+1.8);return(.042+.125*D)*E*(.72*xe+.24*Ae+.17*J+.085*Y+.125*(xe*xe-.5))}function Ve(){for(let V=0;V<_r;V++){let he=s[V]+a[V];l[V]=a[V]>Ml?he:0,c[V]=he}}if(t)for(let V=0;V<dt;V++){let he=0;for(let E=dt-1;E>=0;E--){let xe=V*dt+E,Ae=r[xe];if(he+=mn/Math.sqrt(yr*Math.max(.13,Ae)),!T[xe]||Ae<.025)continue;let J=Ie(-he,V)*Bn(Ae*4);a[xe]=Math.max(0,Ae+J),P[xe]&&(u[xe]=-Math.sqrt(yr*Ae)*J)}}Ve();function Xe(V,he,E){let xe=Math.max(s[V],s[he]),Ae=Math.max(0,c[V]-xe),J=Math.max(0,c[he]-xe),Y=.5*(Ae+J);if(Y<Ml)return 0;let Ee=(E-yr*N*Y*(c[he]-c[V]))*x[V];Ee/=1+k*(.045+.105/(Y+.045))*Math.abs(Ee)/(Y+.035);let ce=Math.sqrt(yr*Y),ze=1.45*Y*ce;if(Math.abs(Ee)>ze){let ke=Bn((Math.abs(Ee)-ze)/(ze+.005)),Fe=Ee>0?V:he;m[Fe]=Math.max(m[Fe],ke),Ee=Math.sign(Ee)*ze}return Ee}function Le(){Z+=k,m.fill(0);for(let V=0;V<_r;V++)u[V]=P[V]?Xe(V,V+1,u[V]):0,h[V]=O[V]?Xe(V,V+dt,h[V]):0;for(let V=0;V<dt;V++)for(let he=0;he<dt;he++){let E=V*dt+he,xe=Math.max(u[E],0)+Math.max(h[E],0);he&&(xe+=Math.max(-u[E-1],0)),V&&(xe+=Math.max(-h[E-dt],0)),g[E]=Math.min(1,a[E]/Math.max(1e-12,N*xe))}for(let V=0;V<_r;V++)P[V]&&(u[V]*=u[V]>=0?g[V]:g[V+1]),O[V]&&(h[V]*=h[V]>=0?g[V]:g[V+dt]);for(let V=0;V<dt;V++)for(let he=0;he<dt;he++){let E=V*dt+he;if(R[E]=0,!T[E]){o[E]=0,f[E]=0;continue}let xe=u[E],Ae=he?u[E-1]:0,J=h[E],Y=V?h[E-dt]:0,Ee=Math.max(0,a[E]-N*(xe-Ae+J-Y));if(o[E]=Ee,Ee<Ml){f[E]=0;continue}let ce=a[E]*d[E];ce-=N*((xe>=0?xe*d[E]:xe*d[E+1])-(Ae>=0&&he?Ae*d[E-1]:Ae*d[E])+(J>=0?J*d[E]:J*d[E+dt])-(Y>=0&&V?Y*d[E-dt]:Y*d[E]));let ze=1-Bn((Ee-.07)/.72),ke=Ee>.26&&Ee<2.05&&c[E]>.032,Fe=0,A=0,M=0,q=0;if((ze>0||ke)&&(Fe=(xe+Ae)/(2*Math.max(.03,Ee)),A=(J+Y)/(2*Math.max(.03,Ee)),M=Math.max(0,(Ae-xe+Y-J)/(mn*Math.max(.035,Ee))),ze>0)){let pe=Math.hypot(Fe,A),re=pe/Math.sqrt(yr*Math.max(.035,Ee)),ve=a[E]<.015&&Ee>.017?Bn(pe*.9):0;q=ze*Math.max(m[E]*.6,ve*.62,Bn((re-.33)*1.8)*Bn(M*.62+Math.max(0,pe-.35)*.42))}let L=0;if(ke&&M>.025){let pe=Fe*w[E]+A*y[E],re=Bn((Ee-.26)/.38)*Bn((2.05-Ee)/.63),ve=Bn((c[E]-.032)/.074),Se=Bn((pe-.048)/.16),de=Bn((M-.025)/.2);L=re*ve*Se*de,L*=.69+.45*D}R[E]=L;let K=be+(Te-be)*Bn((Ee-.28)/.5),G=Bn(Math.max(0,ce)/Math.max(Ml,Ee))*K;f[E]=Bn(G+(1-G)*Math.max(q*5.5,L*5.6)*k)}if(a.set(o),d.set(f),e)for(let V=0;V<dt;V++){let he=Ie(Z,V);for(let E=_e;E<dt;E++)if(E>=0){let xe=V*dt+E;if(!T[xe]||r[xe]<.02)continue;let Ae=Math.max(0,r[xe]+he),J=a[xe];a[xe]+=(Ae-J)*p[E],W+=(a[xe]-J)*mn*mn,u[xe]+=(-b[xe]*he-u[xe])*p[E]}}Ve()}function X(V){if(!(!Number.isFinite(V)||V<=0))for(B+=Math.min(.12,V);B+1e-12>=k;)Le(),B-=k}function oe(V,he,E,xe,Ae,J){if(!Number.isFinite(V)||!Number.isFinite(he)||V<-14||V>14||he<-14||he>14||fu(a,V,he)<.008)return!1;let Y=E,Ee=Mr(Math.floor((V- -14-xe)/mn),0,dt-1),ce=Mr(Math.ceil((V- -14+xe)/mn),0,dt-1),ze=Mr(Math.floor((he- -14-xe)/mn),0,dt-1),ke=Mr(Math.ceil((he- -14+xe)/mn),0,dt-1),Fe=[],A=0,M=0;for(let G=ze;G<=ke;G++)for(let pe=Ee;pe<=ce;pe++){let re=G*dt+pe;if(a[re]<.004)continue;let ve=((-14+pe*mn-V)**2+(-14+G*mn-he)**2)/Ae;if(ve>7)continue;let Se=Y*.27*(1-ve)*Math.exp(-ve);Fe.push({i:re,v:Se,r2:ve}),Se>0?A+=Se:M+=Math.min(-Se,a[re])}if(!(A>0&&M>0))return!1;let q=Math.min(A,M),L=q/A,K=q/M;for(let{i:G,v:pe,r2:re}of Fe)a[G]+=pe>=0?pe*L:-Math.min(-pe,a[G])*K,J>0&&(d[G]=Math.max(d[G],Math.min(1,Y*J*Math.exp(-re*.55))));return Ve(),!0}function ge(V,he,E=1){return oe(V,he,Mr(Number.isFinite(E)?E:1,.12,2),1.15,.17,.58)}function Ce(V,he){return oe(V,he,.055,.78,.08,0)}function Re(){let V=0;for(let he of a)V+=he;return V*mn*mn}return{bed:n,depth:r,wetDepth:a,eta:l,surface:c,foam:d,breakers:R,advance:X,disturb:ge,hoverRipple:Ce,heightAt:(V,he)=>0+fu(c,V,he),waterDepthAt:(V,he)=>fu(a,V,he),timeStep:k,maxModelDepth:I,get volumeExchange(){return W},volume:Re,setWind(V){Number.isFinite(V)&&(D=Bn(V))},get wind(){return D},get time(){return Z}}}var A_=Object.freeze([Object.freeze({x:6,z:5.05,rx:1.83,rz:1.24,ry:.62,extinction:.45,phase:.8}),Object.freeze({x:8.45,z:-3.1,rx:1.49,rz:1.76,ry:.68,extinction:.425,phase:3.2}),Object.freeze({x:1,z:8.4,rx:1.02,rz:.72,ry:.31,extinction:.255,phase:5})]),bl=.12;function Rp(i){return A_.map(e=>{let t=1/0;for(let l=-4;l<=4;l++)for(let c=-4;c<=4;c++){let u=e.x+c/4*(e.rx+bl),h=e.z+l/4*(e.rz+bl),d=i(u,h);u<-14||u>14||h<-14||h>14||!Number.isFinite(d)?t=0:t=Math.min(t,0-d)}let n=0-.31,s=0-t+.12,r=n-s,a=r>.17,o=a?Math.min(e.ry,r*.37):.08;return{...e,minDepth:t,cy:a?s+r*.41:0-.5,ry:o,extinction:a?e.extinction:0}})}function mu(i,e,t=.55){let n=Number.isFinite(e)?e:0,s=Math.max(0,Math.min(1,t));return[i.x+bl*(.45+.55*s)*Math.sin(n*.115+i.phase),i.cy,i.z+bl*(.4+.6*s)*Math.sin(n*.091+i.phase*1.7),i.extinction*(.92+.15*s)]}var R_=9.81,Sl=2*Math.PI,li=Gt,ho=li*li,Cp=(i,e,t)=>Math.min(t,Math.max(e,i)),C_=(i,e,t)=>{let n=Cp((t-i)/(e-i),0,1);return n*n*(3-2*n)},P_=Object.freeze([[4.65,.109,-.24,.38],[3.73,.089,.53,2.69],[2.77,.066,.96,4.81],[2.05,.043,-.78,1.38],[1.5,.021,1.12,5.46],[1.24,.014,-.33,3.83],[3.16,.05,-1.02,2.21]].map(Object.freeze));function I_(i,e){let t=Sl/i,n=Math.sqrt(R_*t*Math.tanh(t*e)),s=t*e,r=n/t*.5*(1+2*s/Math.sinh(2*s));return{k:t,omega:n,celerity:n/t,period:Sl/n,groupVelocity:r}}function Pp(i,e=!0){if(i.length!==ho)throw new RangeError("wave bed must share world grid");let t=new Float32Array(ho),n=new Float32Array(ho),s=new Int16Array(li*2),r=0,a=0,o=.55,l=NaN;for(let f=0;f<li;f++){let g=li,x=-1;for(let m=0;m<li;m++){let p=f*li+m,b=0-i[p],w=e?C_(.58,1.52,b):0;t[p]=w,r+=w,w>0&&(g=Math.min(g,m),x=Math.max(x,m))}s[2*f]=g,s[2*f+1]=x}let c=2.4;function u(f,g,x){let m=new Float32Array(li),p=new Float32Array(li),b=new Float32Array(li),w=new Float32Array(li);for(let y=0;y<li;y++){let R=f*(-14+y*.2),T=g*(-14+y*.2)+x;m[y]=Math.cos(R),p[y]=Math.sin(R),b[y]=Math.cos(T),w[y]=Math.sin(T)}return{cx:m,sx:p,cz:b,sz:w}}let h=P_.map(([f,g,x,m],p)=>{let{k:b,omega:w,celerity:y,period:R,groupVelocity:T}=I_(f,c),P=-Math.cos(x),O=Math.sin(x),S=Sl/(6.3+1.17*(p*3%5)),v=Sl/(3.6+2.9*f),I=m*1.61+p*.77,D=m*2.13-p*.63,B=u(b*P,b*O,m),Z=u(-S*O,S*P,I),W=u(v*P,v*O,D);return{wavelength:f,a:g,k:b,omega:w,celerity:y,period:R,groupVelocity:T,direction:[P,O],phase:m,...B,cross:Z,packet:W,crossK:S,packetK:v,crossPhase:I,packetPhase:D,nonlinear:f>=2.7}});function d(f,g){if(!Number.isFinite(f)||!r)return n;let x=Number.isFinite(g)?Cp(g,0,1):.55;Number.isFinite(l)?o+=(x-o)*(1-Math.exp(-Math.max(0,Math.min(.15,f-l))/.32)):o=x,l=f;let m=.4+1.06*o;n.fill(0);for(let b of h){let w=Math.cos(b.omega*f),y=Math.sin(b.omega*f),R=b.packetK*b.groupVelocity*f,T=Math.cos(R),P=Math.sin(R),O=b.a*m,S=b.nonlinear?.5*b.k*O*O:0;for(let v=0;v<li;v++){let I=b.cz[v]*w+b.sz[v]*y,D=b.sz[v]*w-b.cz[v]*y,B=b.packet.cz[v]*T+b.packet.sz[v]*P,Z=b.packet.sz[v]*T-b.packet.cz[v]*P,W=b.cross.cz[v],k=b.cross.sz[v],le=v*li,N=s[2*v],be=s[2*v+1];for(let Te=N;Te<=be;Te++){let _e=I*b.cx[Te]-D*b.sx[Te],Ie=.5+.5*(W*b.cross.cx[Te]-k*b.cross.sx[Te]),Ve=B*b.packet.cx[Te]-Z*b.packet.sx[Te],Xe=(.38+.62*Ie*Ie)*(.86+.14*Ve);n[le+Te]+=O*Xe*_e+S*Xe*Xe*(2*_e*_e-1)}}}let p=0;for(let b=0;b<ho;b++)t[b]>0&&(p+=n[b]*t[b]);a=p/r;for(let b=0;b<ho;b++)n[b]=t[b]>0?(n[b]-a)*t[b]:0;return n}return{update:d,field:n,weight:t,get effectiveWind(){return o},get removedMean(){return a},info:h.map(({wavelength:f,a:g,k:x,omega:m,celerity:p,period:b,groupVelocity:w,direction:y,phase:R,crossK:T,crossPhase:P,packetK:O,packetPhase:S,nonlinear:v})=>({wavelength:f,a:g,k:x,omega:m,celerity:p,period:b,groupVelocity:w,direction:y,phase:R,crossK:T,crossPhase:P,packetK:O,packetPhase:S,nonlinear:v}))}}var Mi=Gt,HS=Mi*Mi,uo=9.81,_i=64,wl=(i,e,t)=>Math.max(e,Math.min(t,i)),Ip=i=>wl(i,0,1);function ki(i,e,t){let n=Ip((t-i)/(e-i));return n*n*(3-2*n)}function fo(i,e,t){let n=wl((e- -14)/.2,0,Mi-1),s=wl((t- -14)/.2,0,Mi-1),r=Math.min(Mi-2,Math.floor(n)),a=Math.min(Mi-2,Math.floor(s)),o=n-r,l=s-a,c=a*Mi+r;return(i[c]*(1-o)+i[c+1]*o)*(1-l)+(i[c+Mi]*(1-o)+i[c+Mi+1]*o)*l}var D_=`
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
}`,L_=`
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
}`;function Dp(i,e,t,n,s,r){let a=new Float32Array(_i*3),o=new Float32Array(_i*2),l=new Float32Array(_i*3),c=new Float32Array(_i),u=new Float32Array(_i),h=new Float32Array(_i),d=new Uint8Array(_i),f=new Pt,g=new yt(a,3).setUsage(sn),x=new yt(o,2).setUsage(sn);f.setAttribute("position",g),f.setAttribute("mistSizeAlpha",x);let m=new rn({vertexShader:D_,fragmentShader:L_,uniforms:r,transparent:!0,depthTest:!0,depthWrite:!1,blending:pi}),p=new Ui(f,m);p.name="Coastal crest \xB7 ballistic droplets",p.renderOrder=6,p.frustumCulled=!1,p.visible=!1,p.castShadow=!1,p.receiveShadow=!1,p.userData.nonInteractive=!0,p.raycast=()=>{},i.add(p);let b=[];for(let Le=1;Le<Mi-1;Le++)for(let X=1;X<Mi-1;X++){let oe=Le*Mi+X,ge=e.bed[oe]-0,Ce=Math.hypot(n[oe*2],n[oe*2+1]);ge>=-1.28&&ge<=.185&&Ce>=.035&&b.push(oe)}let w=new Float32Array(b.length),y=new Float32Array(b.length);b.forEach((Le,X)=>w[X]=e.wetDepth[Le]);let R=81941,T=0,P=0,O=0,S=!1,v=0,I=0,D=0,B=0,Z=0,W=0,k=null,le=()=>(R=Math.imul(R,1664525)+1013904223>>>0)/4294967296;function N(Le){v=0,I=0;for(let X=0;X<b.length;X++){let oe=b[X],ge=e.wetDepth[oe],Ce=e.foam[oe],Re=(ge-w[X])/Le;w[X]=ge;let V=0;if(ge>=.026&&ge<=1.04){let E=ki(.026,.073,ge)*(1-ki(.24,.65,ge))*ki(.052,.31,Re)*ki(.035,.21,Ce),xe=ki(.085,.36,e.breakers[oe])*ki(.17,.32,ge)*(1-ki(.64,1.04,ge))*(.5+.5*ki(.025,.21,Ce));V=Math.max(E,xe)}V=V>.075?V:0,y[X]=V,V&&(v++,I+=V)}}function be(){let Le=le()*I;for(let X=0;X<y.length;X++)if(y[X]&&(Le-=y[X],Le<=0))return X;return-1}function Te(){for(let Le=0;Le<_i;Le++){let X=(P+Le)%_i;if(!d[X]&&(u[X]<=0||c[X]>=u[X]))return P=(X+1)%_i,X}return-1}function _e(Le,X,oe){let ge=Te();if(ge<0)return!1;let Ce=n[Le*2],Re=n[Le*2+1],V=Math.hypot(Ce,Re)||1,he=Ce/V,E=Re/V,xe=-E,Ae=he,J=t[Le*3],Y=t[Le*3+2],Ee=J+(le()-.5)*.105,ce=Y+(le()-.5)*.105;fo(e.wetDepth,Ee,ce)<.018&&(Ee=J,ce=Y);let ze=fo(e.wetDepth,Ee,ce);if(ze<.018||Ee<=-14+.035||Ee>=14-.035||ce<=-14+.035||ce>=14-.035)return!1;let ke=ge*3,Fe=ge*2,A=.028+.046*le()+.02*X,M=fo(e.bed,Ee,ce),q=s(Ee,ce),L=Math.max(M,q)+Math.max(.027,A*.62),K=.25+.61*le()+.27*X,G=(le()-.5)*.62,pe=.78+.6*le()+.54*X+.13*(oe%3);return a[ke]=Ee,a[ke+1]=L,a[ke+2]=ce,l[ke]=he*K+xe*G,l[ke+1]=pe,l[ke+2]=E*K+Ae*G,c[ge]=0,u[ge]=Math.min(.58,(pe+Math.sqrt(pe*pe+2*uo*.06))/uo+.045),h[ge]=X,o[Fe]=A,o[Fe+1]=.06,B++,k={x:Ee,z:ce,source:Le,score:X,wetDepth:ze},!0}function Ie(Le){c[Le]=u[Le],o[2*Le+1]=0}function Ve(Le,X){if(S||!Number.isFinite(Le)||Le<=0)return;let oe=Math.min(.12,Le),ge=0;d.fill(0);for(let Ce=0;Ce<_i;Ce++){let Re=Ce*3,V=Ce*2;if(u[Ce]<=0||c[Ce]>=u[Ce]){o[V+1]=0;continue}d[Ce]=1;let he=c[Ce]+oe;if(c[Ce]=he,he>=u[Ce]){Ie(Ce);continue}let E=a[Re]+l[Re]*oe,xe=a[Re+2]+l[Re+2]*oe,Ae=a[Re+1]+l[Re+1]*oe-.5*uo*oe*oe;l[Re+1]-=uo*oe;let J=Math.exp(-oe*.52);l[Re]*=J,l[Re+2]*=J;let Y=.37*o[V];if(E<=-14+.012||E>=14-.012||xe<=-14+.012||xe>=14-.012){Ie(Ce),Z++;continue}let Ee=fo(e.bed,E,xe),ze=fo(e.wetDepth,E,xe)>.009?s(E,xe):Ee,ke=Ae-Math.max(Ee,ze);if(ke<=Y){Ie(Ce),Z++;continue}a[Re]=E,a[Re+1]=Ae,a[Re+2]=xe;let Fe=ki(0,.034,he),A=1-ki(u[Ce]*.57,u[Ce],he);if(o[V+1]=(.38+.33*h[Ce])*Fe*A*(1-ki(.28,.425,ke)),ke>=.425){Ie(Ce);continue}o[V+1]>.002&&ge++}if(N(oe),I>0){let Ce=wl(Number.isFinite(e.wind)?e.wind:.55,0,1);for(T+=oe*(7+8*Ce)*Ip(I/12);T>=1;){T-=1;let Re=be();if(Re<0)break;let V=b[Re],he=y[Re],E=3+ +(he>.46)+ +(he>.8&&le()>.5),xe=0;for(let Ae=0;Ae<E;Ae++)_e(V,he,Ae)&&xe++;xe&&(D++,ge+=xe)}}else T=Math.min(.25,T);O=ge,W=Math.max(W,ge),p.visible=O>0,g.needsUpdate=x.needsUpdate=!0}function Xe(){S||(S=!0,p.removeFromParent(),f.dispose(),m.dispose())}return{points:p,update:Ve,dispose:Xe,get info(){return{active:O,capacity:_i,maxActive:W,emittedBursts:D,spawnedDroplets:B,landed:Z,eligible:v,weight:I,lastSpawn:k,drawBatches:1,bufferBytes:a.byteLength+o.byteLength,textures:0,gravity:uo}}}}var gu=(i,e,t)=>Math.min(t,Math.max(e,i));function Lp(i=1){let e=Number.isFinite(i)?gu(i,.5,1.25):1,t=e,n=e,s=0,r=0,a=!1;function o(c){return Number.isFinite(c)&&(n=gu(c,.5,1.25)),n}function l(c,u){let h=Number.isFinite(c)?gu(c,0,.12):0;if(!h)return{delta:0,realDelta:h,time:s,realTime:r};if(!a){let g=Number.isFinite(u)?u-h:0;s=g,r=g,a=!0}let d=-Math.expm1(-h/.24),f=n*h+(t-n)*.24*d;return t+=(n-t)*d,s+=f,r=Number.isFinite(u)?u:r+h,{delta:f,realDelta:h,time:s,realTime:r}}return{setFactor:o,advance:l,get info(){return{target:n,current:t,time:s}}}}var El=`
vec4 microHeightGradient(vec2 p,float t,float rayStep,vec2 dx,vec2 dy,vec2 dir,float k,float phi,float A){
 float phase=k*dot(p,dir)-sqrt(9.81*k)*t+phi;
 vec2 wavevector=k*dir;
 float footprint=max(k*rayStep,max(abs(dot(wavevector,dx)),abs(dot(wavevector,dy))));
 float passband=1.-smoothstep(1.85,3.0,footprint);
 float Ak=A*k,weight=A*passband;
 // Variance of rejected sinusoidal slope components. Sum independent
 // modes; the unresolved energy belongs to the microfacet distribution
 // instead of being assigned a fictitious visible mean normal.
 float rejected=.5*Ak*Ak*(1.-passband*passband);
 return vec4(weight*k*dir*cos(phase),weight*sin(phase),rejected);
}
vec3 packetGroup(vec4 hg,vec2 p,float t,vec2 q,float speed,float phi){
 float b=dot(q,p)-speed*t+phi;
 float e=.72+.28*sin(b);return vec3(e*hg.xy+.28*cos(b)*q*hg.z,e*e*hg.w);
}
vec3 shortOpticalField(vec2 p,float t,float rayStep,vec2 dx,vec2 dy){
 vec4 group0=vec4(0.);
 group0+=microHeightGradient(p,t,rayStep,dx,dy,vec2(0.972033,-0.234845),6.584000,1.703394,0.00798301);
 group0+=microHeightGradient(p,t,rayStep,dx,dy,vec2(0.655867,0.754876),9.321600,1.975895,0.00496650);
 group0+=microHeightGradient(p,t,rayStep,dx,dy,vec2(-0.285689,0.958322),11.838800,3.910569,0.00338144);
 group0+=microHeightGradient(p,t,rayStep,dx,dy,vec2(-0.918083,0.396389),14.425600,0.584689,0.00234084);
 group0+=microHeightGradient(p,t,rayStep,dx,dy,vec2(-0.863333,-0.504635),17.511200,0.466684,0.00157065);
 vec4 group1=vec4(0.);
 group1+=microHeightGradient(p,t,rayStep,dx,dy,vec2(-0.804672,0.593720),7.546800,0.089793,0.00668789);
 group1+=microHeightGradient(p,t,rayStep,dx,dy,vec2(-0.986514,-0.163679),10.075600,2.987912,0.00438761);
 group1+=microHeightGradient(p,t,rayStep,dx,dy,vec2(-0.393068,-0.919510),12.697200,2.613591,0.00298837);
 group1+=microHeightGradient(p,t,rayStep,dx,dy,vec2(0.466478,-0.884533),15.295600,0.550453,0.00207117);
 vec4 group2=vec4(0.);
 group2+=microHeightGradient(p,t,rayStep,dx,dy,vec2(0.231260,-0.972892),8.416800,0.939612,0.00574852);
 group2+=microHeightGradient(p,t,rayStep,dx,dy,vec2(0.878411,-0.477906),10.980400,5.610905,0.00383594);
 group2+=microHeightGradient(p,t,rayStep,dx,dy,vec2(0.979826,0.199854),13.578800,2.000112,0.00264061);
 group2+=microHeightGradient(p,t,rayStep,dx,dy,vec2(0.311192,0.950347),16.316400,0.852116,0.00181366);
 return packetGroup(group0,p,t,vec2(.84,.31),.57,2.1)
      +packetGroup(group1,p,t,vec2(-.62,.78),.73,4.2)
      +packetGroup(group2,p,t,vec2(.19,-1.06),.46,1.4);
}
vec3 sharedOpticalField(vec2 p,float t,float depth,float wind,float rayStep,vec2 dx,vec2 dy){
 float scale=(.68+.67*wind)*smoothstep(.055,.36,depth);
 vec3 field=shortOpticalField(p,t,rayStep,dx,dy);
 return vec3(scale*field.xy,scale*scale*field.z);
}
vec2 sharedOpticalSlope(vec2 p,float t,float depth,float wind,float rayStep,vec2 dx,vec2 dy){
 return sharedOpticalField(p,t,depth,wind,rayStep,dx,dy).xy;
}

// Exact prior night surface response; sunlight atlases are disabled at night.

float v051NightBandWeight(vec2 d,float footprint){
  return 1.-smoothstep(1.85,3.0,length(d)*footprint);
}
vec2 v051NightShortOpticalSlope(vec2 p,float t,float footprint){
  vec2 q1=vec2(.98,1.28),q2=vec2(-1.51,.58),q3=vec2(.42,-1.72);
  float b1=dot(p,q1)-.56*t,b2=dot(p,q2)+.49*t+2.4,b3=dot(p,q3)-.46*t+1.2;
  float s1=sin(b1),s2=sin(b2),s3=sin(b3),c1=cos(b1),c2=cos(b2),c3=cos(b3);
  // Irregular travelling envelopes distribute the strong focal regions
  // non-uniformly. Using different packet envelopes avoids lock-step cells.
  float e1=.56+.29*s1+.15*c2,e2=.57+.29*s3-.14*s1;
  vec2 de1=.29*q1*c1-.15*q2*s2,de2=.29*q3*c3-.14*q1*c1;
  float a1=1.86*s1+.99*s2,a2=1.69*s2+.90*s3,a3=1.25*s3-.95*s1;
  vec2 da1=1.86*q1*c1+.99*q2*c2,da2=1.69*q2*c2+.90*q3*c3,da3=1.25*q3*c3-.95*q1*c1;
  vec2 d1=vec2(-.951,.309)*10.9,d2=vec2(-.43,-.903)*8.7,d3=vec2(.18,.984)*12.1;
  vec2 d4=vec2(.84,-.543)*9.8,d5=vec2(-.77,-.638)*14.1,d6=vec2(.62,.784)*7.1;
  float p1=dot(p,d1)-10.3*t+a1,p2=dot(p,d2)-9.25*t+1.4+a2,p3=dot(p,d3)-10.9*t+3.2+a3;
  float p4=dot(p,d4)-9.8*t+4.1-a2*.67,p5=dot(p,d5)-11.8*t+5.9-a1*.75,p6=dot(p,d6)-8.4*t+2.7-a3*.63;
  vec2 g1=d1+da1,g2=d2+da2,g3=d3+da3,g4=d4-da2*.67,g5=d5-da1*.75,g6=d6-da3*.63;
  // Each h is a height amplitude in metres. Its gradient drives both
  // Snell rays in the projector and the visible surface micro-normal.
  vec3 hA=vec3(.136/10.9,.121/8.7,.106/12.1)*vec3(
    v051NightBandWeight(d1,footprint),v051NightBandWeight(d2,footprint),v051NightBandWeight(d3,footprint));
  vec3 hB=vec3(.089/9.8,.077/14.1,.064/7.1)*vec3(
    v051NightBandWeight(d4,footprint),v051NightBandWeight(d5,footprint),v051NightBandWeight(d6,footprint));
  float ha=dot(hA,sin(vec3(p1,p2,p3))),hb=dot(hB,sin(vec3(p4,p5,p6)));
  vec3 ca=hA*cos(vec3(p1,p2,p3)),cb=hB*cos(vec3(p4,p5,p6));
  return e1*(ca.x*g1+ca.y*g2+ca.z*g3)+ha*de1
       + e2*(cb.x*g4+cb.y*g5+cb.z*g6)+hb*de2;
}
vec2 v051NightOpticalSlope(vec2 p,float t,float depth,float wind,float footprint){
  return v051NightShortOpticalSlope(p,t,footprint)*(.68+.67*wind)*smoothstep(.055,.36,depth);
}


void splitWave(vec2 p,float t,float rayStep,vec2 dx,vec2 dy,vec2 dir,float k,float phi,float A,out vec4 oldHG,out vec4 visualHG){
 float phase=k*dot(p,dir)-sqrt(9.81*k)*t+phi;
 vec2 wavevector=k*dir;
 float screen=max(abs(dot(wavevector,dx)),abs(dot(wavevector,dy)));
 float w0=1.-smoothstep(1.85,3.0,max(k*rayStep,screen));
 float w1=1.-smoothstep(1.85,3.0,screen);
 float Ak=A*k,weight0=A*w0,weight1=A*w1;
 float cs=cos(phase),sn=sin(phase);
 oldHG=vec4(weight0*k*dir*cs,weight0*sn,.5*Ak*Ak*(1.-w0*w0));
 visualHG=vec4(weight1*k*dir*cs,weight1*sn,.5*Ak*Ak*(1.-w1*w1));
}
void splitOptical(vec2 p,float t,float depth,float wind,float rayStep,vec2 dx,vec2 dy,out vec3 optical,out vec3 visual){
 vec4 old0=vec4(0.),old1=vec4(0.),old2=vec4(0.);
 vec4 vis0=vec4(0.),vis1=vec4(0.),vis2=vec4(0.),a,b;
 splitWave(p,t,rayStep,dx,dy,vec2(0.972033,-0.234845),6.584000,1.703394,0.00798301,a,b);old0+=a;vis0+=b;
 splitWave(p,t,rayStep,dx,dy,vec2(0.655867,0.754876),9.321600,1.975895,0.00496650,a,b);old0+=a;vis0+=b;
 splitWave(p,t,rayStep,dx,dy,vec2(-0.285689,0.958322),11.838800,3.910569,0.00338144,a,b);old0+=a;vis0+=b;
 splitWave(p,t,rayStep,dx,dy,vec2(-0.918083,0.396389),14.425600,0.584689,0.00234084,a,b);old0+=a;vis0+=b;
 splitWave(p,t,rayStep,dx,dy,vec2(-0.863333,-0.504635),17.511200,0.466684,0.00157065,a,b);old0+=a;vis0+=b;
 splitWave(p,t,rayStep,dx,dy,vec2(-0.804672,0.593720),7.546800,0.089793,0.00668789,a,b);old1+=a;vis1+=b;
 splitWave(p,t,rayStep,dx,dy,vec2(-0.986514,-0.163679),10.075600,2.987912,0.00438761,a,b);old1+=a;vis1+=b;
 splitWave(p,t,rayStep,dx,dy,vec2(-0.393068,-0.919510),12.697200,2.613591,0.00298837,a,b);old1+=a;vis1+=b;
 splitWave(p,t,rayStep,dx,dy,vec2(0.466478,-0.884533),15.295600,0.550453,0.00207117,a,b);old1+=a;vis1+=b;
 splitWave(p,t,rayStep,dx,dy,vec2(0.231260,-0.972892),8.416800,0.939612,0.00574852,a,b);old2+=a;vis2+=b;
 splitWave(p,t,rayStep,dx,dy,vec2(0.878411,-0.477906),10.980400,5.610905,0.00383594,a,b);old2+=a;vis2+=b;
 splitWave(p,t,rayStep,dx,dy,vec2(0.979826,0.199854),13.578800,2.000112,0.00264061,a,b);old2+=a;vis2+=b;
 splitWave(p,t,rayStep,dx,dy,vec2(0.311192,0.950347),16.316400,0.852116,0.00181366,a,b);old2+=a;vis2+=b;
 vec3 opticalField=packetGroup(old0,p,t,vec2(.84,.31),.57,2.1)
 +packetGroup(old1,p,t,vec2(-.62,.78),.73,4.2)
 +packetGroup(old2,p,t,vec2(.19,-1.06),.46,1.4);
 vec3 visualField=packetGroup(vis0,p,t,vec2(.84,.31),.57,2.1)
 +packetGroup(vis1,p,t,vec2(-.62,.78),.73,4.2)
 +packetGroup(vis2,p,t,vec2(.19,-1.06),.46,1.4);
 float scale=(.68+.67*wind)*smoothstep(.055,.36,depth);
 optical=vec3(scale*opticalField.xy,scale*scale*opticalField.z);
 visual=vec3(scale*visualField.xy,scale*scale*visualField.z);
}

// Nonperiodic local scalar-height microstructure on a triangular lattice.
// Exact analytic gradient of compact supported corner contributions, not
// randomly selected normals, painted stripes, or a square tiled texture.
// Advect in two distinct scale/direction bands at capillary-like speeds.
vec2 localGrad(vec2 i){
 vec3 q=fract(i.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 vec2 g=fract((q.xx+q.yz)*q.zy)*2.-1.;
 return g*inversesqrt(max(.002,dot(g,g)));
}
vec3 localCorner(vec2 i,vec2 v){
 float m=max(0.,.50-dot(v,v));float m2=m*m,m3=m2*m,m4=m2*m2;
 vec2 g=localGrad(i);float h=dot(g,v);
 return vec3(m4*g-8.*m3*h*v,m4*h);
}
vec3 localSurfaceGradient(vec2 p){
 const float F=.366025403784,G=.211324865405;
 vec2 i=floor(p+dot(p,vec2(F))),a=p-(i-dot(i,vec2(G)));
 vec2 o=a.x>a.y?vec2(1.,0.):vec2(0.,1.);
 vec2 b=a-o+G,c=a-1.+2.*G;
 return 70.*(localCorner(i,a)+localCorner(i+o,b)+localCorner(i+1.,c));
}
vec3 localMicroOptical(vec2 p,float t,vec2 dx,vec2 dy,float depth,float wind){
 mat2 A=mat2(7.10,2.42,-3.14,5.35);
 mat2 B=mat2(-8.41,8.88,-6.43,-6.09);
 float f1=max(length(A*dx),length(A*dy)),f2=max(length(B*dx),length(B*dy));
 float w1=1.-smoothstep(.29,.66,f1),w2=1.-smoothstep(.29,.66,f2);
 vec2 slope=vec2(0.);
 if(w1>0.){
   vec3 g1=localSurfaceGradient(A*(p+vec2(.40,.19)*t)+vec2(17.3,5.8));
   slope=.0016*w1*(transpose(A)*g1.xy);
 }
 if(w2>0.){
   vec3 g2=localSurfaceGradient(B*(p+vec2(.27,-.36)*t)+vec2(-19.1,38.7));
   slope+=.0010*w2*(transpose(B)*g2.xy);
 }
 // Conservative unresolved slope variance, retained when either band
 // cannot be represented at the actual pixel footprint.
 float v=.00078*(1.-w1*w1)+.00072*(1.-w2*w2);
 float gate=smoothstep(.09,.44,depth)*(.65+.51*wind);
 return vec3(slope*gate,v*gate*gate);
}

// A warmer low-sun reflection need not resolve the finest capillary band.
// Retain a single coarser asymmetric scalar-height field, reflected only
// near an actual solar peak. Screen-footprint rejected energy goes to BRDF.
vec3 duskMicroOptical(vec2 p,float t,vec2 dx,vec2 dy,float depth,float wind){
 mat2 A=mat2(4.05,1.38,-1.79,3.05);
 float footprint=max(length(A*dx),length(A*dy));
 float weight=1.-smoothstep(.29,.66,footprint);
 vec2 slope=vec2(0.);
 if(weight>0.){
   vec3 g=localSurfaceGradient(A*(p+vec2(.31,.16)*t)+vec2(8.1,13.7));
   slope=.0024*weight*(transpose(A)*g.xy);
 }
 float gate=smoothstep(.09,.44,depth)*(.65+.51*wind);
 return vec3(slope*gate,.00058*(1.-weight*weight)*gate*gate);
}

// Intermediate single local band for dim moonlight. Continuous height
// gradient, same phase clock and screen-space filtering as the approved
// sunlight microfacet model. Never used by the underwater ray atlas.
vec3 moonMicroOptical(vec2 p,float t,vec2 dx,vec2 dy,float depth,float wind){
 mat2 A=mat2(5.55,1.89,-2.48,4.18);
 float footprint=max(length(A*dx),length(A*dy));
 float weight=1.-smoothstep(.29,.66,footprint);
 vec2 slope=vec2(0.);
 if(weight>0.){
   vec3 g=localSurfaceGradient(A*(p+vec2(.34,.17)*t)+vec2(17.3,5.8));
   slope=.0021*weight*(transpose(A)*g.xy);
 }
 float gate=smoothstep(.09,.44,depth)*(.65+.51*wind);
 return vec3(slope*gate,.00082*(1.-weight*weight)*gate*gate);
}
`;var N_=241,Np={grid:161,size:384,interval:.058};function F_(i,e,{mobile:t=!1,quality:n="auto"}={}){let s=Math.max(1,i*e),r=Np,a={grid:201,size:512,interval:.043},o={grid:241,size:640,interval:.039},l={grid:281,size:768,interval:.032};return n==="native"?l:t?n==="fluid"?r:n==="clear"&&s>=65e4?o:a:n==="fluid"?s<65e4?r:a:s<65e4?a:s<14e5?o:l}var Tl=1.6,Al=[.48,1.19],U_=.125,xu=[-14-Tl,14+Tl,-14-Tl,14+Tl],O_=`
attribute float bedY;
uniform sampler2D uWave;
uniform vec4 uDomain,uAtlasBounds;
uniform vec3 uSun;
uniform float uGrid,uTime,uWind,uSeaLevel,uPlane,uRayStep;
varying vec2 vSource;
varying float vWet,vIncident;
vec4 actualWave(vec2 p){
  vec2 at=clamp((p-vec2(uDomain.x,uDomain.z))*((uGrid-1.)/(vec2(uDomain.y-uDomain.x,uDomain.w-uDomain.z))),vec2(0.),vec2(uGrid-1.));
  vec2 i=floor(at),f=fract(at);
  vec2 q=(i+.5)/uGrid,stepUV=vec2(1./uGrid);
  vec2 hi=vec2(1.-.5/uGrid);
  return mix(mix(texture2D(uWave,q),texture2D(uWave,min(q+vec2(stepUV.x,0.),hi)),f.x),
             mix(texture2D(uWave,min(q+vec2(0.,stepUV.y),hi)),texture2D(uWave,min(q+stepUV,hi)),f.x),f.y);
}
${El}
float incidentTransmission(float c){
  c=clamp(c,0.,1.);
  float ct=sqrt(max(0.,1.-(1.-c*c)/(1.333*1.333)));
  float rs=(c-1.333*ct)/(c+1.333*ct),rp=(1.333*c-ct)/(1.333*c+ct);
  return 1.-.5*(rs*rs+rp*rp);
}
void main(){
  vec2 p=position.xz;vSource=p;
  vec4 w=actualWave(p);
  float localDepth=uSeaLevel+w.x-bedY;
  vWet=smoothstep(.025,.20,localDepth);
  // The genuine moving physical long-wave slopes drive clicked waves; the
  // added short wave optical band creates finer interlaced focal folds.
  vec2 slope=w.yz+sharedOpticalSlope(p,uTime,localDepth,uWind,uRayStep,vec2(0.),vec2(0.));
  vec3 N=normalize(vec3(-slope.x,1.,-slope.y));
  vec3 sunlight=normalize(uSun);
  float c=max(0.,dot(N,sunlight)),flatC=max(.025,sunlight.y);
  // Irradiance through the inclined source per horizontal source area.
  // A back-facing/near-grazing facet sends less direct light. Normalize by
  // flat-water irradiance so the calm reference density remains exactly 1.
  vIncident=clamp(c*incidentTransmission(c)/max(.025,N.y*flatC*incidentTransmission(flatC)),0.,2.65);
  vec3 ray=refract(-sunlight,N,1./1.333);
  vec3 flatRay=refract(-normalize(uSun),vec3(0.,1.,0.),1./1.333);
  vec2 landing=p+ray.xz*(max(.025,uPlane+w.x)/max(.20,-ray.y))-flatRay.xz*uPlane/max(.20,-flatRay.y);
  vec2 q=(landing-vec2(uAtlasBounds.x,uAtlasBounds.z))/vec2(uAtlasBounds.y-uAtlasBounds.x,uAtlasBounds.w-uAtlasBounds.z);
  gl_Position=vec4(q*2.-1.,0.,1.);
}`,B_=`
varying vec2 vSource;
varying float vWet,vIncident;
uniform float uAtlasPixelArea,uFluxScale;
uniform vec2 uPlaneChannel;
void main(){
  // Differential projected area. The density for a flat calm surface is
  // one; converging and overlapping refracted triangles add light flux.
  vec2 dx=dFdx(vSource),dz=dFdy(vSource);
  float invArea=abs(dx.x*dz.y-dx.y*dz.x)/max(1e-8,uAtlasPixelArea);
  float density=min(8.,invArea*vIncident)*uFluxScale*clamp(vWet,0.,1.);
  gl_FragColor=vec4(uPlaneChannel*density,0.,0.);
}`;function z_(i,e=N_){let t=e,n=t*t,s=28/(t-1),r=28/(t-1);if(!i||i.length!==Gt*Gt)throw new RangeError("bad caustic bed");let a=new Float32Array(n*3),o=new Float32Array(n),l=[];for(let u=0;u<t;u++)for(let h=0;h<t;h++){let d=u*t+h,f=-14+h*s,g=-14+u*r,x=Math.min(Gt-1,(f- -14)/.2),m=Math.min(Gt-1,(g- -14)/.2),p=Math.min(Gt-2,Math.floor(x)),b=Math.min(Gt-2,Math.floor(m)),w=x-p,y=m-b,R=b*Gt+p;o[d]=(1-y)*((1-w)*i[R]+w*i[R+1])+y*((1-w)*i[R+Gt]+w*i[R+Gt+1]),a[3*d]=f,a[3*d+2]=g}for(let u=0;u<t-1;u++)for(let h=0;h<t-1;h++){let d=u*t+h;Math.min(o[d],o[d+1],o[d+t],o[d+t+1])>0+.42||l.push(d,d+t,d+1,d+1,d+t,d+t+1)}let c=new Pt;return c.setAttribute("position",new yt(a,3)),c.setAttribute("bedY",new yt(o,1)),c.setIndex(l),c}function Fp(i,e){let t=null,n=null,s=null,r=null,a=null,o=[],l=0,c=0,u=!1,h=!1,d=-1/0,f=-1,g=new U,x=0,m="",p=null,b=0,w=!1,y=0,R=0,T=null,P=[];function O(W){let k=[];if(typeof W.getError!="function")return k;for(let le=0;le<16;le++){let N=W.getError();if(N===(W.NO_ERROR??0)||(k.push(N),N===(W.CONTEXT_LOST_WEBGL??37442)))break}return k}let S=(W,k=[])=>!!(W.isContextLost?.()||k.includes(W.CONTEXT_LOST_WEBGL??37442)),v=new xt(-14,14,-14,14),I=new xt(...xu);function D(W){if(!(n&&c===W)){s?.dispose();for(let k of o)k.dispose();o=[],s=z_(e,W),c=W,r||(r=new si(i,Gt,Gt,Un,oi)),r.minFilter=r.magFilter=cn,r.generateMipmaps=!1,n=new ir,n.background=new Qe(0),a=new nr;for(let k=0;k<2;k++){let le=new rn({vertexShader:O_,fragmentShader:B_,uniforms:{uWave:{value:r},uDomain:{value:v},uAtlasBounds:{value:I},uSun:{value:g},uGrid:{value:Gt},uTime:{value:0},uWind:{value:.55},uSeaLevel:{value:0},uPlane:{value:Al[k]},uRayStep:{value:28/(W-1)},uPlaneChannel:{value:new tt(k===0?1:0,k===1?1:0)},uFluxScale:{value:U_},uAtlasPixelArea:{value:1}},transparent:!0,side:ln,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:Mc,blendEquation:Li,blendSrc:lr,blendDst:lr,blendEquationAlpha:Li,blendSrcAlpha:lr,blendDstAlpha:lr});le.forceSinglePass=!0,o.push(le);let N=new Dt(s,le);N.frustumCulled=!1,N.renderOrder=k,n.add(N)}}}function B(){t?.dispose(),r?.dispose(),s?.dispose();for(let W of o)W.dispose();t=n=s=r=a=null,o=[],l=c=0}function Z(W,k,le,N,be,Te,_e={}){if(h||!W?.isWebGLRenderer)return!1;let Ie=W.getContext?.();if(typeof Ie?.texImage2D!="function")return!1;let Ve=F_(be,Te,_e),Xe=[!!_e.mobile,_e.quality??"auto",_e.requestQuality??_e.quality??"auto",Ve.size,Ve.grid].join(":");if(Xe!==m&&(m=Xe,b=Ve.size,p=Ve,u=!1,w=!1,T=null,P=[]),u)return!1;let Le=W.getRenderTarget?.()??null;for(let X=0;X<2;X++){let oe=p,ge=oe.size,Ce=!1,Re=[],V=!1;try{if(Ce=ge!==l||!t,Ce){y++;let he=O(Ie);if(he.length&&(P.push(...he),console.warn("Water caustic atlas: pre-existing WebGL errors before allocation:",he)),S(Ie,he))throw V=!0,new Error("WebGL context lost")}if(D(oe.grid),Ce&&(t?.dispose(),t=new ti(ge,ge,{type:Fn,depthBuffer:!1,stencilBuffer:!1,minFilter:gi,magFilter:$t,generateMipmaps:!0}),t.texture.name="Water \u2022 refracted sunlight density, two depth slices",l=ge,d=-1/0),k-d<oe.interval&&Math.abs(le-f)<1e-4&&g.distanceToSquared(N)<1e-8)return!!t;r.needsUpdate=!0,g.copy(N);for(let he of o)he.uniforms.uTime.value=k,he.uniforms.uWind.value=le,he.uniforms.uAtlasPixelArea.value=(I.y-I.x)/l*((I.w-I.z)/l);if(W.setRenderTarget(t),Ce&&Ie.checkFramebufferStatus&&Ie.checkFramebufferStatus(Ie.FRAMEBUFFER)!==Ie.FRAMEBUFFER_COMPLETE)throw Re=O(Ie),new Error("caustic atlas framebuffer incomplete");if(W.render(n,a),Ce&&(Re=O(Ie),Re.length||S(Ie,Re)))throw new Error("caustic atlas GPU submission failed");return d=k,f=le,x++,!0}catch(he){if(R++,V=V||S(Ie,Re),T={size:ge,reason:String(he?.message??he),glErrors:Re,contextLost:V},console.warn("Water caustic atlas: compatibility fallback",T),t&&W.getRenderTarget?.()===t)try{W.setRenderTarget(Le)}catch{V=!0}if(B(),V||w)return u=!0,!1;w=!0,p=Np}}return u=!0,!1}return{render:Z,get texture(){return t?.texture??null},get info(){return{size:l,grid:c,renders:x,ready:!!t&&!u&&!h,triangles:s?s.index.count/3*2:0,planes:Al,textureBytes:Math.ceil(l*l*4*4/3)+(r?i.byteLength:0),geometryBytes:s?s.attributes.position.array.byteLength+s.attributes.bedY.array.byteLength+s.index.array.byteLength:0,failed:u,requestedSize:b,downscaled:!!t&&l<b,allocationAttempts:y,allocationFailures:R,lastFailure:T?{...T,glErrors:[...T.glErrors]}:null,preexistingErrors:[...P]}},dispose(){h||(h=!0,B())}}}var ns=Gt,br=ns*ns,vu=.2,yu=(i,e,t)=>Math.min(t,Math.max(e,i)),po=(i,e,t)=>{let n=yu((t-i)/(e-i),0,1);return n*n*(3-2*n)},Up=.48,Op=.38;function Bp(i,e=!0){if(i.length!==br)throw new RangeError("offshore foam requires the shared world lattice");let t=new Float32Array(br),n=new Float32Array(br),s=new Float32Array(br),r=new Float32Array(br),a=new Float32Array(br),o=[];for(let h=0;h<ns;h++)for(let d=0;d<ns;d++){let f=h*ns+d,g=Math.min(d,h,ns-1-d,ns-1-h)*vu,x=e?po(1,1.75,0-i[f])*po(.2,.65,g):0;t[f]=x,x>0&&o.push(f)}let l=Uint16Array.from(o),c=0;function u(h,d,f,g,x,m){if(!e)return n;let p=Number.isFinite(m)?yu(m,0,.12):0,b=Number.isFinite(x)?yu(x,0,1):.55,w=po(.16,.57,b),y=.23+.2*Math.max(0,b-.55),R=(.22+.22*b)*p/vu,T=-.04*p/vu,P=Math.floor(R),O=Math.floor(T),S=R-P,v=T-O,I=Math.exp(-p/Up);for(let D=0;D<l.length;D++){let B=l[D],Z=B*4;if(g[B]<.025){s[B]=n[B]=a[B]=0;continue}let W=0,k=h[B]+.32*(d[B]-h[B]);if(k>.042&&w>0){let Te=f[Z],_e=f[Z+3],Ie=.5*(f[Z+1]+f[Z+2]),Ve=Te-_e,Xe=Math.max(0,.5*(Math.sqrt(Ve*Ve+4*Ie*Ie)-Te-_e)),Le=Math.sqrt(k*Xe);Le>y&&(W=.72*t[B]*w*po(.042,.105,k)*po(y,y+.11,Le))}let le=B+O*ns+P,N=((1-S)*r[le]+S*r[le+1])*(1-v)+((1-S)*r[le+ns]+S*r[le+ns+1])*v,be=Math.max(Op*W,I*N)*t[B];s[B]=W,a[B]=be,n[B]=Math.max(W,be)}return[r,a]=[a,r],c++,n}return{coverage:n,fresh:s,weight:t,update:u,get residual(){return r},get info(){return{activeCells:l.length,totalUpdates:c,capacity:br,stateBytes:n.byteLength+s.byteLength+t.byteLength+r.byteLength+a.byteLength+l.byteLength,decaySeconds:Up,trailGain:Op}}}}var _t=Gt,Jn=Gt,ks=_t*Jn,jn=.2,rw=1/70;var aw=Math.max(.035,0- -8.5+.1),k_=.075,ow=Object.freeze({x0:-14,x1:14,z0:-14,z1:14,nx:_t,nz:Jn,cell:jn,seaY:0,baseY:-8.5}),Ss=(i,e,t)=>Math.max(e,Math.min(t,i)),Rl=i=>Ss(i,0,1),_u=(i,e,t)=>i+(e-i)*t;function zp(i,e,t){let n=Ss((e- -14)/jn,0,_t-1),s=Ss((t- -14)/jn,0,Jn-1),r=Math.min(_t-2,Math.floor(n)),a=Math.min(Jn-2,Math.floor(s)),o=a*_t+r,l=n-r,c=s-a;return _u(_u(i[o],i[o+1],l),_u(i[o+_t],i[o+_t+1],l),c)}var H_=()=>new Float32Array(ks);function V_(i,e,t,n,s=k_){let r={x:0,y:0,width:t,height:n};if(!i?.matrixWorldInverse||!i?.projectionMatrix||!e||![e.minX,e.maxX,e.minY,e.maxY,e.minZ,e.maxZ].every(Number.isFinite))return r;let a=new ht().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o=1/0,l=1/0,c=-1/0,u=-1/0;for(let x of[e.minX,e.maxX])for(let m of[e.minY,e.maxY])for(let p of[e.minZ,e.maxZ]){let b=new xt(x,m,p,1).applyMatrix4(a);if(!(b.w>0)||b.z<-b.w)return r;let w=b.x/b.w*.5+.5,y=b.y/b.w*.5+.5;o=Math.min(w,o),c=Math.max(w,c),l=Math.min(y,l),u=Math.max(y,u)}let h=Ss(Math.floor((o-s)*t)-2,0,t),d=Ss(Math.ceil((c+s)*t)+2,0,t),f=Ss(Math.floor((l-s)*n)-2,0,n),g=Ss(Math.ceil((u+s)*n)+2,0,n);return d<=h||g<=f?r:{x:h,y:f,width:d-h,height:g-f}}function G_(i,e){return Ap(i,e)}var W_=`
float hash21(vec2 p){ p=fract(p*vec2(.1031,.11369));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+1.),f.x),f.y);}
`,kp=`
uniform float uTime,uWind,uRefract,uDepthReady,uProjectionReady,uSeaLevel,uBaseY;
uniform vec4 uBounds;
uniform vec2 uCapturePixels;
uniform sampler2D uScene,uDepth,uCausticMap;
uniform vec4 uCausticBounds;uniform float uCausticReady,uCausticTexel,uCausticRayStep;
uniform vec2 uCausticPlanes;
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
vec3 oceanSky(vec3 r,float day,float variance){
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
  // Convolve directional sky light approximately with the rejected
  // slope variance. Broaden and normalize the patch energy, not a fake
  // dark wave mask; the reflected ray still uses the shared physical slopes.
  float spread=1.+36.*variance;
  float lightPatches=max(.93*pow(max(0.,dot(r,vec3(-.547,.748,.376))),23./spread),
      .72*pow(max(0.,dot(r,vec3(.634,.752,-.182))),20./spread));
  lightPatches=max(lightPatches,.68*pow(max(0.,dot(r,vec3(-.132,.938,-.320))),30./spread))/spread;
  vec3 cloudRadiance=mix(vec3(.91,.72,.64),vec3(1.85,2.10,2.30),day);
  sky+=cloudRadiance*lightPatches*uSkyPower*(1.-uNight)*smoothstep(.04,.46,r.y);
  return sky;
}
vec3 submergedHit(vec2 uv,out float z){
  z=texture2D(uDepth,uv).r;
  vec4 hit=uClipToWorld*vec4(uv*2.-1.,z*2.-1.,1.);
  return hit.xyz/max(hit.w,1e-7);
}
// Modulate the native captured *receiver* radiance before attenuation.
 // Rays through the top and artificial cut share the same world-space
 // refracted sunlight texture, so the network never lies on the surface.
 vec3 causticReceiverColor(vec4 receiver,vec3 base,vec3 entry){
  if(uCausticReady<.5||uDepthReady<.5||uNight>.5||uSunPower<.05)return base;
  float z=receiver.w;vec3 hit=receiver.xyz;
  float dep=uSeaLevel-hit.y;
  if(z>=.999999||dep<.045||dep>3.1||hit.y>entry.y+.05||
     any(lessThan(hit.xz,vec2(uBounds.x,uBounds.z)))||any(greaterThan(hit.xz,vec2(uBounds.y,uBounds.w))))return base;
  vec3 flatRay=refract(-normalize(uSun),vec3(0.,1.,0.),1./1.333);
  vec2 q=hit.xz-flatRay.xz*dep/max(.20,-flatRay.y);
  vec2 auv=(q-vec2(uCausticBounds.x,uCausticBounds.z))/vec2(uCausticBounds.y-uCausticBounds.x,uCausticBounds.w-uCausticBounds.z);
  if(any(lessThan(auv,vec2(.004)))||any(greaterThan(auv,vec2(.996))))return base;
  // Small tent filter in light-map texel units integrates rasterized
  // fold footprints without blurring the underlying native fish image.
  vec2 texel=vec2(uCausticTexel*.96,0.);
  vec2 lightDensity=(texture2D(uCausticMap,auv).rg*.46+
    (texture2D(uCausticMap,auv+texel).rg+texture2D(uCausticMap,auv-texel).rg+
     texture2D(uCausticMap,auv+texel.yx).rg+texture2D(uCausticMap,auv-texel.yx).rg)*.135)/.125;
  // The zero-depth reference is uniform unit flux: there is no distance
  // for a ray bundle to converge. Interpolate signed density BEFORE the
  // response; mixing only positive peaks used to preserve overlapping nets.
  float shallowWeight=clamp(dep/uCausticPlanes.x,0.,1.);
  float depthWeight=clamp((dep-uCausticPlanes.x)/(uCausticPlanes.y-uCausticPlanes.x),0.,1.);
  float flux=mix(mix(1.,lightDensity.r,shallowWeight),lightDensity.g,depthWeight);
  float direct=smoothstep(.20,.73,uSun.y)*min(1.,uSunPower/2.35);
  float depthFade=smoothstep(.045,.15,dep)*exp(-.53*dep)*(1.-smoothstep(1.65,3.1,dep));
  // A continuous nonlinear exposure response: low-density streaks do not
  // all turn white at density 1.94, while narrow ray concentrations above
  // that value retain distinct, brighter peaks rather than a flat ceiling.
  float focus=max(0.,flux-1.);
  float focus2=focus*focus;
  float gain=(1.30*focus2/(.89+focus2))*depthFade*direct;
  float dim=.18*clamp(1.-flux,0.,1.)*depthFade*direct;
  // Preserve albedo/shadow structure; this is single-scatter incident
  // illumination on the captured surface, NOT an emissive white overlay.
  return base*(1.-dim+gain*uSunColor);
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

// One texel-safe edge convention shared by all native capture reads.
vec2 captureMargin(){return min(vec2(.002),.5/max(uCapturePixels,vec2(1.)));}
vec2 clampCaptureUV(vec2 uv){
  vec2 m=captureMargin();return clamp(uv,m,1.-m);
}
// Avoid pinning a row/column of displaced samples to the last capture texel.
// The taper width exceeds 2.7 times the proposed displacement; for a fixed
// shift smoothstep's largest gradient leaves a positive mapping derivative
// (>0.44) rather than collapsing all edge pixels onto one source location.
float captureEdgeFit(vec2 origin,vec2 shift){
  vec2 m=captureMargin(),d=mix(origin-m,1.-m-origin,step(vec2(0.),shift));
  vec2 width=2.7*abs(shift)+m;
  vec2 fit=smoothstep(vec2(0.),width,max(vec2(0.),d));
  return min(fit.x,fit.y);
}
// Continuous refracted-plane mapping, then measure actual hit depth.
// A naive discrete screen-space intersection search chooses different
// foreground/background depths on each adjacent fish pixel, breaking small
// silhouettes into ghosts. Instead use the physically bent ray against
// the continuous bathymetry reference plane for UVs, and sample the actual
// hit only for absorption. This preserves native fish/reef geometry.
// It is a stable screen-space approximation, not full hidden-scene tracing.
vec2 refractedLookup(vec3 P,vec3 T,vec2 origin,float bedDepth,out float path,out float hydDepth,out vec3 mediumRay,out vec4 receiver){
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
  // When the camera looks almost horizontally, resolved crests self-occlude
  // and the top's displaced screen map repeatedly samples single fish that
  // are already visible through the cut. Full hidden-scene ray tracing
  // isn't available in a single camera capture. Make the top and cut agree
  // through the shallowest oblique views, then C1 ease to full refraction
  // from about 21 to 34 degrees above the horizon. Actual
  // wave geometry, local Fresnel/specular reflection and volume extinction
  // remain live. Keep the same range in life.js bendPickRay (screen picking).
  seam*=smoothstep(.36,.56,abs(V.y));
  shift*=limit*seam;
  // A hard min fit tied every overflowing sample to the last valid
  // texel and stretched fish/grass into vertical streaks at viewport edges.
  // Return gradually toward the native straight view before the boundary.
  // Keep the physical cut continuity and interior refraction untouched.
  float fit=captureEdgeFit(origin,shift);
  shift*=fit;
  vec2 uv=clampCaptureUV(origin+shift);
  float z;vec3 hit=submergedHit(uv,z);
  float actualBend=1.;
  // Only above-water occluders warrant a retry; internal depth boundaries
  // never change the mapping, so fish fins remain one coherent silhouette.
  if(z>=.999999||hit.y>P.y+.045){
    uv=clampCaptureUV(origin+shift*.38);actualBend=.38;
    hit=submergedHit(uv,z);
    if(z>=.999999||hit.y>P.y+.045){uv=origin;actualBend=0.;hit=submergedHit(uv,z);}
  }
  // Retain the exact native depth hit already reconstructed for
  // absorption; caustics reuse it without a second depth lookup.
  receiver=vec4(hit,z);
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
      vec2 tap=clampCaptureUV((base+a+.5)/uCapturePixels);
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
vec3 reflectedEnvironment(vec3 p,vec3 r,vec3 v,float day,float variance){
  vec3 sky=oceanSky(r,day,variance);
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
`,X_=`
attribute float floorY;attribute vec4 swell,curvature;attribute float offshoreFoam;
uniform float uSeaLevel;
varying vec3 vP,vCrestCurvature;varying vec4 vS;varying float vFloor,vOffshoreFoam;varying vec4 vClip;
void main(){
  vS=swell;vFloor=floorY;vOffshoreFoam=offshoreFoam;
  vCrestCurvature=vec3(curvature.x,.5*(curvature.y+curvature.z),curvature.w);
  vP=vec3(position.x,uSeaLevel+swell.x,position.z);
  vClip=projectionMatrix*modelViewMatrix*vec4(vP,1);gl_Position=vClip;
}`,q_=`
uniform float uDuskReflectionExperiment;
varying vec3 vP,vCrestCurvature;varying vec4 vS;varying float vFloor,vOffshoreFoam;varying vec4 vClip;
${W_}
${El}
${kp}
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
  // Resolved physical slopes lead; the remaining micro-normal is the
  // SAME travelling optical wave band used by the two sunlight atlas passes.
  // Evaluate at a conservative pixel/ray-lattice footprint, filtering the
  // finest frequencies before they can alias in either consumer.
  // Use the same physical optical normal amplitudes as the ray projector.
  // Only the actual ray-lattice/pixel directional sampling footprint can
  // remove wavelengths that the visible surface cannot resolve.
  // The geometric mesh spacing is 0.2 m. Average wavelengths unresolved
  // by the display surface/pixel footprint, retaining their slope variance
  // in the reflected microfacet lobe rather than an arbitrary scalar slope.
  vec3 optical,visualOptical;
  vec3 V=eyeRay(vP);
  vec2 pixelDx=dFdx(p),pixelDy=dFdy(p);
  float reflectionDetail=smoothstep(.61,.77,uSun.y)*smoothstep(.36,.64,abs(V.y))*(1.-uNight)*
    (1.-smoothstep(.045,.10,max(length(pixelDx),length(pixelDy))));

  float duskDetail=smoothstep(.28,.43,uSun.y)*(1.-smoothstep(.54,.61,uSun.y))*
    (1.-uNight)*smoothstep(.28,.53,abs(V.y))*
    (1.-smoothstep(.065,.14,max(length(pixelDx),length(pixelDy))));
  // Night has no sunlight atlas. Preserve the approved v0.5.1 moonlit
  // environment and refraction normal; only the moon microfacet below
  // receives separate screen-resolved specular detail.
  if(uNight>.5){
    float footprint=max(uCausticRayStep,max(length(pixelDx),length(pixelDy)));
    optical=vec3(.34*v051NightOpticalSlope(p,t,d,uWind,footprint),0.);visualOptical=optical;
  }else if(reflectionDetail>0.){
    splitOptical(p,t,d,uWind,max(.20,uCausticRayStep),pixelDx,pixelDy,optical,visualOptical);
    visualOptical=mix(optical,visualOptical,reflectionDetail);
  }else{
    optical=sharedOpticalField(p,t,d,uWind,max(.20,uCausticRayStep),pixelDx,pixelDy);visualOptical=optical;
  }
  vec2 micros=optical.xy;
  float opticalVariance=visualOptical.z;
  vec2 slope=vS.yz+visualOptical.xy;
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
  vec3 R=reflect(-V,n);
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
  vec2 rawUV=vClip.xy/vClip.w*.5+.5,uv=clampCaptureUV(rawUV);
  float hydDepth=d,path=d/max(.28,-T.y);
  vec2 refrUV=uv;vec3 mediumRay=T;vec4 receiver=vec4(0.,0.,0.,1.);
  if(uDepthReady>.5&&uProjectionReady>.5){
    refrUV=refractedLookup(vP,T,uv,d,path,hydDepth,mediumRay,receiver);
  }else if(uProjectionReady>.5){
    vec4 q=projectWorld(vP+T*path);
    vec2 extra=clamp(q.xy/max(q.w,.001)*.5+.5-uv,vec2(-.075),vec2(.075))*smoothstep(.36,.56,abs(V.y));
    refrUV=clampCaptureUV(uv+extra*captureEdgeFit(uv,extra));
  }else{
    // Standalone diagnostic / unsupported depth and projection fallback.
    vec3 flatT=refract(-V,vec3(0,1,0),1./1.333);
    vec2 offset=(viewMatrix*vec4((T-flatT)*min(path,1.8),0)).xy*.07;
    offset=clamp(offset,vec2(-.013),vec2(.013))*smoothstep(.36,.56,abs(V.y));
    refrUV=clampCaptureUV(uv+offset*captureEdgeFit(uv,offset));
  }
  vec4 bg=texture2D(uScene,refrUV);
  vec3 trans;
  float mediumLength=hydDepth/max(.045,-mediumRay.y);
  vec3 litReceiver=causticReceiverColor(receiver,bg.rgb,vP);
  vec3 refr=mediumColor(litReceiver,path,hydDepth,daylight,vP,mediumRay,mediumLength,trans);
  vec3 sky=reflectedEnvironment(vP,R,V,daylight,opticalVariance);
  // GGX-shaped sunlight integrates a distribution of real moving slopes.
  // Roughness adapts to the pixel's slope variance; soft peak compression
  // preserves small bright glints without an all-white mirror strip.
  // Orthographic diorama optics: keep the true constant camera ray for
  // Fresnel/transmission, but use a finite observer for the sun-disk
  // highlight footprint. Otherwise a directional sunset aligned with an
  // orthographic camera puts the *whole* 28 m plane into the mirror lobe.
  // Local light paths appear in space rather than a uniform orange film.
  vec3 solarV=isOrthographic?normalize(cameraPosition-vP):V;
  vec3 halfV=normalize(uSun+solarV);
  // Reflected sky and Fresnel already use the screen-resolved shared
  // physical waves. The much smaller local microstructure is necessary
  // only where a solar microfacet can actually produce a visible peak.
  // Use smooth angular support to avoid visible switching boundaries.
  float align=clamp(dot(n,halfV),0.,1.);
  float solarDetail=reflectionDetail*smoothstep(.965,.991,align);
  vec3 sunN=n;float solarVariance=opticalVariance;
  if(solarDetail>0.){
    vec3 local=localMicroOptical(p,t,pixelDx,pixelDy,d,uWind);
    sunN=normalize(vec3(-slope.x-local.x*solarDetail,1.,-slope.y-local.y*solarDetail));
    solarVariance+=local.z*solarDetail*solarDetail;
  }

  // Optional daylight-like local sparkle experiment. Keep the approved
  // softer dusk reflection as the default; the independent toggle only
  // reaches the actual dusk solar peak, never the sky or underwater rays.
  float duskExperimentDetail=uDuskReflectionExperiment>.5?duskDetail:0.;
  float duskSolarDetail=0.860*duskDetail*smoothstep(.951,.990,align);
  if(duskExperimentDetail>0.){
    float fineDuskSolarDetail=.90*duskExperimentDetail*smoothstep(.965,.991,align);
    if(fineDuskSolarDetail>0.){
      vec3 local=localMicroOptical(p,t,pixelDx,pixelDy,d,uWind);
      sunN=normalize(vec3(-slope.x-local.x*fineDuskSolarDetail,1.,-slope.y-local.y*fineDuskSolarDetail));
      solarVariance+=local.z*fineDuskSolarDetail*fineDuskSolarDetail;
    }
  }else if(duskSolarDetail>0.){
    vec3 local=duskMicroOptical(p,t,pixelDx,pixelDy,d,uWind);
    sunN=normalize(vec3(-slope.x-local.x*duskSolarDetail,1.,-slope.y-local.y*duskSolarDetail));
    solarVariance+=local.z*duskSolarDetail*duskSolarDetail;
  }

  float moonDetail=0.;
  if(uNight>.5){
    moonDetail=smoothstep(.24,.53,abs(V.y))*
      (1.-smoothstep(.055,.13,max(length(pixelDx),length(pixelDy))))*
      smoothstep(.953,.991,align);
    if(moonDetail>0.){
      vec3 local=moonMicroOptical(p,t,pixelDx,pixelDy,d,uWind);
      float moonWeight=0.950*moonDetail;
      sunN=normalize(vec3(-slope.x-local.x*moonWeight,1.,-slope.y-local.y*moonWeight));
      solarVariance+=local.z*moonWeight*moonWeight;
    }
  }
  float nh=clamp(dot(sunN,halfV),0.,1.);
  float nl=max(.002,dot(sunN,uSun)),sunNV=clamp(dot(sunN,solarV),.025,1.);
  float aBase=mix(.055+.068*uWind,.040+.052*uWind,reflectionDetail);
  aBase=mix(aBase,aBase*0.900,duskDetail);
  if(duskExperimentDetail>0.)aBase=mix(aBase,.040+.052*uWind,.85*duskExperimentDetail);
  if(uNight>.5)aBase=mix(aBase,aBase*0.860,moonDetail);
  float alpha=sqrt(aBase*aBase+2.*solarVariance)+min(.085,.46*length(fwidth(sunN)));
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
  float diskScale=mix(.34,.235,reflectionDetail);
  diskScale=mix(diskScale,0.300,duskDetail);
  if(duskExperimentDetail>0.)diskScale=mix(diskScale,.245,duskExperimentDetail);
  if(uNight>.5)diskScale=mix(diskScale,0.270,moonDetail);
  float disk=exp(-(1.-nh*nh)/max(.00018,diskScale*a2));
  float occupancy=smoothstep(.31,.78,noise2(pr*3.2+vec2(-.17*t,.11*t)));
  float glint=(.038*sun/(.038+sun)+min(.24,.106*uSunPower)*sunAtmosphere*disk*mix(.16,1.,occupancy)*mix(1.,1.12,reflectionDetail)*mix(1.,1.040,duskDetail))*mix(1.,.44,uNight)*mix(.22,1.,edgeOptics);

  // Compensate only the resolved dusk disk peak after narrowing; do not
  // brighten the broad reflective tail or change warm scene light power.
  if(duskExperimentDetail>0.)glint+=min(.24,.106*uSunPower)*sunAtmosphere*disk*
      mix(.16,1.,occupancy)*mix(1.,1.040,duskDetail)*.08*duskExperimentDetail*mix(.22,1.,edgeOptics);
  // The night keeps the old broad moonlit sheen. Emphasize only the small
  // silver disk reflections, not global ambient light or the ocean floor.
  // Actual preset radiance/color/direction remain unchanged.
  if(uNight>.5){
    float moonDisk=min(.050,0.132*uSunPower)*sunAtmosphere*disk*mix(.16,1.,occupancy);
    glint=(.44*.038*sun/(.038+sun)+0.880*moonDisk)*mix(.22,1.,edgeOptics);
  }
  // Real bright directional lobe, not a Fresnel bias or surface color mask.
  vec3 fallback=mix(vec3(.014,.105,.17),vec3(.012,.026,.044),uNight)*(1.-trans)+sky*.025;
  float has=uRefract*step(.4,bg.a);
  vec3 color=(1.-fres)*mix(fallback,refr,has)+sky*fres+uSunColor*glint;
  // Advected foam remains tied to the actual shallow-water state. Narrow
  // patches separated by gaps, rather than a cloudy white strip glued to land.
  vec2 shear=vec2(p.x*.88+p.y*.23,p.y*.76-p.x*.12)+.22*vec2(noise2(p*1.2+7.1)-.5,noise2(p*1.3-4.2)-.5);
  float blobs=.57*noise2(shear*1.95+vec2(.13*t,.012*t))+.29*noise2(shear*4.5-vec2(.22*t,.07*t))+.14*noise2(shear*10.2+.19*t);
  float froth=clamp(vS.w,0.,1.);
  float offshore=clamp(vOffshoreFoam,0.,.72);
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
  // Project the resolved smooth wave gradient onto the strongest
  // negative curvature axis. Near a true ridge, -gradient/kappa is the
  // signed distance to its local crest. The old saturated 0.2m vertex
  // foam mask is now ONLY an event envelope, not a polygon footprint.
  // Curvature and slope use the pre-existing interpolated wave fields.
  vec2 dpX=dFdx(p),dpY=dFdy(p);
  // Evaluate derivatives before the sparse conditional (derivatives inside
  // non-uniform GPU lanes are undefined).
  vec2 fineQ=(shear+.11*vec2(blobs-.5,streaks-.5))*vec2(19.1,12.6)+vec2(.58*t,-.19*t);
  float fineAA=rippleAA(fineQ);
  if(offshore>.035){
    float xx=vCrestCurvature.x,xz=vCrestCurvature.y,zz=vCrestCurvature.z;
    float delta=length(vec2(xx-zz,2.*xz)),kappa=.5*(delta-xx-zz);
    // Tangent orientation from the wave Hessian, not grid axes or screen
    // coordinates. Keep a stable sign for a short, weaker seaward wake.
    float a=.5*atan(2.*xz,xx-zz+1e-7);
    vec2 across=vec2(-sin(a),cos(a));across*=across.x<0.?-1.:1.;
    float dist=-dot(vS.yz,across)/max(.12,kappa);
    // Slight irregular displacement and unequal segment opacity; the
    // event still moves with the full real wave's interacting crests.
    float fine=mix(.5,noise2(fineQ),fineAA);
    float warp=(blobs-.48)*.075+(streaks-.5)*.035+(fine-.5)*.028;
    dist+=warp;
    float envelope=smoothstep(.045,.33,offshore)*(.32+.68*offshore/.72);
    float ridgeTrust=smoothstep(.09,.28,kappa)*smoothstep(.045,.24,delta);
    // Unequal-width segments and threads; fine noise is footprint-filtered
    // back to its integrated mean as the camera pulls out.
    float segment=smoothstep(.24,.69,.52*blobs+.48*streaks);
    float ragged=smoothstep(.18,.76,.54*segment+.46*fine);
    float width=mix(.025,.054,envelope)*(.59+.66*ragged);
    // Analytic Gaussian convolved approximately with the projected pixel
    // footprint. At phone/zoom-out scale it gets wider and weaker, not
    // a clipped hard line or a pixel-sized opaque tile.
    float pixel=.30*(abs(dot(dpX,across))+abs(dot(dpY,across)));
    float sigma=sqrt(width*width+pixel*pixel);
    float core=exp(-.5*dist*dist/(sigma*sigma))*width/sigma;
    // Thin active white filament, with a much fainter wider wet edge.
    // This gives a readable ridge at desktop zoom rather than a blurry
    // paint-brush stroke. Both conserve projected coverage when unresolved.
    float threadWidth=mix(.013,.025,envelope)*(.62+.74*ragged);
    float threadSigma=sqrt(threadWidth*threadWidth+pixel*pixel);
    float thread=exp(-.5*dist*dist/(threadSigma*threadSigma))*threadWidth/threadSigma;
    float tailDist=dist-.10-.04*(streaks-.5);
    float tailWidth=.039+.021*fine;
    float tailW=sqrt(tailWidth*tailWidth+pixel*pixel);
    float tail=exp(-.5*tailDist*tailDist/(tailW*tailW))*tailWidth/tailW;
    // Continuous, unequal strands of crest foam; the bright filament
    // breaks into wet-white fragments rather than a neat painted curve.
    // All event motion still belongs to the actual advected wave envelope.
    float fracture=smoothstep(.29,.77,.56*segment+.28*streaks+.16*fine);
    float activeFilament=.04+.96*smoothstep(.24,.76,.52*ragged+.48*fracture);
    float capFoam=envelope*ridgeTrust*(core*.13*(.18+.82*ragged)+
      thread*(.055+.585*activeFilament)+tail*.085*ragged);
    // The existing finite residual-foam field supplies a few faint,
    // nonperiodic flecks away from the coherent core as it drifts and fades.
    // No blanket white region, additional animation clock, or painted grid.
    float residueGate=smoothstep(.09,.32,offshore)*(1.-smoothstep(.06,.32,core*ridgeTrust));
    float residueFleck=smoothstep(.60,.82,.76*fine+.24*streaks);
    float residueFoam=.085*residueGate*residueFleck*fineAA;
    foam=max(foam,min(.64,capFoam+residueFoam));
  }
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
}`,Y_=`
attribute float floorY;attribute float upper;attribute float topY;
attribute vec2 outward;
varying float vD,vBed,vLight;varying vec3 vPos;varying vec3 vN;varying vec4 vSideClip;
void main(){
  float y=mix(floorY,topY,upper);vPos=vec3(position.x,y,position.z);vD=topY-y;vBed=floorY;vLight=upper;
  vN=vec3(outward.x,0,outward.y);
  vSideClip=projectionMatrix*modelViewMatrix*vec4(vPos,1.);gl_Position=vSideClip;
}`,Z_=`
varying float vD,vBed,vLight;varying vec3 vPos,vN;varying vec4 vSideClip;
${kp}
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
  vec2 uv=clampCaptureUV(vSideClip.xy/vSideClip.w*.5+.5);
  vec3 V=eyeRay(vPos),ray=-V;
  float exitDist=nightVolumeExit(vPos,ray);
  // A ray seeing no opaque bed/reef exits the bounded water volume. The
  // path is the same in all lighting modes, not a side-only tint/opacity.
  float path=exitDist,hydDepth=max(0.,uSeaLevel-(vPos+ray*path).y);
  vec4 receiver=vec4(0.,0.,0.,1.);
  if(uDepthReady>.5){
    float z;vec3 hit=submergedHit(uv,z);receiver=vec4(hit,z);
    if(z<.999999){
      float toHit=max(0.,dot(hit-vPos,ray));
      path=min(exitDist,toHit);
      hydDepth=max(0.,uSeaLevel-(vPos+ray*path).y);
    }
  }
  vec4 bg=texture2D(uScene,uv);
  float day=smoothstep(.36,.74,uSun.y);
  vec3 trans;vec3 litReceiver=causticReceiverColor(receiver,bg.rgb,vPos);
  vec3 thru=mediumColor(litReceiver,path,hydDepth,day,vPos,ray,path,trans);
  vec3 sky=oceanSky(reflect(-V,vec3(0,1,0)),day,0.);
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
}`,K_=`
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
}`,j_=`
varying float vFocus,vBed;
uniform float uTime,uSeaLevel,uSunPower,uNight;
uniform vec3 uSunColor,uSun;
void main(){
  float dep=uSeaLevel-vBed;if(dep<.055)discard;
  // Focus follows real swell slopes and is continuous across triangle
  // edges. A low-frequency transmission fade suppresses deep caustics.
  float depthFade=smoothstep(.06,.24,dep)*exp(-.80*dep);
  float gain=vFocus*depthFade*clamp(uSun.y/.65,.0,1.)*min(1.,uSunPower/2.35)*(1.-uNight);
  gl_FragColor=vec4(uSunColor*.83,gain);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function J_(i,e=0){if(!i?.clone||!i.getWorldPosition||!i.getWorldDirection)return null;i.updateMatrixWorld(!0);let t=i.clone(),n=i.getWorldPosition(new U),s=i.getWorldDirection(new U),r=new U(0,1,0).transformDirection(i.matrixWorld);n.y=2*e-n.y,s.y*=-1,r.y*=-1,t.position.copy(n),t.up.copy(r),t.lookAt(n.clone().add(s)),t.updateMatrixWorld(!0),t.projectionMatrix.copy(i.projectionMatrix);let a=new Vn(new U(0,1,0),-e+.006);a.applyMatrix4(t.matrixWorldInverse);let o=new xt(a.normal.x,a.normal.y,a.normal.z,a.constant),l=new ht().copy(t.projectionMatrix).invert(),c=new xt(Math.sign(o.x)||1,Math.sign(o.y)||1,1,1).applyMatrix4(l),u=o.dot(c);if(!(u>1e-7))return null;o.multiplyScalar(2/u);let h=t.projectionMatrix.elements;return h[2]=o.x-h[3],h[6]=o.y-h[7],h[10]=o.z-h[11],h[14]=o.w-h[15],t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t}function Hp(i,e,t,{dispersive:n=!0,initialWaveSpeedFactor:s=1,offshoreFoam:r=!0}={}){let a=G_(t),o=Lp(s),l=Pp(a.bed,n),c=H_(),u=Bp(a.bed,r&&n),h=(z,Q)=>0+zp(a.surface,z,Q)+zp(l.field,z,Q),d=100,f=!1,g=!0,x=1,m=null,p={minX:1/0,maxX:-1/0,minY:0,maxY:0,minZ:1/0,maxZ:-1/0},b=new on;b.name="Tide \u2022 simulated surface and water cutaway",i.add(b);let w=new Float32Array(3*ks),y=new Float32Array(4*ks),R=[],T=new Uint8Array(ks);for(let z=0;z<Jn;z++)for(let Q=0;Q<_t;Q++){let ne=z*_t+Q;w[ne*3]=-14+Q*jn,w[ne*3+1]=0,w[ne*3+2]=-14+z*jn,Q+1<_t&&z+1<Jn&&Math.min(a.bed[ne],a.bed[ne+1],a.bed[ne+_t],a.bed[ne+_t+1])-0<pu&&(R.push(ne,ne+_t,ne+1,ne+1,ne+_t,ne+_t+1),T[ne]=T[ne+1]=T[ne+_t]=T[ne+_t+1]=1,p.minX=Math.min(p.minX,-14+Q*jn),p.maxX=Math.max(p.maxX,-14+(Q+1)*jn),p.minZ=Math.min(p.minZ,-14+z*jn),p.maxZ=Math.max(p.maxZ,-14+(z+1)*jn))}let P=new Pt;P.setIndex(R),P.setAttribute("position",new yt(w,3)),P.setAttribute("floorY",new yt(a.bed,1));let O=new yt(y,4).setUsage(sn);P.setAttribute("swell",O);let S=new yt(u.coverage,1).setUsage(sn);P.setAttribute("offshoreFoam",S);let v=new Float32Array(4*ks),I=new Float32Array(2*ks);for(let z=0;z<Jn;z++)for(let Q=0;Q<_t;Q++){let ne=z*_t+Q,ae=Q?ne-1:ne,se=Q+1<_t?ne+1:ne,ye=z?ne-_t:ne,Ue=z+1<Jn?ne+_t:ne;I[ne*2]=(a.bed[se]-a.bed[ae])/((se-ae)*jn),I[ne*2+1]=(a.bed[Ue]-a.bed[ye])/((Ue-ye)/_t*jn)}P.setAttribute("bedSlope",new yt(I,2));let D=new yt(v,4).setUsage(sn);P.setAttribute("curvature",D);let B=new si(new Uint8Array([0,0,0,0]),1,1);B.needsUpdate=!0;let Z=Rp(t),W=Z.map(z=>new xt(...mu(z,0,a.wind))),k=Z.map(z=>new U(1/z.rx,1/z.ry,1/z.rz));function le(z){for(let Q=0;Q<Z.length;Q++)W[Q].set(...mu(Z[Q],z,a.wind))}let N={uTime:{value:0},uSeaLevel:{value:0},uBaseY:{value:-8.5},uBounds:{value:new xt(-14,14,-14,14)},uCausticBounds:{value:new xt(...xu)},uCausticRayStep:{value:.14},uCausticPlanes:{value:new tt(...Al)},uCausticReady:{value:0},uCausticTexel:{value:1},uCausticMap:{value:B},uCapturePixels:{value:new tt(1,1)},uWind:{value:a.wind},uRefract:{value:0},uReflectionReady:{value:0},uNight:{value:0},uDuskReflectionExperiment:{value:0},uSuspensionSites:{value:W},uSuspensionInvR:{value:k},uMirror:{value:B},uMirrorVP:{value:new ht},uSun:{value:new U(-.46,.79,.4).normalize()},uSunColor:{value:new Qe(16772557)},uSunPower:{value:2.35},uSkyPower:{value:1},uScene:{value:B},uDepthReady:{value:0},uProjectionReady:{value:0},uDepth:{value:B},uClipToWorld:{value:new ht},uViewToClip:{value:new ht}},be=new rn({vertexShader:X_,fragmentShader:q_,uniforms:N,transparent:!0,side:Gn,depthWrite:!0});be.forceSinglePass=!0;let Te=new Dt(P,be);Te.name="Ocean surface \xB7 variable-depth long waves",Te.renderOrder=5,Te.frustumCulled=!1,b.add(Te);let _e=new rn({vertexShader:K_,fragmentShader:j_,uniforms:N,transparent:!0,depthWrite:!1,blending:eo,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),Ie=new Dt(P,_e);Ie.name="Shallow sand \xB7 caustic light",Ie.renderOrder=1,Ie.frustumCulled=!1,i.add(Ie);let Ve=Fp(y,a.bed),Xe={mobile:!1,quality:"auto",requestQuality:"auto"},Le=!1,X=[],oe=[],ge=[],Ce=[],Re=[],V=[];function he(z,Q,ne){for(let ae=0;ae+1<z.length;ae++){let se=z[ae],ye=z[ae+1];if(Math.min(a.bed[se],a.bed[ye])-0>=pu)continue;let Ue=ge.length;for(let[Ge,st]of[[se,0],[ye,0],[se,1],[ye,1]])X.push(w[Ge*3],0,w[Ge*3+2]),oe.push(a.bed[Ge]),ge.push(st),Ce.push(Ge),V.push(Q,ne);Re.push(Ue,Ue+2,Ue+1,Ue+1,Ue+2,Ue+3)}}he(Array.from({length:_t},(z,Q)=>Q),0,-1),he(Array.from({length:Jn},(z,Q)=>Q*_t+_t-1),1,0),he(Array.from({length:_t},(z,Q)=>ks-1-Q),0,1),he(Array.from({length:Jn},(z,Q)=>(Jn-1-Q)*_t),-1,0);let E=new Pt;E.setIndex(Re),E.setAttribute("position",new Ct(X,3)),E.setAttribute("floorY",new Ct(oe,1)),E.setAttribute("upper",new Ct(ge,1)),E.setAttribute("outward",new Ct(V,2));let xe=new yt(new Float32Array(Ce.length),1).setUsage(sn);E.setAttribute("topY",xe);let Ae=new rn({vertexShader:Y_,fragmentShader:Z_,uniforms:N,transparent:!0,depthWrite:!0,side:Gn});Ae.forceSinglePass=!0;let J=new Dt(E,Ae);J.name="Cut edge \xB7 open water section",J.renderOrder=4,J.frustumCulled=!1,b.add(J);let Y=Dp(b,a,w,I,h,N),Ee=Y.points,ce=0;for(let z of oe)ce=Math.min(ce,z);function ze(z=a.time,Q=0){let ne=a.wetDepth,ae=a.foam,se=l.update(z,a.wind);for(let Ge=0;Ge<ks;Ge++)c[Ge]=a.surface[Ge]+se[Ge];let ye=c;p.minY=ce,p.maxY=0+.04;for(let Ge=0;Ge<Jn;Ge++)for(let st=0;st<_t;st++){let ft=Ge*_t+st,et=ft*4,Ft=ye[ft];y[et]=Ft,T[ft]&&(p.minY=Math.min(p.minY,0+Ft),p.maxY=Math.max(p.maxY,0+Ft+.04));let jt=st&&ne[ft-1]>.002?ye[ft-1]:Ft,kt=st+1<_t&&ne[ft+1]>.002?ye[ft+1]:Ft,Jt=Ge&&ne[ft-_t]>.002?ye[ft-_t]:Ft,xn=Ge+1<Jn&&ne[ft+_t]>.002?ye[ft+_t]:Ft;y[et+1]=(kt-jt)/(2*jn),y[et+2]=(xn-Jt)/(2*jn),y[et+3]=ae[ft]}O.needsUpdate=!0;let Ue=Rl((l.effectiveWind-.3)/.65);for(let Ge=0;Ge<Jn;Ge++)for(let st=0;st<_t;st++){let ft=Ge*_t+st,et=4*ft;if(!T[ft]||ne[ft]<.008){v[et]=v[et+1]=v[et+2]=v[et+3]=0;continue}let Ft=st&&ne[ft-1]>.008?et-4:et,jt=st+1<_t&&ne[ft+1]>.008?et+4:et,kt=Ge&&ne[ft-_t]>.008?et-4*_t:et,Jt=Ge+1<Jn&&ne[ft+_t]>.008?et+4*_t:et,xn=Ft===jt?0:4/((jt-Ft)*jn),dn=kt===Jt?0:4*_t/((Jt-kt)*jn);if(v[et]=(y[jt+1]-y[Ft+1])*xn,v[et+1]=(y[jt+2]-y[Ft+2])*xn,v[et+2]=(y[Jt+1]-y[kt+1])*dn,v[et+3]=(y[Jt+2]-y[kt+2])*dn,Ue>0&&se[ft]>.095&&-v[et]-v[et+3]>.26){let xi=l.weight[ft]*Rl((se[ft]-.095)/.075)*Rl((-v[et]-v[et+3]-.26)/.62)*Rl((Math.hypot(y[et+1],y[et+2])-.105)/.18)*Ue;y[et+3]=Math.max(y[et+3],.58*xi)}}D.needsUpdate=!0,u.update(se,c,v,ne,l.effectiveWind,Q),S.needsUpdate=!0;for(let Ge=0;Ge<Ce.length;Ge++)xe.array[Ge]=Math.max(a.bed[Ce[Ge]],0+ye[Ce[Ge]]);xe.needsUpdate=!0}ze();function ke(){if(!i?.children)return;let z=null,Q=null;for(let ne of i.children)ne.isDirectionalLight&&(!z||ne.intensity>z.intensity)&&(z=ne),ne.isHemisphereLight&&(Q=ne);z&&(N.uSunColor.value.copy(z.color),N.uSunPower.value=z.intensity),Q&&(N.uSkyPower.value=Ss(Q.intensity/1.55,.45,1.5))}ke();let Fe=null,A=0,M=0,q=!0,L=null,K="";function G(z,Q,ne){let ae=new ti(z,Q,{minFilter:$t,magFilter:$t,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,type:ne.hdr?Qi:Fn});return ne.depth&&(ae.depthTexture=new rr(z,Q,$i),ae.depthTexture.minFilter=ae.depthTexture.magFilter=cn,ae.depthTexture.name="Water \u2022 refracted opaque depth"),ae.texture.name="Water \u2022 refracted scene",ae}let pe=new Qe().setRGB(.014,.038,.056),re=new tt,ve=new ht,Se=new ht,de=null,ue=!1,Me=100,Pe=!1,me=null;function Be(z,Q,ne,ae){if(!Pe||ue||!z.getWorldDirection||!e?.getClearColor||!e?.setClearColor||!e?.getClearAlpha){N.uReflectionReady.value=0;return}let se=z.getWorldDirection(new U);if(Math.abs(se.y)>.74){N.uReflectionReady.value=0;return}if(Me<1/12&&!ae&&N.uReflectionReady.value)return;let ye=J_(z);if(!ye){N.uReflectionReady.value=0;return}let Ue=Math.min(.46,896/Math.max(1,Q,ne)),Ge=Math.max(4,Math.floor(Q*Ue)),st=Math.max(4,Math.floor(ne*Ue));if(!de||de.width!==Ge||de.height!==st){de?.dispose(),de=null;let kt=L?.hdr;for(let Jt of kt?[!0,!1]:[!1]){let xn=G(Ge,st,{hdr:Jt,depth:!1});try{e.setRenderTarget(xn);let dn=e.getContext?.();if(dn?.checkFramebufferStatus&&dn.checkFramebufferStatus(dn.FRAMEBUFFER)!==dn.FRAMEBUFFER_COMPLETE){e.setRenderTarget(Fe),xn.dispose();continue}de=xn;break}catch{e.setRenderTarget(Fe),xn.dispose()}}if(!de){ue=!0,N.uReflectionReady.value=0;return}de.texture.name="Water \u2022 planar coast reflection"}let ft=i.background,et=e.getClearColor(new Qe).clone(),Ft=e.getClearAlpha(),jt=Ie.visible;try{i.background=null,e.setClearColor(0,0),Ie.visible=!1,e.setRenderTarget(de),e.state?.buffers?.depth?.setMask?.(!0),e.render(i,ye),N.uMirror.value=de.texture,N.uMirrorVP.value.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),N.uReflectionReady.value=1,Me=0,me={width:Ge,height:st,updateHz:12}}catch{N.uReflectionReady.value=0,ue=!0}finally{Ie.visible=jt,i.background=ft,e.setClearColor(et,Ft)}}function F(z,Q=!1,ne=null){if(f||!e?.isWebGLRenderer||!z||!b.visible||e.getRenderTarget())return!1;z.updateMatrixWorld(),ke();let ae=!ve.equals(z.matrixWorld)||!Se.equals(z.projectionMatrix);e.getDrawingBufferSize(re);let se=e.capabilities?.maxTextureSize||1/0,ye=Math.min(x,se/Math.max(1,re.x,re.y)),Ue=Math.max(1,Math.floor(re.x*ye)),Ge=Math.max(1,Math.floor(re.y*ye)),st=Ue!==A||Ge!==M,ft=Ue+"x"+Ge;if(K===ft||!Q&&!q&&!g&&!st&&d<1/19&&!ae)return!1;let et=V_(z,p,Ue,Ge),Ft=i.background,jt=[],kt=e.getRenderTarget(),Jt=e.shadowMap.autoUpdate,xn=e.shadowMap.needsUpdate,dn=e.autoClear,xi=e.getScissorTest(),ei=e.getViewport(new xt),Hi=e.getScissor(new xt);function hi(Ln){Ln.scissor.set(et.x,et.y,et.width,et.height),Ln.scissorTest=et.width<Ue||et.height<Ge,e.setRenderTarget(Ln)}try{if(b.visible=!1,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1,e.autoClear=!0,N.uNight.value>.5){i.background=pe;for(let we of i.children||[])we.userData?.waterBackdrop&&we.visible&&(jt.push(we),we.visible=!1)}if(!Fe||st||Le&&!Fe.depthTexture){Le=!1,Fe&&(Fe.dispose(),Fe=null);let we=!!(e.extensions?.has("EXT_color_buffer_float")||e.extensions?.has("EXT_color_buffer_half_float")),_=new Set;for(let H of[L?.depth?L:null,{hdr:we,depth:!0},{hdr:!1,depth:!0},{hdr:!1,depth:!1}]){if(!H||_.has(String(H.hdr)+H.depth))continue;_.add(String(H.hdr)+H.depth);let te;try{te=G(Ue,Ge,H),hi(te);let ie=e.getContext?.();if(ie?.checkFramebufferStatus&&ie.checkFramebufferStatus(ie.FRAMEBUFFER)!==ie.FRAMEBUFFER_COMPLETE){e.setRenderTarget(kt),te.dispose();continue}Fe=te,L=H;break}catch{e.setRenderTarget(kt),te?.dispose()}}if(!Fe)return N.uScene.value=N.uDepth.value=B,N.uRefract.value=N.uDepthReady.value=N.uProjectionReady.value=N.uReflectionReady.value=0,N.uCausticReady.value=0,N.uCausticMap.value=B,N.uCausticTexel.value=1,Ie.visible=N.uNight.value<.5,K=ft,m={width:Ue,height:Ge,scale:ye,scissor:et,available:!1,reason:"framebuffer-incomplete",depthTexture:!1,estimatedMiB:0,causticMode:N.uNight.value>.5?"off":"legacy"},!1;A=Ue,M=Ge,K=""}else Le=!1,hi(Fe);let Ln=N.uNight.value<.5,zn=Ln&&!!Fe.depthTexture&&Ve.render(e,N.uTime.value,N.uWind.value,N.uSun.value,Ue,Ge,Xe);hi(Fe);let ui=zn?Ve.info:null;N.uCausticReady.value=zn?1:0,N.uCausticMap.value=zn?Ve.texture:B,N.uCausticTexel.value=ui?1/ui.size:1,zn&&(N.uCausticRayStep.value=28/(ui.grid-1)),Ie.visible=Ln&&!zn,typeof ne=="function"?ne(()=>e.render(i,z),p.maxY):e.render(i,z),N.uScene.value=Fe.texture,N.uRefract.value=1,N.uCapturePixels.value.set(Ue,Ge),N.uDepth.value=Fe.depthTexture||B,z.projectionMatrixInverse&&z.matrixWorld?(N.uClipToWorld.value.multiplyMatrices(z.matrixWorld,z.projectionMatrixInverse),N.uViewToClip.value.copy(z.projectionMatrix),N.uProjectionReady.value=1,N.uDepthReady.value=Fe.depthTexture?1:0):N.uDepthReady.value=N.uProjectionReady.value=0;let Es=Ue*Ge,as=Fe.texture.type===Qi?12:8;return m={width:Ue,height:Ge,scale:ye,scissor:et,available:!0,sampledPixels:Es,shadedPixelUpperBound:et.width*et.height,colorPrecision:Fe.texture.type===Qi?"RGBA16F":"RGBA8",depthTexture:!!Fe.depthTexture,estimatedMiB:Es*as/(1024*1024),causticMode:Ln?zn?ui.downscaled?"compact":"projected":"legacy":"off"},Be(z,Ue,Ge,Q),m.mirror=N.uReflectionReady.value?me:null,q=!1,g=!1,d=0,ve.copy(z.matrixWorld),Se.copy(z.projectionMatrix),!0}finally{if(e.setRenderTarget(kt),e.setViewport(ei),e.setScissor(Hi),e.setScissorTest(xi),e.autoClear=dn,e.shadowMap.autoUpdate=Jt,e.shadowMap.needsUpdate=xn,b.visible=!0,N.uNight.value>.5){i.background=Ft;for(let Ln of jt)Ln.visible=!0}}}return{update(z,Q){if(f)return;let ne=o.advance(z,Q);if(!ne.realDelta)return;let ae=ne.delta,se=ne.time-ne.delta;for(;ae>1e-12;){let ye=Math.min(.12,ae);ae-=ye,se=ae>1e-12?se+ye:ne.time,a.advance(ye),ze(se,ye),Y.update(ye,se)}N.uTime.value=ne.time,le(ne.realTime),d+=ne.realDelta,Me+=ne.realDelta},setWaveSpeedFactor(z){return o.setFactor(z)},get waveSpeedInfo(){return o.info},disturb(z,Q,ne){return a.disturb(z,Q,ne)},hoverRipple(z,Q){return a.hoverRipple(z,Q)},heightAt:h,get dispersiveInfo(){return{waves:l.info,effectiveWind:l.effectiveWind,removedMean:l.removedMean}},setWind(z){a.setWind(z),N.uWind.value=a.wind},captureRefraction:F,setRefractionQuality(z){Number.isFinite(z)&&(x=Ss(z,.5,1),g=!0,Le=!0,K="")},setPlanarReflections(z){Pe=!!z,Pe?(ue=!1,Me=100,g=!0):(N.uReflectionReady.value=0,N.uMirror.value=B,de?.dispose(),de=null,me=null,m&&(m.mirror=null))},get refractionInfo(){return m?{...m,scissor:{...m.scissor}}:null},setDuskReflectionExperiment(z){N.uDuskReflectionExperiment.value=z?1:0},get duskReflectionExperiment(){return N.uDuskReflectionExperiment.value>.5},setLightMode(z){let Q=z==="night"?1:0;N.uNight.value!==Q&&(N.uNight.value=Q,Q&&(N.uCausticReady.value=0,Ie.visible=!1),g=!0)},setSunDirection(z,Q,ne){if(z?.isVector3)N.uSun.value.copy(z).normalize();else if([z,Q,ne].every(Number.isFinite))N.uSun.value.set(z,Q,ne).normalize();else return;g=!0,ke()},get suspensionInfo(){return Z.map((z,Q)=>({...z,center:W[Q].toArray(),inverseR:k[Q].toArray()}))},get offshoreFoamInfo(){return u.info},get causticInfo(){return Ve.info},setCausticQuality({mobile:z=!1,quality:Q="auto"}={},ne=Q){let ae=ye=>["auto","clear","fluid","native"].includes(ye)?ye:"auto",se={mobile:!!z,quality:ae(Q),requestQuality:ae(ne)};(se.mobile!==Xe.mobile||se.quality!==Xe.quality||se.requestQuality!==Xe.requestQuality)&&(Xe=se,g=!0,Le=!0,K="")},get sprayInfo(){return Y.info},group:b,surface:Te,walls:J,caustics:Ie,mist:Ee,dispose(){f||(f=!0,i.remove(b,Ie),P.dispose(),E.dispose(),be.dispose(),Ae.dispose(),_e.dispose(),Y.dispose(),Ve.dispose(),Fe?.dispose(),de?.dispose(),B.dispose())}}}function Mu(i,e){if(e===Uh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===da||e===ao){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===da)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var go=class extends ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ru(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Vu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=_s.extractUrlBase(e);a=_s.resolveURL(c,this.path)}else a=_s.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ra(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===qp){try{a[At.KHR_BINARY_GLTF]=new Gu(e)}catch(h){s&&s(h);return}r=JSON.parse(a[At.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ju(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case At.KHR_MATERIALS_UNLIT:a[h]=new Tu;break;case At.KHR_DRACO_MESH_COMPRESSION:a[h]=new Wu(r,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:a[h]=new Xu;break;case At.KHR_MESH_QUANTIZATION:a[h]=new qu;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function $_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eu=class{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Qe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Nn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Os(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ja(u),c.distance=h;break;case"spot":c=new ja(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),is(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Tu=class{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return Zn}extendParams(e,t,n){let s=[];e.color=new Qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Nn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,nn))}return Promise.all(s)}},Au=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ru=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(o,o)}return Promise.all(r)}},Cu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Pu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Iu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Qe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Nn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,nn)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Qe().setRGB(o[0],o[1],o[2],Nn),Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Fu=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Qe().setRGB(o[0],o[1],o[2],Nn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,nn)),Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},zu=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ku=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Hu=class{constructor(e){this.name=At.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Vu=class{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==bi.TRIANGLES&&c.mode!==bi.TRIANGLE_STRIP&&c.mode!==bi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let x=new ht,m=new U,p=new pn,b=new U(1,1,1),w=new ms(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&b.fromBufferAttribute(l.SCALE,y),w.setMatrixAt(y,x.compose(m,p,b));for(let y in l)if(y==="_COLOR_0"){let R=l[y];w.instanceColor=new Fi(R.array,R.itemSize,R.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Qt.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),f.push(w)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},qp="glTF",mo=12,Vp={JSON:1313821514,BIN:5130562},Gu=class{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-mo,r=new DataView(e,mo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Vp.JSON){let c=new Uint8Array(e,mo+a,o);this.content=n.decode(c)}else if(l===Vp.BIN){let c=mo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Zu[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Zu[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=ya[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(f)},o,c,Nn,d)})})}},Xu=class{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},qu=class{constructor(){this.name=At.KHR_MESH_QUANTIZATION}},Cl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,b=1-m,w=p-d+h;for(let y=0;y!==o;y++){let R=a[x+y+o],T=a[x+y+l]*u,P=a[g+y+o],O=a[g+y]*u;r[y]=b*R+w*T+m*P+p*O}return r}},Q_=new pn,Yu=class extends Cl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Q_.fromArray(r).normalize().toArray(r),r}},bi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ya={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gp={9728:cn,9729:$t,9984:Dc,9985:oa,9986:dr,9987:gi},Wp={33071:Vi,33648:qr,10497:Wi},bu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},e1={CUBICSPLINE:void 0,LINEAR:er,STEP:Qs},Su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function t1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Cn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),i.DefaultMaterial}function Sr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function is(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function n1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function i1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function s1(i){let e,t=i.extensions&&i.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wu(t.attributes):e=i.indices+":"+wu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+wu(i.targets[n]);return e}function wu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ku(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function r1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var a1=new ht,ju=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new ar(this.options.manager):this.textureLoader=new $a(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ra(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Sr(r,o,s),is(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(_s.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=bu[s.type],o=ya[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new yt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=bu[s.type],c=ya[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,w=t.cache.get(b);w||(x=new c(o,p*f,s.count*f/u),w=new ea(x,f/u),t.cache.add(b,w)),m=new ta(w,l,d%f/u,g)}else o===null?x=new c(s.count*l):x=new c(o,d,s.count*l),m=new yt(x,l,g);if(s.sparse!==void 0){let p=bu.SCALAR,b=ya[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,R=new b(a[1],w,s.sparse.count*p),T=new c(a[2],y,s.sparse.count*l);o!==null&&(m=new yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,O=R.length;P<O;P++){let S=R[P];if(m.setX(S,T[P*l]),l>=2&&m.setY(S,T[P*l+1]),l>=3&&m.setZ(S,T[P*l+2]),l>=4&&m.setW(S,T[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Gp[d.magFilter]||$t,u.minFilter=Gp[d.minFilter]||gi,u.wrapS=Wp[d.wrapS]||Wi,u.wrapT=Wp[d.wrapT]||Wi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==cn&&u.minFilter!==$t,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new yn(x);m.needsUpdate=!0,d(m)}),t.load(_s.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),is(h,a),h.userData.mimeType=a.mimeType||r1(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[At.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Fs,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new sa,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Cn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[At.KHR_MATERIALS_UNLIT]){let h=s[At.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Qe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Nn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,nn)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ln);let u=r.alphaMode||Su.OPAQUE;if(u===Su.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Su.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Zn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Zn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Zn){let h=r.emissiveFactor;o.emissive=new Qe().setRGB(h[0],h[1],h[2],Nn)}return r.emissiveTexture!==void 0&&a!==Zn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,nn)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),is(h,r),t.associations.set(h,{materials:e}),r.extensions&&Sr(s,h,r),h})}createUniqueName(e){let t=Kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Xp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=s1(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[At.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Xp(new Pt,c,t),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?t1(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=a[f],p,b=c[f];if(m.mode===bi.TRIANGLES||m.mode===bi.TRIANGLE_STRIP||m.mode===bi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new za(x,b):new Dt(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===bi.TRIANGLE_STRIP?p.geometry=Mu(p.geometry,ao):m.mode===bi.TRIANGLE_FAN&&(p.geometry=Mu(p.geometry,da));else if(m.mode===bi.LINES)p=new Ha(x,b);else if(m.mode===bi.LINE_STRIP)p=new sr(x,b);else if(m.mode===bi.LINE_LOOP)p=new Va(x,b);else if(m.mode===bi.POINTS)p=new Ui(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&i1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),is(p,r),m.extensions&&Sr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Sr(s,h[0],r),h[0];let d=new on;r.extensions&&Sr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new An(oo.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ys(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),is(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new ht;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ka(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let w=0,y=d.length;w<y;w++){let R=d[w],T=f[w],P=g[w],O=x[w],S=m[w];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let v=n._createAnimationTracks(R,T,P,O,S);if(v)for(let I=0;I<v.length;I++)p.push(v[I])}let b=new Ya(r,void 0,p);return is(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,a1)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new na:c.length>1?u=new on:c.length===1?u=c[0]:u=new Qt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),is(u,r),r.extensions&&Sr(n,u,r),r.matrix!==void 0){let h=new ht;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new on;n.name&&(r.name=s.createUniqueName(n.name)),is(r,n),n.extensions&&Sr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof ii||d instanceof yn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];Hs[r.path]===Hs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Hs[r.path]){case Hs.weights:c=Yi;break;case Hs.rotation:c=Zi;break;case Hs.translation:case Hs.scale:c=Ki;break;default:switch(n.itemSize){case 1:c=Yi;break;case 2:case 3:default:c=Ki;break}break}let u=s.interpolation!==void 0?e1[s.interpolation]:er,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Hs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ku(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Zi?Yu:Cl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function o1(i,e,t){let n=e.attributes,s=new Rn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let u=Ku(ya[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,l=new U;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Ku(ya[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new ni;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Xp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Zu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Rt.workingColorSpace!==Nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Rt.workingColorSpace}" not supported.`),is(i,e),o1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?n1(i,e.targets,t):i})}var Yp=Object.freeze([Object.freeze({x:6,z:5.05,radius:.94,bubbles:6,grains:10}),Object.freeze({x:8.45,z:-3.1,radius:.96,bubbles:6,grains:10}),Object.freeze({x:1,z:8.4,radius:.72,bubbles:0,grains:6})]),Ju=Math.PI*2,wr=(i,e,t)=>Math.max(e,Math.min(t,i)),c1=i=>wr(i,0,1);function _a(i,e,t){let n=c1((t-i)/(e-i));return n*n*(3-2*n)}function l1(i){let e=Math.sin(i*12.9898+78.233)*43758.5453123;return e-Math.floor(e)}var $n=(i,e)=>l1(i*1.173+e*19.19),h1=`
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
}`,u1=`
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
}`;function Zp(i,e,t,n=e){let s=[],r=0,a=0;Yp.forEach((v,I)=>{for(let D=0;D<v.bubbles;D++){let B=217+71*I+D*11,Z=.24+.13*$n(B,1),W=Math.max(.4,0-n(v.x,v.z)),k=Math.max(2.6,(W-.24)/Z);s.push({kind:0,patch:v,seed:B,speed:Z,duration:k,period:k+1.7+$n(B,4)*1.45,offset:k*(D+.36*$n(B,2))/Math.max(1,v.bubbles),size:.046+.043*$n(B,5)}),r++}for(let D=0;D<v.grains;D++){let B=541+97*I+D*17,Z=v.radius*.8*Math.sqrt($n(B,1)),W=Ju*$n(B,2);s.push({kind:1,patch:v,seed:B,ox:Math.cos(W)*Z,oz:Math.sin(W)*Z,vertical:.16+.58*$n(B,3),rate:.13+.22*$n(B,4),size:.013+.014*$n(B,5),tint:$n(B,6)}),a++}});let o=s.length,l=new Float32Array(o*3),c=new Float32Array(o*4),u=new Pt,h=new yt(l,3).setUsage(sn),d=new yt(c,4).setUsage(sn);u.setAttribute("position",h),u.setAttribute("particleStyle",d);let f={uDrawHeight:{value:720},uLight:{value:1},uTint:{value:new Qe(1,1,1)},uTime:{value:0}},g=new rn({uniforms:f,vertexShader:h1,fragmentShader:u1,transparent:!0,depthTest:!0,depthWrite:!1,blending:pi}),x=new Ui(u,g);x.name="Local reef \xB7 underwater air and suspended grains",x.userData.underwaterParticles=!0,x.userData.nonInteractive=!0,x.renderOrder=2,x.frustumCulled=!1,x.castShadow=!1,x.receiveShadow=!1,x.raycast=()=>{};let m=i.children?.find(v=>v.isDirectionalLight&&v.castShadow),p=i.children?.find(v=>v.isHemisphereLight),b=new tt;x.onBeforeRender=v=>{let D=v.getRenderTarget?.()?.height||v.getDrawingBufferSize?.(b)?.y||720;f.uDrawHeight.value=D,f.uLight.value=m||p?wr(.15+.23*(m?.intensity||0)+.15*(p?.intensity||0),.14,1.05):.96,m&&f.uTint.value.setRGB(.82+.18*m.color.r,.82+.18*m.color.g,.82+.18*m.color.b)},i.add(x);let w=(v,I)=>{let D=t?.(v,I);return Number.isFinite(D)?D:0},y=!0,R=0,T=0,P=NaN;function O(v){if(!(!y||!Number.isFinite(v)||v===P)){P=v,f.uTime.value=v,R=T=0;for(let I=0;I<o;I++){let D=s[I],B=D.patch,Z,W,k,le,N,be;if(D.kind===0){let Ve=Math.floor((v+D.offset)/D.period),Xe=v+D.offset-Ve*D.period,Le=D.seed+Ve*29.7,X=Ju*$n(Le,9),oe=.1+.24*$n(Le,8),ge=B.x+Math.cos(X)*oe,Ce=B.z+Math.sin(X)*oe,Re=wr(Xe/D.duration,0,1),V=$n(Le,6)*Ju;Z=ge+.09*Re*Math.sin(Xe*1.73+V)+.17*Re*Math.cos(X+.6),k=Ce+.09*Re*Math.cos(Xe*1.47+V)+.17*Re*Math.sin(X+.6);let he=n(Z,k),E=w(Z,k),xe=n(ge,Ce)+.115,Ae=he+.075,J=E-.105;W=xe+D.speed*Xe,le=(.6+.18*$n(Le,3))*_a(0,.3,Xe)*(1-_a(D.duration-.7,D.duration,Xe)),le*=_a(.07,.19,W-he)*_a(.11,.25,E-W),J<=Ae&&(le=0),W=wr(W,Math.min(Ae,J),Math.max(Ae,J)),N=D.size*(.84+.26*Re),be=$n(Le,5)}else{let Ve=v*D.rate+D.seed*.023;Z=B.x+D.ox+.105*Math.sin(Ve)+.048*Math.sin(Ve*1.8+D.seed),k=B.z+D.oz+.098*Math.cos(Ve*1.13)+.052*Math.sin(Ve*.61-D.seed);let Xe=n(Z,k),Le=w(Z,k),X=Le-Xe,oe=Xe+.09,ge=Le-.11;W=Xe+wr(D.vertical+.055*Math.sin(Ve*.91+D.seed),.11,Math.max(.11,X*.72)),le=(.15+.1*D.tint)*(.72+.28*Math.sin(Ve*1.39+D.seed)),ge<=oe&&(le=0),le*=_a(.1,.23,Le-W)*_a(.075,.14,W-Xe),W=wr(W,Math.min(oe,ge),Math.max(oe,ge)),N=D.size,be=D.tint}(!Number.isFinite(Z+W+k+le)||Math.abs(Z)>14-.15||Math.abs(k)>14-.15)&&(Z=B.x,k=B.z,W=0-.2,le=0);let Te=I*3,_e=I*4,Ie=wr(le,0,.8);l[Te]=Z,l[Te+1]=W,l[Te+2]=k,c[_e]=N,c[_e+1]=Ie,c[_e+2]=D.kind,c[_e+3]=be,Ie>=.012&&(D.kind===0?R++:T++)}h.needsUpdate=!0,d.needsUpdate=!0}}function S(){y&&(y=!1,x.removeFromParent(),u.dispose(),g.dispose())}return O(0),{points:x,update:O,dispose:S,patches:Yp,get info(){return{bubbleCapacity:r,grainCapacity:a,activeBubbles:R,activeGrains:T,drawBatches:1,bufferBytes:l.byteLength+c.byteLength,textures:0}}}}var d1=2*Math.PI;var rs=i=>Math.max(0,Math.min(1,i)),wn=(i,e,t)=>new U(i,e,t),f1=wn(0,1,0),Qn=new Qt,p1=new pn,Kp={},yo=class{constructor(){this.p=[],this.c=[],this.n=[],this.a=[]}add(e,t,n=[0,0],s=null){let r=e.index?e.toNonIndexed():e,a=r.attributes.position,o=r.attributes.normal,l=Kp[t]||(Kp[t]=new Qe(t));for(let c=0;c<a.count;c++){let u=a.getX(c),h=a.getY(c),d=a.getZ(c),f=s?s(u,h,d):l;this.p.push(u,h,d),this.c.push(f.r,f.g,f.b),this.n.push(o.getX(c),o.getY(c),o.getZ(c)),this.a.push(n[0],n[1])}r!==e&&r.dispose(),e.dispose()}ell(e,t,n,s=[0,0],r=null,a=null){let o=new Xa(1,12,9);o.scale(...t),a&&o.applyQuaternion(a),o.translate(...e),this.add(o,n,s,r)}limb(e,t,n,s,r,a=[0,0]){let o=wn(...t).sub(wn(...e)),l=o.length();if(l<1e-5)return;let c=new Wa(s,n,l,7,1);c.applyQuaternion(p1.setFromUnitVectors(f1,o.normalize())),c.translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),this.add(c,r,a)}fin(e,t,n,s){let a=e,o=t,l=n,c=[],u=(x,m,p)=>c.push(...x,...m,...p),h=(x,m)=>[x[0],x[1],x[2]+m],d=[a,o,l].map(x=>h(x,.009)),f=[a,o,l].map(x=>h(x,-.009));u(d[0],d[1],d[2]),u(f[2],f[1],f[0]);for(let x=0;x<3;x++){let m=(x+1)%3;u(d[x],f[x],d[m]),u(d[m],f[x],f[m])}let g=new Pt;g.setAttribute("position",new Ct(c,3)),g.computeVertexNormals(),this.add(g,s)}geo(){let e=new Pt;for(let[t,n,s]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["lifePart",this.a,2]])e.setAttribute(t,new Ct(n,s));return e.computeBoundingSphere(),e}},nm=[{back:"#345a70",lateral:"#91d9d2",belly:"#f5e2aa",fin:"#efb24d",accent:"#426b78",shape:1},{back:"#ad5934",lateral:"#f5b45b",belly:"#ffe8a4",fin:"#a84a31",accent:"#926344",shape:1.17},{back:"#385c62",lateral:"#aad0ae",belly:"#dbdbba",fin:"#728773",accent:"#538a83",shape:.88}];function m1(i){let e=new yo,t=nm[i],n=t.shape,s=[t.back,t.lateral,t.belly,t.accent].map(a=>new Qe(a)),r=new Qe;e.ell([.018,0,0],[.39,.152*n,.116],t.lateral,[0,0],(a,o,l)=>{let c=o/(.152*n);if(r.copy(s[1]).lerp(c>0?s[0]:s[2],c>0?rs(c*1.35):rs(-c*1.5)),a<.18&&c>-.22&&c<.82){let u=Math.pow(Math.max(0,Math.cos(a*59+c*.82)),6);r.lerp(s[3],u*(i===1?.72:.36)*(1-rs(Math.abs(c-.32)*1.4)))}return r}),e.ell([-.32,.013,0],[.155,.062,.046],t.lateral),e.fin([-.365,.02,0],[-.597,.196,.012],[-.5,.006,.005],t.fin),e.fin([-.365,.02,0],[-.5,.006,.005],[-.571,-.145,.013],t.fin),e.fin([.115,.112*n,0],[-.13,.244*n,0],[-.238,.075*n,0],t.back),e.fin([-.11,-.1*n,0],[-.28,-.19*n,0],[-.23,-.046,0],t.fin);for(let a of[-1,1]){let o=a*.086;e.fin([.13,-.04,o],[-.045,-.125,o+a*.065],[.018,.02,o+a*.023],t.fin),e.ell([.279,.04,a*.084],[.033,.035,.02],"#efdfaf"),e.ell([.282,.041,a*.099],[.022,.024,.015],"#102d37")}return e.geo()}function g1(){let i=new yo,e="#748d98",t="#344c56",n="#dedbcb",s="#718c9a",r="#26363e",a=[[-.415,.024,.022],[-.3,.041,.032],[-.17,.077,.062],[-.04,.087,.081],[.11,.094,.092],[.25,.08,.082],[.38,.048,.057],[.47,.017,.021],[.5,.004,.004]],o=[],l=[],c=16;for(let[f,g,x]of a)for(let m=0;m<c;m++){let p=m/c*d1;o.push(f,g*Math.cos(p)-.007,x*Math.sin(p))}for(let f=0;f<a.length-1;f++)for(let g=0;g<c;g++){let x=f*c+g,m=f*c+(g+1)%c,p=x+c,b=m+c;l.push(x,m,p,m,b,p)}let u=new Pt;u.setAttribute("position",new Ct(o,3)),u.setIndex(l),u.computeVertexNormals();let h=[e,t,n,r].map(f=>new Qe(f)),d=new Qe;i.add(u,e,[0,0],(f,g)=>d.copy(h[0]).lerp(g<-.018?h[2]:h[1],g<-.018?rs((-g-.02)*19):rs(g*8)*.8)),i.fin([.06,.062,0],[-.07,.194,0],[-.142,.066,0],s),i.fin([-.035,.144,0],[-.07,.194,0],[-.09,.129,0],r),i.fin([-.27,.035,0],[-.316,.077,0],[-.345,.02,0],s),i.fin([-.378,.004,0],[-.5,.155,0],[-.463,.005,0],s),i.fin([-.378,.004,0],[-.463,.005,0],[-.489,-.1,0],e),i.fin([-.463,.107,0],[-.5,.155,0],[-.488,.073,0],r);for(let f of[-1,1]){let g=[.1,-.046,.059*f],x=[-.192,-.09,.186*f],m=[-.082,-.054,.071*f],p=[-.016,-.054,.16*f],b=[g,x,m,g,p,x],w=[];for(let R=0;R<b.length;R+=3){let T=b.slice(R,R+3);w.push(...T.flat(),...T.slice().reverse().map(P=>[P[0],P[1]-.007,P[2]]).flat())}let y=new Pt;y.setAttribute("position",new Ct(w,3)),y.computeVertexNormals(),i.add(y,e,[0,0],(R,T,P)=>d.copy(h[0]).lerp(h[3],rs((Math.abs(P)-.12)*16))),i.ell([.294,.022,f*.068],[.016,.017,.009],"#253036");for(let R=0;R<4;R++)i.limb([.2-R*.029,.035,f*.082],[.18-R*.027,-.026,f*.082],.0028,.0028,"#425963")}return i.geo()}function x1(){let i=new yo,e="#c95c34",t="#f3ab6e",n="#ae5138",s="#6d4033",r="#edb67b";i.ell([0,.195,0],[.363,.143,.252],e,[0,0],(a,o,l)=>new Qe(e).lerp(new Qe("#f48d50"),rs((o-.21)*7)*.58).lerp(new Qe(s),rs((l+.14)*.9+(-o+.18)*2)*.38)),i.ell([0,.14,.119],[.267,.069,.15],r);for(let a of[-1,1]){for(let g=0;g<4;g++){let x=.09-g*.095,m=1-Math.abs(g-1.5)*.23,p=(g-1.5)*-.097,b=[a*.236,.165,x],w=[a*(.372+.056*m),.184,x+p*.36],y=[a*(.474+.115*m),.083,x+p],R=[a*(.572+.09*m),.022,x+p*1.17],T=[1,(a>0?0:Math.PI)+g*2.34];i.limb(b,w,.045,.038,n,T),i.limb(w,y,.04,.029,e,T),i.limb(y,R,.03,.007,t,T)}let o=a>0?1:.85,l=[a*.231,.166,.1],c=[a*.397,.21,.238],u=[a*(.357+.074*o),.287,.36];i.limb(l,c,.068,.059,s,[2,0]),i.limb(c,u,.069,.058,e,[2,0]),i.ell(u,[.11*o,.095*o,.118*o],e,[2,0]);let h=[a*.399,.29,.443],d=[a*.409,.302,.563],f=[a*.374,.307,.588];i.limb(h,d,.059,.028,e,[2,0]),i.limb(d,f,.029,.004,t,[2,0]),i.limb([a*.373,.322,.409],[a*.303,.348,.49],.043,.029,t,[2,0]),i.limb([a*.303,.348,.49],[a*.318,.329,.54],.031,.005,t,[2,0]),i.limb([a*.104,.253,.151],[a*.117,.339,.214],.029,.024,r),i.ell([a*.117,.347,.216],[.034,.033,.036],"#252e28"),i.ell([a*.123,.36,.232],[.01,.01,.011],"#fff0bf");for(let g=0;g<4;g++)i.limb([a*(.3-g*.014),.204,-.09+g*.061],[a*(.368-g*.009),.22,-.09+g*.065],.039,.005,"#e68b53");for(let g=0;g<4;g++){let x=.115+.073*g,m=.195+.137*Math.sqrt(Math.max(0,1-(x/.363)**2));i.ell([a*x,m,-.043+g*.016],[.016+.006*(g%2),.007,.018],g%2?s:r)}}return i.geo()}function Pl(i,e,t){return i.onBeforeCompile=n=>{n.uniforms.lifeTime=t;let s=(e==="crab"?"attribute vec2 lifePart; attribute vec2 scuttle; ":"")+"attribute float reaction;",r=e==="crab"?`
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
`+r)},i.customProgramCacheKey=()=>"cove-"+e+"-v3",i}var ss=i=>Number.isFinite(i)?i:0,xo=(i,e,t)=>Math.max(e,Math.min(t,i)),vo=[{n:8,x:5.55,z:2.1,rx:1.92,rz:1.5,w:.22,phase:.7,depth:.64,size:1.08,col:0},{n:6,x:7.46,z:-.58,rx:1.92,rz:1.14,w:-.18,phase:3,depth:.92,size:.96,col:1},{n:3,x:7.86,z:4.07,rx:1.38,rz:1.62,w:.16,phase:-.4,depth:1.33,size:1.33,col:2},{n:4,x:8.05,z:9.55,rx:1.25,rz:1.38,w:-.22,phase:1.5,depth:.79,size:.94,col:0}],Vs=[{z:2.42,dz:.66,offset:-.96,dx:.5,w:.29,phase:1.1,size:.33},{z:-2.04,dz:.72,offset:-1.32,dx:.49,w:.23,phase:3.1,size:.29},{z:.57,dz:.19,offset:.24,dx:.21,w:.35,phase:.3,size:.27},{z:10.5,dz:.45,offset:-1.15,dx:.39,w:.25,phase:2.2,size:.31}],Il=nm.map((i,e)=>vo.reduce((t,n)=>t+(n.col===e?n.n:0),0));function jp(i,e,t,n){let s=Math.floor((e+1)/2),r=e===0?0:e%2?1:-1,a=i.w*t+i.phase-.19*s;n.x=i.x+(i.rx+r*.38*s)*Math.cos(a)+.21*Math.sin(a*2.6+e*.49),n.z=i.z+(i.rz+r*.29*s)*Math.sin(a)+.32*Math.sin(a*1.74+e*.44)}function Ll(i,e,t){let n=i(e,t);for(let[s,r,a,o]of du){let l=s-e,c=r-t,u=a+.19;if(Math.abs(l)>=u||Math.abs(c)>=u)continue;let h=Math.hypot(l,c);h<u&&(n=Math.max(n,i(s,r)+o*(1-.22*rs(h/a))))}return n}function ed(i,e){let t=-14,n=14;for(let s=0;s<20;s++){let r=(t+n)/2;i(r,e)>0?t=r:n=r}return(t+n)/2}var v1=[[0,0],[.57,0],[-.63,0],[0,.27],[0,-.27],[.4,.18],[.4,-.18],[-.52,.27],[-.52,-.27]];function Jp(i,e,t,n,s,r,a,o){let l=-1/0,c=1/0;for(let[u,h]of v1){let d=t+(s*u-r*h)*a,f=n+(r*u+s*h)*a;l=Math.max(l,Ll(i,d,f)),c=Math.min(c,ss(e?.(d,f)))}o.low=l+.29*a+.055,o.top=c-.32*a-.055}var Tr=1.95,y1=[[-.52,0],[-.48,.18],[-.48,-.18],[-.25,.19],[-.25,-.19],[-.08,.23],[-.08,-.23],[.12,.18],[.12,-.18],[.32,.11],[.32,-.11],[.5,0],[0,0]];function $p(i,e){let t=i*.183+.55;e.x=.36+1.03*Math.cos(t)+.13*Math.sin(2*t+.4),e.z=.05+2.83*Math.sin(t)+.1*Math.sin(2*t-.2)}function Qp(i,e,t,n){let s=-1/0,r=1/0;for(let[a,o]of y1){let l=t.x+(t.hx*a-t.hz*o)*Tr,c=t.z+(t.hz*a+t.hx*o)*Tr;s=Math.max(s,Ll(i,l,c)),r=Math.min(r,ss(e?.(l,c)))}n.low=s+.19*Tr+.055,n.top=r-.25*Tr-.05}function em(i,e){let t=.54*i.scale,n=.53*Tr,s=i.y-e.y,r=.235*i.scale+.245*Tr+.1,a=t+n+r+1e-9;if(Math.abs(s)>=r||Math.abs(i.x-e.x)>a||Math.abs(i.z-e.z)>a)return!1;let o=1/0,l=0,c=0;for(let f=-2;f<=2;f++){let g=f*.5,x=i.x+i.hx*t*g,m=i.z+i.hz*t*g,p=xo(((x-e.x)*e.hx+(m-e.z)*e.hz)/n,-1,1),b=x-(e.x+e.hx*n*p),w=m-(e.z+e.hz*n*p),y=b*b+w*w;y<o&&(o=y,l=b,c=w)}let u=Math.sqrt(o),h=Math.sqrt(Math.max(0,r*r-s*s));if(u>=h)return!1;u<1e-5?(l=-e.hz,c=e.hx):(l/=u,c/=u);let d=h-u+.015;return i.x+=d*l,i.z+=d*c,!0}function tm(i,e,t,n){let s=t*e.w+e.phase,r=Math.tanh(Math.sin(s)*2.85);n.z=e.z+r*e.dz+.1*Math.sin(t*.24+e.phase),n.x=ed(i,n.z)+e.offset+r*e.dx}var Er=wn(0,1,0),$u=wn(1,0,0),Ma=wn(0,0,1),_1=new ht,im={fish:.93,shark:1.35,crab:1.12};function ws(i,e,t){let n=rs((t-i)/(e-i));return n*n*(3-2*n)}function Dl(i,e,t){let n=(e-i)/im[t];return n<0||n>=1?0:ws(0,.14,n)*(1-ws(.14,.53,n))+.32*ws(.53,.67,n)*(1-ws(.67,1,n))}function Qu(i){let e=new Fi(new Float32Array(i),1);return e.setUsage(sn),e}function sm(i,e,t){let n=new on;n.name="Cove \xB7 schools, shore crabs and a reef shark",i.add(n);let s=Zp(i,e,t,(L,K)=>Ll(e,L,K)),r={value:0},a=typeof document<"u"?document.baseURI:null,o={model:"procedural",schoolCount:vo.length,fishCount:vo.reduce((L,K)=>L+K.n,0),crabCount:Vs.length,sharkCount:1,sharkModel:"procedural"},l=[],c=[];for(let L=0;L<Il.length;L++){let K=m1(L),G=Pl(new Cn({vertexColors:!0,roughness:.63,metalness:.035,side:ln}),"fish",r),pe=Qu(Il[L]);K.setAttribute("reaction",pe),c.push(pe);let re=new ms(K,G,Il[L]);re.name=["Schools \xB7 silver flanks / gold tail","School \xB7 amber reef fish","School \xB7 Barramundi"][L],re.instanceMatrix.setUsage(sn),re.frustumCulled=!1,re.castShadow=!1,re.receiveShadow=!0,n.add(re),l.push(re)}let u=g1(),h=Pl(new Cn({vertexColors:!0,roughness:.6,metalness:.015,side:ln}),"shark",r),d=Qu(1);u.setAttribute("reaction",d);let f=new ms(u,h,1);f.name="Blacktip-inspired reef shark",f.instanceMatrix.setUsage(sn),f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!0,n.add(f);let g=x1(),x=Pl(new Cn({vertexColors:!0,roughness:.71,metalness:.045}),"crab",r),m=new ms(g,x,Vs.length);m.name="Shore crabs \xB7 articulated legs and chelae",m.frustumCulled=!1,m.castShadow=!0,m.receiveShadow=!0,m.instanceMatrix.setUsage(sn);let p=new Fi(new Float32Array(Vs.length*2),2);p.setUsage(sn),g.setAttribute("scuttle",p);let b=Qu(Vs.length);g.setAttribute("reaction",b),n.add(m);let w={x:0,z:0},y={x:0,z:0},R=[],T={low:0,top:0},P=new Int16Array(Il.length),O={x:0,y:0,z:0,hx:1,hz:0,last:-1/0},S=vo.map(()=>-1/0),v=Vs.map(()=>-1/0),I=vo.flatMap((L,K)=>Array.from({length:L.n},(G,pe)=>({s:L,k:K,j:pe,x:0,y:0,z:0,hx:0,hz:0,scale:L.size,bound:14-L.size,preferred:0,visibleScale:L.size,dirty:!1,last:-1/0,poolIndex:0})));function D(L){let{hx:K,hz:G,scale:pe,bound:re}=L;L.x=xo(L.x,-re,re),L.z=xo(L.z,-re,re),Jp(e,t,L.x,L.z,K,G,pe,T);for(let de=0;de<6&&T.top-T.low<.015;de++)L.x=Math.min(re,L.x+pe*.26),Jp(e,t,L.x,L.z,K,G,pe,T);let{low:ve,top:Se}=T;L.y=Math.max(ve,Math.min(Se,L.preferred)),L.visibleScale=ve>=Se?1e-5:pe}let B=!0,Z=0;if(a&&!a.startsWith("about:"))try{let L=new URL("assets/fish.glb",a).href;o.model="loading",new go().load(L,K=>{let G=null;if(K.scene.traverse(Pe=>{!G&&Pe.isMesh&&(G=Pe)}),!G||!B){o.model="procedural";return}let pe=G.geometry.clone();pe.rotateY(-Math.PI/2),pe.computeBoundingBox();let re=pe.boundingBox.getCenter(new U),ve=pe.boundingBox.max.x-pe.boundingBox.min.x;if(!Number.isFinite(ve)||ve<=.001){pe.dispose(),o.model="procedural";return}pe.translate(-re.x,-re.y,-re.z),pe.scale(1/ve,1/ve,1/ve),pe.computeBoundingSphere();let Se=G.material.clone();Se.metalness=.04,Se.roughness=.85,Se.normalScale&&Se.normalScale.setScalar(.64),Se.color.multiplyScalar(1.25),Pl(Se,"fish",r),pe.setAttribute("reaction",c[2]);let de=l[2],ue=de.geometry,Me=de.material;de.geometry=pe,de.material=Se,ue.dispose(),Me.dispose(),K.scene.traverse(Pe=>{Pe.isMesh&&(Pe.geometry.dispose(),Pe.material.dispose())});for(let Pe of["map","normalMap","roughnessMap","metalnessMap","aoMap"])Se[Pe]&&!R.includes(Se[Pe])&&R.push(Se[Pe]);o.model="BarramundiFish \u2022 CC0"},void 0,()=>{o.model="procedural"})}catch{o.model="procedural"}if(a&&!a.startsWith("about:"))try{o.sharkModel="loading",new go().load(new URL("assets/shark.glb",a).href,L=>{let K=null;if(L.scene.traverse(G=>{!K&&G.isMesh&&(K=G)}),K&&B&&K.geometry.getAttribute("color")){let G=f.geometry;f.geometry=K.geometry.clone(),f.geometry.computeBoundingSphere(),G.dispose(),f.geometry.setAttribute("reaction",d),o.sharkModel="Quaternius \u2022 CC0"}else o.sharkModel="procedural";L.scene.traverse(G=>{G.isMesh&&(G.geometry.dispose(),G.material.dispose())})},void 0,()=>{o.sharkModel="procedural"})}catch{o.sharkModel="procedural"}function W(L,K){if(!B)return;Z=typeof K=="number"?K:Z+ss(L),r.value=Z,K=Z,s.update(K),$p(K,w),$p(K+.08,y);let G=y.x-w.x,pe=y.z-w.z,re=Math.max(1e-4,Math.hypot(G,pe)),ve=O;ve.x=w.x,ve.z=w.z,ve.hx=G/re,ve.hz=pe/re,Qp(e,t,ve,T);for(let ue=0;ue<7&&T.top-T.low<.025;ue++)ve.x=Math.min(14-1.4,ve.x+.25),Qp(e,t,ve,T);ve.y=Math.max(T.low,Math.min(T.top,0-.87-.06*Math.sin(K*.29)));let Se=T.top>T.low?Tr:1e-5,de=Dl(ve.last,K,"shark");d.setX(0,de),d.needsUpdate=!0,Qn.position.set(ve.x,ve.y,ve.z),Qn.scale.setScalar(Se*(1-.11*de)),Qn.rotation.set(.052*Math.sin(K*.51),-Math.atan2(ve.hz,ve.hx),.022*Math.sin(K*.61),"YXZ"),Qn.updateMatrix(),f.setMatrixAt(0,Qn.matrix),f.instanceMatrix.needsUpdate=!0,P.fill(0);for(let ue of I){let{s:Me,k:Pe,j:me}=ue;jp(Me,me,K,w),jp(Me,me,K+.09,y),ue.scale=Me.size*(.88+.13*Math.sin((me+1)*53.3+Pe*.42));let Be=y.x-w.x,F=y.z-w.z,z=Math.max(1e-5,Math.hypot(Be,F));ue.hx=Be/z,ue.hz=F/z,ue.bound=14-.83*ue.scale,ue.x=w.x,ue.z=w.z,ue.preferred=ss(t?.(w.x,w.z))-Me.depth+.1*Math.sin(.62*K+me*.9)+.09*Math.sin(Me.w*K+me),D(ue),em(ue,O)&&D(ue)}for(let ue=0;ue<5;ue++){for(let Me of I)Me.dirty=!1;for(let Me=0;Me<I.length;Me++)for(let Pe=Me+1;Pe<I.length;Pe++){let me=I[Me],Be=I[Pe],F=Be.x-me.x,z=Be.z-me.z,Q=Be.y-me.y,ne=(me.scale+Be.scale)*.5,ae=1.3*ne;if(Math.abs(Q)>.47*ne||Math.abs(F)>ae||Math.abs(z)>ae)continue;let se=Math.hypot(F,z);if(se>ae)continue;let ye=se>1e-5?F/se:Math.cos(Me*3.21+Pe*.23),Ue=se>1e-5?z/se:Math.sin(Me*3.21+Pe*.23),Ge=Math.hypot(.53*(me.hx*ye+me.hz*Ue),.205*(me.hx*Ue-me.hz*ye))*me.scale,st=Math.hypot(.53*(Be.hx*ye+Be.hz*Ue),.205*(Be.hx*Ue-Be.hz*ye))*Be.scale,ft=(Ge+st)*Math.sqrt(Math.max(0,1-(Q/(.47*ne))**2))+.035,et=Math.min(.21*ne,Math.max(0,(ft-se)*.49));et<5e-4||(me.x-=ye*et,me.z-=Ue*et,Be.x+=ye*et,Be.z+=Ue*et,me.dirty=Be.dirty=!0)}for(let Me of I)Me.dirty&&D(Me),em(Me,O)&&D(Me)}for(let ue of I){let{s:Me,k:Pe,j:me,x:Be,y:F,z,hx:Q,hz:ne,visibleScale:ae}=ue,se=Dl(ue.last,K,"fish"),ye=Dl(S[Pe],K,"fish");ue.poolIndex=P[Me.col],c[Me.col].setX(ue.poolIndex,Math.max(se,.4*ye)),Qn.position.set(Be,F,z),Qn.scale.setScalar(ae*(1-.135*se)),Qn.rotation.set(0,-Math.atan2(ne,Q),.072*Math.cos(K*.62+me*.9),"YXZ"),Qn.updateMatrix(),l[Me.col].setMatrixAt(P[Me.col]++,Qn.matrix)}for(let ue=0;ue<l.length;ue++)l[ue].instanceMatrix.needsUpdate=!0,c[ue].needsUpdate=!0;for(let ue=0;ue<Vs.length;ue++){let Me=Vs[ue],Pe=Me.size;tm(e,Me,K,w),tm(e,Me,K+.065,y);let me=w.x,Be=w.z,F=e(me,Be),z=.075,Q=(e(me+z,Be)-e(me-z,Be))/(2*z),ne=(e(me,Be+z)-e(me,Be-z))/(2*z);Er.set(-Q,1,-ne).normalize();let ae=(ed(e,Be+z)-ed(e,Be-z))/(2*z);Ma.set(1,0,-ae),Ma.addScaledVector(Er,-Ma.dot(Er)).normalize(),$u.crossVectors(Er,Ma).normalize(),Ma.crossVectors($u,Er);let se=Math.hypot(y.x-me,y.z-Be)/.065,ye=Dl(v[ue],K,"crab");b.setX(ue,ye);let Ue=Pe*(1-.13*ye);Qn.position.set(me,F-.01632*Ue*Er.y+.0016+Math.min(.0018,se*.004),Be),Qn.scale.setScalar(Ue),Qn.quaternion.setFromRotationMatrix(_1.makeBasis($u,Er,Ma)),Qn.updateMatrix(),m.setMatrixAt(ue,Qn.matrix),p.setXY(ue,Math.min(1,se*2.15),ue*1.83)}p.needsUpdate=!0,b.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0}let k=[[.025,0,0,.405,.177,.133],[-.48,0,0,.133,.17,.08],[-.045,.145,0,.175,.12,.055],[.04,-.07,.085,.118,.075,.083],[.04,-.07,-.085,.118,.075,.083]],le=[[.045,0,0,.406,.209,.125],[-.407,.015,0,.118,.176,.081],[-.025,.139,0,.175,.103,.045]],N=[[.065,-.008,0,.39,.112,.115],[-.35,0,0,.17,.056,.051],[-.444,.021,0,.084,.158,.052],[-.055,.11,0,.125,.112,.041],[-.064,-.057,.128,.157,.042,.082],[-.064,-.057,-.128,.157,.042,.082]],be=[[0,.195,0,.372,.15,.26],[.406,.3,.405,.128,.103,.159],[-.406,.3,.405,.128,.103,.159],[.48,.085,-.055,.177,.095,.26],[-.48,.085,-.055,.177,.095,.26]],Te={},_e=new ht,Ie=new ht,Ve=new mi,Xe=new mi,Le=new cr,X=wn(0,0,0),oe=wn(0,0,0),ge=wn(0,0,0),Ce=wn(0,0,0),Re=wn(0,0,0),V=wn(0,0,0),he=wn(0,0,0),E=wn(0,0,0),xe=wn(0,0,0),Ae=wn(0,0,0),J=new tt,Y=wn(0,0,0),Ee=new Rn(wn(-14,-10,-14),wn(14,10,14));function ce(L,K){if(L.direction.y>=-.05)return null;let G=(0-L.origin.y)/L.direction.y;if(G<=0)return null;for(let Q=0;Q<4;Q++)L.at(G,X),G=(ss(t?.(X.x,X.z))-L.origin.y)/L.direction.y;if(G<=0||(L.at(G,X),Math.abs(X.x)>=14||Math.abs(X.z)>=14))return null;let pe=X.y-e(X.x,X.z);if(pe<.035)return null;let re=.2;V.set(-(ss(t?.(X.x+re,X.z))-ss(t?.(X.x-re,X.z)))/(2*re),1,-(ss(t?.(X.x,X.z+re))-ss(t?.(X.x,X.z-re)))/(2*re)).normalize();let ve=1/1.333,Se=L.direction.dot(V),de=Math.sqrt(Math.max(0,1-ve*ve*(1-Se*Se)));oe.copy(L.direction).multiplyScalar(ve).addScaledVector(V,-(ve*Se+de)).normalize();let ue=xo(pe,.004,4.8),Me=ue/Math.max(.28,-oe.y);ge.copy(X).addScaledVector(oe,Me);let Pe=oe.x*Me-L.direction.x*ue/Math.max(.045,-L.direction.y),me=oe.z*Me-L.direction.z*ue/Math.max(.045,-L.direction.y),Be=1;if(K?.isCamera){xe.copy(X).project(K),Ae.copy(ge).project(K);let Q=Ae.x-xe.x,ne=Ae.y-xe.y;Be=Math.min(1,.116/Math.max(Math.abs(Q),Math.abs(ne),1e-6));let ae=14-Math.max(Math.abs(X.x),Math.abs(X.z)),se=Math.max(1.35,3.6*Math.hypot(Pe,me)*Be),ye=ws(.015,se,ae)*ws(.012,.23,pe)*Be;ye*=ws(.36,.56,Math.abs(L.direction.y));let Ue=Q*ye,Ge=ne*ye,st=Math.min(1,(Ue>0?.996-xe.x:.996+xe.x)/(Math.abs(Ue)+1e-6),(Ge>0?.996-xe.y:.996+xe.y)/(Math.abs(Ge)+1e-6));return ye*=Math.max(0,st),J.set(xe.x+Q*ye,xe.y+ne*ye),Le.setFromCamera(J,K),Xe.copy(Le.ray),G}let F=14-Math.max(Math.abs(X.x),Math.abs(X.z)),z=ws(.015,Math.max(1.35,3.6*Math.hypot(Pe,me)),F)*ws(.012,.23,pe);return Xe.copy(L),Xe.origin.x+=Pe*z,Xe.origin.z+=me*z,G}function ze(L,K,G,pe){Ie.copy(G).invert(),Ve.copy(L).applyMatrix4(Ie);let re=1/Math.max(1e-4,Math.hypot(G.elements[0],G.elements[1],G.elements[2])),ve=pe*re,Se=1/0;for(let[de,ue,Me,Pe,me,Be]of K){let F=Pe+ve,z=me+ve,Q=Be+ve,ne=(Ve.origin.x-de)/F,ae=(Ve.origin.y-ue)/z,se=(Ve.origin.z-Me)/Q,ye=Ve.direction.x/F,Ue=Ve.direction.y/z,Ge=Ve.direction.z/Q,st=ye*ye+Ue*Ue+Ge*Ge,ft=ne*ye+ae*Ue+se*Ge,et=ne*ne+ae*ae+se*se-1,Ft=ft*ft-st*et;if(Ft<0)continue;let jt=Math.sqrt(Ft),kt=(-ft-jt)/st,Jt=(-ft+jt)/st;kt>=0?Se=Math.min(Se,kt):Jt>=0&&(Se=Math.min(Se,Jt))}return Number.isFinite(Se)?(Ve.at(Se,E).applyMatrix4(G),!0):!1}function ke(L,K){let G=0,pe=L.intersectBox(Ee,Ce);if(!pe&&!Ee.containsPoint(L.origin))return!1;!Ee.containsPoint(L.origin)&&pe&&(G=Math.max(0,Ce.sub(L.origin).dot(L.direction)));for(let re=G+.1;re<K-.18;re+=.19)if(L.at(re,he),!(Math.abs(he.x)>14||Math.abs(he.z)>14)&&he.y<Ll(e,he.x,he.z)-.1)return!0;return!1}function Fe(L,K={}){if(!B||!L?.origin||!L?.direction)return null;let G=K.camera,pe=Math.max(1,K.viewportHeight||720),re=G?.isOrthographicCamera?(G.top-G.bottom)/(G.zoom*pe):.035,ve=xo(re*(K.pointerType==="touch"?8:4),.035,.17),Se=ce(L,G),de=null;function ue(Me,Pe,me,Be,F){if(me.getMatrixAt(Be,_e),Y.setFromMatrixPosition(_e),Math.hypot(_e.elements[0],_e.elements[1],_e.elements[2])<.05)return;let Q=Y.y+(Me==="crab"?.19*Math.hypot(_e.elements[0],_e.elements[1],_e.elements[2]):0)<ss(t?.(Y.x,Y.z))-.025,ne=Q&&Se!=null?Xe:L;if(!ze(ne,F,_e,ve+(Q&&Se!=null?.075:0)))return;let ae=ge.copy(E).sub(L.origin).dot(L.direction);if(ae<=0||de&&ae>=de.distance)return;let se=ge.copy(E).sub(ne.origin).dot(ne.direction);se<=0||ke(ne,se)||Q&&Se!=null&&ke(L,Se)||(de={kind:Me,index:Pe,distance:ae,owner:Te})}I.forEach((Me,Pe)=>ue("fish",Pe,l[Me.s.col],Me.poolIndex,Me.s.col===2?le:k)),ue("shark",0,f,0,N);for(let Me=0;Me<Vs.length;Me++)ue("crab",Me,m,Me,be);return de}function A(L){if(!B||L?.owner!==Te)return!1;let{kind:K,index:G}=L,pe=Z,re=im[K]+.42;if(K==="fish"){let ve=I[G];if(!ve)return!1;pe-ve.last>=re&&(ve.last=pe,S[ve.k]=pe)}else if(K==="shark"&&G===0)pe-O.last>=re&&(O.last=pe);else if(K==="crab"&&G>=0&&G<v.length)pe-v[G]>=re&&(v[G]=pe);else return!1;return!0}function M(L,K){return A(Fe(L,K))}function q(){B=!1,s.dispose(),n.removeFromParent();for(let L of[...l,f,m])L.geometry.dispose(),L.material.dispose(),L.dispose();for(let L of R)L.dispose()}return W(0,0),{update:W,dispose:q,pick:Fe,activate:A,touch:M,group:n,state:o,particles:s,shadowCasters:[...l,f]}}var td=Object.freeze(["day","dusk","night"]),Gs=Object.freeze({day:Object.freeze({label:"\u65E5\u5149",icon:"sun",hemi:14677247,ground:15910810,hemiPower:1.55,sun:16772557,sunPower:2.35,direction:Object.freeze([-17,28,13]),rim:12905983,rimPower:.66,background:15198172,floor:15066843}),dusk:Object.freeze({label:"\u9EC4\u660F",icon:"dusk",hemi:14731501,ground:13277055,hemiPower:1.02,sun:16757363,sunPower:2.08,direction:Object.freeze([-23,13,-2]),rim:11779309,rimPower:.66,background:14537156,floor:13155249}),night:Object.freeze({label:"\u591C\u665A",icon:"moon",hemi:11387866,ground:6845313,hemiPower:.52,sun:14806015,sunPower:.28,direction:Object.freeze([-17,24,8]),rim:12440302,rimPower:.15,background:395534,floor:1582133})});function nd(i){return td[(td.indexOf(i)+1)%td.length]}function M1(i=3607209713){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var Nl=[[0,[139,151,177]],[.19,[172,170,186]],[.49,[196,152,155]],[.73,[139,124,141]],[1,[91,86,104]]],b1=i=>i*i*(3-2*i);function S1(i){for(let e=1;e<Nl.length;e++){let[t,n]=Nl[e],[s,r]=Nl[e-1];if(i<=t){let a=b1(Math.max(0,Math.min(1,(i-s)/(t-s))));return r.map((o,l)=>o+(n[l]-o)*a)}}return Nl.at(-1)[1]}function w1(i,e){i=Math.max(1,i),e=Math.max(1,e);let t=Math.min(1,1440/Math.max(i,e));return{width:Math.max(1,Math.round(i*t)),height:Math.max(1,Math.round(e*t))}}function rm(i,e,t){let n=w1(e,t);i.width=n.width,i.height=n.height;let s=i.getContext("2d");if(!s)return!1;let r=s.createImageData(n.width,n.height),a=r.data,o=Float32Array.from({length:n.width},(l,c)=>Math.exp(-((((c+.5)/n.width-.3)/.5)**2)));for(let l=0,c=0;l<n.height;l++){let u=(l+.5)/n.height,h=S1(u),d=.57*Math.exp(-(((u-.375)/.205)**2));for(let f=0;f<n.width;f++,c+=4){let g=d*o[f],x=((Math.imul(f+1,2654435761)^Math.imul(l+1,2246822507))>>>24)/255-.5;a[c]=h[0]+(241-h[0])*g+x,a[c+1]=h[1]+(181-h[1])*g+x,a[c+2]=h[2]+(131-h[2])*g+x,a[c+3]=255}}return s.putImageData(r,0,0),!0}function E1(i,e){i=Math.max(1,i),e=Math.max(1,e);let t=Math.min(1,1440/Math.max(i,e)),n=Math.max(1,Math.round(i*t)),s=Math.max(1,Math.round(e*t)),r=Math.round(Math.max(24,Math.min(124,i*e/14500))),a=M1(),o=[];for(let l=0;l<r*12&&o.length<r;l++){let c=a(),u=.015+a()*.465,h=Math.pow(1-u/.48,1.25);if(a()>h)continue;let d=a(),f=(d>.96?1.25:.42+a()*.53)*Math.max(.68,t),g=(d>.96?.78:.28+a()*.28)*(.58+.42*h);o.push({x:c*n,y:u*s,radius:f,alpha:g,tint:a()>.82?"220,218,208":"192,210,231"})}return{width:n,height:s,stars:o}}function am(i,e,t){let n=E1(e,t);i.width=n.width,i.height=n.height;let s=i.getContext("2d");if(!s)return!1;let r=s.createLinearGradient(0,0,0,n.height);r.addColorStop(0,"#152338"),r.addColorStop(.22,"#101c2c"),r.addColorStop(.5,"#0a1019"),r.addColorStop(.78,"#06090e"),r.addColorStop(1,"#040609"),s.fillStyle=r,s.fillRect(0,0,n.width,n.height);let a=s.createRadialGradient(n.width*.29,n.height*.43,0,n.width*.29,n.height*.43,n.height*.27);a.addColorStop(0,"rgba(117,79,72,.055)"),a.addColorStop(.48,"rgba(117,79,72,.022)"),a.addColorStop(1,"rgba(117,79,72,0)"),s.fillStyle=a,s.fillRect(0,0,n.width,n.height);for(let o of n.stars)s.fillStyle="rgba("+o.tint+","+o.alpha+")",s.beginPath(),s.arc(o.x,o.y,o.radius,0,Math.PI*2),s.fill();return!0}function om(i){i.width=i.height=128;let e=i.getContext("2d");if(!e)return!1;let t=e.createRadialGradient(64,64,8,64,64,64);for(let[n,s]of[[0,1],[.48,.84],[.75,.23],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),!0}var cm=.52,Ar=44;function lm(i,e=14){i.width=i.height=128;let t=i.getContext("2d");if(!t)return!1;let n=t.createImageData(128,128);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let a=Math.max(0,Math.abs((r+.5)/128*Ar-Ar/2)-e),o=Math.max(0,Math.abs((s+.5)/128*Ar-Ar/2)-e),l=Math.hypot(a,o),c=(.3*Math.exp(-((l/.82)**2))+.13*Math.exp(-((l/2.5)**2)))*(1-Math.min(1,Math.max(0,(l-4.5)/2.5)));n.data[(s*128+r)*4+3]=Math.round(255*c)}return t.putImageData(n,0,0),!0}function hm(i,e,t,n,s){let r=i.background,a=t.visible,o=n.visible;try{return i.background=e,t.visible=!0,n.visible=!1,s()}finally{i.background=r,t.visible=a,n.visible=o}}var T1={x:-4,z:-14,spanX:20,spanZ:28,w:224,h:288},En=T1,id=En.spanX/En.w,sd=En.spanZ/En.h,um=1/1.333,_o=(i,e,t)=>Math.min(t,Math.max(e,i)),dm=i=>i>=1?0:i<=0?1:(1-i)*(1-i)*(1+2*i),A1=`
uniform sampler2D uFishOcclusion; uniform vec2 uFishSunSlope; uniform float uFishDirect;
float fishBedDirect(vec3 p){
  if(uFishDirect<=0.0 || p.y>=-0.025) return 1.;
  vec2 uv=(p.xz-p.y*uFishSunSlope-vec2(-4.,-14.))/vec2(20.,28.);
  if(any(lessThanEqual(uv,vec2(0.))) || any(greaterThanEqual(uv,vec2(1.))))return 1.;
  return 1.-texture2D(uFishOcclusion,uv).r*uFishDirect*smoothstep(.025,.18,-p.y);
}`;function fm(i,e,t){let n=new Uint8Array(En.w*En.h),s=new si(n,En.w,En.h,ua,Fn);s.name="Shoal \xB7 refracted direct-light occlusion",s.internalFormat="R8",s.minFilter=s.magFilter=$t,s.generateMipmaps=!1,s.unpackAlignment=1,s.needsUpdate=!0;let r={value:new tt},a={value:0},o={value:s},l=i.onBeforeCompile,c=i.customProgramCacheKey;i.onBeforeCompile=function(g,x){l.call(this,g,x),g.uniforms.uFishOcclusion=o,g.uniforms.uFishSunSlope=r,g.uniforms.uFishDirect=a,g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
`+A1).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse *= fishBedDirect(vShoreGround);`)},i.customProgramCacheKey=function(){return c.call(this)+"|shoal-direct-v1"},i.needsUpdate=!0;let u=null,h=0;function d(){if(!a.value)return;n.fill(0),h=0;let g=r.value.x,x=r.value.y;for(let m=0;m<e.length;m++){let p=e[m],b=p.instanceMatrix.array,w=m===e.length-1;for(let y=0;y<p.count;y++){let R=16*y,T=b[R+12],P=b[R+13]-0,O=b[R+14],S=Math.hypot(b[R],b[R+2]);if(S<.03||P>=-.025)continue;let v=b[R]/S,I=b[R+2]/S,D=Math.max(0,P-(t(T,O)-0));for(let Ae=0;Ae<2;Ae++)D=Math.max(0,P-(t(T-g*D,O-x*D)-0));if(D<.012)continue;let B=T-P*g,Z=O-P*x,W=.032+.085*D+.028*-P,k=S*.48+W,le=S*(w?.205:.145)+W,N=.18*S+W,be=.065*S+.72*W,Te=-.38*S,_e=.04*S,Ie=_o(.94-.126*D-.039*-P,.39,.9)*(w?.96:1),Ve=Math.max(k+_e,N-Te),Xe=le,Le=Math.abs(v)*Ve+Math.abs(I)*Xe,X=Math.abs(I)*Ve+Math.abs(v)*Xe,oe=_o(Math.floor((B-Le-En.x)/id),0,En.w-1),ge=_o(Math.ceil((B+Le-En.x)/id),0,En.w-1),Ce=_o(Math.floor((Z-X-En.z)/sd),0,En.h-1),Re=_o(Math.ceil((Z+X-En.z)/sd),0,En.h-1),V=1/(k*k),he=1/(le*le),E=1/(N*N),xe=1/(be*be);for(let Ae=Ce;Ae<=Re;Ae++){let J=En.z+(Ae+.5)*sd-Z;for(let Y=oe;Y<=ge;Y++){let Ee=En.x+(Y+.5)*id-B,ce=Ee*v+J*I,ze=J*v-Ee*I,ke=ce-_e,Fe=ce-Te,A=ze*ze,M=Math.max(dm(ke*ke*V+A*he),.53*dm(Fe*Fe*E+A*xe));if(M>0){let q=Ae*En.w+Y,L=Math.round(255*Ie*M);L>n[q]&&(n[q]=L)}}}h++}}s.needsUpdate=!0}function f(g){if(u===g)return;u=g;let x=Gs[g]||Gs.day,[m,p,b]=x.direction,w=Math.hypot(m,p,b),y=um*m/w,R=um*b/w,T=Math.sqrt(Math.max(.001,1-y*y-R*R));r.value.set(y/T,R/T),a.value=g==="night"?0:g==="dusk"?.59:.96,d()}return f("day"),{update:d,setLightMode:f,texture:s,slope:r.value,get strength(){return a.value},get activeCount(){return a.value?h:0},dispose(){i.onBeforeCompile=l,i.customProgramCacheKey=c,i.needsUpdate=!0,s.dispose()}}}var R1=`
uniform vec4 uWetShadowMetric; // ortho width,height,depth span (metres), mode strength
uniform float uWetShadowSea;
varying float vWetShadowY;
#if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF_SOFT)
vec4 wetShadowCompare(vec4 depth,float receiver){
#ifdef USE_REVERSED_DEPTH_BUFFER
 return step(depth,vec4(receiver));
#else
 return step(vec4(receiver),depth);
#endif
}
float wetShadowSample(sampler2D sm,vec2 uv){
 return unpackRGBAToDepth(texture2D(sm,uv));
}
float wetShadowTap(sampler2D sm,vec2 p,float z){
 return wetShadowCompare(vec4(wetShadowSample(sm,p)),z).x;
}
float wetBilinear(sampler2D sm,vec2 p,vec2 size,vec2 texel,float z){
 // Compare each of the four packed depths FIRST, then interpolate the
 // comparisons. Interpolating packed depth colours would change occlusion.
 vec2 f=fract(p*size+.5),q=p-f*texel;
 vec4 l=wetShadowCompare(vec4(wetShadowSample(sm,q),
   wetShadowSample(sm,q+vec2(texel.x,0.)),wetShadowSample(sm,q+vec2(0.,texel.y)),
   wetShadowSample(sm,q+texel)),z);
 return mix(mix(l.x,l.y,f.x),mix(l.z,l.w,f.x),f.y);
}
float wetStockWithCentre(sampler2D sm,vec2 base,vec2 texel,vec2 f,float z,vec4 lit){
 // Same sixteen taps and weights as original PCFSoft; four centre depths
 // have already been read. Used ONLY in the narrow damp-to-wet blend.
 float dx=texel.x,dy=texel.y;
 return (lit.x+lit.y+lit.z+lit.w+
 mix(wetShadowTap(sm,base+vec2(-dx,0),z),wetShadowTap(sm,base+vec2(2.*dx,0),z),f.x)+
 mix(wetShadowTap(sm,base+vec2(-dx,dy),z),wetShadowTap(sm,base+vec2(2.*dx,dy),z),f.x)+
 mix(wetShadowTap(sm,base+vec2(0,-dy),z),wetShadowTap(sm,base+vec2(0,2.*dy),z),f.y)+
 mix(wetShadowTap(sm,base+vec2(dx,-dy),z),wetShadowTap(sm,base+vec2(dx,2.*dy),z),f.y)+
 mix(mix(wetShadowTap(sm,base+vec2(-dx,-dy),z),wetShadowTap(sm,base+vec2(2.*dx,-dy),z),f.x),
     mix(wetShadowTap(sm,base+vec2(-dx,2.*dy),z),wetShadowTap(sm,base+vec2(2.*dx,2.*dy),z),f.x),f.y))/9.;
}
float wetShadow(sampler2D sm,vec2 size,float intensity,float bias,float radius,vec4 coord){
 float depth=max(0.,uWetShadowSea-vWetShadowY);
 float submerged=smoothstep(.045,.34,depth);
 if(submerged<=0.||uWetShadowMetric.w<=0.)
   return getShadow(sm,size,intensity,bias,radius,coord);
 vec3 sc=coord.xyz/coord.w;
 sc.z+=bias;
 if(any(lessThan(sc.xy,vec2(0.)))||any(greaterThan(sc.xy,vec2(1.)))||sc.z>1.)return 1.;
 vec2 texel=1./size,f=fract(sc.xy*size+.5);
 vec2 base=sc.xy-f*texel;
 // The same four centre probes as stock PCF. They contribute to the final
 // filter as well, and estimate the actual blocker distance from the packed
 // orthographic shadow-map depths. A small prior avoids zero-radius specks on
 // the illuminated side of a penumbra when none of the central taps hit it.
 vec4 blockers=vec4(wetShadowSample(sm,base),wetShadowSample(sm,base+vec2(texel.x,0.)),
   wetShadowSample(sm,base+vec2(0.,texel.y)),wetShadowSample(sm,base+texel));
 vec4 lit=wetShadowCompare(blockers,sc.z),covered=1.-lit;
#ifdef USE_REVERSED_DEPTH_BUFFER
 vec4 gap=clamp((blockers-sc.z)*uWetShadowMetric.z,0.,4.);
#else
 vec4 gap=clamp((sc.z-blockers)*uWetShadowMetric.z,0.,4.);
#endif
 float prior=clamp(.65+.35*depth,.65,1.65);
 // Interpolate the blocker mass in the same texel phase as the stock
 // centre taps. Radius does not jump simply because the 2x2 base moves.
 covered*=vec4((1.-f.x)*(1.-f.y),f.x*(1.-f.y),(1.-f.x)*f.y,f.x*f.y);
 float distance=(dot(gap,covered)+prior*.24)/(dot(covered,vec4(1.))+.24);
 // Bound the metric penumbra. Near submerged contact stays firm, farther
 // casters and thicker water yield a softer edge. Twilight deliberately
 // has a smaller expansion, preserving the long warm native tree shadows.
 float metrePerTexel=max(uWetShadowMetric.x/size.x,uWetShadowMetric.y/size.y);
 float nativeRadius=1.45*metrePerTexel;
 float proposed=.034+depth*(.007+.014*smoothstep(.25,2.,distance))+.021*distance;
 float maxRadius=min(.11,3.2*metrePerTexel);
 float diskRadius=mix(nativeRadius,clamp(proposed,nativeRadius,max(nativeRadius,maxRadius)),uWetShadowMetric.w);
 vec2 diskScale=diskRadius/uWetShadowMetric.xy;
 // Four small bilinear comparison clusters distributed symmetrically but
 // rotated away from the map axes. The prior irregular nearest-tap kernel
 // made steps visible at close range. Comparisons now vary continuously
 // across every texel; no time or camera noise, no packed-depth filtering.
 const vec2 disk[4]=vec2[4](vec2(.888,.384),vec2(-.888,-.384),vec2(-.364,.842),vec2(.364,-.842));
 float center=mix(mix(lit.x,lit.y,f.x),mix(lit.z,lit.w,f.x),f.y);
 float shadow=center*.28;
 for(int k=0;k<4;k++)shadow+=.18*wetBilinear(sm,sc.xy+disk[k]*diskScale,size,texel,sc.z);
 // At normal submerged depths this costs 20 total depth comparisons.
 // In the narrow 0.045\u20130.34m shoreline band reuse the centre probes in the
 // exact stock kernel and fade smoothly; no whole-land or whole-frame pass.
 if(submerged<1.)shadow=mix(wetStockWithCentre(sm,base,texel,f,sc.z,lit),shadow,submerged);
 return mix(1.,clamp(shadow,0.,1.),intensity);
}
#endif
`,Fl="getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] )";function pm(i,e){let t={value:new xt(1,1,1,1)},n={value:0},s="day",r=[];for(let o of new Set(i)){let l=o.onBeforeCompile,c=o.customProgramCacheKey,u=bt.lights_fragment_begin;if(!u.includes(Fl))throw Error("Unexpected r180 directional shadow receiver");u=u.replace(Fl,`
#if defined(SHADOWMAP_TYPE_PCF_SOFT)
${Fl.replace("getShadow(","wetShadow(")}
#else
${Fl}
#endif
`),o.onBeforeCompile=function(h,d){l.call(this,h,d),h.uniforms.uWetShadowMetric=t,h.uniforms.uWetShadowSea=n,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying float vWetShadowY;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
       vWetShadowY=0.;
       #ifdef USE_SHADOWMAP
         vWetShadowY=worldPosition.y;
       #endif`),h.fragmentShader=h.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+R1).replace("#include <lights_fragment_begin>",u)},o.customProgramCacheKey=function(){return c.call(this)+"|wet-penumbra-v1"},o.needsUpdate=!0,r.push({material:o,compile:l,key:c})}function a(o,l=e){s=o,e=l||e,e&&t.value.set(e.right-e.left,e.top-e.bottom,e.far-e.near,s==="night"?0:s==="dusk"?.73:1)}return a(s,e),{setLightMode:a,dispose(){for(let{material:o,compile:l,key:c}of r)o.onBeforeCompile=l,o.customProgramCacheKey=c,o.needsUpdate=!0}}}var ba=3,Xs=22,Mo=(Xs+1)*2,mm=Math.PI*2,bo=(i,e,t)=>Math.max(e,Math.min(t,i)),Dn=(i,e,t)=>i+(e-i)*t;function Ws(i,e,t){let n=bo((t-i)/(e-i),0,1);return n*n*(3-2*n)}function gn(i){let e=Math.sin(i*127.1+311.7)*43758.5453123;return e-Math.floor(e)}var gm=Object.freeze({day:1,dusk:.82,night:.33}),C1=`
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
}`,P1=`
varying float vAcross,vAlpha;
void main(){
  float feather=1.-smoothstep(.20,.98,abs(vAcross));
  float alpha=vAlpha*feather;
  if(alpha<.002)discard;
  // Unlit pure white, but semi-transparent and deliberately un-emissive.
  gl_FragColor=vec4(1.,1.,1.,alpha);
  #include <colorspace_fragment>
}`;function xm(i,e,t){let n=new on;n.name="A few threads of onshore breeze",n.userData.nonInteractive=!0,n.userData.excludeFromRefraction=!0;let s=new Float32Array(ba*Mo*3),r=new Float32Array(s.length),a=new Float32Array(s.length),o=[];for(let J=0;J<ba;J++)for(let Y=0;Y<Xs;Y++){let Ee=J*Mo+Y*2;o.push(Ee,Ee+1,Ee+2,Ee+1,Ee+3,Ee+2)}let l=new Pt,c=new yt(s,3).setUsage(sn),u=new yt(r,3).setUsage(sn),h=new yt(a,3).setUsage(sn);l.setAttribute("position",c),l.setAttribute("streakTangent",u),l.setAttribute("streakStyle",h),l.setIndex(o);let d={uViewport:{value:new tt(1280,720)},uLightOpacity:{value:1}},f=new rn({uniforms:d,vertexShader:C1,fragmentShader:P1,transparent:!0,depthTest:!0,depthWrite:!1,side:ln,toneMapped:!1,blending:pi}),g=new Dt(l,f);g.name="Sparse white air trails",g.renderOrder=7,g.castShadow=!1,g.receiveShadow=!1,g.frustumCulled=!1,g.visible=!1,g.raycast=()=>{},g.userData.nonInteractive=!0,g.userData.excludeFromRefraction=!0,g.onBeforeRender=J=>{let Y=J.getRenderTarget?.();Y?.width&&Y?.height?d.uViewport.value.set(Y.width,Y.height):J.getDrawingBufferSize?.(d.uViewport.value)},n.add(g),i.add(n);let x=1.08,m=[{cycle:10.4,offset:0,zBias:-5.6},{cycle:12.1,offset:6.72,zBias:5.4},{cycle:20.2,offset:11.7,zBias:0}].map(J=>({...J,cycle:J.cycle/x,offset:J.offset/x})),p=(J,Y)=>(J%Y+Y)%Y,b=(J,Y)=>J*472.1+Y*13.17+53.7,w=(J,Y)=>Dn(6,7.3,gn(b(J,Y)+2)),y=(J,Y)=>Y*m[J].cycle-m[J].offset,R=J=>Dn(.26,.47,gn(J+25)),T=J=>Dn(2.85,4,gn(J+26)),P=(J,Y)=>p(Y+[1,2,3][J],3)===0;function O(J,Y){return y(J,Y)+R(b(J,Y))}function S(J,Y){if(!P(J,Y))return!1;let Ee=O(J,Y),ce=Ee+T(b(J,Y)),ze=(J+1)%3,ke=(J+2)%3,Fe=Math.floor((Ee+m[ze].offset)/m[ze].cycle),A=Math.floor((Ee+m[ke].offset)/m[ke].cycle);for(let M=Fe;M<=Fe+1;M++)for(let q=A;q<=A+1;q++){let L=y(ze,M),K=y(ke,q);if(Math.max(Ee,L,K)<Math.min(ce,L+w(ze,M),K+w(ke,q)))return!1}return!0}function v(J,Y){if(!S(J,Y))return!1;let Ee=O(J,Y);for(let ce=0;ce<3;ce++)if(ce!==J){let ze=Math.floor((Ee+m[ce].offset)/m[ce].cycle);for(let ke=ze-1;ke<=ze;ke++){if(!P(ce,ke))continue;let Fe=O(ce,ke),A=Fe+T(b(ce,ke));if((Fe<Ee||Fe===Ee&&ce<J)&&A>Ee&&S(ce,ke))return!1}}return!0}let I=m.map(()=>({cycle:NaN,seen:NaN,pairSeen:NaN})),D=new Float64Array((Xs+1)*3),B=new Uint8Array(ba),Z=!0,W=NaN,k=1.1,le=.55,N=0,be="day",Te=0,_e=0,Ie=0,Ve=0,Xe=-1,Le=-1;function X(J){be=Object.hasOwn(gm,J)?J:"day",d.uLightOpacity.value=gm[be]}let oe=(J,Y)=>{let Ee=e?.(J,Y);return Number.isFinite(Ee)?Ee:0},ge=(J,Y)=>{let Ee=t?.(J,Y);return Number.isFinite(Ee)?Ee:0};function Ce(J){for(let Y=J*Mo;Y<(J+1)*Mo;Y++)a[Y*3+2]=0}function Re(J,Y){let Ee=m[J],ce=I[J],ze=Math.floor((Y+Ee.offset)/Ee.cycle);if(ce.cycle===ze)return ce;let ke=b(J,ze),Fe=v(J,ze);return ce.cycle=ze,ce.birth=y(J,ze),ce.life=w(J,ze),ce.paired=Fe,ce.start=Dn(9.25,10.8,gn(ke+8)),ce.travel=ce.start-Dn(-10.7,-9.4,gn(ke+9)),ce.long=Dn(Fe?2.65:1.7,3.7,gn(ke+10)),ce.zStart=Ee.zBias+Dn(-2.05,2.05,gn(ke+11)),ce.heading=Dn(-.115,.115,gn(ke+12)),ce.phase=gn(ke+13)*mm,ce.lift=Dn(.62,1.08,gn(ke+14)),ce.halfWidth=Dn(.026,.059,gn(ke+15)),ce.opacity=Dn(.83,1.07,gn(ke+4)),Fe&&(ce.delay=R(ke),ce.shortLife=T(ke),ce.pace=Dn(.76,.89,gn(ke+27)),ce.shortLength=ce.long*Dn(.43,.58,gn(ke+28)),ce.side=gn(ke+29)<.5?-1:1,ce.sideOffset=Dn(.42,.72,gn(ke+30)),ce.shortPhase=gn(ke+31)*mm,ce.shortWidth=ce.halfWidth*Dn(.65,.82,gn(ke+32)),ce.shortOpacity=Dn(.74,.86,gn(ke+33)),ce.shortLift=Math.max(.62,ce.lift+Dn(-.035,.07,gn(ke+34)))),ce}function V(J,Y){return Math.min(J.long*Ws(0,.17,Y),J.travel*Y+.002)}function he(J,Y,Ee,ce=!1){let ze=Ee-Y.birth-(ce?Y.delay:0),ke=ce?Y.shortLife:Y.life;if(ze<0||ze>=ke||le<.055)return Ce(J),!1;let Fe=ze/ke,M=Ws(.01,.14,Fe)*(1-Ws(.73,1,Fe))*Ws(.055,.31,le)*Dn(.095,.235,le)*Y.opacity*(ce?Y.shortOpacity:1);if(M<.004)return Ce(J),!1;let q=ze/Y.life*(ce?Y.pace:1),L=ce?Math.min(Y.shortLength*Ws(0,.2,Fe),.66*V(Y,(Ee-Y.birth)/Y.life),Y.travel*q+.002):V(Y,q),K=Y.phase,G=ce?Y.shortLift:Y.lift,pe=ce?Y.shortWidth:Y.halfWidth;for(let re=0;re<=Xs;re++){let ve=re/Xs,Se=Y.travel*q-L*(1-ve),de=Se/Y.travel,ue=Y.start-Se,Me=Y.zStart+Y.heading*Se+.38*Math.sin(de*4.7+K)+.15*Math.sin(de*11.4-K*.8);ce&&(Me+=Y.side*Y.sideOffset*(.86+.14*Math.sin(de*6.2+Y.shortPhase))+.07*Math.sin(de*8.3+Y.shortPhase));let Pe=oe(ue,Me),me=Math.max(0,ge(ue,Me)),Be=.42*Ws(0,1,bo((-ue-2)/10,0,1)),F=Math.max(Math.max(0,Pe)+.36,me+G+Be)+.09*Math.sin(de*5.5+K*.64),z=re*3;D[z]=ue,D[z+1]=F,D[z+2]=bo(Me,-14+.5,14-.5)}for(let re=0;re<=Xs;re++){let ve=re*3,Se=Math.max(0,re-1)*3,de=Math.min(Xs,re+1)*3,ue=D[de]-D[Se],Me=D[de+1]-D[Se+1],Pe=D[de+2]-D[Se+2],me=Math.hypot(ue,Me,Pe);me>1e-6?(ue/=me,Me/=me,Pe/=me):(ue=-1,Me=Pe=0);let Be=re/Xs,F=Math.pow(Math.max(0,Math.sin(Be*Math.PI)),.68),z=M*Ws(0,.19,Be)*(1-Ws(.8,1,Be)),Q=pe*(.24+.76*F)*(.92+.08*Math.sin(Be*5.1+(ce?Y.shortPhase:K)));for(let ne=0;ne<2;ne++){let ae=(J*Mo+re*2+ne)*3;s[ae]=D[ve],s[ae+1]=D[ve+1],s[ae+2]=D[ve+2],r[ae]=ue,r[ae+1]=Me,r[ae+2]=Pe,a[ae]=ne?1:-1,a[ae+1]=Q,a[ae+2]=z}}return!0}function E(J,Y,Ee=.55,ce=be){if(!Z||(X(ce),!Number.isFinite(Y)||Y===W))return;let ze=Number.isFinite(W)?bo(Number.isFinite(J)?J:0,0,.15):0;W=Y;let ke=bo(Number.isFinite(Ee)?Ee:.55,0,1);le+=(ke-le)*(1-Math.exp(-ze/.32)),k+=ze*(.51+.92*le),Te=_e=0,Xe=Le=-1,B.fill(0);for(let Fe=0;Fe<ba;Fe++){let A=Re(Fe,k);he(Fe,A,k)&&(B[Fe]=1,Te++,A.seen!==A.cycle&&(A.seen=A.cycle,Ie++))}for(let Fe=0;Fe<ba;Fe++){let A=I[Fe],M=k-A.birth-A.delay;if(!A.paired||!B[Fe]||M<0||M>=A.shortLife)continue;let q=B.indexOf(0);if(q<0)break;if(he(q,A,k,!0)){_e=1,Xe=Fe,Le=q,A.pairSeen!==A.cycle&&(A.pairSeen=A.cycle,Ve++);break}}N=Te+_e,c.needsUpdate=!0,u.needsUpdate=!0,h.needsUpdate=!0,g.visible=N>0}function xe(J){let Y=n.visible;n.visible=!1;try{return J()}finally{n.visible=Y}}function Ae(){Z&&(Z=!1,i.remove(n),l.dispose(),f.dispose())}return E(0,0,.55,"day"),{group:n,mesh:g,update:E,setLightMode:X,withRefractionProps:xe,dispose:Ae,get info(){let J=Xe>=0?I[Xe]:null;return{active:N,capacity:ba,triangles:o.length/3,flowTime:k,effectiveWind:le,lightMode:be,lightOpacity:d.uLightOpacity.value,primaryActive:Te,companionActive:_e,appearances:{primary:Ie,companion:Ve,total:Ie+Ve},pair:J?{hostSlot:Xe,shortSlot:Le,cycle:J.cycle,side:J.side,pace:J.pace,delay:J.delay,sideOffset:J.sideOffset,life:J.life,shortLife:J.shortLife,hostLength:J.long,shortLength:J.shortLength}:null}}}}var vm="tidal-coast:wave-speed:v1";function Ul(i){if(typeof i!="number"&&typeof i!="string"||String(i).trim()==="")return .8;let e=Number(i);return Number.isFinite(e)?Math.round(Math.max(.5,Math.min(1.25,e))*20)/20:.8}function I1(i){return Ul(i).toFixed(2)+"\xD7"}var rd=()=>globalThis.localStorage;function ad(i=rd){try{return Ul(i()?.getItem(vm))}catch{return .8}}function D1(i,e=rd){try{let t=e();return t?.setItem?(t.setItem(vm,String(Ul(i))),!0):!1}catch{return!1}}function ym({input:i,output:e,reset:t,onChange:n,storage:s=rd,initialSpeed:r}){let a=.8;function o(l,c){a=Ul(l),i.value=String(Math.round(a*100)),e.value=I1(a),i.setAttribute("aria-valuetext",a.toFixed(2)+" \u500D"),n(a),c&&D1(a,s)}return i.oninput=()=>o(Number(i.value)/100,!0),t.onclick=()=>o(.8,!0),o(r===void 0?ad(s):r,!1),{get speed(){return a},reset:()=>o(.8,!0)}}function od(i,e,t=-4.57){i.updateWorldMatrix(!0,!1),i.target.updateWorldMatrix(!0,!1);let n=i.getWorldPosition(new U),s=i.target.getWorldPosition(new U),r=n.clone().sub(s).normalize(),a=i.shadow.camera;a.position.copy(n),a.lookAt(s),a.updateMatrixWorld(!0);let o=new U(1/0,1/0,1/0),l=new U(-1/0,-1/0,-1/0),c=new U,u=new U,h=()=>{u.copy(c).applyMatrix4(a.matrixWorldInverse),o.min(u),l.max(u)};for(let g of[e.min.x,e.max.x])for(let x of[e.min.y,e.max.y])for(let m of[e.min.z,e.max.z])c.set(g,x,m),h(),x>t&&r.y>.08&&(c.addScaledVector(r,-(x-t)/r.y),h());let d=.65,f=2;return a.left=o.x-d,a.right=l.x+d,a.bottom=o.y-d,a.top=l.y+d,a.near=Math.max(.1,-l.z-f),a.far=Math.max(a.near+1,-o.z+f),a.updateProjectionMatrix(),i.shadow.updateMatrices(i),i.shadow.needsUpdate=!0,{left:a.left,right:a.right,bottom:a.bottom,top:a.top,near:a.near,far:a.far}}function _m(i,e){let t=!0,n=0,s=0;function r(){t=!0}function a(o,l){let c=e.autoUpdate,u=!!o&&!t&&!i.needsUpdate&&!e?.needsUpdate;u&&(e.autoUpdate=!1);try{let h=l();return u?n++:s++,t=!1,h}finally{e.autoUpdate=c}}return{invalidate:r,render:a,get info(){return{reused:n,requested:s,dirty:t}}}}var So=Math.atan(1/Math.sqrt(2)),Mm=Math.PI/4,Rr=-8.5-.07;function bm(i){let e=new Rn(new U(-14,-8.5,-14),new U(14,0+.8,14));return i&&e.union(new Rn().setFromObject(i)),e.expandByScalar(.45)}function Sm(i){let e=i.getCenter(new U),t=i.getSize(new U).multiplyScalar(.5),n=t.length(),s=Math.max(2.35*n,42),r=new U(Math.cos(So)*Math.sin(Mm),Math.sin(So),Math.cos(So)*Math.cos(Mm));return{center:e,half:t,radius:n,distance:s,position:e.clone().addScaledVector(r,s)}}function wm(i,e,t,n){let s=Math.max(1,t),r=Math.max(1,n),a=s/r,o=s<700,c=r<475?.88:o?.67:.78,u=o?.88:.85,h=Math.hypot(e.half.x,e.half.z),d=h*Math.sin(So)+e.half.y*Math.cos(So),f=Math.hypot(h,e.half.y),g=Math.max(d/c,f/.94,h/(u*a));return Object.assign(i,{left:-g*a,right:g*a,top:g,bottom:-g,near:.1,far:Math.max(200,e.distance+e.radius*4+2*g*Math.max(1,a))}),i.updateProjectionMatrix(),{width:2*g*a,height:2*g,aspect:a,compact:o}}function Em({windowMs:i=700,smoothingMs:e=550,maxGapMs:t=2e3}={}){let n=null,s=0,r=0,a=null;function o(){n=null,s=0,r=0,a=null}function l(c){if(!Number.isFinite(c))return o(),!0;if(n===null)return n=c,!1;let u=c-n;if(n=c,u<=0||u>t)return s=0,r=0,a=null,!0;if(s+=u,r++,s<i||r<2)return!1;let h=s/r;return a=a===null?h:a+(h-a)*(1-Math.exp(-s/e)),s=0,r=0,!0}return{sample:l,reset:o,get fps(){return a===null?null:1e3/a},get frameMs(){return a}}}function Tm(i,e=!1,t=!1){return e?"\u5DF2\u6682\u505C":t||!Number.isFinite(i)||i<=0?"\u91C7\u6837\u4E2D":i<10?i.toFixed(1):String(Math.round(i))}var Si=(i,e)=>Number.isFinite(i)&&i>0?i:e;function Am({width:i,height:e,screenWidth:t,screenHeight:n,coarse:s=!1,hoverNone:r=!1,touchPoints:a=0}){let o=Math.min(Si(i,1e4),Si(e,1e4)),l=Math.min(Si(t,1e4),Si(n,1e4));return!!(s&&r&&(a>0||o<=1024)||a>0&&l<=850&&o<=850)}function cd({width:i,height:e,dpr:t=1,mobile:n=!1,quality:s="auto",autoScale:r=1,maxWidth:a=1/0,maxHeight:o=1/0}){let l=["auto","clear","fluid","native"].includes(s)?s:"auto",c=l==="native",u=Math.max(1,c?Si(i,1):Math.floor(Si(i,1))),h=Math.max(1,c?Si(e,1):Math.floor(Si(e,1))),d=n?{auto:[1.7,135e4],clear:[2.15,225e4],fluid:[1.25,85e4]}:{auto:[u<700?1.5:1.75,1/0],clear:[2.15,85e5],fluid:[1.25,25e5]},[f,g]=c?[1/0,1/0]:d[l],x=Math.min(Si(t,1),f,Math.sqrt(g/(u*h)));l==="auto"&&n&&(x=Math.max(Math.min(x,1),x*Math.min(1,Math.max(.55,r))));let m=Math.min(Si(a,1/0)/u,Si(o,1/0)/h),p=Math.min(x,m),b=Math.max(1,Math.floor(u*p)),w=Math.max(1,Math.floor(h*p));return{mobile:n,quality:l,width:u,height:h,ratio:p,drawWidth:b,drawHeight:w,pixels:b*w,gpuLimited:m<x,budget:g===1/0?null:g}}function wo(i,e=i.getContext()){let t=(n,s)=>Number.isFinite(n)&&n>=0?Math.floor(n):Math.max(0,Math.floor(Si(s,0)));return{width:t(e?.drawingBufferWidth,i.domElement?.width),height:t(e?.drawingBufferHeight,i.domElement?.height)}}function Rm(i,e,t,n=i.getContext()){if(e.quality!=="native"||t.quality!=="fluid")throw new Error("Invalid native allocation profiles");let s=()=>!!n?.isContextLost?.(),r=()=>{if(s())throw new Error("WebGL context lost during native allocation")},a=f=>(r(),i.setDrawingBufferSize(f.width,f.height,f.ratio),r(),wo(i,n)),o=(f,g)=>f?.width===g.drawWidth&&f?.height===g.drawHeight,l=(f,g={})=>{let x=Math.max(1,Math.floor(e.width*f)),m=Math.max(1,Math.floor(e.height*f));return{...e,ratio:f,drawWidth:x,drawHeight:m,pixels:x*m,gpuLimited:!0,allocationLimited:!0,...g}},c;try{if(c=a(e),o(c,e))return e;if(c.width>0&&c.height>0){let f=Math.min(e.ratio,c.width/e.width,c.height/e.height);if(f<e.ratio){let g=l(f);if(c=a(g),o(c,g))return g}}}catch{r()}let u=c?.width>0&&c?.height>0?Math.min(c.width/e.width,c.height/e.height):1/0,h=Math.sqrt(t.budget/(e.width*e.height)),d=l(Math.min(e.ratio,t.ratio,h,u),{fallbackQuality:"fluid",budget:t.budget});if(!o(a(d),d))throw new Error("Could not allocate a consistent rendering buffer");return d}function Cm(){let i=1,e=0,t=0,n=-1/0;function s(){i=1,e=0,t=0,n=-1/0}function r(){e=0,t=0}function a(o,l,c){return!c?.mobile||c.quality!=="auto"||!Number.isFinite(o)||!Number.isFinite(l)?(r(),!1):(o>42?(e++,t=0):o<19?(t++,e=0):r(),e>=3&&l-n>=5500&&c.ratio>1.015&&i>.55?(i=Math.max(.55,i*.88),n=l,r(),!0):t>=7&&l-n>=1e4&&i<.995?(i=Math.min(1,i+.09),n=l,r(),!0):!1)}return{reset:s,clearHistory:r,observe:a,get scale(){return i}}}function Pm(i,e,t=!1){let n=!!i?.mobile,s=i?.quality??"auto",r=n&&s==="auto"&&(t?e<.9:e<=.7);return{mobile:n,quality:i?.fallbackQuality??(r?"fluid":s),compact:r}}function Im({mouseThreshold:i=5,touchThreshold:e=8,maxDurationMs:t=650}={}){let n=new Set,s=null,r=!1;function a(){n.clear(),s=null,r=!1}function o(h,d=!1){if(n.size===0&&(r=!1,s=null),n.add(h.pointerId),n.size!==1||d||h.button!==0){r=!0,s=null;return}r||(s={id:h.pointerId,x:h.clientX,y:h.clientY,time:h.timeStamp,pointerType:h.pointerType})}function l(h){if(!s||s.id!==h.pointerId)return;let d=s.pointerType==="mouse"?i:e;Math.hypot(h.clientX-s.x,h.clientY-s.y)>d&&(r=!0,s=null)}function c(h){if(!n.has(h.pointerId))return!1;l(h);let d=s?h.timeStamp-s.time:1/0,f=!r&&n.size===1&&s?.id===h.pointerId&&d>=0&&d<=t;return n.delete(h.pointerId),s=null,n.size===0&&(r=!1),!!f}function u(h){n.has(h.pointerId)&&(n.delete(h.pointerId),s=null,r=n.size!==0)}return{start:o,move:l,finish:c,cancel:u,reset:a}}function Dm(i,e=1/0){let t=i.filter(n=>n?.hit&&Number.isFinite(n.hit.distance)&&n.hit.distance>=0&&(!Number.isFinite(e)||n.hit.distance<=e+.08)).sort((n,s)=>n.hit.distance-s.hit.distance);for(let n of t)if(n.activate(n.hit)!==!1)return!0;return!1}function Lm({minIntervalMs:i=1600,minScreenTravel:e=46,minWorldTravel:t=.85,maxInWindow:n=4,windowMs:s=2e4,idleGapMs:r=520,probeIntervalMs:a=180}={}){let o=null,l=null,c=-1/0,u=-1/0,h=null,d=[];function f(){o=null,l=null}function g(m){return d=d.filter(p=>m-p<s&&m>=p),d.length}function x(m,{now:p,allowed:b,resolve:w,emit:y}){if(!b||m.pointerType!=="mouse"||m.buttons!==0||m.isPrimary===!1||![m.clientX,m.clientY,p].every(Number.isFinite))return f(),!1;let R={x:m.clientX,y:m.clientY};if(l===null||p-l>r||p<l||!o)return o=R,l=p,!1;if(l=p,Math.hypot(R.x-o.x,R.y-o.y)<e||p-c<a||p-u<i||g(p)>=n)return!1;c=p,o=R;let T;try{T=w()}catch{return!1}if(!T||!Number.isFinite(T.x)||!Number.isFinite(T.z)||h&&Math.hypot(T.x-h.x,T.z-h.z)<t)return!1;try{if(y(T)!==!0)return!1}catch{return!1}return u=p,h={x:T.x,z:T.z},d.push(p),!0}return{move:x,resetMotion:f,get recentCount(){return d.length}}}function Nm(i,...e){return!i||e.some(t=>t&&Number.isFinite(t.distance)&&t.distance>=0)?null:{x:i.x,z:i.z}}function Fm({ray:i,plane:e,out:t,heightAt:n,opaqueDistance:s=1/0,seaY:r,x0:a,x1:o,z0:l,z1:c}){let u=()=>t.x<=a||t.x>=o||t.z<=l||t.z>=c;if(e.constant=-r,!i.intersectPlane(e,t))return null;for(let h=0;h<2;h++){if(u())return null;let d=n(t.x,t.z);if(!Number.isFinite(d)||Math.abs(d-r)>1.2)break;if(e.constant=-d,!i.intersectPlane(e,t))return null}return u()||i.origin.distanceTo(t)>s+.065?null:t}function Um({paused:i,hidden:e,settingsOpen:t,autoRotate:n,cameraIdleMs:s,targetIsCanvas:r}){return!i&&!e&&!t&&!n&&Number.isFinite(s)&&s>260&&r===!0}function Om(i,e,t){return t.some(n=>n.width>0&&n.height>0&&i>=n.left&&i<=n.right&&e>=n.top&&e<=n.bottom)}var Tt=i=>document.getElementById(i),qs=Tt("sea"),Cr=Tt("state"),L1={home:'<path d="m3 10 9-7 9 7v10H5V10"/><path d="M9 20v-7h6v7"/>',pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="m8 4 11 8-11 8z"/>',orbit:'<ellipse cx="12" cy="13" rx="9" ry="5" transform="rotate(-23 12 13)"/><path d="m17 3 2 3-4 1"/><circle cx="12" cy="13" r="1.6"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M18 18l1.5 1.5M5 19l1.4-1.4M18 6l1.5-1.5"/>',dusk:'<path d="M2 17h20M5 21h14M6 16a6 6 0 1 1 12 0M12 3v3m-9 4 2 1m14 0 2-1"/>',moon:'<path d="M19.8 15.2A8.6 8.6 0 0 1 8.8 4.1a8.8 8.8 0 1 0 11 11.1Z"/><path d="M16 3v5m-2.5-2.5h5M21 8v3m-1.5-1.5h3"/>',sliders:'<path d="M3 7h6m4 0h8M3 17h11m4 0h3"/><circle cx="11" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>',frame:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>'};function ld(i,e){i.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+L1[e]+"</svg>"}document.querySelectorAll("[data-icon]").forEach(i=>ld(i,i.dataset.icon));function N1(i){document.body.classList.add("failed"),Cr.hidden=!1,Cr.textContent="\u6682\u65F6\u65E0\u6CD5\u7ED8\u5236\u6D77\u5CB8\u3002\u6B64\u7F51\u9875\u9700\u8981 WebGL 2 \u56FE\u5F62\u652F\u6301\u3002\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u65B0\u7248\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u56FE\u5F62\u52A0\u901F\uFF1B\u82E5\u8BBE\u5907\u4E0D\u652F\u6301\uFF0C\u4ECD\u53EF\u5728\u5176\u4ED6\u8BBE\u5907\u67E5\u770B\u3002",window.__diorama={ready:!1,error:String(i)},console.error(i)}function F1(){let i=new xl({canvas:qs,antialias:!0,alpha:!1,powerPreference:"high-performance"});i.shadowMap.enabled=!0,i.shadowMap.type=_c,i.outputColorSpace=nn,i.toneMapping=Cc,i.toneMappingExposure=1.04;let e=new ir;e.background=new Qe(15198172);let t=new ys(-14,14,14,-14,.1,200),n=new Za(14677247,15910810,1.55);e.add(n);let s=new Os(16772557,2.35);s.position.set(-17,28,13),s.castShadow=!0,s.shadow.mapSize.set(1536,1536),s.shadow.normalBias=.025,s.shadow.bias=-22e-5,e.add(s,s.target);let r=_m(i.shadowMap,s.shadow),a=new Os(12905983,.66);a.position.set(14,10,-18),e.add(a);let o=new Dt(new qi(450,450),new Cn({color:15066843,roughness:1,metalness:0}));o.rotation.x=-Math.PI/2,o.position.y=Rr,o.receiveShadow=!0,e.add(o);let l=e.background,c=document.createElement("canvas"),u=document.createElement("canvas"),h=null,d="",f=om(u)?new Us(u):null;f&&(f.colorSpace=nn);let g=new Dt(new qi(78,78),new Zn({color:Gs.night.floor,map:f,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:f?.isTexture?.7:0}));g.rotation.x=-Math.PI/2,g.position.y=Rr,g.receiveShadow=!1,g.visible=!1,g.renderOrder=-1,g.userData.waterBackdrop=!0,e.add(g);let x=new Dt(g.geometry,new Cn({color:Gs.dusk.floor,roughness:1,metalness:0,map:f,transparent:!0,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.y=Rr,x.receiveShadow=!0,x.visible=!1,x.renderOrder=-1,x.userData.waterBackdrop=!0,e.add(x);let m=document.createElement("canvas"),p=lm(m,14)?new Us(m):null;p&&(p.colorSpace=nn);let b=new Dt(new qi(Ar,Ar),new Zn({color:16777215,map:p,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:p?1:0}));b.rotation.x=-Math.PI/2,b.position.y=Rr+.012,b.visible=!1,b.renderOrder=0,b.userData.waterBackdrop=!0,e.add(b);function w(we,_,H){let te=we+":"+_+"x"+H;if(te!==d){if(!(we==="night"?am:rm)(c,_,H))return e.background=l,!1;h||(h=new Us(c),h.colorSpace=nn,h.generateMipmaps=!1,h.minFilter=$t),h.needsUpdate=!0,d=te}return e.background=h,!0}function y(we,_){let H=w("dusk",we,_)&&!!f;x.visible=H,o.visible=!H,H||(e.background=l)}let R=document.createElement("canvas");R.width=R.height=128;let T=R.getContext("2d"),P=null;if(T){let we=T.createRadialGradient(64,64,10,64,64,64);we.addColorStop(0,"rgba(39,46,39,.37)"),we.addColorStop(.55,"rgba(39,46,39,.24)"),we.addColorStop(1,"rgba(39,46,39,0)"),T.fillStyle=we,T.fillRect(0,0,128,128);let _=new Dt(new qi(28*1.54,28*1.54),new Zn({map:new Us(R),transparent:!0,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.set(.3,Rr+.017,.25),e.add(_),P=_}let O=ad(),S=wp(e),v=Hp(e,i,On,{initialWaveSpeedFactor:O}),I=sm(e,On,(we,_)=>v.heightAt(we,_)),D=fm(S.ground.material,I.shadowCasters,On);S.setWaveSampler?.((we,_)=>v.heightAt(we,_));let B=xm(e,On,(we,_)=>v.heightAt(we,_));v.setSunDirection?.(s.position),v.setLightMode?.("day"),v.setPlanarReflections?.(!1);let Z=bm(S.root),W=Sm(Z);t.position.copy(W.position),t.lookAt(W.center);let k=new _l(t,qs);k.target.copy(W.center),k.enableDamping=!0,k.dampingFactor=.095,k.enablePan=!1,k.rotateSpeed=.62,k.zoomSpeed=.95,k.minPolarAngle=Math.PI*.12,k.maxPolarAngle=Math.PI*.48,k.minZoom=.68,k.maxZoom=3.5,k.autoRotateSpeed=.7,k.touches.ONE=Oi.ROTATE,k.touches.TWO=Oi.DOLLY_PAN,k.update(),k.saveState();let le=od(s,Z,o.position.y),N=pm([S.ground.material],le),be=2,Te,_e,Ie=!1,Ve="day",Xe=!1,Le=0,X=.55,oe=O,ge=!1,Ce=!1,Re="auto",V=!1,he=Em(),E=Cm(),xe=Im(),Ae=Lm();function J(){let we=Tt("fps-hud");we.hidden=!Ce,Ce&&(Tt("fps-output").value=Tm(he.fps,Ie,document.hidden))}let Y=i.getContext(),Ee=Y.getParameter(Y.MAX_VIEWPORT_DIMS),ce=Y.getParameter(Y.MAX_RENDERBUFFER_SIZE),ze=Math.min(i.capabilities.maxTextureSize,ce,Ee[0]),ke=Math.min(i.capabilities.maxTextureSize,ce,Ee[1]),Fe=matchMedia("(pointer: coarse)"),A=matchMedia("(hover: none)"),M=()=>({screenWidth:window.screen?.width,screenHeight:window.screen?.height}),q=0,L=0,K="",G=!1,pe=!0,re="",ve=null;function Se(){if(!_e)return;let we=v.refractionInfo,H=(_e.mobile?"\u89E6\u5C4F\u8BBE\u5907":"\u7535\u8111\u6D4F\u89C8\u5668")+(_e.fallbackQuality?" \xB7 \u539F\u751F\u5206\u914D\u56DE\u9000\uFF08\u6D41\u7545\uFF09":_e.gpuLimited?" \xB7 \u8BBE\u5907\u9650\u5E45":"")+(_e.mobile&&Re==="auto"&&E.scale<.995?" \xB7 \u81EA\u9002\u5E94":"")+(we&&!we.available?" \xB7 \u6C34\u4F53\u517C\u5BB9\u56DE\u9000":we&&(we.colorPrecision==="RGBA8"||!we.depthTexture)?" \xB7 \u517C\u5BB9\u7F13\u51B2":"")+(we?.available&&we.causticMode==="legacy"?" \xB7 \u5149\u6591\u517C\u5BB9\u56DE\u9000":we?.causticMode==="compact"?" \xB7 \u5149\u6591\u517C\u5BB9\u4F4E\u6863":""),te=Tt("render-device");te.textContent!==H&&(te.textContent=H);let ie=wo(i,Y),$=ie.width+" \xD7 "+ie.height,De=Tt("render-resolution");De.value!==$&&(De.value=$)}function de(){let we=Tt("stage").getBoundingClientRect(),_=devicePixelRatio||1,H=we.width||innerWidth,te=we.height||innerHeight,ie=Re==="native",$=Math.max(1,ie?H:Math.floor(H)),De=Math.max(1,ie?te:Math.floor(te)),He=Am({width:$,height:De,...M(),coarse:Fe.matches,hoverNone:A.matches,touchPoints:navigator.maxTouchPoints||0}),nt=[$,De,_,He].join("x");nt!==K&&(K=nt,E.reset(),xe.reset(),Ae.resetMotion(),he.reset(),J()),($!==q||De!==L||!Te)&&(q=$,L=De,Te=wm(t,W,q,L),Ve==="night"?w("night",q,L):Ve==="dusk"&&y(q,L));let je={width:q,height:L,dpr:_,mobile:He,quality:Re,autoScale:E.scale,maxWidth:ze,maxHeight:ke},rt=cd(je),ut=!_e||rt.ratio!==_e.ratio||rt.width!==_e.width||rt.height!==_e.height;if(ie){let St=[nt,rt.ratio].join("|");if(re===St&&_e?.quality==="native")rt=_e;else try{rt=Rm(i,rt,cd({...je,quality:"fluid"}),Y),re=St,be=2}catch(Ot){document.body.classList.add("failed"),Cr.hidden=!1,Cr.textContent="\u8BBE\u5907\u65E0\u6CD5\u5206\u914D\u539F\u751F\u6E32\u67D3\u7F13\u51B2\u3002\u8BF7\u5237\u65B0\u7F51\u9875\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u81EA\u52A8\u6863\u6216\u6D41\u7545\u6863\u3002",window.__diorama&&(window.__diorama.ready=!1),console.warn(Ot);return}ut=!1}else re="";_e=rt;let ct=Pm(_e,E.scale,V);V=ct.compact,v.setCausticQuality?.(ct,Re),document.body.classList.toggle("mobile-viewer",He),ut&&(i.setDrawingBufferSize(q,L,_e.ratio),be=2),pe=!0,Se()}function ue(){G||(G=!0,requestAnimationFrame(()=>{G=!1,de()}))}function Me(){Pe(),ue()}function Pe(){ve?.removeEventListener?.("change",Me),ve=null,Re==="native"&&(ve=matchMedia("(resolution: "+(devicePixelRatio||1)+"dppx)"),ve.addEventListener?.("change",Me))}Tt("render-quality").value="auto",Tt("render-quality").onchange=()=>{Re=Tt("render-quality").value,re="",Pe(),E.reset(),he.reset(),J(),de()};let me=Tt("dusk-reflection-experiment");me.checked=!1,v.setDuskReflectionExperiment(!1),me.onchange=()=>v.setDuskReflectionExperiment(me.checked),Tt("fps-toggle").checked=!1,Tt("fps-toggle").onchange=()=>{Ce=Tt("fps-toggle").checked,J()},J(),de(),addEventListener("resize",ue,{passive:!0}),addEventListener("orientationchange",ue,{passive:!0}),window.visualViewport?.addEventListener("resize",ue,{passive:!0}),Fe.addEventListener?.("change",ue),A.addEventListener?.("change",ue);let Be=Tt("fullscreen-button");document.fullscreenEnabled&&document.documentElement.requestFullscreen&&(Be.hidden=!1,Be.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(we){Be.textContent="\u65E0\u6CD5\u5F00\u542F\u5168\u5C4F",console.warn(we)}},document.addEventListener("fullscreenchange",()=>{Be.textContent=document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F\u89C2\u770B",ue()}));let F=(we,_)=>Tt(we).setAttribute("aria-pressed",String(_)),z=()=>!Tt("panel").hidden;function Q(we){Tt("panel").hidden=!we,Tt("controls").setAttribute("aria-expanded",String(we))}Tt("controls").onclick=()=>Q(!z()),Tt("hide").onclick=()=>{Xe=!Xe,document.body.classList.toggle("clean",Xe),F("hide",Xe),Tt("hide").querySelector("span").textContent=Xe?"\u754C\u9762":"\u51C0\u89C8",Xe&&Q(!1)},Tt("reset").onclick=()=>{ge=!1,k.autoRotate=!1,F("orbit",!1),k.enableDamping=!1,k.reset(),k.target.copy(W.center),t.position.copy(W.position),t.zoom=1,t.updateProjectionMatrix(),k.update(),k.enableDamping=!0},Tt("pause").onclick=()=>{Ie=!Ie,r.invalidate(),he.reset(),E.clearHistory(),xe.reset(),Ae.resetMotion(),J(),F("pause",Ie),Tt("pause").querySelector("span").textContent=Ie?"\u7EE7\u7EED":"\u6682\u505C",ld(Tt("pause").querySelector("i"),Ie?"play":"pause")},Tt("orbit").onclick=()=>{ge=!ge,k.autoRotate=ge,F("orbit",ge)};function ne(we){r.invalidate(),Ve=we;let _=Gs[we],H=we==="night";document.body.classList.toggle("night",we==="dusk"),document.body.classList.toggle("moonlight",H);let te=Tt("light"),ie=Gs[nd(we)];te.querySelector("span").textContent=_.label,ld(te.querySelector("i"),_.icon),te.title="\u5F53\u524D"+_.label+"\uFF0C\u5207\u6362\u81F3"+ie.label,te.setAttribute("aria-label",te.title),n.color.setHex(_.hemi),n.groundColor.setHex(_.ground),n.intensity=_.hemiPower,s.color.setHex(_.sun),s.intensity=_.sunPower,s.position.set(..._.direction),s.shadow.intensity=H?cm:1,a.color.setHex(_.rim),a.intensity=_.rimPower,le=od(s,Z,Rr),N.setLightMode(we,le),o.visible=!H,x.visible=!1,g.visible=H,b.visible=H,P&&(P.visible=!H),l.setHex(_.background),o.material.color.setHex(_.floor),H?w("night",q,L):we==="dusk"?y(q,L):e.background=l,document.querySelector('meta[name="theme-color"]')?.setAttribute("content",H?"#06090e":we==="dusk"?"#8b97b1":"#e7e7dc"),D.setLightMode(we),v.setLightMode?.(we),v.setSunDirection?.(s.position),B.setLightMode(we),be=2}Tt("light").onclick=()=>ne(nd(Ve)),Tt("wind").oninput=()=>{X=Number(Tt("wind").value)/100,Tt("windval").value=Math.round(X*100)+"%",v.setWind(X)},v.setWind(X),ym({input:Tt("wave-speed"),output:Tt("wave-speed-value"),reset:Tt("wave-speed-reset"),initialSpeed:O,onChange:we=>{oe=we,v.setWaveSpeedFactor(we)}}),addEventListener("keydown",we=>{we.repeat||we.ctrlKey||we.metaKey||we.altKey||["INPUT","TEXTAREA","SELECT","BUTTON","A","SUMMARY"].includes(we.target.tagName)||(we.code==="KeyH"&&Tt("hide").click(),we.code==="KeyR"&&Tt("reset").click(),we.code==="Space"&&(we.preventDefault(),Tt("pause").click()),we.code==="Escape"&&Q(!1))});let ae=new cr,se=new Vn(new U(0,1,0),-0),ye=new U,Ue=0,Ge=0,st=0,ft=performance.now(),et=()=>{ft=performance.now(),Ae.resetMotion()};for(let we of["start","change","end"])k.addEventListener(we,et);let Ft=[...document.querySelectorAll(".hud,.quiet,#state")],jt=we=>Om(we.clientX,we.clientY,Ft.map(_=>_.getBoundingClientRect()));function kt(we){let _=qs.getBoundingClientRect();if(_.width<1||_.height<1||we.clientX<_.left||we.clientX>_.right||we.clientY<_.top||we.clientY>_.bottom)return null;let H=new tt((we.clientX-_.left)/_.width*2-1,1-(we.clientY-_.top)/_.height*2);return t.updateMatrixWorld(),ae.setFromCamera(H,t),{camera:t,viewportHeight:_.height,pointerType:we.pointerType,ndc:H,screen:H}}function Jt(we){return Fm({ray:ae.ray,plane:se,out:ye,heightAt:v.heightAt,opaqueDistance:we,seaY:0,x0:-14,x1:14,z0:-14,z1:14})}function xn(we){if(jt(we))return null;let _=kt(we);if(!_)return null;let H=S.occlusionDistance?.(ae)??1/0,te=Jt(H);if(!te)return null;let ie=S.pickInteraction?.(ae),$=I.pick?.(ae.ray,_);return Nm(te,ie,$)}qs.addEventListener("pointermove",we=>{let _=performance.now(),H=Um({paused:Ie,hidden:document.hidden,settingsOpen:z(),autoRotate:ge,cameraIdleMs:_-ft,targetIsCanvas:we.target===qs});Ae.move(we,{now:_,allowed:H,resolve:()=>xn(we),emit:te=>v.hoverRipple?.(te.x,te.z)===!0})&&st++},{passive:!0}),qs.addEventListener("pointerleave",()=>Ae.resetMotion(),{passive:!0}),qs.addEventListener("pointerdown",we=>{Ae.resetMotion();let _=z();xe.start(we,_),_&&Q(!1)},{capture:!0}),addEventListener("pointermove",we=>xe.move(we),{capture:!0,passive:!0}),addEventListener("pointercancel",we=>{xe.cancel(we),Ae.resetMotion()},{capture:!0,passive:!0}),addEventListener("blur",()=>{xe.reset(),Ae.resetMotion()}),addEventListener("pointerup",we=>{if(!xe.finish(we)||Ie||document.hidden)return;let _=kt(we);if(!_)return;let H=1/0,te=null,ie=null;try{H=S.occlusionDistance?.(ae)??1/0,te=S.pickInteraction?.(ae)??null}catch(He){console.warn("Terrain interaction unavailable:",He)}try{ie=I.pick?.(ae.ray,_)??null}catch(He){console.warn("Life interaction unavailable:",He)}let $=[{hit:te,activate:He=>S.triggerInteraction?.(He,Le)??!1},{hit:ie,activate:He=>I.activate?.(He)??!1}];try{if(Dm($,H)){Ge++;return}}catch(He){console.warn("Interaction cancelled:",He)}let De=Jt(H);De&&v.disturb(De.x,De.z)!==!1&&Ue++},{capture:!0,passive:!0});let dn=0,xi=0,ei=performance.now(),Hi=0;document.addEventListener("visibilitychange",()=>{ei=performance.now(),he.reset(),E.clearHistory(),xe.reset(),Ae.resetMotion(),J()});let hi={ready:!0,threeRevision:"180",camera:t,scene:e,renderer:i,terrain:S,water:v,life:I,windStreaks:B,controls:k,get state(){return{paused:Ie,duskReflectionExperiment:v.duskReflectionExperiment,evening:Ve==="dusk",night:Ve==="night",lightMode:Ve,wind:X,waveSpeed:oe,waveSpeedInfo:v.waveSpeedInfo,windStreaks:B.info,auto:ge,t:Le,taps:Ue,interactionHits:Ge,hoverRipples:st,frames:dn,refractionFrames:Hi,width:q,height:L,profile:{..._e},refraction:v.refractionInfo??null,caustics:v.causticInfo??null,causticAutoCompact:V,pixelRatio:i.getPixelRatio(),drawingBufferWidth:wo(i,Y).width,drawingBufferHeight:wo(i,Y).height,shadowProjection:{...le},shadowMapSize:s.shadow.mapSize.toArray(),pausedShadowCache:r.info,world:{x:[-14,14],z:[-14,14],baseY:-8.5,seaY:0,cell:.2,grid:Gt},frame:{...Te,center:W.center.toArray(),bounds:[Z.min.toArray(),Z.max.toArray()]},frameMs:he.frameMs,fps:he.fps,fpsHud:Ce,drawCalls:i.info.render.calls,triangles:i.info.render.triangles}}};window.__diorama=hi,qs.addEventListener("webglcontextlost",we=>{we.preventDefault(),document.body.classList.add("failed"),Cr.hidden=!1,Cr.textContent="\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u4E2D\u65AD\u3002\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\uFF1B\u82E5\u624B\u673A\u8F83\u6162\uFF0C\u53EF\u5728\u8BBE\u7F6E\u9009\u62E9\u6D41\u7545\u6863\u3002",hi.ready=!1,he.reset(),J()});let Ln=()=>v.captureRefraction(t,be>0,S.withNativeRefractionProps),zn=()=>S.withRefractionProps?S.withRefractionProps(Ln):Ln(),ui=()=>B.withRefractionProps(zn),Es=()=>i.render(e,t),as=we=>{if(!hi.ready)return;if(requestAnimationFrame(as),document.hidden){ei=we;return}xi=Math.max(0,we-ei),ei=we;let _=Math.min(.05,xi*.001);if(k.autoRotate=ge&&!Ie,k.update(_),Ie||(Le+=_,v.update?.(_,Le),S.update?.(_,Le),I.update?.(_,Le),D.update(),B.update(_,Le,X,Ve)),v.captureRefraction){let H=Ve==="dusk"&&x.visible?hm(e,l,o,x,ui):ui();H&&(Hi++,be=Math.max(0,be-1)),(pe||Ie&&H)&&(pe=!1,Se())}r.render(Ie,Es),dn++,dn===1&&(Cr.hidden=!0,Se()),!Ie&&he.sample(we)&&(E.observe(he.frameMs,we,_e)&&(de(),he.reset()),J(),Se())};requestAnimationFrame(as)}try{F1()}catch(i){N1(i)}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
