var Ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xd=0,xh=1,qd=2;var _h=1,pc=2,qi=3,Hn=0,Kn=1,ln=2,xs=0,di=1,Ko=2,vh=3,yh=4,mc=5,Ri=100,Yd=101,Zd=102,Kd=103,jd=104,Jd=200,sr=201,$d=202,Qd=203,Ka=204,ja=205,ef=206,tf=207,nf=208,sf=209,rf=210,of=211,af=212,cf=213,lf=214,gc=0,xc=1,_c=2,Ys=3,vc=4,yc=5,Mc=6,bc=7,Mh=0,hf=1,uf=2,_s=0,df=1,ff=2,pf=3,Sc=4,mf=5,gf=6,xf=7,rh="attached",_f="detached",bh=300,rr=301,or=302,Ec=303,wc=304,jo=306,zi=1e3,Oi=1001,Hr=1002,cn=1003,Tc=1004;var ar=1005;var jt=1006,no=1007;var pi=1008;var Ln=1009,Sh=1010,Eh=1011,io=1012,Ac=1013,Yi=1014,ai=1015,Zi=1016,Rc=1017,Cc=1018,so=1020,wh=35902,Th=35899,Ah=1021,Rh=1022,Nn=1023,Vr=1026,ro=1027,oo=1028,Pc=1029,Ch=1030,Ic=1031;var Dc=1033,Jo=33776,$o=33777,Qo=33778,ea=33779,Lc=35840,Nc=35841,Fc=35842,Uc=35843,Oc=36196,Bc=37492,zc=37496,kc=37808,Hc=37809,Vc=37810,Gc=37811,Wc=37812,Xc=37813,qc=37814,Yc=37815,Zc=37816,Kc=37817,jc=37818,Jc=37819,$c=37820,Qc=37821,el=36492,tl=36494,nl=36495,il=36283,sl=36284,rl=36285,ol=36286;var Zs=2300,Ks=2301,Za=2302,oh=2400,ah=2401,ch=2402,vf=2500;var Ph=0,ta=1,ao=2,yf=3200,Mf=3201;var Ih=0,bf=1,Li="",en="srgb",Dn="srgb-linear",Ro="linear",Gt="srgb";var qs=7680;var lh=519,Sf=512,Ef=513,wf=514,Dh=515,Tf=516,Af=517,Rf=518,Cf=519,Ja=35044,tn=35048;var Lh="300 es",Ti=2e3,Co=2001;var ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ad=1234567,To=Math.PI/180,js=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function Nh(i,e){return(i%e+e)%e}function Pm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Im(i,e,t){return i!==e?(t-i)/(e-i):0}function Ao(i,e,t){return(1-t)*i+t*e}function Dm(i,e,t,n){return Ao(i,e,1-Math.exp(-t*n))}function Lm(i,e=1){return e-Math.abs(Nh(i,e*2)-e)}function Nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Um(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Om(i,e){return i+Math.random()*(e-i)}function Bm(i){return i*(.5-Math.random())}function zm(i){i!==void 0&&(ad=i);let e=ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function km(i){return i*To}function Hm(i){return i*js}function Vm(i){return(i&i-1)===0&&i!==0}function Gm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var na={DEG2RAD:To,RAD2DEG:js,generateUUID:Ai,clamp:At,euclideanModulo:Nh,mapLinear:Pm,inverseLerp:Im,lerp:Ao,damp:Dm,pingpong:Lm,smoothstep:Nm,smootherstep:Fm,randInt:Um,randFloat:Om,randFloatSpread:Bm,seededRandom:zm,degToRad:km,radToDeg:Hm,isPowerOfTwo:Vm,ceilPowerOfTwo:Gm,floorPowerOfTwo:Wm,setQuaternionFromProperEuler:Xm,normalize:Vt,denormalize:wi},et=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==g){let m=1-a,p=c*d+l*f+u*g+h*x,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let A=Math.sqrt(S),w=Math.atan2(A,p*M);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let _=a*M;if(c=c*m+d*_,l=l*m+f*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new F,cd=new pn,bt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],S=s[4],_=s[7],A=s[2],w=s[5],P=s[8];return r[0]=o*x+a*M+c*A,r[3]=o*m+a*S+c*w,r[6]=o*p+a*_+c*P,r[1]=l*x+u*M+h*A,r[4]=l*m+u*S+h*w,r[7]=l*p+u*_+h*P,r[2]=d*x+f*M+g*A,r[5]=d*m+f*S+g*w,r[8]=d*p+f*_+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ll.makeScale(e,t)),this}rotate(e){return this.premultiply(Ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new bt;function Fh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){let i=Gr("canvas");return i.style.display="block",i}var ld={};function Wr(i){i in ld||(ld[i]=!0,console.warn(i))}function If(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var hd=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){let i={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gt&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dn]:{primaries:e,whitePoint:n,transfer:Ro,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Dt=qm();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tr,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tr===void 0&&(Tr=Gr("canvas")),Tr.width=e.width,Tr.height=e.height;let s=Tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ym=0,Xr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zm=0,Fl=new F,xn=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=jt,o=pi,a=Nn,c=Ln,l=i.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Ai(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=bh;xn.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,_=(f+1)/2,A=(p+1)/2,w=(u+d)/4,P=(h+x)/4,N=(g+m)/4;return S>_&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=P/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=N/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=P/r,s=N/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new xn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Po=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),wa.subVectors(this.max,_o),Ar.subVectors(e.a,_o),Rr.subVectors(e.b,_o),Cr.subVectors(e.c,_o),Es.subVectors(Rr,Ar),ws.subVectors(Cr,Rr),Vs.subVectors(Ar,Cr);let t=[0,-Es.z,Es.y,0,-ws.z,ws.y,0,-Vs.z,Vs.y,Es.z,0,-Es.x,ws.z,0,-ws.x,Vs.z,0,-Vs.x,-Es.y,Es.x,0,-ws.y,ws.x,0,-Vs.y,Vs.x,0];return!Ul(t,Ar,Rr,Cr,wa)||(t=[1,0,0,0,1,0,0,0,1],!Ul(t,Ar,Rr,Cr,wa))?!1:(Ta.crossVectors(Es,ws),t=[Ta.x,Ta.y,Ta.z],Ul(t,Ar,Rr,Cr,wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new F,new F,new F,new F,new F,new F,new F,new F],bi=new F,Ea=new Rn,Ar=new F,Rr=new F,Cr=new F,Es=new F,ws=new F,Vs=new F,_o=new F,wa=new F,Ta=new F,Gs=new F;function Ul(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),c=e.dot(Gs),l=t.dot(Gs),u=n.dot(Gs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Km=new Rn,vo=new F,Ol=new F,ni=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Km.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(Ol)),this.expandByPoint(vo.copy(e.center).sub(Ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rs=new F,Bl=new F,Aa=new F,Ts=new F,zl=new F,Ra=new F,kl=new F,fi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bl.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Ts.copy(this.origin).sub(Bl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=Ts.dot(this.direction),c=-Ts.dot(Aa),l=Ts.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Bl).addScaledVector(Aa,d),f}intersectSphere(e,t){rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,s,r){zl.subVectors(t,e),Ra.subVectors(n,e),kl.crossVectors(zl,Ra);let o=this.direction.dot(kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ts.subVectors(this.origin,e);let c=a*this.direction.dot(Ra.crossVectors(Ts,Ra));if(c<0)return null;let l=a*this.direction.dot(zl.cross(Ts));if(l<0||c+l>o)return null;let u=-a*Ts.dot(kl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Pr.setFromMatrixColumn(e,0).length(),r=1/Pr.setFromMatrixColumn(e,1).length(),o=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jm,e,Jm)}lookAt(e,t,n){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),As.crossVectors(n,hi),As.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),As.crossVectors(n,hi)),As.normalize(),Ca.crossVectors(hi,As),s[0]=As.x,s[4]=Ca.x,s[8]=hi.x,s[1]=As.y,s[5]=Ca.y,s[9]=hi.y,s[2]=As.z,s[6]=Ca.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],S=n[7],_=n[11],A=n[15],w=s[0],P=s[4],N=s[8],b=s[12],v=s[1],I=s[5],D=s[9],B=s[13],W=s[2],O=s[6],V=s[10],ee=s[14],z=s[3],pe=s[7],me=s[11],ye=s[15];return r[0]=o*w+a*v+c*W+l*z,r[4]=o*P+a*I+c*O+l*pe,r[8]=o*N+a*D+c*V+l*me,r[12]=o*b+a*B+c*ee+l*ye,r[1]=u*w+h*v+d*W+f*z,r[5]=u*P+h*I+d*O+f*pe,r[9]=u*N+h*D+d*V+f*me,r[13]=u*b+h*B+d*ee+f*ye,r[2]=g*w+x*v+m*W+p*z,r[6]=g*P+x*I+m*O+p*pe,r[10]=g*N+x*D+m*V+p*me,r[14]=g*b+x*B+m*ee+p*ye,r[3]=M*w+S*v+_*W+A*z,r[7]=M*P+S*I+_*O+A*pe,r[11]=M*N+S*D+_*V+A*me,r[15]=M*b+S*B+_*ee+A*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*d+s*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=h*m*l-x*d*l+x*c*f-a*m*f-h*c*p+a*d*p,S=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,_=u*x*l-g*h*l+g*a*f-o*x*f-u*a*p+o*h*p,A=g*h*c-u*x*c-g*a*d+o*x*d+u*a*m-o*h*m,w=t*M+n*S+s*_+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=M*P,e[1]=(x*d*r-h*m*r-x*s*f+n*m*f+h*s*p-n*d*p)*P,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*P,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*P,e[4]=S*P,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*P,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*P,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*P,e[8]=_*P,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*P,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*P,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*P,e[12]=A*P,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*P,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*P,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,x=o*u,m=o*h,p=a*h,M=c*l,S=c*u,_=c*h,A=n.x,w=n.y,P=n.z;return s[0]=(1-(x+p))*A,s[1]=(f+_)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+S)*P,s[9]=(m-M)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),a=Pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Si.copy(this);let l=1/r,u=1/o,h=1/a;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,t.setFromRotationMatrix(Si),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ti,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Ti)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Co)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ti,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Ti)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Co)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pr=new F,Si=new ut,jm=new F(0,0,0),Jm=new F(1,1,1),As=new F,Ca=new F,hi=new F,dd=new ut,fd=new pn,Ci=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(At(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$m=0,pd=new F,Ir=new pn,os=new ut,Pa=new F,yo=new F,Qm=new F,eg=new pn,md=new F(1,0,0),gd=new F(0,1,0),xd=new F(0,0,1),_d={type:"added"},tg={type:"removed"},Dr={type:"childadded",child:null},Hl={type:"childremoved",child:null},Jt=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Ci,n=new pn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new bt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(md,e)}rotateY(e){return this.rotateOnAxis(gd,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return pd.copy(e).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(md,e)}translateY(e){return this.translateOnAxis(gd,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(yo,Pa,this.up):os.lookAt(Pa,yo,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(os),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tg),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,Qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,eg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Jt.DEFAULT_UP=new F(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new F,as=new F,Vl=new F,cs=new F,Lr=new F,Nr=new F,vd=new F,Gl=new F,Wl=new F,Xl=new F,ql=new vt,Yl=new vt,Zl=new vt,Ps=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ei.subVectors(s,t),as.subVectors(n,t),Vl.subVectors(e,t);let o=Ei.dot(Ei),a=Ei.dot(as),c=Ei.dot(Vl),l=as.dot(as),u=as.dot(Vl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,cs.x),c.addScaledVector(o,cs.y),c.addScaledVector(a,cs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ql.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),ql.fromBufferAttribute(e,t),Yl.fromBufferAttribute(e,n),Zl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ql,r.x),o.addScaledVector(Yl,r.y),o.addScaledVector(Zl,r.z),o}static isFrontFacing(e,t,n,s){return Ei.subVectors(n,t),as.subVectors(e,t),Ei.cross(as).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Ei.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,n),Nr.subVectors(r,n),Gl.subVectors(e,n);let c=Lr.dot(Gl),l=Nr.dot(Gl);if(c<=0&&l<=0)return t.copy(n);Wl.subVectors(e,s);let u=Lr.dot(Wl),h=Nr.dot(Wl);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Lr,o);Xl.subVectors(e,r);let f=Lr.dot(Xl),g=Nr.dot(Xl);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Nr,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return vd.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(vd,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Lr,o).addScaledVector(Nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Dt.workingColorSpace){if(e=Nh(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Kl(o,r,e+1/3),this.g=Kl(o,r,e),this.b=Kl(o,r,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=Df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Dt.workingToColorSpace(zn.copy(this),e),Math.round(At(zn.r*255,0,255))*65536+Math.round(At(zn.g*255,0,255))*256+Math.round(At(zn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(zn.copy(this),t);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=en){Dt.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,s=zn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+t,Rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rs),e.getHSL(Ia);let n=Ao(Rs.h,Ia.h,t),s=Ao(Rs.s,Ia.s,t),r=Ao(Rs.l,Ia.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Qe;Qe.NAMES=Df;var ng=0,ii=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=di,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=ja,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==di&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zn=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var fn=new F,Da=new et,ig=0,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ig++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ja,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ja&&(e.usage=this.usage),e}};var Io=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Do=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Lt=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},sg=0,mi=new ut,jl=new Jt,Fr=new F,ui=new Rn,Mo=new Rn,Tn=new F,Nt=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fh(e)?Do:Io)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return jl.lookAt(e),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(ui.min,Mo.min),ui.expandByPoint(Tn),Tn.addVectors(ui.max,Mo.max),ui.expandByPoint(Tn)):(ui.expandByPoint(Mo.min),ui.expandByPoint(Mo.max))}ui.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Tn.fromBufferAttribute(a,l),c&&(Fr.fromBufferAttribute(e,l),Tn.add(Fr)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new F,c[N]=new F;let l=new F,u=new F,h=new F,d=new et,f=new et,g=new et,x=new F,m=new F;function p(N,b,v){l.fromBufferAttribute(n,N),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,v),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),a[N].add(x),a[b].add(x),a[v].add(x),c[N].add(m),c[b].add(m),c[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let N=0,b=M.length;N<b;++N){let v=M[N],I=v.start,D=v.count;for(let B=I,W=I+D;B<W;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new F,_=new F,A=new F,w=new F;function P(N){A.fromBufferAttribute(s,N),w.copy(A);let b=a[N];S.copy(b),S.sub(A.multiplyScalar(A.dot(b))).normalize(),_.crossVectors(w,b);let I=_.dot(c[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,I)}for(let N=0,b=M.length;N<b;++N){let v=M[N],I=v.start,D=v.count;for(let B=I,W=I+D;B<W;B+=3)P(e.getX(B+0)),P(e.getX(B+1)),P(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,u=new F,h=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new yt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yd=new ut,Ws=new fi,La=new ni,Md=new F,Na=new F,Fa=new F,Ua=new F,Jl=new F,Oa=new F,bd=new F,Ba=new F,Ut=class extends Jt{constructor(e=new Nt,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Jl.fromBufferAttribute(h,e),o?Oa.addScaledVector(Jl,u):Oa.addScaledVector(Jl.sub(t),u))}t.add(Oa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),!(La.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(La,Md)===null||Ws.origin.distanceToSquared(Md)>(e.far-e.near)**2))&&(yd.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(yd),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,A=S;_<A;_+=3){let w=a.getX(_),P=a.getX(_+1),N=a.getX(_+2);s=za(this,p,e,n,l,u,h,w,P,N),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);s=za(this,o,e,n,l,u,h,M,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,A=S;_<A;_+=3){let w=_,P=_+1,N=_+2;s=za(this,p,e,n,l,u,h,w,P,N),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,S=m+1,_=m+2;s=za(this,o,e,n,l,u,h,M,S,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function rg(i,e,t,n,s,r,o,a){let c;if(e.side===Kn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Hn,a),c===null)return null;Ba.copy(a),Ba.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ba);return l<t.near||l>t.far?null:{distance:l,point:Ba.clone(),object:i}}function za(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Na),i.getVertexPosition(c,Fa),i.getVertexPosition(l,Ua);let u=rg(i,e,t,n,Na,Fa,Ua,bd);if(u){let h=new F;Ps.getBarycoord(bd,Na,Fa,Ua,h),s&&(u.uv=Ps.getInterpolatedAttribute(s,a,c,l,h,new et)),r&&(u.uv1=Ps.getInterpolatedAttribute(r,a,c,l,h,new et)),o&&(u.normal=Ps.getInterpolatedAttribute(o,a,c,l,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};Ps.getNormal(Na,Fa,Ua,d.normal),u.face=d,u.barycoord=h}return u}var Yr=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(h,2));function g(x,m,p,M,S,_,A,w,P,N,b){let v=_/P,I=A/N,D=_/2,B=A/2,W=w/2,O=P+1,V=N+1,ee=0,z=0,pe=new F;for(let me=0;me<V;me++){let ye=me*I-B;for(let Be=0;Be<O;Be++){let He=Be*v-D;pe[x]=He*M,pe[m]=ye*S,pe[p]=W,l.push(pe.x,pe.y,pe.z),pe[x]=0,pe[m]=0,pe[p]=w>0?1:-1,u.push(pe.x,pe.y,pe.z),h.push(Be/P),h.push(1-me/N),ee+=1}}for(let me=0;me<N;me++)for(let ye=0;ye<P;ye++){let Be=d+ye+O*me,He=d+ye+O*(me+1),Ze=d+(ye+1)+O*(me+1),Ne=d+(ye+1)+O*me;c.push(Be,He,Ne),c.push(He,Ze,Ne),z+=6}a.addGroup(f,z,b),f+=z,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let s in n)e[s]=n[s]}return e}function og(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var Lf={clone:cr,merge:Vn},ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ag,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Js=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cs=new F,Sd=new et,Ed=new et,An=class extends Js{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,Sd,Ed),t.subVectors(Ed,Sd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,Or=1,tc=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Ur,Or,e,t);s.layers=this.layers,this.add(s);let r=new An(Ur,Or,e,t);r.layers=this.layers,this.add(r);let o=new An(Ur,Or,e,t);o.layers=this.layers,this.add(o);let a=new An(Ur,Or,e,t);a.layers=this.layers,this.add(a);let c=new An(Ur,Or,e,t);c.layers=this.layers,this.add(c);let l=new An(Ur,Or,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Lo=class extends xn{constructor(e=[],t=rr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nc=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Lo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yr(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kn,blending:xs});r.uniforms.tEquirect.value=t;let o=new Ut(s,r),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=jt),new tc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},an=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lg={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var $s=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ja,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yn=new F,jr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var wd=new F,Td=new vt,Ad=new vt,hg=new F,Rd=new ut,ka=new F,$l=new ni,Cd=new ut,Ql=new fi,No=class extends Ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rh,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ka),this.boundingBox.expandByPoint(ka)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ka),this.boundingSphere.expandByPoint(ka)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$l.copy(this.boundingSphere),$l.applyMatrix4(s),e.ray.intersectsSphere($l)!==!1&&(Cd.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(Cd),!(this.boundingBox!==null&&Ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ql)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_f?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Td.fromBufferAttribute(s.attributes.skinIndex,e),Ad.fromBufferAttribute(s.attributes.skinWeight,e),wd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ad.getComponent(r);if(o!==0){let a=Td.getComponent(r);Rd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(hg.copy(wd).applyMatrix4(Rd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Jr=class extends Jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},si=class extends xn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=cn,u=cn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pd=new ut,ug=new ut,Fo=class i{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ug;Pd.multiplyMatrices(a,t[r]),Pd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new si(t,e,e,Nn,ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Jr),this.bones.push(o),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Pi=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Br=new ut,Id=new ut,Ha=[],Dd=new Rn,dg=new ut,bo=new Ut,So=new ni,us=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Dd.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(Dd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),So.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(So)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),e.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),Id.multiplyMatrices(n,Br),bo.matrixWorld=Id,bo.raycast(e,Ha);for(let o=0,a=Ha.length;o<a;o++){let c=Ha[o];c.instanceId=r,c.object=this,t.push(c)}Ha.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(s*this.count),s,this.count,oo,ai));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},eh=new F,fg=new F,pg=new bt,kn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=eh.subVectors(n,t).cross(fg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(eh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pg.getNormalMatrix(e),s=this.coplanarPoint(eh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new ni,mg=new et(.5,.5),Va=new F,$r=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],S=r[13],_=r[14],A=r[15];if(s[0].setComponents(l-o,f-u,p-g,A-M).normalize(),s[1].setComponents(l+o,f+u,p+g,A+M).normalize(),s[2].setComponents(l+a,f+h,p+x,A+S).normalize(),s[3].setComponents(l-a,f-h,p-x,A-S).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,p-m,A-_).normalize();else if(s[4].setComponents(l-c,f-d,p-m,A-_).normalize(),t===Ti)s[5].setComponents(l+c,f+d,p+m,A+_).normalize();else if(t===Co)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=mg.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Va.x=s.normal.x>0?e.max.x:e.min.x,Va.y=s.normal.y>0?e.max.y:e.min.y,Va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qr=class extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ic=new F,sc=new F,Ld=new ut,Eo=new fi,Ga=new ni,th=new F,Nd=new F,Qs=class extends Jt{constructor(e=new Nt,t=new Qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ic.fromBufferAttribute(t,s-1),sc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ic.distanceTo(sc);e.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;Ld.copy(s).invert(),Eo.copy(e.ray).applyMatrix4(Ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=u.getX(x),M=u.getX(x+1),S=Wa(this,e,Eo,c,p,M,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=Wa(this,e,Eo,c,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=Wa(this,e,Eo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Wa(this,e,Eo,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ic.fromBufferAttribute(a,s),sc.fromBufferAttribute(a,r),t.distanceSqToSegment(ic,sc,th,Nd)>n)return;th.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(th);if(!(l<e.near||l>e.far))return{distance:l,point:Nd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Fd=new F,Ud=new F,Uo=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Fd.fromBufferAttribute(t,s),Ud.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fd.distanceTo(Ud);e.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Oo=class extends Qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Is=class extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Od=new ut,hh=new fi,Xa=new ni,qa=new F,Ii=class extends Jt{constructor(e=new Nt,t=new Is){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;Od.copy(s).invert(),hh.copy(e.ray).applyMatrix4(Od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);qa.fromBufferAttribute(h,m),Bd(qa,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)qa.fromBufferAttribute(h,g),Bd(qa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bd(i,e,t,n,s,r,o){let a=hh.distanceSqToPoint(i);if(a<t){let c=new F;hh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ds=class extends xn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},er=class extends xn{constructor(e,t,n=Yi,s,r,o,a=cn,c=cn,l,u=Vr,h=1){if(u!==Vr&&u!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bo=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var zo=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Lt(h,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(f,2));function M(){let _=new F,A=new F,w=0,P=(t-e)/n;for(let N=0;N<=r;N++){let b=[],v=N/r,I=v*(t-e)+e;for(let D=0;D<=s;D++){let B=D/s,W=B*c+a,O=Math.sin(W),V=Math.cos(W);A.x=I*O,A.y=-v*n+m,A.z=I*V,h.push(A.x,A.y,A.z),_.set(O,P,V).normalize(),d.push(_.x,_.y,_.z),f.push(B,1-v),b.push(g++)}x.push(b)}for(let N=0;N<s;N++)for(let b=0;b<r;b++){let v=x[b][N],I=x[b+1][N],D=x[b+1][N+1],B=x[b][N+1];(e>0||b!==0)&&(u.push(v,I,B),w+=3),(t>0||b!==r-1)&&(u.push(I,D,B),w+=3)}l.addGroup(p,w,0),p+=w}function S(_){let A=g,w=new et,P=new F,N=0,b=_===!0?e:t,v=_===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let I=g;for(let D=0;D<=s;D++){let W=D/s*c+a,O=Math.cos(W),V=Math.sin(W);P.x=b*V,P.y=m*v,P.z=b*O,h.push(P.x,P.y,P.z),d.push(0,v,0),w.x=O*.5+.5,w.y=V*.5*v+.5,f.push(w.x,w.y),g++}for(let D=0;D<s;D++){let B=A+D,W=I+D;_===!0?u.push(W,W+1,B):u.push(W+1,W,B),N+=3}l.addGroup(p,N,_===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hi=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let M=p*d-o;for(let S=0;S<l;S++){let _=S*h-r;g.push(_,-M,0),x.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let S=M+l*p,_=M+l*(p+1),A=M+1+l*(p+1),w=M+1+l*p;f.push(S,_,w),f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ko=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new F,d=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],S=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let w=A/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+S*a),h.y=e*Math.cos(o+S*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+S*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(w+_,1-S),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let S=u[p][M+1],_=u[p][M],A=u[p+1][M],w=u[p+1][M+1];(p!==0||o>0)&&f.push(S,_,w),(p!==n-1||c<Math.PI)&&f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ri=class extends Cn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var rc=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ya(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function zd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Nf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ah:r=e,a=2*t-n;break;case ch:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ah:o=e,c=2*n-t;break;case ch:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+M*o[l+A]+S*o[c+A]+_*o[h+A];return r}},cc=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},lc=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ac(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&gg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Ks;var fs=class extends oi{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Zs;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Ho.prototype.ValueTypeName="color";var Vi=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Vi.prototype.ValueTypeName="number";var hc=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)pn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Gi=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}};Gi.prototype.ValueTypeName="quaternion";Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends oi{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Zs;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Wi.prototype.ValueTypeName="vector";var Vo=class{constructor(e="",t=-1,n=[],s=vf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(vg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(oi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=xg(c);c=zd(c,1,u),l=zd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Vi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];Nf(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let S=d[g];m.push(S.time),p.push(S.morphTarget===x?1:0)}s.push(new Vi(".morphTargetInfluence["+x+"]",m,p))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(Wi,f+".position",d,"pos",s),n(Gi,f+".quaternion",d,"rot",s),n(Wi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _g(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vi;case"vector":case"vector2":case"vector3":case"vector4":return Wi;case"color":return Ho;case"quaternion":return Gi;case"bool":case"boolean":return fs;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function vg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_g(i.type);if(i.times===void 0){let t=[],n=[];Nf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},uc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ff=new uc,Xi=class{constructor(e){this.manager=e!==void 0?e:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls={},uh=class extends Error{constructor(e,t){super(e),this.response=t}},eo=class extends Xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Bi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ls[e]!==void 0){ls[e].push({onLoad:t,onProgress:n,onError:s});return}ls[e]=[],ls[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ls[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){M();function M(){h.read().then(({done:S,value:_})=>{if(S)p.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,P=u.length;w<P;w++){let N=u[w];N.onProgress&&N.onProgress(A)}p.enqueue(_),M()}},S=>{p.error(S)})}}});return new Response(m)}else throw new uh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Bi.add(`file:${e}`,l);let u=ls[e];delete ls[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=ls[e];if(u===void 0)throw this.manager.itemError(e),l;delete ls[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var zr=new WeakMap,dc=class extends Xi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Bi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=zr.get(o);h===void 0&&(h=[],zr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Gr("img");function c(){u(),t&&t(this);let h=zr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}zr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Bi.remove(`image:${e}`);let d=zr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}zr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var tr=class extends Xi{constructor(e){super(e)}load(e,t,n,s){let r=new xn,o=new dc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},nr=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Go=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nh=new ut,kd=new F,Hd=new F,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(kd),Hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hd),t.updateMatrixWorld(),nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dh=class extends Wo{constructor(){super(new An(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xo=class extends nr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vd=new ut,wo=new F,ih=new F,fh=class extends Wo{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wo.setFromMatrixPosition(e.matrixWorld),n.position.copy(wo),ih.copy(n.position),ih.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ih),n.updateMatrixWorld(),s.makeTranslation(-wo.x,-wo.y,-wo.z),Vd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vd,n.coordinateSystem,n.reversedDepth)}},qo=class extends nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ms=class extends Js{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ph=class extends Wo{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var sh=new WeakMap,Yo=class extends Xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Bi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(sh.has(o)===!0)s&&s(sh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Bi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),sh.set(c,l),Bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Bi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fc=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Oh="\\[\\]\\.:\\/",yg=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",Mg="[^"+Oh.replace("\\.","")+"]",bg=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Sg=/(WCOD+)?/.source.replace("WCOD",Mg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Tg=new RegExp("^"+bg+Sg+Eg+wg+"$"),Ag=["material","materials","bones","map"],mh=class{constructor(e,t,n){let s=n||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yg,"")}static parseTrackName(e){let t=Tg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=mh;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wM=new Float32Array(1);var Gd=new ut,ir=class{constructor(e,t,n=0,s=1/0){this.ray=new fi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gd),this}intersectObject(e,t=!0,n=[]){return gh(e,this,n,t),n.sort(Wd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gh(e[s],this,n,t);return n.sort(Wd),n}};function Wd(i,e){return i.distance-e.distance}function gh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)gh(r[o],e,t,!0)}}var to=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=At(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(At(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Zo=class extends ki{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function zh(i,e,t,n){let s=Rg(n);switch(t){case Ah:return i*e;case oo:return i*e/s.components*s.byteLength;case Pc:return i*e/s.components*s.byteLength;case Ch:return i*e*2/s.components*s.byteLength;case Ic:return i*e*2/s.components*s.byteLength;case Rh:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case Dc:return i*e*4/s.components*s.byteLength;case Jo:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:case Uc:return Math.max(i,16)*Math.max(e,8)/4;case Lc:case Fc:return Math.max(i,8)*Math.max(e,8)/2;case Oc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case el:case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case il:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rl:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rg(i){switch(i){case Ln:case Sh:return{byteLength:1,components:1};case io:case Eh:case Zi:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case Yi:case Ac:case ai:return{byteLength:4,components:1};case wh:case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function rp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cg(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ug=`#ifdef USE_AOMAP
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
#endif`,Og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bg=`#ifdef USE_BATCHING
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
#endif`,zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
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
#endif`,Wg=`#ifdef USE_BUMPMAP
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qg=`#define PI 3.141592653589793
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
} // validated`,e0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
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
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M0=`uniform bool receiveShadow;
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
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A0=`PhysicalMaterial material;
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
#endif`,R0=`struct PhysicalMaterial {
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
}`,C0=`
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`#ifdef USE_MORPHTARGETS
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
#endif`,q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,px=`float getShadowMask() {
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
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Px=`uniform sampler2D t2D;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`#include <common>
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
}`,Ux=`#if DEPTH_PACKING == 3200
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
}`,Ox=`#define DISTANCE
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
}`,Bx=`#define DISTANCE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#define LAMBERT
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
}`,qx=`#define LAMBERT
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
}`,Yx=`#define MATCAP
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
}`,Zx=`#define MATCAP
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
}`,Kx=`#define NORMAL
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
}`,jx=`#define NORMAL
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
}`,Jx=`#define PHONG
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
}`,$x=`#define PHONG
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
}`,Qx=`#define STANDARD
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
}`,e_=`#define STANDARD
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
}`,t_=`#define TOON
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
}`,n_=`#define TOON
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
}`,i_=`uniform float size;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,o_=`uniform vec3 color;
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
}`,a_=`uniform float rotation;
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
}`,c_=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:Pg,alphahash_pars_fragment:Ig,alphamap_fragment:Dg,alphamap_pars_fragment:Lg,alphatest_fragment:Ng,alphatest_pars_fragment:Fg,aomap_fragment:Ug,aomap_pars_fragment:Og,batching_pars_vertex:Bg,batching_vertex:zg,begin_vertex:kg,beginnormal_vertex:Hg,bsdfs:Vg,iridescence_fragment:Gg,bumpmap_pars_fragment:Wg,clipping_planes_fragment:Xg,clipping_planes_pars_fragment:qg,clipping_planes_pars_vertex:Yg,clipping_planes_vertex:Zg,color_fragment:Kg,color_pars_fragment:jg,color_pars_vertex:Jg,color_vertex:$g,common:Qg,cube_uv_reflection_fragment:e0,defaultnormal_vertex:t0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:s0,emissivemap_pars_fragment:r0,colorspace_fragment:o0,colorspace_pars_fragment:a0,envmap_fragment:c0,envmap_common_pars_fragment:l0,envmap_pars_fragment:h0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:b0,envmap_vertex:d0,fog_vertex:f0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:_0,lights_lambert_fragment:v0,lights_lambert_pars_fragment:y0,lights_pars_begin:M0,lights_toon_fragment:S0,lights_toon_pars_fragment:E0,lights_phong_fragment:w0,lights_phong_pars_fragment:T0,lights_physical_fragment:A0,lights_physical_pars_fragment:R0,lights_fragment_begin:C0,lights_fragment_maps:P0,lights_fragment_end:I0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:F0,map_fragment:U0,map_pars_fragment:O0,map_particle_fragment:B0,map_particle_pars_fragment:z0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:H0,morphinstance_vertex:V0,morphcolor_vertex:G0,morphnormal_vertex:W0,morphtarget_pars_vertex:X0,morphtarget_vertex:q0,normal_fragment_begin:Y0,normal_fragment_maps:Z0,normal_pars_fragment:K0,normal_pars_vertex:j0,normal_vertex:J0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:ex,clearcoat_pars_fragment:tx,iridescence_pars_fragment:nx,opaque_fragment:ix,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ox,dithering_fragment:ax,dithering_pars_fragment:cx,roughnessmap_fragment:lx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:ux,shadowmap_pars_vertex:dx,shadowmap_vertex:fx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:_x,specularmap_fragment:vx,specularmap_pars_fragment:yx,tonemapping_fragment:Mx,tonemapping_pars_fragment:bx,transmission_fragment:Sx,transmission_pars_fragment:Ex,uv_pars_fragment:wx,uv_pars_vertex:Tx,uv_vertex:Ax,worldpos_vertex:Rx,background_vert:Cx,background_frag:Px,backgroundCube_vert:Ix,backgroundCube_frag:Dx,cube_vert:Lx,cube_frag:Nx,depth_vert:Fx,depth_frag:Ux,distanceRGBA_vert:Ox,distanceRGBA_frag:Bx,equirect_vert:zx,equirect_frag:kx,linedashed_vert:Hx,linedashed_frag:Vx,meshbasic_vert:Gx,meshbasic_frag:Wx,meshlambert_vert:Xx,meshlambert_frag:qx,meshmatcap_vert:Yx,meshmatcap_frag:Zx,meshnormal_vert:Kx,meshnormal_frag:jx,meshphong_vert:Jx,meshphong_frag:$x,meshphysical_vert:Qx,meshphysical_frag:e_,meshtoon_vert:t_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:o_,sprite_vert:a_,sprite_frag:c_},Ye={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Ki={basic:{uniforms:Vn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Vn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Qe(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Vn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Vn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Vn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Qe(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Vn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Vn([Ye.points,Ye.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Vn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Vn([Ye.common,Ye.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Vn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Vn([Ye.sprite,Ye.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:Vn([Ye.common,Ye.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:Vn([Ye.lights,Ye.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Ki.physical={uniforms:Vn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var al={r:0,b:0,g:0},lr=new Ci,l_=new ut;function h_(i,e,t,n,s,r,o){let a=new Qe(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?t:e).get(_)),_}function x(S){let _=!1,A=g(S);A===null?p(a,c):A&&A.isColor&&(p(A,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===jo)?(u===void 0&&(u=new Ut(new Yr(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:cr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),lr.copy(_.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(lr)),u.material.toneMapped=Dt.getTransfer(A.colorSpace)!==Gt,(h!==A||d!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ut(new Hi(2,2),new sn({name:"BackgroundMaterial",uniforms:cr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Dt.getTransfer(A.colorSpace)!==Gt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,d=A.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,_){S.getRGB(al,Uh(i)),n.buffers.color.setClear(al.r,al.g,al.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:x,addToRenderList:m,dispose:M}}function u_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,I,D,B,W){let O=!1,V=h(B,D,I);r!==V&&(r=V,l(r.object)),O=f(v,B,D,W),O&&g(v,B,D,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(v,I,D,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,I,D){let B=D.wireframe===!0,W=n[v.id];W===void 0&&(W={},n[v.id]=W);let O=W[I.id];O===void 0&&(O={},W[I.id]=O);let V=O[B];return V===void 0&&(V=d(c()),O[B]=V),V}function d(v){let I=[],D=[],B=[];for(let W=0;W<t;W++)I[W]=0,D[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:B,object:v,attributes:{},index:null}}function f(v,I,D,B){let W=r.attributes,O=I.attributes,V=0,ee=D.getAttributes();for(let z in ee)if(ee[z].location>=0){let me=W[z],ye=O[z];if(ye===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ye=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ye=v.instanceColor)),me===void 0||me.attribute!==ye||ye&&me.data!==ye.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function g(v,I,D,B){let W={},O=I.attributes,V=0,ee=D.getAttributes();for(let z in ee)if(ee[z].location>=0){let me=O[z];me===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(me=v.instanceColor));let ye={};ye.attribute=me,me&&me.data&&(ye.data=me.data),W[z]=ye,V++}r.attributes=W,r.attributesNum=V,r.index=B}function x(){let v=r.newAttributes;for(let I=0,D=v.length;I<D;I++)v[I]=0}function m(v){p(v,0)}function p(v,I){let D=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;D[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),W[v]!==I&&(i.vertexAttribDivisor(v,I),W[v]=I)}function M(){let v=r.newAttributes,I=r.enabledAttributes;for(let D=0,B=I.length;D<B;D++)I[D]!==v[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function S(v,I,D,B,W,O,V){V===!0?i.vertexAttribIPointer(v,I,D,W,O):i.vertexAttribPointer(v,I,D,B,W,O)}function _(v,I,D,B){x();let W=B.attributes,O=D.getAttributes(),V=I.defaultAttributeValues;for(let ee in O){let z=O[ee];if(z.location>=0){let pe=W[ee];if(pe===void 0&&(ee==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),ee==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor)),pe!==void 0){let me=pe.normalized,ye=pe.itemSize,Be=e.get(pe);if(Be===void 0)continue;let He=Be.buffer,Ze=Be.type,Ne=Be.bytesPerElement,G=Ze===i.INT||Ze===i.UNSIGNED_INT||pe.gpuType===Ac;if(pe.isInterleavedBufferAttribute){let te=pe.data,_e=te.stride,Pe=pe.offset;if(te.isInstancedInterleavedBuffer){for(let Te=0;Te<z.locationSize;Te++)p(z.location+Te,te.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Te=0;Te<z.locationSize;Te++)m(z.location+Te);i.bindBuffer(i.ARRAY_BUFFER,He);for(let Te=0;Te<z.locationSize;Te++)S(z.location+Te,ye/z.locationSize,Ze,me,_e*Ne,(Pe+ye/z.locationSize*Te)*Ne,G)}else{if(pe.isInstancedBufferAttribute){for(let te=0;te<z.locationSize;te++)p(z.location+te,pe.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let te=0;te<z.locationSize;te++)m(z.location+te);i.bindBuffer(i.ARRAY_BUFFER,He);for(let te=0;te<z.locationSize;te++)S(z.location+te,ye/z.locationSize,Ze,me,ye*Ne,ye/z.locationSize*te*Ne,G)}}else if(V!==void 0){let me=V[ee];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(z.location,me);break;case 3:i.vertexAttrib3fv(z.location,me);break;case 4:i.vertexAttrib4fv(z.location,me);break;default:i.vertexAttrib1fv(z.location,me)}}}}M()}function A(){N();for(let v in n){let I=n[v];for(let D in I){let B=I[D];for(let W in B)u(B[W].object),delete B[W];delete I[D]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let D in I){let B=I[D];for(let W in B)u(B[W].object),delete B[W];delete I[D]}delete n[v.id]}function P(v){for(let I in n){let D=n[I];if(D[v.id]===void 0)continue;let B=D[v.id];for(let W in B)u(B[W].object),delete B[W];delete D[v.id]}}function N(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function d_(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function f_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Nn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let N=P===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ln&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ai&&!N)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:A,maxSamples:w}}function p_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new kn,a=new bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let M=r?0:n,S=M*4,_=p.clippingState||null;c.value=_,_=u(g,d,S,f);for(let A=0;A!==S;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=f;S!==x;++S,_+=4)o.copy(h[S]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function m_(i){let e=new WeakMap;function t(o,a){return a===Ec?o.mapping=rr:a===wc&&(o.mapping=or),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ec||a===wc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new nc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var lo=4,Uf=[.125,.215,.35,.446,.526,.582],dr=20,kh=new ms,Of=new Qe,Hh=null,Vh=0,Gh=0,Wh=!1,ur=(1+Math.sqrt(5))/2,co=1/ur,Bf=[new F(-ur,co,0),new F(ur,co,0),new F(-co,0,ur),new F(co,0,ur),new F(0,ur,-co),new F(0,ur,co),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],g_=new F,hl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=g_}=r;Hh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Gh=this._renderer.getActiveMipmapLevel(),Wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hh,Vh,Gh),this._renderer.xr.enabled=Wh,e.scissorTest=!1,cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Gh=this._renderer.getActiveMipmapLevel(),Wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Zi,format:Nn,colorSpace:Dn,depthBuffer:!1},s=zf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x_(r)),this._blurMaterial=__(r,e,t)}return s}_compileMaterial(e){let t=new Ut(this._lodPlanes[0],e);this._renderer.compile(t,kh)}_sceneToCubeUV(e,t,n,s,r){let c=new An(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Of),h.toneMapping=_s,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Zn({name:"PMREM.Background",side:Kn,depthWrite:!1,depthTest:!1}),m=new Ut(new Yr,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(Of),p=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[S],r.y,r.z)):_===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[S]));let A=this._cubeSize;cl(s,_*A,S>2?A:0,A,A),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===rr||e.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;cl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,kh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bf[(s-r-1)%Bf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ut(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*dr-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):dr;m>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${dr}`);let p=[],M=0;for(let P=0;P<dr;++P){let N=P/x,b=Math.exp(-N*N/2);p.push(b),P===0?M+=b:P<m&&(M+=2*b)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let _=this._sizeLods[s],A=3*_*(s>S-lo?s-S+lo:0),w=4*(this._cubeSize-_);cl(t,A,w,3*_,2*_),c.setRenderTarget(t),c.render(h,kh)}};function x_(i){let e=[],t=[],n=[],s=i,r=i-lo+1+Uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-lo?c=Uf[o-i+lo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),S=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let w=0;w<f;w++){let P=w%3*2/3-1,N=w>2?0:-1,b=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];M.set(b,x*g*w),S.set(d,m*g*w);let v=[w,w,w,w,w,w];_.set(v,p*g*w)}let A=new Nt;A.setAttribute("position",new yt(M,x)),A.setAttribute("uv",new yt(S,m)),A.setAttribute("faceIndex",new yt(_,p)),e.push(A),s>lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zf(i,e,t){let n=new ti(i,e,t);return n.texture.mapping=jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function __(i,e,t){let n=new Float32Array(dr),s=new F(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tu(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function kf(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Hf(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}function v_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ec||c===wc,u=c===rr||c===or;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new hl(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new hl(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function y_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let S=0,_=M.length;S<_;S+=3){let A=M[S+0],w=M[S+1],P=M[S+2];d.push(A,w,w,P,P,A)}}else if(g!==void 0){let M=g.array;x=g.version;for(let S=0,_=M.length/3-1;S<_;S+=3){let A=S+0,w=S+1,P=S+2;d.push(A,w,w,P,P,A)}}else return;let m=new(Fh(d)?Do:Io)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function b_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function S_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function E_(i,e,t){let n=new WeakMap,s=new vt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let b=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*A*4*h),P=new Po(w,_,A,h);P.type=ai,P.needsUpdate=!0;let N=S*4;for(let v=0;v<h;v++){let I=m[v],D=p[v],B=M[v],W=_*A*4*v;for(let O=0;O<I.count;O++){let V=O*N;f===!0&&(s.fromBufferAttribute(I,O),w[W+V+0]=s.x,w[W+V+1]=s.y,w[W+V+2]=s.z,w[W+V+3]=0),g===!0&&(s.fromBufferAttribute(D,O),w[W+V+4]=s.x,w[W+V+5]=s.y,w[W+V+6]=s.z,w[W+V+7]=0),x===!0&&(s.fromBufferAttribute(B,O),w[W+V+8]=s.x,w[W+V+9]=s.y,w[W+V+10]=s.z,w[W+V+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:P,size:new et(_,A)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function w_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var op=new xn,Vf=new er(1,1),ap=new Po,cp=new ec,lp=new Lo,Gf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function uo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dl(i,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function T_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function P_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(_n(t,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),vn(t,n)}}function I_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(_n(t,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),vn(t,n)}}function D_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(_n(t,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),vn(t,n)}}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function O_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function H_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vf.compareFunction=Dh,r=Vf):r=op,t.setTexture2D(e||r,s)}function V_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cp,s)}function G_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||lp,s)}function W_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ap,s)}function X_(i){switch(i){case 5126:return T_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return P_;case 35675:return I_;case 35676:return D_;case 5124:case 35670:return L_;case 35667:case 35671:return N_;case 35668:case 35672:return F_;case 35669:case 35673:return U_;case 5125:return O_;case 36294:return B_;case 36295:return z_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return W_}}function q_(i,e){i.uniform1fv(this.addr,e)}function Y_(i,e){let t=uo(e,this.size,2);i.uniform2fv(this.addr,t)}function Z_(i,e){let t=uo(e,this.size,3);i.uniform3fv(this.addr,t)}function K_(i,e){let t=uo(e,this.size,4);i.uniform4fv(this.addr,t)}function j_(i,e){let t=uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J_(i,e){let t=uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $_(i,e){let t=uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q_(i,e){i.uniform1iv(this.addr,e)}function ev(i,e){i.uniform2iv(this.addr,e)}function tv(i,e){i.uniform3iv(this.addr,e)}function nv(i,e){i.uniform4iv(this.addr,e)}function iv(i,e){i.uniform1uiv(this.addr,e)}function sv(i,e){i.uniform2uiv(this.addr,e)}function rv(i,e){i.uniform3uiv(this.addr,e)}function ov(i,e){i.uniform4uiv(this.addr,e)}function av(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||op,r[o])}function cv(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cp,r[o])}function lv(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||lp,r[o])}function hv(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ap,r[o])}function uv(i){switch(i){case 5126:return q_;case 35664:return Y_;case 35665:return Z_;case 35666:return K_;case 35674:return j_;case 35675:return J_;case 35676:return $_;case 5124:case 35670:return Q_;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return hv}}var qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X_(t.type)}},Yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uv(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function Zf(i,e){i.seq.push(e),i.map[e.id]=e}function dv(i,e,t){let n=i.name,s=n.length;for(Xh.lastIndex=0;;){let r=Xh.exec(n),o=Xh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zf(t,l===void 0?new qh(a,i,e):new Yh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Zh(a),Zf(t,h)),t=h}}}var ho=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);dv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Kf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fv=37297,pv=0;function mv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jf=new bt;function gv(i){Dt._getMatrix(jf,Dt.workingColorSpace,i);let e=`mat3( ${jf.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Ro:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+mv(i.getShaderSource(e),a)}else return r}function xv(i,e){let t=gv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _v(i,e){let t;switch(e){case df:t="Linear";break;case ff:t="Reinhard";break;case pf:t="Cineon";break;case Sc:t="ACESFilmic";break;case gf:t="AgX";break;case xf:t="Neutral";break;case mf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new F;function vv(){Dt.getLuminanceCoefficients(ll);let i=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function Mv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ia(i){return i!==""}function $f(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(i){return i.replace(Sv,wv)}var Ev=new Map;function wv(i,e){let t=wt[e];if(t===void 0){let n=Ev.get(e);if(n!==void 0)t=wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kh(t)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(i){return i.replace(Tv,Av)}function Av(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Rv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_h?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qi&&(e="SHADOWMAP_TYPE_VSM"),e}function Cv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rr:case or:e="ENVMAP_TYPE_CUBE";break;case jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case or:e="ENVMAP_MODE_REFRACTION";break}return e}function Iv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mh:e="ENVMAP_BLENDING_MULTIPLY";break;case hf:e="ENVMAP_BLENDING_MIX";break;case uf:e="ENVMAP_BLENDING_ADD";break}return e}function Dv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Lv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Rv(t),l=Cv(t),u=Pv(t),h=Iv(t),d=Dv(t),f=yv(t),g=Mv(r),x=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ia).join(`
`),p.length>0&&(p+=`
`)):(m=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),p=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_s?"#define TONE_MAPPING":"",t.toneMapping!==_s?wt.tonemapping_pars_fragment:"",t.toneMapping!==_s?_v("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,xv("linearToOutputTexel",t.outputColorSpace),vv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ia).join(`
`)),o=Kh(o),o=$f(o,t),o=Qf(o,t),a=Kh(a),a=$f(a,t),a=Qf(a,t),o=ep(o),a=ep(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=M+m+o,_=M+p+a,A=Kf(s,s.VERTEX_SHADER,S),w=Kf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(A)||"",W=s.getShaderInfoLog(w)||"",O=D.trim(),V=B.trim(),ee=W.trim(),z=!0,pe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,w);else{let me=Jf(s,A,"vertex"),ye=Jf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+me+`
`+ye)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||ee==="")&&(pe=!1);pe&&(I.diagnostics={runnable:z,programLog:O,vertexShader:{log:V,prefix:m},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(A),s.deleteShader(w),N=new ho(s,x),b=bv(s,x)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,fv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var Nv=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jh(e),t.set(e,n)),n}},Jh=class{constructor(e){this.id=Nv++,this.code=e,this.usedTimes=0}};function Fv(i,e,t,n,s,r,o){let a=new qr,c=new jh,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,v,I,D,B){let W=D.fog,O=B.geometry,V=b.isMeshStandardMaterial?D.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),z=ee&&ee.mapping===jo?ee.image.height:null,pe=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let me=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ye=me!==void 0?me.length:0,Be=0;O.morphAttributes.position!==void 0&&(Be=1),O.morphAttributes.normal!==void 0&&(Be=2),O.morphAttributes.color!==void 0&&(Be=3);let He,Ze,Ne,G;if(pe){let Ve=Ki[pe];He=Ve.vertexShader,Ze=Ve.fragmentShader}else He=b.vertexShader,Ze=b.fragmentShader,c.update(b),Ne=c.getVertexShaderID(b),G=c.getFragmentShaderID(b);let te=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Pe=B.isInstancedMesh===!0,Te=B.isBatchedMesh===!0,k=!!b.map,ae=!!b.matcap,E=!!ee,ue=!!b.aoMap,we=!!b.lightMap,Ie=!!b.bumpMap,Me=!!b.normalMap,Oe=!!b.displacementMap,Re=!!b.emissiveMap,We=!!b.metalnessMap,Ge=!!b.roughnessMap,ct=b.anisotropy>0,C=b.clearcoat>0,y=b.dispersion>0,q=b.iridescence>0,U=b.sheen>0,Y=b.transmission>0,H=ct&&!!b.anisotropyMap,oe=C&&!!b.clearcoatMap,ne=C&&!!b.clearcoatNormalMap,be=C&&!!b.clearcoatRoughnessMap,ge=q&&!!b.iridescenceMap,de=q&&!!b.iridescenceThicknessMap,le=U&&!!b.sheenColorMap,Ee=U&&!!b.sheenRoughnessMap,Ce=!!b.specularMap,Se=!!b.specularColorMap,ke=!!b.specularIntensityMap,R=Y&&!!b.transmissionMap,X=Y&&!!b.thicknessMap,Z=!!b.gradientMap,ve=!!b.alphaMap,re=b.alphaTest>0,J=!!b.alphaHash,xe=!!b.extensions,De=_s;b.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(De=i.toneMapping);let rt={shaderID:pe,shaderType:b.type,shaderName:b.name,vertexShader:He,fragmentShader:Ze,defines:b.defines,customVertexShaderID:Ne,customFragmentShaderID:G,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Te,batchingColor:Te&&B._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&B.instanceColor!==null,instancingMorph:Pe&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Dn,alphaToCoverage:!!b.alphaToCoverage,map:k,matcap:ae,envMap:E,envMapMode:E&&ee.mapping,envMapCubeUVHeight:z,aoMap:ue,lightMap:we,bumpMap:Ie,normalMap:Me,displacementMap:d&&Oe,emissiveMap:Re,normalMapObjectSpace:Me&&b.normalMapType===bf,normalMapTangentSpace:Me&&b.normalMapType===Ih,metalnessMap:We,roughnessMap:Ge,anisotropy:ct,anisotropyMap:H,clearcoat:C,clearcoatMap:oe,clearcoatNormalMap:ne,clearcoatRoughnessMap:be,dispersion:y,iridescence:q,iridescenceMap:ge,iridescenceThicknessMap:de,sheen:U,sheenColorMap:le,sheenRoughnessMap:Ee,specularMap:Ce,specularColorMap:Se,specularIntensityMap:ke,transmission:Y,transmissionMap:R,thicknessMap:X,gradientMap:Z,opaque:b.transparent===!1&&b.blending===di&&b.alphaToCoverage===!1,alphaMap:ve,alphaTest:re,alphaHash:J,combine:b.combine,mapUv:k&&x(b.map.channel),aoMapUv:ue&&x(b.aoMap.channel),lightMapUv:we&&x(b.lightMap.channel),bumpMapUv:Ie&&x(b.bumpMap.channel),normalMapUv:Me&&x(b.normalMap.channel),displacementMapUv:Oe&&x(b.displacementMap.channel),emissiveMapUv:Re&&x(b.emissiveMap.channel),metalnessMapUv:We&&x(b.metalnessMap.channel),roughnessMapUv:Ge&&x(b.roughnessMap.channel),anisotropyMapUv:H&&x(b.anisotropyMap.channel),clearcoatMapUv:oe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:le&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&x(b.sheenRoughnessMap.channel),specularMapUv:Ce&&x(b.specularMap.channel),specularColorMapUv:Se&&x(b.specularColorMap.channel),specularIntensityMapUv:ke&&x(b.specularIntensityMap.channel),transmissionMapUv:R&&x(b.transmissionMap.channel),thicknessMapUv:X&&x(b.thicknessMap.channel),alphaMapUv:ve&&x(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Me||ct),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(k||ve),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Be,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:k&&b.map.isVideoTexture===!0&&Dt.getTransfer(b.map.colorSpace)===Gt,decodeVideoTextureEmissive:Re&&b.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(b.emissiveMap.colorSpace)===Gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ln,flipSided:b.side===Kn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:xe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&b.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function p(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)v.push(I),v.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(M(v,b),S(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function M(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function S(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let v=g[b.type],I;if(v){let D=Ki[v];I=Lf.clone(D.uniforms)}else I=b.uniforms;return I}function A(b,v){let I;for(let D=0,B=u.length;D<B;D++){let W=u[D];if(W.cacheKey===v){I=W,++I.usedTimes;break}}return I===void 0&&(I=new Lv(i,v,b,r),u.push(I)),I}function w(b){if(--b.usedTimes===0){let v=u.indexOf(b);u[v]=u[u.length-1],u.pop(),b.destroy()}}function P(b){c.remove(b)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:P,programs:u,dispose:N}}function Uv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ov(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ip(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||Ov),n.length>1&&n.sort(d||np),s.length>1&&s.sort(d||np)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Bv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ip,i.set(n,[o])):s>=r.length?(o=new ip,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Qe};break;case"SpotLight":t={position:new F,direction:new F,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function kv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hv=0;function Vv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gv(i){let e=new zv,t=kv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new ut,o=new ut;function a(l){let u=0,h=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,S=0,_=0,A=0,w=0,P=0;l.sort(Vv);for(let b=0,v=l.length;b<v;b++){let I=l[b],D=I.color,B=I.intensity,W=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=D.r*B,h+=D.g*B,d+=D.b*B;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],B);P++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,z=t.get(I);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=I.shadow.matrix,M++}n.directional[f]=V,f++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(D).multiplyScalar(B),V.distance=W,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[x]=V;let ee=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,ee.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[x]=ee.matrix,I.castShadow){let z=t.get(I);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=O,_++}x++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(D).multiplyScalar(B),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=V,m++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let ee=I.shadow,z=t.get(I);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,z.shadowCameraNear=ee.camera.near,z.shadowCameraFar=ee.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=V,g++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(B),V.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==M||N.numPointShadows!==S||N.numSpotShadows!==_||N.numSpotMaps!==A||N.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=P,N.directionalLength=f,N.pointLength=g,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=M,N.numPointShadows=S,N.numSpotShadows=_,N.numSpotMaps=A,N.numLightProbes=P,n.version=Hv++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let S=l[p];if(S.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(S.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function sp(i){let e=new Gv(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Wv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new sp(i),e.set(s,[a])):r>=o.length?(a=new sp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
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
}`;function Yv(i,e,t){let n=new $r,s=new et,r=new et,o=new vt,a=new rc({depthPacking:Mf}),c=new oc,l={},u=t.maxTextureSize,h={[Hn]:Kn,[Kn]:Hn,[ln]:ln},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Xv,fragmentShader:qv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ut(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let p=this.type;this.render=function(w,P,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(xs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=p!==qi&&this.type===qi,W=p===qi&&this.type!==qi;for(let O=0,V=w.length;O<V;O++){let ee=w[O],z=ee.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let pe=z.getFrameExtents();if(s.multiply(pe),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/pe.x),s.x=r.x*pe.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/pe.y),s.y=r.y*pe.y,z.mapSize.y=r.y)),z.map===null||B===!0||W===!0){let ye=this.type!==qi?{minFilter:cn,magFilter:cn}:{};z.map!==null&&z.map.dispose(),z.map=new ti(s.x,s.y,ye),z.map.texture.name=ee.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let me=z.getViewportCount();for(let ye=0;ye<me;ye++){let Be=z.getViewport(ye);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),D.viewport(o),z.updateMatrices(ee,ye),n=z.getFrustum(),_(P,N,z.camera,ee,this.type)}z.isPointLightShadow!==!0&&this.type===qi&&M(z,N),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,v,I)};function M(w,P){let N=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ti(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(P,null,N,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(P,null,N,f,x,null)}function S(w,P,N,b){let v=null,I=N.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)v=I;else if(v=N.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let D=v.uuid,B=P.uuid,W=l[D];W===void 0&&(W={},l[D]=W);let O=W[B];O===void 0&&(O=v.clone(),W[B]=O,P.addEventListener("dispose",A)),v=O}if(v.visible=P.visible,v.wireframe=P.wireframe,b===qi?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:h[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,N.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=i.properties.get(v);D.light=N}return v}function _(w,P,N,b,v){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===qi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,w.matrixWorld);let B=e.update(w),W=w.material;if(Array.isArray(W)){let O=B.groups;for(let V=0,ee=O.length;V<ee;V++){let z=O[V],pe=W[z.materialIndex];if(pe&&pe.visible){let me=S(w,pe,b,v);w.onBeforeShadow(i,w,P,N,B,me,z),i.renderBufferDirect(N,null,B,me,w,z),w.onAfterShadow(i,w,P,N,B,me,z)}}}else if(W.visible){let O=S(w,W,b,v);w.onBeforeShadow(i,w,P,N,B,O,null),i.renderBufferDirect(N,null,B,O,w,null),w.onAfterShadow(i,w,P,N,B,O,null)}}let D=w.children;for(let B=0,W=D.length;B<W;B++)_(D[B],P,N,b,v)}function A(w){w.target.removeEventListener("dispose",A);for(let N in l){let b=l[N],v=w.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var Zv={[gc]:xc,[_c]:Mc,[vc]:bc,[Ys]:yc,[xc]:gc,[Mc]:_c,[bc]:vc,[yc]:Ys};function Kv(i,e){function t(){let R=!1,X=new vt,Z=null,ve=new vt(0,0,0,0);return{setMask:function(re){Z!==re&&!R&&(i.colorMask(re,re,re,re),Z=re)},setLocked:function(re){R=re},setClear:function(re,J,xe,De,rt){rt===!0&&(re*=De,J*=De,xe*=De),X.set(re,J,xe,De),ve.equals(X)===!1&&(i.clearColor(re,J,xe,De),ve.copy(X))},reset:function(){R=!1,Z=null,ve.set(-1,0,0,0)}}}function n(){let R=!1,X=!1,Z=null,ve=null,re=null;return{setReversed:function(J){if(X!==J){let xe=e.get("EXT_clip_control");J?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),X=J;let De=re;re=null,this.setClear(De)}},getReversed:function(){return X},setTest:function(J){J?te(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(J){Z!==J&&!R&&(i.depthMask(J),Z=J)},setFunc:function(J){if(X&&(J=Zv[J]),ve!==J){switch(J){case gc:i.depthFunc(i.NEVER);break;case xc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case Mc:i.depthFunc(i.GREATER);break;case bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=J}},setLocked:function(J){R=J},setClear:function(J){re!==J&&(X&&(J=1-J),i.clearDepth(J),re=J)},reset:function(){R=!1,Z=null,ve=null,re=null,X=!1}}}function s(){let R=!1,X=null,Z=null,ve=null,re=null,J=null,xe=null,De=null,rt=null;return{setTest:function(Ve){R||(Ve?te(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Ve){X!==Ve&&!R&&(i.stencilMask(Ve),X=Ve)},setFunc:function(Ve,ot,Et){(Z!==Ve||ve!==ot||re!==Et)&&(i.stencilFunc(Ve,ot,Et),Z=Ve,ve=ot,re=Et)},setOp:function(Ve,ot,Et){(J!==Ve||xe!==ot||De!==Et)&&(i.stencilOp(Ve,ot,Et),J=Ve,xe=ot,De=Et)},setLocked:function(Ve){R=Ve},setClear:function(Ve){rt!==Ve&&(i.clearStencil(Ve),rt=Ve)},reset:function(){R=!1,X=null,Z=null,ve=null,re=null,J=null,xe=null,De=null,rt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,S=null,_=null,A=null,w=null,P=new Qe(0,0,0),N=0,b=!1,v=null,I=null,D=null,B=null,W=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ee=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=ee>=1):z.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=ee>=2);let pe=null,me={},ye=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),He=new vt().fromArray(ye),Ze=new vt().fromArray(Be);function Ne(R,X,Z,ve){let re=new Uint8Array(4),J=i.createTexture();i.bindTexture(R,J),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<Z;xe++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(X+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return J}let G={};G[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(Ys),Ie(!1),Me(xh),te(i.CULL_FACE),ue(xs);function te(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function _e(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function Pe(R,X){return h[R]!==X?(i.bindFramebuffer(R,X),h[R]=X,R===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=X),R===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=X),!0):!1}function Te(R,X){let Z=f,ve=!1;if(R){Z=d.get(X),Z===void 0&&(Z=[],d.set(X,Z));let re=R.textures;if(Z.length!==re.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let J=0,xe=re.length;J<xe;J++)Z[J]=i.COLOR_ATTACHMENT0+J;Z.length=re.length,ve=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ve=!0);ve&&i.drawBuffers(Z)}function k(R){return g!==R?(i.useProgram(R),g=R,!0):!1}let ae={[Ri]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[Zd]:i.FUNC_REVERSE_SUBTRACT};ae[Kd]=i.MIN,ae[jd]=i.MAX;let E={[Jd]:i.ZERO,[sr]:i.ONE,[$d]:i.SRC_COLOR,[Ka]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[Qd]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(R,X,Z,ve,re,J,xe,De,rt,Ve){if(R===xs){x===!0&&(_e(i.BLEND),x=!1);return}if(x===!1&&(te(i.BLEND),x=!0),R!==mc){if(R!==m||Ve!==b){if((p!==Ri||_!==Ri)&&(i.blendEquation(i.FUNC_ADD),p=Ri,_=Ri),Ve)switch(R){case di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}M=null,S=null,A=null,w=null,P.set(0,0,0),N=0,m=R,b=Ve}return}re=re||X,J=J||Z,xe=xe||ve,(X!==p||re!==_)&&(i.blendEquationSeparate(ae[X],ae[re]),p=X,_=re),(Z!==M||ve!==S||J!==A||xe!==w)&&(i.blendFuncSeparate(E[Z],E[ve],E[J],E[xe]),M=Z,S=ve,A=J,w=xe),(De.equals(P)===!1||rt!==N)&&(i.blendColor(De.r,De.g,De.b,rt),P.copy(De),N=rt),m=R,b=!1}function we(R,X){R.side===ln?_e(i.CULL_FACE):te(i.CULL_FACE);let Z=R.side===Kn;X&&(Z=!Z),Ie(Z),R.blending===di&&R.transparent===!1?ue(xs):ue(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let ve=R.stencilWrite;a.setTest(ve),ve&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Re(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(R){v!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),v=R)}function Me(R){R!==Xd?(te(i.CULL_FACE),R!==I&&(R===xh?i.cullFace(i.BACK):R===qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),I=R}function Oe(R){R!==D&&(V&&i.lineWidth(R),D=R)}function Re(R,X,Z){R?(te(i.POLYGON_OFFSET_FILL),(B!==X||W!==Z)&&(i.polygonOffset(X,Z),B=X,W=Z)):_e(i.POLYGON_OFFSET_FILL)}function We(R){R?te(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Ge(R){R===void 0&&(R=i.TEXTURE0+O-1),pe!==R&&(i.activeTexture(R),pe=R)}function ct(R,X,Z){Z===void 0&&(pe===null?Z=i.TEXTURE0+O-1:Z=pe);let ve=me[Z];ve===void 0&&(ve={type:void 0,texture:void 0},me[Z]=ve),(ve.type!==R||ve.texture!==X)&&(pe!==Z&&(i.activeTexture(Z),pe=Z),i.bindTexture(R,X||G[R]),ve.type=R,ve.texture=X)}function C(){let R=me[pe];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function U(){try{i.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Y(){try{i.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ne(){try{i.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function be(){try{i.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ge(){try{i.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function de(){try{i.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function le(R){He.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),He.copy(R))}function Ee(R){Ze.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Ze.copy(R))}function Ce(R,X){let Z=l.get(X);Z===void 0&&(Z=new WeakMap,l.set(X,Z));let ve=Z.get(R);ve===void 0&&(ve=i.getUniformBlockIndex(X,R.name),Z.set(R,ve))}function Se(R,X){let ve=l.get(X).get(R);c.get(X)!==ve&&(i.uniformBlockBinding(X,ve,R.__bindingPointIndex),c.set(X,ve))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},pe=null,me={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,S=null,_=null,A=null,w=null,P=new Qe(0,0,0),N=0,b=!1,v=null,I=null,D=null,B=null,W=null,He.set(0,0,i.canvas.width,i.canvas.height),Ze.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:_e,bindFramebuffer:Pe,drawBuffers:Te,useProgram:k,setBlending:ue,setMaterial:we,setFlipSided:Ie,setCullFace:Me,setLineWidth:Oe,setPolygonOffset:Re,setScissorTest:We,activeTexture:Ge,bindTexture:ct,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:q,texImage2D:ge,texImage3D:de,updateUBOMapping:Ce,uniformBlockBinding:Se,texStorage2D:ne,texStorage3D:be,texSubImage2D:U,texSubImage3D:Y,compressedTexSubImage2D:H,compressedTexSubImage3D:oe,scissor:le,viewport:Ee,reset:ke}}function jv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return f?new OffscreenCanvas(C,y):Gr("canvas")}function x(C,y,q){let U=1,Y=ct(C);if((Y.width>q||Y.height>q)&&(U=q/Math.max(Y.width,Y.height)),U<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let H=Math.floor(U*Y.width),oe=Math.floor(U*Y.height);h===void 0&&(h=g(H,oe));let ne=y?g(H,oe):h;return ne.width=H,ne.height=oe,ne.getContext("2d").drawImage(C,0,0,H,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+H+"x"+oe+")."),ne}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,y,q,U,Y=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let H=y;if(y===i.RED&&(q===i.FLOAT&&(H=i.R32F),q===i.HALF_FLOAT&&(H=i.R16F),q===i.UNSIGNED_BYTE&&(H=i.R8)),y===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(H=i.R8UI),q===i.UNSIGNED_SHORT&&(H=i.R16UI),q===i.UNSIGNED_INT&&(H=i.R32UI),q===i.BYTE&&(H=i.R8I),q===i.SHORT&&(H=i.R16I),q===i.INT&&(H=i.R32I)),y===i.RG&&(q===i.FLOAT&&(H=i.RG32F),q===i.HALF_FLOAT&&(H=i.RG16F),q===i.UNSIGNED_BYTE&&(H=i.RG8)),y===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(H=i.RG8UI),q===i.UNSIGNED_SHORT&&(H=i.RG16UI),q===i.UNSIGNED_INT&&(H=i.RG32UI),q===i.BYTE&&(H=i.RG8I),q===i.SHORT&&(H=i.RG16I),q===i.INT&&(H=i.RG32I)),y===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(H=i.RGB8UI),q===i.UNSIGNED_SHORT&&(H=i.RGB16UI),q===i.UNSIGNED_INT&&(H=i.RGB32UI),q===i.BYTE&&(H=i.RGB8I),q===i.SHORT&&(H=i.RGB16I),q===i.INT&&(H=i.RGB32I)),y===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),q===i.UNSIGNED_INT&&(H=i.RGBA32UI),q===i.BYTE&&(H=i.RGBA8I),q===i.SHORT&&(H=i.RGBA16I),q===i.INT&&(H=i.RGBA32I)),y===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),y===i.RGBA){let oe=Y?Ro:Dt.getTransfer(U);q===i.FLOAT&&(H=i.RGBA32F),q===i.HALF_FLOAT&&(H=i.RGBA16F),q===i.UNSIGNED_BYTE&&(H=oe===Gt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function _(C,y){let q;return C?y===null||y===Yi||y===so?q=i.DEPTH24_STENCIL8:y===ai?q=i.DEPTH32F_STENCIL8:y===io&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Yi||y===so?q=i.DEPTH_COMPONENT24:y===ai?q=i.DEPTH_COMPONENT32F:y===io&&(q=i.DEPTH_COMPONENT16),q}function A(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==jt?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function w(C){let y=C.target;y.removeEventListener("dispose",w),N(y),y.isVideoTexture&&u.delete(y)}function P(C){let y=C.target;y.removeEventListener("dispose",P),v(y)}function N(C){let y=n.get(C);if(y.__webglInit===void 0)return;let q=C.source,U=d.get(q);if(U){let Y=U[y.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&b(C),Object.keys(U).length===0&&d.delete(q)}n.remove(C)}function b(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let q=C.source,U=d.get(q);delete U[y.__cacheKey],o.memory.textures--}function v(C){let y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(y.__webglFramebuffer[U]))for(let Y=0;Y<y.__webglFramebuffer[U].length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[U][Y]);else i.deleteFramebuffer(y.__webglFramebuffer[U]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[U])}else{if(Array.isArray(y.__webglFramebuffer))for(let U=0;U<y.__webglFramebuffer.length;U++)i.deleteFramebuffer(y.__webglFramebuffer[U]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let U=0;U<y.__webglColorRenderbuffer.length;U++)y.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[U]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let q=C.textures;for(let U=0,Y=q.length;U<Y;U++){let H=n.get(q[U]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(q[U])}n.remove(C)}let I=0;function D(){I=0}function B(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function W(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function O(C,y){let q=n.get(C);if(C.isVideoTexture&&We(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let U=C.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(q,C,y);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+y)}function V(C,y){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){G(q,C,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+y)}function ee(C,y){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){G(q,C,y);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+y)}function z(C,y){let q=n.get(C);if(C.version>0&&q.__version!==C.version){te(q,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+y)}let pe={[zi]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Hr]:i.MIRRORED_REPEAT},me={[cn]:i.NEAREST,[Tc]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},ye={[Sf]:i.NEVER,[Cf]:i.ALWAYS,[Ef]:i.LESS,[Dh]:i.LEQUAL,[wf]:i.EQUAL,[Rf]:i.GEQUAL,[Tf]:i.GREATER,[Af]:i.NOTEQUAL};function Be(C,y){if(y.type===ai&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===jt||y.magFilter===no||y.magFilter===ar||y.magFilter===pi||y.minFilter===jt||y.minFilter===no||y.minFilter===ar||y.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,pe[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,pe[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,pe[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,me[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,me[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===cn||y.minFilter!==ar&&y.minFilter!==pi||y.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function He(C,y){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",w));let U=y.source,Y=d.get(U);Y===void 0&&(Y={},d.set(U,Y));let H=W(y);if(H!==C.__cacheKey){Y[H]===void 0&&(Y[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),Y[H].usedTimes++;let oe=Y[C.__cacheKey];oe!==void 0&&(Y[C.__cacheKey].usedTimes--,oe.usedTimes===0&&b(y)),C.__cacheKey=H,C.__webglTexture=Y[H].texture}return q}function Ze(C,y,q){return Math.floor(Math.floor(C/q)/y)}function Ne(C,y,q,U){let H=C.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,q,U,y.data);else{H.sort((de,le)=>de.start-le.start);let oe=0;for(let de=1;de<H.length;de++){let le=H[oe],Ee=H[de],Ce=le.start+le.count,Se=Ze(Ee.start,y.width,4),ke=Ze(le.start,y.width,4);Ee.start<=Ce+1&&Se===ke&&Ze(Ee.start+Ee.count-1,y.width,4)===Se?le.count=Math.max(le.count,Ee.start+Ee.count-le.start):(++oe,H[oe]=Ee)}H.length=oe+1;let ne=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),ge=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let de=0,le=H.length;de<le;de++){let Ee=H[de],Ce=Math.floor(Ee.start/4),Se=Math.ceil(Ee.count/4),ke=Ce%y.width,R=Math.floor(Ce/y.width),X=Se,Z=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,R),t.texSubImage2D(i.TEXTURE_2D,0,ke,R,X,Z,q,U,y.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ne),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function G(C,y,q){let U=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(U=i.TEXTURE_3D);let Y=He(C,y),H=y.source;t.bindTexture(U,C.__webglTexture,i.TEXTURE0+q);let oe=n.get(H);if(H.version!==oe.__version||Y===!0){t.activeTexture(i.TEXTURE0+q);let ne=Dt.getPrimaries(Dt.workingColorSpace),be=y.colorSpace===Li?null:Dt.getPrimaries(y.colorSpace),ge=y.colorSpace===Li||ne===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let de=x(y.image,!1,s.maxTextureSize);de=Ge(y,de);let le=r.convert(y.format,y.colorSpace),Ee=r.convert(y.type),Ce=S(y.internalFormat,le,Ee,y.colorSpace,y.isVideoTexture);Be(U,y);let Se,ke=y.mipmaps,R=y.isVideoTexture!==!0,X=oe.__version===void 0||Y===!0,Z=H.dataReady,ve=A(y,de);if(y.isDepthTexture)Ce=_(y.format===ro,y.type),X&&(R?t.texStorage2D(i.TEXTURE_2D,1,Ce,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Ce,de.width,de.height,0,le,Ee,null));else if(y.isDataTexture)if(ke.length>0){R&&X&&t.texStorage2D(i.TEXTURE_2D,ve,Ce,ke[0].width,ke[0].height);for(let re=0,J=ke.length;re<J;re++)Se=ke[re],R?Z&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Se.width,Se.height,le,Ee,Se.data):t.texImage2D(i.TEXTURE_2D,re,Ce,Se.width,Se.height,0,le,Ee,Se.data);y.generateMipmaps=!1}else R?(X&&t.texStorage2D(i.TEXTURE_2D,ve,Ce,de.width,de.height),Z&&Ne(y,de,le,Ee)):t.texImage2D(i.TEXTURE_2D,0,Ce,de.width,de.height,0,le,Ee,de.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){R&&X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ce,ke[0].width,ke[0].height,de.depth);for(let re=0,J=ke.length;re<J;re++)if(Se=ke[re],y.format!==Nn)if(le!==null)if(R){if(Z)if(y.layerUpdates.size>0){let xe=zh(Se.width,Se.height,y.format,y.type);for(let De of y.layerUpdates){let rt=Se.data.subarray(De*xe/Se.data.BYTES_PER_ELEMENT,(De+1)*xe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,De,Se.width,Se.height,1,le,rt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Se.width,Se.height,de.depth,le,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Ce,Se.width,Se.height,de.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?Z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Se.width,Se.height,de.depth,le,Ee,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Ce,Se.width,Se.height,de.depth,0,le,Ee,Se.data)}else{R&&X&&t.texStorage2D(i.TEXTURE_2D,ve,Ce,ke[0].width,ke[0].height);for(let re=0,J=ke.length;re<J;re++)Se=ke[re],y.format!==Nn?le!==null?R?Z&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Se.width,Se.height,le,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Ce,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?Z&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Se.width,Se.height,le,Ee,Se.data):t.texImage2D(i.TEXTURE_2D,re,Ce,Se.width,Se.height,0,le,Ee,Se.data)}else if(y.isDataArrayTexture)if(R){if(X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ce,de.width,de.height,de.depth),Z)if(y.layerUpdates.size>0){let re=zh(de.width,de.height,y.format,y.type);for(let J of y.layerUpdates){let xe=de.data.subarray(J*re/de.data.BYTES_PER_ELEMENT,(J+1)*re/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,de.width,de.height,1,le,Ee,xe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,le,Ee,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,de.width,de.height,de.depth,0,le,Ee,de.data);else if(y.isData3DTexture)R?(X&&t.texStorage3D(i.TEXTURE_3D,ve,Ce,de.width,de.height,de.depth),Z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,le,Ee,de.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,de.width,de.height,de.depth,0,le,Ee,de.data);else if(y.isFramebufferTexture){if(X)if(R)t.texStorage2D(i.TEXTURE_2D,ve,Ce,de.width,de.height);else{let re=de.width,J=de.height;for(let xe=0;xe<ve;xe++)t.texImage2D(i.TEXTURE_2D,xe,Ce,re,J,0,le,Ee,null),re>>=1,J>>=1}}else if(ke.length>0){if(R&&X){let re=ct(ke[0]);t.texStorage2D(i.TEXTURE_2D,ve,Ce,re.width,re.height)}for(let re=0,J=ke.length;re<J;re++)Se=ke[re],R?Z&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,le,Ee,Se):t.texImage2D(i.TEXTURE_2D,re,Ce,le,Ee,Se);y.generateMipmaps=!1}else if(R){if(X){let re=ct(de);t.texStorage2D(i.TEXTURE_2D,ve,Ce,re.width,re.height)}Z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Ee,de)}else t.texImage2D(i.TEXTURE_2D,0,Ce,le,Ee,de);m(y)&&p(U),oe.__version=H.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function te(C,y,q){if(y.image.length!==6)return;let U=He(C,y),Y=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let H=n.get(Y);if(Y.version!==H.__version||U===!0){t.activeTexture(i.TEXTURE0+q);let oe=Dt.getPrimaries(Dt.workingColorSpace),ne=y.colorSpace===Li?null:Dt.getPrimaries(y.colorSpace),be=y.colorSpace===Li||oe===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ge=y.isCompressedTexture||y.image[0].isCompressedTexture,de=y.image[0]&&y.image[0].isDataTexture,le=[];for(let J=0;J<6;J++)!ge&&!de?le[J]=x(y.image[J],!0,s.maxCubemapSize):le[J]=de?y.image[J].image:y.image[J],le[J]=Ge(y,le[J]);let Ee=le[0],Ce=r.convert(y.format,y.colorSpace),Se=r.convert(y.type),ke=S(y.internalFormat,Ce,Se,y.colorSpace),R=y.isVideoTexture!==!0,X=H.__version===void 0||U===!0,Z=Y.dataReady,ve=A(y,Ee);Be(i.TEXTURE_CUBE_MAP,y);let re;if(ge){R&&X&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,ke,Ee.width,Ee.height);for(let J=0;J<6;J++){re=le[J].mipmaps;for(let xe=0;xe<re.length;xe++){let De=re[xe];y.format!==Nn?Ce!==null?R?Z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,0,0,De.width,De.height,Ce,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,ke,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,0,0,De.width,De.height,Ce,Se,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,ke,De.width,De.height,0,Ce,Se,De.data)}}}else{if(re=y.mipmaps,R&&X){re.length>0&&ve++;let J=ct(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,ke,J.width,J.height)}for(let J=0;J<6;J++)if(de){R?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,le[J].width,le[J].height,Ce,Se,le[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ke,le[J].width,le[J].height,0,Ce,Se,le[J].data);for(let xe=0;xe<re.length;xe++){let rt=re[xe].image[J].image;R?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,0,0,rt.width,rt.height,Ce,Se,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,ke,rt.width,rt.height,0,Ce,Se,rt.data)}}else{R?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ce,Se,le[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ke,Ce,Se,le[J]);for(let xe=0;xe<re.length;xe++){let De=re[xe];R?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,0,0,Ce,Se,De.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,ke,Ce,Se,De.image[J])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),H.__version=Y.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function _e(C,y,q,U,Y,H){let oe=r.convert(q.format,q.colorSpace),ne=r.convert(q.type),be=S(q.internalFormat,oe,ne,q.colorSpace),ge=n.get(y),de=n.get(q);if(de.__renderTarget=y,!ge.__hasExternalTextures){let le=Math.max(1,y.width>>H),Ee=Math.max(1,y.height>>H);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,H,be,le,Ee,y.depth,0,oe,ne,null):t.texImage2D(Y,H,be,le,Ee,0,oe,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Re(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,Y,de.__webglTexture,0,Oe(y)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,Y,de.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(C,y,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let U=y.depthTexture,Y=U&&U.isDepthTexture?U.type:null,H=_(y.stencilBuffer,Y),oe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=Oe(y);Re(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,H,y.width,y.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,H,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,H,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,C)}else{let U=y.textures;for(let Y=0;Y<U.length;Y++){let H=U[Y],oe=r.convert(H.format,H.colorSpace),ne=r.convert(H.type),be=S(H.internalFormat,oe,ne,H.colorSpace),ge=Oe(y);q&&Re(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,be,y.width,y.height):Re(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,be,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,be,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(y.depthTexture);U.__renderTarget=y,(!U.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),O(y.depthTexture,0);let Y=U.__webglTexture,H=Oe(y);if(y.depthTexture.format===Vr)Re(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(y.depthTexture.format===ro)Re(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function k(C){let y=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let U=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),U){let Y=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,U.removeEventListener("dispose",Y)};U.addEventListener("dispose",Y),y.__depthDisposeCallback=Y}y.__boundDepthTexture=U}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let U=C.texture.mipmaps;U&&U.length>0?Te(y.__webglFramebuffer[0],C):Te(y.__webglFramebuffer,C)}else if(q){y.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[U]),y.__webglDepthbuffer[U]===void 0)y.__webglDepthbuffer[U]=i.createRenderbuffer(),Pe(y.__webglDepthbuffer[U],C,!1);else{let Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=y.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,H)}}else{let U=C.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Pe(y.__webglDepthbuffer,C,!1);else{let Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(C,y,q){let U=n.get(C);y!==void 0&&_e(U.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&k(C)}function E(C){let y=C.texture,q=n.get(C),U=n.get(y);C.addEventListener("dispose",P);let Y=C.textures,H=C.isWebGLCubeRenderTarget===!0,oe=Y.length>1;if(oe||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=y.version,o.memory.textures++),H){q.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(y.mipmaps&&y.mipmaps.length>0){q.__webglFramebuffer[ne]=[];for(let be=0;be<y.mipmaps.length;be++)q.__webglFramebuffer[ne][be]=i.createFramebuffer()}else q.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){q.__webglFramebuffer=[];for(let ne=0;ne<y.mipmaps.length;ne++)q.__webglFramebuffer[ne]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(oe)for(let ne=0,be=Y.length;ne<be;ne++){let ge=n.get(Y[ne]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Re(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ne=0;ne<Y.length;ne++){let be=Y[ne];q.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ne]);let ge=r.convert(be.format,be.colorSpace),de=r.convert(be.type),le=S(be.internalFormat,ge,de,be.colorSpace,C.isXRRenderTarget===!0),Ee=Oe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,le,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,q.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),Be(i.TEXTURE_CUBE_MAP,y);for(let ne=0;ne<6;ne++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)_e(q.__webglFramebuffer[ne][be],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be);else _e(q.__webglFramebuffer[ne],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let ne=0,be=Y.length;ne<be;ne++){let ge=Y[ne],de=n.get(ge),le=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(le=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,de.__webglTexture),Be(le,ge),_e(q.__webglFramebuffer,C,ge,i.COLOR_ATTACHMENT0+ne,le,0),m(ge)&&p(le)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,U.__webglTexture),Be(ne,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)_e(q.__webglFramebuffer[be],C,y,i.COLOR_ATTACHMENT0,ne,be);else _e(q.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,ne,0);m(y)&&p(ne),t.unbindTexture()}C.depthBuffer&&k(C)}function ue(C){let y=C.textures;for(let q=0,U=y.length;q<U;q++){let Y=y[q];if(m(Y)){let H=M(C),oe=n.get(Y).__webglTexture;t.bindTexture(H,oe),p(H),t.unbindTexture()}}}let we=[],Ie=[];function Me(C){if(C.samples>0){if(Re(C)===!1){let y=C.textures,q=C.width,U=C.height,Y=i.COLOR_BUFFER_BIT,H=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(C),ne=y.length>1;if(ne)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let be=C.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ge]);let de=n.get(y[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,q,U,0,0,q,U,Y,i.NEAREST),c===!0&&(we.length=0,Ie.length=0,we.push(i.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.resolveDepthBuffer===!1&&(we.push(H),Ie.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ge]);let de=n.get(y[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Oe(C){return Math.min(s.maxSamples,C.samples)}function Re(C){let y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function We(C){let y=o.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function Ge(C,y){let q=C.colorSpace,U=C.format,Y=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Dn&&q!==Li&&(Dt.getTransfer(q)===Gt?(U!==Nn||Y!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),y}function ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=ee,this.setTextureCube=z,this.rebindTextures=ae,this.setupRenderTarget=E,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Re}function Jv(i,e){function t(n,s=Li){let r,o=Dt.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===Eh)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===Ac)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Zi)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Rh)return i.RGB;if(n===Nn)return i.RGBA;if(n===Vr)return i.DEPTH_COMPONENT;if(n===ro)return i.DEPTH_STENCIL;if(n===oo)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===Ch)return i.RG;if(n===Ic)return i.RG_INTEGER;if(n===Dc)return i.RGBA_INTEGER;if(n===Jo||n===$o||n===Qo||n===ea)if(o===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Nc||n===Fc||n===Uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oc||n===Bc||n===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oc||n===Bc)return o===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Kc||n===jc||n===Jc||n===$c||n===Qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return o===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===tl||n===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return o===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===sl||n===rl||n===ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===so?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Bo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:$v,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new $h,p={},M=t.getContextAttributes(),S=null,_=null,A=[],w=[],P=new et,N=null,b=new An;b.viewport=new vt;let v=new An;v.viewport=new vt;let I=[b,v],D=new fc,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let te=A[G];return te===void 0&&(te=new Zr,A[G]=te),te.getTargetRaySpace()},this.getControllerGrip=function(G){let te=A[G];return te===void 0&&(te=new Zr,A[G]=te),te.getGripSpace()},this.getHand=function(G){let te=A[G];return te===void 0&&(te=new Zr,A[G]=te),te.getHandSpace()};function O(G){let te=w.indexOf(G.inputSource);if(te===-1)return;let _e=A[te];_e!==void 0&&(_e.update(G.inputSource,G.frame,l||o),_e.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ee);for(let G=0;G<A.length;G++){let te=w[G];te!==null&&(w[G]=null,A[G].disconnect(te))}B=null,W=null,m.reset();for(let G in p)delete p[G];e.setRenderTarget(S),f=null,d=null,h=null,s=null,_=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Pe=null,Te=null;M.depth&&(Te=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?ro:Vr,Pe=M.stencil?so:Yi);let k={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(k),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ti(d.textureWidth,d.textureHeight,{format:Nn,type:Ln,depthTexture:new er(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ti(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(G){for(let te=0;te<G.removed.length;te++){let _e=G.removed[te],Pe=w.indexOf(_e);Pe>=0&&(w[Pe]=null,A[Pe].disconnect(_e))}for(let te=0;te<G.added.length;te++){let _e=G.added[te],Pe=w.indexOf(_e);if(Pe===-1){for(let k=0;k<A.length;k++)if(k>=w.length){w.push(_e),Pe=k;break}else if(w[k]===null){w[k]=_e,Pe=k;break}if(Pe===-1)break}let Te=A[Pe];Te&&Te.connect(_e)}}let z=new F,pe=new F;function me(G,te,_e){z.setFromMatrixPosition(te.matrixWorld),pe.setFromMatrixPosition(_e.matrixWorld);let Pe=z.distanceTo(pe),Te=te.projectionMatrix.elements,k=_e.projectionMatrix.elements,ae=Te[14]/(Te[10]-1),E=Te[14]/(Te[10]+1),ue=(Te[9]+1)/Te[5],we=(Te[9]-1)/Te[5],Ie=(Te[8]-1)/Te[0],Me=(k[8]+1)/k[0],Oe=ae*Ie,Re=ae*Me,We=Pe/(-Ie+Me),Ge=We*-Ie;if(te.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ge),G.translateZ(We),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Te[10]===-1)G.projectionMatrix.copy(te.projectionMatrix),G.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let ct=ae+We,C=E+We,y=Oe-Ge,q=Re+(Pe-Ge),U=ue*E/C*ct,Y=we*E/C*ct;G.projectionMatrix.makePerspective(y,q,U,Y,ct,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ye(G,te){te===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(te.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let te=G.near,_e=G.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),D.near=v.near=b.near=te,D.far=v.far=b.far=_e,(B!==D.near||W!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,W=D.far),D.layers.mask=G.layers.mask|6,b.layers.mask=D.layers.mask&3,v.layers.mask=D.layers.mask&5;let Pe=G.parent,Te=D.cameras;ye(D,Pe);for(let k=0;k<Te.length;k++)ye(Te[k],Pe);Te.length===2?me(D,b,v):D.projectionMatrix.copy(b.projectionMatrix),Be(G,D,Pe)};function Be(G,te,_e){_e===null?G.matrix.copy(te.matrixWorld):(G.matrix.copy(_e.matrixWorld),G.matrix.invert(),G.matrix.multiply(te.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(te.projectionMatrix),G.projectionMatrixInverse.copy(te.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=js*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(G){return p[G]};let He=null;function Ze(G,te){if(u=te.getViewerPose(l||o),g=te,u!==null){let _e=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Pe=!1;_e.length!==D.cameras.length&&(D.cameras.length=0,Pe=!0);for(let E=0;E<_e.length;E++){let ue=_e[E],we=null;if(f!==null)we=f.getViewport(ue);else{let Me=h.getViewSubImage(d,ue);we=Me.viewport,E===0&&(e.setRenderTargetTextures(_,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(_))}let Ie=I[E];Ie===void 0&&(Ie=new An,Ie.layers.enable(E),Ie.viewport=new vt,I[E]=Ie),Ie.matrix.fromArray(ue.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ue.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(we.x,we.y,we.width,we.height),E===0&&(D.matrix.copy(Ie.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pe===!0&&D.cameras.push(Ie)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let E=h.getDepthInformation(_e[0]);E&&E.isValid&&E.texture&&m.init(E,s.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let E=0;E<_e.length;E++){let ue=_e[E].camera;if(ue){let we=p[ue];we||(we=new Bo,p[ue]=we);let Ie=h.getCameraImage(ue);we.sourceTexture=Ie}}}}for(let _e=0;_e<A.length;_e++){let Pe=w[_e],Te=A[_e];Pe!==null&&Te!==void 0&&Te.update(Pe,te,l||o)}He&&He(G,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ne=new rp;Ne.setAnimationLoop(Ze),this.setAnimationLoop=function(G){He=G},this.dispose=function(){}}},hr=new Ci,ey=new ut;function ty(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Uh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),S=M.envMap,_=M.envMapRotation;S&&(m.envMap.value=S,hr.copy(_),hr.x*=-1,hr.y*=-1,hr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),m.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(hr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ny(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){let _=S.program;n.uniformBlockBinding(M,_)}function l(M,S){let _=s[M.id];_===void 0&&(g(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(M,A);let w=e.render.frame;r[M.id]!==w&&(d(M),r[M.id]=w)}function u(M){let S=h();M.__bindingPointIndex=S;let _=i.createBuffer(),A=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=s[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,P=_.length;w<P;w++){let N=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,v=N.length;b<v;b++){let I=N[b];if(f(I,w,b,A)===!0){let D=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],W=0;for(let O=0;O<B.length;O++){let V=B[O],ee=x(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+W,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,W),W+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,S,_,A){let w=M.value,P=S+"_"+_;if(A[P]===void 0)return typeof w=="number"||typeof w=="boolean"?A[P]=w:A[P]=w.clone(),!0;{let N=A[P];if(typeof w=="number"||typeof w=="boolean"){if(N!==w)return A[P]=w,!0}else if(N.equals(w)===!1)return N.copy(w),!0}return!1}function g(M){let S=M.uniforms,_=0,A=16;for(let P=0,N=S.length;P<N;P++){let b=Array.isArray(S[P])?S[P]:[S[P]];for(let v=0,I=b.length;v<I;v++){let D=b[v],B=Array.isArray(D.value)?D.value:[D.value];for(let W=0,O=B.length;W<O;W++){let V=B[W],ee=x(V),z=_%A,pe=z%ee.boundary,me=z+pe;_+=pe,me!==0&&A-me<ee.storage&&(_+=A-me),D.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=ee.storage}}}let w=_%A;return w>0&&(_+=A-w),M.__size=_,M.__cache={},this}function x(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ul=class{constructor(e={}){let{canvas:t=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=en;let w=0,P=0,N=null,b=-1,v=null,I=new vt,D=new vt,B=null,W=new Qe(0),O=0,V=t.width,ee=t.height,z=1,pe=null,me=null,ye=new vt(0,0,V,ee),Be=new vt(0,0,V,ee),He=!1,Ze=new $r,Ne=!1,G=!1,te=new ut,_e=new F,Pe=new vt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function ae(){return N===null?z:1}let E=n;function ue(T,K){return t.getContext(T,K)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",re,!1),E===null){let K="webgl2";if(E=ue(K,T),E===null)throw ue(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let we,Ie,Me,Oe,Re,We,Ge,ct,C,y,q,U,Y,H,oe,ne,be,ge,de,le,Ee,Ce,Se,ke;function R(){we=new y_(E),we.init(),Ce=new Jv(E,we),Ie=new f_(E,we,e,Ce),Me=new Kv(E,we),Ie.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),Oe=new S_(E),Re=new Uv,We=new jv(E,we,Me,Re,Ie,Ce,Oe),Ge=new m_(_),ct=new v_(_),C=new Cg(E),Se=new u_(E,C),y=new M_(E,C,Oe,Se),q=new w_(E,y,C,Oe),de=new E_(E,Ie,We),ne=new p_(Re),U=new Fv(_,Ge,ct,we,Ie,Se,ne),Y=new ty(_,Re),H=new Bv,oe=new Wv(we),ge=new h_(_,Ge,ct,Me,q,f,c),be=new Yv(_,q,Ie),ke=new ny(E,Oe,Ie,Me),le=new d_(E,we,Oe),Ee=new b_(E,we,Oe),Oe.programs=U.programs,_.capabilities=Ie,_.extensions=we,_.properties=Re,_.renderLists=H,_.shadowMap=be,_.state=Me,_.info=Oe}R();let X=new Qh(_,E);this.xr=X,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let T=we.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=we.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(V,ee,!1))},this.getSize=function(T){return T.set(V,ee)},this.setSize=function(T,K,ie=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,ee=K,t.width=Math.floor(T*z),t.height=Math.floor(K*z),ie===!0&&(t.style.width=T+"px",t.style.height=K+"px"),this.setViewport(0,0,T,K)},this.getDrawingBufferSize=function(T){return T.set(V*z,ee*z).floor()},this.setDrawingBufferSize=function(T,K,ie){V=T,ee=K,z=ie,t.width=Math.floor(T*ie),t.height=Math.floor(K*ie),this.setViewport(0,0,T,K)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(ye)},this.setViewport=function(T,K,ie,se){T.isVector4?ye.set(T.x,T.y,T.z,T.w):ye.set(T,K,ie,se),Me.viewport(I.copy(ye).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(Be)},this.setScissor=function(T,K,ie,se){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,K,ie,se),Me.scissor(D.copy(Be).multiplyScalar(z).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(T){Me.setScissorTest(He=T)},this.setOpaqueSort=function(T){pe=T},this.setTransparentSort=function(T){me=T},this.getClearColor=function(T){return T.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(T=!0,K=!0,ie=!0){let se=0;if(T){let j=!1;if(N!==null){let Le=N.texture.format;j=Le===Dc||Le===Ic||Le===Pc}if(j){let Le=N.texture.type,qe=Le===Ln||Le===Yi||Le===io||Le===so||Le===Rc||Le===Cc,it=ge.getClearColor(),tt=ge.getClearAlpha(),ft=it.r,mt=it.g,ht=it.b;qe?(g[0]=ft,g[1]=mt,g[2]=ht,g[3]=tt,E.clearBufferuiv(E.COLOR,0,g)):(x[0]=ft,x[1]=mt,x[2]=ht,x[3]=tt,E.clearBufferiv(E.COLOR,0,x))}else se|=E.COLOR_BUFFER_BIT}K&&(se|=E.DEPTH_BUFFER_BIT),ie&&(se|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",re,!1),ge.dispose(),H.dispose(),oe.dispose(),Re.dispose(),Ge.dispose(),ct.dispose(),q.dispose(),Se.dispose(),ke.dispose(),U.dispose(),X.dispose(),X.removeEventListener("sessionstart",Et),X.removeEventListener("sessionend",kt),Zt.stop()};function Z(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=Oe.autoReset,K=be.enabled,ie=be.autoUpdate,se=be.needsUpdate,j=be.type;R(),Oe.autoReset=T,be.enabled=K,be.autoUpdate=ie,be.needsUpdate=se,be.type=j}function re(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function J(T){let K=T.target;K.removeEventListener("dispose",J),xe(K)}function xe(T){De(T),Re.remove(T)}function De(T){let K=Re.get(T).programs;K!==void 0&&(K.forEach(function(ie){U.releaseProgram(ie)}),T.isShaderMaterial&&U.releaseShaderCache(T))}this.renderBufferDirect=function(T,K,ie,se,j,Le){K===null&&(K=Te);let qe=j.isMesh&&j.matrixWorld.determinant()<0,it=wn(T,K,ie,se,j);Me.setMaterial(se,qe);let tt=ie.index,ft=1;if(se.wireframe===!0){if(tt=y.getWireframeAttribute(ie),tt===void 0)return;ft=2}let mt=ie.drawRange,ht=ie.attributes.position,Tt=mt.start*ft,L=(mt.start+mt.count)*ft;Le!==null&&(Tt=Math.max(Tt,Le.start*ft),L=Math.min(L,(Le.start+Le.count)*ft)),tt!==null?(Tt=Math.max(Tt,0),L=Math.min(L,tt.count)):ht!=null&&(Tt=Math.max(Tt,0),L=Math.min(L,ht.count));let $=L-Tt;if($<0||$===1/0)return;Se.setup(j,se,it,ie,tt);let Q,he=le;if(tt!==null&&(Q=C.get(tt),he=Ee,he.setIndex(Q)),j.isMesh)se.wireframe===!0?(Me.setLineWidth(se.wireframeLinewidth*ae()),he.setMode(E.LINES)):he.setMode(E.TRIANGLES);else if(j.isLine){let ce=se.linewidth;ce===void 0&&(ce=1),Me.setLineWidth(ce*ae()),j.isLineSegments?he.setMode(E.LINES):j.isLineLoop?he.setMode(E.LINE_LOOP):he.setMode(E.LINE_STRIP)}else j.isPoints?he.setMode(E.POINTS):j.isSprite&&he.setMode(E.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))he.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let ce=j._multiDrawStarts,Ue=j._multiDrawCounts,fe=j._multiDrawCount,Ke=tt?C.get(tt).bytesPerElement:1,$e=Re.get(se).currentProgram.getUniforms();for(let nt=0;nt<fe;nt++)$e.setValue(E,"_gl_DrawID",nt),he.render(ce[nt]/Ke,Ue[nt])}else if(j.isInstancedMesh)he.renderInstances(Tt,$,j.count);else if(ie.isInstancedBufferGeometry){let ce=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ue=Math.min(ie.instanceCount,ce);he.renderInstances(Tt,$,Ue)}else he.render(Tt,$)};function rt(T,K,ie){T.transparent===!0&&T.side===ln&&T.forceSinglePass===!1?(T.side=Kn,T.needsUpdate=!0,Fe(T,K,ie),T.side=Hn,T.needsUpdate=!0,Fe(T,K,ie),T.side=ln):Fe(T,K,ie)}this.compile=function(T,K,ie=null){ie===null&&(ie=T),p=oe.get(ie),p.init(K),S.push(p),ie.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),T!==ie&&T.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let se=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Le=j.material;if(Le)if(Array.isArray(Le))for(let qe=0;qe<Le.length;qe++){let it=Le[qe];rt(it,ie,j),se.add(it)}else rt(Le,ie,j),se.add(Le)}),p=S.pop(),se},this.compileAsync=function(T,K,ie=null){let se=this.compile(T,K,ie);return new Promise(j=>{function Le(){if(se.forEach(function(qe){Re.get(qe).currentProgram.isReady()&&se.delete(qe)}),se.size===0){j(T);return}setTimeout(Le,10)}we.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Ve=null;function ot(T){Ve&&Ve(T)}function Et(){Zt.stop()}function kt(){Zt.start()}let Zt=new rp;Zt.setAnimationLoop(ot),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(T){Ve=T,X.setAnimationLoop(T),T===null?Zt.stop():Zt.start()},X.addEventListener("sessionstart",Et),X.addEventListener("sessionend",kt),this.render=function(T,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(K),K=X.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,K,N),p=oe.get(T,S.length),p.init(K),S.push(p),te.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Ze.setFromProjectionMatrix(te,Ti,K.reversedDepth),G=this.localClippingEnabled,Ne=ne.init(this.clippingPlanes,G),m=H.get(T,M.length),m.init(),M.push(m),X.enabled===!0&&X.isPresenting===!0){let Le=_.xr.getDepthSensingMesh();Le!==null&&nn(Le,K,-1/0,_.sortObjects)}nn(T,K,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(pe,me),k=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,k&&ge.addToRenderList(m,T),this.info.render.frame++,Ne===!0&&ne.beginShadows();let ie=p.state.shadowsArray;be.render(ie,T,K),Ne===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=m.opaque,j=m.transmissive;if(p.setupLights(),K.isArrayCamera){let Le=K.cameras;if(j.length>0)for(let qe=0,it=Le.length;qe<it;qe++){let tt=Le[qe];En(se,j,T,tt)}k&&ge.render(T);for(let qe=0,it=Le.length;qe<it;qe++){let tt=Le[qe];on(m,T,tt,tt.viewport)}}else j.length>0&&En(se,j,T,K),k&&ge.render(T),on(m,T,K);N!==null&&P===0&&(We.updateMultisampleRenderTarget(N),We.updateRenderTargetMipmap(N)),T.isScene===!0&&T.onAfterRender(_,T,K),Se.resetDefaultState(),b=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],Ne===!0&&ne.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function nn(T,K,ie,se){if(T.visible===!1)return;if(T.layers.test(K.layers)){if(T.isGroup)ie=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(K);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ze.intersectsSprite(T)){se&&Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(te);let qe=q.update(T),it=T.material;it.visible&&m.push(T,qe,it,ie,Pe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ze.intersectsObject(T))){let qe=q.update(T),it=T.material;if(se&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pe.copy(T.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Pe.copy(qe.boundingSphere.center)),Pe.applyMatrix4(T.matrixWorld).applyMatrix4(te)),Array.isArray(it)){let tt=qe.groups;for(let ft=0,mt=tt.length;ft<mt;ft++){let ht=tt[ft],Tt=it[ht.materialIndex];Tt&&Tt.visible&&m.push(T,qe,Tt,ie,Pe.z,ht)}}else it.visible&&m.push(T,qe,it,ie,Pe.z,null)}}let Le=T.children;for(let qe=0,it=Le.length;qe<it;qe++)nn(Le[qe],K,ie,se)}function on(T,K,ie,se){let j=T.opaque,Le=T.transmissive,qe=T.transparent;p.setupLightsView(ie),Ne===!0&&ne.setGlobalState(_.clippingPlanes,ie),se&&Me.viewport(I.copy(se)),j.length>0&&ei(j,K,ie),Le.length>0&&ei(Le,K,ie),qe.length>0&&ei(qe,K,ie),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function En(T,K,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[se.id]===void 0&&(p.state.transmissionRenderTarget[se.id]=new ti(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?Zi:Ln,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let Le=p.state.transmissionRenderTarget[se.id],qe=se.viewport||I;Le.setSize(qe.z*_.transmissionResolutionScale,qe.w*_.transmissionResolutionScale);let it=_.getRenderTarget(),tt=_.getActiveCubeFace(),ft=_.getActiveMipmapLevel();_.setRenderTarget(Le),_.getClearColor(W),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),k&&ge.render(ie);let mt=_.toneMapping;_.toneMapping=_s;let ht=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),p.setupLightsView(se),Ne===!0&&ne.setGlobalState(_.clippingPlanes,se),ei(T,ie,se),We.updateMultisampleRenderTarget(Le),We.updateRenderTargetMipmap(Le),we.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let L=0,$=K.length;L<$;L++){let Q=K[L],he=Q.object,ce=Q.geometry,Ue=Q.material,fe=Q.group;if(Ue.side===ln&&he.layers.test(se.layers)){let Ke=Ue.side;Ue.side=Kn,Ue.needsUpdate=!0,Ae(he,ie,se,ce,Ue,fe),Ue.side=Ke,Ue.needsUpdate=!0,Tt=!0}}Tt===!0&&(We.updateMultisampleRenderTarget(Le),We.updateRenderTargetMipmap(Le))}_.setRenderTarget(it,tt,ft),_.setClearColor(W,O),ht!==void 0&&(se.viewport=ht),_.toneMapping=mt}function ei(T,K,ie){let se=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Le=T.length;j<Le;j++){let qe=T[j],it=qe.object,tt=qe.geometry,ft=qe.group,mt=qe.material;mt.allowOverride===!0&&se!==null&&(mt=se),it.layers.test(ie.layers)&&Ae(it,K,ie,tt,mt,ft)}}function Ae(T,K,ie,se,j,Le){T.onBeforeRender(_,K,ie,se,j,Le),T.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(_,K,ie,se,T,Le),j.transparent===!0&&j.side===ln&&j.forceSinglePass===!1?(j.side=Kn,j.needsUpdate=!0,_.renderBufferDirect(ie,K,se,j,T,Le),j.side=Hn,j.needsUpdate=!0,_.renderBufferDirect(ie,K,se,j,T,Le),j.side=ln):_.renderBufferDirect(ie,K,se,j,T,Le),T.onAfterRender(_,K,ie,se,j,Le)}function Fe(T,K,ie){K.isScene!==!0&&(K=Te);let se=Re.get(T),j=p.state.lights,Le=p.state.shadowsArray,qe=j.state.version,it=U.getParameters(T,j.state,Le,K,ie),tt=U.getProgramCacheKey(it),ft=se.programs;se.environment=T.isMeshStandardMaterial?K.environment:null,se.fog=K.fog,se.envMap=(T.isMeshStandardMaterial?ct:Ge).get(T.envMap||se.environment),se.envMapRotation=se.environment!==null&&T.envMap===null?K.environmentRotation:T.envMapRotation,ft===void 0&&(T.addEventListener("dispose",J),ft=new Map,se.programs=ft);let mt=ft.get(tt);if(mt!==void 0){if(se.currentProgram===mt&&se.lightsStateVersion===qe)return zt(T,it),mt}else it.uniforms=U.getUniforms(T),T.onBeforeCompile(it,_),mt=U.acquireProgram(it,tt),ft.set(tt,mt),se.uniforms=it.uniforms;let ht=se.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ht.clippingPlanes=ne.uniform),zt(T,it),se.needsLights=Gn(T),se.lightsStateVersion=qe,se.needsLights&&(ht.ambientLightColor.value=j.state.ambient,ht.lightProbe.value=j.state.probe,ht.directionalLights.value=j.state.directional,ht.directionalLightShadows.value=j.state.directionalShadow,ht.spotLights.value=j.state.spot,ht.spotLightShadows.value=j.state.spotShadow,ht.rectAreaLights.value=j.state.rectArea,ht.ltc_1.value=j.state.rectAreaLTC1,ht.ltc_2.value=j.state.rectAreaLTC2,ht.pointLights.value=j.state.point,ht.pointLightShadows.value=j.state.pointShadow,ht.hemisphereLights.value=j.state.hemi,ht.directionalShadowMap.value=j.state.directionalShadowMap,ht.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ht.spotShadowMap.value=j.state.spotShadowMap,ht.spotLightMatrix.value=j.state.spotLightMatrix,ht.spotLightMap.value=j.state.spotLightMap,ht.pointShadowMap.value=j.state.pointShadowMap,ht.pointShadowMatrix.value=j.state.pointShadowMatrix),se.currentProgram=mt,se.uniformsList=null,mt}function pt(T){if(T.uniformsList===null){let K=T.currentProgram.getUniforms();T.uniformsList=ho.seqWithValue(K.seq,T.uniforms)}return T.uniformsList}function zt(T,K){let ie=Re.get(T);ie.outputColorSpace=K.outputColorSpace,ie.batching=K.batching,ie.batchingColor=K.batchingColor,ie.instancing=K.instancing,ie.instancingColor=K.instancingColor,ie.instancingMorph=K.instancingMorph,ie.skinning=K.skinning,ie.morphTargets=K.morphTargets,ie.morphNormals=K.morphNormals,ie.morphColors=K.morphColors,ie.morphTargetsCount=K.morphTargetsCount,ie.numClippingPlanes=K.numClippingPlanes,ie.numIntersection=K.numClipIntersection,ie.vertexAlphas=K.vertexAlphas,ie.vertexTangents=K.vertexTangents,ie.toneMapping=K.toneMapping}function wn(T,K,ie,se,j){K.isScene!==!0&&(K=Te),We.resetTextureUnits();let Le=K.fog,qe=se.isMeshStandardMaterial?K.environment:null,it=N===null?_.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Dn,tt=(se.isMeshStandardMaterial?ct:Ge).get(se.envMap||qe),ft=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,mt=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),ht=!!ie.morphAttributes.position,Tt=!!ie.morphAttributes.normal,L=!!ie.morphAttributes.color,$=_s;se.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&($=_.toneMapping);let Q=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,he=Q!==void 0?Q.length:0,ce=Re.get(se),Ue=p.state.lights;if(Ne===!0&&(G===!0||T!==v)){let lt=T===v&&se.id===b;ne.setState(se,T,lt)}let fe=!1;se.version===ce.__version?(ce.needsLights&&ce.lightsStateVersion!==Ue.state.version||ce.outputColorSpace!==it||j.isBatchedMesh&&ce.batching===!1||!j.isBatchedMesh&&ce.batching===!0||j.isBatchedMesh&&ce.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&ce.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&ce.instancing===!1||!j.isInstancedMesh&&ce.instancing===!0||j.isSkinnedMesh&&ce.skinning===!1||!j.isSkinnedMesh&&ce.skinning===!0||j.isInstancedMesh&&ce.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ce.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ce.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ce.instancingMorph===!1&&j.morphTexture!==null||ce.envMap!==tt||se.fog===!0&&ce.fog!==Le||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==ne.numPlanes||ce.numIntersection!==ne.numIntersection)||ce.vertexAlphas!==ft||ce.vertexTangents!==mt||ce.morphTargets!==ht||ce.morphNormals!==Tt||ce.morphColors!==L||ce.toneMapping!==$||ce.morphTargetsCount!==he)&&(fe=!0):(fe=!0,ce.__version=se.version);let Ke=ce.currentProgram;fe===!0&&(Ke=Fe(se,K,j));let $e=!1,nt=!1,at=!1,ze=Ke.getUniforms(),je=ce.uniforms;if(Me.useProgram(Ke.program)&&($e=!0,nt=!0,at=!0),se.id!==b&&(b=se.id,nt=!0),$e||v!==T){Me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ze.setValue(E,"projectionMatrix",T.projectionMatrix),ze.setValue(E,"viewMatrix",T.matrixWorldInverse);let Je=ze.map.cameraPosition;Je!==void 0&&Je.setValue(E,_e.setFromMatrixPosition(T.matrixWorld)),Ie.logarithmicDepthBuffer&&ze.setValue(E,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&ze.setValue(E,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,nt=!0,at=!0)}if(j.isSkinnedMesh){ze.setOptional(E,j,"bindMatrix"),ze.setOptional(E,j,"bindMatrixInverse");let lt=j.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),ze.setValue(E,"boneTexture",lt.boneTexture,We))}j.isBatchedMesh&&(ze.setOptional(E,j,"batchingTexture"),ze.setValue(E,"batchingTexture",j._matricesTexture,We),ze.setOptional(E,j,"batchingIdTexture"),ze.setValue(E,"batchingIdTexture",j._indirectTexture,We),ze.setOptional(E,j,"batchingColorTexture"),j._colorsTexture!==null&&ze.setValue(E,"batchingColorTexture",j._colorsTexture,We));let Xe=ie.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&de.update(j,ie,Ke),(nt||ce.receiveShadow!==j.receiveShadow)&&(ce.receiveShadow=j.receiveShadow,ze.setValue(E,"receiveShadow",j.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(je.envMap.value=tt,je.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&K.environment!==null&&(je.envMapIntensity.value=K.environmentIntensity),nt&&(ze.setValue(E,"toneMappingExposure",_.toneMappingExposure),ce.needsLights&&dn(je,at),Le&&se.fog===!0&&Y.refreshFogUniforms(je,Le),Y.refreshMaterialUniforms(je,se,z,ee,p.state.transmissionRenderTarget[T.id]),ho.upload(E,pt(ce),je,We)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(ho.upload(E,pt(ce),je,We),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&ze.setValue(E,"center",j.center),ze.setValue(E,"modelViewMatrix",j.modelViewMatrix),ze.setValue(E,"normalMatrix",j.normalMatrix),ze.setValue(E,"modelMatrix",j.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let lt=se.uniformsGroups;for(let Je=0,Rt=lt.length;Je<Rt;Je++){let It=lt[Je];ke.update(It,Ke),ke.bind(It,Ke)}}return Ke}function dn(T,K){T.ambientLightColor.needsUpdate=K,T.lightProbe.needsUpdate=K,T.directionalLights.needsUpdate=K,T.directionalLightShadows.needsUpdate=K,T.pointLights.needsUpdate=K,T.pointLightShadows.needsUpdate=K,T.spotLights.needsUpdate=K,T.spotLightShadows.needsUpdate=K,T.rectAreaLights.needsUpdate=K,T.hemisphereLights.needsUpdate=K}function Gn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,K,ie){let se=Re.get(T);se.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Re.get(T.texture).__webglTexture=K,Re.get(T.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ie,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,K){let ie=Re.get(T);ie.__webglFramebuffer=K,ie.__useDefaultFramebuffer=K===void 0};let Qt=E.createFramebuffer();this.setRenderTarget=function(T,K=0,ie=0){N=T,w=K,P=ie;let se=!0,j=null,Le=!1,qe=!1;if(T){let tt=Re.get(T);if(tt.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(E.FRAMEBUFFER,null),se=!1;else if(tt.__webglFramebuffer===void 0)We.setupRenderTarget(T);else if(tt.__hasExternalTextures)We.rebindTextures(T,Re.get(T.texture).__webglTexture,Re.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ht=T.depthTexture;if(tt.__boundDepthTexture!==ht){if(ht!==null&&Re.has(ht)&&(T.width!==ht.image.width||T.height!==ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(T)}}let ft=T.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(qe=!0);let mt=Re.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(mt[K])?j=mt[K][ie]:j=mt[K],Le=!0):T.samples>0&&We.useMultisampledRTT(T)===!1?j=Re.get(T).__webglMultisampledFramebuffer:Array.isArray(mt)?j=mt[ie]:j=mt,I.copy(T.viewport),D.copy(T.scissor),B=T.scissorTest}else I.copy(ye).multiplyScalar(z).floor(),D.copy(Be).multiplyScalar(z).floor(),B=He;if(ie!==0&&(j=Qt),Me.bindFramebuffer(E.FRAMEBUFFER,j)&&se&&Me.drawBuffers(T,j),Me.viewport(I),Me.scissor(D),Me.setScissorTest(B),Le){let tt=Re.get(T.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+K,tt.__webglTexture,ie)}else if(qe){let tt=K;for(let ft=0;ft<T.textures.length;ft++){let mt=Re.get(T.textures[ft]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+ft,mt.__webglTexture,ie,tt)}}else if(T!==null&&ie!==0){let tt=Re.get(T.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,tt.__webglTexture,ie)}b=-1},this.readRenderTargetPixels=function(T,K,ie,se,j,Le,qe,it=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=Re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qe!==void 0&&(tt=tt[qe]),tt){Me.bindFramebuffer(E.FRAMEBUFFER,tt);try{let ft=T.textures[it],mt=ft.format,ht=ft.type;if(!Ie.textureFormatReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=T.width-se&&ie>=0&&ie<=T.height-j&&(T.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+it),E.readPixels(K,ie,se,j,Ce.convert(mt),Ce.convert(ht),Le))}finally{let ft=N!==null?Re.get(N).__webglFramebuffer:null;Me.bindFramebuffer(E.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(T,K,ie,se,j,Le,qe,it=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=Re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qe!==void 0&&(tt=tt[qe]),tt)if(K>=0&&K<=T.width-se&&ie>=0&&ie<=T.height-j){Me.bindFramebuffer(E.FRAMEBUFFER,tt);let ft=T.textures[it],mt=ft.format,ht=ft.type;if(!Ie.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Tt),E.bufferData(E.PIXEL_PACK_BUFFER,Le.byteLength,E.STREAM_READ),T.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+it),E.readPixels(K,ie,se,j,Ce.convert(mt),Ce.convert(ht),0);let L=N!==null?Re.get(N).__webglFramebuffer:null;Me.bindFramebuffer(E.FRAMEBUFFER,L);let $=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await If(E,$,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Tt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Le),E.deleteBuffer(Tt),E.deleteSync($),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,K=null,ie=0){let se=Math.pow(2,-ie),j=Math.floor(T.image.width*se),Le=Math.floor(T.image.height*se),qe=K!==null?K.x:0,it=K!==null?K.y:0;We.setTexture2D(T,0),E.copyTexSubImage2D(E.TEXTURE_2D,ie,0,0,qe,it,j,Le),Me.unbindTexture()};let On=E.createFramebuffer(),Wn=E.createFramebuffer();this.copyTextureToTexture=function(T,K,ie=null,se=null,j=0,Le=null){Le===null&&(j!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=j,j=0):Le=0);let qe,it,tt,ft,mt,ht,Tt,L,$,Q=T.isCompressedTexture?T.mipmaps[Le]:T.image;if(ie!==null)qe=ie.max.x-ie.min.x,it=ie.max.y-ie.min.y,tt=ie.isBox3?ie.max.z-ie.min.z:1,ft=ie.min.x,mt=ie.min.y,ht=ie.isBox3?ie.min.z:0;else{let Xe=Math.pow(2,-j);qe=Math.floor(Q.width*Xe),it=Math.floor(Q.height*Xe),T.isDataArrayTexture?tt=Q.depth:T.isData3DTexture?tt=Math.floor(Q.depth*Xe):tt=1,ft=0,mt=0,ht=0}se!==null?(Tt=se.x,L=se.y,$=se.z):(Tt=0,L=0,$=0);let he=Ce.convert(K.format),ce=Ce.convert(K.type),Ue;K.isData3DTexture?(We.setTexture3D(K,0),Ue=E.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(We.setTexture2DArray(K,0),Ue=E.TEXTURE_2D_ARRAY):(We.setTexture2D(K,0),Ue=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,K.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,K.unpackAlignment);let fe=E.getParameter(E.UNPACK_ROW_LENGTH),Ke=E.getParameter(E.UNPACK_IMAGE_HEIGHT),$e=E.getParameter(E.UNPACK_SKIP_PIXELS),nt=E.getParameter(E.UNPACK_SKIP_ROWS),at=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Q.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Q.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ft),E.pixelStorei(E.UNPACK_SKIP_ROWS,mt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ht);let ze=T.isDataArrayTexture||T.isData3DTexture,je=K.isDataArrayTexture||K.isData3DTexture;if(T.isDepthTexture){let Xe=Re.get(T),lt=Re.get(K),Je=Re.get(Xe.__renderTarget),Rt=Re.get(lt.__renderTarget);Me.bindFramebuffer(E.READ_FRAMEBUFFER,Je.__webglFramebuffer),Me.bindFramebuffer(E.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let It=0;It<tt;It++)ze&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Re.get(T).__webglTexture,j,ht+It),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Re.get(K).__webglTexture,Le,$+It)),E.blitFramebuffer(ft,mt,qe,it,Tt,L,qe,it,E.DEPTH_BUFFER_BIT,E.NEAREST);Me.bindFramebuffer(E.READ_FRAMEBUFFER,null),Me.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||Re.has(T)){let Xe=Re.get(T),lt=Re.get(K);Me.bindFramebuffer(E.READ_FRAMEBUFFER,On),Me.bindFramebuffer(E.DRAW_FRAMEBUFFER,Wn);for(let Je=0;Je<tt;Je++)ze?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Xe.__webglTexture,j,ht+Je):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Xe.__webglTexture,j),je?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,lt.__webglTexture,Le,$+Je):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,lt.__webglTexture,Le),j!==0?E.blitFramebuffer(ft,mt,qe,it,Tt,L,qe,it,E.COLOR_BUFFER_BIT,E.NEAREST):je?E.copyTexSubImage3D(Ue,Le,Tt,L,$+Je,ft,mt,qe,it):E.copyTexSubImage2D(Ue,Le,Tt,L,ft,mt,qe,it);Me.bindFramebuffer(E.READ_FRAMEBUFFER,null),Me.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else je?T.isDataTexture||T.isData3DTexture?E.texSubImage3D(Ue,Le,Tt,L,$,qe,it,tt,he,ce,Q.data):K.isCompressedArrayTexture?E.compressedTexSubImage3D(Ue,Le,Tt,L,$,qe,it,tt,he,Q.data):E.texSubImage3D(Ue,Le,Tt,L,$,qe,it,tt,he,ce,Q):T.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Le,Tt,L,qe,it,he,ce,Q.data):T.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Le,Tt,L,Q.width,Q.height,he,Q.data):E.texSubImage2D(E.TEXTURE_2D,Le,Tt,L,qe,it,he,ce,Q);E.pixelStorei(E.UNPACK_ROW_LENGTH,fe),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ke),E.pixelStorei(E.UNPACK_SKIP_PIXELS,$e),E.pixelStorei(E.UNPACK_SKIP_ROWS,nt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,at),Le===0&&K.generateMipmaps&&E.generateMipmap(Ue),Me.unbindTexture()},this.initRenderTarget=function(T){Re.get(T).__webglFramebuffer===void 0&&We.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?We.setTextureCube(T,0):T.isData3DTexture?We.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?We.setTexture2DArray(T,0):We.setTexture2D(T,0),Me.unbindTexture()},this.resetState=function(){w=0,P=0,N=null,Me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var hp={type:"change"},iu={type:"start"},dp={type:"end"},fl=new fi,up=new kn,iy=Math.cos(70*na.DEG2RAD),yn=new F,ci=2*Math.PI,Yt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nu=1e-6,pl=class extends Zo{constructor(e,t=null){super(e,t),this.state=Yt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ns.ROTATE,MIDDLE:Ns.DOLLY,RIGHT:Ns.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new pn,this._lastTargetPosition=new F,this._quat=new pn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new to,this._sphericalDelta=new to,this._scale=1,this._panOffset=new F,this._rotateStart=new et,this._rotateEnd=new et,this._rotateDelta=new et,this._panStart=new et,this._panEnd=new et,this._panDelta=new et,this._dollyStart=new et,this._dollyEnd=new et,this._dollyDelta=new et,this._dollyDirection=new F,this._mouse=new et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ry.bind(this),this._onPointerDown=sy.bind(this),this._onPointerUp=oy.bind(this),this._onContextMenu=fy.bind(this),this._onMouseWheel=ly.bind(this),this._onKeyDown=hy.bind(this),this._onTouchStart=uy.bind(this),this._onTouchMove=dy.bind(this),this._onMouseDown=ay.bind(this),this._onMouseMove=cy.bind(this),this._interceptControlDown=py.bind(this),this._interceptControlUp=my.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(hp),this.update(),this.state=Yt.NONE}update(e=null){let t=this.object.position;yn.copy(t).sub(this.target),yn.applyQuaternion(this._quat),this._spherical.setFromVector3(yn),this.autoRotate&&this.state===Yt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ci:n>Math.PI&&(n-=ci),s<-Math.PI?s+=ci:s>Math.PI&&(s-=ci),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(yn.setFromSpherical(this._spherical),yn.applyQuaternion(this._quatInverse),t.copy(this.target).add(yn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=yn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=yn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fl.origin.copy(this.object.position),fl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fl.direction))<iy?this.object.lookAt(this.target):(up.setFromNormalAndCoplanarPoint(this.object.up,this.target),fl.intersectPlane(up,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>nu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nu||this._lastTargetPosition.distanceToSquared(this.target)>nu?(this.dispatchEvent(hp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ci/60*this.autoRotateSpeed*e:ci/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yn.setFromMatrixColumn(t,0),yn.multiplyScalar(-e),this._panOffset.add(yn)}_panUp(e,t){this.screenSpacePanning===!0?yn.setFromMatrixColumn(t,1):(yn.setFromMatrixColumn(t,0),yn.crossVectors(this.object.up,yn)),yn.multiplyScalar(e),this._panOffset.add(yn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;yn.copy(s).sub(this.target);let r=yn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/t.clientHeight),this._rotateUp(ci*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/t.clientHeight),this._rotateUp(ci*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new et,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function sy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function ry(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function oy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(dp),this.state=Yt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ay(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Yt.DOLLY;break;case Ns.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Yt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Yt.ROTATE}break;case Ns.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Yt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Yt.PAN}break;default:this.state=Yt.NONE}this.state!==Yt.NONE&&this.dispatchEvent(iu)}function cy(i){switch(this.state){case Yt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Yt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Yt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ly(i){this.enabled===!1||this.enableZoom===!1||this.state!==Yt.NONE||(i.preventDefault(),this.dispatchEvent(iu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(dp))}function hy(i){this.enabled!==!1&&this._handleKeyDown(i)}function uy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Yt.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Yt.TOUCH_PAN;break;default:this.state=Yt.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Yt.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Yt.TOUCH_DOLLY_ROTATE;break;default:this.state=Yt.NONE}break;default:this.state=Yt.NONE}this.state!==Yt.NONE&&this.dispatchEvent(iu)}function dy(i){switch(this._trackPointer(i),this.state){case Yt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Yt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Yt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Yt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Yt.NONE}}function fy(i){this.enabled!==!1&&i.preventDefault()}function py(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function my(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Wt=Math.round(140)+1;var fp=14,fo=14,su=-8.5,hn=Math.PI*2,mp=i=>Math.max(0,Math.min(1,i)),ru=(i,e,t)=>i+(e-i)*t,Pn=(i,e,t)=>{let n=mp((t-i)/(e-i));return n*n*(3-2*n)},Fs=(i,e,t,n,s,r)=>Math.exp(-(((i-t)/s)**2+((e-n)/r)**2)),gp=i=>2.8+.3*Math.cos(hn*i/28);function po(i){return-1.16-1.52*Math.cos((i-.48)*.43)+.43*Math.sin(i*.83+.4)+.15*Math.sin(i*1.64)+Pn(9,14,Math.abs(i))*(i<0?2.5:1.72)*Math.exp(-(((Math.abs(i)-12.8)/2.6)**2))-gp(i)}function Fn(i,e){let t=i-po(e),n=-t;if(t>=0){let u=-3.42*(1-Math.exp(-t*.117))-.26*Pn(3,11,t),h=.6*Fs(i,e,6,-4.8,3.35,2.1)+.28*Fs(i,e,7.3,7.2,2.35,2.1),d=.07*Math.sin(.88*i+.27*e)*Math.sin(.65*e+.22*i)+.035*Math.sin(2.4*e+.82*i),f=Pn(9,10.8,Math.abs(e)),g=Pn(12,14,i),x=.54*Fs(i,e,10.6,-10.2,2.8,1.5)+.42*Fs(i,e,11.1,9.8,3,1.8);return 0+u+Pn(0,3.5,t)*(h+d+f*(x+.32*Math.sin(e*.65)*Math.sin(i*.51))-g*.11*Math.sin(e*.44))}let s=1.06*Pn(3.6,8.9,n),r=.16*n+(.42*Math.sin(e*.38-.5)+.16*Math.sin(i*.91+e*.37))*Pn(2.8,8,n),o=1.45*Fs(i,e,-7.8,-6,3.45,2.6)+.6*Fs(i,e,-8.2,6.1,2.8,2.4),a=Pn(9,11,Math.abs(e)),c=Pn(12,14,-i),l=.63*Fs(i,e,-8.3,-10.5,3.6,2.5)+.48*Fs(i,e,-8.8,10.9,2.7,2.4)+.28*Math.sin(.43*e-.81)*Math.cos(.66*i);return 0+s+r+Pn(.6,4.4,n)*o+Pn(.45,3.2,n)*(.035*Math.sin(1.72*i+e*.46)+.04*Math.sin(i*.64-e*1.3))+Pn(2.5,6.5,n)*(a*l-c*.3)}var ou=[[5.6,-4.15,1.52,.77],[7.3,-4.15,1.5,.78],[1.95,6.65,1.3,.56],[6.8,5.85,.91,.47],[10.6,-10.2,1.7,.95],[11.1,9.8,1.55,.75],[2.9,-11.65,1,.54],[3.6,11.35,1.25,.52]],Bt=i=>new Qe(i);function pp(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var fr=class{constructor(){this.p=[],this.col=[]}tri(e,t,n,s,r=s,o=s){this.p.push(...e,...t,...n),this.col.push(s.r,s.g,s.b,r.r,r.g,r.b,o.r,o.g,o.b)}quad(e,t,n,s,r){this.tri(e,t,n,r),this.tri(e,n,s,r)}geom(){let e=new Nt;return e.setAttribute("position",new Lt(this.p,3)),e.setAttribute("color",new Lt(this.col,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function sa(i,e,t,n,s=!1){if(!i.p.length)return null;let r=new Ut(i.geom(),e);return r.name=t,r.receiveShadow=!0,r.castShadow=s,n.add(r),r}var xt=(i,e,t)=>ru(e,t,i()),Fi=(i,e,t)=>i.clone().lerp(e,mp(t));function xp(i){let e=new an;e.name="Tidal notch \xB7 earth / reef / palms",i.add(e);let t=pp(1828317),n=new Cn({vertexColors:!0,roughness:.88,metalness:0,side:ln}),s=new Cn({vertexColors:!0,roughness:.94}),r=new si(new Uint8Array([98,98,98,255]),1,1);r.needsUpdate=!0;let o=null,a=!0,c={value:r};typeof document<"u"&&new tr().load("./assets/shore-sand-03.webp",L=>{if(!a){L.dispose();return}L.wrapS=L.wrapT=zi,L.anisotropy=4,L.colorSpace=Li,L.needsUpdate=!0,o=L,c.value=L},void 0,()=>{}),s.onBeforeCompile=L=>{L.uniforms.uShoreSand=c,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vShoreGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShoreGround = position;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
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
    `)},s.customProgramCacheKey=()=>"shoregrain-v4-waterline";let l=Bt(15387796),u=Bt(12033138),h=Bt(9868410),d=Bt(14143919),f=Bt(9218656),g=Bt(6785366);function x(L,$){let Q=po($)-L;return Pn(4.65,7.1,Q+.45*Math.sin($*.88)+.38*Math.sin($*.39+L*1.4))}let m=Wt-1,p=Wt-1,M=[],S=[],_=[];for(let L=0;L<=p;L++){let $=-14+L*.2;for(let Q=0;Q<=m;Q++){let he=-14+Q*.2,ce=Fn(he,$),Ue=x(he,$);M.push(he,ce,$);let fe=.5+.26*Math.sin(he*.88+$*.4)+.18*Math.sin($*1.3-he*.31),Ke=Fi(u,l,Pn(.02,.53,ce+.05*Math.sin($*1.46)));if(ce<0&&Ke.lerp(Fi(h,d,.4+fe*.6),Pn(0,1.85,-ce)),Ke.lerp(Fi(g,f,fe),Ue).multiplyScalar(.96+.055*fe),S.push(Ke.r,Ke.g,Ke.b),Q<m&&L<p){let $e=L*(m+1)+Q,nt=$e+1,at=$e+m+1,ze=at+1;_.push($e,at,nt,nt,at,ze)}}}let A=new Nt;A.setAttribute("position",new Lt(M,3)),A.setAttribute("color",new Lt(S,3)),A.setIndex(_),A.computeVertexNormals(),A.computeBoundingSphere();let w=new Ut(A,s);w.castShadow=!0,w.receiveShadow=!0,w.name="Continuous beach, grass dune and bathymetry",e.add(w);let P=new Cn({roughness:.98,metalness:0,side:Hn}),N=["#77776b","#8e8676","#ab9277","#857f70","#bbaa8a","#c8b38c","#7e7152","#a98d65"].map(Bt);P.onBeforeCompile=L=>{L.uniforms.uGeoColors={value:N},L.uniforms.uCutSand=c,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
      attribute vec2 cutProfile;varying vec3 vGeoP;varying vec2 vCutProfile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vGeoP=position;vCutProfile=cutProfile;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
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
    `)},P.customProgramCacheKey=()=>"coast-geology-v4";let b=[],v=[],I=[];function D(L,$,Q){let he=b.length/3;return b.push(L,$,Q),v.push(Fn(L,Q),x(L,Q)),he}let B=[];for(let L=0;L<m;L++)B.push(L);for(let L=0;L<p;L++)B.push(L*(m+1)+m);for(let L=m;L>0;L--)B.push(p*(m+1)+L);for(let L=p;L>0;L--)B.push(L*(m+1));for(let L=0;L<B.length;L++){let $=B[L]*3,Q=M[$],he=M[$+2];D(Q,su,he),D(Q,M[$+1],he)}let W=D(0,su,0);for(let L=0;L<B.length;L++){let $=(L+1)%B.length,Q=L*2,he=$*2;I.push(Q,Q+1,he,he,Q+1,he+1,W,Q,he)}let O=new Nt;O.setAttribute("position",new Lt(b,3)),O.setAttribute("cutProfile",new Lt(v,2)),O.setIndex(I);let V=O.toNonIndexed();O.dispose(),V.computeVertexNormals(),V.computeBoundingSphere();let ee=new Ut(V,P);ee.name="Continuous lithology \xB7 inclined sandstone, silt and weathered soil",ee.castShadow=!0,ee.receiveShadow=!0,e.add(ee);let z=new fr,pe=[],me=[["#68665c","#aaa48c"],["#73756a","#b2aaa0"],["#646c66","#aca993"],["#8c7967","#c1ae91"],["#797b70","#bbaf91"]].map(L=>L.map(Bt));function ye(L,$,Q,he,ce,Ue,fe,Ke=0){let $e=z.p.length/9,nt=Fn(L,$)-.08*ce-Ke,at=7+Math.floor(t()*4),ze=t()*hn,je=Array.from({length:at},()=>xt(t,.82,1.15)),Xe=Array.from({length:at},()=>xt(t,-.16,.16)),lt=Array.from({length:at},()=>xt(t,.78,1.19)),Je=Math.cos(Ue),Rt=Math.sin(Ue),It=me[fe%me.length],$t=Bt("#677872"),gt=xt(t,-.2,.2),Xt=xt(t,-.08,.08),Ht=[[.76,-.14],[1,.13],[.91,.57],[.58,.86],[.29,.98]].map(([_t,gn],bs)=>je.map((vi,yi)=>{let is=ze+(yi+Xe[yi])/at*hn,Mi=Q*(Math.cos(is)*_t*vi+gn*gt),wr=he*(Math.sin(is)*_t*vi+gn*Xt);return[L+Je*Mi-Rt*wr,nt+ce*(gn*lt[yi]+.052*Math.sin(is*2)),$+Rt*Mi+Je*wr]}));for(let _t=0;_t<4;_t++)for(let gn=0;gn<at;gn++){let bs=(gn+1)%at,vi=.2+_t*.15+.09*Math.cos(gn*2.9+_t*.41)+xt(t,-.07,.07),yi=Fi(It[0],It[1],vi);nt+ce*_t/4<.09&&yi.lerp($t,.33),z.quad(Ht[_t][gn],Ht[_t+1][gn],Ht[_t+1][bs],Ht[_t][bs],yi)}let Xn=[L+Q*gt*.9,nt+ce*1.03,$+he*Xt*.9];for(let _t=0;_t<at;_t++)z.tri(Ht[4][_t],Xn,Ht[4][(_t+1)%at],Fi(It[0],It[1],.73+t()*.12));pe.push({first:$e,end:z.p.length/9,last:-1/0})}function Be(L){return L.map($=>[$[0]-gp($[1]),...$.slice(1)])}let He=Be([[-5.75,-5,1.72,1.18,1.82,-.39,1],[-3.92,-6.35,1.14,.95,1.12,.22,0],[-4.3,-4.82,.98,.8,.84,-.54,2],[-4.85,5.65,1.38,.94,1.21,.31,3],[-3.72,5.85,.94,.71,.7,-.3,0],[-5.57,6.69,.76,.55,.57,.42,1]]),Ze=[[1.35,6.45,.96,.73,.49,.22,0],[2.63,6.81,.69,.44,.38,-.25,1],[5.6,-4.15,1.15,.92,.78,.35,2],[6.8,-4.51,.74,.55,.62,.15,2],[7.72,-4.02,.6,.52,.42,-.24,0],[6.83,5.85,.69,.45,.37,.16,2],[2.9,-11.65,.72,.55,.49,.48,0],[10.6,-10.2,1.35,1.02,.8,.42,2],[11.4,-10.4,.69,.62,.52,-.27,1],[3.6,11.35,1.05,.79,.44,-.13,3],[11.1,9.8,1.17,.92,.66,.32,2],[11.9,9.5,.67,.61,.49,-.26,0]],Ne=Be([[-6.25,-10.8,1.1,.91,1.03,.34,1],[-4.7,-10.72,.81,.66,.61,.46,0],[-7.65,11.65,.79,.63,.61,-.56,1],[-4.95,11.35,.68,.57,.43,.38,3]]);for(let L of[...He,...Ne,...Ze])ye(...L);function G(L,$,Q,he,ce,Ue){for(let fe=0;fe<$;fe++){let Ke=L[Math.floor(t()*L.length)],$e=t()*hn,nt=xt(t,.9,1.67),at=Ke[0]+Math.cos($e)*nt*Ke[2],ze=Ke[1]+Math.sin($e)*nt*Ke[3],je=xt(t,Q,he),Xe=Fn(at,ze);Math.abs(at)>fp-.75||Math.abs(ze)>fo-.75||Xe<ce||Xe>Ue||ye(at,ze,je*1.1,je*.8,je*xt(t,.4,.75),$e,fe%5)}}G([...He,...Ne],37,.065,.22,.08,5),G(Ze,77,.065,.24,-5,-.47);for(let L=0;L<98;L++){let $=xt(t,-fo+.45,fo-.45),Q=po($)-xt(t,.64,2.15)-.16*Math.sin($*1.6),he=xt(t,.025,.091);.5+.5*Math.sin($*1.44)<.2&&t()<.8||ye(Q,$,he*1.3,he*.74,he*xt(t,.25,.51),t()*hn,L%5)}let te=n.clone(),_e={value:new et(-1,0)};te.onBeforeCompile=L=>{L.uniforms.uWeatheredDetail=c,L.uniforms.uStoneTap=_e,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
attribute float stoneId;varying vec3 vStoneP;varying float vStoneId;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP=position;vStoneId=stoneId;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uWeatheredDetail;uniform vec2 uStoneTap;varying vec3 vStoneP;varying float vStoneId;`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 p=vStoneP,w=abs(normalize(cross(dFdx(p),dFdy(p))));w=max(w,vec3(.0001));w/=w.x+w.y+w.z;
      float grain=dot(vec3(texture2D(uWeatheredDetail,p.yz*.88).r,texture2D(uWeatheredDetail,p.xz*.88).r,texture2D(uWeatheredDetail,p.xy*.88).r),w)-.3831;
      diffuseColor.rgb*=1.+.72*grain+.035*sin(p.x*5.2+p.y*8.5+p.z*1.54)*grain;
      // A readable, quick warm highlight affects only the tapped stone. No
      // geometry displacement, no collision, depth or shadow silhouette change.
      float tapped=(1.-step(.35,abs(vStoneId-uStoneTap.x)))*uStoneTap.y;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.6+vec3(.080,.050,.025),tapped);
    `)},te.customProgramCacheKey=()=>"coast-realstone-tap-v2";let Pe=sa(z,te,"Weathered reef and sandstone ledges",e,!0),Te=new Float32Array(Pe.geometry.attributes.position.count);for(let L=0;L<pe.length;L++)Te.fill(L,pe[L].first*3,pe[L].end*3);Pe.geometry.setAttribute("stoneId",new yt(Te,1));let k=new fr,ae=new fr,E=["#728747","#87954d","#9ba353","#668258","#81a26a","#b4a263"].map(Bt),ue=["#4f8471","#66917c","#568877","#79957b"].map(Bt),we=["#416f5c","#518668","#6c9766","#6e9e71","#849f69","#548869"].map(Bt);function Ie(L,$,Q,he,ce,Ue=!1){let fe=Fn(L,$)-.014,Ke=3+Math.floor(t()*6),$e=ce?ue:E;for(let nt=0;nt<Ke;nt++){let at=hn*(nt+t()*.6)/Ke,ze=Math.cos(at),je=Math.sin(at),Xe=he*xt(t,.13,.4),lt=xt(t,0,he*.29),Je=L+ze*lt,Rt=$+je*lt,It=Q*xt(t,.48,1.16),$t=he*xt(t,.69,1.65),gt=[Je-je*Xe,fe,Rt+ze*Xe],Xt=[Je+je*Xe,fe,Rt-ze*Xe],qt=[Je+ze*$t*.28,fe+It*.61,Rt+je*$t*.28],Ht=[Je+ze*$t*(Ue?.65:1),fe+It,Rt+je*$t],Xn=$e[Math.floor(t()*$e.length)],_t=Xn.clone().multiplyScalar(.75);k.tri(gt,qt,Ht,Xn),k.tri(Xt,Ht,qt,_t),k.tri(gt,Xt,qt,_t)}}for(let L=0;L<1320;L++){let $=xt(t,-14+.42,-3.1),Q=xt(t,-14+.42,14-.42),he=x($,Q);if(he<.12||t()>he*(.4+.27*Math.cos($*.69-Q*.81)))continue;let ce=.79+.22*Math.sin($*.43+Q*.26);Ie($,Q,xt(t,.16,.38)*ce,xt(t,.08,.2),!1)}for(let L=0;L<54;L++){let $=xt(t,-fo+.46,fo-.46),Q=po($)-xt(t,4.3,6.55);Q<-14+.5||Ie(Q,$,xt(t,.18,.43),xt(t,.1,.22),!1,!0)}for(let L=0;L<145;L++){let $=[[7,-4.4],[7,5.3],[10.6,-10.2],[10.9,10],[.3,-8.8],[-.4,8.4]][Math.floor(t()*6)],Q=$[0]+xt(t,-1.95,1.95),he=$[1]+xt(t,-1.65,1.65);Math.abs(Q)>fp-.56||Math.abs(he)>fo-.56||Fn(Q,he)>-.42||Ie(Q,he,xt(t,.15,.46),xt(t,.09,.21),!0)}let Me=["#5f8759","#75985d","#8d9c56","#567754","#a0a66a"].map(Bt);function Oe(L,$,Q){let he=Fn(L,$)-.02,ce=7+Math.floor(t()*6);for(let Ue=0;Ue<ce;Ue++){let fe=Ue/ce*hn+t()*.4,Ke=xt(t,.32,.59)*Q,$e=Math.cos(fe),nt=Math.sin(fe),at=[L+$e*Ke*.11,he+Q*.11,$+nt*Ke*.11],ze=[L+$e*Ke*.85,he+Q*xt(t,.33,.56),$+nt*Ke*.85],je=[L+$e*Ke*1.25,he+Q*xt(t,.58,.84),$+nt*Ke*1.25];k.tri(at,[ze[0]-nt*.024*Q,ze[1],ze[2]+$e*.024*Q],je,Bt("#887654"));for(let Xe=0;Xe<4;Xe++){let lt=.18+.19*Xe,Je=at.map((yi,is)=>ru(yi,je[is],lt)),Rt=Je[0],It=Je[2],$t=fe+(Xe%2?1:-1)*xt(t,.65,1.45),gt=Math.cos($t),Xt=Math.sin($t),qt=xt(t,.12,.21)*Q,Ht=xt(t,.24,.39)*Q,Xn=[Rt+gt*Ht,Je[1]+Ht*.29,It+Xt*Ht],_t=[Rt+gt*Ht*.47,Je[1]+Ht*.27,It+Xt*Ht*.47],gn=[_t[0]-Xt*qt,_t[1]-.035*Q,_t[2]+gt*qt],bs=[_t[0]+Xt*qt,_t[1]-.038*Q,_t[2]-gt*qt],vi=Me[(Ue+Xe)%Me.length];k.tri(Je,gn,_t,vi),k.tri(gn,Xn,_t,vi),k.tri(Je,_t,bs,vi.clone().multiplyScalar(.82)),k.tri(bs,_t,Xn,vi.clone().multiplyScalar(.82))}}}[[-11.35,-8.55,.68],[-11.2,8.9,.72],[-9.85,11.1,.61],[-11.75,3.8,.67]].forEach(L=>Oe(...L));let Re=pp(290173),We=[];function Ge(L,$,Q,he){let ce=k.p.length/9;he();let Ue=k.p.length/9;Ue>ce&&We.push({kind:L,x:$,z:Q,first:ce,end:Ue})}let ct=(L,$,Q)=>[L,Fn(L,$)+Q,$],C=Bt("#e7cea8"),y=Bt("#ad794c"),q=Bt("#d6a192");function U(L,$,Q,he,ce){Ge("scallop",L,$,()=>{let Ue=Math.cos(he),fe=Math.sin(he),Ke=ce%2?q:C,$e=32,nt=5,at=(ze,je)=>{let Xe=ze/nt,lt=ru(-1.09,1.09,je/$e),Je=.5+.5*Math.cos(je/$e*hn*10),Rt=Q*Xe*(1+.036*Je*Xe),It=Rt*Math.cos(lt)-.42*Q,$t=Rt*Math.sin(lt)*.77,gt=L+Ue*It-fe*$t,Xt=$+fe*It+Ue*$t,qt=.027+.12*Q*Math.sin(Xe*Math.PI*.9)*(.75+.36*Math.cos(lt))+.015*Q*Je;return ct(gt,Xt,qt)};for(let ze=0;ze<nt;ze++)for(let je=0;je<$e;je++){let Xe=at(ze,je),lt=at(ze+1,je),Je=at(ze+1,je+1),Rt=at(ze,je+1),It=.5+.5*Math.cos((je+.48)/$e*hn*10),$t=Fi(y,Ke,(.4+.57*It)*(.78+.21*ze/nt)).multiplyScalar(.95+.07*Re());k.tri(Xe,Je,lt,$t),ze&&k.tri(Xe,Rt,Je,$t)}})}let Y=[[-11.9,-1.02,.2,.78,0],[-11.43,-1.48,.145,-.63,1],[-12.22,-.83,.118,1.9,0],[-4.65,-1.23,.19,-.21,1],[-4.26,-.84,.14,.55,0],[5.15,-.92,.19,1.12,0],[5.68,-.91,.125,-1.04,1],[12.35,-1.44,.21,.22,1],[12.78,-1.02,.142,-.91,0],[12.1,-1.15,.11,2.4,0]];for(let[L,$,Q,he,ce]of Y)U(po(L)+$,L,Q,he,ce);function H(L,$,Q,he,ce){Ge("sea-star",L,$,()=>{let fe=ct(L,$,.047),Ke=Bt(ce?13007458:10311230),$e=Bt(ce?15052421:14258786),nt=Bt(15780245),at=(ze,je)=>{let Xe=ze/50*hn+he,lt=Math.pow(.5+.5*Math.cos(ze/50*hn*5),2.35),Je=Q*je*(.38+.62*lt),Rt=L+Math.cos(Xe)*Je,It=$+Math.sin(Xe)*Je,$t=.007*Math.sin(ze*1.57)*lt;return ct(Rt,It,(je===1?.009:.039+.007*lt)+$t)};for(let ze=0;ze<50;ze++){let je=at(ze,.55),Xe=at(ze+1,.55),lt=at(ze,1),Je=at(ze+1,1);k.tri(fe,Xe,je,$e,nt,$e),k.tri(je,Xe,lt,$e,$e,Ke),k.tri(lt,Xe,Je,Ke,$e,Ke)}})}H(-1.23,-8.21,.218,.7,0),H(-1.72,6.34,.194,.37,1);let oe=[Bt("#916250"),Bt("#937c58")],ne=[Bt("#e2a897"),Bt("#e7d0a0")],be=[Bt("#c17f6d"),Bt("#bc976d")];function ge(L,$,Q){let ce=[],Ue=L.map(fe=>new F(...fe));for(let fe=0;fe<Ue.length;fe++){let Ke=Ue[fe],$e=Ue[Math.min(Ue.length-1,fe+1)].clone().sub(Ue[Math.max(0,fe-1)]).normalize(),nt=new F(Math.abs($e.y)<.85?0:1,Math.abs($e.y)<.85?1:0,0).cross($e).normalize(),at=new F().crossVectors($e,nt),ze=$[fe],je=[];for(let Xe=0;Xe<7;Xe++){let lt=Xe/7*hn,Je=ze*(.94+.11*Re());je.push(Ke.clone().addScaledVector(nt,Math.cos(lt)*Je).addScaledVector(at,Math.sin(lt)*Je).toArray())}ce.push(je)}for(let fe=0;fe<ce.length-1;fe++)for(let Ke=0;Ke<7;Ke++){let $e=(Ke+1)%7,nt=fe/(ce.length-1),at=nt<.52?Fi(oe[Q],be[Q],nt/.52):Fi(be[Q],ne[Q],(nt-.52)/.48);at.multiplyScalar(.95+.13*Re()),k.quad(ce[fe][Ke],ce[fe+1][Ke],ce[fe+1][$e],ce[fe][$e],at)}for(let fe=0;fe<7;fe++)k.tri(ce.at(-1)[fe],Ue.at(-1).toArray(),ce.at(-1)[(fe+1)%7],ne[Q])}function de(L,$,Q,he,ce){Ge("branch-coral",L,$,()=>{let Ue=Fn(L,$)-.018,fe=(je,Xe,lt)=>[L+Math.cos(je)*Xe*Q,Ue+lt*Q,$+Math.sin(je)*Xe*Q],Ke=fe(he,.02,0),$e=fe(he,.08,.28),nt=fe(he,.11,.51),at=fe(he,.18,.72);ge([Ke,$e,nt,at],[.145*Q,.121*Q,.095*Q,.056*Q],ce);let ze=5;for(let je=0;je<ze;je++){let Xe=he+je/ze*hn+.27*Re(),lt=.39+.29*Re(),Je=.71+.25*Re(),Rt=je%2?$e:nt,It=fe(Xe,lt*.42,.53),$t=fe(Xe,lt*.77,Je*.83),gt=fe(Xe+.13,lt,Je);if(ge([Rt,It,$t,gt],[.087*Q,.067*Q,.052*Q,.032*Q],ce),je!==ze-1){let Xt=Xe+(je%2?1:-1)*.67,qt=fe(Xt,lt*.95,Je*.95),Ht=fe(Xt,lt*1.13,Math.min(1,Je+.12));ge([It,qt,Ht],[.065*Q,.041*Q,.024*Q],ce)}}})}let le=Bt("#98785d"),Ee=Bt("#e1ba9b"),Ce=Bt("#ca998a");function Se(L,$,Q,he){Ge("plate-coral",L,$,()=>{let ce=Fn(L,$)-.014;for(let Ue=0;Ue<2;Ue++){let fe=Q*(Ue===0?1:.7),Ke=Ue===0?0:Math.cos(he)*Q*.28,$e=Ue===0?0:Math.sin(he)*Q*.28,nt=Q*(Ue===0?.38:.79),at=22,ze=(Xe,lt)=>{let Je=lt/at*hn+he,Rt=.94+.08*Math.sin(Je*4+Ue)+.045*Math.sin(Je*8+he),It=L+Ke+Math.cos(Je)*fe*Xe*Rt,$t=$+$e+Math.sin(Je)*fe*Xe*Rt,gt=ce+nt+fe*(.22*Math.pow(Xe,2)+.07*Math.sin(Je*5+he)*Xe*Xe);return[It,gt,$t]},je=[L+Ke,ce+nt+Q*.025,$+$e];ge([[L+Ke,ce,$+$e],je],[Q*.15,Q*.1],1);for(let Xe=0;Xe<at;Xe++){let lt=ze(.37,Xe),Je=ze(.37,Xe+1),Rt=ze(.82,Xe),It=ze(.82,Xe+1),$t=ze(1,Xe),gt=ze(1,Xe+1),Xt=Fi(le,Ce,.48+.33*Math.sin((Xe+.3)*hn/at*3+he));k.tri(je,Je,lt,Xt),k.quad(lt,Je,It,Rt,Xt),k.tri(Rt,It,gt,Ce,Ce,Ee),k.tri(Rt,gt,$t,Ce,Ee,Ee)}}})}de(-.33,-8.49,.42,.69,0),Se(.33,-8.91,.29,1.17),de(.8,-8.37,.3,2.1,1),Se(.42,8.51,.31,2.35),de(1.08,8.71,.34,1.24,0),de(.06,7.93,.27,.29,1);let ke=sa(k,n,"Dune marram, sea-grapes, salt grass and eelgrass",e,!0),R=[];function X(L,$,Q,he,ce,Ue){let fe=ae.p.length/9,Ke=Fn(L,$)-.04,$e=26,nt=9,at=t()*hn,ze=gt=>[L+he*gt*gt+.16*Math.sin(gt*3.1),Ke+Q*gt,$+ce*gt*gt],je=(gt,Xt)=>{let qt=Xt/nt*hn+at,Ht=ze(gt),Xn=(.135+.081*(1-gt)+.076*Math.pow(1-gt,9))*(.97+.04*Math.sin(Xt*2+1));return[Ht[0]+Xn*Math.cos(qt),Ht[1],Ht[2]+Xn*Math.sin(qt)]};for(let gt=0;gt<$e;gt++){let Xt=gt/$e,qt=(gt+1)/$e,Ht=Xt+(qt-Xt)*.82,Xn=Fi(Bt("#8e7259"),Bt("#a78c68"),.5+.35*Math.sin(gt*.61));for(let _t=0;_t<nt;_t++){let gn=Xn.clone().multiplyScalar(1+.07*Math.sin(_t*2.13));ae.quad(je(Xt,_t),je(Ht,_t),je(Ht,_t+1),je(Xt,_t+1),gn),ae.quad(je(Ht,_t),je(qt,_t),je(qt,_t+1),je(Ht,_t+1),gn.clone().multiplyScalar(.8))}}let Xe=ze(1),lt=new an;lt.position.fromArray(Xe),e.add(lt);let Je=new fr,Rt=Q/4.85,It=(gt,Xt,qt)=>{let Ht=gt/Xt*hn+Ue+(qt?.29:0)+xt(t,-.08,.08),Xn=Math.cos(Ht),_t=Math.sin(Ht),gn=(qt?xt(t,1.22,1.77):xt(t,1.86,2.52))*Rt,bs=(qt?xt(t,.75,1.15):xt(t,.69,1))*Rt,vi=(qt?xt(t,.02,.36):xt(t,.37,.98))*Rt,yi=xt(t,-.27,.27)*Rt,is=we[(gt+(qt?1:0))%we.length],Mi=(qn,Ss=0,va=0)=>[Xn*gn*qn-_t*(yi*qn*qn+Ss),Math.sin(qn*Math.PI*.95)*bs-qn*qn*vi+va,_t*gn*qn+Xn*(yi*qn*qn+Ss)],wr=qt?15:20;for(let qn=0;qn<wr;qn++){let Ss=qn/wr,va=(qn+1)/wr,ya=(.018+.019*(1-Ss))*Rt;if(Je.quad(Mi(Ss,-ya),Mi(va,-ya*.84),Mi(va,ya*.84),Mi(Ss,ya),Fi(is,Bt("#bdac66"),.26)),qn===0)continue;let Am=(.11+.36*Math.pow(Math.sin(Ss*Math.PI),.75))*(qt?.8:1)*Rt;for(let Ma of[-1,1]){let ba=Ss+xt(t,-.008,.01),Sa=Am*xt(t,.88,1.1),Rm=ba+.042,id=Mi(ba-.01,Ma*.016),sd=Mi(ba+.045,Ma*.018),Il=Mi(Rm,Ma*Sa*.61,-Sa*.065),rd=Mi(ba+.096,Ma*Sa,-Sa*.43),od=is.clone().multiplyScalar(xt(t,.97,1.07)),Cm=is.clone().multiplyScalar(.87);Je.tri(id,rd,Il,od),Je.tri(sd,Il,rd,Cm),Je.tri(id,Il,sd,od)}}};for(let gt=0;gt<10;gt++)It(gt,10,!1);for(let gt=0;gt<6;gt++)It(gt,6,!0);let $t=sa(Je,n,"Folded palm fronds",lt,!0);R.push({can:lt,fronds:$t,first:fe,end:ae.p.length/9,last:-1/0,phase:Ue,speed:xt(t,.64,.88)})}X(-10.65,-4.65,4.25,.75,.28,.13),X(-10.95,8.85,3.52,.52,-.38,1.29),X(-11.15,-9.85,3,.42,.33,.77);let Z=sa(ae,n,"Ringed palm trunks",e,!0),ve=new fr,re=Bt("#f2e0bc"),J=Bt("#c96f50"),xe={x:5.28,z:-8.5},De=.368,rt=.112,Ve=64,ot=12;function Et(L,$){let Q=L/Ve*hn,he=$/ot*hn,ce=De+rt*Math.cos(he);return[ce*Math.cos(Q),rt*Math.sin(he),ce*Math.sin(Q)]}for(let L=0;L<Ve;L++)for(let $=0;$<ot;$++){let Q=Math.floor(L/8)%2,he=(Q?J:re).clone().multiplyScalar(.94+.06*Math.sin($/ot*hn));ve.quad(Et(L,$),Et(L,$+1),Et(L+1,$+1),Et(L+1,$),he)}let kt=sa(ve,n,"Quiet striped floating swim ring",e,!1);kt.userData.excludeFromRefraction=!0;function Zt(L){let $=kt.visible;kt.visible=!1;try{return L()}finally{kt.visible=$}}let nn=null,on=new F(0,1,0),En=new F,ei=new pn,Ae=new pn,Fe=(L,$)=>{let Q=nn?.(L,$);return Number.isFinite(Q)?Q:0};function pt(L){let $=xe.x+.055*Math.sin(L*.43),Q=xe.z+.062*Math.sin(L*.36+.9),he=.36,ce=Fe($,Q),Ue=Fe($-he,Q),fe=Fe($+he,Q),Ke=Fe($,Q+he),$e=Fe($,Q-he),nt=ze=>Math.max(-.33,Math.min(.33,ze)),at=.52*ce+.12*(Ue+fe+Ke+$e);En.set(-nt((fe-Ue)/(2*he)),1,-nt((Ke-$e)/(2*he))).normalize(),ei.setFromUnitVectors(on,En),Ae.setFromAxisAngle(on,.44+.12*Math.sin(L*.29)),kt.position.set($,at+.043,Q),kt.quaternion.copy(ei).multiply(Ae)}function zt(L){nn=typeof L=="function"?L:null,pt(Number.isFinite(j)?j:0)}pt(0);let wn=8,dn=new an;dn.name="Momentary diorama feedback",i.add(dn);function Gn(L){let Q=new Uint8Array(1024);for(let ce=0;ce<16;ce++)for(let Ue=0;Ue<16;Ue++){let fe=(Ue+.5)/16*2-1,Ke=(ce+.5)/16*2-1,$e=(ce*16+Ue)*4,nt=fe*.77+Ke*.64,at=Ke*.77-fe*.64,ze=L?Math.hypot(nt*2.3,at*.95):Math.hypot(fe,Ke);Q[$e]=Q[$e+1]=Q[$e+2]=255,Q[$e+3]=Math.round(255*(1-Pn(.56,1.01,ze)))}let he=new si(Q,16,16,Nn);return he.minFilter=he.magFilter=jt,he.needsUpdate=!0,he}function Qt(L){let $=new Nt,Q=new Float32Array(wn*3),he=new yt(Q,3).setUsage(tn);$.setAttribute("position",he);let ce=Gn(L),Ue=new Is({size:L?6.2:5.2,sizeAttenuation:!1,color:L?10073707:13744013,map:ce,transparent:!0,depthWrite:!1,alphaTest:.035,opacity:.84}),fe=new Ii($,Ue);return fe.frustumCulled=!1,fe.visible=!1,fe.name=L?"Petal-size leaf gust":"Stone grains",dn.add(fe),{points:fe,geo:$,attr:he,mat:Ue,tex:ce,coordinates:Q,origin:new F,start:-1/0,wet:!1}}let On=Qt(!0),Wn=Qt(!1),T=new F,K=[Pe,Z,...R.map(L=>L.fronds)],ie=[w,ee,ke,kt].filter(Boolean),se=new Map(R.map((L,$)=>[L.fronds,$])),j=0,Le=-1,qe=-1/0;function it(L,$){if(!Number.isInteger($))return-1;let Q=0,he=L.length-1;for(;Q<=he;){let ce=Q+he>>1,Ue=L[ce];if($<Ue.first)he=ce-1;else if($>=Ue.end)Q=ce+1;else return ce}return-1}function tt(L){return!a||!L?.intersectObjects?1/0:(e.updateWorldMatrix(!0,!0),L.intersectObjects([...ie,...K],!1)[0]?.distance??1/0)}function ft(L){if(!a||!L?.intersectObjects)return null;e.updateWorldMatrix(!0,!0);let $=L.intersectObjects(K,!1)[0];if(!$)return null;let Q=L.intersectObjects(ie,!1)[0];if(Q&&Q.distance<$.distance-1e-4)return null;let he=$.object===Pe,ce=he?it(pe,$.faceIndex):$.object===Z?it(R,$.faceIndex):se.get($.object);return!Number.isInteger(ce)||ce<0?null:{kind:he?"stone":"tree",index:ce,distance:$.distance,point:$.point.clone()}}function mt(L,$=j){if(!a||!L||!Number.isFinite($)||!Number.isInteger(L.index)||!L.point?.isVector3||![L.point.x,L.point.y,L.point.z].every(Number.isFinite))return!1;let Q=L.kind==="tree",he=L.kind==="stone";if(!Q&&!he)return!1;let ce=(Q?R:pe)[L.index];if(!ce)return!1;let Ue=Q?2.25:1.25;return $>=ce.last&&$-ce.last<Ue||(j=$,ce.last=$,Q?(ce.can.getWorldPosition(T),On.origin.copy(T),On.start=$,On.points.visible=!0):(Le=L.index,qe=$,_e.value.set(Le,.9),Wn.origin.copy(L.point),Wn.start=$,Wn.wet=L.point.y<0,Wn.mat.color.setHex(Wn.wet?12181964:14137998),Wn.points.visible=!0),Tt($)),!0}function ht(L,$,Q){if(!L.points.visible)return;let he=$-L.start,ce=Q?2:1.05;if(he<0||he>=ce){L.points.visible=!1;return}let Ue=he/ce;L.mat.opacity=(Q?.88:.92)*(1-Pn(.38,1,Ue));for(let fe=0;fe<wn;fe++){let Ke=fe*2.39996,$e=Math.cos(Ke),nt=Math.sin(Ke),at=L.origin,ze=.2*Math.sin(he*4.7+fe*1.4)*(Q?Ue:.4),je=Q?.17+.54*Ue:(.035+.26*Ue)*(1+fe*.04),Xe=at.x+$e*je+ze,lt=at.z+nt*je+.12*Ue,Je;Q?Je=at.y+.18+.14*Math.cos(Ke)-(.32+.38*(fe%3))*he:L.wet?Je=Math.min(0-.03,at.y+.02+(.24+.12*(fe%3))*he):Je=at.y+.04+(.28+.035*fe)*Math.sin(Math.PI*Ue)-.04*Ue,Xe=Math.max(-14+.03,Math.min(14-.03,Xe)),lt=Math.max(-14+.03,Math.min(14-.03,lt)),Je=Math.max(su+.04,Je),L.coordinates[3*fe]=Xe,L.coordinates[3*fe+1]=Je,L.coordinates[3*fe+2]=lt}L.attr.needsUpdate=!0}function Tt(L){let $=L-qe;if(Le>=0&&$>=0&&$<.92){let Q=$/.92;_e.value.set(Le,(1-Pn(.22,1,Q))*(.78+.22*Math.cos(Q*Math.PI)))}else Le=-1,_e.value.set(-1,0);ht(On,L,!0),ht(Wn,L,!1)}return{root:e,ground:w,cutFace:ee,heightAt:Fn,shorelineAt:po,reefObstacles:ou,tideDetails:We,ring:kt,ringCenter:xe,setWaveSampler:zt,withRefractionProps:Zt,pickInteraction:ft,triggerInteraction:mt,occlusionDistance:tt,update(L,$){if(!(!Number.isFinite($)||!a)){j=$;for(let{can:Q,phase:he,speed:ce,last:Ue}of R){let fe=$-Ue,Ke=fe/1.55,$e=fe>=0&&Ke<1,nt=$e?Math.sin(Ke*Math.PI)*Math.exp(-Ke*1.8):0;Q.scale.setScalar(1+.18*nt*(1+.18*($e?Math.cos(fe*11):0))),Q.rotation.z=Math.sin($*ce+he)*.023+Math.sin($*1.33+he)*.004+($e?.22*nt*Math.sin(fe*12):0),Q.rotation.x=.012*Math.sin($*.73+he+.9)+($e?.13*nt*Math.cos(fe*9):0)}pt($),Tt($)}},dispose(){a=!1,o?.dispose(),r.dispose(),i.remove(e),i.remove(dn),e.traverse(L=>L.geometry?.dispose()),n.dispose(),s.dispose(),P.dispose(),te.dispose();for(let L of[On,Wn])L.geo.dispose(),L.mat.dispose(),L.tex.dispose()}}}var dt=Wt,mr=dt*dt,mn=.2,pr=9.81,_p=1/70,Un=i=>Math.max(0,Math.min(1,i)),gr=(i,e,t)=>Math.max(e,Math.min(t,i)),In=()=>new Float32Array(mr),vp=1.45,cu=vp,ml=8e-5;function au(i,e,t){let n=gr((e- -14)/mn,0,dt-1),s=gr((t- -14)/mn,0,dt-1),r=Math.min(dt-2,Math.floor(n)),o=Math.min(dt-2,Math.floor(s)),a=o*dt+r,c=n-r,l=s-o;return(i[a]*(1-c)+i[a+1]*c)*(1-l)+(i[a+dt]*(1-c)+i[a+dt+1]*c)*l}function yp(i,{forcing:e=!0,initialWaves:t=e}={}){let n=In(),s=In(),r=In(),o=In(),a=In(),c=In(),l=In(),u=In(),h=In(),d=In(),f=In(),g=In(),x=In(),m=In(),p=new Float32Array(dt),M=In(),S=In(),_=In(),A=In(),w=new Uint8Array(mr),P=new Uint8Array(mr),N=new Uint8Array(mr),b=new Float64Array(dt),v=new Float64Array(dt),I=0,D=.47,B=0,W=0,O=0;for(let k=0;k<dt;k++){let ae=-14+k*mn;b[k]=ae*.135+.44*Math.sin(ae*.39),v[k]=-ae*.21+.69*Math.sin(ae*.25+1.5);for(let E=0;E<dt;E++){let ue=k*dt+E,we=i(-14+E*mn,ae);n[ue]=Number.isFinite(we)?we:0,s[ue]=n[ue]-0,r[ue]=Math.max(0,-s[ue]),I=Math.max(I,r[ue]),w[ue]=s[ue]<vp?1:0,w[ue]&&(o[ue]=r[ue],M[ue]=Math.sqrt(pr*o[ue]))}}let V=Math.min(_p,.9*mn/Math.sqrt(2*pr*Math.max(.12,I+.5))),ee=V/_p,z=V/mn,pe=Math.exp(-V/1.15),me=Math.exp(-V/.5),ye=dt-7;for(let k=ye;k<dt;k++)if(k>=0){let ae=(k-(ye-1))/7;p[k]=1-Math.pow(1-.31*ae*ae,ee)}for(let k=0;k<dt;k++)for(let ae=0;ae<dt;ae++){let E=k*dt+ae;if(!w[E])continue;P[E]=ae+1<dt&&w[E+1]?1:0,N[E]=k+1<dt&&w[E+dt]?1:0;let ue=Math.min(k,dt-1-k)*mn,we=ae*mn,Ie=s[k*dt+Math.min(dt-1,ae+1)]-s[k*dt+Math.max(0,ae-1)],Me=s[Math.min(dt-1,k+1)*dt+ae]-s[Math.max(0,k-1)*dt+ae],Oe=Math.hypot(Ie,Me);Oe>1e-6&&(S[E]=Ie/Oe,_[E]=Me/Oe),x[E]=Math.exp(-V*(.024+(e?.95:0)*Un(1-ue/1.45)**2+(e?1.1:0)*Un(1-we/1.5)**2))}function Be(k,ae){let E=.74+.26*Math.sin(.39*k-.061*ae+.4),ue=Math.sin(k*2.63+b[ae]),we=Math.sin(k*3.41+v[ae]+.8),Ie=Math.sin(k*1.94+.21*Math.sin(ae*.1)-.09*ae),Me=Math.sin(k*4.51+b[ae]*1.9+1.8);return(.042+.125*D)*E*(.72*ue+.24*we+.17*Ie+.085*Me+.125*(ue*ue-.5))}function He(){for(let k=0;k<mr;k++){let ae=s[k]+o[k];c[k]=o[k]>ml?ae:0,l[k]=ae}}if(t)for(let k=0;k<dt;k++){let ae=0;for(let E=dt-1;E>=0;E--){let ue=k*dt+E,we=r[ue];if(ae+=mn/Math.sqrt(pr*Math.max(.13,we)),!w[ue]||we<.025)continue;let Ie=Be(-ae,k)*Un(we*4);o[ue]=Math.max(0,we+Ie),P[ue]&&(u[ue]=-Math.sqrt(pr*we)*Ie)}}He();function Ze(k,ae,E){let ue=Math.max(s[k],s[ae]),we=Math.max(0,l[k]-ue),Ie=Math.max(0,l[ae]-ue),Me=.5*(we+Ie);if(Me<ml)return 0;let Oe=(E-pr*z*Me*(l[ae]-l[k]))*x[k];Oe/=1+V*(.045+.105/(Me+.045))*Math.abs(Oe)/(Me+.035);let Re=Math.sqrt(pr*Me),We=1.45*Me*Re;if(Math.abs(Oe)>We){let Ge=Un((Math.abs(Oe)-We)/(We+.005)),ct=Oe>0?k:ae;m[ct]=Math.max(m[ct],Ge),Oe=Math.sign(Oe)*We}return Oe}function Ne(){W+=V,m.fill(0);for(let k=0;k<mr;k++)u[k]=P[k]?Ze(k,k+1,u[k]):0,h[k]=N[k]?Ze(k,k+dt,h[k]):0;for(let k=0;k<dt;k++)for(let ae=0;ae<dt;ae++){let E=k*dt+ae,ue=Math.max(u[E],0)+Math.max(h[E],0);ae&&(ue+=Math.max(-u[E-1],0)),k&&(ue+=Math.max(-h[E-dt],0)),g[E]=Math.min(1,o[E]/Math.max(1e-12,z*ue))}for(let k=0;k<mr;k++)P[k]&&(u[k]*=u[k]>=0?g[k]:g[k+1]),N[k]&&(h[k]*=h[k]>=0?g[k]:g[k+dt]);for(let k=0;k<dt;k++)for(let ae=0;ae<dt;ae++){let E=k*dt+ae;if(A[E]=0,!w[E]){a[E]=0,f[E]=0;continue}let ue=u[E],we=ae?u[E-1]:0,Ie=h[E],Me=k?h[E-dt]:0,Oe=Math.max(0,o[E]-z*(ue-we+Ie-Me));if(a[E]=Oe,Oe<ml){f[E]=0;continue}let Re=o[E]*d[E];Re-=z*((ue>=0?ue*d[E]:ue*d[E+1])-(we>=0&&ae?we*d[E-1]:we*d[E])+(Ie>=0?Ie*d[E]:Ie*d[E+dt])-(Me>=0&&k?Me*d[E-dt]:Me*d[E]));let We=(ue+we)/(2*Math.max(.03,Oe)),Ge=(Ie+Me)/(2*Math.max(.03,Oe)),ct=Math.hypot(We,Ge),C=ct/Math.sqrt(pr*Math.max(.035,Oe)),y=Math.max(0,(we-ue+Me-Ie)/(mn*Math.max(.035,Oe))),q=1-Un((Oe-.07)/.72),U=o[E]<.015&&Oe>.017?Un(ct*.9):0,Y=q*Math.max(m[E]*.6,U*.62,Un((C-.33)*1.8)*Un(y*.62+Math.max(0,ct-.35)*.42)),H=0;if(Oe>.26&&Oe<2.05&&l[E]>.032&&y>.025){let be=We*S[E]+Ge*_[E],ge=Un((Oe-.26)/.38)*Un((2.05-Oe)/.63),de=Un((l[E]-.032)/.074),le=Un((be-.048)/.16),Ee=Un((y-.025)/.2);H=ge*de*le*Ee,H*=.69+.45*D}A[E]=H;let oe=pe+(me-pe)*Un((Oe-.28)/.5),ne=Un(Math.max(0,Re)/Math.max(ml,Oe))*oe;f[E]=Un(ne+(1-ne)*Math.max(Y*5.5,H*5.6)*V)}if(o.set(a),d.set(f),e)for(let k=0;k<dt;k++){let ae=Be(W,k);for(let E=ye;E<dt;E++)if(E>=0){let ue=k*dt+E;if(!w[ue]||r[ue]<.02)continue;let we=Math.max(0,r[ue]+ae),Ie=o[ue];o[ue]+=(we-Ie)*p[E],O+=(o[ue]-Ie)*mn*mn,u[ue]+=(-M[ue]*ae-u[ue])*p[E]}}He()}function G(k){if(!(!Number.isFinite(k)||k<=0))for(B+=Math.min(.12,k);B+1e-12>=V;)Ne(),B-=V}function te(k,ae,E,ue,we,Ie){if(!Number.isFinite(k)||!Number.isFinite(ae)||k<-14||k>14||ae<-14||ae>14||au(o,k,ae)<.008)return!1;let Me=E,Oe=gr(Math.floor((k- -14-ue)/mn),0,dt-1),Re=gr(Math.ceil((k- -14+ue)/mn),0,dt-1),We=gr(Math.floor((ae- -14-ue)/mn),0,dt-1),Ge=gr(Math.ceil((ae- -14+ue)/mn),0,dt-1),ct=[],C=0,y=0;for(let H=We;H<=Ge;H++)for(let oe=Oe;oe<=Re;oe++){let ne=H*dt+oe;if(o[ne]<.004)continue;let be=((-14+oe*mn-k)**2+(-14+H*mn-ae)**2)/we;if(be>7)continue;let ge=Me*.27*(1-be)*Math.exp(-be);ct.push({i:ne,v:ge,r2:be}),ge>0?C+=ge:y+=Math.min(-ge,o[ne])}if(!(C>0&&y>0))return!1;let q=Math.min(C,y),U=q/C,Y=q/y;for(let{i:H,v:oe,r2:ne}of ct)o[H]+=oe>=0?oe*U:-Math.min(-oe,o[H])*Y,Ie>0&&(d[H]=Math.max(d[H],Math.min(1,Me*Ie*Math.exp(-ne*.55))));return He(),!0}function _e(k,ae,E=1){return te(k,ae,gr(Number.isFinite(E)?E:1,.12,2),1.15,.17,.58)}function Pe(k,ae){return te(k,ae,.055,.78,.08,0)}function Te(){let k=0;for(let ae of o)k+=ae;return k*mn*mn}return{bed:n,depth:r,wetDepth:o,eta:c,surface:l,foam:d,breakers:A,advance:G,disturb:_e,hoverRipple:Pe,heightAt:(k,ae)=>0+au(l,k,ae),waterDepthAt:(k,ae)=>au(o,k,ae),timeStep:V,maxModelDepth:I,get volumeExchange(){return O},volume:Te,setWind(k){Number.isFinite(k)&&(D=Un(k))},get wind(){return D},get time(){return W}}}var gy=Object.freeze([Object.freeze({x:6,z:5.05,rx:1.83,rz:1.24,ry:.62,extinction:.45,phase:.8}),Object.freeze({x:8.45,z:-3.1,rx:1.49,rz:1.76,ry:.68,extinction:.425,phase:3.2}),Object.freeze({x:1,z:8.4,rx:1.02,rz:.72,ry:.31,extinction:.255,phase:5})]),gl=.12;function Mp(i){return gy.map(e=>{let t=1/0;for(let c=-4;c<=4;c++)for(let l=-4;l<=4;l++){let u=e.x+l/4*(e.rx+gl),h=e.z+c/4*(e.rz+gl),d=i(u,h);u<-14||u>14||h<-14||h>14||!Number.isFinite(d)?t=0:t=Math.min(t,0-d)}let n=0-.31,s=0-t+.12,r=n-s,o=r>.17,a=o?Math.min(e.ry,r*.37):.08;return{...e,minDepth:t,cy:o?s+r*.41:0-.5,ry:a,extinction:o?e.extinction:0}})}function lu(i,e,t=.55){let n=Number.isFinite(e)?e:0,s=Math.max(0,Math.min(1,t));return[i.x+gl*(.45+.55*s)*Math.sin(n*.115+i.phase),i.cy,i.z+gl*(.4+.6*s)*Math.sin(n*.091+i.phase*1.7),i.extinction*(.92+.15*s)]}var xy=9.81,xl=2*Math.PI,li=Wt,ra=li*li,bp=(i,e,t)=>Math.min(t,Math.max(e,i)),_y=(i,e,t)=>{let n=bp((t-i)/(e-i),0,1);return n*n*(3-2*n)},vy=Object.freeze([[4.65,.109,-.24,.38],[3.73,.089,.53,2.69],[2.77,.066,.96,4.81],[2.05,.043,-.78,1.38],[1.5,.021,1.12,5.46],[1.24,.014,-.33,3.83],[3.16,.05,-1.02,2.21]].map(Object.freeze));function yy(i,e){let t=xl/i,n=Math.sqrt(xy*t*Math.tanh(t*e)),s=t*e,r=n/t*.5*(1+2*s/Math.sinh(2*s));return{k:t,omega:n,celerity:n/t,period:xl/n,groupVelocity:r}}function Sp(i,e=!0){if(i.length!==ra)throw new RangeError("wave bed must share world grid");let t=new Float32Array(ra),n=new Float32Array(ra),s=new Int16Array(li*2),r=0,o=0,a=.55,c=NaN;for(let f=0;f<li;f++){let g=li,x=-1;for(let m=0;m<li;m++){let p=f*li+m,M=0-i[p],S=e?_y(.58,1.52,M):0;t[p]=S,r+=S,S>0&&(g=Math.min(g,m),x=Math.max(x,m))}s[2*f]=g,s[2*f+1]=x}let l=2.4;function u(f,g,x){let m=new Float32Array(li),p=new Float32Array(li),M=new Float32Array(li),S=new Float32Array(li);for(let _=0;_<li;_++){let A=f*(-14+_*.2),w=g*(-14+_*.2)+x;m[_]=Math.cos(A),p[_]=Math.sin(A),M[_]=Math.cos(w),S[_]=Math.sin(w)}return{cx:m,sx:p,cz:M,sz:S}}let h=vy.map(([f,g,x,m],p)=>{let{k:M,omega:S,celerity:_,period:A,groupVelocity:w}=yy(f,l),P=-Math.cos(x),N=Math.sin(x),b=xl/(6.3+1.17*(p*3%5)),v=xl/(3.6+2.9*f),I=m*1.61+p*.77,D=m*2.13-p*.63,B=u(M*P,M*N,m),W=u(-b*N,b*P,I),O=u(v*P,v*N,D);return{wavelength:f,a:g,k:M,omega:S,celerity:_,period:A,groupVelocity:w,direction:[P,N],phase:m,...B,cross:W,packet:O,crossK:b,packetK:v,crossPhase:I,packetPhase:D,nonlinear:f>=2.7}});function d(f,g){if(!Number.isFinite(f)||!r)return n;let x=Number.isFinite(g)?bp(g,0,1):.55;Number.isFinite(c)?a+=(x-a)*(1-Math.exp(-Math.max(0,Math.min(.15,f-c))/.32)):a=x,c=f;let m=.4+1.06*a;n.fill(0);for(let M of h){let S=Math.cos(M.omega*f),_=Math.sin(M.omega*f),A=M.packetK*M.groupVelocity*f,w=Math.cos(A),P=Math.sin(A),N=M.a*m,b=M.nonlinear?.5*M.k*N*N:0;for(let v=0;v<li;v++){let I=M.cz[v]*S+M.sz[v]*_,D=M.sz[v]*S-M.cz[v]*_,B=M.packet.cz[v]*w+M.packet.sz[v]*P,W=M.packet.sz[v]*w-M.packet.cz[v]*P,O=M.cross.cz[v],V=M.cross.sz[v],ee=v*li,z=s[2*v],pe=s[2*v+1];for(let me=z;me<=pe;me++){let ye=I*M.cx[me]-D*M.sx[me],Be=.5+.5*(O*M.cross.cx[me]-V*M.cross.sx[me]),He=B*M.packet.cx[me]-W*M.packet.sx[me],Ze=(.38+.62*Be*Be)*(.86+.14*He);n[ee+me]+=N*Ze*ye+b*Ze*Ze*(2*ye*ye-1)}}}let p=0;for(let M=0;M<ra;M++)t[M]>0&&(p+=n[M]*t[M]);o=p/r;for(let M=0;M<ra;M++)n[M]=t[M]>0?(n[M]-o)*t[M]:0;return n}return{update:d,field:n,weight:t,get effectiveWind(){return a},get removedMean(){return o},info:h.map(({wavelength:f,a:g,k:x,omega:m,celerity:p,period:M,groupVelocity:S,direction:_,phase:A,crossK:w,crossPhase:P,packetK:N,packetPhase:b,nonlinear:v})=>({wavelength:f,a:g,k:x,omega:m,celerity:p,period:M,groupVelocity:S,direction:_,phase:A,crossK:w,crossPhase:P,packetK:N,packetPhase:b,nonlinear:v}))}}var xi=Wt,PS=xi*xi,oa=9.81,gi=64,_l=(i,e,t)=>Math.max(e,Math.min(t,i)),Ep=i=>_l(i,0,1);function Ui(i,e,t){let n=Ep((t-i)/(e-i));return n*n*(3-2*n)}function aa(i,e,t){let n=_l((e- -14)/.2,0,xi-1),s=_l((t- -14)/.2,0,xi-1),r=Math.min(xi-2,Math.floor(n)),o=Math.min(xi-2,Math.floor(s)),a=n-r,c=s-o,l=o*xi+r;return(i[l]*(1-a)+i[l+1]*a)*(1-c)+(i[l+xi]*(1-a)+i[l+xi+1]*a)*c}var My=`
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
}`,by=`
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
}`;function wp(i,e,t,n,s,r){let o=new Float32Array(gi*3),a=new Float32Array(gi*2),c=new Float32Array(gi*3),l=new Float32Array(gi),u=new Float32Array(gi),h=new Float32Array(gi),d=new Uint8Array(gi),f=new Nt,g=new yt(o,3).setUsage(tn),x=new yt(a,2).setUsage(tn);f.setAttribute("position",g),f.setAttribute("mistSizeAlpha",x);let m=new sn({vertexShader:My,fragmentShader:by,uniforms:r,transparent:!0,depthTest:!0,depthWrite:!1,blending:di}),p=new Ii(f,m);p.name="Coastal crest \xB7 ballistic droplets",p.renderOrder=6,p.frustumCulled=!1,p.visible=!1,p.castShadow=!1,p.receiveShadow=!1,p.userData.nonInteractive=!0,p.raycast=()=>{},i.add(p);let M=[];for(let Ne=1;Ne<xi-1;Ne++)for(let G=1;G<xi-1;G++){let te=Ne*xi+G,_e=e.bed[te]-0,Pe=Math.hypot(n[te*2],n[te*2+1]);_e>=-1.28&&_e<=.185&&Pe>=.035&&M.push(te)}let S=new Float32Array(M.length),_=new Float32Array(M.length);M.forEach((Ne,G)=>S[G]=e.wetDepth[Ne]);let A=81941,w=0,P=0,N=0,b=!1,v=0,I=0,D=0,B=0,W=0,O=0,V=null,ee=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function z(Ne){v=0,I=0;for(let G=0;G<M.length;G++){let te=M[G],_e=e.wetDepth[te],Pe=e.foam[te],Te=(_e-S[G])/Ne;S[G]=_e;let k=0;if(_e>=.026&&_e<=1.04){let E=Ui(.026,.073,_e)*(1-Ui(.24,.65,_e))*Ui(.052,.31,Te)*Ui(.035,.21,Pe),ue=Ui(.085,.36,e.breakers[te])*Ui(.17,.32,_e)*(1-Ui(.64,1.04,_e))*(.5+.5*Ui(.025,.21,Pe));k=Math.max(E,ue)}k=k>.075?k:0,_[G]=k,k&&(v++,I+=k)}}function pe(){let Ne=ee()*I;for(let G=0;G<_.length;G++)if(_[G]&&(Ne-=_[G],Ne<=0))return G;return-1}function me(){for(let Ne=0;Ne<gi;Ne++){let G=(P+Ne)%gi;if(!d[G]&&(u[G]<=0||l[G]>=u[G]))return P=(G+1)%gi,G}return-1}function ye(Ne,G,te){let _e=me();if(_e<0)return!1;let Pe=n[Ne*2],Te=n[Ne*2+1],k=Math.hypot(Pe,Te)||1,ae=Pe/k,E=Te/k,ue=-E,we=ae,Ie=t[Ne*3],Me=t[Ne*3+2],Oe=Ie+(ee()-.5)*.105,Re=Me+(ee()-.5)*.105;aa(e.wetDepth,Oe,Re)<.018&&(Oe=Ie,Re=Me);let We=aa(e.wetDepth,Oe,Re);if(We<.018||Oe<=-14+.035||Oe>=14-.035||Re<=-14+.035||Re>=14-.035)return!1;let Ge=_e*3,ct=_e*2,C=.028+.046*ee()+.02*G,y=aa(e.bed,Oe,Re),q=s(Oe,Re),U=Math.max(y,q)+Math.max(.027,C*.62),Y=.25+.61*ee()+.27*G,H=(ee()-.5)*.62,oe=.78+.6*ee()+.54*G+.13*(te%3);return o[Ge]=Oe,o[Ge+1]=U,o[Ge+2]=Re,c[Ge]=ae*Y+ue*H,c[Ge+1]=oe,c[Ge+2]=E*Y+we*H,l[_e]=0,u[_e]=Math.min(.58,(oe+Math.sqrt(oe*oe+2*oa*.06))/oa+.045),h[_e]=G,a[ct]=C,a[ct+1]=.06,B++,V={x:Oe,z:Re,source:Ne,score:G,wetDepth:We},!0}function Be(Ne){l[Ne]=u[Ne],a[2*Ne+1]=0}function He(Ne,G){if(b||!Number.isFinite(Ne)||Ne<=0)return;let te=Math.min(.12,Ne),_e=0;d.fill(0);for(let Pe=0;Pe<gi;Pe++){let Te=Pe*3,k=Pe*2;if(u[Pe]<=0||l[Pe]>=u[Pe]){a[k+1]=0;continue}d[Pe]=1;let ae=l[Pe]+te;if(l[Pe]=ae,ae>=u[Pe]){Be(Pe);continue}let E=o[Te]+c[Te]*te,ue=o[Te+2]+c[Te+2]*te,we=o[Te+1]+c[Te+1]*te-.5*oa*te*te;c[Te+1]-=oa*te;let Ie=Math.exp(-te*.52);c[Te]*=Ie,c[Te+2]*=Ie;let Me=.37*a[k];if(E<=-14+.012||E>=14-.012||ue<=-14+.012||ue>=14-.012){Be(Pe),W++;continue}let Oe=aa(e.bed,E,ue),We=aa(e.wetDepth,E,ue)>.009?s(E,ue):Oe,Ge=we-Math.max(Oe,We);if(Ge<=Me){Be(Pe),W++;continue}o[Te]=E,o[Te+1]=we,o[Te+2]=ue;let ct=Ui(0,.034,ae),C=1-Ui(u[Pe]*.57,u[Pe],ae);if(a[k+1]=(.38+.33*h[Pe])*ct*C*(1-Ui(.28,.425,Ge)),Ge>=.425){Be(Pe);continue}a[k+1]>.002&&_e++}if(z(te),I>0){let Pe=_l(Number.isFinite(e.wind)?e.wind:.55,0,1);for(w+=te*(7+8*Pe)*Ep(I/12);w>=1;){w-=1;let Te=pe();if(Te<0)break;let k=M[Te],ae=_[Te],E=3+ +(ae>.46)+ +(ae>.8&&ee()>.5),ue=0;for(let we=0;we<E;we++)ye(k,ae,we)&&ue++;ue&&(D++,_e+=ue)}}else w=Math.min(.25,w);N=_e,O=Math.max(O,_e),p.visible=N>0,g.needsUpdate=x.needsUpdate=!0}function Ze(){b||(b=!0,p.removeFromParent(),f.dispose(),m.dispose())}return{points:p,update:He,dispose:Ze,get info(){return{active:N,capacity:gi,maxActive:O,emittedBursts:D,spawnedDroplets:B,landed:W,eligible:v,weight:I,lastSpawn:V,drawBatches:1,bufferBytes:o.byteLength+a.byteLength,textures:0,gravity:oa}}}}var hu=(i,e,t)=>Math.min(t,Math.max(e,i));function Tp(i=1){let e=Number.isFinite(i)?hu(i,.5,1.25):1,t=e,n=e,s=0,r=0,o=!1;function a(l){return Number.isFinite(l)&&(n=hu(l,.5,1.25)),n}function c(l,u){let h=Number.isFinite(l)?hu(l,0,.12):0;if(!h)return{delta:0,realDelta:h,time:s,realTime:r};if(!o){let g=Number.isFinite(u)?u-h:0;s=g,r=g,o=!0}let d=-Math.expm1(-h/.24),f=n*h+(t-n)*.24*d;return t+=(n-t)*d,s+=f,r=Number.isFinite(u)?u:r+h,{delta:f,realDelta:h,time:s,realTime:r}}return{setFactor:a,advance:c,get info(){return{target:n,current:t,time:s}}}}var vl=`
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

`;var Sy=241;function Ey(i,e,{mobile:t=!1,quality:n="auto"}={}){let s=Math.max(1,i*e),r={grid:161,size:384,interval:.058},o={grid:201,size:512,interval:.043},a={grid:241,size:640,interval:.039},c={grid:281,size:768,interval:.032};return t?n==="fluid"?r:n==="clear"&&s>=65e4?a:o:n==="fluid"?s<65e4?r:o:s<65e4?o:s<14e5?a:c}var yl=1.6,Ml=[.48,1.19],wy=.125,uu=[-14-yl,14+yl,-14-yl,14+yl],Ty=`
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
${vl}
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
}`,Ay=`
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
}`;function Ry(i,e=Sy){let t=e,n=t*t,s=28/(t-1),r=28/(t-1);if(!i||i.length!==Wt*Wt)throw new RangeError("bad caustic bed");let o=new Float32Array(n*3),a=new Float32Array(n),c=[];for(let u=0;u<t;u++)for(let h=0;h<t;h++){let d=u*t+h,f=-14+h*s,g=-14+u*r,x=Math.min(Wt-1,(f- -14)/.2),m=Math.min(Wt-1,(g- -14)/.2),p=Math.min(Wt-2,Math.floor(x)),M=Math.min(Wt-2,Math.floor(m)),S=x-p,_=m-M,A=M*Wt+p;a[d]=(1-_)*((1-S)*i[A]+S*i[A+1])+_*((1-S)*i[A+Wt]+S*i[A+Wt+1]),o[3*d]=f,o[3*d+2]=g}for(let u=0;u<t-1;u++)for(let h=0;h<t-1;h++){let d=u*t+h;Math.min(a[d],a[d+1],a[d+t],a[d+t+1])>0+.42||c.push(d,d+t,d+1,d+1,d+t,d+t+1)}let l=new Nt;return l.setAttribute("position",new yt(o,3)),l.setAttribute("bedY",new yt(a,1)),l.setIndex(c),l}function Ap(i,e){let t=null,n=null,s=null,r=null,o=null,a=[],c=0,l=0,u=!1,h=!1,d=-1/0,f=-1,g=new F,x=0,m=new vt(-14,14,-14,14),p=new vt(...uu);function M(A){if(!(n&&l===A)){s?.dispose();for(let w of a)w.dispose();a=[],s=Ry(e,A),l=A,r||(r=new si(i,Wt,Wt,Nn,ai)),r.minFilter=r.magFilter=cn,r.generateMipmaps=!1,n=new $s,n.background=new Qe(0),o=new Js;for(let w=0;w<2;w++){let P=new sn({vertexShader:Ty,fragmentShader:Ay,uniforms:{uWave:{value:r},uDomain:{value:m},uAtlasBounds:{value:p},uSun:{value:g},uGrid:{value:Wt},uTime:{value:0},uWind:{value:.55},uSeaLevel:{value:0},uPlane:{value:Ml[w]},uRayStep:{value:28/(A-1)},uPlaneChannel:{value:new et(w===0?1:0,w===1?1:0)},uFluxScale:{value:wy},uAtlasPixelArea:{value:1}},transparent:!0,side:ln,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:mc,blendEquation:Ri,blendSrc:sr,blendDst:sr,blendEquationAlpha:Ri,blendSrcAlpha:sr,blendDstAlpha:sr});P.forceSinglePass=!0,a.push(P);let N=new Ut(s,P);N.frustumCulled=!1,N.renderOrder=w,n.add(N)}}}function S(){t?.dispose(),r?.dispose(),s?.dispose();for(let A of a)A.dispose();t=n=s=r=o=null,a=[],c=l=0}function _(A,w,P,N,b,v,I){if(u||h||!A?.isWebGLRenderer)return!1;try{let D=A.getContext?.();if(typeof D?.texImage2D!="function")return!1;let B=Ey(b,v,I);M(B.grid);let W=B.size,O=!1;if((W!==c||!t)&&(O=!0,t?.dispose(),t=new ti(W,W,{type:Ln,depthBuffer:!1,stencilBuffer:!1,minFilter:pi,magFilter:jt,generateMipmaps:!0}),t.texture.name="Water \u2022 refracted sunlight density, two depth slices",c=W,d=-1/0),w-d<B.interval&&Math.abs(P-f)<1e-4&&g.distanceToSquared(N)<1e-8)return!!t;r.needsUpdate=!0,g.copy(N);for(let V of a)V.uniforms.uTime.value=w,V.uniforms.uWind.value=P,V.uniforms.uAtlasPixelArea.value=(p.y-p.x)/c*((p.w-p.z)/c);if(A.setRenderTarget(t),O&&D.checkFramebufferStatus&&D.checkFramebufferStatus(D.FRAMEBUFFER)!==D.FRAMEBUFFER_COMPLETE)throw new Error("caustic atlas framebuffer incomplete");if(A.render(n,o),O&&typeof D.getError=="function"&&D.getError()!==(D.NO_ERROR??0))throw new Error("caustic atlas GPU submission failed");return d=w,f=P,x++,!0}catch{return u=!0,S(),!1}}return{render:_,get texture(){return t?.texture??null},get info(){return{size:c,grid:l,renders:x,ready:!!t&&!u&&!h,triangles:s?s.index.count/3*2:0,planes:Ml,textureBytes:Math.ceil(c*c*4*4/3)+(r?i.byteLength:0),geometryBytes:s?s.attributes.position.array.byteLength+s.attributes.bedY.array.byteLength+s.index.array.byteLength:0,failed:u}},dispose(){h||(h=!0,S())}}}var Ji=Wt,xr=Ji*Ji,du=.2,fu=(i,e,t)=>Math.min(t,Math.max(e,i)),ca=(i,e,t)=>{let n=fu((t-i)/(e-i),0,1);return n*n*(3-2*n)},Rp=.48,Cp=.38;function Pp(i,e=!0){if(i.length!==xr)throw new RangeError("offshore foam requires the shared world lattice");let t=new Float32Array(xr),n=new Float32Array(xr),s=new Float32Array(xr),r=new Float32Array(xr),o=new Float32Array(xr),a=[];for(let h=0;h<Ji;h++)for(let d=0;d<Ji;d++){let f=h*Ji+d,g=Math.min(d,h,Ji-1-d,Ji-1-h)*du,x=e?ca(1,1.75,0-i[f])*ca(.2,.65,g):0;t[f]=x,x>0&&a.push(f)}let c=Uint16Array.from(a),l=0;function u(h,d,f,g,x,m){if(!e)return n;let p=Number.isFinite(m)?fu(m,0,.12):0,M=Number.isFinite(x)?fu(x,0,1):.55,S=ca(.16,.57,M),_=.23+.2*Math.max(0,M-.55),A=(.22+.22*M)*p/du,w=-.04*p/du,P=Math.floor(A),N=Math.floor(w),b=A-P,v=w-N,I=Math.exp(-p/Rp);for(let D=0;D<c.length;D++){let B=c[D],W=B*4;if(g[B]<.025){s[B]=n[B]=o[B]=0;continue}let O=0,V=h[B]+.32*(d[B]-h[B]);if(V>.042&&S>0){let me=f[W],ye=f[W+3],Be=.5*(f[W+1]+f[W+2]),He=me-ye,Ze=Math.max(0,.5*(Math.sqrt(He*He+4*Be*Be)-me-ye)),Ne=Math.sqrt(V*Ze);Ne>_&&(O=.72*t[B]*S*ca(.042,.105,V)*ca(_,_+.11,Ne))}let ee=B+N*Ji+P,z=((1-b)*r[ee]+b*r[ee+1])*(1-v)+((1-b)*r[ee+Ji]+b*r[ee+Ji+1])*v,pe=Math.max(Cp*O,I*z)*t[B];s[B]=O,o[B]=pe,n[B]=Math.max(O,pe)}return[r,o]=[o,r],l++,n}return{coverage:n,fresh:s,weight:t,update:u,get residual(){return r},get info(){return{activeCells:c.length,totalUpdates:l,capacity:xr,stateBytes:n.byteLength+s.byteLength+t.byteLength+r.byteLength+o.byteLength+c.byteLength,decaySeconds:Rp,trailGain:Cp}}}}var Mt=Wt,Jn=Wt,Us=Mt*Jn,jn=.2,ZS=1/70;var KS=Math.max(.035,0- -8.5+.1),Cy=.075,jS=Object.freeze({x0:-14,x1:14,z0:-14,z1:14,nx:Mt,nz:Jn,cell:jn,seaY:0,baseY:-8.5}),vs=(i,e,t)=>Math.max(e,Math.min(t,i)),bl=i=>vs(i,0,1),pu=(i,e,t)=>i+(e-i)*t;function Ip(i,e,t){let n=vs((e- -14)/jn,0,Mt-1),s=vs((t- -14)/jn,0,Jn-1),r=Math.min(Mt-2,Math.floor(n)),o=Math.min(Jn-2,Math.floor(s)),a=o*Mt+r,c=n-r,l=s-o;return pu(pu(i[a],i[a+1],c),pu(i[a+Mt],i[a+Mt+1],c),l)}var Py=()=>new Float32Array(Us);function Iy(i,e,t,n,s=Cy){let r={x:0,y:0,width:t,height:n};if(!i?.matrixWorldInverse||!i?.projectionMatrix||!e||![e.minX,e.maxX,e.minY,e.maxY,e.minZ,e.maxZ].every(Number.isFinite))return r;let o=new ut().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),a=1/0,c=1/0,l=-1/0,u=-1/0;for(let x of[e.minX,e.maxX])for(let m of[e.minY,e.maxY])for(let p of[e.minZ,e.maxZ]){let M=new vt(x,m,p,1).applyMatrix4(o);if(!(M.w>0)||M.z<-M.w)return r;let S=M.x/M.w*.5+.5,_=M.y/M.w*.5+.5;a=Math.min(S,a),l=Math.max(S,l),c=Math.min(_,c),u=Math.max(_,u)}let h=vs(Math.floor((a-s)*t)-2,0,t),d=vs(Math.ceil((l+s)*t)+2,0,t),f=vs(Math.floor((c-s)*n)-2,0,n),g=vs(Math.ceil((u+s)*n)+2,0,n);return d<=h||g<=f?r:{x:h,y:f,width:d-h,height:g-f}}function Dy(i,e){return yp(i,e)}var Ly=`
float hash21(vec2 p){ p=fract(p*vec2(.1031,.11369));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+1.),f.x),f.y);}
`,Dp=`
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
`,Ny=`
attribute float floorY;attribute vec4 swell,curvature;attribute float offshoreFoam;
uniform float uSeaLevel;
varying vec3 vP,vCrestCurvature;varying vec4 vS;varying float vFloor,vOffshoreFoam;varying vec4 vClip;
void main(){
  vS=swell;vFloor=floorY;vOffshoreFoam=offshoreFoam;
  vCrestCurvature=vec3(curvature.x,.5*(curvature.y+curvature.z),curvature.w);
  vP=vec3(position.x,uSeaLevel+swell.x,position.z);
  vClip=projectionMatrix*modelViewMatrix*vec4(vP,1);gl_Position=vClip;
}`,Fy=`
varying vec3 vP,vCrestCurvature;varying vec4 vS;varying float vFloor,vOffshoreFoam;varying vec4 vClip;
${Ly}
${vl}
${Dp}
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
  vec3 optical;
  vec2 pixelDx=dFdx(p),pixelDy=dFdy(p);
  // Night has no sunlight atlas. Preserve the approved v0.5.1 moonlit
  // environment and surface-normal response exactly, with no new sparkle.
  if(uNight>.5){
    float footprint=max(uCausticRayStep,max(length(pixelDx),length(pixelDy)));
    optical=vec3(.34*v051NightOpticalSlope(p,t,d,uWind,footprint),0.);
  }else{
    optical=sharedOpticalField(p,t,d,uWind,max(.20,uCausticRayStep),pixelDx,pixelDy);
  }
  vec2 micros=optical.xy;
  float opticalVariance=optical.z;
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
  vec3 halfV=normalize(uSun+solarV);float nh=clamp(dot(n,halfV),0.,1.);
  float nl=max(.002,dot(n,uSun)),sunNV=clamp(dot(n,solarV),.025,1.);
  float aBase=.055+.068*uWind;
  float alpha=sqrt(aBase*aBase+2.*opticalVariance)+min(.085,.46*length(fwidth(n)));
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
}`,Uy=`
attribute float floorY;attribute float upper;attribute float topY;
attribute vec2 outward;
varying float vD,vBed,vLight;varying vec3 vPos;varying vec3 vN;varying vec4 vSideClip;
void main(){
  float y=mix(floorY,topY,upper);vPos=vec3(position.x,y,position.z);vD=topY-y;vBed=floorY;vLight=upper;
  vN=vec3(outward.x,0,outward.y);
  vSideClip=projectionMatrix*modelViewMatrix*vec4(vPos,1.);gl_Position=vSideClip;
}`,Oy=`
varying float vD,vBed,vLight;varying vec3 vPos,vN;varying vec4 vSideClip;
${Dp}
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
}`,By=`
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
}`,zy=`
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
}`;function ky(i,e=0){if(!i?.clone||!i.getWorldPosition||!i.getWorldDirection)return null;i.updateMatrixWorld(!0);let t=i.clone(),n=i.getWorldPosition(new F),s=i.getWorldDirection(new F),r=new F(0,1,0).transformDirection(i.matrixWorld);n.y=2*e-n.y,s.y*=-1,r.y*=-1,t.position.copy(n),t.up.copy(r),t.lookAt(n.clone().add(s)),t.updateMatrixWorld(!0),t.projectionMatrix.copy(i.projectionMatrix);let o=new kn(new F(0,1,0),-e+.006);o.applyMatrix4(t.matrixWorldInverse);let a=new vt(o.normal.x,o.normal.y,o.normal.z,o.constant),c=new ut().copy(t.projectionMatrix).invert(),l=new vt(Math.sign(a.x)||1,Math.sign(a.y)||1,1,1).applyMatrix4(c),u=a.dot(l);if(!(u>1e-7))return null;a.multiplyScalar(2/u);let h=t.projectionMatrix.elements;return h[2]=a.x-h[3],h[6]=a.y-h[7],h[10]=a.z-h[11],h[14]=a.w-h[15],t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t}function Lp(i,e,t,{dispersive:n=!0,initialWaveSpeedFactor:s=1,offshoreFoam:r=!0}={}){let o=Dy(t),a=Tp(s),c=Sp(o.bed,n),l=Py(),u=Pp(o.bed,r&&n),h=(R,X)=>0+Ip(o.surface,R,X)+Ip(c.field,R,X),d=100,f=!1,g=!0,x=1,m=null,p={minX:1/0,maxX:-1/0,minY:0,maxY:0,minZ:1/0,maxZ:-1/0},M=new an;M.name="Tide \u2022 simulated surface and water cutaway",i.add(M);let S=new Float32Array(3*Us),_=new Float32Array(4*Us),A=[],w=new Uint8Array(Us);for(let R=0;R<Jn;R++)for(let X=0;X<Mt;X++){let Z=R*Mt+X;S[Z*3]=-14+X*jn,S[Z*3+1]=0,S[Z*3+2]=-14+R*jn,X+1<Mt&&R+1<Jn&&Math.min(o.bed[Z],o.bed[Z+1],o.bed[Z+Mt],o.bed[Z+Mt+1])-0<cu&&(A.push(Z,Z+Mt,Z+1,Z+1,Z+Mt,Z+Mt+1),w[Z]=w[Z+1]=w[Z+Mt]=w[Z+Mt+1]=1,p.minX=Math.min(p.minX,-14+X*jn),p.maxX=Math.max(p.maxX,-14+(X+1)*jn),p.minZ=Math.min(p.minZ,-14+R*jn),p.maxZ=Math.max(p.maxZ,-14+(R+1)*jn))}let P=new Nt;P.setIndex(A),P.setAttribute("position",new yt(S,3)),P.setAttribute("floorY",new yt(o.bed,1));let N=new yt(_,4).setUsage(tn);P.setAttribute("swell",N);let b=new yt(u.coverage,1).setUsage(tn);P.setAttribute("offshoreFoam",b);let v=new Float32Array(4*Us),I=new Float32Array(2*Us);for(let R=0;R<Jn;R++)for(let X=0;X<Mt;X++){let Z=R*Mt+X,ve=X?Z-1:Z,re=X+1<Mt?Z+1:Z,J=R?Z-Mt:Z,xe=R+1<Jn?Z+Mt:Z;I[Z*2]=(o.bed[re]-o.bed[ve])/((re-ve)*jn),I[Z*2+1]=(o.bed[xe]-o.bed[J])/((xe-J)/Mt*jn)}P.setAttribute("bedSlope",new yt(I,2));let D=new yt(v,4).setUsage(tn);P.setAttribute("curvature",D);let B=new si(new Uint8Array([0,0,0,0]),1,1);B.needsUpdate=!0;let W=Mp(t),O=W.map(R=>new vt(...lu(R,0,o.wind))),V=W.map(R=>new F(1/R.rx,1/R.ry,1/R.rz));function ee(R){for(let X=0;X<W.length;X++)O[X].set(...lu(W[X],R,o.wind))}let z={uTime:{value:0},uSeaLevel:{value:0},uBaseY:{value:-8.5},uBounds:{value:new vt(-14,14,-14,14)},uCausticBounds:{value:new vt(...uu)},uCausticRayStep:{value:.14},uCausticPlanes:{value:new et(...Ml)},uCausticReady:{value:0},uCausticTexel:{value:1},uCausticMap:{value:B},uCapturePixels:{value:new et(1,1)},uWind:{value:o.wind},uRefract:{value:0},uReflectionReady:{value:0},uNight:{value:0},uSuspensionSites:{value:O},uSuspensionInvR:{value:V},uMirror:{value:B},uMirrorVP:{value:new ut},uSun:{value:new F(-.46,.79,.4).normalize()},uSunColor:{value:new Qe(16772557)},uSunPower:{value:2.35},uSkyPower:{value:1},uScene:{value:B},uDepthReady:{value:0},uProjectionReady:{value:0},uDepth:{value:B},uClipToWorld:{value:new ut},uViewToClip:{value:new ut}},pe=new sn({vertexShader:Ny,fragmentShader:Fy,uniforms:z,transparent:!0,side:Hn,depthWrite:!0});pe.forceSinglePass=!0;let me=new Ut(P,pe);me.name="Ocean surface \xB7 variable-depth long waves",me.renderOrder=5,me.frustumCulled=!1,M.add(me);let ye=new sn({vertexShader:By,fragmentShader:zy,uniforms:z,transparent:!0,depthWrite:!1,blending:Ko,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),Be=new Ut(P,ye);Be.name="Shallow sand \xB7 caustic light",Be.renderOrder=1,Be.frustumCulled=!1,i.add(Be);let He=Ap(_,o.bed),Ze={mobile:!1,quality:"auto"},Ne=[],G=[],te=[],_e=[],Pe=[],Te=[];function k(R,X,Z){for(let ve=0;ve+1<R.length;ve++){let re=R[ve],J=R[ve+1];if(Math.min(o.bed[re],o.bed[J])-0>=cu)continue;let xe=te.length;for(let[De,rt]of[[re,0],[J,0],[re,1],[J,1]])Ne.push(S[De*3],0,S[De*3+2]),G.push(o.bed[De]),te.push(rt),_e.push(De),Te.push(X,Z);Pe.push(xe,xe+2,xe+1,xe+1,xe+2,xe+3)}}k(Array.from({length:Mt},(R,X)=>X),0,-1),k(Array.from({length:Jn},(R,X)=>X*Mt+Mt-1),1,0),k(Array.from({length:Mt},(R,X)=>Us-1-X),0,1),k(Array.from({length:Jn},(R,X)=>(Jn-1-X)*Mt),-1,0);let ae=new Nt;ae.setIndex(Pe),ae.setAttribute("position",new Lt(Ne,3)),ae.setAttribute("floorY",new Lt(G,1)),ae.setAttribute("upper",new Lt(te,1)),ae.setAttribute("outward",new Lt(Te,2));let E=new yt(new Float32Array(_e.length),1).setUsage(tn);ae.setAttribute("topY",E);let ue=new sn({vertexShader:Uy,fragmentShader:Oy,uniforms:z,transparent:!0,depthWrite:!0,side:Hn});ue.forceSinglePass=!0;let we=new Ut(ae,ue);we.name="Cut edge \xB7 open water section",we.renderOrder=4,we.frustumCulled=!1,M.add(we);let Ie=wp(M,o,S,I,h,z),Me=Ie.points,Oe=0;for(let R of G)Oe=Math.min(Oe,R);function Re(R=o.time,X=0){let Z=o.wetDepth,ve=o.foam,re=c.update(R,o.wind);for(let De=0;De<Us;De++)l[De]=o.surface[De]+re[De];let J=l;p.minY=Oe,p.maxY=0+.04;for(let De=0;De<Jn;De++)for(let rt=0;rt<Mt;rt++){let Ve=De*Mt+rt,ot=Ve*4,Et=J[Ve];_[ot]=Et,w[Ve]&&(p.minY=Math.min(p.minY,0+Et),p.maxY=Math.max(p.maxY,0+Et+.04));let kt=rt&&Z[Ve-1]>.002?J[Ve-1]:Et,Zt=rt+1<Mt&&Z[Ve+1]>.002?J[Ve+1]:Et,nn=De&&Z[Ve-Mt]>.002?J[Ve-Mt]:Et,on=De+1<Jn&&Z[Ve+Mt]>.002?J[Ve+Mt]:Et;_[ot+1]=(Zt-kt)/(2*jn),_[ot+2]=(on-nn)/(2*jn),_[ot+3]=ve[Ve]}N.needsUpdate=!0;let xe=bl((c.effectiveWind-.3)/.65);for(let De=0;De<Jn;De++)for(let rt=0;rt<Mt;rt++){let Ve=De*Mt+rt,ot=4*Ve;if(!w[Ve]||Z[Ve]<.008){v[ot]=v[ot+1]=v[ot+2]=v[ot+3]=0;continue}let Et=rt&&Z[Ve-1]>.008?ot-4:ot,kt=rt+1<Mt&&Z[Ve+1]>.008?ot+4:ot,Zt=De&&Z[Ve-Mt]>.008?ot-4*Mt:ot,nn=De+1<Jn&&Z[Ve+Mt]>.008?ot+4*Mt:ot,on=Et===kt?0:4/((kt-Et)*jn),En=Zt===nn?0:4*Mt/((nn-Zt)*jn);if(v[ot]=(_[kt+1]-_[Et+1])*on,v[ot+1]=(_[kt+2]-_[Et+2])*on,v[ot+2]=(_[nn+1]-_[Zt+1])*En,v[ot+3]=(_[nn+2]-_[Zt+2])*En,xe>0&&re[Ve]>.095&&-v[ot]-v[ot+3]>.26){let ei=c.weight[Ve]*bl((re[Ve]-.095)/.075)*bl((-v[ot]-v[ot+3]-.26)/.62)*bl((Math.hypot(_[ot+1],_[ot+2])-.105)/.18)*xe;_[ot+3]=Math.max(_[ot+3],.58*ei)}}D.needsUpdate=!0,u.update(re,l,v,Z,c.effectiveWind,X),b.needsUpdate=!0;for(let De=0;De<_e.length;De++)E.array[De]=Math.max(o.bed[_e[De]],0+J[_e[De]]);E.needsUpdate=!0}Re();function We(){if(!i?.children)return;let R=null,X=null;for(let Z of i.children)Z.isDirectionalLight&&(!R||Z.intensity>R.intensity)&&(R=Z),Z.isHemisphereLight&&(X=Z);R&&(z.uSunColor.value.copy(R.color),z.uSunPower.value=R.intensity),X&&(z.uSkyPower.value=vs(X.intensity/1.55,.45,1.5))}We();let Ge=null,ct=0,C=0,y=!0,q=null,U="";function Y(R,X,Z){let ve=new ti(R,X,{minFilter:jt,magFilter:jt,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,type:Z.hdr?Zi:Ln});return Z.depth&&(ve.depthTexture=new er(R,X,Yi),ve.depthTexture.minFilter=ve.depthTexture.magFilter=cn,ve.depthTexture.name="Water \u2022 refracted opaque depth"),ve.texture.name="Water \u2022 refracted scene",ve}let H=new Qe().setRGB(.014,.038,.056),oe=new et,ne=new ut,be=new ut,ge=null,de=!1,le=100,Ee=!1,Ce=null;function Se(R,X,Z,ve){if(!Ee||de||!R.getWorldDirection||!e?.getClearColor||!e?.setClearColor||!e?.getClearAlpha){z.uReflectionReady.value=0;return}let re=R.getWorldDirection(new F);if(Math.abs(re.y)>.74){z.uReflectionReady.value=0;return}if(le<1/12&&!ve&&z.uReflectionReady.value)return;let J=ky(R);if(!J){z.uReflectionReady.value=0;return}let xe=Math.min(.46,896/Math.max(1,X,Z)),De=Math.max(4,Math.floor(X*xe)),rt=Math.max(4,Math.floor(Z*xe));if(!ge||ge.width!==De||ge.height!==rt){ge?.dispose(),ge=null;let Zt=q?.hdr;for(let nn of Zt?[!0,!1]:[!1]){let on=Y(De,rt,{hdr:nn,depth:!1});try{e.setRenderTarget(on);let En=e.getContext?.();if(En?.checkFramebufferStatus&&En.checkFramebufferStatus(En.FRAMEBUFFER)!==En.FRAMEBUFFER_COMPLETE){e.setRenderTarget(Ge),on.dispose();continue}ge=on;break}catch{e.setRenderTarget(Ge),on.dispose()}}if(!ge){de=!0,z.uReflectionReady.value=0;return}ge.texture.name="Water \u2022 planar coast reflection"}let Ve=i.background,ot=e.getClearColor(new Qe).clone(),Et=e.getClearAlpha(),kt=Be.visible;try{i.background=null,e.setClearColor(0,0),Be.visible=!1,e.setRenderTarget(ge),e.state?.buffers?.depth?.setMask?.(!0),e.render(i,J),z.uMirror.value=ge.texture,z.uMirrorVP.value.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z.uReflectionReady.value=1,le=0,Ce={width:De,height:rt,updateHz:12}}catch{z.uReflectionReady.value=0,de=!0}finally{Be.visible=kt,i.background=Ve,e.setClearColor(ot,Et)}}function ke(R,X=!1){if(f||!e?.isWebGLRenderer||!R||!M.visible||e.getRenderTarget())return!1;R.updateMatrixWorld(),We();let Z=!ne.equals(R.matrixWorld)||!be.equals(R.projectionMatrix);e.getDrawingBufferSize(oe);let ve=e.capabilities?.maxTextureSize||1/0,re=Math.min(x,ve/Math.max(1,oe.x,oe.y)),J=Math.max(1,Math.floor(oe.x*re)),xe=Math.max(1,Math.floor(oe.y*re)),De=J!==ct||xe!==C,rt=J+"x"+xe;if(U===rt||!X&&!y&&!g&&!De&&d<1/19&&!Z)return!1;let Ve=Iy(R,p,J,xe),ot=i.background,Et=[],kt=e.getRenderTarget(),Zt=e.shadowMap.autoUpdate,nn=e.autoClear,on=e.getScissorTest(),En=e.getViewport(new vt),ei=e.getScissor(new vt);function Ae(Fe){Fe.scissor.set(Ve.x,Ve.y,Ve.width,Ve.height),Fe.scissorTest=Ve.width<J||Ve.height<xe,e.setRenderTarget(Fe)}try{if(M.visible=!1,e.shadowMap.autoUpdate=!1,e.autoClear=!0,z.uNight.value>.5){i.background=H;for(let dn of i.children||[])dn.userData?.waterBackdrop&&dn.visible&&(Et.push(dn),dn.visible=!1)}if(!Ge||De){Ge&&(Ge.dispose(),Ge=null);let dn=!!(e.extensions?.has("EXT_color_buffer_float")||e.extensions?.has("EXT_color_buffer_half_float")),Gn=new Set;for(let Qt of[q,{hdr:dn,depth:!0},{hdr:!1,depth:!0},{hdr:!1,depth:!1}]){if(!Qt||Gn.has(String(Qt.hdr)+Qt.depth))continue;Gn.add(String(Qt.hdr)+Qt.depth);let On;try{On=Y(J,xe,Qt),Ae(On);let Wn=e.getContext?.();if(Wn?.checkFramebufferStatus&&Wn.checkFramebufferStatus(Wn.FRAMEBUFFER)!==Wn.FRAMEBUFFER_COMPLETE){e.setRenderTarget(kt),On.dispose();continue}Ge=On,q=Qt;break}catch{e.setRenderTarget(kt),On?.dispose()}}if(!Ge)return z.uScene.value=z.uDepth.value=B,z.uRefract.value=z.uDepthReady.value=z.uProjectionReady.value=z.uReflectionReady.value=0,z.uCausticReady.value=0,Be.visible=z.uNight.value<.5,U=rt,m={width:J,height:xe,scale:re,scissor:Ve,available:!1,reason:"framebuffer-incomplete",depthTexture:!1,estimatedMiB:0},!1;ct=J,C=xe,U=""}else Ae(Ge);let Fe=z.uNight.value<.5,pt=Fe&&!!Ge.depthTexture&&He.render(e,z.uTime.value,z.uWind.value,z.uSun.value,J,xe,Ze);Ae(Ge),z.uCausticReady.value=pt?1:0,z.uCausticMap.value=pt?He.texture:B,z.uCausticTexel.value=pt?1/He.info.size:1,pt&&(z.uCausticRayStep.value=28/(He.info.grid-1)),Be.visible=Fe&&!pt,e.render(i,R),z.uScene.value=Ge.texture,z.uRefract.value=1,z.uCapturePixels.value.set(J,xe),z.uDepth.value=Ge.depthTexture||B,R.projectionMatrixInverse&&R.matrixWorld?(z.uClipToWorld.value.multiplyMatrices(R.matrixWorld,R.projectionMatrixInverse),z.uViewToClip.value.copy(R.projectionMatrix),z.uProjectionReady.value=1,z.uDepthReady.value=Ge.depthTexture?1:0):z.uDepthReady.value=z.uProjectionReady.value=0;let zt=J*xe,wn=Ge.texture.type===Zi?12:8;return m={width:J,height:xe,scale:re,scissor:Ve,available:!0,sampledPixels:zt,shadedPixelUpperBound:Ve.width*Ve.height,colorPrecision:Ge.texture.type===Zi?"RGBA16F":"RGBA8",depthTexture:!!Ge.depthTexture,estimatedMiB:zt*wn/(1024*1024)},Se(R,J,xe,X),m.mirror=z.uReflectionReady.value?Ce:null,y=!1,g=!1,d=0,ne.copy(R.matrixWorld),be.copy(R.projectionMatrix),!0}finally{if(e.setRenderTarget(kt),e.setViewport(En),e.setScissor(ei),e.setScissorTest(on),e.autoClear=nn,e.shadowMap.autoUpdate=Zt,M.visible=!0,z.uNight.value>.5){i.background=ot;for(let Fe of Et)Fe.visible=!0}}}return{update(R,X){if(f)return;let Z=a.advance(R,X);if(!Z.realDelta)return;let ve=Z.delta,re=Z.time-Z.delta;for(;ve>1e-12;){let J=Math.min(.12,ve);ve-=J,re=ve>1e-12?re+J:Z.time,o.advance(J),Re(re,J),Ie.update(J,re)}z.uTime.value=Z.time,ee(Z.realTime),d+=Z.realDelta,le+=Z.realDelta},setWaveSpeedFactor(R){return a.setFactor(R)},get waveSpeedInfo(){return a.info},disturb(R,X,Z){return o.disturb(R,X,Z)},hoverRipple(R,X){return o.hoverRipple(R,X)},heightAt:h,get dispersiveInfo(){return{waves:c.info,effectiveWind:c.effectiveWind,removedMean:c.removedMean}},setWind(R){o.setWind(R),z.uWind.value=o.wind},captureRefraction:ke,setRefractionQuality(R){Number.isFinite(R)&&(x=vs(R,.5,1),g=!0,U="")},setPlanarReflections(R){Ee=!!R,Ee?(de=!1,le=100,g=!0):(z.uReflectionReady.value=0,z.uMirror.value=B,ge?.dispose(),ge=null,Ce=null,m&&(m.mirror=null))},get refractionInfo(){return m?{...m,scissor:{...m.scissor}}:null},setLightMode(R){let X=R==="night"?1:0;z.uNight.value!==X&&(z.uNight.value=X,X&&(z.uCausticReady.value=0,Be.visible=!1),g=!0)},setSunDirection(R,X,Z){if(R?.isVector3)z.uSun.value.copy(R).normalize();else if([R,X,Z].every(Number.isFinite))z.uSun.value.set(R,X,Z).normalize();else return;g=!0,We()},get suspensionInfo(){return W.map((R,X)=>({...R,center:O[X].toArray(),inverseR:V[X].toArray()}))},get offshoreFoamInfo(){return u.info},get causticInfo(){return He.info},setCausticQuality({mobile:R=!1,quality:X="auto"}={}){let Z={mobile:!!R,quality:["auto","clear","fluid"].includes(X)?X:"auto"};(Z.mobile!==Ze.mobile||Z.quality!==Ze.quality)&&(Ze=Z,g=!0)},get sprayInfo(){return Ie.info},group:M,surface:me,walls:we,caustics:Be,mist:Me,dispose(){f||(f=!0,i.remove(M,Be),P.dispose(),ae.dispose(),pe.dispose(),ue.dispose(),ye.dispose(),Ie.dispose(),He.dispose(),Ge?.dispose(),ge?.dispose(),B.dispose())}}}function mu(i,e){if(e===Ph)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ao||e===ta){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ao)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ha=class extends Xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Uu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=gs.extractUrlBase(e);o=gs.resolveURL(l,this.path)}else o=gs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new eo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Bp){try{o[Ct.KHR_BINARY_GLTF]=new Ou(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Wu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Ct.KHR_MATERIALS_UNLIT:o[h]=new yu;break;case Ct.KHR_DRACO_MESH_COMPRESSION:o[h]=new Bu(r,this.dracoLoader);break;case Ct.KHR_TEXTURE_TRANSFORM:o[h]=new zu;break;case Ct.KHR_MESH_QUANTIZATION:o[h]=new ku;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Hy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vu=class{constructor(e){this.parser=e,this.name=Ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Qe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Dn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ls(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new qo(u),l.distance=h;break;case"spot":l=new Xo(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),$i(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},yu=class{constructor(){this.name=Ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Zn}extendParams(e,t,n){let s=[];e.color=new Qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,en))}return Promise.all(s)}},Mu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},bu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new et(a,a)}return Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Eu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},wu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Qe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Dn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,en)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Tu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Au=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Qe().setRGB(a[0],a[1],a[2],Dn),Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Cu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Qe().setRGB(a[0],a[1],a[2],Dn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,en)),Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=Ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Iu=class{constructor(e){this.parser=e,this.name=Ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=Ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Lu=class{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Nu=class{constructor(e){this.parser=e,this.name=Ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Fu=class{constructor(e){this.name=Ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Uu=class{constructor(e){this.name=Ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==_i.TRIANGLES&&l.mode!==_i.TRIANGLE_STRIP&&l.mode!==_i.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let x=new ut,m=new F,p=new pn,M=new F(1,1,1),S=new us(g.geometry,g.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&M.fromBufferAttribute(c.SCALE,_),S.setMatrixAt(_,x.compose(m,p,M));for(let _ in c)if(_==="_COLOR_0"){let A=c[_];S.instanceColor=new Pi(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Jt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Bp="glTF",la=12,Np={JSON:1313821514,BIN:5130562},Ou=class{constructor(e){this.name=Ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,la),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-la,r=new DataView(e,la),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Np.JSON){let l=new Uint8Array(e,la+o,a);this.content=n.decode(l)}else if(c===Np.BIN){let l=la+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Vu[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Vu[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=mo[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}h(f)},a,l,Dn,d)})})}},zu=class{constructor(){this.name=Ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ku=class{constructor(){this.name=Ct.KHR_MESH_QUANTIZATION}},Sl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,x=g-l,m=-2*f+3*d,p=f-d,M=1-m,S=p-d+h;for(let _=0;_!==a;_++){let A=o[x+_+a],w=o[x+_+c]*u,P=o[g+_+a],N=o[g+_]*u;r[_]=M*A+S*w+m*P+p*N}return r}},Vy=new pn,Hu=class extends Sl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Vy.fromArray(r).normalize().toArray(r),r}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fp={9728:cn,9729:jt,9984:Tc,9985:no,9986:ar,9987:pi},Up={33071:Oi,33648:Hr,10497:zi},gu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gy={CUBICSPLINE:void 0,LINEAR:Ks,STEP:Zs},xu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Wy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Cn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),i.DefaultMaterial}function _r(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $i(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Xy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function qy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yy(i){let e,t=i.extensions&&i.extensions[Ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_u(t.attributes):e=i.indices+":"+_u(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+_u(i.targets[n]);return e}function _u(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Gu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ky=new ut,Wu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Hy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new tr(this.options.manager):this.textureLoader=new Yo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new eo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return _r(r,a,s),$i(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=gu[s.type],a=mo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new yt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=gu[s.type],l=mo[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(M);S||(x=new l(a,p*f,s.count*f/u),S=new Kr(x,f/u),t.cache.add(M,S)),m=new jr(S,c,d%f/u,g)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),m=new yt(x,c,g);if(s.sparse!==void 0){let p=gu.SCALAR,M=mo[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,A=new M(o[1],S,s.sparse.count*p),w=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,N=A.length;P<N;P++){let b=A[P];if(m.setX(b,w[P*c]),c>=2&&m.setY(b,w[P*c+1]),c>=3&&m.setZ(b,w[P*c+2]),c>=4&&m.setW(b,w[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Fp[d.magFilter]||jt,u.minFilter=Fp[d.minFilter]||pi,u.wrapS=Up[d.wrapS]||zi,u.wrapT=Up[d.wrapT]||zi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==cn&&u.minFilter!==jt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new xn(x);m.needsUpdate=!0,d(m)}),t.load(gs.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),$i(h,o),h.userData.mimeType=o.mimeType||Zy(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Is,ii.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Qr,ii.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Cn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Ct.KHR_MATERIALS_UNLIT]){let h=s[Ct.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Qe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Dn),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,en)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ln);let u=r.alphaMode||xu.OPAQUE;if(u===xu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===xu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Zn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new et(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Zn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Zn){let h=r.emissiveFactor;a.emissive=new Qe().setRGB(h[0],h[1],h[2],Dn)}return r.emissiveTexture!==void 0&&o!==Zn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,en)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),$i(h,r),t.associations.set(h,{materials:e}),r.extensions&&_r(s,h,r),h})}createUniqueName(e){let t=Kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Op(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Yy(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[Ct.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Op(new Nt,l,t),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Wy(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,M=l[f];if(m.mode===_i.TRIANGLES||m.mode===_i.TRIANGLE_STRIP||m.mode===_i.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new No(x,M):new Ut(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===_i.TRIANGLE_STRIP?p.geometry=mu(p.geometry,ta):m.mode===_i.TRIANGLE_FAN&&(p.geometry=mu(p.geometry,ao));else if(m.mode===_i.LINES)p=new Uo(x,M);else if(m.mode===_i.LINE_STRIP)p=new Qs(x,M);else if(m.mode===_i.LINE_LOOP)p=new Oo(x,M);else if(m.mode===_i.POINTS)p=new Ii(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&qy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),$i(p,r),m.extensions&&_r(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&_r(s,h[0],r),h[0];let d=new an;r.extensions&&_r(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new An(na.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ms(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$i(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new ut;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Fo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let S=0,_=d.length;S<_;S++){let A=d[S],w=f[S],P=g[S],N=x[S],b=m[S];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let v=n._createAnimationTracks(A,w,P,N,b);if(v)for(let I=0;I<v.length;I++)p.push(v[I])}let M=new Vo(r,void 0,p);return $i(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ky)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Jr:l.length>1?u=new an:l.length===1?u=l[0]:u=new Jt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),$i(u,r),r.extensions&&_r(n,u,r),r.matrix!==void 0){let h=new ut;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new an;n.name&&(r.name=s.createUniqueName(n.name)),$i(r,n),n.extensions&&_r(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof ii||d instanceof xn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Os[r.path]===Os.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Os[r.path]){case Os.weights:l=Vi;break;case Os.rotation:l=Gi;break;case Os.translation:case Os.scale:l=Wi;break;default:switch(n.itemSize){case 1:l=Vi;break;case 2:case 3:default:l=Wi;break}break}let u=s.interpolation!==void 0?Gy[s.interpolation]:Ks,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+Os[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Gu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Gi?Hu:Sl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function jy(i,e,t){let n=e.attributes,s=new Rn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){let u=Gu(mo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,c=new F;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Gu(mo[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new ni;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Op(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Vu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Dt.workingColorSpace!==Dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Dt.workingColorSpace}" not supported.`),$i(i,e),jy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Xy(i,e.targets,t):i})}var zp=Object.freeze([Object.freeze({x:6,z:5.05,radius:.94,bubbles:6,grains:10}),Object.freeze({x:8.45,z:-3.1,radius:.96,bubbles:6,grains:10}),Object.freeze({x:1,z:8.4,radius:.72,bubbles:0,grains:6})]),Xu=Math.PI*2,vr=(i,e,t)=>Math.max(e,Math.min(t,i)),Jy=i=>vr(i,0,1);function go(i,e,t){let n=Jy((t-i)/(e-i));return n*n*(3-2*n)}function $y(i){let e=Math.sin(i*12.9898+78.233)*43758.5453123;return e-Math.floor(e)}var $n=(i,e)=>$y(i*1.173+e*19.19),Qy=`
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
}`,eM=`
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
}`;function kp(i,e,t,n=e){let s=[],r=0,o=0;zp.forEach((v,I)=>{for(let D=0;D<v.bubbles;D++){let B=217+71*I+D*11,W=.24+.13*$n(B,1),O=Math.max(.4,0-n(v.x,v.z)),V=Math.max(2.6,(O-.24)/W);s.push({kind:0,patch:v,seed:B,speed:W,duration:V,period:V+1.7+$n(B,4)*1.45,offset:V*(D+.36*$n(B,2))/Math.max(1,v.bubbles),size:.046+.043*$n(B,5)}),r++}for(let D=0;D<v.grains;D++){let B=541+97*I+D*17,W=v.radius*.8*Math.sqrt($n(B,1)),O=Xu*$n(B,2);s.push({kind:1,patch:v,seed:B,ox:Math.cos(O)*W,oz:Math.sin(O)*W,vertical:.16+.58*$n(B,3),rate:.13+.22*$n(B,4),size:.013+.014*$n(B,5),tint:$n(B,6)}),o++}});let a=s.length,c=new Float32Array(a*3),l=new Float32Array(a*4),u=new Nt,h=new yt(c,3).setUsage(tn),d=new yt(l,4).setUsage(tn);u.setAttribute("position",h),u.setAttribute("particleStyle",d);let f={uDrawHeight:{value:720},uLight:{value:1},uTint:{value:new Qe(1,1,1)},uTime:{value:0}},g=new sn({uniforms:f,vertexShader:Qy,fragmentShader:eM,transparent:!0,depthTest:!0,depthWrite:!1,blending:di}),x=new Ii(u,g);x.name="Local reef \xB7 underwater air and suspended grains",x.userData.underwaterParticles=!0,x.userData.nonInteractive=!0,x.renderOrder=2,x.frustumCulled=!1,x.castShadow=!1,x.receiveShadow=!1,x.raycast=()=>{};let m=i.children?.find(v=>v.isDirectionalLight&&v.castShadow),p=i.children?.find(v=>v.isHemisphereLight),M=new et;x.onBeforeRender=v=>{let D=v.getRenderTarget?.()?.height||v.getDrawingBufferSize?.(M)?.y||720;f.uDrawHeight.value=D,f.uLight.value=m||p?vr(.15+.23*(m?.intensity||0)+.15*(p?.intensity||0),.14,1.05):.96,m&&f.uTint.value.setRGB(.82+.18*m.color.r,.82+.18*m.color.g,.82+.18*m.color.b)},i.add(x);let S=(v,I)=>{let D=t?.(v,I);return Number.isFinite(D)?D:0},_=!0,A=0,w=0,P=NaN;function N(v){if(!(!_||!Number.isFinite(v)||v===P)){P=v,f.uTime.value=v,A=w=0;for(let I=0;I<a;I++){let D=s[I],B=D.patch,W,O,V,ee,z,pe;if(D.kind===0){let He=Math.floor((v+D.offset)/D.period),Ze=v+D.offset-He*D.period,Ne=D.seed+He*29.7,G=Xu*$n(Ne,9),te=.1+.24*$n(Ne,8),_e=B.x+Math.cos(G)*te,Pe=B.z+Math.sin(G)*te,Te=vr(Ze/D.duration,0,1),k=$n(Ne,6)*Xu;W=_e+.09*Te*Math.sin(Ze*1.73+k)+.17*Te*Math.cos(G+.6),V=Pe+.09*Te*Math.cos(Ze*1.47+k)+.17*Te*Math.sin(G+.6);let ae=n(W,V),E=S(W,V),ue=n(_e,Pe)+.115,we=ae+.075,Ie=E-.105;O=ue+D.speed*Ze,ee=(.6+.18*$n(Ne,3))*go(0,.3,Ze)*(1-go(D.duration-.7,D.duration,Ze)),ee*=go(.07,.19,O-ae)*go(.11,.25,E-O),Ie<=we&&(ee=0),O=vr(O,Math.min(we,Ie),Math.max(we,Ie)),z=D.size*(.84+.26*Te),pe=$n(Ne,5)}else{let He=v*D.rate+D.seed*.023;W=B.x+D.ox+.105*Math.sin(He)+.048*Math.sin(He*1.8+D.seed),V=B.z+D.oz+.098*Math.cos(He*1.13)+.052*Math.sin(He*.61-D.seed);let Ze=n(W,V),Ne=S(W,V),G=Ne-Ze,te=Ze+.09,_e=Ne-.11;O=Ze+vr(D.vertical+.055*Math.sin(He*.91+D.seed),.11,Math.max(.11,G*.72)),ee=(.15+.1*D.tint)*(.72+.28*Math.sin(He*1.39+D.seed)),_e<=te&&(ee=0),ee*=go(.1,.23,Ne-O)*go(.075,.14,O-Ze),O=vr(O,Math.min(te,_e),Math.max(te,_e)),z=D.size,pe=D.tint}(!Number.isFinite(W+O+V+ee)||Math.abs(W)>14-.15||Math.abs(V)>14-.15)&&(W=B.x,V=B.z,O=0-.2,ee=0);let me=I*3,ye=I*4,Be=vr(ee,0,.8);c[me]=W,c[me+1]=O,c[me+2]=V,l[ye]=z,l[ye+1]=Be,l[ye+2]=D.kind,l[ye+3]=pe,Be>=.012&&(D.kind===0?A++:w++)}h.needsUpdate=!0,d.needsUpdate=!0}}function b(){_&&(_=!1,x.removeFromParent(),u.dispose(),g.dispose())}return N(0),{points:x,update:N,dispose:b,patches:zp,get info(){return{bubbleCapacity:r,grainCapacity:o,activeBubbles:A,activeGrains:w,drawBatches:1,bufferBytes:c.byteLength+l.byteLength,textures:0}}}}var tM=2*Math.PI;var es=i=>Math.max(0,Math.min(1,i)),bn=(i,e,t)=>new F(i,e,t),nM=bn(0,1,0),Qn=new Jt,iM=new pn,Hp={},fa=class{constructor(){this.p=[],this.c=[],this.n=[],this.a=[]}add(e,t,n=[0,0],s=null){let r=e.index?e.toNonIndexed():e,o=r.attributes.position,a=r.attributes.normal,c=Hp[t]||(Hp[t]=new Qe(t));for(let l=0;l<o.count;l++){let u=o.getX(l),h=o.getY(l),d=o.getZ(l),f=s?s(u,h,d):c;this.p.push(u,h,d),this.c.push(f.r,f.g,f.b),this.n.push(a.getX(l),a.getY(l),a.getZ(l)),this.a.push(n[0],n[1])}r!==e&&r.dispose(),e.dispose()}ell(e,t,n,s=[0,0],r=null,o=null){let a=new ko(1,12,9);a.scale(...t),o&&a.applyQuaternion(o),a.translate(...e),this.add(a,n,s,r)}limb(e,t,n,s,r,o=[0,0]){let a=bn(...t).sub(bn(...e)),c=a.length();if(c<1e-5)return;let l=new zo(s,n,c,7,1);l.applyQuaternion(iM.setFromUnitVectors(nM,a.normalize())),l.translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),this.add(l,r,o)}fin(e,t,n,s){let o=e,a=t,c=n,l=[],u=(x,m,p)=>l.push(...x,...m,...p),h=(x,m)=>[x[0],x[1],x[2]+m],d=[o,a,c].map(x=>h(x,.009)),f=[o,a,c].map(x=>h(x,-.009));u(d[0],d[1],d[2]),u(f[2],f[1],f[0]);for(let x=0;x<3;x++){let m=(x+1)%3;u(d[x],f[x],d[m]),u(d[m],f[x],f[m])}let g=new Nt;g.setAttribute("position",new Lt(l,3)),g.computeVertexNormals(),this.add(g,s)}geo(){let e=new Nt;for(let[t,n,s]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["lifePart",this.a,2]])e.setAttribute(t,new Lt(n,s));return e.computeBoundingSphere(),e}},Zp=[{back:"#345a70",lateral:"#91d9d2",belly:"#f5e2aa",fin:"#efb24d",accent:"#426b78",shape:1},{back:"#ad5934",lateral:"#f5b45b",belly:"#ffe8a4",fin:"#a84a31",accent:"#926344",shape:1.17},{back:"#385c62",lateral:"#aad0ae",belly:"#dbdbba",fin:"#728773",accent:"#538a83",shape:.88}];function sM(i){let e=new fa,t=Zp[i],n=t.shape,s=[t.back,t.lateral,t.belly,t.accent].map(o=>new Qe(o)),r=new Qe;e.ell([.018,0,0],[.39,.152*n,.116],t.lateral,[0,0],(o,a,c)=>{let l=a/(.152*n);if(r.copy(s[1]).lerp(l>0?s[0]:s[2],l>0?es(l*1.35):es(-l*1.5)),o<.18&&l>-.22&&l<.82){let u=Math.pow(Math.max(0,Math.cos(o*59+l*.82)),6);r.lerp(s[3],u*(i===1?.72:.36)*(1-es(Math.abs(l-.32)*1.4)))}return r}),e.ell([-.32,.013,0],[.155,.062,.046],t.lateral),e.fin([-.365,.02,0],[-.597,.196,.012],[-.5,.006,.005],t.fin),e.fin([-.365,.02,0],[-.5,.006,.005],[-.571,-.145,.013],t.fin),e.fin([.115,.112*n,0],[-.13,.244*n,0],[-.238,.075*n,0],t.back),e.fin([-.11,-.1*n,0],[-.28,-.19*n,0],[-.23,-.046,0],t.fin);for(let o of[-1,1]){let a=o*.086;e.fin([.13,-.04,a],[-.045,-.125,a+o*.065],[.018,.02,a+o*.023],t.fin),e.ell([.279,.04,o*.084],[.033,.035,.02],"#efdfaf"),e.ell([.282,.041,o*.099],[.022,.024,.015],"#102d37")}return e.geo()}function rM(){let i=new fa,e="#748d98",t="#344c56",n="#dedbcb",s="#718c9a",r="#26363e",o=[[-.415,.024,.022],[-.3,.041,.032],[-.17,.077,.062],[-.04,.087,.081],[.11,.094,.092],[.25,.08,.082],[.38,.048,.057],[.47,.017,.021],[.5,.004,.004]],a=[],c=[],l=16;for(let[f,g,x]of o)for(let m=0;m<l;m++){let p=m/l*tM;a.push(f,g*Math.cos(p)-.007,x*Math.sin(p))}for(let f=0;f<o.length-1;f++)for(let g=0;g<l;g++){let x=f*l+g,m=f*l+(g+1)%l,p=x+l,M=m+l;c.push(x,m,p,m,M,p)}let u=new Nt;u.setAttribute("position",new Lt(a,3)),u.setIndex(c),u.computeVertexNormals();let h=[e,t,n,r].map(f=>new Qe(f)),d=new Qe;i.add(u,e,[0,0],(f,g)=>d.copy(h[0]).lerp(g<-.018?h[2]:h[1],g<-.018?es((-g-.02)*19):es(g*8)*.8)),i.fin([.06,.062,0],[-.07,.194,0],[-.142,.066,0],s),i.fin([-.035,.144,0],[-.07,.194,0],[-.09,.129,0],r),i.fin([-.27,.035,0],[-.316,.077,0],[-.345,.02,0],s),i.fin([-.378,.004,0],[-.5,.155,0],[-.463,.005,0],s),i.fin([-.378,.004,0],[-.463,.005,0],[-.489,-.1,0],e),i.fin([-.463,.107,0],[-.5,.155,0],[-.488,.073,0],r);for(let f of[-1,1]){let g=[.1,-.046,.059*f],x=[-.192,-.09,.186*f],m=[-.082,-.054,.071*f],p=[-.016,-.054,.16*f],M=[g,x,m,g,p,x],S=[];for(let A=0;A<M.length;A+=3){let w=M.slice(A,A+3);S.push(...w.flat(),...w.slice().reverse().map(P=>[P[0],P[1]-.007,P[2]]).flat())}let _=new Nt;_.setAttribute("position",new Lt(S,3)),_.computeVertexNormals(),i.add(_,e,[0,0],(A,w,P)=>d.copy(h[0]).lerp(h[3],es((Math.abs(P)-.12)*16))),i.ell([.294,.022,f*.068],[.016,.017,.009],"#253036");for(let A=0;A<4;A++)i.limb([.2-A*.029,.035,f*.082],[.18-A*.027,-.026,f*.082],.0028,.0028,"#425963")}return i.geo()}function oM(){let i=new fa,e="#c95c34",t="#f3ab6e",n="#ae5138",s="#6d4033",r="#edb67b";i.ell([0,.195,0],[.363,.143,.252],e,[0,0],(o,a,c)=>new Qe(e).lerp(new Qe("#f48d50"),es((a-.21)*7)*.58).lerp(new Qe(s),es((c+.14)*.9+(-a+.18)*2)*.38)),i.ell([0,.14,.119],[.267,.069,.15],r);for(let o of[-1,1]){for(let g=0;g<4;g++){let x=.09-g*.095,m=1-Math.abs(g-1.5)*.23,p=(g-1.5)*-.097,M=[o*.236,.165,x],S=[o*(.372+.056*m),.184,x+p*.36],_=[o*(.474+.115*m),.083,x+p],A=[o*(.572+.09*m),.022,x+p*1.17],w=[1,(o>0?0:Math.PI)+g*2.34];i.limb(M,S,.045,.038,n,w),i.limb(S,_,.04,.029,e,w),i.limb(_,A,.03,.007,t,w)}let a=o>0?1:.85,c=[o*.231,.166,.1],l=[o*.397,.21,.238],u=[o*(.357+.074*a),.287,.36];i.limb(c,l,.068,.059,s,[2,0]),i.limb(l,u,.069,.058,e,[2,0]),i.ell(u,[.11*a,.095*a,.118*a],e,[2,0]);let h=[o*.399,.29,.443],d=[o*.409,.302,.563],f=[o*.374,.307,.588];i.limb(h,d,.059,.028,e,[2,0]),i.limb(d,f,.029,.004,t,[2,0]),i.limb([o*.373,.322,.409],[o*.303,.348,.49],.043,.029,t,[2,0]),i.limb([o*.303,.348,.49],[o*.318,.329,.54],.031,.005,t,[2,0]),i.limb([o*.104,.253,.151],[o*.117,.339,.214],.029,.024,r),i.ell([o*.117,.347,.216],[.034,.033,.036],"#252e28"),i.ell([o*.123,.36,.232],[.01,.01,.011],"#fff0bf");for(let g=0;g<4;g++)i.limb([o*(.3-g*.014),.204,-.09+g*.061],[o*(.368-g*.009),.22,-.09+g*.065],.039,.005,"#e68b53");for(let g=0;g<4;g++){let x=.115+.073*g,m=.195+.137*Math.sqrt(Math.max(0,1-(x/.363)**2));i.ell([o*x,m,-.043+g*.016],[.016+.006*(g%2),.007,.018],g%2?s:r)}}return i.geo()}function El(i,e,t){return i.onBeforeCompile=n=>{n.uniforms.lifeTime=t;let s=(e==="crab"?"attribute vec2 lifePart; attribute vec2 scuttle; ":"")+"attribute float reaction;",r=e==="crab"?`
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
`+r)},i.customProgramCacheKey=()=>"cove-"+e+"-v3",i}var Qi=i=>Number.isFinite(i)?i:0,ua=(i,e,t)=>Math.max(e,Math.min(t,i)),da=[{n:8,x:5.55,z:2.1,rx:1.92,rz:1.5,w:.22,phase:.7,depth:.64,size:1.08,col:0},{n:6,x:7.46,z:-.58,rx:1.92,rz:1.14,w:-.18,phase:3,depth:.92,size:.96,col:1},{n:3,x:7.86,z:4.07,rx:1.38,rz:1.62,w:.16,phase:-.4,depth:1.33,size:1.33,col:2},{n:4,x:8.05,z:9.55,rx:1.25,rz:1.38,w:-.22,phase:1.5,depth:.79,size:.94,col:0}],Bs=[{z:2.42,dz:.66,offset:-.96,dx:.5,w:.29,phase:1.1,size:.33},{z:-2.04,dz:.72,offset:-1.32,dx:.49,w:.23,phase:3.1,size:.29},{z:.57,dz:.19,offset:.24,dx:.21,w:.35,phase:.3,size:.27},{z:10.5,dz:.45,offset:-1.15,dx:.39,w:.25,phase:2.2,size:.31}],wl=Zp.map((i,e)=>da.reduce((t,n)=>t+(n.col===e?n.n:0),0));function Vp(i,e,t,n){let s=Math.floor((e+1)/2),r=e===0?0:e%2?1:-1,o=i.w*t+i.phase-.19*s;n.x=i.x+(i.rx+r*.38*s)*Math.cos(o)+.21*Math.sin(o*2.6+e*.49),n.z=i.z+(i.rz+r*.29*s)*Math.sin(o)+.32*Math.sin(o*1.74+e*.44)}function Al(i,e,t){let n=i(e,t);for(let[s,r,o,a]of ou){let c=Math.hypot(s-e,r-t);c<o+.19&&(n=Math.max(n,i(s,r)+a*(1-.22*es(c/o))))}return n}function Zu(i,e){let t=-14,n=14;for(let s=0;s<20;s++){let r=(t+n)/2;i(r,e)>0?t=r:n=r}return(t+n)/2}var aM=[[0,0],[.57,0],[-.63,0],[0,.27],[0,-.27],[.4,.18],[.4,-.18],[-.52,.27],[-.52,-.27]];function Gp(i,e,t,n,s,r,o,a){let c=-1/0,l=1/0;for(let[u,h]of aM){let d=t+(s*u-r*h)*o,f=n+(r*u+s*h)*o;c=Math.max(c,Al(i,d,f)),l=Math.min(l,Qi(e?.(d,f)))}a.low=c+.29*o+.055,a.top=l-.32*o-.055}var Mr=1.95,cM=[[-.52,0],[-.48,.18],[-.48,-.18],[-.25,.19],[-.25,-.19],[-.08,.23],[-.08,-.23],[.12,.18],[.12,-.18],[.32,.11],[.32,-.11],[.5,0],[0,0]];function Wp(i,e){let t=i*.183+.55;e.x=.36+1.03*Math.cos(t)+.13*Math.sin(2*t+.4),e.z=.05+2.83*Math.sin(t)+.1*Math.sin(2*t-.2)}function Xp(i,e,t,n){let s=-1/0,r=1/0;for(let[o,a]of cM){let c=t.x+(t.hx*o-t.hz*a)*Mr,l=t.z+(t.hz*o+t.hx*a)*Mr;s=Math.max(s,Al(i,c,l)),r=Math.min(r,Qi(e?.(c,l)))}n.low=s+.19*Mr+.055,n.top=r-.25*Mr-.05}function qp(i,e){let t=1/0,n=0,s=0,r=.54*i.scale,o=.53*Mr;for(let d of[-1,-.5,0,.5,1]){let f=i.x+i.hx*r*d,g=i.z+i.hz*r*d,x=ua(((f-e.x)*e.hx+(g-e.z)*e.hz)/o,-1,1),m=f-(e.x+e.hx*o*x),p=g-(e.z+e.hz*o*x),M=m*m+p*p;M<t&&(t=M,n=m,s=p)}let a=Math.sqrt(t),c=i.y-e.y,l=.235*i.scale+.245*Mr+.1,u=Math.sqrt(Math.max(0,l*l-c*c));if(a>=u)return!1;a<1e-5?(n=-e.hz,s=e.hx):(n/=a,s/=a);let h=u-a+.015;return i.x+=h*n,i.z+=h*s,!0}function Yp(i,e,t,n){let s=t*e.w+e.phase,r=Math.tanh(Math.sin(s)*2.85);n.z=e.z+r*e.dz+.1*Math.sin(t*.24+e.phase),n.x=Zu(i,n.z)+e.offset+r*e.dx}var yr=bn(0,1,0),qu=bn(1,0,0),xo=bn(0,0,1),lM=new ut,Kp={fish:.93,shark:1.35,crab:1.12};function ys(i,e,t){let n=es((t-i)/(e-i));return n*n*(3-2*n)}function Tl(i,e,t){let n=(e-i)/Kp[t];return n<0||n>=1?0:ys(0,.14,n)*(1-ys(.14,.53,n))+.32*ys(.53,.67,n)*(1-ys(.67,1,n))}function Yu(i){let e=new Pi(new Float32Array(i),1);return e.setUsage(tn),e}function jp(i,e,t){let n=new an;n.name="Cove \xB7 schools, shore crabs and a reef shark",i.add(n);let s=kp(i,e,t,(U,Y)=>Al(e,U,Y)),r={value:0},o=typeof document<"u"?document.baseURI:null,a={model:"procedural",schoolCount:da.length,fishCount:da.reduce((U,Y)=>U+Y.n,0),crabCount:Bs.length,sharkCount:1,sharkModel:"procedural"},c=[],l=[];for(let U=0;U<wl.length;U++){let Y=sM(U),H=El(new Cn({vertexColors:!0,roughness:.63,metalness:.035,side:ln}),"fish",r),oe=Yu(wl[U]);Y.setAttribute("reaction",oe),l.push(oe);let ne=new us(Y,H,wl[U]);ne.name=["Schools \xB7 silver flanks / gold tail","School \xB7 amber reef fish","School \xB7 Barramundi"][U],ne.instanceMatrix.setUsage(tn),ne.frustumCulled=!1,ne.castShadow=!1,ne.receiveShadow=!0,n.add(ne),c.push(ne)}let u=rM(),h=El(new Cn({vertexColors:!0,roughness:.6,metalness:.015,side:ln}),"shark",r),d=Yu(1);u.setAttribute("reaction",d);let f=new us(u,h,1);f.name="Blacktip-inspired reef shark",f.instanceMatrix.setUsage(tn),f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!0,n.add(f);let g=oM(),x=El(new Cn({vertexColors:!0,roughness:.71,metalness:.045}),"crab",r),m=new us(g,x,Bs.length);m.name="Shore crabs \xB7 articulated legs and chelae",m.frustumCulled=!1,m.castShadow=!0,m.receiveShadow=!0,m.instanceMatrix.setUsage(tn);let p=new Pi(new Float32Array(Bs.length*2),2);p.setUsage(tn),g.setAttribute("scuttle",p);let M=Yu(Bs.length);g.setAttribute("reaction",M),n.add(m);let S={x:0,z:0},_={x:0,z:0},A=[],w={low:0,top:0},P=new Int16Array(wl.length),N={x:0,y:0,z:0,hx:1,hz:0,last:-1/0},b=da.map(()=>-1/0),v=Bs.map(()=>-1/0),I=da.flatMap((U,Y)=>Array.from({length:U.n},(H,oe)=>({s:U,k:Y,j:oe,x:0,y:0,z:0,hx:0,hz:0,scale:U.size,bound:14-U.size,preferred:0,visibleScale:U.size,dirty:!1,last:-1/0,poolIndex:0})));function D(U){let{hx:Y,hz:H,scale:oe,bound:ne}=U;U.x=ua(U.x,-ne,ne),U.z=ua(U.z,-ne,ne),Gp(e,t,U.x,U.z,Y,H,oe,w);for(let de=0;de<6&&w.top-w.low<.015;de++)U.x=Math.min(ne,U.x+oe*.26),Gp(e,t,U.x,U.z,Y,H,oe,w);let{low:be,top:ge}=w;U.y=Math.max(be,Math.min(ge,U.preferred)),U.visibleScale=be>=ge?1e-5:oe}let B=!0,W=0;if(o&&!o.startsWith("about:"))try{let U=new URL("assets/fish.glb",o).href;a.model="loading",new ha().load(U,Y=>{let H=null;if(Y.scene.traverse(Ce=>{!H&&Ce.isMesh&&(H=Ce)}),!H||!B){a.model="procedural";return}let oe=H.geometry.clone();oe.rotateY(-Math.PI/2),oe.computeBoundingBox();let ne=oe.boundingBox.getCenter(new F),be=oe.boundingBox.max.x-oe.boundingBox.min.x;if(!Number.isFinite(be)||be<=.001){oe.dispose(),a.model="procedural";return}oe.translate(-ne.x,-ne.y,-ne.z),oe.scale(1/be,1/be,1/be),oe.computeBoundingSphere();let ge=H.material.clone();ge.metalness=.04,ge.roughness=.85,ge.normalScale&&ge.normalScale.setScalar(.64),ge.color.multiplyScalar(1.25),El(ge,"fish",r),oe.setAttribute("reaction",l[2]);let de=c[2],le=de.geometry,Ee=de.material;de.geometry=oe,de.material=ge,le.dispose(),Ee.dispose(),Y.scene.traverse(Ce=>{Ce.isMesh&&(Ce.geometry.dispose(),Ce.material.dispose())});for(let Ce of["map","normalMap","roughnessMap","metalnessMap","aoMap"])ge[Ce]&&!A.includes(ge[Ce])&&A.push(ge[Ce]);a.model="BarramundiFish \u2022 CC0"},void 0,()=>{a.model="procedural"})}catch{a.model="procedural"}if(o&&!o.startsWith("about:"))try{a.sharkModel="loading",new ha().load(new URL("assets/shark.glb",o).href,U=>{let Y=null;if(U.scene.traverse(H=>{!Y&&H.isMesh&&(Y=H)}),Y&&B&&Y.geometry.getAttribute("color")){let H=f.geometry;f.geometry=Y.geometry.clone(),f.geometry.computeBoundingSphere(),H.dispose(),f.geometry.setAttribute("reaction",d),a.sharkModel="Quaternius \u2022 CC0"}else a.sharkModel="procedural";U.scene.traverse(H=>{H.isMesh&&(H.geometry.dispose(),H.material.dispose())})},void 0,()=>{a.sharkModel="procedural"})}catch{a.sharkModel="procedural"}function O(U,Y){if(!B)return;W=typeof Y=="number"?Y:W+Qi(U),r.value=W,Y=W,s.update(Y),Wp(Y,S),Wp(Y+.08,_);let H=_.x-S.x,oe=_.z-S.z,ne=Math.max(1e-4,Math.hypot(H,oe)),be=N;be.x=S.x,be.z=S.z,be.hx=H/ne,be.hz=oe/ne,Xp(e,t,be,w);for(let le=0;le<7&&w.top-w.low<.025;le++)be.x=Math.min(14-1.4,be.x+.25),Xp(e,t,be,w);be.y=Math.max(w.low,Math.min(w.top,0-.87-.06*Math.sin(Y*.29)));let ge=w.top>w.low?Mr:1e-5,de=Tl(be.last,Y,"shark");d.setX(0,de),d.needsUpdate=!0,Qn.position.set(be.x,be.y,be.z),Qn.scale.setScalar(ge*(1-.11*de)),Qn.rotation.set(.052*Math.sin(Y*.51),-Math.atan2(be.hz,be.hx),.022*Math.sin(Y*.61),"YXZ"),Qn.updateMatrix(),f.setMatrixAt(0,Qn.matrix),f.instanceMatrix.needsUpdate=!0,P.fill(0);for(let le of I){let{s:Ee,k:Ce,j:Se}=le;Vp(Ee,Se,Y,S),Vp(Ee,Se,Y+.09,_),le.scale=Ee.size*(.88+.13*Math.sin((Se+1)*53.3+Ce*.42));let ke=_.x-S.x,R=_.z-S.z,X=Math.max(1e-5,Math.hypot(ke,R));le.hx=ke/X,le.hz=R/X,le.bound=14-.83*le.scale,le.x=S.x,le.z=S.z,le.preferred=Qi(t?.(S.x,S.z))-Ee.depth+.1*Math.sin(.62*Y+Se*.9)+.09*Math.sin(Ee.w*Y+Se),D(le),qp(le,N)&&D(le)}for(let le=0;le<5;le++){for(let Ee of I)Ee.dirty=!1;for(let Ee=0;Ee<I.length;Ee++)for(let Ce=Ee+1;Ce<I.length;Ce++){let Se=I[Ee],ke=I[Ce],R=ke.x-Se.x,X=ke.z-Se.z,Z=ke.y-Se.y,ve=Math.hypot(R,X),re=(Se.scale+ke.scale)*.5;if(Math.abs(Z)>.47*re||ve>1.3*re)continue;let J=ve>1e-5?R/ve:Math.cos(Ee*3.21+Ce*.23),xe=ve>1e-5?X/ve:Math.sin(Ee*3.21+Ce*.23),De=Math.hypot(.53*(Se.hx*J+Se.hz*xe),.205*(Se.hx*xe-Se.hz*J))*Se.scale,rt=Math.hypot(.53*(ke.hx*J+ke.hz*xe),.205*(ke.hx*xe-ke.hz*J))*ke.scale,Ve=(De+rt)*Math.sqrt(Math.max(0,1-(Z/(.47*re))**2))+.035,ot=Math.min(.21*re,Math.max(0,(Ve-ve)*.49));ot<5e-4||(Se.x-=J*ot,Se.z-=xe*ot,ke.x+=J*ot,ke.z+=xe*ot,Se.dirty=ke.dirty=!0)}for(let Ee of I)Ee.dirty&&D(Ee),qp(Ee,N)&&D(Ee)}for(let le of I){let{s:Ee,k:Ce,j:Se,x:ke,y:R,z:X,hx:Z,hz:ve,visibleScale:re}=le,J=Tl(le.last,Y,"fish"),xe=Tl(b[Ce],Y,"fish");le.poolIndex=P[Ee.col],l[Ee.col].setX(le.poolIndex,Math.max(J,.4*xe)),Qn.position.set(ke,R,X),Qn.scale.setScalar(re*(1-.135*J)),Qn.rotation.set(0,-Math.atan2(ve,Z),.072*Math.cos(Y*.62+Se*.9),"YXZ"),Qn.updateMatrix(),c[Ee.col].setMatrixAt(P[Ee.col]++,Qn.matrix)}for(let le=0;le<c.length;le++)c[le].instanceMatrix.needsUpdate=!0,l[le].needsUpdate=!0;for(let le=0;le<Bs.length;le++){let Ee=Bs[le],Ce=Ee.size;Yp(e,Ee,Y,S),Yp(e,Ee,Y+.065,_);let Se=S.x,ke=S.z,R=e(Se,ke),X=.075,Z=(e(Se+X,ke)-e(Se-X,ke))/(2*X),ve=(e(Se,ke+X)-e(Se,ke-X))/(2*X);yr.set(-Z,1,-ve).normalize();let re=(Zu(e,ke+X)-Zu(e,ke-X))/(2*X);xo.set(1,0,-re),xo.addScaledVector(yr,-xo.dot(yr)).normalize(),qu.crossVectors(yr,xo).normalize(),xo.crossVectors(qu,yr);let J=Math.hypot(_.x-Se,_.z-ke)/.065,xe=Tl(v[le],Y,"crab");M.setX(le,xe);let De=Ce*(1-.13*xe);Qn.position.set(Se,R-.01632*De*yr.y+.0016+Math.min(.0018,J*.004),ke),Qn.scale.setScalar(De),Qn.quaternion.setFromRotationMatrix(lM.makeBasis(qu,yr,xo)),Qn.updateMatrix(),m.setMatrixAt(le,Qn.matrix),p.setXY(le,Math.min(1,J*2.15),le*1.83)}p.needsUpdate=!0,M.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0}let V=[[.025,0,0,.405,.177,.133],[-.48,0,0,.133,.17,.08],[-.045,.145,0,.175,.12,.055],[.04,-.07,.085,.118,.075,.083],[.04,-.07,-.085,.118,.075,.083]],ee=[[.045,0,0,.406,.209,.125],[-.407,.015,0,.118,.176,.081],[-.025,.139,0,.175,.103,.045]],z=[[.065,-.008,0,.39,.112,.115],[-.35,0,0,.17,.056,.051],[-.444,.021,0,.084,.158,.052],[-.055,.11,0,.125,.112,.041],[-.064,-.057,.128,.157,.042,.082],[-.064,-.057,-.128,.157,.042,.082]],pe=[[0,.195,0,.372,.15,.26],[.406,.3,.405,.128,.103,.159],[-.406,.3,.405,.128,.103,.159],[.48,.085,-.055,.177,.095,.26],[-.48,.085,-.055,.177,.095,.26]],me={},ye=new ut,Be=new ut,He=new fi,Ze=new fi,Ne=new ir,G=bn(0,0,0),te=bn(0,0,0),_e=bn(0,0,0),Pe=bn(0,0,0),Te=bn(0,0,0),k=bn(0,0,0),ae=bn(0,0,0),E=bn(0,0,0),ue=bn(0,0,0),we=bn(0,0,0),Ie=new et,Me=bn(0,0,0),Oe=new Rn(bn(-14,-10,-14),bn(14,10,14));function Re(U,Y){if(U.direction.y>=-.05)return null;let H=(0-U.origin.y)/U.direction.y;if(H<=0)return null;for(let Z=0;Z<4;Z++)U.at(H,G),H=(Qi(t?.(G.x,G.z))-U.origin.y)/U.direction.y;if(H<=0||(U.at(H,G),Math.abs(G.x)>=14||Math.abs(G.z)>=14))return null;let oe=G.y-e(G.x,G.z);if(oe<.035)return null;let ne=.2;k.set(-(Qi(t?.(G.x+ne,G.z))-Qi(t?.(G.x-ne,G.z)))/(2*ne),1,-(Qi(t?.(G.x,G.z+ne))-Qi(t?.(G.x,G.z-ne)))/(2*ne)).normalize();let be=1/1.333,ge=U.direction.dot(k),de=Math.sqrt(Math.max(0,1-be*be*(1-ge*ge)));te.copy(U.direction).multiplyScalar(be).addScaledVector(k,-(be*ge+de)).normalize();let le=ua(oe,.004,4.8),Ee=le/Math.max(.28,-te.y);_e.copy(G).addScaledVector(te,Ee);let Ce=te.x*Ee-U.direction.x*le/Math.max(.045,-U.direction.y),Se=te.z*Ee-U.direction.z*le/Math.max(.045,-U.direction.y),ke=1;if(Y?.isCamera){ue.copy(G).project(Y),we.copy(_e).project(Y);let Z=we.x-ue.x,ve=we.y-ue.y;ke=Math.min(1,.116/Math.max(Math.abs(Z),Math.abs(ve),1e-6));let re=14-Math.max(Math.abs(G.x),Math.abs(G.z)),J=Math.max(1.35,3.6*Math.hypot(Ce,Se)*ke),xe=ys(.015,J,re)*ys(.012,.23,oe)*ke;xe*=ys(.36,.56,Math.abs(U.direction.y));let De=Z*xe,rt=ve*xe,Ve=Math.min(1,(De>0?.996-ue.x:.996+ue.x)/(Math.abs(De)+1e-6),(rt>0?.996-ue.y:.996+ue.y)/(Math.abs(rt)+1e-6));return xe*=Math.max(0,Ve),Ie.set(ue.x+Z*xe,ue.y+ve*xe),Ne.setFromCamera(Ie,Y),Ze.copy(Ne.ray),H}let R=14-Math.max(Math.abs(G.x),Math.abs(G.z)),X=ys(.015,Math.max(1.35,3.6*Math.hypot(Ce,Se)),R)*ys(.012,.23,oe);return Ze.copy(U),Ze.origin.x+=Ce*X,Ze.origin.z+=Se*X,H}function We(U,Y,H,oe){Be.copy(H).invert(),He.copy(U).applyMatrix4(Be);let ne=1/Math.max(1e-4,Math.hypot(H.elements[0],H.elements[1],H.elements[2])),be=oe*ne,ge=1/0;for(let[de,le,Ee,Ce,Se,ke]of Y){let R=Ce+be,X=Se+be,Z=ke+be,ve=(He.origin.x-de)/R,re=(He.origin.y-le)/X,J=(He.origin.z-Ee)/Z,xe=He.direction.x/R,De=He.direction.y/X,rt=He.direction.z/Z,Ve=xe*xe+De*De+rt*rt,ot=ve*xe+re*De+J*rt,Et=ve*ve+re*re+J*J-1,kt=ot*ot-Ve*Et;if(kt<0)continue;let Zt=Math.sqrt(kt),nn=(-ot-Zt)/Ve,on=(-ot+Zt)/Ve;nn>=0?ge=Math.min(ge,nn):on>=0&&(ge=Math.min(ge,on))}return Number.isFinite(ge)?(He.at(ge,E).applyMatrix4(H),!0):!1}function Ge(U,Y){let H=0,oe=U.intersectBox(Oe,Pe);if(!oe&&!Oe.containsPoint(U.origin))return!1;!Oe.containsPoint(U.origin)&&oe&&(H=Math.max(0,Pe.sub(U.origin).dot(U.direction)));for(let ne=H+.1;ne<Y-.18;ne+=.19)if(U.at(ne,ae),!(Math.abs(ae.x)>14||Math.abs(ae.z)>14)&&ae.y<Al(e,ae.x,ae.z)-.1)return!0;return!1}function ct(U,Y={}){if(!B||!U?.origin||!U?.direction)return null;let H=Y.camera,oe=Math.max(1,Y.viewportHeight||720),ne=H?.isOrthographicCamera?(H.top-H.bottom)/(H.zoom*oe):.035,be=ua(ne*(Y.pointerType==="touch"?8:4),.035,.17),ge=Re(U,H),de=null;function le(Ee,Ce,Se,ke,R){if(Se.getMatrixAt(ke,ye),Me.setFromMatrixPosition(ye),Math.hypot(ye.elements[0],ye.elements[1],ye.elements[2])<.05)return;let Z=Me.y+(Ee==="crab"?.19*Math.hypot(ye.elements[0],ye.elements[1],ye.elements[2]):0)<Qi(t?.(Me.x,Me.z))-.025,ve=Z&&ge!=null?Ze:U;if(!We(ve,R,ye,be+(Z&&ge!=null?.075:0)))return;let re=_e.copy(E).sub(U.origin).dot(U.direction);if(re<=0||de&&re>=de.distance)return;let J=_e.copy(E).sub(ve.origin).dot(ve.direction);J<=0||Ge(ve,J)||Z&&ge!=null&&Ge(U,ge)||(de={kind:Ee,index:Ce,distance:re,owner:me})}I.forEach((Ee,Ce)=>le("fish",Ce,c[Ee.s.col],Ee.poolIndex,Ee.s.col===2?ee:V)),le("shark",0,f,0,z);for(let Ee=0;Ee<Bs.length;Ee++)le("crab",Ee,m,Ee,pe);return de}function C(U){if(!B||U?.owner!==me)return!1;let{kind:Y,index:H}=U,oe=W,ne=Kp[Y]+.42;if(Y==="fish"){let be=I[H];if(!be)return!1;oe-be.last>=ne&&(be.last=oe,b[be.k]=oe)}else if(Y==="shark"&&H===0)oe-N.last>=ne&&(N.last=oe);else if(Y==="crab"&&H>=0&&H<v.length)oe-v[H]>=ne&&(v[H]=oe);else return!1;return!0}function y(U,Y){return C(ct(U,Y))}function q(){B=!1,s.dispose(),n.removeFromParent();for(let U of[...c,f,m])U.geometry.dispose(),U.material.dispose(),U.dispose();for(let U of A)U.dispose()}return O(0,0),{update:O,dispose:q,pick:ct,activate:C,touch:y,group:n,state:a,particles:s,shadowCasters:[...c,f]}}var Ku=Object.freeze(["day","dusk","night"]),zs=Object.freeze({day:Object.freeze({label:"\u65E5\u5149",icon:"sun",hemi:14677247,ground:15910810,hemiPower:1.55,sun:16772557,sunPower:2.35,direction:Object.freeze([-17,28,13]),rim:12905983,rimPower:.66,background:15198172,floor:15066843}),dusk:Object.freeze({label:"\u9EC4\u660F",icon:"dusk",hemi:14731501,ground:13277055,hemiPower:1.02,sun:16757363,sunPower:2.08,direction:Object.freeze([-23,13,-2]),rim:11779309,rimPower:.66,background:14537156,floor:13155249}),night:Object.freeze({label:"\u591C\u665A",icon:"moon",hemi:11387866,ground:6845313,hemiPower:.52,sun:14806015,sunPower:.28,direction:Object.freeze([-17,24,8]),rim:12440302,rimPower:.15,background:395534,floor:1582133})});function ju(i){return Ku[(Ku.indexOf(i)+1)%Ku.length]}function hM(i=3607209713){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var Rl=[[0,[139,151,177]],[.19,[172,170,186]],[.49,[196,152,155]],[.73,[139,124,141]],[1,[91,86,104]]],uM=i=>i*i*(3-2*i);function dM(i){for(let e=1;e<Rl.length;e++){let[t,n]=Rl[e],[s,r]=Rl[e-1];if(i<=t){let o=uM(Math.max(0,Math.min(1,(i-s)/(t-s))));return r.map((a,c)=>a+(n[c]-a)*o)}}return Rl.at(-1)[1]}function fM(i,e){i=Math.max(1,i),e=Math.max(1,e);let t=Math.min(1,1440/Math.max(i,e));return{width:Math.max(1,Math.round(i*t)),height:Math.max(1,Math.round(e*t))}}function Jp(i,e,t){let n=fM(e,t);i.width=n.width,i.height=n.height;let s=i.getContext("2d");if(!s)return!1;let r=s.createImageData(n.width,n.height),o=r.data,a=Float32Array.from({length:n.width},(c,l)=>Math.exp(-((((l+.5)/n.width-.3)/.5)**2)));for(let c=0,l=0;c<n.height;c++){let u=(c+.5)/n.height,h=dM(u),d=.57*Math.exp(-(((u-.375)/.205)**2));for(let f=0;f<n.width;f++,l+=4){let g=d*a[f],x=((Math.imul(f+1,2654435761)^Math.imul(c+1,2246822507))>>>24)/255-.5;o[l]=h[0]+(241-h[0])*g+x,o[l+1]=h[1]+(181-h[1])*g+x,o[l+2]=h[2]+(131-h[2])*g+x,o[l+3]=255}}return s.putImageData(r,0,0),!0}function pM(i,e){i=Math.max(1,i),e=Math.max(1,e);let t=Math.min(1,1440/Math.max(i,e)),n=Math.max(1,Math.round(i*t)),s=Math.max(1,Math.round(e*t)),r=Math.round(Math.max(24,Math.min(124,i*e/14500))),o=hM(),a=[];for(let c=0;c<r*12&&a.length<r;c++){let l=o(),u=.015+o()*.465,h=Math.pow(1-u/.48,1.25);if(o()>h)continue;let d=o(),f=(d>.96?1.25:.42+o()*.53)*Math.max(.68,t),g=(d>.96?.78:.28+o()*.28)*(.58+.42*h);a.push({x:l*n,y:u*s,radius:f,alpha:g,tint:o()>.82?"220,218,208":"192,210,231"})}return{width:n,height:s,stars:a}}function $p(i,e,t){let n=pM(e,t);i.width=n.width,i.height=n.height;let s=i.getContext("2d");if(!s)return!1;let r=s.createLinearGradient(0,0,0,n.height);r.addColorStop(0,"#152338"),r.addColorStop(.22,"#101c2c"),r.addColorStop(.5,"#0a1019"),r.addColorStop(.78,"#06090e"),r.addColorStop(1,"#040609"),s.fillStyle=r,s.fillRect(0,0,n.width,n.height);let o=s.createRadialGradient(n.width*.29,n.height*.43,0,n.width*.29,n.height*.43,n.height*.27);o.addColorStop(0,"rgba(117,79,72,.055)"),o.addColorStop(.48,"rgba(117,79,72,.022)"),o.addColorStop(1,"rgba(117,79,72,0)"),s.fillStyle=o,s.fillRect(0,0,n.width,n.height);for(let a of n.stars)s.fillStyle="rgba("+a.tint+","+a.alpha+")",s.beginPath(),s.arc(a.x,a.y,a.radius,0,Math.PI*2),s.fill();return!0}function Qp(i){i.width=i.height=128;let e=i.getContext("2d");if(!e)return!1;let t=e.createRadialGradient(64,64,8,64,64,64);for(let[n,s]of[[0,1],[.48,.84],[.75,.23],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),!0}var em=.52,br=44;function tm(i,e=14){i.width=i.height=128;let t=i.getContext("2d");if(!t)return!1;let n=t.createImageData(128,128);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=Math.max(0,Math.abs((r+.5)/128*br-br/2)-e),a=Math.max(0,Math.abs((s+.5)/128*br-br/2)-e),c=Math.hypot(o,a),l=(.3*Math.exp(-((c/.82)**2))+.13*Math.exp(-((c/2.5)**2)))*(1-Math.min(1,Math.max(0,(c-4.5)/2.5)));n.data[(s*128+r)*4+3]=Math.round(255*l)}return t.putImageData(n,0,0),!0}function nm(i,e,t,n,s){let r=i.background,o=t.visible,a=n.visible;try{return i.background=e,t.visible=!0,n.visible=!1,s()}finally{i.background=r,t.visible=o,n.visible=a}}var mM={x:-4,z:-14,spanX:20,spanZ:28,w:224,h:288},Sn=mM,Ju=Sn.spanX/Sn.w,$u=Sn.spanZ/Sn.h,im=1/1.333,pa=(i,e,t)=>Math.min(t,Math.max(e,i)),sm=i=>i>=1?0:i<=0?1:(1-i)*(1-i)*(1+2*i),gM=`
uniform sampler2D uFishOcclusion; uniform vec2 uFishSunSlope; uniform float uFishDirect;
float fishBedDirect(vec3 p){
  if(uFishDirect<=0.0 || p.y>=-0.025) return 1.;
  vec2 uv=(p.xz-p.y*uFishSunSlope-vec2(-4.,-14.))/vec2(20.,28.);
  if(any(lessThanEqual(uv,vec2(0.))) || any(greaterThanEqual(uv,vec2(1.))))return 1.;
  return 1.-texture2D(uFishOcclusion,uv).r*uFishDirect*smoothstep(.025,.18,-p.y);
}`;function rm(i,e,t){let n=new Uint8Array(Sn.w*Sn.h),s=new si(n,Sn.w,Sn.h,oo,Ln);s.name="Shoal \xB7 refracted direct-light occlusion",s.internalFormat="R8",s.minFilter=s.magFilter=jt,s.generateMipmaps=!1,s.unpackAlignment=1,s.needsUpdate=!0;let r={value:new et},o={value:0},a={value:s},c=i.onBeforeCompile,l=i.customProgramCacheKey;i.onBeforeCompile=function(g,x){c.call(this,g,x),g.uniforms.uFishOcclusion=a,g.uniforms.uFishSunSlope=r,g.uniforms.uFishDirect=o,g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
`+gM).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse *= fishBedDirect(vShoreGround);`)},i.customProgramCacheKey=function(){return l.call(this)+"|shoal-direct-v1"},i.needsUpdate=!0;let u=null,h=0;function d(){if(!o.value)return;n.fill(0),h=0;let g=r.value.x,x=r.value.y;for(let m=0;m<e.length;m++){let p=e[m],M=p.instanceMatrix.array,S=m===e.length-1;for(let _=0;_<p.count;_++){let A=16*_,w=M[A+12],P=M[A+13]-0,N=M[A+14],b=Math.hypot(M[A],M[A+2]);if(b<.03||P>=-.025)continue;let v=M[A]/b,I=M[A+2]/b,D=Math.max(0,P-(t(w,N)-0));for(let we=0;we<2;we++)D=Math.max(0,P-(t(w-g*D,N-x*D)-0));if(D<.012)continue;let B=w-P*g,W=N-P*x,O=.032+.085*D+.028*-P,V=b*.48+O,ee=b*(S?.205:.145)+O,z=.18*b+O,pe=.065*b+.72*O,me=-.38*b,ye=.04*b,Be=pa(.94-.126*D-.039*-P,.39,.9)*(S?.96:1),He=Math.max(V+ye,z-me),Ze=ee,Ne=Math.abs(v)*He+Math.abs(I)*Ze,G=Math.abs(I)*He+Math.abs(v)*Ze,te=pa(Math.floor((B-Ne-Sn.x)/Ju),0,Sn.w-1),_e=pa(Math.ceil((B+Ne-Sn.x)/Ju),0,Sn.w-1),Pe=pa(Math.floor((W-G-Sn.z)/$u),0,Sn.h-1),Te=pa(Math.ceil((W+G-Sn.z)/$u),0,Sn.h-1),k=1/(V*V),ae=1/(ee*ee),E=1/(z*z),ue=1/(pe*pe);for(let we=Pe;we<=Te;we++){let Ie=Sn.z+(we+.5)*$u-W;for(let Me=te;Me<=_e;Me++){let Oe=Sn.x+(Me+.5)*Ju-B,Re=Oe*v+Ie*I,We=Ie*v-Oe*I,Ge=Re-ye,ct=Re-me,C=We*We,y=Math.max(sm(Ge*Ge*k+C*ae),.53*sm(ct*ct*E+C*ue));if(y>0){let q=we*Sn.w+Me,U=Math.round(255*Be*y);U>n[q]&&(n[q]=U)}}}h++}}s.needsUpdate=!0}function f(g){if(u===g)return;u=g;let x=zs[g]||zs.day,[m,p,M]=x.direction,S=Math.hypot(m,p,M),_=im*m/S,A=im*M/S,w=Math.sqrt(Math.max(.001,1-_*_-A*A));r.value.set(_/w,A/w),o.value=g==="night"?0:g==="dusk"?.59:.96,d()}return f("day"),{update:d,setLightMode:f,texture:s,slope:r.value,get strength(){return o.value},get activeCount(){return o.value?h:0},dispose(){i.onBeforeCompile=c,i.customProgramCacheKey=l,i.needsUpdate=!0,s.dispose()}}}var Cl=3,ks=22,ma=(ks+1)*2,xM=Math.PI*2,ga=(i,e,t)=>Math.max(e,Math.min(t,i)),ts=(i,e,t)=>i+(e-i)*t;function Sr(i,e,t){let n=ga((t-i)/(e-i),0,1);return n*n*(3-2*n)}function ns(i){let e=Math.sin(i*127.1+311.7)*43758.5453123;return e-Math.floor(e)}var om=Object.freeze({day:1,dusk:.82,night:.33}),_M=`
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
}`,vM=`
varying float vAcross,vAlpha;
void main(){
  float feather=1.-smoothstep(.20,.98,abs(vAcross));
  float alpha=vAlpha*feather;
  if(alpha<.002)discard;
  // Unlit pure white, but semi-transparent and deliberately un-emissive.
  gl_FragColor=vec4(1.,1.,1.,alpha);
  #include <colorspace_fragment>
}`;function am(i,e,t){let n=new an;n.name="A few threads of onshore breeze",n.userData.nonInteractive=!0,n.userData.excludeFromRefraction=!0;let s=new Float32Array(Cl*ma*3),r=new Float32Array(s.length),o=new Float32Array(s.length),a=[];for(let O=0;O<Cl;O++)for(let V=0;V<ks;V++){let ee=O*ma+V*2;a.push(ee,ee+1,ee+2,ee+1,ee+3,ee+2)}let c=new Nt,l=new yt(s,3).setUsage(tn),u=new yt(r,3).setUsage(tn),h=new yt(o,3).setUsage(tn);c.setAttribute("position",l),c.setAttribute("streakTangent",u),c.setAttribute("streakStyle",h),c.setIndex(a);let d={uViewport:{value:new et(1280,720)},uLightOpacity:{value:1}},f=new sn({uniforms:d,vertexShader:_M,fragmentShader:vM,transparent:!0,depthTest:!0,depthWrite:!1,side:ln,toneMapped:!1,blending:di}),g=new Ut(c,f);g.name="Sparse white air trails",g.renderOrder=7,g.castShadow=!1,g.receiveShadow=!1,g.frustumCulled=!1,g.visible=!1,g.raycast=()=>{},g.userData.nonInteractive=!0,g.userData.excludeFromRefraction=!0,g.onBeforeRender=O=>{let V=O.getRenderTarget?.();V?.width&&V?.height?d.uViewport.value.set(V.width,V.height):O.getDrawingBufferSize?.(d.uViewport.value)},n.add(g),i.add(n);let x=[{cycle:10.4,offset:0,zBias:-5.6},{cycle:12.1,offset:6.72,zBias:5.4},{cycle:20.2,offset:11.7,zBias:0}],m=new Float64Array((ks+1)*3),p=!0,M=NaN,S=1.1,_=.55,A=0,w="day";function P(O){w=Object.hasOwn(om,O)?O:"day",d.uLightOpacity.value=om[w]}let N=(O,V)=>{let ee=e?.(O,V);return Number.isFinite(ee)?ee:0},b=(O,V)=>{let ee=t?.(O,V);return Number.isFinite(ee)?ee:0};function v(O){for(let V=O*ma;V<(O+1)*ma;V++)o[V*3+2]=0}function I(O,V){let ee=x[O],z=V+ee.offset,pe=Math.floor(z/ee.cycle),me=z-pe*ee.cycle,ye=O*472.1+pe*13.17+53.7,Be=ts(6,7.3,ns(ye+2));if(me>=Be||_<.055)return v(O),!1;let He=me/Be,Ze=Sr(0,.17,He),G=Sr(.01,.14,He)*(1-Sr(.73,1,He))*Sr(.055,.31,_)*ts(.095,.235,_)*ts(.83,1.07,ns(ye+4));if(G<.004)return v(O),!1;let te=ts(9.25,10.8,ns(ye+8)),_e=ts(-10.7,-9.4,ns(ye+9)),Pe=te-_e,Te=ts(1.7,3.7,ns(ye+10)),k=Math.min(Te*Ze,Pe*He+.002),ae=ee.zBias+ts(-2.05,2.05,ns(ye+11)),E=ts(-.115,.115,ns(ye+12)),ue=ns(ye+13)*xM,we=ts(.62,1.08,ns(ye+14)),Ie=ts(.026,.059,ns(ye+15));for(let Me=0;Me<=ks;Me++){let Oe=Me/ks,Re=Pe*He-k*(1-Oe),We=Re/Pe,Ge=te-Re,ct=ae+E*Re+.38*Math.sin(We*4.7+ue)+.15*Math.sin(We*11.4-ue*.8),C=N(Ge,ct),y=Math.max(0,b(Ge,ct)),q=.42*Sr(0,1,ga((-Ge-2)/10,0,1)),U=Math.max(Math.max(0,C)+.36,y+we+q)+.09*Math.sin(We*5.5+ue*.64),Y=Me*3;m[Y]=Ge,m[Y+1]=U,m[Y+2]=ga(ct,-14+.5,14-.5)}for(let Me=0;Me<=ks;Me++){let Oe=Me*3,Re=Math.max(0,Me-1)*3,We=Math.min(ks,Me+1)*3,Ge=m[We]-m[Re],ct=m[We+1]-m[Re+1],C=m[We+2]-m[Re+2],y=Math.hypot(Ge,ct,C);y>1e-6?(Ge/=y,ct/=y,C/=y):(Ge=-1,ct=C=0);let q=Me/ks,U=Math.pow(Math.max(0,Math.sin(q*Math.PI)),.68),Y=G*Sr(0,.19,q)*(1-Sr(.8,1,q)),H=Ie*(.24+.76*U)*(.92+.08*Math.sin(q*5.1+ue));for(let oe=0;oe<2;oe++){let ne=(O*ma+Me*2+oe)*3;s[ne]=m[Oe],s[ne+1]=m[Oe+1],s[ne+2]=m[Oe+2],r[ne]=Ge,r[ne+1]=ct,r[ne+2]=C,o[ne]=oe?1:-1,o[ne+1]=H,o[ne+2]=Y}}return!0}function D(O,V,ee=.55,z=w){if(!p||(P(z),!Number.isFinite(V)||V===M))return;let pe=Number.isFinite(M)?ga(Number.isFinite(O)?O:0,0,.15):0;M=V;let me=ga(Number.isFinite(ee)?ee:.55,0,1);_+=(me-_)*(1-Math.exp(-pe/.32)),S+=pe*(.51+.92*_),A=0;for(let ye=0;ye<Cl;ye++)I(ye,S)&&A++;l.needsUpdate=!0,u.needsUpdate=!0,h.needsUpdate=!0,g.visible=A>0}function B(O){let V=n.visible;n.visible=!1;try{return O()}finally{n.visible=V}}function W(){p&&(p=!1,i.remove(n),c.dispose(),f.dispose())}return D(0,0,.55,"day"),{group:n,mesh:g,update:D,setLightMode:P,withRefractionProps:B,dispose:W,get info(){return{active:A,capacity:Cl,triangles:a.length/3,flowTime:S,effectiveWind:_,lightMode:w,lightOpacity:d.uLightOpacity.value}}}}var cm="tidal-coast:wave-speed:v1";function Pl(i){if(typeof i!="number"&&typeof i!="string"||String(i).trim()==="")return .8;let e=Number(i);return Number.isFinite(e)?Math.round(Math.max(.5,Math.min(1.25,e))*20)/20:.8}function yM(i){return Pl(i).toFixed(2)+"\xD7"}var Qu=()=>globalThis.localStorage;function ed(i=Qu){try{return Pl(i()?.getItem(cm))}catch{return .8}}function MM(i,e=Qu){try{let t=e();return t?.setItem?(t.setItem(cm,String(Pl(i))),!0):!1}catch{return!1}}function lm({input:i,output:e,reset:t,onChange:n,storage:s=Qu,initialSpeed:r}){let o=.8;function a(c,l){o=Pl(c),i.value=String(Math.round(o*100)),e.value=yM(o),i.setAttribute("aria-valuetext",o.toFixed(2)+" \u500D"),n(o),l&&MM(o,s)}return i.oninput=()=>a(Number(i.value)/100,!0),t.onclick=()=>a(.8,!0),a(r===void 0?ed(s):r,!1),{get speed(){return o},reset:()=>a(.8,!0)}}function td(i,e,t=-4.57){i.updateWorldMatrix(!0,!1),i.target.updateWorldMatrix(!0,!1);let n=i.getWorldPosition(new F),s=i.target.getWorldPosition(new F),r=n.clone().sub(s).normalize(),o=i.shadow.camera;o.position.copy(n),o.lookAt(s),o.updateMatrixWorld(!0);let a=new F(1/0,1/0,1/0),c=new F(-1/0,-1/0,-1/0),l=new F,u=new F,h=()=>{u.copy(l).applyMatrix4(o.matrixWorldInverse),a.min(u),c.max(u)};for(let g of[e.min.x,e.max.x])for(let x of[e.min.y,e.max.y])for(let m of[e.min.z,e.max.z])l.set(g,x,m),h(),x>t&&r.y>.08&&(l.addScaledVector(r,-(x-t)/r.y),h());let d=.65,f=2;return o.left=a.x-d,o.right=c.x+d,o.bottom=a.y-d,o.top=c.y+d,o.near=Math.max(.1,-c.z-f),o.far=Math.max(o.near+1,-a.z+f),o.updateProjectionMatrix(),i.shadow.updateMatrices(i),i.shadow.needsUpdate=!0,{left:o.left,right:o.right,bottom:o.bottom,top:o.top,near:o.near,far:o.far}}var xa=Math.atan(1/Math.sqrt(2)),hm=Math.PI/4,Er=-8.5-.07;function um(i){let e=new Rn(new F(-14,-8.5,-14),new F(14,0+.8,14));return i&&e.union(new Rn().setFromObject(i)),e.expandByScalar(.45)}function dm(i){let e=i.getCenter(new F),t=i.getSize(new F).multiplyScalar(.5),n=t.length(),s=Math.max(2.35*n,42),r=new F(Math.cos(xa)*Math.sin(hm),Math.sin(xa),Math.cos(xa)*Math.cos(hm));return{center:e,half:t,radius:n,distance:s,position:e.clone().addScaledVector(r,s)}}function fm(i,e,t,n){let s=Math.max(1,t),r=Math.max(1,n),o=s/r,a=s<700,l=r<475?.88:a?.67:.78,u=a?.88:.85,h=Math.hypot(e.half.x,e.half.z),d=h*Math.sin(xa)+e.half.y*Math.cos(xa),f=Math.hypot(h,e.half.y),g=Math.max(d/l,f/.94,h/(u*o));return Object.assign(i,{left:-g*o,right:g*o,top:g,bottom:-g,near:.1,far:Math.max(200,e.distance+e.radius*4+2*g*Math.max(1,o))}),i.updateProjectionMatrix(),{width:2*g*o,height:2*g,aspect:o,compact:a}}function pm({windowMs:i=700,smoothingMs:e=550,maxGapMs:t=2e3}={}){let n=null,s=0,r=0,o=null;function a(){n=null,s=0,r=0,o=null}function c(l){if(!Number.isFinite(l))return a(),!0;if(n===null)return n=l,!1;let u=l-n;if(n=l,u<=0||u>t)return s=0,r=0,o=null,!0;if(s+=u,r++,s<i||r<2)return!1;let h=s/r;return o=o===null?h:o+(h-o)*(1-Math.exp(-s/e)),s=0,r=0,!0}return{sample:c,reset:a,get fps(){return o===null?null:1e3/o},get frameMs(){return o}}}function mm(i,e=!1,t=!1){return e?"\u5DF2\u6682\u505C":t||!Number.isFinite(i)||i<=0?"\u91C7\u6837\u4E2D":i<10?i.toFixed(1):String(Math.round(i))}var Ms=(i,e)=>Number.isFinite(i)&&i>0?i:e;function gm({width:i,height:e,screenWidth:t,screenHeight:n,coarse:s=!1,hoverNone:r=!1,touchPoints:o=0}){let a=Math.min(Ms(i,1e4),Ms(e,1e4)),c=Math.min(Ms(t,1e4),Ms(n,1e4));return!!(s&&r&&(o>0||a<=1024)||o>0&&c<=850&&a<=850)}function xm({width:i,height:e,dpr:t=1,mobile:n=!1,quality:s="auto",autoScale:r=1,maxWidth:o=1/0,maxHeight:a=1/0}){let c=Math.max(1,Math.floor(Ms(i,1))),l=Math.max(1,Math.floor(Ms(e,1))),u=["auto","clear","fluid"].includes(s)?s:"auto",h=n?{auto:[1.7,135e4],clear:[2.15,225e4],fluid:[1.25,85e4]}:{auto:[c<700?1.5:1.75,1/0],clear:[2.15,85e5],fluid:[1.25,25e5]},[d,f]=h[u],g=Math.min(Ms(t,1),d,Math.sqrt(f/(c*l)));u==="auto"&&n&&(g=Math.max(Math.min(g,1),g*Math.min(1,Math.max(.55,r))));let x=Math.min(Ms(o,1/0)/c,Ms(a,1/0)/l),m=Math.min(g,x),p=Math.max(1,Math.floor(c*m)),M=Math.max(1,Math.floor(l*m));return{mobile:n,quality:u,width:c,height:l,ratio:m,drawWidth:p,drawHeight:M,pixels:p*M,gpuLimited:x<g,budget:f===1/0?null:f}}function _m(){let i=1,e=0,t=0,n=-1/0;function s(){i=1,e=0,t=0,n=-1/0}function r(){e=0,t=0}function o(a,c,l){return!l?.mobile||l.quality!=="auto"||!Number.isFinite(a)||!Number.isFinite(c)?(r(),!1):(a>42?(e++,t=0):a<19?(t++,e=0):r(),e>=3&&c-n>=5500&&l.ratio>1.015&&i>.55?(i=Math.max(.55,i*.88),n=c,r(),!0):t>=7&&c-n>=1e4&&i<.995?(i=Math.min(1,i+.09),n=c,r(),!0):!1)}return{reset:s,clearHistory:r,observe:o,get scale(){return i}}}function vm(i,e,t=!1){let n=!!i?.mobile,s=i?.quality??"auto",r=n&&s==="auto"&&(t?e<.9:e<=.7);return{mobile:n,quality:r?"fluid":s,compact:r}}function ym({mouseThreshold:i=5,touchThreshold:e=8,maxDurationMs:t=650}={}){let n=new Set,s=null,r=!1;function o(){n.clear(),s=null,r=!1}function a(h,d=!1){if(n.size===0&&(r=!1,s=null),n.add(h.pointerId),n.size!==1||d||h.button!==0){r=!0,s=null;return}r||(s={id:h.pointerId,x:h.clientX,y:h.clientY,time:h.timeStamp,pointerType:h.pointerType})}function c(h){if(!s||s.id!==h.pointerId)return;let d=s.pointerType==="mouse"?i:e;Math.hypot(h.clientX-s.x,h.clientY-s.y)>d&&(r=!0,s=null)}function l(h){if(!n.has(h.pointerId))return!1;c(h);let d=s?h.timeStamp-s.time:1/0,f=!r&&n.size===1&&s?.id===h.pointerId&&d>=0&&d<=t;return n.delete(h.pointerId),s=null,n.size===0&&(r=!1),!!f}function u(h){n.has(h.pointerId)&&(n.delete(h.pointerId),s=null,r=n.size!==0)}return{start:a,move:c,finish:l,cancel:u,reset:o}}function Mm(i,e=1/0){let t=i.filter(n=>n?.hit&&Number.isFinite(n.hit.distance)&&n.hit.distance>=0&&(!Number.isFinite(e)||n.hit.distance<=e+.08)).sort((n,s)=>n.hit.distance-s.hit.distance);for(let n of t)if(n.activate(n.hit)!==!1)return!0;return!1}function bm({minIntervalMs:i=1600,minScreenTravel:e=46,minWorldTravel:t=.85,maxInWindow:n=4,windowMs:s=2e4,idleGapMs:r=520,probeIntervalMs:o=180}={}){let a=null,c=null,l=-1/0,u=-1/0,h=null,d=[];function f(){a=null,c=null}function g(m){return d=d.filter(p=>m-p<s&&m>=p),d.length}function x(m,{now:p,allowed:M,resolve:S,emit:_}){if(!M||m.pointerType!=="mouse"||m.buttons!==0||m.isPrimary===!1||![m.clientX,m.clientY,p].every(Number.isFinite))return f(),!1;let A={x:m.clientX,y:m.clientY};if(c===null||p-c>r||p<c||!a)return a=A,c=p,!1;if(c=p,Math.hypot(A.x-a.x,A.y-a.y)<e||p-l<o||p-u<i||g(p)>=n)return!1;l=p,a=A;let w;try{w=S()}catch{return!1}if(!w||!Number.isFinite(w.x)||!Number.isFinite(w.z)||h&&Math.hypot(w.x-h.x,w.z-h.z)<t)return!1;try{if(_(w)!==!0)return!1}catch{return!1}return u=p,h={x:w.x,z:w.z},d.push(p),!0}return{move:x,resetMotion:f,get recentCount(){return d.length}}}function Sm(i,...e){return!i||e.some(t=>t&&Number.isFinite(t.distance)&&t.distance>=0)?null:{x:i.x,z:i.z}}function Em({ray:i,plane:e,out:t,heightAt:n,opaqueDistance:s=1/0,seaY:r,x0:o,x1:a,z0:c,z1:l}){let u=()=>t.x<=o||t.x>=a||t.z<=c||t.z>=l;if(e.constant=-r,!i.intersectPlane(e,t))return null;for(let h=0;h<2;h++){if(u())return null;let d=n(t.x,t.z);if(!Number.isFinite(d)||Math.abs(d-r)>1.2)break;if(e.constant=-d,!i.intersectPlane(e,t))return null}return u()||i.origin.distanceTo(t)>s+.065?null:t}function wm({paused:i,hidden:e,settingsOpen:t,autoRotate:n,cameraIdleMs:s,targetIsCanvas:r}){return!i&&!e&&!t&&!n&&Number.isFinite(s)&&s>260&&r===!0}function Tm(i,e,t){return t.some(n=>n.width>0&&n.height>0&&i>=n.left&&i<=n.right&&e>=n.top&&e<=n.bottom)}var Pt=i=>document.getElementById(i),Hs=Pt("sea"),_a=Pt("state"),bM={home:'<path d="m3 10 9-7 9 7v10H5V10"/><path d="M9 20v-7h6v7"/>',pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="m8 4 11 8-11 8z"/>',orbit:'<ellipse cx="12" cy="13" rx="9" ry="5" transform="rotate(-23 12 13)"/><path d="m17 3 2 3-4 1"/><circle cx="12" cy="13" r="1.6"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M18 18l1.5 1.5M5 19l1.4-1.4M18 6l1.5-1.5"/>',dusk:'<path d="M2 17h20M5 21h14M6 16a6 6 0 1 1 12 0M12 3v3m-9 4 2 1m14 0 2-1"/>',moon:'<path d="M19.8 15.2A8.6 8.6 0 0 1 8.8 4.1a8.8 8.8 0 1 0 11 11.1Z"/><path d="M16 3v5m-2.5-2.5h5M21 8v3m-1.5-1.5h3"/>',sliders:'<path d="M3 7h6m4 0h8M3 17h11m4 0h3"/><circle cx="11" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>',frame:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>'};function nd(i,e){i.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+bM[e]+"</svg>"}document.querySelectorAll("[data-icon]").forEach(i=>nd(i,i.dataset.icon));function SM(i){document.body.classList.add("failed"),_a.hidden=!1,_a.textContent="\u6682\u65F6\u65E0\u6CD5\u7ED8\u5236\u6D77\u5CB8\u3002\u6B64\u7F51\u9875\u9700\u8981 WebGL 2 \u56FE\u5F62\u652F\u6301\u3002\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u65B0\u7248\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u56FE\u5F62\u52A0\u901F\uFF1B\u82E5\u8BBE\u5907\u4E0D\u652F\u6301\uFF0C\u4ECD\u53EF\u5728\u5176\u4ED6\u8BBE\u5907\u67E5\u770B\u3002",window.__diorama={ready:!1,error:String(i)},console.error(i)}function EM(){let i=new ul({canvas:Hs,antialias:!0,alpha:!1,powerPreference:"high-performance"});i.shadowMap.enabled=!0,i.shadowMap.type=pc,i.outputColorSpace=en,i.toneMapping=Sc,i.toneMappingExposure=1.04;let e=new $s;e.background=new Qe(15198172);let t=new ms(-14,14,14,-14,.1,200),n=new Go(14677247,15910810,1.55);e.add(n);let s=new Ls(16772557,2.35);s.position.set(-17,28,13),s.castShadow=!0,s.shadow.mapSize.set(1536,1536),s.shadow.normalBias=.025,s.shadow.bias=-22e-5,e.add(s,s.target);let r=new Ls(12905983,.66);r.position.set(14,10,-18),e.add(r);let o=new Ut(new Hi(450,450),new Cn({color:15066843,roughness:1,metalness:0}));o.rotation.x=-Math.PI/2,o.position.y=Er,o.receiveShadow=!0,e.add(o);let a=e.background,c=document.createElement("canvas"),l=document.createElement("canvas"),u=null,h="",d=Qp(l)?new Ds(l):null;d&&(d.colorSpace=en);let f=new Ut(new Hi(78,78),new Zn({color:zs.night.floor,map:d,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:d?.isTexture?.7:0}));f.rotation.x=-Math.PI/2,f.position.y=Er,f.receiveShadow=!1,f.visible=!1,f.renderOrder=-1,f.userData.waterBackdrop=!0,e.add(f);let g=new Ut(f.geometry,new Cn({color:zs.dusk.floor,roughness:1,metalness:0,map:d,transparent:!0,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.y=Er,g.receiveShadow=!0,g.visible=!1,g.renderOrder=-1,g.userData.waterBackdrop=!0,e.add(g);let x=document.createElement("canvas"),m=tm(x,14)?new Ds(x):null;m&&(m.colorSpace=en);let p=new Ut(new Hi(br,br),new Zn({color:16777215,map:m,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:m?1:0}));p.rotation.x=-Math.PI/2,p.position.y=Er+.012,p.visible=!1,p.renderOrder=0,p.userData.waterBackdrop=!0,e.add(p);function M(Ae,Fe,pt){let zt=Ae+":"+Fe+"x"+pt;if(zt!==h){if(!(Ae==="night"?$p:Jp)(c,Fe,pt))return e.background=a,!1;u||(u=new Ds(c),u.colorSpace=en,u.generateMipmaps=!1,u.minFilter=jt),u.needsUpdate=!0,h=zt}return e.background=u,!0}function S(Ae,Fe){let pt=M("dusk",Ae,Fe)&&!!d;g.visible=pt,o.visible=!pt,pt||(e.background=a)}let _=document.createElement("canvas");_.width=_.height=128;let A=_.getContext("2d"),w=null;if(A){let Ae=A.createRadialGradient(64,64,10,64,64,64);Ae.addColorStop(0,"rgba(39,46,39,.37)"),Ae.addColorStop(.55,"rgba(39,46,39,.24)"),Ae.addColorStop(1,"rgba(39,46,39,0)"),A.fillStyle=Ae,A.fillRect(0,0,128,128);let Fe=new Ut(new Hi(28*1.54,28*1.54),new Zn({map:new Ds(_),transparent:!0,depthWrite:!1}));Fe.rotation.x=-Math.PI/2,Fe.position.set(.3,Er+.017,.25),e.add(Fe),w=Fe}let P=ed(),N=xp(e),b=Lp(e,i,Fn,{initialWaveSpeedFactor:P}),v=jp(e,Fn,(Ae,Fe)=>b.heightAt(Ae,Fe)),I=rm(N.ground.material,v.shadowCasters,Fn);N.setWaveSampler?.((Ae,Fe)=>b.heightAt(Ae,Fe));let D=am(e,Fn,(Ae,Fe)=>b.heightAt(Ae,Fe));b.setSunDirection?.(s.position),b.setLightMode?.("day"),b.setPlanarReflections?.(!1);let B=um(N.root),W=dm(B);t.position.copy(W.position),t.lookAt(W.center);let O=new pl(t,Hs);O.target.copy(W.center),O.enableDamping=!0,O.dampingFactor=.095,O.enablePan=!1,O.rotateSpeed=.62,O.zoomSpeed=.95,O.minPolarAngle=Math.PI*.12,O.maxPolarAngle=Math.PI*.48,O.minZoom=.68,O.maxZoom=3.5,O.autoRotateSpeed=.7,O.touches.ONE=Di.ROTATE,O.touches.TWO=Di.DOLLY_PAN,O.update(),O.saveState();let V=td(s,B,o.position.y),ee=2,z,pe,me=!1,ye="day",Be=!1,He=0,Ze=.55,Ne=P,G=!1,te=!1,_e="auto",Pe=!1,Te=pm(),k=_m(),ae=ym(),E=bm();function ue(){let Ae=Pt("fps-hud");Ae.hidden=!te,te&&(Pt("fps-output").value=mm(Te.fps,me,document.hidden))}let we=i.getContext(),Ie=we.getParameter(we.MAX_VIEWPORT_DIMS),Me=we.getParameter(we.MAX_RENDERBUFFER_SIZE),Oe=Math.min(i.capabilities.maxTextureSize,Me,Ie[0]),Re=Math.min(i.capabilities.maxTextureSize,Me,Ie[1]),We=matchMedia("(pointer: coarse)"),Ge=matchMedia("(hover: none)"),ct=()=>({screenWidth:window.screen?.width,screenHeight:window.screen?.height}),C=0,y=0,q="",U=!1;function Y(){if(!pe)return;let Ae=b.refractionInfo,pt=(pe.mobile?"\u89E6\u5C4F\u8BBE\u5907":"\u7535\u8111\u6D4F\u89C8\u5668")+(pe.gpuLimited?" \xB7 \u8BBE\u5907\u9650\u5E45":"")+(pe.mobile&&_e==="auto"&&k.scale<.995?" \xB7 \u81EA\u9002\u5E94":"")+(Ae&&!Ae.available?" \xB7 \u6C34\u4F53\u517C\u5BB9\u56DE\u9000":Ae&&(Ae.colorPrecision==="RGBA8"||!Ae.depthTexture)?" \xB7 \u517C\u5BB9\u7F13\u51B2":""),zt=Pt("render-device");zt.textContent!==pt&&(zt.textContent=pt)}function H(){let Ae=Pt("stage").getBoundingClientRect(),Fe=Math.max(1,Math.floor(Ae.width||innerWidth)),pt=Math.max(1,Math.floor(Ae.height||innerHeight)),zt=devicePixelRatio||1,wn=gm({width:Fe,height:pt,...ct(),coarse:We.matches,hoverNone:Ge.matches,touchPoints:navigator.maxTouchPoints||0}),dn=[Fe,pt,zt,wn].join("x");dn!==q&&(q=dn,k.reset(),ae.reset(),E.resetMotion(),Te.reset(),ue()),(Fe!==C||pt!==y||!z)&&(C=Fe,y=pt,z=fm(t,W,C,y),ye==="night"?M("night",C,y):ye==="dusk"&&S(C,y));let Gn=xm({width:C,height:y,dpr:zt,mobile:wn,quality:_e,autoScale:k.scale,maxWidth:Oe,maxHeight:Re}),Qt=!pe||Gn.ratio!==pe.ratio||Gn.width!==pe.width||Gn.height!==pe.height;pe=Gn;let On=vm(pe,k.scale,Pe);Pe=On.compact,b.setCausticQuality?.(On),document.body.classList.toggle("mobile-viewer",wn),Qt&&(i.setDrawingBufferSize(C,y,pe.ratio),ee=2),Pt("render-resolution").value=i.domElement.width+" \xD7 "+i.domElement.height,Y()}function oe(){U||(U=!0,requestAnimationFrame(()=>{U=!1,H()}))}Pt("render-quality").value="auto",Pt("render-quality").onchange=()=>{_e=Pt("render-quality").value,k.reset(),Te.reset(),ue(),H()},Pt("fps-toggle").checked=!1,Pt("fps-toggle").onchange=()=>{te=Pt("fps-toggle").checked,ue()},ue(),H(),addEventListener("resize",oe,{passive:!0}),addEventListener("orientationchange",oe,{passive:!0}),window.visualViewport?.addEventListener("resize",oe,{passive:!0}),We.addEventListener?.("change",oe),Ge.addEventListener?.("change",oe);let ne=Pt("fullscreen-button");document.fullscreenEnabled&&document.documentElement.requestFullscreen&&(ne.hidden=!1,ne.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(Ae){ne.textContent="\u65E0\u6CD5\u5F00\u542F\u5168\u5C4F",console.warn(Ae)}},document.addEventListener("fullscreenchange",()=>{ne.textContent=document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F\u89C2\u770B",oe()}));let be=(Ae,Fe)=>Pt(Ae).setAttribute("aria-pressed",String(Fe)),ge=()=>!Pt("panel").hidden;function de(Ae){Pt("panel").hidden=!Ae,Pt("controls").setAttribute("aria-expanded",String(Ae))}Pt("controls").onclick=()=>de(!ge()),Pt("hide").onclick=()=>{Be=!Be,document.body.classList.toggle("clean",Be),be("hide",Be),Pt("hide").querySelector("span").textContent=Be?"\u754C\u9762":"\u51C0\u89C8",Be&&de(!1)},Pt("reset").onclick=()=>{G=!1,O.autoRotate=!1,be("orbit",!1),O.enableDamping=!1,O.reset(),O.target.copy(W.center),t.position.copy(W.position),t.zoom=1,t.updateProjectionMatrix(),O.update(),O.enableDamping=!0},Pt("pause").onclick=()=>{me=!me,Te.reset(),k.clearHistory(),ae.reset(),E.resetMotion(),ue(),be("pause",me),Pt("pause").querySelector("span").textContent=me?"\u7EE7\u7EED":"\u6682\u505C",nd(Pt("pause").querySelector("i"),me?"play":"pause")},Pt("orbit").onclick=()=>{G=!G,O.autoRotate=G,be("orbit",G)};function le(Ae){ye=Ae;let Fe=zs[Ae],pt=Ae==="night";document.body.classList.toggle("night",Ae==="dusk"),document.body.classList.toggle("moonlight",pt);let zt=Pt("light"),wn=zs[ju(Ae)];zt.querySelector("span").textContent=Fe.label,nd(zt.querySelector("i"),Fe.icon),zt.title="\u5F53\u524D"+Fe.label+"\uFF0C\u5207\u6362\u81F3"+wn.label,zt.setAttribute("aria-label",zt.title),n.color.setHex(Fe.hemi),n.groundColor.setHex(Fe.ground),n.intensity=Fe.hemiPower,s.color.setHex(Fe.sun),s.intensity=Fe.sunPower,s.position.set(...Fe.direction),s.shadow.intensity=pt?em:1,r.color.setHex(Fe.rim),r.intensity=Fe.rimPower,V=td(s,B,Er),o.visible=!pt,g.visible=!1,f.visible=pt,p.visible=pt,w&&(w.visible=!pt),a.setHex(Fe.background),o.material.color.setHex(Fe.floor),pt?M("night",C,y):Ae==="dusk"?S(C,y):e.background=a,document.querySelector('meta[name="theme-color"]')?.setAttribute("content",pt?"#06090e":Ae==="dusk"?"#8b97b1":"#e7e7dc"),I.setLightMode(Ae),b.setLightMode?.(Ae),b.setSunDirection?.(s.position),D.setLightMode(Ae),ee=2}Pt("light").onclick=()=>le(ju(ye)),Pt("wind").oninput=()=>{Ze=Number(Pt("wind").value)/100,Pt("windval").value=Math.round(Ze*100)+"%",b.setWind(Ze)},b.setWind(Ze),lm({input:Pt("wave-speed"),output:Pt("wave-speed-value"),reset:Pt("wave-speed-reset"),initialSpeed:P,onChange:Ae=>{Ne=Ae,b.setWaveSpeedFactor(Ae)}}),addEventListener("keydown",Ae=>{Ae.repeat||Ae.ctrlKey||Ae.metaKey||Ae.altKey||["INPUT","TEXTAREA","SELECT","BUTTON","A","SUMMARY"].includes(Ae.target.tagName)||(Ae.code==="KeyH"&&Pt("hide").click(),Ae.code==="KeyR"&&Pt("reset").click(),Ae.code==="Space"&&(Ae.preventDefault(),Pt("pause").click()),Ae.code==="Escape"&&de(!1))});let Ee=new ir,Ce=new kn(new F(0,1,0),-0),Se=new F,ke=0,R=0,X=0,Z=performance.now(),ve=()=>{Z=performance.now(),E.resetMotion()};for(let Ae of["start","change","end"])O.addEventListener(Ae,ve);let re=[...document.querySelectorAll(".hud,.quiet,#state")],J=Ae=>Tm(Ae.clientX,Ae.clientY,re.map(Fe=>Fe.getBoundingClientRect()));function xe(Ae){let Fe=Hs.getBoundingClientRect();if(Fe.width<1||Fe.height<1||Ae.clientX<Fe.left||Ae.clientX>Fe.right||Ae.clientY<Fe.top||Ae.clientY>Fe.bottom)return null;let pt=new et((Ae.clientX-Fe.left)/Fe.width*2-1,1-(Ae.clientY-Fe.top)/Fe.height*2);return t.updateMatrixWorld(),Ee.setFromCamera(pt,t),{camera:t,viewportHeight:Fe.height,pointerType:Ae.pointerType,ndc:pt,screen:pt}}function De(Ae){return Em({ray:Ee.ray,plane:Ce,out:Se,heightAt:b.heightAt,opaqueDistance:Ae,seaY:0,x0:-14,x1:14,z0:-14,z1:14})}function rt(Ae){if(J(Ae))return null;let Fe=xe(Ae);if(!Fe)return null;let pt=N.occlusionDistance?.(Ee)??1/0,zt=De(pt);if(!zt)return null;let wn=N.pickInteraction?.(Ee),dn=v.pick?.(Ee.ray,Fe);return Sm(zt,wn,dn)}Hs.addEventListener("pointermove",Ae=>{let Fe=performance.now(),pt=wm({paused:me,hidden:document.hidden,settingsOpen:ge(),autoRotate:G,cameraIdleMs:Fe-Z,targetIsCanvas:Ae.target===Hs});E.move(Ae,{now:Fe,allowed:pt,resolve:()=>rt(Ae),emit:zt=>b.hoverRipple?.(zt.x,zt.z)===!0})&&X++},{passive:!0}),Hs.addEventListener("pointerleave",()=>E.resetMotion(),{passive:!0}),Hs.addEventListener("pointerdown",Ae=>{E.resetMotion();let Fe=ge();ae.start(Ae,Fe),Fe&&de(!1)},{capture:!0}),addEventListener("pointermove",Ae=>ae.move(Ae),{capture:!0,passive:!0}),addEventListener("pointercancel",Ae=>{ae.cancel(Ae),E.resetMotion()},{capture:!0,passive:!0}),addEventListener("blur",()=>{ae.reset(),E.resetMotion()}),addEventListener("pointerup",Ae=>{if(!ae.finish(Ae)||me||document.hidden)return;let Fe=xe(Ae);if(!Fe)return;let pt=1/0,zt=null,wn=null;try{pt=N.occlusionDistance?.(Ee)??1/0,zt=N.pickInteraction?.(Ee)??null}catch(Qt){console.warn("Terrain interaction unavailable:",Qt)}try{wn=v.pick?.(Ee.ray,Fe)??null}catch(Qt){console.warn("Life interaction unavailable:",Qt)}let dn=[{hit:zt,activate:Qt=>N.triggerInteraction?.(Qt,He)??!1},{hit:wn,activate:Qt=>v.activate?.(Qt)??!1}];try{if(Mm(dn,pt)){R++;return}}catch(Qt){console.warn("Interaction cancelled:",Qt)}let Gn=De(pt);Gn&&b.disturb(Gn.x,Gn.z)!==!1&&ke++},{capture:!0,passive:!0});let Ve=0,ot=0,Et=performance.now(),kt=0;document.addEventListener("visibilitychange",()=>{Et=performance.now(),Te.reset(),k.clearHistory(),ae.reset(),E.resetMotion(),ue()});let Zt={ready:!0,threeRevision:"180",camera:t,scene:e,renderer:i,terrain:N,water:b,life:v,windStreaks:D,controls:O,get state(){return{paused:me,evening:ye==="dusk",night:ye==="night",lightMode:ye,wind:Ze,waveSpeed:Ne,waveSpeedInfo:b.waveSpeedInfo,windStreaks:D.info,auto:G,t:He,taps:ke,interactionHits:R,hoverRipples:X,frames:Ve,refractionFrames:kt,width:C,height:y,profile:{...pe},refraction:b.refractionInfo??null,caustics:b.causticInfo??null,causticAutoCompact:Pe,pixelRatio:i.getPixelRatio(),drawingBufferWidth:i.domElement.width,drawingBufferHeight:i.domElement.height,shadowProjection:{...V},shadowMapSize:s.shadow.mapSize.toArray(),world:{x:[-14,14],z:[-14,14],baseY:-8.5,seaY:0,cell:.2,grid:Wt},frame:{...z,center:W.center.toArray(),bounds:[B.min.toArray(),B.max.toArray()]},frameMs:Te.frameMs,fps:Te.fps,fpsHud:te,drawCalls:i.info.render.calls,triangles:i.info.render.triangles}}};window.__diorama=Zt,Hs.addEventListener("webglcontextlost",Ae=>{Ae.preventDefault(),document.body.classList.add("failed"),_a.hidden=!1,_a.textContent="\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u4E2D\u65AD\u3002\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\uFF1B\u82E5\u624B\u673A\u8F83\u6162\uFF0C\u53EF\u5728\u8BBE\u7F6E\u9009\u62E9\u6D41\u7545\u6863\u3002",Zt.ready=!1,Te.reset(),ue()});let nn=()=>b.captureRefraction(t,ee>0),on=()=>N.withRefractionProps?N.withRefractionProps(nn):nn(),En=()=>D.withRefractionProps(on),ei=Ae=>{if(!Zt.ready)return;if(requestAnimationFrame(ei),document.hidden){Et=Ae;return}ot=Math.max(0,Ae-Et),Et=Ae;let Fe=Math.min(.05,ot*.001);O.autoRotate=G&&!me,O.update(Fe),me||(He+=Fe,b.update?.(Fe,He),N.update?.(Fe,He),v.update?.(Fe,He),I.update(),D.update(Fe,He,Ze,ye)),b.captureRefraction&&(ye==="dusk"&&g.visible?nm(e,a,o,g,En):En())&&(kt++,ee=Math.max(0,ee-1)),i.render(e,t),Ve++,Ve===1&&(_a.hidden=!0,Y()),!me&&Te.sample(Ae)&&(k.observe(Te.frameMs,Ae,pe)&&(H(),Te.reset()),ue(),Y())};requestAnimationFrame(ei)}try{EM()}catch(i){SM(i)}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
